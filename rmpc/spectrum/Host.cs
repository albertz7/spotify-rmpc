using System;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;
using System.Security.Cryptography;
using System.Threading;

static class Host {
    static bool diagnostic;
    static void Report(string s){if(diagnostic)Console.WriteLine(s);}
    const int Port=17643;
    static readonly string player=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData),@"Spotify\Spotify.exe");
    static bool IsSpotify(Process p){
        return p.SessionId==session && String.Equals(p.MainModule.FileName,player,StringComparison.OrdinalIgnoreCase);
    }
    static readonly int session=Process.GetCurrentProcess().SessionId;

    // Verify the connecting end of the localhost socket belongs to this user's Spotify.
    [DllImport("iphlpapi.dll")]
    static extern uint GetExtendedTcpTable(IntPtr table,ref int size,bool sort,int family,int tableClass,int reserved);
    static bool SpotifyPeer(TcpClient peer){
        int remote=((IPEndPoint)peer.Client.RemoteEndPoint).Port;
        int size=0;
        GetExtendedTcpTable(IntPtr.Zero,ref size,false,2,5,0);
        if(size<4)return false;
        IntPtr table=Marshal.AllocHGlobal(size);
        try{
            if(GetExtendedTcpTable(table,ref size,false,2,5,0)!=0)return false;
            int count=Marshal.ReadInt32(table);
            for(int i=0;i<count;i++){
                IntPtr row=IntPtr.Add(table,4+24*i);
                if(Marshal.ReadInt32(row,4)!=0x0100007f||Marshal.ReadInt32(row,12)!=0x0100007f)continue;
                if(Marshal.ReadByte(row,8)*256+Marshal.ReadByte(row,9)!=remote||
                   Marshal.ReadByte(row,16)*256+Marshal.ReadByte(row,17)!=Port)continue;
                using(Process owner=Process.GetProcessById(Marshal.ReadInt32(row,20)))return IsSpotify(owner);
            }
        }finally{Marshal.FreeHGlobal(table);}
        return false;
    }
    static int SpotifyRoot(){
        int pid=0; DateTime oldest=DateTime.MaxValue;
        foreach(Process p in Process.GetProcessesByName("Spotify"))using(p){
            try{
                if(!IsSpotify(p))continue;
                if(p.MainWindowHandle!=IntPtr.Zero)return p.Id;
                if(p.StartTime<oldest){pid=p.Id;oldest=p.StartTime;}
            }catch(System.ComponentModel.Win32Exception){}catch(InvalidOperationException){}
        }
        return pid;
    }
    static bool Upgrade(NetworkStream stream,out bool outputs){
        outputs=false;
        StringBuilder header=new StringBuilder();
        while(header.Length<8192){
            int v=stream.ReadByte();if(v<0)return false;
            header.Append((char)v);
            if(v==10&&header.ToString().EndsWith("\r\n\r\n"))break;
        }
        string[] lines=header.ToString().Split(new[]{"\r\n"},StringSplitOptions.None);
        outputs=lines[0]=="GET /rmpc-audio-v1 HTTP/1.1";
        if(header.Length>=8192||!outputs&&lines[0]!="GET /rmpc-spectrum-v1 HTTP/1.1")return false;
        var fields=new Dictionary<string,string>(StringComparer.OrdinalIgnoreCase);
        foreach(string line in lines){
            int i=line.IndexOf(':');if(i>0)fields[line.Substring(0,i)]=line.Substring(i+1).Trim();
        }
        string key,origin;
        if(!fields.TryGetValue("Origin",out origin)||!origin.EndsWith(".spotify.com",StringComparison.OrdinalIgnoreCase)
           ||!fields.TryGetValue("Sec-WebSocket-Key",out key)||key.Length!=24||fields["Host"]!="127.0.0.1:"+Port
           ||!fields["Upgrade"].Equals("websocket",StringComparison.OrdinalIgnoreCase))return false;
        using(var sha=SHA1.Create()){
            string accept=Convert.ToBase64String(sha.ComputeHash(Encoding.ASCII.GetBytes(key+"258EAFA5-E914-47DA-95CA-C5AB0DC85B11")));
            byte[] response=Encoding.ASCII.GetBytes("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: "+accept+"\r\n\r\n");
            stream.Write(response,0,response.Length);
        }
        return true;
    }
    static void Serve(TcpClient peer){
        peer.NoDelay=true;peer.ReceiveTimeout=1500;peer.SendTimeout=750;
        if(!SpotifyPeer(peer)){Report("Non-Spotify client refused");return;}
        Report("Accepted Spotify peer");
        var stream=peer.GetStream();
        bool outputs;
        if(!Upgrade(stream,out outputs)){Report("Upgrade refused");return;}
        if(outputs){Outputs.Serve(stream);return;}
        int pid=SpotifyRoot();if(pid==0)return;
        using(var process=Process.GetProcessById(pid))
        using(var audio=new Loopback()){
            audio.Open(pid);Report("Opened Spotify process loopback");
            Bands bands=new Bands();
            var clock=Stopwatch.StartNew();long last=0,sound=0; bool detected=false;
            // The extension only receives. Its first inbound frame is a close.
            while(!peer.Client.Poll(0,SelectMode.SelectRead)){
                if(audio.Read(bands))sound=clock.ElapsedMilliseconds;
                long now=clock.ElapsedMilliseconds;
                if(now-last<30)continue;
                if(process.HasExited)break;
                if(now-sound>60)for(int i=0;i<1600;i++)bands.Sample(0,0);
                bands.Measure();
                stream.Write(bands.Frame,0,bands.Frame.Length);
                if(diagnostic&&!detected){
                    for(int i=2;i<bands.Frame.Length;i++)if(bands.Frame[i]!=0)detected=true;
                    if(detected)Report("Non-zero Spotify frequency bands sent");
                }
                last=now;
            }
            Report("Client disconnected");stream.Write(new byte[]{136,0},0,2);
        }
    }
    [MTAThread]
    static int Main(string[] args){
        if(args.Length==1&&args[0]=="--outputs"){Outputs.Check("status");return 0;}
        if(args.Length==2&&args[0]=="--use-output"){Outputs.Check("use:"+args[1]);return 0;}
        if(args.Length==1&&args[0]=="--test"){
            try{
                Bands.Test();
                using(var audio=new Loopback()){
                    audio.Open(Process.GetCurrentProcess().Id);
                    audio.Read(new Bands());
                    Console.WriteLine("Process loopback initialized on silent self test");
                }
                return 0;
            }catch(Exception e){Console.Error.WriteLine(e);return 1;}
        }
        diagnostic=args.Length==1&&args[0]=="--diagnose";
        var server=new TcpListener(IPAddress.Loopback,Port);
        server.ExclusiveAddressUse=true;
        try{server.Start(2);}catch(SocketException){return 2;}
        for(;;){
            try{using(var peer=server.AcceptTcpClient())Serve(peer);}
            catch(Exception e){Report(e.GetType().Name+": "+e.Message);}
        }
    }
}
