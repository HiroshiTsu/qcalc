#include <stdio.h>
#include <stdlib.h>
#include <math.h>
// the same loop as the tool (PID on a first-order plant with dead time), with exact steps of the plant and a step finer by `fine`
int main(int c,char**v){double K,tau,L,Kp,Ki,Kd,sp,umin,umax;int fine=atoi(v[1]);while(scanf("%lf%lf%lf%lf%lf%lf%lf%lf%lf",&K,&tau,&L,&Kp,&Ki,&Kd,&sp,&umin,&umax)==9){
 double tEnd=fmax(fmax(10*tau,20*L),1e-6),dt=fmax(tEnd/10000,fmin(tau,L>0?L:tau)/100)/fine;long n=ceil(tEnd/dt),d=lround(L/dt);if(n>20000L*fine)n=20000L*fine;double*u=calloc(n+d+2,8),*y=malloc((n+1)*8);double Y=0,I=0,pe=sp;
 for(long i=0;i<=n;i++){double e=sp-Y,D=i?(e-pe)/dt:0,U=Kp*e+Ki*I+Kd*D;int sat=U>umax||U<umin;U=fmax(umin,fmin(umax,U));if(!sat)I+=e*dt;u[i+d]=U;y[i]=Y;double ud=u[i];Y=K*ud+(Y-K*ud)*exp(-dt/tau);pe=e;}
 double r=y[n],s=r<0?-1:1,mx=-1e300;long im=0;for(long i=0;i<=n;i++)if(s*y[i]>mx){mx=s*y[i];im=i;}double st=0;for(long i=n;i>=0;i--)if(fabs(y[i]-r)>.02*fabs(r)){st=(i+1)*dt;break;}long a=0,b=0;while(a<=n&&s*y[a]<.1*s*r)a++;while(b<=n&&s*y[b]<.9*s*r)b++;
 printf("%.10g %.10g %.10g %.10g %.10g %.10g %.10g\n",fmax(0,(mx-s*r)/(s*r))*100,st,(b-a)*dt,sp-r,s*mx,im*dt,dt*fine);free(u);free(y);}return 0;}
