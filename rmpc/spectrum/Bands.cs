using System;

// Real and imaginary inputs hold left and right. Pairing positive and negative
// bins gives stereo power even for out-of-phase music, with one FFT per frame.
sealed class Bands
{
    const int N = 4096, Count = 23;
    readonly double[] left = new double[N], right = new double[N];
    readonly double[] x = new double[N], y = new double[N], window = new double[N];
    readonly int[] rev = new int[N], edges = new int[Count+1];
    readonly double[] levels = new double[Count], db = new double[Count];
    int next;
    double ceiling = -22;
    public readonly byte[] Frame = new byte[Count+2]; // unmasked server WebSocket binary frame

    public Bands()
    {
        Frame[0] = 130; Frame[1] = Count;
        for(int i=0; i<N; i++){
            window[i] = (.5-.5*Math.Cos(2*Math.PI*i/N)) / (N*.5*32768);
            rev[i] = (rev[i>>1]>>1) | ((i&1)*(N>>1));
        }
        for(int b=0;b<=Count;b++)
            edges[b] = (int)Math.Round(35*Math.Pow(16000.0/35,b/(double)Count)*N/44100);
    }
    public void Sample(short l,short r)
    {
        left[next]=l; right[next]=r; next=(next+1)&(N-1);
    }
    public void Measure()
    {
        for(int i=0;i<N;i++){
            int j=(next+i)&(N-1);
            x[rev[i]]=left[j]*window[i]; y[rev[i]]=right[j]*window[i];
        }
        for(int span=2;span<=N;span*=2){
            double c=Math.Cos(-2*Math.PI/span),s=Math.Sin(-2*Math.PI/span);
            for(int start=0;start<N;start+=span){
                double a=1,b=0;
                for(int j=start;j<start+span/2;j++){
                    int k=j+span/2;
                    double re=x[k]*a-y[k]*b, im=x[k]*b+y[k]*a;
                    x[k]=x[j]-re;y[k]=y[j]-im;x[j]+=re;y[j]+=im;
                    double t=a*c-b*s; b=a*s+b*c; a=t;
                }
            }
        }
        double peak=-70;
        for(int i=0;i<Count;i++){
            double power=0;
            for(int k=edges[i];k<edges[i+1];k++)
                power+=x[k]*x[k]+y[k]*y[k]+x[N-k]*x[N-k]+y[N-k]*y[N-k];
            // Logarithmic band energy with a gentle tilt toward quieter treble.
            db[i]=10*Math.Log10(power+1e-15)+i*.48;
            peak=Math.Max(peak,db[i]);
        }
        ceiling=Math.Max(-47,Math.Max(peak+1,ceiling-.16));
        for(int i=0;i<Count;i++){
            double target=Math.Max(0,Math.Min(14,14+(db[i]-ceiling)*.33));
            levels[i]+=(target-levels[i])*(target>levels[i] ? .84 : .23);
            Frame[i+2]=(byte)Math.Round(levels[i]);
        }
    }
    public static void Test()
    {
        foreach(int hz in new[]{55,440,2200,12500}){
            Bands b=new Bands();
            for(int i=0;i<N;i++){
                short v=(short)(11000*Math.Sin(2*Math.PI*i*hz/44100));
                b.Sample(v,(short)-v);
            }
            b.Measure();
            int best=0;
            for(int i=1;i<Count;i++)if(b.Frame[i+2]>b.Frame[best+2])best=i;
            int bin=(int)Math.Round(hz*N/44100.0);
            if(bin<b.edges[best]||bin>=b.edges[best+1]||b.Frame[best+2]<8)throw new Exception("Frequency check failed");
            Console.WriteLine("{0} Hz -> band {1}",hz,best+1);
            for(int i=0;i<N;i++)b.Sample(0,0);
            for(int i=0;i<24;i++)b.Measure();
            for(int i=2;i<b.Frame.Length;i++)if(b.Frame[i]!=0)throw new Exception("Silence check failed");
        }
    }
}
