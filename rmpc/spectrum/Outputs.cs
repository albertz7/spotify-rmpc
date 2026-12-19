using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Collections.Generic;
using System.Web.Script.Serialization;
using System.Net.Sockets;
using System.Text;

static class Outputs {
    [ComImport,Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")] class Enumerator {}
    [ComImport,Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Devices {
        void All(int flow,int mask,out Collection list);
        void Default(int flow,int role,out Device device);
    }
    [ComImport,Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Collection {void Count(out int n); void Item(int index,out Device device);}
    [ComImport,Guid("D666063F-1587-4E43-81F1-B948E807363F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Device {
        void Activate(ref Guid id,int context,IntPtr param,[MarshalAs(UnmanagedType.IUnknown)]out object service);
        void Properties(int access,out Properties props);
        void Id([MarshalAs(UnmanagedType.LPWStr)]out string id);
    }
    [StructLayout(LayoutKind.Sequential)] struct Key {public Guid fmt;public int pid;}
    [StructLayout(LayoutKind.Explicit,Size=24)] struct Value {
        [FieldOffset(0)]public ushort type;
        [FieldOffset(8)]public IntPtr ptr;
    }
    [DllImport("ole32.dll")]static extern int PropVariantClear(ref Value v);
    [ComImport,Guid("886D8EEB-8CF2-4446-8D02-CDBA1DBDCF99"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Properties {void Count(); void At(); void Get(ref Key key,out Value v);}
    [ComImport,Guid("5CDF2C82-841E-4546-9722-0CF74078229A"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Volume {
        void A();void B();void C();void D();void E();void F();void Scalar(out float volume);
        void H();void I();void J();void K();void L();void Muted(out bool mute);
    }
    [ComImport,Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Manager {void A();void B();void Sessions(out Sessions sessions);}
    [ComImport,Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Sessions {void Count(out int n);void Item(int index,[MarshalAs(UnmanagedType.IUnknown)]out object session);}
    [ComImport,Guid("BFB7FF88-7239-4FC9-8FA2-07C950BE9C6D"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Session {
        void State(out int state);void B();void C();void D();void E();void F();void G();void H();void I();
        void J();void K();[PreserveSig]int Pid(out int pid);
    }
    [ComImport,Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface AppVolume {void A();void Level(out float level);void C();void Muted(out bool mute);}
    [ComImport,Guid("C02216F6-8C67-4B5B-9D00-D008E73E0064"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Meter {void Peak(out float level);}
    // PolicyConfig has no public switching contract. Only set the two playback roles.
    [ComImport,Guid("870AF99C-171D-4F9E-AF0D-E63DF40C2BC9")] class Policy {}
    [ComImport,Guid("F8679F50-850A-41CF-9C72-430F290290C8"),InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
    interface Switch {
        void A();void B();void C();void D();void E();void F();void G();void H();void I();void J();
        void Set([MarshalAs(UnmanagedType.LPWStr)]string id,int role);
    }
    sealed class Row {
        public string name,id;
        public bool selected,active,muted,blocked;
        public int level=-1,peak=-1;
    }
    static T Open<T>(Device d){
        Guid g=typeof(T).GUID;object obj;d.Activate(ref g,23,IntPtr.Zero,out obj);return (T)obj;
    }
    static void ReadSessions(Device d,Row row,HashSet<int> pids){
        var manager=Open<Manager>(d);Sessions sessions=null;
        try{
            manager.Sessions(out sessions);int n;sessions.Count(out n);
            for(int i=0;i<n;i++){
                object obj=null;
                try{
                    sessions.Item(i,out obj);
                    var s=(Session)obj;int state,pid;s.State(out state);
                    if(state!=1||s.Pid(out pid)<0||!pids.Contains(pid))continue;
                    bool mute;float level;
                    var v=(AppVolume)obj;v.Muted(out mute);v.Level(out level);
                    row.blocked=(!row.active||row.blocked)&&(mute||level==0);row.active=true;
                    ((Meter)obj).Peak(out level);
                    row.peak=Math.Max(row.peak,(int)Math.Ceiling(level*100));
                }catch(COMException){}catch(InvalidCastException){}
                finally{if(obj!=null)Marshal.ReleaseComObject(obj);}
            }
        }finally{if(sessions!=null)Marshal.ReleaseComObject(sessions);Marshal.ReleaseComObject(manager);}
    }
    static Row Read(Device d,HashSet<int> pids){
        var row=new Row();d.Id(out row.id);
        Properties props;d.Properties(0,out props);
        try{
            var key=new Key{fmt=new Guid("A45C254E-DF1C-4EFD-8020-67D146A850E0"),pid=14};
            Value v;props.Get(ref key,out v);
            try{row.name=v.type==31?Marshal.PtrToStringUni(v.ptr):"Audio device";}
            finally{PropVariantClear(ref v);}
        }finally{Marshal.ReleaseComObject(props);}
        try{
            var vol=Open<Volume>(d);
            try{float level;vol.Scalar(out level);row.level=(int)Math.Round(level*100);vol.Muted(out row.muted);}
            finally{Marshal.ReleaseComObject(vol);}
        }catch(COMException){}
        try{ReadSessions(d,row,pids);}catch(COMException){}
        return row;
    }
    static string Default(Devices api,int role){
        try{
            Device d;api.Default(0,role,out d);
            try{string id;d.Id(out id);return id;}finally{Marshal.ReleaseComObject(d);}
        }catch(COMException){return null;}
    }
    static string Report(string command){
        var api=(Devices)new Enumerator();Collection list=null;
        var rows=new List<Row>();var pids=new HashSet<int>();
        foreach(var p in Process.GetProcessesByName("Spotify"))using(p)pids.Add(p.Id);
        string error="";
        try{
            api.All(0,1,out list);int n;list.Count(out n);
            for(int i=0;i<n;i++){
                Device d=null;
                try{list.Item(i,out d);rows.Add(Read(d,pids));}
                catch(COMException){}finally{if(d!=null)Marshal.ReleaseComObject(d);}
            }
            if(command.StartsWith("use:")){
                string id=command.Substring(4);
                if(!rows.Exists(r=>r.id==id))error="Output disconnected. Refresh and try again.";
                else{
                    var old=Default(api,0);
                    try{
                        var policy=(Switch)new Policy();
                        try{
                            policy.Set(id,0);
                            try{policy.Set(id,1);}catch{if(old!=null)policy.Set(old,0);throw;}
                        }finally{Marshal.ReleaseComObject(policy);}
                    }catch{error="Choose the output manually in Sound settings.";}
                }
            }else if(command=="bluetooth"||command=="sound"||command=="apps-volume"){
                try{Process.Start(new ProcessStartInfo("ms-settings:"+command){UseShellExecute=true});}
                catch{error="Open Windows Settings manually.";}
            }
            string selected=Default(api,1);
            foreach(var row in rows)row.selected=row.id==selected;
            return new JavaScriptSerializer().Serialize(new {rows,error});
        }finally{if(list!=null)Marshal.ReleaseComObject(list);Marshal.ReleaseComObject(api);}
    }
    public static void Check(string command){Console.WriteLine(Report(command));}
    public static void Serve(NetworkStream stream){
        // One small masked command per authenticated Spotify connection.
        if(stream.ReadByte()!=129)return;
        int b=stream.ReadByte();if(b<128||b>253)return;
        byte[] bytes=new byte[4+b-128];
        for(int i=0;i<bytes.Length;){
            int n=stream.Read(bytes,i,bytes.Length-i);if(n==0)return;i+=n;
        }
        for(int i=4;i<bytes.Length;i++)bytes[i]^=bytes[i%4];
        var text=Report(Encoding.UTF8.GetString(bytes,4,bytes.Length-4));
        byte[] body=Encoding.UTF8.GetBytes(text);
        if(body.Length>65535)return;
        byte[] header=body.Length<126?new byte[]{129,(byte)body.Length}:new byte[]{129,126,(byte)(body.Length>>8),(byte)body.Length};
        stream.Write(header,0,header.Length);stream.Write(body,0,body.Length);
        stream.Write(new byte[]{136,0},0,2);
    }
}
