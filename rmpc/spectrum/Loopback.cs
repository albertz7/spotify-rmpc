using System;
using System.Threading;
using System.Runtime.InteropServices;

[ComImport,Guid("72A22D78-CDE4-431D-B8CC-843A71199B6D"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
public interface IActivation {
    void GetActivateResult(out int hr,[MarshalAs(UnmanagedType.IUnknown)]out object client);
}
[Guid("41D949AB-9862-444A-80F6-C261334DA5EB"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown),ComVisible(true)]
public interface ICompletion {
    [PreserveSig] int ActivateCompleted(IActivation operation);
}
[StructLayout(LayoutKind.Sequential,Pack=2)]
struct Format {
    public ushort Tag,Channels;
    public uint Rate,BytesPerSec;
    public ushort Align,Bits,Extra;
}
// Preserve the Windows vtable order even for methods this client never calls.
[ComImport,Guid("1CB9AD4C-DBFA-4C32-B178-C2F568A703B2"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface IAudioClient {
    void Initialize(int mode,uint flags,long duration,long periodicity,ref Format format,IntPtr session);
    void GetBufferSize(out uint n);
    void GetStreamLatency(); void GetCurrentPadding(); void IsFormatSupported(); void GetMixFormat(); void GetDevicePeriod();
    void Start();void Stop();void Reset();
    void SetEventHandle(IntPtr handle);
    void GetService(ref Guid id,[MarshalAs(UnmanagedType.IUnknown)]out object service);
}
[ComImport,Guid("C8ADBD64-E71E-48A0-A4DE-185C395CD317"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
interface ICapture {
    void GetBuffer(out IntPtr data,out int frames,out int flags,IntPtr position,IntPtr counter);
    void ReleaseBuffer(int frames);
    void GetNextPacketSize(out int frames);
}

[Guid("94EA2B94-E9CC-49E0-C0FF-EE64CA8F5B90"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown),ComVisible(true)]
public interface IAgileObject {}

[ClassInterface(ClassInterfaceType.None),ComVisible(true)]
public sealed class Loopback : ICompletion, IAgileObject, IDisposable {
    [StructLayout(LayoutKind.Explicit,Size=24)]
    struct Blob {
        [FieldOffset(0)] public ushort type;
        [FieldOffset(8)] public int length;
        [FieldOffset(16)] public IntPtr data;
    }
    [DllImport("Mmdevapi.dll", CharSet=CharSet.Unicode, ExactSpelling=true)]
    static extern int ActivateAudioInterfaceAsync(string path,ref Guid iid,ref Blob options,ICompletion callback,out IActivation op);
    readonly AutoResetEvent activated=new AutoResetEvent(false), ready=new AutoResetEvent(false);
    IAudioClient client;
    ICapture capture;
    Exception error;
    short[] samples;
    bool started;
    public int ActivateCompleted(IActivation operation){
        try{
            int hr;object result;
            operation.GetActivateResult(out hr,out result);
            Marshal.ThrowExceptionForHR(hr);
            client=(IAudioClient)result;
        }catch(Exception e){error=e;}
        finally{activated.Set();}
        return 0;
    }
    public void Open(int pid){
        // AUDIOCLIENT_ACTIVATION_TYPE_PROCESS_LOOPBACK, Spotify pid, INCLUDE_TARGET_PROCESS_TREE.
        int[] args={1,pid,0};
        GCHandle pin=GCHandle.Alloc(args,GCHandleType.Pinned);
        try{
            Blob options=new Blob{type=65,length=12,data=pin.AddrOfPinnedObject()};
            Guid iid=typeof(IAudioClient).GUID;
            IActivation op;
            Marshal.ThrowExceptionForHR(ActivateAudioInterfaceAsync(@"VAD\Process_Loopback",ref iid,ref options,this,out op));
            activated.WaitOne();
            Marshal.ReleaseComObject(op);
            if(error!=null)throw error;
        }finally{pin.Free();}
        Format format=new Format{Tag=1,Channels=2,Rate=44100,BytesPerSec=176400,Align=4,Bits=16};
        client.Initialize(0,0x80060000,0,0,ref format,IntPtr.Zero);
        uint frames;client.GetBufferSize(out frames);
        samples=new short[frames*2];
        object obj;Guid captureId=typeof(ICapture).GUID;
        client.GetService(ref captureId,out obj);capture=(ICapture)obj;
        client.SetEventHandle(ready.SafeWaitHandle.DangerousGetHandle());
        client.Start();started=true;
    }
    internal bool Read(Bands bands){
        if(!ready.WaitOne(35))return false;
        int n,flags;IntPtr data;bool read=false;
        for(int j=0;j<32;j++){
            capture.GetNextPacketSize(out n);
            if(n==0)break;
            capture.GetBuffer(out data,out n,out flags,IntPtr.Zero,IntPtr.Zero);
            try{
                if((flags&2)!=0)Array.Clear(samples,0,n*2);
                else Marshal.Copy(data,samples,0,n*2);
                for(int i=0;i<n*2;i+=2)bands.Sample(samples[i],samples[i+1]);
                read=true;
            }finally{capture.ReleaseBuffer(n);}
        }
        return read;
    }
    public void Dispose(){
        try{if(started)client.Stop();}
        finally{
            if(capture!=null)Marshal.ReleaseComObject(capture);
            if(client!=null)Marshal.ReleaseComObject(client);
            ready.Dispose();activated.Dispose();
        }
    }
}
