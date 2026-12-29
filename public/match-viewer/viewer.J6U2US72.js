var Ug=Object.defineProperty;var Ng=(r,e,t)=>e in r?Ug(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var A=(r,e,t)=>Ng(r,typeof e!="symbol"?e+"":e,t);var se={sideX:4096,backY:5120,ceiling:2044,goalHalfW:893,goalH:642.775,goalDepth:880,cornerSum:8064,ballR:92.75},vt=(r,e,t=!1)=>({x:r,y:e,big:t}),lr=[vt(0,-4240),vt(-1792,-4184),vt(1792,-4184),vt(-3072,-4096,!0),vt(3072,-4096,!0),vt(-940,-3308),vt(940,-3308),vt(0,-2816),vt(-3584,-2484),vt(3584,-2484),vt(-1788,-2300),vt(1788,-2300),vt(-2048,-1036),vt(0,-1024),vt(2048,-1036),vt(-3584,0,!0),vt(-1024,0),vt(1024,0),vt(3584,0,!0),vt(-2048,1036),vt(0,1024),vt(2048,1036),vt(-1788,2300),vt(1788,2300),vt(-3584,2484),vt(3584,2484),vt(0,2816),vt(-940,3308),vt(940,3308),vt(-3072,4096,!0),vt(3072,4096,!0),vt(-1792,4184),vt(1792,4184),vt(0,4240)],z3=lr.length,V3=Float64Array.from(lr,r=>r.x),G3=Float64Array.from(lr,r=>r.y),W3=Uint8Array.from(lr,r=>r.big?1:0);var q3=[{x:-2048,y:-2560,yaw:Math.PI*.25},{x:2048,y:-2560,yaw:Math.PI*.75},{x:-256,y:-3840,yaw:Math.PI*.5},{x:256,y:-3840,yaw:Math.PI*.5},{x:0,y:-4608,yaw:Math.PI*.5}];var _a=class{constructor(){A(this,"px",0);A(this,"py",0);A(this,"pz",0);A(this,"fx",1);A(this,"fy",0);A(this,"fz",0);A(this,"rx",0);A(this,"ry",1);A(this,"rz",0);A(this,"ux",0);A(this,"uy",0);A(this,"uz",1);A(this,"focal",800);A(this,"cx",0);A(this,"cy",0);A(this,"near",50);A(this,"worldNear",500);A(this,"sx",0);A(this,"sy",0);A(this,"depth",0);A(this,"scale",0)}set(e,t,n,i,s,o,a,l,c,h,u,f){this.px=e,this.py=t,this.pz=n;let d=i-e,p=s-t,y=o-n,g=Math.hypot(d,p,y)||1;d/=g,p/=g,y/=g;let m=l*y-c*p,w=c*d-a*y,b=a*p-l*d;g=Math.hypot(m,w,b)||1,m/=g,w/=g,b/=g,this.ux=p*b-y*w,this.uy=y*m-d*b,this.uz=d*w-p*m,this.fx=d,this.fy=p,this.fz=y,this.rx=m,this.ry=w,this.rz=b,this.focal=f/2/Math.tan(h/2),this.cx=u/2,this.cy=f/2}project(e,t,n){let i=e-this.px,s=t-this.py,o=n-this.pz,a=i*this.fx+s*this.fy+o*this.fz;if(this.depth=a,a<this.near)return!1;let l=this.focal/a;return this.scale=l,this.sx=this.cx+(i*this.rx+s*this.ry+o*this.rz)*l,this.sy=this.cy-(i*this.ux+s*this.uy+o*this.uz)*l,!0}depthOf(e,t,n){return(e-this.px)*this.fx+(t-this.py)*this.fy+(n-this.pz)*this.fz}};function Kc(){return{data:new Float32Array(51),frame:0,alpha:0,clock:0,phase:0,blue:0,orange:0}}var Q3=Math.PI*2,Sa=600;var N0=new Float64Array(4),B0=new Float64Array(4),Be=new Float64Array(9);function Bg(r,e,t){let n=Math.cos(r),i=Math.sin(r),s=Math.cos(e),o=Math.sin(e),a=Math.cos(t),l=Math.sin(t);Be[0]=n*s,Be[1]=-i*a-n*o*l,Be[2]=i*l-n*o*a,Be[3]=i*s,Be[4]=n*a-i*o*l,Be[5]=-n*l-i*o*a,Be[6]=o,Be[7]=s*l,Be[8]=s*a}function Hg(r){let e=Be[0]+Be[4]+Be[8];if(e>0){let t=.5/Math.sqrt(e+1);r[0]=.25/t,r[1]=(Be[7]-Be[5])*t,r[2]=(Be[2]-Be[6])*t,r[3]=(Be[3]-Be[1])*t}else if(Be[0]>Be[4]&&Be[0]>Be[8]){let t=2*Math.sqrt(1+Be[0]-Be[4]-Be[8]);r[0]=(Be[7]-Be[5])/t,r[1]=.25*t,r[2]=(Be[1]+Be[3])/t,r[3]=(Be[2]+Be[6])/t}else if(Be[4]>Be[8]){let t=2*Math.sqrt(1+Be[4]-Be[0]-Be[8]);r[0]=(Be[2]-Be[6])/t,r[1]=(Be[1]+Be[3])/t,r[2]=.25*t,r[3]=(Be[5]+Be[7])/t}else{let t=2*Math.sqrt(1+Be[8]-Be[0]-Be[4]);r[0]=(Be[3]-Be[1])/t,r[1]=(Be[2]+Be[6])/t,r[2]=(Be[5]+Be[7])/t,r[3]=.25*t}}function ys(r,e,t,n,i){Bg(r,e,t),Hg(N0),n.set(N0,i)}function go(r,e,t){let[n,i,s,o]=r,a=1/Math.sqrt(n*n+i*i+s*s+o*o);n*=a,i*=a,s*=a,o*=a;let l=1-2*(s*s+o*o),c=2*(i*s-n*o),h=2*(i*s+n*o),u=1-2*(i*i+o*o),f=2*(i*o-n*s),d=2*(s*o+n*i),p=1-2*(i*i+s*s);if(f>.999999||f<-.999999){e[t+3]=Math.atan2(-c,u),e[t+4]=f>0?Math.PI/2:-Math.PI/2,e[t+5]=0;return}e[t+3]=Math.atan2(h,l),e[t+4]=Math.asin(f),e[t+5]=Math.atan2(d,p)}var pn=new Float64Array(16);function zg(r,e,t,n,i,s,o,a){let l=0;for(let c of[e,t,n,i]){if(ys(r[c+3],r[c+4],r[c+5],pn,l),l>0&&pn[l]*pn[l-4]+pn[l+1]*pn[l-3]+pn[l+2]*pn[l-2]+pn[l+3]*pn[l-1]<0)for(let h=l;h<l+4;h++)pn[h]=-pn[h];l+=4}for(let c=0;c<4;c++)B0[c]=Ta(pn[4+c],pn[8+c],(pn[8+c]-pn[c])/2,(pn[12+c]-pn[4+c])/2,s);go(B0,o,a)}function Ta(r,e,t,n,i){let s=i*i,o=s*i;return(2*o-3*s+1)*r+(o-2*s+i)*t+(3*s-2*o)*e+(o-s)*n}function Qc(r,e,t,n,i,s,o,a){let l=r.data,c=e*51+t,h=c+51,u=w=>Math.hypot(l[w+51]-l[w],l[w+51+1]-l[w+1],l[w+51+2]-l[w+2]);if(n===0||e+1>=r.frames||u(c)>i)return o[a]=l[c],o[a+1]=l[c+1],o[a+2]=l[c+2],0;let f=e>0&&u(c-51)<=i,d=e+2<r.frames&&u(h)<=i,p=0,y=0;for(let w=0;w<3;w++){let b=l[h+w]-l[c+w];f&&(p+=(b-l[c+w]+l[c-51+w])**2),d&&(y+=(l[h+51+w]-l[h+w]-b)**2)}let g=(s/r.hz)**2,m=p>g&&y>g;for(let w=0;w<3;w++){let b=l[h+w]-l[c+w],v=f?l[c+w]-l[c-51+w]:b,M=d?l[h+51+w]-l[h+w]:b;o[a+w]=Ta(l[c+w],l[h+w],m?v:p>g?b:(v+b)/2,m?M:y>g?b:(b+M)/2,n)}return n}var z0=200,Vg=450,H0=new WeakMap;function Gg(r,e){let t=H0.get(r.events);for(t||H0.set(r.events,t={upto:0,at:new Map});t.upto<r.events.length;t.upto++){let n=r.events[t.upto];if(n.type!=="touch"||n.x===void 0||n.y===void 0||n.z===void 0)continue;let i=n.t*r.hz,s=Math.floor(i+.001),o=t.at.get(s)??[];o.push(Math.max(0,i-s),n.x,n.y,n.z),t.at.set(s,o)}return t.at.get(e)}function V0(r,e,t,n){let i=Gg(r,e);if(!i||e+1>=r.frames)return!1;let s=r.data,o=e*51,a=o+51;for(let f=0;f<i.length;f+=4)if(Math.hypot(i[f+1]-s[o],i[f+2]-s[o+1],i[f+3]-s[o+2])>260||Math.hypot(i[f+1]-s[a],i[f+2]-s[a+1],i[f+3]-s[a+2])>260)return!1;let l=0,c=s[o],h=s[o+1],u=s[o+2];for(let f=0;f<=i.length;f+=4){let d=f===i.length,p=d?1:i[f],y=d?s[a]:i[f+1],g=d?s[a+1]:i[f+2],m=d?s[a+2]:i[f+3];if(t<=p||d){let w=p>l?(t-l)/(p-l):1;return n[0]=c+(y-c)*w,n[1]=h+(g-h)*w,n[2]=u+(m-u)*w,!0}l=p,c=y,h=g,u=m}return!1}function bs(r,e){let t=e*r.hz,n=r.frames-1;return t<0?0:t>n?n:t}function Jc(r,e,t){let n=bs(r,e),i=Math.floor(n),s=i+1<r.frames?i+1:i,o=n-i,a=r.data,l=i*51,c=s*51,h=t.data;V0(r,i,o,h)||Qc(r,i,0,o,Sa*2,z0,h,0);for(let u=0;u<6;u++){let f=3+u*8,d=l+f,p=c+f,y=Qc(r,i,f,o,Sa,Vg,h,f),g=a[d+3],m=a[d+4],w=a[d+5];if(y===0||g===a[p+3]&&m===a[p+4]&&w===a[p+5])h[f+3]=g,h[f+4]=m,h[f+5]=w;else{let b=x=>Math.hypot(a[x+51]-a[x],a[x+51+1]-a[x+1])>Sa,v=i>0&&!b(d-51)?d-51:d,M=s+1<r.frames&&!b(p)?p+51:p;zg(a,v,d,p,M,y,h,f)}h[f+6]=a[d+6]+(a[p+6]-a[d+6])*y,h[f+7]=a[d+7]}return t.frame=i,t.alpha=o,t.clock=r.clock[i],t.phase=r.phase[i],t.blue=r.score[i*2],t.orange=r.score[i*2+1],t}function Ea(r,e,t){let n=bs(r,e),i=Math.floor(n);V0(r,i,n-i,t)||Qc(r,i,0,n-i,Sa*2,z0,t,0)}function eh(r,e,t){return(r.pads[e*5+(t>>3)]&1<<(t&7))!==0}var vs=Math.PI/180,Ft={fov:110,distance:270,height:100,angle:-4,stretch:55,stretchTau:.35,swingTau:.05,swingMax:8,liftTau:.06,settle:.1,wide:.5,wideFrom:90,nearBall:240,nearHigh:.15,rest:120,lean:1,leanFrom:300,keepCar:28,keepCarSide:14,keepCarUp:2,floorRoom:32,roofRoom:50,near:20,carSize:.55},hr={ball:2200,off:115,speed:700,holds:1,most:1.4,rest:4,backBall:1700,backOff:85},Wg={1:{roof:.9,far:0,near:.6,most:2.4,rest:.8,ball:2200,back:1900},2:{roof:.75,far:0,near:.4,most:1.6,rest:2.5,ball:2200,back:1800},3:{roof:0,far:0,near:0,most:hr.most,rest:hr.rest,ball:hr.ball,back:hr.backBall}},Aa={near:120,low:80,high:230,holds:.2},Ra={near:750,off:25,high:260,holds:.35},th=0,Oi=1,cr=2;function nh(r,e,t){let n=Math.sin(r*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)}var Ti=1,Ca=2,G0=4,Ui=6,W0=r=>(r%=Math.PI*2,r>Math.PI?r-Math.PI*2:r<-Math.PI?r+Math.PI*2:r),yo=(r,e,t)=>r<e?e:r>t?t:r,qg=Float64Array.from({length:2049},(r,e)=>1+Math.cos(Math.PI*e/2048)),La=class{constructor(){A(this,"rec",null);A(this,"segEnd",new Int32Array(0));A(this,"tracks",new Array(12).fill(null))}setRecording(e){this.rec!==null&&this.rec.events===e.events&&e.frames>=this.rec.frames||this.tracks.fill(null),this.rec=e;let n=new Int32Array(e.frames),i=e.frames-1;for(let s=e.frames-1;s>=0;s--)n[s]=i,e.phase[s]===0&&(s===0||e.phase[s-1]!==0)&&(i=s-1);this.segEnd=n}track(e,t){let n=this.rec;if(!n)return null;let i=e*2+(t?1:0),s=this.tracks[i];return(!s||s.n<n.frames)&&(s=this.tracks[i]=this.run(n,e,t,s)),s}all(){for(let e=0;e<6;e++)this.track(e,!1)}*catchUp(){for(let e=0;e<this.tracks.length;e++)this.tracks[e]&&(this.track(e>>1,(e&1)===1),yield)}at(e,t,n,i,s,o,a){let l=this.rec;if(!l||l.frames<1)return!1;let c=this.track(e,o),h=Math.max(0,Math.min(l.frames-1,Math.floor(t))),u=Math.min(l.frames-1,h+1),f=c.flags[h]&Ti,d=c.flags[u]&Ca||(c.flags[u]&Ti)!==f?0:t-h,p=c.data,y=h*Ui,g=u*Ui,m=h>0&&!(c.flags[h]&Ca)&&(c.flags[h-1]&Ti)===f?y-Ui:y,w=d>0&&u+1<l.frames&&!(c.flags[u+1]&Ca)&&(c.flags[u+1]&Ti)===f?g+Ui:g,b=T=>d===0?p[y+T]:Ta(p[y+T],p[g+T],(p[g+T]-p[m+T])/2,(p[w+T]-p[y+T])/2,d);a.x=b(0)+(f?0:n),a.y=b(1)+(f?0:i),a.z=b(2)+(f?0:s);let v=b(3),M=b(4),x=b(5),_=Math.hypot(v,M,x)||1;return a.lx=v/_,a.ly=M/_,a.lz=x/_,!0}drivesAway(e,t,n,i,s,o){let a=n*51,l=a+3+i*8;if(n<1||((e[l+7]|0)&8)===0)return!1;let c=(e[l]-e[l-51])*t,h=(e[l+1]-e[l+1-51])*t,u=Math.hypot(c,h),f=e[a]-e[l],d=e[a+1]-e[l+1],p=Math.hypot(f,d);return e[l+2]>120||u<hr.speed||p<(s?o.back:o.ball)?!1:(c*f+h*d)/(u*p)<Math.cos((s?hr.backOff:hr.off)*vs)}withBall(e,t,n,i){let s=t*51,o=s+3+n*8,a=e[s]-e[o],l=e[s+1]-e[o+1],c=e[s+2]-e[o+2],h=Math.hypot(a,l),u=e[o+2]<160&&h<Aa.near&&c>Aa.low&&c<Aa.high,f=h>1?(a*Math.cos(e[o+3])+l*Math.sin(e[o+3]))/h:1,d=e[o+2]<60&&(u||h<Ra.near&&e[s+2]<Ra.high&&f>Math.cos(Ra.off*vs));i.since[Oi]=u?i.since[Oi]<0?t:i.since[Oi]:-1,i.since[cr]=d?i.since[cr]<0?t:i.since[cr]:-1}run(e,t,n,i){let s=e.frames,o=new Float32Array(s*Ui),a=new Uint8Array(s),l=i?{...i,data:o,flags:a,since:[...i.since]}:{n:0,data:o,flags:a,lookYaw:0,lookPitch:0,stretch:0,tx:1,ty:0,away:-1,why:th,since:[-1,-1,-1],rest:0};i&&(o.set(i.data),a.set(i.flags));let c=e.data,h=e.hz,u=1/h,f=_=>1-Math.exp(-u/_),d=f(Ft.swingTau),p=f(Ft.liftTau),y=f(Ft.stretchTau),g=f(.25),m=Ft.swingMax*u,w=Math.round(hr.holds*h),b=Wg[e.size??3],v=l.n,M={yaw:new Float64Array(s-v),lift:new Float64Array(s-v),dist:new Float64Array(s-v),first:v},x=l.n;for(let _=l.n;_<s;_++){let T=_*51,S=T+3+t*8,E=_*Ui,R=c[T],L=c[T+1],k=c[T+2],I=c[S],N=c[S+1],U=c[S+2];if((c[S+7]|0)&4&&_>0){a[_-1]&Ti||this.draw(e,t,l,M,x,_),a[_]=Ti;let qe=E-Ui,ct=a[_-1]&Ti;for(let rt=0;rt<3;rt++)o[E+rt]=o[qe+rt]+(ct?0:c[S-51+rt]);let z=R-o[E],Tn=L-o[E+1],mt=k-o[E+2];l.lookYaw+=yo(W0(Math.atan2(Tn,z)-l.lookYaw)*d,-m,m),l.lookPitch+=(yo(Math.atan2(mt,Math.hypot(z,Tn)||1),-.9,.9)-l.lookPitch)*p,this.look(o,E,l.lookYaw,l.lookPitch),l.away=-1;continue}let H=S-51,O=_>0?Math.hypot(I-c[H],N-c[H+1],U-c[H+2]):1e9,B=_===0||(a[_-1]&Ti)!==0||O>600||e.phase[_]===0&&e.phase[_-1]!==0,j=B?0:O*h;B&&(_>x&&!(a[_-1]&Ti)&&this.draw(e,t,l,M,x,_),a[_]=Ca,x=_);let ne=Math.cos(c[S+4]),ue=Math.cos(c[S+3])*ne,me=Math.sin(c[S+3])*ne;if(B&&(l.away=-1),n&&!B){b.roof>0&&this.withBall(c,_,t,l);let qe=l.why;if(l.away>=0&&qe!==th)l.since[qe]<0||e.phase[_]!==1?(l.away=-1,l.rest=_+.4*h):qe===cr&&l.since[Oi]>=0&&(l.why=Oi);else if(l.away>=0)(_-l.away>b.most*h||!this.drivesAway(c,h,_,t,!0,b))&&(l.away=-1,l.rest=_+b.rest*h);else if(b.roof>0&&e.phase[_]===1&&l.since[Oi]>=0&&_-l.since[Oi]===Math.round(Aa.holds*h)&&nh(t,l.since[Oi],1)<b.roof)l.away=_,l.why=Oi;else if(b.near>0&&e.phase[_]===1&&l.since[cr]>=0&&_-l.since[cr]===Math.round(Ra.holds*h)&&nh(t,l.since[cr],2)<b.near)l.away=_,l.why=cr;else if(_>=l.rest&&e.phase[_]===1&&_+w<=this.segEnd[_]){let ct=!0;for(let z=_;ct&&z<=_+w;z+=3)ct=this.drivesAway(c,h,z,t,z>_,b);ct&&b.far<1&&nh(t,_,3)>=b.far&&(ct=!1,l.rest=_+w*2),ct&&(l.away=_,l.why=th)}}let q=l.away>=0,ee=j>200?1/j/u:0,de=ee?(I-c[H])*ee:ue,ce=ee?(N-c[H+1])*ee:me,Pe=B?1:g;l.tx+=(de-l.tx)*Pe,l.ty+=(ce-l.ty)*Pe;let Ue=_-v,ze=k-U,yt=Math.hypot(R-I,L-N);q?M.yaw[Ue]=Math.atan2(l.ty,l.tx):(M.yaw[Ue]=yt<Ft.nearBall+Math.max(0,ze)*Ft.nearHigh?NaN:Math.atan2(L-N,R-I),ze>0&&(M.lift[Ue]=Math.min(ze/Math.hypot(yt,ze)*Ft.lean,ze/Ft.leanFrom))),l.stretch=B?0:l.stretch+(Ft.stretch*Math.min(1,j/2300)-l.stretch)*y,M.dist[Ue]=Ft.distance+l.stretch,q&&(a[_]|=G0)}return s>x&&!(a[s-1]&Ti)&&this.draw(e,t,l,M,x,s),l.n=s,l}draw(e,t,n,i,s,o){let a=o-s,l=e.hz,c=e.data,h=s-i.first,u=i.yaw.slice(h,h+a),f=-1;for(let x=0;x<=a;x++)if(!(x<a&&Number.isNaN(u[x]))){if(x<a&&f>=0&&(u[x]=u[f]+W0(u[x]-u[f])),f<0&&x===a)u.fill(c[s*51+3+t*8+3]);else for(let _=f+1;_<x;_++){let T=f<0?1:x===a?0:(_-f)/(x-f);u[_]=T===1?u[x]:u[f]+(T>0?(u[x]-u[f])*T*T*(3-2*T):0)}f=x}let d=new Float64Array(a),p=Math.round(.4*l);for(let x=0;x<a;x++){let _=u[x],T=u[x],S=Math.min(a-1,x+p);for(let E=Math.max(0,x-p);E<=S;E++){let R=u[E];R<_?_=R:R>T&&(T=R)}d[x]=Math.min(1,(T-_)/(Ft.wideFrom*vs))}let y=new Float64Array(a+1);for(let x=0;x<a;x++)y[x+1]=y[x]+d[x];let g=new Float64Array(a);for(let x=0;x<a;x++){let _=Math.max(0,x-p),T=Math.min(a,x+p+1);g[x]=Math.min((Ft.settle+(Ft.wide-Ft.settle)*((y[T]-y[_])/(T-_)))*l,x,a-1-x)}let m=x=>{let _=new Float64Array(a);for(let T=0;T<a;T++){let S=g[T]+1,E=0,R=0,L=Math.min(a-1,Math.floor(T+S));for(let k=Math.max(0,Math.ceil(T-S));k<=L;k++){let I=qg[Math.round(Math.abs(k-T)/S*2048)];E+=x[k]*I,R+=I}_[T]=E/R}return _},w=m(u),b=m(i.lift.subarray(h,h+a)),v=new Float64Array(a);for(let x=0;x<a;x++){let _=(s+x)*51,T=_+3+t*8,S=(s+x)*Ui,E=c[T+2],R=i.dist[h+x],L=yo(E+Ft.rest*(1-b[x]),Ft.floorRoom,se.ceiling-Ft.roofRoom)-E,k=Math.sqrt(Math.max(.1*R*R,R*R-L*L));n.data[S]=-Math.cos(w[x])*k,n.data[S+1]=-Math.sin(w[x])*k,n.data[S+2]=L;let I=Math.hypot(c[_]-c[T]-n.data[S],c[_+1]-c[T+1]-n.data[S+1]);v[x]=n.flags[s+x]&G0?0:yo(Math.atan2(c[_+2]-E-L,Math.max(150,I)),-1,1)}let M=m(v);for(let x=0;x<a;x++){let _=(s+x)*Ui;this.look(n.data,_,w[x],M[x]+Ft.angle*vs),this.holdCar(n.data,_,n.data[_],n.data[_+1],n.data[_+2]-20)}n.lookYaw=w[a-1],n.lookPitch=M[a-1]+Ft.angle*vs}look(e,t,n,i){let s=Math.cos(i);e[t+3]=Math.cos(n)*s,e[t+4]=Math.sin(n)*s,e[t+5]=Math.sin(i)}holdCar(e,t,n,i,s){let o=Math.hypot(n,i,s)||1,a=-n/o,l=-i/o,c=-s/o,h=e[t+3],u=e[t+4],f=e[t+5],d=yo(a*h+l*u+c*f,-1,1),p=Math.acos(d),y=Math.hypot(a-h,l-u,c-f)||1,g=Math.hypot(a-h,l-u)/y,m=(Ft.keepCar+Ft.keepCarSide*g*g+Ft.keepCarUp*(1-g*g)**4)*vs;if(p<=m)return;let w=h-a*d,b=u-l*d,v=f-c*d,M=Math.hypot(w,b,v);if(M<1e-4)return;w/=M,b/=M,v/=M;let x=Math.cos(m),_=Math.sin(m);e[t+3]=a*x+w*_,e[t+4]=l*x+b*_,e[t+5]=c*x+v*_}};var Bt={page:"#070a11",raised:"#0a0e17",floor:"#0c1322",floorEdge:"#101a2e",hair:"rgba(141, 154, 179, 0.13)",hairStrong:"rgba(141, 154, 179, 0.26)",marking:"rgba(170, 186, 214, 0.22)",text:"#e9eef8",textDim:"#8d9ab3",textMute:"#7c8aa3",orange:"#ff6a1a",blueUi:"#7aa5ff",blueCar:"#3d7dff",amber:"#f2b544",ball:"#d9e0ec",shadow:"#000000"},gn={rgb:[[61,125,255],[255,106,26]],light:["#8fb4ff","#ffa266"],box:["#3d7dff","#ff6a1a"],ui:[Bt.blueUi,Bt.orange],haze:["#4f7dff","#ff7a2a"],led:["#00b8ff","#ff9568"],mark:[Bt.blueUi,"#ff8a3d"],secondary:["#163172","#7a2c08"]},q0=gn.rgb.map(r=>[...r]),bo=[...gn.light],ot=[...gn.box],ui=[...gn.ui],Pa=[...gn.haze],vo=[...gn.led],ka=[...gn.mark],Ia=[...gn.secondary];function X0(r){let e=parseInt(r.replace("#","").slice(0,6),16);return[e>>16&255,e>>8&255,e&255]}function Xg(r){return`#${r.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join("")}`}function ws(r,e,t=[255,255,255]){let n=X0(r);return Xg(n.map((i,s)=>i+(t[s]-i)*e))}function $0(r){let e=r&&r.every(t=>/^#[0-9a-f]{6}$/i.test(t));for(let t=0;t<2;t++){if(!e){q0[t]=[...gn.rgb[t]],bo[t]=gn.light[t],ot[t]=gn.box[t],ui[t]=gn.ui[t],Pa[t]=gn.haze[t],vo[t]=gn.led[t],ka[t]=gn.mark[t],Ia[t]=gn.secondary[t];continue}let n=r[t];q0[t]=X0(n),ot[t]=n.toLowerCase(),bo[t]=ws(n,.4),ui[t]=ws(n,.22),Pa[t]=ws(n,.08),vo[t]=ws(n,.3),ka[t]=ws(n,.18),Ia[t]=ws(n,.62,[0,0,0])}}var _s=48,K0=new Float32Array(_s),J0=new Float32Array(_s);for(let r=0;r<_s;r++)K0[r]=Math.cos(r/_s*Math.PI*2),J0[r]=Math.sin(r/_s*Math.PI*2);function ed(r,e,t,n,i,s,o=1){for(let a=0;a<_s;a+=o)e.project(t+K0[a]*s,n+J0[a]*s,i)&&(a===0?r.moveTo(e.sx,e.sy):r.lineTo(e.sx,e.sy));r.closePath()}function sh(r,e){let t=0,n=r.length;for(;t<n;){let i=t+n>>1;r[i].t<e?t=i+1:n=i}return t}var Yg=.7;function td(r,e,t,n,i,s,o){let a=sh(t,n-Yg);for(;a<t.length;a++){let l=t[a];if(l.t>n)break;let c=n-l.t;if(l.type!=="touch"&&l.type!=="shot"&&l.type!=="save"&&l.type!=="demo")continue;let h=l.x,u=l.y,f=l.z;if(h===void 0||u===void 0){let m=s(l.t);h=m[0],u=m[1],f=m[2]}if(f===void 0&&(f=0),!e.project(h,u,f))continue;let d=e.sx,p=e.sy,y=e.scale*o,g=l.team??(l.car!==void 0?l.car<3?0:1:0);if(l.type==="touch"){if(c>.3)continue;let w=c/.3,b=1-(1-w)*(1-w);r.globalAlpha=.95*(1-w),r.strokeStyle=ui[g],r.lineWidth=1.5,r.beginPath(),r.arc(d,p,Math.max(4,y*(se.ballR+20+140*b)),0,Math.PI*2),r.stroke()}else if(l.type==="shot"||l.type==="save"){if(c>.5)continue;let w=c/.5,b=1-(1-w)*(1-w);if(r.globalAlpha=.95*(1-w),r.strokeStyle=ui[g],r.lineWidth=2,r.beginPath(),r.arc(d,p,Math.max(6,y*(se.ballR+60+300*b)),0,Math.PI*2),r.stroke(),r.strokeStyle=Bt.text,r.lineWidth=1,r.beginPath(),r.arc(d,p,Math.max(4,y*(se.ballR+30+150*b)),0,Math.PI*2),r.stroke(),l.type==="save"){let v=Math.max(6,y*(se.ballR+120));r.strokeStyle=ui[g],r.lineWidth=2,r.beginPath(),r.moveTo(d-v,p),r.lineTo(d+v,p),r.stroke()}}else{if(!i||c>.6)continue;r.strokeStyle=Bt.text,r.lineCap="round",r.globalAlpha=.8,r.lineWidth=1.5;let m=Math.max(4,y*110);r.beginPath(),r.moveTo(d-m,p-m),r.lineTo(d+m,p+m),r.moveTo(d+m,p-m),r.lineTo(d-m,p+m),r.stroke()}}r.globalAlpha=1}var Br={resetLife:.42,resetFrom:8,resetTo:85,resetLine:1.3,resetAlpha:.95},Ct={life:.55,smoke:4,smokeFrom:20,smokeTo:48,drift:80,rise:38,smokeAlpha:.55,flashLife:.18,flashFrom:24,flashTo:56,flashAlpha:1,sparks:4,sparkLife:.22,sparkReach:100,sparkLen:26,sparkLine:1.5,floorZ:60,floorLift:8,flipDrop:14};function Y0(r,e,t,n,i){let s=3+t*8+7;for(let o=e;o>0&&o>=e-i;o--){let a=(r[o*51+s]|0)&n,l=(r[(o-1)*51+s]|0)&n;if(a&&!l)return o}return-1}function Zg(r,e,t,n){let i=3+t*8;for(let s=e;s>0&&s>=e-n;s--){let o=r[s*51+i+7]|0;if(!((r[(s-1)*51+i+7]|0)&8)||o&12)continue;let l=r[(s-1)*51+i+2];if(!(l>Ct.floorZ)&&!(r[s*51+i+2]-l<4))return s}return-1}function ih(r,e){let t=Math.imul(r|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}var Fa=128,Z0={};function Da(r){let e=Z0[r];if(e)return e;let t=document.createElement("canvas");t.width=t.height=Fa;let n=t.getContext("2d"),i=Fa/2;if(n){let s=n.createRadialGradient(i,i,0,i,i,i);r==="smoke"?(s.addColorStop(0,"rgba(14,14,16,1)"),s.addColorStop(.6,"rgba(14,14,16,0.75)"),s.addColorStop(1,"rgba(14,14,16,0)")):(s.addColorStop(0,"rgba(255,222,150,1)"),s.addColorStop(.35,"rgba(255,150,40,0.9)"),s.addColorStop(1,"rgba(255,100,20,0)")),n.fillStyle=s,n.fillRect(0,0,Fa,Fa)}return Z0[r]=t,t}function nd(r){r.save(),r.globalAlpha=.01,r.drawImage(Da("smoke"),4,4,30,30),r.drawImage(Da("flash"),40,4,17.5,17.5),r.strokeStyle=ui[0];for(let[e,t]of[[6,1.5],[40,2],[120,1]])r.lineWidth=t,r.beginPath(),r.arc(150,150,e,0,Math.PI*2),r.stroke();for(let e of["butt","round"])r.lineCap=e,r.beginPath(),r.moveTo(10,60),r.lineTo(31,74),r.moveTo(40,60),r.lineTo(52,91),r.stroke();r.fillStyle=Bt.page,r.fillRect(0,0,r.canvas.width,r.canvas.height),r.restore()}function j0(r,e,t,n,i,s,o,a,l,c){let h=a/Ct.life,u=1-(1-h)*(1-h),f=Math.min(1,a/.05),d=Ct.smokeAlpha*f*Math.pow(1-h,1.6);for(let m=0;m<Ct.smoke;m++){let w=ih(c,m*3+1),b=ih(c,m*3+2),v=(m+w*.8)/Ct.smoke*Math.PI*2,M=Math.cos(v)*.75+s*.7,x=Math.sin(v)*.75+o*.7,_=Math.hypot(M,x)||1;M/=_,x/=_;let T=Ct.drift*l*u*(.55+.45*b);if(!e.project(t+M*T,n+x*T,i+Ct.rise*l*u*(.4+.6*w)))continue;let S=Math.max(1.5,e.scale*l*(Ct.smokeFrom+(Ct.smokeTo-Ct.smokeFrom)*u)*(.8+.4*b));r.globalAlpha=d,r.drawImage(Da("smoke"),e.sx-S,e.sy-S,S*2,S*2)}if(r.globalAlpha=1,!e.project(t,n,i))return;let p=e.sx,y=e.sy,g=e.scale*l;if(a<Ct.flashLife){let m=a/Ct.flashLife,w=Ct.flashAlpha*(1-m)*(1-m),b=Math.max(2,g*(Ct.flashFrom+(Ct.flashTo-Ct.flashFrom)*(1-(1-m)*(1-m))));r.globalAlpha=w,r.drawImage(Da("flash"),p-b,y-b,b*2,b*2),r.globalAlpha=1}if(a<Ct.sparkLife){let m=a/Ct.sparkLife,w=1-(1-m)*(1-m);r.strokeStyle="#ffa23a",r.lineWidth=Ct.sparkLine,r.globalAlpha=1-m,r.beginPath();for(let b=0;b<Ct.sparks;b++){let v=ih(c,40+b),M=(b+v)/Ct.sparks*Math.PI*2+.4,x=Math.cos(M),_=Math.sin(M)*.6,T=g*Ct.sparkReach*w*(.7+.3*v),S=Math.max(0,T-g*Ct.sparkLen);r.moveTo(p+x*S,y+_*S),r.lineTo(p+x*T,y+_*T)}r.stroke(),r.globalAlpha=1}}function Q0(r,e,t,n,i){let s=3+n*8,o=Math.max(0,t-1)*51+s,a=Math.min(e-1,t+1)*51+s,l=r[a]-r[o],c=r[a+1]-r[o+1],h=Math.hypot(l,c);h<8?(i[0]=0,i[1]=0):(i[0]=-l/h,i[1]=-c/h)}var Ms=new Float32Array(2);function id(r,e,t,n,i,s,o){let a=t.data,l=t.hz,c=Math.min(t.frames-1,Math.floor(n*l+1e-6));if(c<1)return;let h=Math.ceil(Br.resetLife*l),u=Math.ceil(Ct.life*l);for(let f=0;f<6;f++){if(!o){let b=Zg(a,c,f,u);if(b>0){let M=n-b/l;if(M>=0&&M<Ct.life){let x=(b-1)*51+3+f*8;Q0(a,t.frames,b,f,Ms),j0(r,e,a[x],a[x+1],Ct.floorLift,Ms[0],Ms[1],M,i,b*8+f)}}let v=Y0(a,c,f,16,u);if(v>0){let M=n-v/l;if(M>=0&&M<Ct.life){let x=v*51+3+f*8;Q0(a,t.frames,v,f,Ms),j0(r,e,a[x],a[x+1],Math.max(Ct.floorLift,a[x+2]-Ct.flipDrop),Ms[0],Ms[1],M,i,v*8+f+4096)}}}if((a[c*51+3+f*8+7]|0)&4)continue;let d=Y0(a,c,f,64,h);if(d<=0)continue;let p=n-d/l;if(p<0||p>=Br.resetLife)continue;let y=d*51,g=y+3+f*8;if(!e.project((a[y]+a[g])/2,(a[y+1]+a[g+1])/2,(a[y+2]+a[g+2])/2))continue;let m=p/Br.resetLife,w=1-(1-m)*(1-m);r.strokeStyle=Bt.text,r.lineWidth=Br.resetLine,r.globalAlpha=Br.resetAlpha*(1-m),r.beginPath(),r.arc(e.sx,e.sy,Math.max(3,e.scale*s*(se.ballR*.55+Br.resetFrom+Br.resetTo*w)),0,Math.PI*2),r.stroke()}r.globalAlpha=1}var Hr={touch:2,center:10,clear:20,shot:10,save:50,epicSave:75,assist:50,goal:100,aerialGoal:20,longGoal:20,overtimeGoal:25,hatTrick:25,playmaker:25,savior:25,extermination:20},Ss=r=>r<3?0:1,ad=r=>r===0?1:-1,Kn={touchGap:1,zoneR:2300,centerWithin:5,clearWithin:3,frame:250,arrive:1.6,shotWithin:5,epic:.35,aerialZ:500,longGoal:6e3},rd=se.goalH/2,Oa=se.ballR,wo=650;function xo(r,e,t,n){let i=se.backY-e*n;return r*r+i*i+(t-rd)*(t-rd)<Kn.zoneR*Kn.zoneR}function jg(r,e,t,n,i,s,o){let a=i*o;if(a<100)return-1;let l=Math.max(0,(se.backY-e*o)/a);if(l>Kn.arrive||Math.abs(r+n*l)>se.goalHalfW-Oa+Kn.frame)return-1;let c=l,h=Math.max(0,t-Oa),u=s;for(let f=0;f<6;f++){let d=(u+Math.sqrt(u*u+2*wo*h))/wo;if(d>=c)break;if(c-=d,h=0,u=(wo*d-u)*.6,u<60){u=0,c=0;break}}return h+u*c-wo/2*c*c+Oa>se.goalH-Oa+Kn.frame?-1:l}var sd=new WeakMap;function Ua(r){let e=sd.get(r);if(e&&e.frames===r.frames)return e.out;let t={shots:[],saves:[],centers:[],clears:[]},n=r.data,i=r.hz,s=51,o=Math.max(1,Math.round(i/12)),a=(u,f,d)=>{let p=u*s,y=(u+o)*s,g=i/o,m=f*s,w=(n[y+2]-n[p+2])*g-wo*(f-u-o/2)/i;return jg(n[m],n[m+1],n[m+2],(n[y]-n[p])*g,(n[y+1]-n[p+1])*g,w,d)},c=r.events.filter(u=>u.type==="touch"&&u.car!==void 0&&u.car>=0&&u.car<6||u.type==="kickoff"||u.type==="goal"),h=-1;for(let u=0;u<c.length;u++){let f=c[u];if(f.type!=="touch"){h=-1;continue}let d=f.car,p=Ss(d),y=ad(p),g=Math.min(r.frames-1,Math.round(f.t*i)),m=c[u+1],w=Math.min(r.frames-1,m?Math.round(m.t*i):r.frames-1),b=g*s,[v,M,x]=[n[b],n[b+1],n[b+2]],_={t:f.t,team:p,car:d,x:f.x??v,y:f.y??M,z:f.z??x},T=!1;if(h===1-p&&g>o+1&&xo(v,M,x,-y)){let I=a(g-1-o,g-1,-y);I>=0&&!(m?.type==="goal"&&m.team!==p)&&(T=!0,t.saves.push({..._,type:"save",epic:I<Kn.epic}))}let S=xo(v,M,x,-y),E=xo(v,M,x,y),R=-1,L=!1,k=Math.min(w,g+Math.round(Kn.shotWithin*i));for(let I=g+1;I<=k&&r.phase[I]===1;I++){let N=I*s,U=(I-g)/i;if(S&&!T&&U<=Kn.clearWithin&&!xo(n[N],n[N+1],n[N+2],-y)){t.clears.push({t:I/i,car:d});break}let H=xo(n[N],n[N+1],n[N+2],y);if(H&&!E&&R<0&&U<=Kn.centerWithin&&(R=I),E=H,H&&I+o<w&&a(I,I,y)>=0){L=!0;break}}if(m?.type==="goal"&&m.team===p&&(L=!0),L){let I=Math.min(r.frames-1,g+o),N=Math.hypot(n[I*s]-v,n[I*s+1]-M,n[I*s+2]-x)*(i/Math.max(1,I-g));t.shots.push({..._,type:"shot",speed:N})}else R>=0&&t.centers.push({t:R/i,car:d});h=p}return sd.set(r,{frames:r.frames,out:t}),t}function Qg(r,e,t){let n=Math.max(0,Math.min(r.frames-1,Math.round(t*r.hz)));return r.data[n*51+3+e*8+2]}function od(r,e){let n=Math.max(0,Math.min(r.frames-1,Math.round(e*r.hz)))*51;return[r.data[n],r.data[n+1]]}function Na(r){let e=[],t=d=>d!==void 0&&d>=0&&d<6,n=new Float64Array(6).fill(-9),i=Array.from({length:6},()=>({t:-9,z:0,x:0,y:0})),s=new Int32Array(6),o=new Int32Array(6),a=new Int32Array(6),l=new Int32Array(6),c=!1,h=Ua(r),u=r.events.filter(d=>d.type!=="shot"&&d.type!=="save").concat(h.shots,h.saves);u.sort((d,p)=>d.t-p.t);let f=new Set(h.saves.filter(d=>d.epic));for(let d of h.centers)e.push({t:d.t,car:d.car,team:Ss(d.car),kind:"center",points:Hr.center});for(let d of h.clears)e.push({t:d.t,car:d.car,team:Ss(d.car),kind:"clear",points:Hr.clear});for(let d of u){if(d.type==="overtime"&&(c=!0),!t(d.car))continue;let p=d.car,y=Ss(p),g=ad(y),m=(w,b)=>e.push({t:d.t,car:p,team:y,kind:w,points:w==="demo"?0:Hr[w],...b});if(d.type==="touch"){let w=d.x??od(r,d.t)[0],b=d.y??od(r,d.t)[1];i[p]={t:d.t,z:Qg(r,p,d.t),x:w,y:b},d.t-n[p]>=Kn.touchGap&&(n[p]=d.t,m("touch"))}else if(d.type==="shot")m("shot");else if(d.type==="save")m(f.has(d)?"epicSave":"save"),a[p]++,a[p]===3&&m("savior");else if(d.type==="goal"){m("goal",t(d.other)&&d.other!==p?{other:d.other}:void 0),s[p]++;let w=i[p];if(d.t-w.t<4&&(w.z>Kn.aerialZ?m("aerialGoal"):Math.hypot(w.x,w.y-g*se.backY)>Kn.longGoal&&m("longGoal")),c&&m("overtimeGoal"),s[p]===3&&m("hatTrick"),t(d.other)&&d.other!==p&&Ss(d.other)===y){let b=d.other;e.push({t:d.t,car:b,team:y,kind:"assist",points:Hr.assist}),o[b]++,o[b]===3&&e.push({t:d.t,car:b,team:y,kind:"playmaker",points:Hr.playmaker})}}else d.type==="demo"&&(m("demo",t(d.other)?{other:d.other}:void 0),l[p]++,l[p]===7&&m("extermination"))}return e.sort((d,p)=>d.t-p.t)}function Ba(r,e=1/0){let t=[];for(let a=0;a<6;a++)t.push({car:a,team:Ss(a),roster:a%3,score:0,goals:0,assists:0,saves:0,shots:0,demos:0,touches:0,clears:0,centers:0,epicSaves:0});for(let a of r){if(a.t>e)break;let l=t[a.car];switch(l.score+=a.points,a.kind){case"touch":l.touches++;break;case"center":l.centers++;break;case"clear":l.clears++;break;case"shot":l.shots++;break;case"save":l.saves++;break;case"epicSave":l.saves++,l.epicSaves++;break;case"goal":l.goals++;break;case"assist":l.assists++;break;case"demo":l.demos++;break;default:break}}let n=()=>({score:0,goals:0,assists:0,saves:0,shots:0,demos:0,touches:0,possession:.5}),i=[n(),n()];for(let a of t){a.shots<a.goals&&(a.score+=(a.goals-a.shots)*Hr.shot,a.shots=a.goals);let l=i[a.team];l.score+=a.score,l.goals+=a.goals,l.assists+=a.assists,l.saves+=a.saves,l.shots+=a.shots,l.demos+=a.demos,l.touches+=a.touches}let s=i[0].touches+i[1].touches;s&&(i[0].possession=i[0].touches/s,i[1].possession=i[1].touches/s);let o=-1;if(i[0].goals!==i[1].goals){let a=i[0].goals>i[1].goals?0:1;for(let l of t){if(l.team!==a)continue;let c=o<0?null:t[o];(!c||l.score>c.score||l.score===c.score&&l.goals>c.goals)&&(o=l.car)}}return{players:t,teams:i,mvp:o}}function ld(r){let e=[];for(let t of r)t.kind!=="goal"&&t.kind!=="shot"&&t.kind!=="save"&&t.kind!=="epicSave"&&t.kind!=="demo"||t.kind==="shot"&&r.some(n=>n.kind==="goal"&&n.car===t.car&&n.t>=t.t&&n.t-t.t<2.5)||e.push({t:t.t,kind:t.kind,team:t.team,car:t.car,...t.other!==void 0?{other:t.other}:{}});return e}var Kg=0,cd=1,Jg=2;var Rp=1,e1=2,Wi=3,ii=0,cn=1,It=2,ni=0,Vs=1,rn=2,hd=3,ud=4,t1=5,Yr=100,n1=101,i1=102,r1=103,s1=104,o1=200,a1=201,l1=202,c1=203,zh=204,Vh=205,h1=206,u1=207,f1=208,d1=209,p1=210,m1=211,g1=212,y1=213,b1=214,Gh=0,Wh=1,qh=2,vr=3,Xh=4,$h=5,Yh=6,Zh=7,Cp=0,v1=1,x1=2,Ai=0,w1=1,M1=2,_1=3,S1=4,T1=5,E1=6,A1=7,fd="attached",R1="detached",Lp=300,Xs=301,$s=302,jh=303,Qh=304,Gl=306,Ri=1e3,Xi=1001,No=1002,Kt=1003,cf=1004;var Hs=1005;var $t=1006,ko=1007;var ei=1008;var Wn=1009,Pp=1010,kp=1011,Bo=1012,hf=1013,bi=1014,Gn=1015,ts=1016,uf=1017,ff=1018,Ys=1020,Ip=35902,Fp=1021,Dp=1022,ti=1023,Op=1024,Up=1025,Gs=1026,Zs=1027,jo=1028,df=1029,Np=1030,pf=1031;var mf=1033,pl=33776,ml=33777,gl=33778,yl=33779,Kh=35840,Jh=35841,eu=35842,tu=35843,nu=36196,iu=37492,ru=37496,su=37808,ou=37809,au=37810,lu=37811,cu=37812,hu=37813,uu=37814,fu=37815,du=37816,pu=37817,mu=37818,gu=37819,yu=37820,bu=37821,bl=36492,vu=36494,xu=36495,Bp=36283,wu=36284,Mu=36285,_u=36286;var js=2300,Qs=2301,oh=2302,dd=2400,pd=2401,md=2402,C1=2500;var Hp=0,Wl=1,Qo=2,L1=3200,P1=3201;var zp=0,k1=1,yr="",qt="srgb",vn="srgb-linear",ql="linear",kt="srgb";var Ts=7680;var gd=519,I1=512,F1=513,D1=514,Xl=515,O1=516,U1=517,N1=518,B1=519,Su=35044,xt=35048;var yd="300 es",gi=2e3,vl=2001,xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,Io=Math.PI/180,Ks=180/Math.PI;function yi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[r&255]+yn[r>>8&255]+yn[r>>16&255]+yn[r>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ln(r,e,t){return Math.max(e,Math.min(t,r))}function gf(r,e){return(r%e+e)%e}function H1(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function z1(r,e,t){return r!==e?(t-r)/(e-r):0}function Fo(r,e,t){return(1-t)*r+t*e}function V1(r,e,t,n){return Fo(r,e,1-Math.exp(-t*n))}function G1(r,e=1){return e-Math.abs(gf(r,e*2)-e)}function W1(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function q1(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function X1(r,e){return r+Math.floor(Math.random()*(e-r+1))}function $1(r,e){return r+Math.random()*(e-r)}function Y1(r){return r*(.5-Math.random())}function Z1(r){r!==void 0&&(bd=r);let e=bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j1(r){return r*Io}function Q1(r){return r*Ks}function K1(r){return(r&r-1)===0&&r!==0}function J1(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ey(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ty(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Vp={DEG2RAD:Io,RAD2DEG:Ks,generateUUID:yi,clamp:ln,euclideanModulo:gf,mapLinear:H1,inverseLerp:z1,lerp:Fo,damp:V1,pingpong:G1,smoothstep:W1,smootherstep:q1,randInt:X1,randFloat:$1,randFloatSpread:Y1,seededRandom:Z1,degToRad:j1,radToDeg:Q1,isPowerOfTwo:K1,ceilPowerOfTwo:J1,floorPowerOfTwo:ey,setQuaternionFromProperEuler:ty,normalize:Lt,denormalize:mi},Ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],y=i[0],g=i[3],m=i[6],w=i[1],b=i[4],v=i[7],M=i[2],x=i[5],_=i[8];return s[0]=o*y+a*w+l*M,s[3]=o*g+a*b+l*x,s[6]=o*m+a*v+l*_,s[1]=c*y+h*w+u*M,s[4]=c*g+h*b+u*x,s[7]=c*m+h*v+u*_,s[2]=f*y+d*w+p*M,s[5]=f*g+d*b+p*x,s[8]=f*m+d*v+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*l)*y,e[5]=(i*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ah.makeScale(e,t)),this}rotate(e){return this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new it;function Gp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ho(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ny(){let r=Ho("canvas");return r.style.display="block",r}var vd={};function Lo(r){r in vd||(vd[r]=!0,console.warn(r))}function iy(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ry(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sy(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gt={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===kt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===kt&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yr?ql:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function $i(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ws(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var xd=[.64,.33,.3,.6,.15,.06],wd=[.2126,.7152,.0722],Md=[.3127,.329],_d=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[vn]:{primaries:xd,whitePoint:Md,transfer:ql,toXYZ:_d,fromXYZ:Sd,luminanceCoefficients:wd,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:xd,whitePoint:Md,transfer:kt,toXYZ:_d,fromXYZ:Sd,luminanceCoefficients:wd,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});var Es,Tu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Es===void 0&&(Es=Ho("canvas")),Es.width=e.width,Es.height=e.height;let n=Es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oy=0,xl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(lh(i[o].image)):s.push(lh(i[o]))}else s=lh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function lh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Tu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ay=0,hn=class r extends xr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Xi,i=Xi,s=$t,o=ei,a=ti,l=Wn,c=r.DEFAULT_ANISOTROPY,h=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=yi(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ri:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ri:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Lp;hn.DEFAULT_ANISOTROPY=1;var ht=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(d+1)/2,M=(m+1)/2,x=(h+f)/4,_=(u+y)/4,T=(p+g)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=x/n,s=_/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=x/i,s=T/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=_/s,i=T/s),this.set(n,i,s,t),this}let w=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(u-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eu=class extends xr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new xl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Eu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wl=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Au=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*y,w=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let M=Math.sqrt(b),x=Math.atan2(M,m*w);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M}let v=a*w;if(l=l*g+f*v,c=c*g+d*v,h=h*g+p*v,u=u*g+y*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new F,Td=new Qt,Cn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(s,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ha.copy(n.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),za.subVectors(this.max,Mo),As.subVectors(e.a,Mo),Rs.subVectors(e.b,Mo),Cs.subVectors(e.c,Mo),ur.subVectors(Rs,As),fr.subVectors(Cs,Rs),zr.subVectors(As,Cs);let t=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-zr.z,zr.y,ur.z,0,-ur.x,fr.z,0,-fr.x,zr.z,0,-zr.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-zr.y,zr.x,0];return!hh(t,As,Rs,Cs,za)||(t=[1,0,0,0,1,0,0,0,1],!hh(t,As,Rs,Cs,za))?!1:(Va.crossVectors(ur,fr),t=[Va.x,Va.y,Va.z],hh(t,As,Rs,Cs,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new F,new F,new F,new F,new F,new F,new F,new F],fi=new F,Ha=new Cn,As=new F,Rs=new F,Cs=new F,ur=new F,fr=new F,zr=new F,Mo=new F,za=new F,Va=new F,Vr=new F;function hh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Vr.fromArray(r,s);let a=i.x*Math.abs(Vr.x)+i.y*Math.abs(Vr.y)+i.z*Math.abs(Vr.z),l=e.dot(Vr),c=t.dot(Vr),h=n.dot(Vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ly=new Cn,_o=new F,uh=new F,qn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ly.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_o,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(uh)),this.expandByPoint(_o.copy(e.center).sub(uh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new F,fh=new F,Ga=new F,dr=new F,dh=new F,Wa=new F,ph=new F,Js=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fh.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(fh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ga),a=dr.dot(this.direction),l=-dr.dot(Ga),c=dr.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(fh).addScaledVector(Ga,f),d}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,s){dh.subVectors(t,e),Wa.subVectors(n,e),ph.crossVectors(dh,Wa);let o=this.direction.dot(ph),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);let l=a*this.direction.dot(Wa.crossVectors(dr,Wa));if(l<0)return null;let c=a*this.direction.dot(dh.cross(dr));if(c<0||l+c>o)return null;let h=-a*dr.dot(ph);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,f,d,p,y,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,f,d,p,y,g)}set(e,t,n,i,s,o,a,l,c,h,u,f,d,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f+y*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,y=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cy,e,hy)}lookAt(e,t,n){let i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),pr.crossVectors(n,zn),pr.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),pr.crossVectors(n,zn)),pr.normalize(),qa.crossVectors(zn,pr),i[0]=pr.x,i[4]=qa.x,i[8]=zn.x,i[1]=pr.y,i[5]=qa.y,i[9]=zn.y,i[2]=pr.z,i[6]=qa.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],w=n[3],b=n[7],v=n[11],M=n[15],x=i[0],_=i[4],T=i[8],S=i[12],E=i[1],R=i[5],L=i[9],k=i[13],I=i[2],N=i[6],U=i[10],H=i[14],O=i[3],B=i[7],j=i[11],ne=i[15];return s[0]=o*x+a*E+l*I+c*O,s[4]=o*_+a*R+l*N+c*B,s[8]=o*T+a*L+l*U+c*j,s[12]=o*S+a*k+l*H+c*ne,s[1]=h*x+u*E+f*I+d*O,s[5]=h*_+u*R+f*N+d*B,s[9]=h*T+u*L+f*U+d*j,s[13]=h*S+u*k+f*H+d*ne,s[2]=p*x+y*E+g*I+m*O,s[6]=p*_+y*R+g*N+m*B,s[10]=p*T+y*L+g*U+m*j,s[14]=p*S+y*k+g*H+m*ne,s[3]=w*x+b*E+v*I+M*O,s[7]=w*_+b*R+v*N+M*B,s[11]=w*T+b*L+v*U+M*j,s[15]=w*S+b*k+v*H+M*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+y*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+g*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],y=e[13],g=e[14],m=e[15],w=u*g*c-y*f*c+y*l*d-a*g*d-u*l*m+a*f*m,b=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,v=h*y*c-p*u*c+p*a*d-o*y*d-h*a*m+o*u*m,M=p*u*l-h*y*l-p*a*f+o*y*f+h*a*g-o*u*g,x=t*w+n*b+i*v+s*M;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=w*_,e[1]=(y*f*s-u*g*s-y*i*d+n*g*d+u*i*m-n*f*m)*_,e[2]=(a*g*s-y*l*s+y*i*c-n*g*c-a*i*m+n*l*m)*_,e[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*_,e[4]=b*_,e[5]=(h*g*s-p*f*s+p*i*d-t*g*d-h*i*m+t*f*m)*_,e[6]=(p*l*s-o*g*s-p*i*c+t*g*c+o*i*m-t*l*m)*_,e[7]=(o*f*s-h*l*s+h*i*c-t*f*c-o*i*d+t*l*d)*_,e[8]=v*_,e[9]=(p*u*s-h*y*s-p*n*d+t*y*d+h*n*m-t*u*m)*_,e[10]=(o*y*s-p*a*s+p*n*c-t*y*c-o*n*m+t*a*m)*_,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*_,e[12]=M*_,e[13]=(h*y*i-p*u*i+p*n*f-t*y*f-h*n*g+t*u*g)*_,e[14]=(p*a*i-o*y*i-p*n*l+t*y*l+o*n*g-t*a*g)*_,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*_,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,p=s*u,y=o*h,g=o*u,m=a*u,w=l*c,b=l*h,v=l*u,M=n.x,x=n.y,_=n.z;return i[0]=(1-(y+m))*M,i[1]=(d+v)*M,i[2]=(p-b)*M,i[3]=0,i[4]=(d-v)*x,i[5]=(1-(f+m))*x,i[6]=(g+w)*x,i[7]=0,i[8]=(p+b)*_,i[9]=(g-w)*_,i[10]=(1-(f+y))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ls.set(i[0],i[1],i[2]).length(),o=Ls.set(i[4],i[5],i[6]).length(),a=Ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],di.copy(this);let c=1/s,h=1/o,u=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=gi){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,p;if(a===gi)d=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===vl)d=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=gi){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-s),f=(t+e)*c,d=(n+i)*h,p,y;if(a===gi)p=(o+s)*u,y=-2*u;else if(a===vl)p=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new F,di=new ge,cy=new F(0,0,0),hy=new F(1,1,1),pr=new F,qa=new F,zn=new F,Ed=new ge,Ad=new Qt,Ci=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var Ml=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uy=0,Rd=new F,Ps=new Qt,Hi=new ge,Xa=new F,So=new F,fy=new F,dy=new Qt,Cd=new F(1,0,0),Ld=new F(0,1,0),Pd=new F(0,0,1),kd={type:"added"},py={type:"removed"},ks={type:"childadded",child:null},mh={type:"childremoved",child:null},Zt=class r extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new F,t=new Ci,n=new Qt,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new it}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Pd,e)}translateOnAxis(e,t){return Rd.copy(e).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Pd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(So,Xa,this.up):Hi.lookAt(Xa,So,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(Hi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(py),mh.child=e,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,e,fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,dy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Zt.DEFAULT_UP=new F(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new F,zi=new F,gh=new F,Vi=new F,Is=new F,Fs=new F,Id=new F,yh=new F,bh=new F,vh=new F,xh=new ht,wh=new ht,Mh=new ht,Zr=class r{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pi.subVectors(e,t),i.cross(pi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){pi.subVectors(i,t),zi.subVectors(n,t),gh.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(zi),l=pi.dot(gh),c=zi.dot(zi),h=zi.dot(gh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return xh.setScalar(0),wh.setScalar(0),Mh.setScalar(0),xh.fromBufferAttribute(e,t),wh.fromBufferAttribute(e,n),Mh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(xh,s.x),o.addScaledVector(wh,s.y),o.addScaledVector(Mh,s.z),o}static isFrontFacing(e,t,n,i){return pi.subVectors(n,t),zi.subVectors(e,t),pi.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),pi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Is.subVectors(i,n),Fs.subVectors(s,n),yh.subVectors(e,n);let l=Is.dot(yh),c=Fs.dot(yh);if(l<=0&&c<=0)return t.copy(n);bh.subVectors(e,i);let h=Is.dot(bh),u=Fs.dot(bh);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Is,o);vh.subVectors(e,s);let d=Is.dot(vh),p=Fs.dot(vh);if(p>=0&&d<=p)return t.copy(s);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Fs,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Id.subVectors(s,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Id,a);let m=1/(g+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(Is,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},$a={h:0,s:0,l:0};function _h(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=gf(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=_h(o,s,e+1/3),this.g=_h(o,s,e),this.b=_h(o,s,e-1/3)}return gt.toWorkingColorSpace(this,i),this}setStyle(e,t=qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=Wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return gt.fromWorkingColorSpace(bn.copy(this),e),Math.round(ln(bn.r*255,0,255))*65536+Math.round(ln(bn.g*255,0,255))*256+Math.round(ln(bn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(bn.copy(this),t);let n=bn.r,i=bn.g,s=bn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=qt){gt.fromWorkingColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,i=bn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL($a);let n=Fo(mr.h,$a.h,t),i=Fo(mr.s,$a.s,t),s=Fo(mr.l,$a.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new ae;ae.NAMES=Wp;var my=0,Xn=class extends xr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=yi(),this.name="",this.blending=Vs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Vh,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zh&&(n.blendSrc=this.blendSrc),this.blendDst!==Vh&&(n.blendDst=this.blendDst),this.blendEquation!==Yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pt=class extends Xn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Jt=new F,Ya=new Ce,He=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Su&&(e.usage=this.usage),e}};var _l=class extends He{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sl=class extends He{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends He{constructor(e,t,n){super(new Float32Array(e),t,n)}},gy=0,Jn=new ge,Sh=new Zt,Ds=new F,Vn=new Cn,To=new Cn,an=new F,dt=class r extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gp(e)?Sl:_l)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];To.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Vn.min,To.min),Vn.expandByPoint(an),an.addVectors(Vn.max,To.max),Vn.expandByPoint(an)):(Vn.expandByPoint(To.min),Vn.expandByPoint(To.max))}Vn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(e,c),an.add(Ds)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new F,l[T]=new F;let c=new F,h=new F,u=new F,f=new Ce,d=new Ce,p=new Ce,y=new F,g=new F;function m(T,S,E){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),f.fromBufferAttribute(s,T),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,E),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(R),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(R),a[T].add(y),a[S].add(y),a[E].add(y),l[T].add(g),l[S].add(g),l[E].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,S=w.length;T<S;++T){let E=w[T],R=E.start,L=E.count;for(let k=R,I=R+L;k<I;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new F,v=new F,M=new F,x=new F;function _(T){M.fromBufferAttribute(i,T),x.copy(M);let S=a[T];b.copy(S),b.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(x,S);let R=v.dot(l[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,R)}for(let T=0,S=w.length;T<S;++T){let E=w[T],R=E.start,L=E.count;for(let k=R,I=R+L;k<I;k+=3)_(e.getX(k+0)),_(e.getX(k+1)),_(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new He(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new ge,Gr=new Js,Za=new qn,Dd=new F,ja=new F,Qa=new F,Ka=new F,Th=new F,Ja=new F,Od=new F,el=new F,Je=class extends Zt{constructor(e=new dt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Th.fromBufferAttribute(u,e),o?Ja.addScaledVector(Th,h):Ja.addScaledVector(Th.sub(t),h))}t.add(Ja)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(Za.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Za,Dd)===null||Gr.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Fd.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,M=b;v<M;v+=3){let x=a.getX(v),_=a.getX(v+1),T=a.getX(v+2);i=tl(this,m,e,n,c,h,u,x,_,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let w=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=tl(this,o,e,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let g=f[p],m=o[g.materialIndex],w=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,M=b;v<M;v+=3){let x=v,_=v+1,T=v+2;i=tl(this,m,e,n,c,h,u,x,_,T),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let w=g,b=g+1,v=g+2;i=tl(this,o,e,n,c,h,u,w,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function yy(r,e,t,n,i,s,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===ii,a),l===null)return null;el.copy(a),el.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:r}}function tl(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,ja),r.getVertexPosition(l,Qa),r.getVertexPosition(c,Ka);let h=yy(r,e,t,n,ja,Qa,Ka,Od);if(h){let u=new F;Zr.getBarycoord(Od,ja,Qa,Ka,u),i&&(h.uv=Zr.getInterpolatedAttribute(i,a,l,c,u,new Ce)),s&&(h.uv1=Zr.getInterpolatedAttribute(s,a,l,c,u,new Ce)),o&&(h.normal=Zr.getInterpolatedAttribute(o,a,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Zr.getNormal(ja,Qa,Ka,f.normal),h.face=f,h.barycoord=u}return h}var Ln=class r extends dt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function p(y,g,m,w,b,v,M,x,_,T,S){let E=v/_,R=M/T,L=v/2,k=M/2,I=x/2,N=_+1,U=T+1,H=0,O=0,B=new F;for(let j=0;j<U;j++){let ne=j*R-k;for(let ue=0;ue<N;ue++){let me=ue*E-L;B[y]=me*w,B[g]=ne*b,B[m]=I,c.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[m]=x>0?1:-1,h.push(B.x,B.y,B.z),u.push(ue/_),u.push(1-j/T),H+=1}}for(let j=0;j<T;j++)for(let ne=0;ne<_;ne++){let ue=f+ne+N*j,me=f+ne+N*(j+1),q=f+(ne+1)+N*(j+1),ee=f+(ne+1)+N*j;l.push(ue,me,ee),l.push(me,q,ee),O+=6}a.addGroup(d,O,S),d+=O,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Rn(r){let e={};for(let t=0;t<r.length;t++){let n=eo(r[t]);for(let i in n)e[i]=n[i]}return e}function by(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function qp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var vy={clone:eo,merge:Rn},xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends Xn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xy,this.fragmentShader=wy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=by(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tl=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new F,Ud=new Ce,Nd=new Ce,nn=class extends Tl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Nd),t.subVectors(Nd,Ud)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Us=1,Ru=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new nn(Os,Us,e,t);i.layers=this.layers,this.add(i);let s=new nn(Os,Us,e,t);s.layers=this.layers,this.add(s);let o=new nn(Os,Us,e,t);o.layers=this.layers,this.add(o);let a=new nn(Os,Us,e,t);a.layers=this.layers,this.add(a);let l=new nn(Os,Us,e,t);l.layers=this.layers,this.add(l);let c=new nn(Os,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},El=class extends hn{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new El(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ln(5,5,5),s=new et({name:"CubemapFromEquirect",uniforms:eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ni});s.uniforms.tEquirect.value=t;let o=new Je(i,s),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=$t),new Ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Eh=new F,My=new F,_y=new it,qi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Eh.subVectors(n,t).cross(My.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Eh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_y.getNormalMatrix(e),i=this.coplanarPoint(Eh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new qn,nl=new F,zo=class{constructor(e=new qi,t=new qi,n=new qi,i=new qi,s=new qi,o=new qi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],p=i[9],y=i[10],g=i[11],m=i[12],w=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-s,f-c,g-d,v-m).normalize(),n[1].setComponents(l+s,f+c,g+d,v+m).normalize(),n[2].setComponents(l+o,f+h,g+p,v+w).normalize(),n[3].setComponents(l-o,f-h,g-p,v-w).normalize(),n[4].setComponents(l-a,f-u,g-y,v-b).normalize(),t===gi)n[5].setComponents(l+a,f+u,g+y,v+b).normalize();else if(t===vl)n[5].setComponents(a,u,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nl.x=i.normal.x>0?e.max.x:e.min.x,nl.y=i.normal.y>0?e.max.y:e.min.y,nl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xp(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Sy(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],y=u[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let y=u[d];r.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var en=class r extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let w=m*f-o;for(let b=0;b<c;b++){let v=b*u-s;p.push(v,-w,0),y.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let b=w+c*m,v=w+c*(m+1),M=w+1+c*(m+1),x=w+1+c*m;d.push(b,v,x),d.push(v,M,x)}this.setIndex(d),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ey=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ay=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Py=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ky=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ny=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,By=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$y=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ky=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ib=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ub=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fb=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_b=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Eb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ab=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ib=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ob=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ub=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$b=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Iv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$v=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:Ty,alphahash_pars_fragment:Ey,alphamap_fragment:Ay,alphamap_pars_fragment:Ry,alphatest_fragment:Cy,alphatest_pars_fragment:Ly,aomap_fragment:Py,aomap_pars_fragment:ky,batching_pars_vertex:Iy,batching_vertex:Fy,begin_vertex:Dy,beginnormal_vertex:Oy,bsdfs:Uy,iridescence_fragment:Ny,bumpmap_pars_fragment:By,clipping_planes_fragment:Hy,clipping_planes_pars_fragment:zy,clipping_planes_pars_vertex:Vy,clipping_planes_vertex:Gy,color_fragment:Wy,color_pars_fragment:qy,color_pars_vertex:Xy,color_vertex:$y,common:Yy,cube_uv_reflection_fragment:Zy,defaultnormal_vertex:jy,displacementmap_pars_vertex:Qy,displacementmap_vertex:Ky,emissivemap_fragment:Jy,emissivemap_pars_fragment:eb,colorspace_fragment:tb,colorspace_pars_fragment:nb,envmap_fragment:ib,envmap_common_pars_fragment:rb,envmap_pars_fragment:sb,envmap_pars_vertex:ob,envmap_physical_pars_fragment:yb,envmap_vertex:ab,fog_vertex:lb,fog_pars_vertex:cb,fog_fragment:hb,fog_pars_fragment:ub,gradientmap_pars_fragment:fb,lightmap_pars_fragment:db,lights_lambert_fragment:pb,lights_lambert_pars_fragment:mb,lights_pars_begin:gb,lights_toon_fragment:bb,lights_toon_pars_fragment:vb,lights_phong_fragment:xb,lights_phong_pars_fragment:wb,lights_physical_fragment:Mb,lights_physical_pars_fragment:_b,lights_fragment_begin:Sb,lights_fragment_maps:Tb,lights_fragment_end:Eb,logdepthbuf_fragment:Ab,logdepthbuf_pars_fragment:Rb,logdepthbuf_pars_vertex:Cb,logdepthbuf_vertex:Lb,map_fragment:Pb,map_pars_fragment:kb,map_particle_fragment:Ib,map_particle_pars_fragment:Fb,metalnessmap_fragment:Db,metalnessmap_pars_fragment:Ob,morphinstance_vertex:Ub,morphcolor_vertex:Nb,morphnormal_vertex:Bb,morphtarget_pars_vertex:Hb,morphtarget_vertex:zb,normal_fragment_begin:Vb,normal_fragment_maps:Gb,normal_pars_fragment:Wb,normal_pars_vertex:qb,normal_vertex:Xb,normalmap_pars_fragment:$b,clearcoat_normal_fragment_begin:Yb,clearcoat_normal_fragment_maps:Zb,clearcoat_pars_fragment:jb,iridescence_pars_fragment:Qb,opaque_fragment:Kb,packing:Jb,premultiplied_alpha_fragment:ev,project_vertex:tv,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:rv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:av,shadowmap_vertex:lv,shadowmask_pars_fragment:cv,skinbase_vertex:hv,skinning_pars_vertex:uv,skinning_vertex:fv,skinnormal_vertex:dv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:yv,transmission_fragment:bv,transmission_pars_fragment:vv,uv_pars_fragment:xv,uv_pars_vertex:wv,uv_vertex:Mv,worldpos_vertex:_v,background_vert:Sv,background_frag:Tv,backgroundCube_vert:Ev,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Lv,depth_frag:Pv,distanceRGBA_vert:kv,distanceRGBA_frag:Iv,equirect_vert:Fv,equirect_frag:Dv,linedashed_vert:Ov,linedashed_frag:Uv,meshbasic_vert:Nv,meshbasic_frag:Bv,meshlambert_vert:Hv,meshlambert_frag:zv,meshmatcap_vert:Vv,meshmatcap_frag:Gv,meshnormal_vert:Wv,meshnormal_frag:qv,meshphong_vert:Xv,meshphong_frag:$v,meshphysical_vert:Yv,meshphysical_frag:Zv,meshtoon_vert:jv,meshtoon_frag:Qv,points_vert:Kv,points_frag:Jv,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},be={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ei={basic:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ae(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Rn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Rn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Rn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ae(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Rn([be.points,be.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Rn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Rn([be.common,be.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Rn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Rn([be.sprite,be.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Rn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Rn([be.lights,be.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Ei.physical={uniforms:Rn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var il={r:0,b:0,g:0},qr=new Ci,rx=new ge;function sx(r,e,t,n,i,s,o){let a=new ae(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function p(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function y(w){let b=!1,v=p(w);v===null?m(a,l):v&&v.isColor&&(m(v,1),b=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(w,b){let v=p(b);v&&(v.isCubeTexture||v.mapping===Gl)?(h===void 0&&(h=new Je(new Ln(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:eo(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,x,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qr.copy(b.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(qr)),h.material.toneMapped=gt.getTransfer(v.colorSpace)!==kt,(u!==v||f!==v.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Je(new en(2,2),new et({name:"BackgroundMaterial",uniforms:eo(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=gt.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function m(w,b){w.getRGB(il,qp(r)),n.buffers.color.setClear(il.r,il.g,il.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(a,l)},render:y,addToRenderList:g}}function ox(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(E,R,L,k,I){let N=!1,U=u(k,L,R);s!==U&&(s=U,c(s.object)),N=d(E,k,L,I),N&&p(E,k,L,I),I!==null&&e.update(I,r.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(E,R,L,k),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return r.createVertexArray()}function c(E){return r.bindVertexArray(E)}function h(E){return r.deleteVertexArray(E)}function u(E,R,L){let k=L.wireframe===!0,I=n[E.id];I===void 0&&(I={},n[E.id]=I);let N=I[R.id];N===void 0&&(N={},I[R.id]=N);let U=N[k];return U===void 0&&(U=f(l()),N[k]=U),U}function f(E){let R=[],L=[],k=[];for(let I=0;I<t;I++)R[I]=0,L[I]=0,k[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:k,object:E,attributes:{},index:null}}function d(E,R,L,k){let I=s.attributes,N=R.attributes,U=0,H=L.getAttributes();for(let O in H)if(H[O].location>=0){let j=I[O],ne=N[O];if(ne===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(ne=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(ne=E.instanceColor)),j===void 0||j.attribute!==ne||ne&&j.data!==ne.data)return!0;U++}return s.attributesNum!==U||s.index!==k}function p(E,R,L,k){let I={},N=R.attributes,U=0,H=L.getAttributes();for(let O in H)if(H[O].location>=0){let j=N[O];j===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));let ne={};ne.attribute=j,j&&j.data&&(ne.data=j.data),I[O]=ne,U++}s.attributes=I,s.attributesNum=U,s.index=k}function y(){let E=s.newAttributes;for(let R=0,L=E.length;R<L;R++)E[R]=0}function g(E){m(E,0)}function m(E,R){let L=s.newAttributes,k=s.enabledAttributes,I=s.attributeDivisors;L[E]=1,k[E]===0&&(r.enableVertexAttribArray(E),k[E]=1),I[E]!==R&&(r.vertexAttribDivisor(E,R),I[E]=R)}function w(){let E=s.newAttributes,R=s.enabledAttributes;for(let L=0,k=R.length;L<k;L++)R[L]!==E[L]&&(r.disableVertexAttribArray(L),R[L]=0)}function b(E,R,L,k,I,N,U){U===!0?r.vertexAttribIPointer(E,R,L,I,N):r.vertexAttribPointer(E,R,L,k,I,N)}function v(E,R,L,k){y();let I=k.attributes,N=L.getAttributes(),U=R.defaultAttributeValues;for(let H in N){let O=N[H];if(O.location>=0){let B=I[H];if(B===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),B!==void 0){let j=B.normalized,ne=B.itemSize,ue=e.get(B);if(ue===void 0)continue;let me=ue.buffer,q=ue.type,ee=ue.bytesPerElement,de=q===r.INT||q===r.UNSIGNED_INT||B.gpuType===hf;if(B.isInterleavedBufferAttribute){let ce=B.data,Pe=ce.stride,Ue=B.offset;if(ce.isInstancedInterleavedBuffer){for(let ze=0;ze<O.locationSize;ze++)m(O.location+ze,ce.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ze=0;ze<O.locationSize;ze++)g(O.location+ze);r.bindBuffer(r.ARRAY_BUFFER,me);for(let ze=0;ze<O.locationSize;ze++)b(O.location+ze,ne/O.locationSize,q,j,Pe*ee,(Ue+ne/O.locationSize*ze)*ee,de)}else{if(B.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce,B.meshPerAttribute);E.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ce=0;ce<O.locationSize;ce++)g(O.location+ce);r.bindBuffer(r.ARRAY_BUFFER,me);for(let ce=0;ce<O.locationSize;ce++)b(O.location+ce,ne/O.locationSize,q,j,ne*ee,ne/O.locationSize*ce*ee,de)}}else if(U!==void 0){let j=U[H];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(O.location,j);break;case 3:r.vertexAttrib3fv(O.location,j);break;case 4:r.vertexAttrib4fv(O.location,j);break;default:r.vertexAttrib1fv(O.location,j)}}}}w()}function M(){T();for(let E in n){let R=n[E];for(let L in R){let k=R[L];for(let I in k)h(k[I].object),delete k[I];delete R[L]}delete n[E]}}function x(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let L in R){let k=R[L];for(let I in k)h(k[I].object),delete k[I];delete R[L]}delete n[E.id]}function _(E){for(let R in n){let L=n[R];if(L[E.id]===void 0)continue;let k=L[E.id];for(let I in k)h(k[I].object),delete k[I];delete L[E.id]}}function T(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:x,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:w}}function ax(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y]*f[y];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==ti&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Wn&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&_!==Gn&&!T)}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,x=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:M,maxSamples:x}}function cx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new qi,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let w=s?0:n,b=w*4,v=m.clippingState||null;l.value=v,v=h(p,f,b,d);for(let M=0;M!==b;++M)v[M]=t[M];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,v=d;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function hx(r){let e=new WeakMap;function t(o,a){return a===jh?o.mapping=Xs:a===Qh&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jh||a===Qh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Cu(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fn=class extends Tl{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zs=4,Bd=[.125,.215,.35,.446,.526,.582],jr=20,Ah=new Fn,Hd=new ae,Rh=null,Ch=0,Lh=0,Ph=!1,$r=(1+Math.sqrt(5))/2,Ns=1/$r,zd=[new F(-$r,Ns,0),new F($r,Ns,0),new F(-Ns,0,$r),new F(Ns,0,$r),new F(0,$r,-Ns),new F(0,$r,Ns),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],to=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rh,Ch,Lh),this._renderer.xr.enabled=Ph,e.scissorTest=!1,rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rh=this._renderer.getRenderTarget(),Ch=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:ts,format:ti,colorSpace:vn,depthBuffer:!1},i=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ux(s)),this._blurMaterial=fx(s,e,t)}return i}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Ah)}_sceneToCubeUV(e,t,n,i){let a=new nn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Hd),h.toneMapping=Ai,h.autoClear=!1;let d=new Pt({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new Je(new Ln,d),y=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,y=!0):(d.color.copy(Hd),y=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):w===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let b=this._cubeSize;rl(i,w*b,m>2?b:0,b,b),h.setRenderTarget(i),y&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Xs||e.mapping===$s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;rl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=zd[(i-s-1)%zd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*jr-1),y=s/p,g=isFinite(s)?1+Math.floor(h*y):jr;g>jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${jr}`);let m=[],w=0;for(let _=0;_<jr;++_){let T=_/y,S=Math.exp(-T*T/2);m.push(S),_===0?w+=S:_<g&&(w+=2*S)}for(let _=0;_<m.length;_++)m[_]=m[_]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;let v=this._sizeLods[i],M=3*v*(i>b-zs?i-b+zs:0),x=4*(this._cubeSize-v);rl(t,M,x,3*v,2*v),l.setRenderTarget(t),l.render(u,Ah)}};function ux(r){let e=[],t=[],n=[],i=r,s=r-zs+1+Bd.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-zs?l=Bd[o-r+zs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,y=3,g=2,m=1,w=new Float32Array(y*p*d),b=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let x=0;x<d;x++){let _=x%3*2/3-1,T=x>2?0:-1,S=[_,T,0,_+2/3,T,0,_+2/3,T+1,0,_,T,0,_+2/3,T+1,0,_,T+1,0];w.set(S,y*p*x),b.set(f,g*p*x);let E=[x,x,x,x,x,x];v.set(E,m*p*x)}let M=new dt;M.setAttribute("position",new He(w,y)),M.setAttribute("uv",new He(b,g)),M.setAttribute("faceIndex",new He(v,m)),e.push(M),i>zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(r,e,t){let n=new un(r,e,t);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function fx(r,e,t){let n=new Float32Array(jr),i=new F(0,1,0);return new et({name:"SphericalGaussianBlur",defines:{n:jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Gd(){return new et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Wd(){return new et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function yf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jh||l===Qh,h=l===Xs||l===$s;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new to(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new to(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function px(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Lo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mx(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);for(let p in f.morphAttributes){let y=f.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)e.remove(y[g])}f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],r.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let y=d[p];for(let g=0,m=y.length;g<m;g++)e.update(y[g],r.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,y=0;if(d!==null){let w=d.array;y=d.version;for(let b=0,v=w.length;b<v;b+=3){let M=w[b+0],x=w[b+1],_=w[b+2];f.push(M,x,x,_,_,M)}}else if(p!==void 0){let w=p.array;y=p.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let M=b+0,x=b+1,_=b+2;f.push(M,x,x,_,_,M)}}else return;let g=new(Gp(f)?Sl:_l)(f,1);g.version=y;let m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function gx(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,y){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,y,0,p);let m=0;for(let w=0;w<p;w++)m+=d[w]*y[w];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function bx(r,e,t){let n=new WeakMap,i=new ht;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let x=new Float32Array(v*M*4*u),_=new wl(x,v,M,u);_.type=Gn,_.needsUpdate=!0;let T=b*4;for(let E=0;E<u;E++){let R=g[E],L=m[E],k=w[E],I=v*M*4*E;for(let N=0;N<R.count;N++){let U=N*T;d===!0&&(i.fromBufferAttribute(R,N),x[I+U+0]=i.x,x[I+U+1]=i.y,x[I+U+2]=i.z,x[I+U+3]=0),p===!0&&(i.fromBufferAttribute(L,N),x[I+U+4]=i.x,x[I+U+5]=i.y,x[I+U+6]=i.z,x[I+U+7]=0),y===!0&&(i.fromBufferAttribute(k,N),x[I+U+8]=i.x,x[I+U+9]=i.y,x[I+U+10]=i.z,x[I+U+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:_,size:new Ce(v,M)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function vx(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var wr=class extends hn{constructor(e,t,n,i,s,o,a,l,c,h=Gs){if(h!==Gs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=bi),n===void 0&&h===Zs&&(n=Ys),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$p=new hn,qd=new wr(1,1),Yp=new wl,Zp=new Au,jp=new El,Xd=[],$d=[],Yd=new Float32Array(16),Zd=new Float32Array(9),jd=new Float32Array(4);function ro(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Xd[i];if(s===void 0&&(s=new Float32Array(i),Xd[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function sn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function on(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function $l(r,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function xx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function wx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2fv(this.addr,e),on(t,e)}}function Mx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;r.uniform3fv(this.addr,e),on(t,e)}}function _x(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4fv(this.addr,e),on(t,e)}}function Sx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;jd.set(n),r.uniformMatrix2fv(this.addr,!1,jd),on(t,n)}}function Tx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Zd.set(n),r.uniformMatrix3fv(this.addr,!1,Zd),on(t,n)}}function Ex(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Yd.set(n),r.uniformMatrix4fv(this.addr,!1,Yd),on(t,n)}}function Ax(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Rx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2iv(this.addr,e),on(t,e)}}function Cx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;r.uniform3iv(this.addr,e),on(t,e)}}function Lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4iv(this.addr,e),on(t,e)}}function Px(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function kx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;r.uniform2uiv(this.addr,e),on(t,e)}}function Ix(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;r.uniform3uiv(this.addr,e),on(t,e)}}function Fx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;r.uniform4uiv(this.addr,e),on(t,e)}}function Dx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(qd.compareFunction=Xl,s=qd):s=$p,t.setTexture2D(e||s,i)}function Ox(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Zp,i)}function Ux(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||jp,i)}function Nx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yp,i)}function Bx(r){switch(r){case 5126:return xx;case 35664:return wx;case 35665:return Mx;case 35666:return _x;case 35674:return Sx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Lx;case 5125:return Px;case 36294:return kx;case 36295:return Ix;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Nx}}function Hx(r,e){r.uniform1fv(this.addr,e)}function zx(r,e){let t=ro(e,this.size,2);r.uniform2fv(this.addr,t)}function Vx(r,e){let t=ro(e,this.size,3);r.uniform3fv(this.addr,t)}function Gx(r,e){let t=ro(e,this.size,4);r.uniform4fv(this.addr,t)}function Wx(r,e){let t=ro(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function qx(r,e){let t=ro(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Xx(r,e){let t=ro(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $x(r,e){r.uniform1iv(this.addr,e)}function Yx(r,e){r.uniform2iv(this.addr,e)}function Zx(r,e){r.uniform3iv(this.addr,e)}function jx(r,e){r.uniform4iv(this.addr,e)}function Qx(r,e){r.uniform1uiv(this.addr,e)}function Kx(r,e){r.uniform2uiv(this.addr,e)}function Jx(r,e){r.uniform3uiv(this.addr,e)}function e2(r,e){r.uniform4uiv(this.addr,e)}function t2(r,e,t){let n=this.cache,i=e.length,s=$l(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||$p,s[o])}function n2(r,e,t){let n=this.cache,i=e.length,s=$l(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Zp,s[o])}function i2(r,e,t){let n=this.cache,i=e.length,s=$l(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||jp,s[o])}function r2(r,e,t){let n=this.cache,i=e.length,s=$l(t,i);sn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yp,s[o])}function s2(r){switch(r){case 5126:return Hx;case 35664:return zx;case 35665:return Vx;case 35666:return Gx;case 35674:return Wx;case 35675:return qx;case 35676:return Xx;case 5124:case 35670:return $x;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return Kx;case 36295:return Jx;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return r2}}var Lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s2(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Qd(r,e){r.seq.push(e),r.map[e.id]=e}function o2(r,e,t){let n=r.name,i=n.length;for(kh.lastIndex=0;;){let s=kh.exec(n),o=kh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Qd(t,c===void 0?new Lu(a,r,e):new Pu(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new ku(a),Qd(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);o2(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Kd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var a2=37297,l2=0;function c2(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jd=new it;function h2(r){gt._getMatrix(Jd,gt.workingColorSpace,r);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(r)){case ql:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function ep(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+c2(r.getShaderSource(e),o)}else return i}function u2(r,e){let t=h2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f2(r,e){let t;switch(e){case w1:t="Linear";break;case M1:t="Reinhard";break;case _1:t="Cineon";break;case S1:t="ACESFilmic";break;case E1:t="AgX";break;case A1:t="Neutral";break;case T1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new F;function d2(){gt.getLuminanceCoefficients(sl);let r=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function m2(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g2(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Po(r){return r!==""}function tp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(r){return r.replace(y2,v2)}var b2=new Map;function v2(r,e){let t=Xe[e];if(t===void 0){let n=b2.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Iu(t)}var x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(r){return r.replace(x2,w2)}function w2(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function M2(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Rp?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===e1?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function _2(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Xs:case $s:e="ENVMAP_TYPE_CUBE";break;case Gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S2(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function T2(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Cp:e="ENVMAP_BLENDING_MULTIPLY";break;case v1:e="ENVMAP_BLENDING_MIX";break;case x1:e="ENVMAP_BLENDING_ADD";break}return e}function E2(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A2(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=M2(t),c=_2(t),h=S2(t),u=T2(t),f=E2(t),d=p2(t),p=m2(s),y=i.createProgram(),g,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Po).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(g=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Ai?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,u2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),o=Iu(o),o=tp(o,t),o=np(o,t),a=Iu(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=w+g+o,v=w+m+a,M=Kd(i,i.VERTEX_SHADER,b),x=Kd(i,i.FRAGMENT_SHADER,v);i.attachShader(y,M),i.attachShader(y,x),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function _(R){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(y).trim(),k=i.getShaderInfoLog(M).trim(),I=i.getShaderInfoLog(x).trim(),N=!0,U=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,y,M,x);else{let H=ep(i,M,"vertex"),O=ep(i,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+H+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||I==="")&&(U=!1);U&&(R.diagnostics={runnable:N,programLog:L,vertexShader:{log:k,prefix:g},fragmentShader:{log:I,prefix:m}})}i.deleteShader(M),i.deleteShader(x),T=new qs(i,y),S=g2(i,y)}let T;this.getUniforms=function(){return T===void 0&&_(this),T};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(y,a2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=x,this}var R2=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Du(e),t.set(e,n)),n}},Du=class{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}};function C2(r,e,t,n,i,s,o){let a=new Ml,l=new Fu,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,E,R,L,k){let I=L.fog,N=k.geometry,U=S.isMeshStandardMaterial?L.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),O=H&&H.mapping===Gl?H.image.height:null,B=p[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ne=j!==void 0?j.length:0,ue=0;N.morphAttributes.position!==void 0&&(ue=1),N.morphAttributes.normal!==void 0&&(ue=2),N.morphAttributes.color!==void 0&&(ue=3);let me,q,ee,de;if(B){let Rt=Ei[B];me=Rt.vertexShader,q=Rt.fragmentShader}else me=S.vertexShader,q=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),de=l.getFragmentShaderID(S);let ce=r.getRenderTarget(),Pe=r.state.buffers.depth.getReversed(),Ue=k.isInstancedMesh===!0,ze=k.isBatchedMesh===!0,yt=!!S.map,qe=!!S.matcap,ct=!!H,z=!!S.aoMap,Tn=!!S.lightMap,mt=!!S.bumpMap,rt=!!S.normalMap,Ge=!!S.displacementMap,zt=!!S.emissiveMap,Ve=!!S.metalnessMap,D=!!S.roughnessMap,C=S.anisotropy>0,X=S.clearcoat>0,ie=S.dispersion>0,oe=S.iridescence>0,te=S.sheen>0,De=S.transmission>0,xe=C&&!!S.anisotropyMap,Te=X&&!!S.clearcoatMap,_t=X&&!!S.clearcoatNormalMap,he=X&&!!S.clearcoatRoughnessMap,Ae=oe&&!!S.iridescenceMap,We=oe&&!!S.iridescenceThicknessMap,$e=te&&!!S.sheenColorMap,Re=te&&!!S.sheenRoughnessMap,bt=!!S.specularMap,st=!!S.specularColorMap,Ut=!!S.specularIntensityMap,V=De&&!!S.transmissionMap,ve=De&&!!S.thicknessMap,K=!!S.gradientMap,re=!!S.alphaMap,Se=S.alphaTest>0,we=!!S.alphaHash,tt=!!S.extensions,jt=Ai;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(jt=r.toneMapping);let mn={shaderID:B,shaderType:S.type,shaderName:S.name,vertexShader:me,fragmentShader:q,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ze,batchingColor:ze&&k._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&k.instanceColor!==null,instancingMorph:Ue&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?r.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:vn,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:qe,envMap:ct,envMapMode:ct&&H.mapping,envMapCubeUVHeight:O,aoMap:z,lightMap:Tn,bumpMap:mt,normalMap:rt,displacementMap:f&&Ge,emissiveMap:zt,normalMapObjectSpace:rt&&S.normalMapType===k1,normalMapTangentSpace:rt&&S.normalMapType===zp,metalnessMap:Ve,roughnessMap:D,anisotropy:C,anisotropyMap:xe,clearcoat:X,clearcoatMap:Te,clearcoatNormalMap:_t,clearcoatRoughnessMap:he,dispersion:ie,iridescence:oe,iridescenceMap:Ae,iridescenceThicknessMap:We,sheen:te,sheenColorMap:$e,sheenRoughnessMap:Re,specularMap:bt,specularColorMap:st,specularIntensityMap:Ut,transmission:De,transmissionMap:V,thicknessMap:ve,gradientMap:K,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:re,alphaTest:Se,alphaHash:we,combine:S.combine,mapUv:yt&&y(S.map.channel),aoMapUv:z&&y(S.aoMap.channel),lightMapUv:Tn&&y(S.lightMap.channel),bumpMapUv:mt&&y(S.bumpMap.channel),normalMapUv:rt&&y(S.normalMap.channel),displacementMapUv:Ge&&y(S.displacementMap.channel),emissiveMapUv:zt&&y(S.emissiveMap.channel),metalnessMapUv:Ve&&y(S.metalnessMap.channel),roughnessMapUv:D&&y(S.roughnessMap.channel),anisotropyMapUv:xe&&y(S.anisotropyMap.channel),clearcoatMapUv:Te&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:_t&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:We&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&y(S.sheenRoughnessMap.channel),specularMapUv:bt&&y(S.specularMap.channel),specularColorMapUv:st&&y(S.specularColorMap.channel),specularIntensityMapUv:Ut&&y(S.specularIntensityMap.channel),transmissionMapUv:V&&y(S.transmissionMap.channel),thicknessMapUv:ve&&y(S.thicknessMap.channel),alphaMapUv:re&&y(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(rt||C),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!N.attributes.uv&&(yt||re),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:jt,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===kt,decodeVideoTextureEmissive:zt&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===kt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===It,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:tt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&S.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mn.vertexUv1s=c.has(1),mn.vertexUv2s=c.has(2),mn.vertexUv3s=c.has(3),c.clear(),mn}function m(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)E.push(R),E.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(E,S),b(E,S),E.push(r.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function w(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function b(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let E=p[S.type],R;if(E){let L=Ei[E];R=vy.clone(L.uniforms)}else R=S.uniforms;return R}function M(S,E){let R;for(let L=0,k=h.length;L<k;L++){let I=h[L];if(I.cacheKey===E){R=I,++R.usedTimes;break}}return R===void 0&&(R=new A2(r,E,S,s),h.push(R)),R}function x(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function _(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:x,releaseShaderCache:_,programs:h,dispose:T}}function L2(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function P2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function op(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,y,g){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},r[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function a(u,f,d,p,y,g){let m=o(u,f,d,p,y,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,p,y,g){let m=o(u,f,d,p,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||P2),n.length>1&&n.sort(f||sp),i.length>1&&i.sort(f||sp)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function k2(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new op,r.set(n,[o])):i>=s.length?(o=new op,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function I2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ae};break;case"SpotLight":t={position:new F,direction:new F,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function F2(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var D2=0;function O2(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function U2(r){let e=new I2,t=F2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,s=new ge,o=new ge;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,w=0,b=0,v=0,M=0,x=0,_=0;c.sort(O2);for(let S=0,E=c.length;S<E;S++){let R=c[S],L=R.color,k=R.intensity,I=R.distance,N=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*k,u+=L.g*k,f+=L.b*k;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],k);_++}else if(R.isDirectionalLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,O=t.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=R.shadow.matrix,w++}n.directional[d]=U,d++}else if(R.isSpotLight){let U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(L).multiplyScalar(k),U.distance=I,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[y]=U;let H=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,H.updateMatrices(R),R.castShadow&&x++),n.spotLightMatrix[y]=H.matrix,R.castShadow){let O=t.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=N,v++}y++}else if(R.isRectAreaLight){let U=e.get(R);U.color.copy(L).multiplyScalar(k),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=U,g++}else if(R.isPointLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){let H=R.shadow,O=t.get(R);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=R.shadow.matrix,b++}n.point[p]=U,p++}else if(R.isHemisphereLight){let U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(k),U.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[m]=U,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==v||T.numSpotMaps!==M||T.numLightProbes!==_)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+M-x,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=_,T.directionalLength=d,T.pointLength=p,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=v,T.numSpotMaps=M,T.numLightProbes=_,n.version=D2++)}function l(c,h){let u=0,f=0,d=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,w=c.length;m<w;m++){let b=c[m];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(b.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function ap(r){let e=new U2(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function N2(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new ap(r),e.set(i,[a])):s>=o.length?(a=new ap(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ou=class extends Xn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=L1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uu=class extends Xn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},B2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function z2(r,e,t){let n=new zo,i=new Ce,s=new Ce,o=new ht,a=new Ou({depthPacking:P1}),l=new Uu,c={},h=t.maxTextureSize,u={[ii]:cn,[cn]:ii,[It]:It},f=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:B2,fragmentShader:H2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Je(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rp;let m=this.type;this.render=function(x,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let S=r.getRenderTarget(),E=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),L=r.state;L.setBlending(ni),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=m!==Wi&&this.type===Wi,I=m===Wi&&this.type!==Wi;for(let N=0,U=x.length;N<U;N++){let H=x[N],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let B=O.getFrameExtents();if(i.multiply(B),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/B.x),i.x=s.x*B.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/B.y),i.y=s.y*B.y,O.mapSize.y=s.y)),O.map===null||k===!0||I===!0){let ne=this.type!==Wi?{minFilter:Kt,magFilter:Kt}:{};O.map!==null&&O.map.dispose(),O.map=new un(i.x,i.y,ne),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let j=O.getViewportCount();for(let ne=0;ne<j;ne++){let ue=O.getViewport(ne);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),L.viewport(o),O.updateMatrices(H,ne),n=O.getFrustum(),v(_,T,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Wi&&w(O,T),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(S,E,R)};function w(x,_){let T=e.update(y);f.defines.VSM_SAMPLES!==x.blurSamples&&(f.defines.VSM_SAMPLES=x.blurSamples,d.defines.VSM_SAMPLES=x.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new un(i.x,i.y)),f.uniforms.shadow_pass.value=x.map.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,r.setRenderTarget(x.mapPass),r.clear(),r.renderBufferDirect(_,null,T,f,y,null),d.uniforms.shadow_pass.value=x.mapPass.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,r.setRenderTarget(x.map),r.clear(),r.renderBufferDirect(_,null,T,d,y,null)}function b(x,_,T,S){let E=null,R=T.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(R!==void 0)E=R;else if(E=T.isPointLight===!0?l:a,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0){let L=E.uuid,k=_.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let N=I[k];N===void 0&&(N=E.clone(),I[k]=N,_.addEventListener("dispose",M)),E=N}if(E.visible=_.visible,E.wireframe=_.wireframe,S===Wi?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=r.properties.get(E);L.light=T}return E}function v(x,_,T,S,E){if(x.visible===!1)return;if(x.layers.test(_.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&E===Wi)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,x.matrixWorld);let k=e.update(x),I=x.material;if(Array.isArray(I)){let N=k.groups;for(let U=0,H=N.length;U<H;U++){let O=N[U],B=I[O.materialIndex];if(B&&B.visible){let j=b(x,B,S,E);x.onBeforeShadow(r,x,_,T,k,j,O),r.renderBufferDirect(T,null,k,j,x,O),x.onAfterShadow(r,x,_,T,k,j,O)}}}else if(I.visible){let N=b(x,I,S,E);x.onBeforeShadow(r,x,_,T,k,N,null),r.renderBufferDirect(T,null,k,N,x,null),x.onAfterShadow(r,x,_,T,k,N,null)}}let L=x.children;for(let k=0,I=L.length;k<I;k++)v(L[k],_,T,S,E)}function M(x){x.target.removeEventListener("dispose",M);for(let T in c){let S=c[T],E=x.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var V2={[Gh]:Wh,[qh]:Yh,[Xh]:Zh,[vr]:$h,[Wh]:Gh,[Yh]:qh,[Zh]:Xh,[$h]:vr};function G2(r,e){function t(){let V=!1,ve=new ht,K=null,re=new ht(0,0,0,0);return{setMask:function(Se){K!==Se&&!V&&(r.colorMask(Se,Se,Se,Se),K=Se)},setLocked:function(Se){V=Se},setClear:function(Se,we,tt,jt,mn){mn===!0&&(Se*=jt,we*=jt,tt*=jt),ve.set(Se,we,tt,jt),re.equals(ve)===!1&&(r.clearColor(Se,we,tt,jt),re.copy(ve))},reset:function(){V=!1,K=null,re.set(-1,0,0,0)}}}function n(){let V=!1,ve=!1,K=null,re=null,Se=null;return{setReversed:function(we){if(ve!==we){let tt=e.get("EXT_clip_control");ve?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let jt=Se;Se=null,this.setClear(jt)}ve=we},getReversed:function(){return ve},setTest:function(we){we?ce(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(we){K!==we&&!V&&(r.depthMask(we),K=we)},setFunc:function(we){if(ve&&(we=V2[we]),re!==we){switch(we){case Gh:r.depthFunc(r.NEVER);break;case Wh:r.depthFunc(r.ALWAYS);break;case qh:r.depthFunc(r.LESS);break;case vr:r.depthFunc(r.LEQUAL);break;case Xh:r.depthFunc(r.EQUAL);break;case $h:r.depthFunc(r.GEQUAL);break;case Yh:r.depthFunc(r.GREATER);break;case Zh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}re=we}},setLocked:function(we){V=we},setClear:function(we){Se!==we&&(ve&&(we=1-we),r.clearDepth(we),Se=we)},reset:function(){V=!1,K=null,re=null,Se=null,ve=!1}}}function i(){let V=!1,ve=null,K=null,re=null,Se=null,we=null,tt=null,jt=null,mn=null;return{setTest:function(Rt){V||(Rt?ce(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(Rt){ve!==Rt&&!V&&(r.stencilMask(Rt),ve=Rt)},setFunc:function(Rt,ci,Fi){(K!==Rt||re!==ci||Se!==Fi)&&(r.stencilFunc(Rt,ci,Fi),K=Rt,re=ci,Se=Fi)},setOp:function(Rt,ci,Fi){(we!==Rt||tt!==ci||jt!==Fi)&&(r.stencilOp(Rt,ci,Fi),we=Rt,tt=ci,jt=Fi)},setLocked:function(Rt){V=Rt},setClear:function(Rt){mn!==Rt&&(r.clearStencil(Rt),mn=Rt)},reset:function(){V=!1,ve=null,K=null,re=null,Se=null,we=null,tt=null,jt=null,mn=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,y=!1,g=null,m=null,w=null,b=null,v=null,M=null,x=null,_=new ae(0,0,0),T=0,S=!1,E=null,R=null,L=null,k=null,I=null,N=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=H>=2);let B=null,j={},ne=r.getParameter(r.SCISSOR_BOX),ue=r.getParameter(r.VIEWPORT),me=new ht().fromArray(ne),q=new ht().fromArray(ue);function ee(V,ve,K,re){let Se=new Uint8Array(4),we=r.createTexture();r.bindTexture(V,we),r.texParameteri(V,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(V,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let tt=0;tt<K;tt++)V===r.TEXTURE_3D||V===r.TEXTURE_2D_ARRAY?r.texImage3D(ve,0,r.RGBA,1,1,re,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(ve+tt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return we}let de={};de[r.TEXTURE_2D]=ee(r.TEXTURE_2D,r.TEXTURE_2D,1),de[r.TEXTURE_CUBE_MAP]=ee(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[r.TEXTURE_2D_ARRAY]=ee(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),de[r.TEXTURE_3D]=ee(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(r.DEPTH_TEST),o.setFunc(vr),mt(!1),rt(cd),ce(r.CULL_FACE),z(ni);function ce(V){h[V]!==!0&&(r.enable(V),h[V]=!0)}function Pe(V){h[V]!==!1&&(r.disable(V),h[V]=!1)}function Ue(V,ve){return u[V]!==ve?(r.bindFramebuffer(V,ve),u[V]=ve,V===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ve),V===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ve),!0):!1}function ze(V,ve){let K=d,re=!1;if(V){K=f.get(ve),K===void 0&&(K=[],f.set(ve,K));let Se=V.textures;if(K.length!==Se.length||K[0]!==r.COLOR_ATTACHMENT0){for(let we=0,tt=Se.length;we<tt;we++)K[we]=r.COLOR_ATTACHMENT0+we;K.length=Se.length,re=!0}}else K[0]!==r.BACK&&(K[0]=r.BACK,re=!0);re&&r.drawBuffers(K)}function yt(V){return p!==V?(r.useProgram(V),p=V,!0):!1}let qe={[Yr]:r.FUNC_ADD,[n1]:r.FUNC_SUBTRACT,[i1]:r.FUNC_REVERSE_SUBTRACT};qe[r1]=r.MIN,qe[s1]=r.MAX;let ct={[o1]:r.ZERO,[a1]:r.ONE,[l1]:r.SRC_COLOR,[zh]:r.SRC_ALPHA,[p1]:r.SRC_ALPHA_SATURATE,[f1]:r.DST_COLOR,[h1]:r.DST_ALPHA,[c1]:r.ONE_MINUS_SRC_COLOR,[Vh]:r.ONE_MINUS_SRC_ALPHA,[d1]:r.ONE_MINUS_DST_COLOR,[u1]:r.ONE_MINUS_DST_ALPHA,[m1]:r.CONSTANT_COLOR,[g1]:r.ONE_MINUS_CONSTANT_COLOR,[y1]:r.CONSTANT_ALPHA,[b1]:r.ONE_MINUS_CONSTANT_ALPHA};function z(V,ve,K,re,Se,we,tt,jt,mn,Rt){if(V===ni){y===!0&&(Pe(r.BLEND),y=!1);return}if(y===!1&&(ce(r.BLEND),y=!0),V!==t1){if(V!==g||Rt!==S){if((m!==Yr||v!==Yr)&&(r.blendEquation(r.FUNC_ADD),m=Yr,v=Yr),Rt)switch(V){case Vs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rn:r.blendFunc(r.ONE,r.ONE);break;case hd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ud:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Vs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case rn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case hd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ud:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,b=null,M=null,x=null,_.set(0,0,0),T=0,g=V,S=Rt}return}Se=Se||ve,we=we||K,tt=tt||re,(ve!==m||Se!==v)&&(r.blendEquationSeparate(qe[ve],qe[Se]),m=ve,v=Se),(K!==w||re!==b||we!==M||tt!==x)&&(r.blendFuncSeparate(ct[K],ct[re],ct[we],ct[tt]),w=K,b=re,M=we,x=tt),(jt.equals(_)===!1||mn!==T)&&(r.blendColor(jt.r,jt.g,jt.b,mn),_.copy(jt),T=mn),g=V,S=!1}function Tn(V,ve){V.side===It?Pe(r.CULL_FACE):ce(r.CULL_FACE);let K=V.side===cn;ve&&(K=!K),mt(K),V.blending===Vs&&V.transparent===!1?z(ni):z(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let re=V.stencilWrite;a.setTest(re),re&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),zt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(V){E!==V&&(V?r.frontFace(r.CW):r.frontFace(r.CCW),E=V)}function rt(V){V!==Kg?(ce(r.CULL_FACE),V!==R&&(V===cd?r.cullFace(r.BACK):V===Jg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),R=V}function Ge(V){V!==L&&(U&&r.lineWidth(V),L=V)}function zt(V,ve,K){V?(ce(r.POLYGON_OFFSET_FILL),(k!==ve||I!==K)&&(r.polygonOffset(ve,K),k=ve,I=K)):Pe(r.POLYGON_OFFSET_FILL)}function Ve(V){V?ce(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function D(V){V===void 0&&(V=r.TEXTURE0+N-1),B!==V&&(r.activeTexture(V),B=V)}function C(V,ve,K){K===void 0&&(B===null?K=r.TEXTURE0+N-1:K=B);let re=j[K];re===void 0&&(re={type:void 0,texture:void 0},j[K]=re),(re.type!==V||re.texture!==ve)&&(B!==K&&(r.activeTexture(K),B=K),r.bindTexture(V,ve||de[V]),re.type=V,re.texture=ve)}function X(){let V=j[B];V!==void 0&&V.type!==void 0&&(r.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ie(){try{r.compressedTexImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{r.compressedTexImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{r.texSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{r.texSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{r.texStorage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{r.texStorage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{r.texImage2D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{r.texImage3D.apply(r,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $e(V){me.equals(V)===!1&&(r.scissor(V.x,V.y,V.z,V.w),me.copy(V))}function Re(V){q.equals(V)===!1&&(r.viewport(V.x,V.y,V.z,V.w),q.copy(V))}function bt(V,ve){let K=c.get(ve);K===void 0&&(K=new WeakMap,c.set(ve,K));let re=K.get(V);re===void 0&&(re=r.getUniformBlockIndex(ve,V.name),K.set(V,re))}function st(V,ve){let re=c.get(ve).get(V);l.get(ve)!==re&&(r.uniformBlockBinding(ve,re,V.__bindingPointIndex),l.set(ve,re))}function Ut(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},B=null,j={},u={},f=new WeakMap,d=[],p=null,y=!1,g=null,m=null,w=null,b=null,v=null,M=null,x=null,_=new ae(0,0,0),T=0,S=!1,E=null,R=null,L=null,k=null,I=null,me.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Pe,bindFramebuffer:Ue,drawBuffers:ze,useProgram:yt,setBlending:z,setMaterial:Tn,setFlipSided:mt,setCullFace:rt,setLineWidth:Ge,setPolygonOffset:zt,setScissorTest:Ve,activeTexture:D,bindTexture:C,unbindTexture:X,compressedTexImage2D:ie,compressedTexImage3D:oe,texImage2D:Ae,texImage3D:We,updateUBOMapping:bt,uniformBlockBinding:st,texStorage2D:_t,texStorage3D:he,texSubImage2D:te,texSubImage3D:De,compressedTexSubImage2D:xe,compressedTexSubImage3D:Te,scissor:$e,viewport:Re,reset:Ut}}function lp(r,e,t,n){let i=W2(n);switch(t){case Fp:return r*e;case Op:return r*e;case Up:return r*e*2;case jo:return r*e/i.components*i.byteLength;case df:return r*e/i.components*i.byteLength;case Np:return r*e*2/i.components*i.byteLength;case pf:return r*e*2/i.components*i.byteLength;case Dp:return r*e*3/i.components*i.byteLength;case ti:return r*e*4/i.components*i.byteLength;case mf:return r*e*4/i.components*i.byteLength;case pl:case ml:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case gl:case yl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jh:case tu:return Math.max(r,16)*Math.max(e,8)/4;case Kh:case eu:return Math.max(r,8)*Math.max(e,8)/2;case nu:case iu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ru:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case uu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case du:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case bl:case vu:case xu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Bp:case wu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Mu:case _u:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W2(r){switch(r){case Wn:case Pp:return{byteLength:1,components:1};case Bo:case kp:case ts:return{byteLength:2,components:1};case uf:case ff:return{byteLength:2,components:4};case bi:case hf:case Gn:return{byteLength:4,components:1};case Ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function q2(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,C){return d?new OffscreenCanvas(D,C):Ho("canvas")}function y(D,C,X){let ie=1,oe=Ve(D);if((oe.width>X||oe.height>X)&&(ie=X/Math.max(oe.width,oe.height)),ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let te=Math.floor(ie*oe.width),De=Math.floor(ie*oe.height);u===void 0&&(u=p(te,De));let xe=C?p(te,De):u;return xe.width=te,xe.height=De,xe.getContext("2d").drawImage(D,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+De+")."),xe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){r.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(D,C,X,ie,oe=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let te=C;if(C===r.RED&&(X===r.FLOAT&&(te=r.R32F),X===r.HALF_FLOAT&&(te=r.R16F),X===r.UNSIGNED_BYTE&&(te=r.R8)),C===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.R8UI),X===r.UNSIGNED_SHORT&&(te=r.R16UI),X===r.UNSIGNED_INT&&(te=r.R32UI),X===r.BYTE&&(te=r.R8I),X===r.SHORT&&(te=r.R16I),X===r.INT&&(te=r.R32I)),C===r.RG&&(X===r.FLOAT&&(te=r.RG32F),X===r.HALF_FLOAT&&(te=r.RG16F),X===r.UNSIGNED_BYTE&&(te=r.RG8)),C===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.RG8UI),X===r.UNSIGNED_SHORT&&(te=r.RG16UI),X===r.UNSIGNED_INT&&(te=r.RG32UI),X===r.BYTE&&(te=r.RG8I),X===r.SHORT&&(te=r.RG16I),X===r.INT&&(te=r.RG32I)),C===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.RGB8UI),X===r.UNSIGNED_SHORT&&(te=r.RGB16UI),X===r.UNSIGNED_INT&&(te=r.RGB32UI),X===r.BYTE&&(te=r.RGB8I),X===r.SHORT&&(te=r.RGB16I),X===r.INT&&(te=r.RGB32I)),C===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(te=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(te=r.RGBA16UI),X===r.UNSIGNED_INT&&(te=r.RGBA32UI),X===r.BYTE&&(te=r.RGBA8I),X===r.SHORT&&(te=r.RGBA16I),X===r.INT&&(te=r.RGBA32I)),C===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(te=r.RGB9_E5),C===r.RGBA){let De=oe?ql:gt.getTransfer(ie);X===r.FLOAT&&(te=r.RGBA32F),X===r.HALF_FLOAT&&(te=r.RGBA16F),X===r.UNSIGNED_BYTE&&(te=De===kt?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(te=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(te=r.RGB5_A1)}return(te===r.R16F||te===r.R32F||te===r.RG16F||te===r.RG32F||te===r.RGBA16F||te===r.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(D,C){let X;return D?C===null||C===bi||C===Ys?X=r.DEPTH24_STENCIL8:C===Gn?X=r.DEPTH32F_STENCIL8:C===Bo&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===bi||C===Ys?X=r.DEPTH_COMPONENT24:C===Gn?X=r.DEPTH_COMPONENT32F:C===Bo&&(X=r.DEPTH_COMPONENT16),X}function M(D,C){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Kt&&D.minFilter!==$t?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function x(D){let C=D.target;C.removeEventListener("dispose",x),T(C),C.isVideoTexture&&h.delete(C)}function _(D){let C=D.target;C.removeEventListener("dispose",_),E(C)}function T(D){let C=n.get(D);if(C.__webglInit===void 0)return;let X=D.source,ie=f.get(X);if(ie){let oe=ie[C.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(D),Object.keys(ie).length===0&&f.delete(X)}n.remove(D)}function S(D){let C=n.get(D);r.deleteTexture(C.__webglTexture);let X=D.source,ie=f.get(X);delete ie[C.__cacheKey],o.memory.textures--}function E(D){let C=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(C.__webglFramebuffer[ie]))for(let oe=0;oe<C.__webglFramebuffer[ie].length;oe++)r.deleteFramebuffer(C.__webglFramebuffer[ie][oe]);else r.deleteFramebuffer(C.__webglFramebuffer[ie]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let ie=0;ie<C.__webglFramebuffer.length;ie++)r.deleteFramebuffer(C.__webglFramebuffer[ie]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ie=0;ie<C.__webglColorRenderbuffer.length;ie++)C.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[ie]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let X=D.textures;for(let ie=0,oe=X.length;ie<oe;ie++){let te=n.get(X[ie]);te.__webglTexture&&(r.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(X[ie])}n.remove(D)}let R=0;function L(){R=0}function k(){let D=R;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),R+=1,D}function I(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function N(D,C){let X=n.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){let ie=D.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,D,C);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+C)}function U(D,C){let X=n.get(D);if(D.version>0&&X.__version!==D.version){q(X,D,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+C)}function H(D,C){let X=n.get(D);if(D.version>0&&X.__version!==D.version){q(X,D,C);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+C)}function O(D,C){let X=n.get(D);if(D.version>0&&X.__version!==D.version){ee(X,D,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+C)}let B={[Ri]:r.REPEAT,[Xi]:r.CLAMP_TO_EDGE,[No]:r.MIRRORED_REPEAT},j={[Kt]:r.NEAREST,[cf]:r.NEAREST_MIPMAP_NEAREST,[Hs]:r.NEAREST_MIPMAP_LINEAR,[$t]:r.LINEAR,[ko]:r.LINEAR_MIPMAP_NEAREST,[ei]:r.LINEAR_MIPMAP_LINEAR},ne={[I1]:r.NEVER,[B1]:r.ALWAYS,[F1]:r.LESS,[Xl]:r.LEQUAL,[D1]:r.EQUAL,[N1]:r.GEQUAL,[O1]:r.GREATER,[U1]:r.NOTEQUAL};function ue(D,C){if(C.type===Gn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===$t||C.magFilter===ko||C.magFilter===Hs||C.magFilter===ei||C.minFilter===$t||C.minFilter===ko||C.minFilter===Hs||C.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,B[C.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,B[C.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,B[C.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,j[C.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,j[C.minFilter]),C.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,ne[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Kt||C.minFilter!==Hs&&C.minFilter!==ei||C.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function me(D,C){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",x));let ie=C.source,oe=f.get(ie);oe===void 0&&(oe={},f.set(ie,oe));let te=I(C);if(te!==D.__cacheKey){oe[te]===void 0&&(oe[te]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[te].usedTimes++;let De=oe[D.__cacheKey];De!==void 0&&(oe[D.__cacheKey].usedTimes--,De.usedTimes===0&&S(C)),D.__cacheKey=te,D.__webglTexture=oe[te].texture}return X}function q(D,C,X){let ie=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ie=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ie=r.TEXTURE_3D);let oe=me(D,C),te=C.source;t.bindTexture(ie,D.__webglTexture,r.TEXTURE0+X);let De=n.get(te);if(te.version!==De.__version||oe===!0){t.activeTexture(r.TEXTURE0+X);let xe=gt.getPrimaries(gt.workingColorSpace),Te=C.colorSpace===yr?null:gt.getPrimaries(C.colorSpace),_t=C.colorSpace===yr||xe===Te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let he=y(C.image,!1,i.maxTextureSize);he=zt(C,he);let Ae=s.convert(C.format,C.colorSpace),We=s.convert(C.type),$e=b(C.internalFormat,Ae,We,C.colorSpace,C.isVideoTexture);ue(ie,C);let Re,bt=C.mipmaps,st=C.isVideoTexture!==!0,Ut=De.__version===void 0||oe===!0,V=te.dataReady,ve=M(C,he);if(C.isDepthTexture)$e=v(C.format===Zs,C.type),Ut&&(st?t.texStorage2D(r.TEXTURE_2D,1,$e,he.width,he.height):t.texImage2D(r.TEXTURE_2D,0,$e,he.width,he.height,0,Ae,We,null));else if(C.isDataTexture)if(bt.length>0){st&&Ut&&t.texStorage2D(r.TEXTURE_2D,ve,$e,bt[0].width,bt[0].height);for(let K=0,re=bt.length;K<re;K++)Re=bt[K],st?V&&t.texSubImage2D(r.TEXTURE_2D,K,0,0,Re.width,Re.height,Ae,We,Re.data):t.texImage2D(r.TEXTURE_2D,K,$e,Re.width,Re.height,0,Ae,We,Re.data);C.generateMipmaps=!1}else st?(Ut&&t.texStorage2D(r.TEXTURE_2D,ve,$e,he.width,he.height),V&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,he.width,he.height,Ae,We,he.data)):t.texImage2D(r.TEXTURE_2D,0,$e,he.width,he.height,0,Ae,We,he.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){st&&Ut&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,$e,bt[0].width,bt[0].height,he.depth);for(let K=0,re=bt.length;K<re;K++)if(Re=bt[K],C.format!==ti)if(Ae!==null)if(st){if(V)if(C.layerUpdates.size>0){let Se=lp(Re.width,Re.height,C.format,C.type);for(let we of C.layerUpdates){let tt=Re.data.subarray(we*Se/Re.data.BYTES_PER_ELEMENT,(we+1)*Se/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,we,Re.width,Re.height,1,Ae,tt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,he.depth,Ae,Re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,K,$e,Re.width,Re.height,he.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?V&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,K,0,0,0,Re.width,Re.height,he.depth,Ae,We,Re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,K,$e,Re.width,Re.height,he.depth,0,Ae,We,Re.data)}else{st&&Ut&&t.texStorage2D(r.TEXTURE_2D,ve,$e,bt[0].width,bt[0].height);for(let K=0,re=bt.length;K<re;K++)Re=bt[K],C.format!==ti?Ae!==null?st?V&&t.compressedTexSubImage2D(r.TEXTURE_2D,K,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(r.TEXTURE_2D,K,$e,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?V&&t.texSubImage2D(r.TEXTURE_2D,K,0,0,Re.width,Re.height,Ae,We,Re.data):t.texImage2D(r.TEXTURE_2D,K,$e,Re.width,Re.height,0,Ae,We,Re.data)}else if(C.isDataArrayTexture)if(st){if(Ut&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,$e,he.width,he.height,he.depth),V)if(C.layerUpdates.size>0){let K=lp(he.width,he.height,C.format,C.type);for(let re of C.layerUpdates){let Se=he.data.subarray(re*K/he.data.BYTES_PER_ELEMENT,(re+1)*K/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,he.width,he.height,1,Ae,We,Se)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,We,he.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,$e,he.width,he.height,he.depth,0,Ae,We,he.data);else if(C.isData3DTexture)st?(Ut&&t.texStorage3D(r.TEXTURE_3D,ve,$e,he.width,he.height,he.depth),V&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,We,he.data)):t.texImage3D(r.TEXTURE_3D,0,$e,he.width,he.height,he.depth,0,Ae,We,he.data);else if(C.isFramebufferTexture){if(Ut)if(st)t.texStorage2D(r.TEXTURE_2D,ve,$e,he.width,he.height);else{let K=he.width,re=he.height;for(let Se=0;Se<ve;Se++)t.texImage2D(r.TEXTURE_2D,Se,$e,K,re,0,Ae,We,null),K>>=1,re>>=1}}else if(bt.length>0){if(st&&Ut){let K=Ve(bt[0]);t.texStorage2D(r.TEXTURE_2D,ve,$e,K.width,K.height)}for(let K=0,re=bt.length;K<re;K++)Re=bt[K],st?V&&t.texSubImage2D(r.TEXTURE_2D,K,0,0,Ae,We,Re):t.texImage2D(r.TEXTURE_2D,K,$e,Ae,We,Re);C.generateMipmaps=!1}else if(st){if(Ut){let K=Ve(he);t.texStorage2D(r.TEXTURE_2D,ve,$e,K.width,K.height)}V&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ae,We,he)}else t.texImage2D(r.TEXTURE_2D,0,$e,Ae,We,he);g(C)&&m(ie),De.__version=te.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ee(D,C,X){if(C.image.length!==6)return;let ie=me(D,C),oe=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+X);let te=n.get(oe);if(oe.version!==te.__version||ie===!0){t.activeTexture(r.TEXTURE0+X);let De=gt.getPrimaries(gt.workingColorSpace),xe=C.colorSpace===yr?null:gt.getPrimaries(C.colorSpace),Te=C.colorSpace===yr||De===xe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let _t=C.isCompressedTexture||C.image[0].isCompressedTexture,he=C.image[0]&&C.image[0].isDataTexture,Ae=[];for(let re=0;re<6;re++)!_t&&!he?Ae[re]=y(C.image[re],!0,i.maxCubemapSize):Ae[re]=he?C.image[re].image:C.image[re],Ae[re]=zt(C,Ae[re]);let We=Ae[0],$e=s.convert(C.format,C.colorSpace),Re=s.convert(C.type),bt=b(C.internalFormat,$e,Re,C.colorSpace),st=C.isVideoTexture!==!0,Ut=te.__version===void 0||ie===!0,V=oe.dataReady,ve=M(C,We);ue(r.TEXTURE_CUBE_MAP,C);let K;if(_t){st&&Ut&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,bt,We.width,We.height);for(let re=0;re<6;re++){K=Ae[re].mipmaps;for(let Se=0;Se<K.length;Se++){let we=K[Se];C.format!==ti?$e!==null?st?V&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,we.width,we.height,$e,we.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,bt,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,we.width,we.height,$e,Re,we.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,bt,we.width,we.height,0,$e,Re,we.data)}}}else{if(K=C.mipmaps,st&&Ut){K.length>0&&ve++;let re=Ve(Ae[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,bt,re.width,re.height)}for(let re=0;re<6;re++)if(he){st?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ae[re].width,Ae[re].height,$e,Re,Ae[re].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,bt,Ae[re].width,Ae[re].height,0,$e,Re,Ae[re].data);for(let Se=0;Se<K.length;Se++){let tt=K[Se].image[re].image;st?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,tt.width,tt.height,$e,Re,tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,bt,tt.width,tt.height,0,$e,Re,tt.data)}}else{st?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,$e,Re,Ae[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,bt,$e,Re,Ae[re]);for(let Se=0;Se<K.length;Se++){let we=K[Se];st?V&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,$e,Re,we.image[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,bt,$e,Re,we.image[re])}}}g(C)&&m(r.TEXTURE_CUBE_MAP),te.__version=oe.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function de(D,C,X,ie,oe,te){let De=s.convert(X.format,X.colorSpace),xe=s.convert(X.type),Te=b(X.internalFormat,De,xe,X.colorSpace),_t=n.get(C),he=n.get(X);if(he.__renderTarget=C,!_t.__hasExternalTextures){let Ae=Math.max(1,C.width>>te),We=Math.max(1,C.height>>te);oe===r.TEXTURE_3D||oe===r.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,Te,Ae,We,C.depth,0,De,xe,null):t.texImage2D(oe,te,Te,Ae,We,0,De,xe,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),rt(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ie,oe,he.__webglTexture,0,mt(C)):(oe===r.TEXTURE_2D||oe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ie,oe,he.__webglTexture,te),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ce(D,C,X){if(r.bindRenderbuffer(r.RENDERBUFFER,D),C.depthBuffer){let ie=C.depthTexture,oe=ie&&ie.isDepthTexture?ie.type:null,te=v(C.stencilBuffer,oe),De=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xe=mt(C);rt(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe,te,C.width,C.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe,te,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,te,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,De,r.RENDERBUFFER,D)}else{let ie=C.textures;for(let oe=0;oe<ie.length;oe++){let te=ie[oe],De=s.convert(te.format,te.colorSpace),xe=s.convert(te.type),Te=b(te.internalFormat,De,xe,te.colorSpace),_t=mt(C);X&&rt(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,_t,Te,C.width,C.height):rt(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_t,Te,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Te,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pe(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(C.depthTexture);ie.__renderTarget=C,(!ie.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);let oe=ie.__webglTexture,te=mt(C);if(C.depthTexture.format===Gs)rt(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,oe,0);else if(C.depthTexture.format===Zs)rt(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Ue(D){let C=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let ie=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ie){let oe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ie.removeEventListener("dispose",oe)};ie.addEventListener("dispose",oe),C.__depthDisposeCallback=oe}C.__boundDepthTexture=ie}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Pe(C.__webglFramebuffer,D)}else if(X){C.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[ie]),C.__webglDepthbuffer[ie]===void 0)C.__webglDepthbuffer[ie]=r.createRenderbuffer(),ce(C.__webglDepthbuffer[ie],D,!1);else{let oe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,te=C.__webglDepthbuffer[ie];r.bindRenderbuffer(r.RENDERBUFFER,te),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,te)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),ce(C.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,oe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,oe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function ze(D,C,X){let ie=n.get(D);C!==void 0&&de(ie.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ue(D)}function yt(D){let C=D.texture,X=n.get(D),ie=n.get(C);D.addEventListener("dispose",_);let oe=D.textures,te=D.isWebGLCubeRenderTarget===!0,De=oe.length>1;if(De||(ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture()),ie.__version=C.version,o.memory.textures++),te){X.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[xe]=[];for(let Te=0;Te<C.mipmaps.length;Te++)X.__webglFramebuffer[xe][Te]=r.createFramebuffer()}else X.__webglFramebuffer[xe]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let xe=0;xe<C.mipmaps.length;xe++)X.__webglFramebuffer[xe]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(De)for(let xe=0,Te=oe.length;xe<Te;xe++){let _t=n.get(oe[xe]);_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&rt(D)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){let Te=oe[xe];X.__webglColorRenderbuffer[xe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);let _t=s.convert(Te.format,Te.colorSpace),he=s.convert(Te.type),Ae=b(Te.internalFormat,_t,he,Te.colorSpace,D.isXRRenderTarget===!0),We=mt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,We,Ae,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xe,r.RENDERBUFFER,X.__webglColorRenderbuffer[xe])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),ce(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,ie.__webglTexture),ue(r.TEXTURE_CUBE_MAP,C);for(let xe=0;xe<6;xe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Te=0;Te<C.mipmaps.length;Te++)de(X.__webglFramebuffer[xe][Te],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Te);else de(X.__webglFramebuffer[xe],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(C)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let xe=0,Te=oe.length;xe<Te;xe++){let _t=oe[xe],he=n.get(_t);t.bindTexture(r.TEXTURE_2D,he.__webglTexture),ue(r.TEXTURE_2D,_t),de(X.__webglFramebuffer,D,_t,r.COLOR_ATTACHMENT0+xe,r.TEXTURE_2D,0),g(_t)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let xe=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xe=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(xe,ie.__webglTexture),ue(xe,C),C.mipmaps&&C.mipmaps.length>0)for(let Te=0;Te<C.mipmaps.length;Te++)de(X.__webglFramebuffer[Te],D,C,r.COLOR_ATTACHMENT0,xe,Te);else de(X.__webglFramebuffer,D,C,r.COLOR_ATTACHMENT0,xe,0);g(C)&&m(xe),t.unbindTexture()}D.depthBuffer&&Ue(D)}function qe(D){let C=D.textures;for(let X=0,ie=C.length;X<ie;X++){let oe=C[X];if(g(oe)){let te=w(D),De=n.get(oe).__webglTexture;t.bindTexture(te,De),m(te),t.unbindTexture()}}}let ct=[],z=[];function Tn(D){if(D.samples>0){if(rt(D)===!1){let C=D.textures,X=D.width,ie=D.height,oe=r.COLOR_BUFFER_BIT,te=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=n.get(D),xe=C.length>1;if(xe)for(let Te=0;Te<C.length;Te++)t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Te=0;Te<C.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=r.STENCIL_BUFFER_BIT)),xe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,De.__webglColorRenderbuffer[Te]);let _t=n.get(C[Te]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,_t,0)}r.blitFramebuffer(0,0,X,ie,0,0,X,ie,oe,r.NEAREST),l===!0&&(ct.length=0,z.length=0,ct.push(r.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ct.push(te),z.push(te),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,z)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),xe)for(let Te=0;Te<C.length;Te++){t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.RENDERBUFFER,De.__webglColorRenderbuffer[Te]);let _t=n.get(C[Te]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.TEXTURE_2D,_t,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function mt(D){return Math.min(i.maxSamples,D.samples)}function rt(D){let C=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ge(D){let C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function zt(D,C){let X=D.colorSpace,ie=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==vn&&X!==yr&&(gt.getTransfer(X)===kt?(ie!==ti||oe!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=ze,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Tn,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=de,this.useMultisampledRTT=rt}function X2(r,e){function t(n,i=yr){let s,o=gt.getTransfer(i);if(n===Wn)return r.UNSIGNED_BYTE;if(n===uf)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ff)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ip)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Pp)return r.BYTE;if(n===kp)return r.SHORT;if(n===Bo)return r.UNSIGNED_SHORT;if(n===hf)return r.INT;if(n===bi)return r.UNSIGNED_INT;if(n===Gn)return r.FLOAT;if(n===ts)return r.HALF_FLOAT;if(n===Fp)return r.ALPHA;if(n===Dp)return r.RGB;if(n===ti)return r.RGBA;if(n===Op)return r.LUMINANCE;if(n===Up)return r.LUMINANCE_ALPHA;if(n===Gs)return r.DEPTH_COMPONENT;if(n===Zs)return r.DEPTH_STENCIL;if(n===jo)return r.RED;if(n===df)return r.RED_INTEGER;if(n===Np)return r.RG;if(n===pf)return r.RG_INTEGER;if(n===mf)return r.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===yl)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kh||n===Jh||n===eu||n===tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nu||n===iu||n===ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nu||n===iu)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ru)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===su||n===ou||n===au||n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===yu||n===bu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===su)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ou)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===du)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bu)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===vu||n===xu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===bl)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bp||n===wu||n===Mu||n===_u)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Nu=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$2={type:"move"},Do=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($2)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new hn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new et({vertexShader:Y2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends xr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,y=new Bu,g=t.getContextAttributes(),m=null,w=null,b=[],v=[],M=new Ce,x=null,_=new nn;_.viewport=new ht;let T=new nn;T.viewport=new ht;let S=[_,T],E=new Nu,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=b[q];return ee===void 0&&(ee=new Do,b[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=b[q];return ee===void 0&&(ee=new Do,b[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=b[q];return ee===void 0&&(ee=new Do,b[q]=ee),ee.getHandSpace()};function k(q){let ee=v.indexOf(q.inputSource);if(ee===-1)return;let de=b[ee];de!==void 0&&(de.update(q.inputSource,q.frame,c||o),de.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",N);for(let q=0;q<b.length;q++){let ee=v[q];ee!==null&&(v[q]=null,b[q].disconnect(ee))}R=null,L=null,y.reset(),e.setRenderTarget(m),d=null,f=null,u=null,i=null,w=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",I),i.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0){let ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new un(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,de=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Zs:Gs,de=g.stencil?Ys:bi);let Pe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new un(f.textureWidth,f.textureHeight,{format:ti,type:Wn,depthTexture:new wr(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(q){for(let ee=0;ee<q.removed.length;ee++){let de=q.removed[ee],ce=v.indexOf(de);ce>=0&&(v[ce]=null,b[ce].disconnect(de))}for(let ee=0;ee<q.added.length;ee++){let de=q.added[ee],ce=v.indexOf(de);if(ce===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=v.length){v.push(de),ce=Ue;break}else if(v[Ue]===null){v[Ue]=de,ce=Ue;break}if(ce===-1)break}let Pe=b[ce];Pe&&Pe.connect(de)}}let U=new F,H=new F;function O(q,ee,de){U.setFromMatrixPosition(ee.matrixWorld),H.setFromMatrixPosition(de.matrixWorld);let ce=U.distanceTo(H),Pe=ee.projectionMatrix.elements,Ue=de.projectionMatrix.elements,ze=Pe[14]/(Pe[10]-1),yt=Pe[14]/(Pe[10]+1),qe=(Pe[9]+1)/Pe[5],ct=(Pe[9]-1)/Pe[5],z=(Pe[8]-1)/Pe[0],Tn=(Ue[8]+1)/Ue[0],mt=ze*z,rt=ze*Tn,Ge=ce/(-z+Tn),zt=Ge*-z;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(zt),q.translateZ(Ge),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pe[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ve=ze+Ge,D=yt+Ge,C=mt-zt,X=rt+(ce-zt),ie=qe*yt/D*Ve,oe=ct*yt/D*Ve;q.projectionMatrix.makePerspective(C,X,ie,oe,Ve,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function B(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ee=q.near,de=q.far;y.texture!==null&&(y.depthNear>0&&(ee=y.depthNear),y.depthFar>0&&(de=y.depthFar)),E.near=T.near=_.near=ee,E.far=T.far=_.far=de,(R!==E.near||L!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,L=E.far),_.layers.mask=q.layers.mask|2,T.layers.mask=q.layers.mask|4,E.layers.mask=_.layers.mask|T.layers.mask;let ce=q.parent,Pe=E.cameras;B(E,ce);for(let Ue=0;Ue<Pe.length;Ue++)B(Pe[Ue],ce);Pe.length===2?O(E,_,T):E.projectionMatrix.copy(_.projectionMatrix),j(q,E,ce)};function j(q,ee,de){de===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ks*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let ne=null;function ue(q,ee){if(h=ee.getViewerPose(c||o),p=ee,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ce=!1;de.length!==E.cameras.length&&(E.cameras.length=0,ce=!0);for(let Ue=0;Ue<de.length;Ue++){let ze=de[Ue],yt=null;if(d!==null)yt=d.getViewport(ze);else{let ct=u.getViewSubImage(f,ze);yt=ct.viewport,Ue===0&&(e.setRenderTargetTextures(w,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(w))}let qe=S[Ue];qe===void 0&&(qe=new nn,qe.layers.enable(Ue),qe.viewport=new ht,S[Ue]=qe),qe.matrix.fromArray(ze.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(ze.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(yt.x,yt.y,yt.width,yt.height),Ue===0&&(E.matrix.copy(qe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ce===!0&&E.cameras.push(qe)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let Ue=u.getDepthInformation(de[0]);Ue&&Ue.isValid&&Ue.texture&&y.init(e,Ue,i.renderState)}}for(let de=0;de<b.length;de++){let ce=v[de],Pe=b[de];ce!==null&&Pe!==void 0&&Pe.update(ce,ee,c||o)}ne&&ne(q,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}let me=new Xp;me.setAnimationLoop(ue),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}},Xr=new Ci,j2=new ge;function Q2(r,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,qp(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,w,b,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,w,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=e.get(m),b=w.envMap,v=w.envMapRotation;b&&(g.envMap.value=b,Xr.copy(v),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),g.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(Xr)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K2(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let v=b.program;n.uniformBlockBinding(w,v)}function c(w,b){let v=i[w.id];v===void 0&&(p(w),v=h(w),i[w.id]=v,w.addEventListener("dispose",g));let M=b.program;n.updateUBOMapping(w,M);let x=e.render.frame;s[w.id]!==x&&(f(w),s[w.id]=x)}function h(w){let b=u();w.__bindingPointIndex=b;let v=r.createBuffer(),M=w.__size,x=w.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,M,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=i[w.id],v=w.uniforms,M=w.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let x=0,_=v.length;x<_;x++){let T=Array.isArray(v[x])?v[x]:[v[x]];for(let S=0,E=T.length;S<E;S++){let R=T[S];if(d(R,x,S,M)===!0){let L=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],I=0;for(let N=0;N<k.length;N++){let U=k[N],H=y(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,r.bufferSubData(r.UNIFORM_BUFFER,L+I,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,I),I+=H.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(w,b,v,M){let x=w.value,_=b+"_"+v;if(M[_]===void 0)return typeof x=="number"||typeof x=="boolean"?M[_]=x:M[_]=x.clone(),!0;{let T=M[_];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return M[_]=x,!0}else if(T.equals(x)===!1)return T.copy(x),!0}return!1}function p(w){let b=w.uniforms,v=0,M=16;for(let _=0,T=b.length;_<T;_++){let S=Array.isArray(b[_])?b[_]:[b[_]];for(let E=0,R=S.length;E<R;E++){let L=S[E],k=Array.isArray(L.value)?L.value:[L.value];for(let I=0,N=k.length;I<N;I++){let U=k[I],H=y(U),O=v%M,B=O%H.boundary,j=O+B;v+=B,j!==0&&M-j<H.storage&&(v+=M-j),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=H.storage}}}let x=v%M;return x>0&&(v+=M-x),w.__size=v,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function g(w){let b=w.target;b.removeEventListener("dispose",g);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function m(){for(let w in i)r.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Al=class{constructor(e={}){let{canvas:t=ny(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=Ai,this.toneMappingExposure=1;let v=this,M=!1,x=0,_=0,T=null,S=-1,E=null,R=new ht,L=new ht,k=null,I=new ae(0),N=0,U=t.width,H=t.height,O=1,B=null,j=null,ne=new ht(0,0,U,H),ue=new ht(0,0,U,H),me=!1,q=new zo,ee=!1,de=!1,ce=new ge,Pe=new ge,Ue=new F,ze=new ht,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function ct(){return T===null?O:1}let z=n;function Tn(P,G){return t.getContext(P,G)}try{let P={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",we,!1),z===null){let G="webgl2";if(z=Tn(G,P),z===null)throw Tn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let mt,rt,Ge,zt,Ve,D,C,X,ie,oe,te,De,xe,Te,_t,he,Ae,We,$e,Re,bt,st,Ut,V;function ve(){mt=new px(z),mt.init(),st=new X2(z,mt),rt=new lx(z,mt,e,st),Ge=new G2(z,mt),rt.reverseDepthBuffer&&f&&Ge.buffers.depth.setReversed(!0),zt=new yx(z),Ve=new L2,D=new q2(z,mt,Ge,Ve,rt,st,zt),C=new hx(v),X=new dx(v),ie=new Sy(z),Ut=new ox(z,ie),oe=new mx(z,ie,zt,Ut),te=new vx(z,oe,ie,zt),$e=new bx(z,rt,D),he=new cx(Ve),De=new C2(v,C,X,mt,rt,Ut,he),xe=new Q2(v,Ve),Te=new k2,_t=new N2(mt),We=new sx(v,C,X,Ge,te,d,l),Ae=new z2(v,te,rt),V=new K2(z,zt,rt,Ge),Re=new ax(z,mt,zt),bt=new gx(z,mt,zt),zt.programs=De.programs,v.capabilities=rt,v.extensions=mt,v.properties=Ve,v.renderLists=Te,v.shadowMap=Ae,v.state=Ge,v.info=zt}ve();let K=new Hu(v,z);this.xr=K,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let P=mt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=mt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(U,H,!1))},this.getSize=function(P){return P.set(U,H)},this.setSize=function(P,G,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,H=G,t.width=Math.floor(P*O),t.height=Math.floor(G*O),Y===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(U*O,H*O).floor()},this.setDrawingBufferSize=function(P,G,Y){U=P,H=G,O=Y,t.width=Math.floor(P*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(ne)},this.setViewport=function(P,G,Y,Z){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,G,Y,Z),Ge.viewport(R.copy(ne).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(ue)},this.setScissor=function(P,G,Y,Z){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,G,Y,Z),Ge.scissor(L.copy(ue).multiplyScalar(O).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(P){Ge.setScissorTest(me=P)},this.setOpaqueSort=function(P){B=P},this.setTransparentSort=function(P){j=P},this.getClearColor=function(P){return P.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(P=!0,G=!0,Y=!0){let Z=0;if(P){let W=!1;if(T!==null){let fe=T.texture.format;W=fe===mf||fe===pf||fe===df}if(W){let fe=T.texture.type,Me=fe===Wn||fe===bi||fe===Bo||fe===Ys||fe===uf||fe===ff,ke=We.getClearColor(),Ie=We.getClearAlpha(),je=ke.r,nt=ke.g,Fe=ke.b;Me?(p[0]=je,p[1]=nt,p[2]=Fe,p[3]=Ie,z.clearBufferuiv(z.COLOR,0,p)):(y[0]=je,y[1]=nt,y[2]=Fe,y[3]=Ie,z.clearBufferiv(z.COLOR,0,y))}else Z|=z.COLOR_BUFFER_BIT}G&&(Z|=z.DEPTH_BUFFER_BIT),Y&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Te.dispose(),_t.dispose(),Ve.dispose(),C.dispose(),X.dispose(),te.dispose(),Ut.dispose(),V.dispose(),De.dispose(),K.dispose(),K.removeEventListener("sessionstart",L0),K.removeEventListener("sessionend",P0),Nr.stop()};function re(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=zt.autoReset,G=Ae.enabled,Y=Ae.autoUpdate,Z=Ae.needsUpdate,W=Ae.type;ve(),zt.autoReset=P,Ae.enabled=G,Ae.autoUpdate=Y,Ae.needsUpdate=Z,Ae.type=W}function we(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function tt(P){let G=P.target;G.removeEventListener("dispose",tt),jt(G)}function jt(P){mn(P),Ve.remove(P)}function mn(P){let G=Ve.get(P).programs;G!==void 0&&(G.forEach(function(Y){De.releaseProgram(Y)}),P.isShaderMaterial&&De.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Y,Z,W,fe){G===null&&(G=yt);let Me=W.isMesh&&W.matrixWorld.determinant()<0,ke=Fg(P,G,Y,Z,W);Ge.setMaterial(Z,Me);let Ie=Y.index,je=1;if(Z.wireframe===!0){if(Ie=oe.getWireframeAttribute(Y),Ie===void 0)return;je=2}let nt=Y.drawRange,Fe=Y.attributes.position,St=nt.start*je,Nt=(nt.start+nt.count)*je;fe!==null&&(St=Math.max(St,fe.start*je),Nt=Math.min(Nt,(fe.start+fe.count)*je)),Ie!==null?(St=Math.max(St,0),Nt=Math.min(Nt,Ie.count)):Fe!=null&&(St=Math.max(St,0),Nt=Math.min(Nt,Fe.count));let Vt=Nt-St;if(Vt<0||Vt===1/0)return;Ut.setup(W,Z,ke,Y,Ie);let In,Et=Re;if(Ie!==null&&(In=ie.get(Ie),Et=bt,Et.setIndex(In)),W.isMesh)Z.wireframe===!0?(Ge.setLineWidth(Z.wireframeLinewidth*ct()),Et.setMode(z.LINES)):Et.setMode(z.TRIANGLES);else if(W.isLine){let Oe=Z.linewidth;Oe===void 0&&(Oe=1),Ge.setLineWidth(Oe*ct()),W.isLineSegments?Et.setMode(z.LINES):W.isLineLoop?Et.setMode(z.LINE_LOOP):Et.setMode(z.LINE_STRIP)}else W.isPoints?Et.setMode(z.POINTS):W.isSprite&&Et.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Et.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Oe=W._multiDrawStarts,Di=W._multiDrawCounts,At=W._multiDrawCount,hi=Ie?ie.get(Ie).bytesPerElement:1,gs=Ve.get(Z).currentProgram.getUniforms();for(let Hn=0;Hn<At;Hn++)gs.setValue(z,"_gl_DrawID",Hn),Et.render(Oe[Hn]/hi,Di[Hn])}else if(W.isInstancedMesh)Et.renderInstances(St,Vt,W.count);else if(Y.isInstancedBufferGeometry){let Oe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Di=Math.min(Y.instanceCount,Oe);Et.renderInstances(St,Vt,Di)}else Et.render(St,Vt)};function Rt(P,G,Y){P.transparent===!0&&P.side===It&&P.forceSinglePass===!1?(P.side=cn,P.needsUpdate=!0,Ma(P,G,Y),P.side=ii,P.needsUpdate=!0,Ma(P,G,Y),P.side=It):Ma(P,G,Y)}this.compile=function(P,G,Y=null){Y===null&&(Y=P),m=_t.get(Y),m.init(G),b.push(m),Y.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),P!==Y&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let Z=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let fe=W.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let ke=fe[Me];Rt(ke,Y,W),Z.add(ke)}else Rt(fe,Y,W),Z.add(fe)}),b.pop(),m=null,Z},this.compileAsync=function(P,G,Y=null){let Z=this.compile(P,G,Y);return new Promise(W=>{function fe(){if(Z.forEach(function(Me){Ve.get(Me).currentProgram.isReady()&&Z.delete(Me)}),Z.size===0){W(P);return}setTimeout(fe,10)}mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ci=null;function Fi(P){ci&&ci(P)}function L0(){Nr.stop()}function P0(){Nr.start()}let Nr=new Xp;Nr.setAnimationLoop(Fi),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(P){ci=P,K.setAnimationLoop(P),P===null?Nr.stop():Nr.start()},K.addEventListener("sessionstart",L0),K.addEventListener("sessionend",P0),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(G),G=K.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,G,T),m=_t.get(P,b.length),m.init(G),b.push(m),Pe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),q.setFromProjectionMatrix(Pe),de=this.localClippingEnabled,ee=he.init(this.clippingPlanes,de),g=Te.get(P,w.length),g.init(),w.push(g),K.enabled===!0&&K.isPresenting===!0){let fe=v.xr.getDepthSensingMesh();fe!==null&&jc(fe,G,-1/0,v.sortObjects)}jc(P,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(B,j),qe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,qe&&We.addToRenderList(g,P),this.info.render.frame++,ee===!0&&he.beginShadows();let Y=m.state.shadowsArray;Ae.render(Y,P,G),ee===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,W=g.transmissive;if(m.setupLights(),G.isArrayCamera){let fe=G.cameras;if(W.length>0)for(let Me=0,ke=fe.length;Me<ke;Me++){let Ie=fe[Me];I0(Z,W,P,Ie)}qe&&We.render(P);for(let Me=0,ke=fe.length;Me<ke;Me++){let Ie=fe[Me];k0(g,P,Ie,Ie.viewport)}}else W.length>0&&I0(Z,W,P,G),qe&&We.render(P),k0(g,P,G);T!==null&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(v,P,G),Ut.resetDefaultState(),S=-1,E=null,b.pop(),b.length>0?(m=b[b.length-1],ee===!0&&he.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function jc(P,G,Y,Z){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||q.intersectsSprite(P)){Z&&ze.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Pe);let Me=te.update(P),ke=P.material;ke.visible&&g.push(P,Me,ke,Y,ze.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||q.intersectsObject(P))){let Me=te.update(P),ke=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ze.copy(P.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ze.copy(Me.boundingSphere.center)),ze.applyMatrix4(P.matrixWorld).applyMatrix4(Pe)),Array.isArray(ke)){let Ie=Me.groups;for(let je=0,nt=Ie.length;je<nt;je++){let Fe=Ie[je],St=ke[Fe.materialIndex];St&&St.visible&&g.push(P,Me,St,Y,ze.z,Fe)}}else ke.visible&&g.push(P,Me,ke,Y,ze.z,null)}}let fe=P.children;for(let Me=0,ke=fe.length;Me<ke;Me++)jc(fe[Me],G,Y,Z)}function k0(P,G,Y,Z){let W=P.opaque,fe=P.transmissive,Me=P.transparent;m.setupLightsView(Y),ee===!0&&he.setGlobalState(v.clippingPlanes,Y),Z&&Ge.viewport(R.copy(Z)),W.length>0&&wa(W,G,Y),fe.length>0&&wa(fe,G,Y),Me.length>0&&wa(Me,G,Y),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function I0(P,G,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?ts:Wn,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let fe=m.state.transmissionRenderTarget[Z.id],Me=Z.viewport||R;fe.setSize(Me.z,Me.w);let ke=v.getRenderTarget();v.setRenderTarget(fe),v.getClearColor(I),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),qe&&We.render(Y);let Ie=v.toneMapping;v.toneMapping=Ai;let je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),ee===!0&&he.setGlobalState(v.clippingPlanes,Z),wa(P,Y,Z),D.updateMultisampleRenderTarget(fe),D.updateRenderTargetMipmap(fe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Fe=0,St=G.length;Fe<St;Fe++){let Nt=G[Fe],Vt=Nt.object,In=Nt.geometry,Et=Nt.material,Oe=Nt.group;if(Et.side===It&&Vt.layers.test(Z.layers)){let Di=Et.side;Et.side=cn,Et.needsUpdate=!0,F0(Vt,Y,Z,In,Et,Oe),Et.side=Di,Et.needsUpdate=!0,nt=!0}}nt===!0&&(D.updateMultisampleRenderTarget(fe),D.updateRenderTargetMipmap(fe))}v.setRenderTarget(ke),v.setClearColor(I,N),je!==void 0&&(Z.viewport=je),v.toneMapping=Ie}function wa(P,G,Y){let Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,fe=P.length;W<fe;W++){let Me=P[W],ke=Me.object,Ie=Me.geometry,je=Z===null?Me.material:Z,nt=Me.group;ke.layers.test(Y.layers)&&F0(ke,G,Y,Ie,je,nt)}}function F0(P,G,Y,Z,W,fe){P.onBeforeRender(v,G,Y,Z,W,fe),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(v,G,Y,Z,P,fe),W.transparent===!0&&W.side===It&&W.forceSinglePass===!1?(W.side=cn,W.needsUpdate=!0,v.renderBufferDirect(Y,G,Z,W,P,fe),W.side=ii,W.needsUpdate=!0,v.renderBufferDirect(Y,G,Z,W,P,fe),W.side=It):v.renderBufferDirect(Y,G,Z,W,P,fe),P.onAfterRender(v,G,Y,Z,W,fe)}function Ma(P,G,Y){G.isScene!==!0&&(G=yt);let Z=Ve.get(P),W=m.state.lights,fe=m.state.shadowsArray,Me=W.state.version,ke=De.getParameters(P,W.state,fe,G,Y),Ie=De.getProgramCacheKey(ke),je=Z.programs;Z.environment=P.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(P.isMeshStandardMaterial?X:C).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,je===void 0&&(P.addEventListener("dispose",tt),je=new Map,Z.programs=je);let nt=je.get(Ie);if(nt!==void 0){if(Z.currentProgram===nt&&Z.lightsStateVersion===Me)return O0(P,ke),nt}else ke.uniforms=De.getUniforms(P),P.onBeforeCompile(ke,v),nt=De.acquireProgram(ke,Ie),je.set(Ie,nt),Z.uniforms=ke.uniforms;let Fe=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Fe.clippingPlanes=he.uniform),O0(P,ke),Z.needsLights=Og(P),Z.lightsStateVersion=Me,Z.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.lightProbe.value=W.state.probe,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.directionalShadowMap.value=W.state.directionalShadowMap,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotShadowMap.value=W.state.spotShadowMap,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMap.value=W.state.pointShadowMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=nt,Z.uniformsList=null,nt}function D0(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=qs.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function O0(P,G){let Y=Ve.get(P);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Fg(P,G,Y,Z,W){G.isScene!==!0&&(G=yt),D.resetTextureUnits();let fe=G.fog,Me=Z.isMeshStandardMaterial?G.environment:null,ke=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:vn,Ie=(Z.isMeshStandardMaterial?X:C).get(Z.envMap||Me),je=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,nt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!Y.morphAttributes.position,St=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color,Vt=Ai;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Vt=v.toneMapping);let In=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Et=In!==void 0?In.length:0,Oe=Ve.get(Z),Di=m.state.lights;if(ee===!0&&(de===!0||P!==E)){let jn=P===E&&Z.id===S;he.setState(Z,P,jn)}let At=!1;Z.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Di.state.version||Oe.outputColorSpace!==ke||W.isBatchedMesh&&Oe.batching===!1||!W.isBatchedMesh&&Oe.batching===!0||W.isBatchedMesh&&Oe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Oe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Oe.instancing===!1||!W.isInstancedMesh&&Oe.instancing===!0||W.isSkinnedMesh&&Oe.skinning===!1||!W.isSkinnedMesh&&Oe.skinning===!0||W.isInstancedMesh&&Oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Oe.instancingMorph===!1&&W.morphTexture!==null||Oe.envMap!==Ie||Z.fog===!0&&Oe.fog!==fe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==je||Oe.vertexTangents!==nt||Oe.morphTargets!==Fe||Oe.morphNormals!==St||Oe.morphColors!==Nt||Oe.toneMapping!==Vt||Oe.morphTargetsCount!==Et)&&(At=!0):(At=!0,Oe.__version=Z.version);let hi=Oe.currentProgram;At===!0&&(hi=Ma(Z,G,W));let gs=!1,Hn=!1,fo=!1,Gt=hi.getUniforms(),Si=Oe.uniforms;if(Ge.useProgram(hi.program)&&(gs=!0,Hn=!0,fo=!0),Z.id!==S&&(S=Z.id,Hn=!0),gs||E!==P){Ge.buffers.depth.getReversed()?(ce.copy(P.projectionMatrix),ry(ce),sy(ce),Gt.setValue(z,"projectionMatrix",ce)):Gt.setValue(z,"projectionMatrix",P.projectionMatrix),Gt.setValue(z,"viewMatrix",P.matrixWorldInverse);let or=Gt.map.cameraPosition;or!==void 0&&or.setValue(z,Ue.setFromMatrixPosition(P.matrixWorld)),rt.logarithmicDepthBuffer&&Gt.setValue(z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Gt.setValue(z,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Hn=!0,fo=!0)}if(W.isSkinnedMesh){Gt.setOptional(z,W,"bindMatrix"),Gt.setOptional(z,W,"bindMatrixInverse");let jn=W.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Gt.setValue(z,"boneTexture",jn.boneTexture,D))}W.isBatchedMesh&&(Gt.setOptional(z,W,"batchingTexture"),Gt.setValue(z,"batchingTexture",W._matricesTexture,D),Gt.setOptional(z,W,"batchingIdTexture"),Gt.setValue(z,"batchingIdTexture",W._indirectTexture,D),Gt.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Gt.setValue(z,"batchingColorTexture",W._colorsTexture,D));let po=Y.morphAttributes;if((po.position!==void 0||po.normal!==void 0||po.color!==void 0)&&$e.update(W,Y,hi),(Hn||Oe.receiveShadow!==W.receiveShadow)&&(Oe.receiveShadow=W.receiveShadow,Gt.setValue(z,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Si.envMap.value=Ie,Si.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Si.envMapIntensity.value=G.environmentIntensity),Hn&&(Gt.setValue(z,"toneMappingExposure",v.toneMappingExposure),Oe.needsLights&&Dg(Si,fo),fe&&Z.fog===!0&&xe.refreshFogUniforms(Si,fe),xe.refreshMaterialUniforms(Si,Z,O,H,m.state.transmissionRenderTarget[P.id]),qs.upload(z,D0(Oe),Si,D)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qs.upload(z,D0(Oe),Si,D),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Gt.setValue(z,"center",W.center),Gt.setValue(z,"modelViewMatrix",W.modelViewMatrix),Gt.setValue(z,"normalMatrix",W.normalMatrix),Gt.setValue(z,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let jn=Z.uniformsGroups;for(let or=0,ar=jn.length;or<ar;or++){let U0=jn[or];V.update(U0,hi),V.bind(U0,hi)}}return hi}function Dg(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Og(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,G,Y){Ve.get(P.texture).__webglTexture=G,Ve.get(P.depthTexture).__webglTexture=Y;let Z=Ve.get(P);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){let Y=Ve.get(P);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,Y=0){T=P,x=G,_=Y;let Z=!0,W=null,fe=!1,Me=!1;if(P){let Ie=Ve.get(P);if(Ie.__useDefaultFramebuffer!==void 0)Ge.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1;else if(Ie.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Ie.__hasExternalTextures)D.rebindTextures(P,Ve.get(P.texture).__webglTexture,Ve.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Fe=P.depthTexture;if(Ie.__boundDepthTexture!==Fe){if(Fe!==null&&Ve.has(Fe)&&(P.width!==Fe.image.width||P.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let je=P.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Me=!0);let nt=Ve.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[G])?W=nt[G][Y]:W=nt[G],fe=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?W=Ve.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?W=nt[Y]:W=nt,R.copy(P.viewport),L.copy(P.scissor),k=P.scissorTest}else R.copy(ne).multiplyScalar(O).floor(),L.copy(ue).multiplyScalar(O).floor(),k=me;if(Ge.bindFramebuffer(z.FRAMEBUFFER,W)&&Z&&Ge.drawBuffers(P,W),Ge.viewport(R),Ge.scissor(L),Ge.setScissorTest(k),fe){let Ie=Ve.get(P.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,Y)}else if(Me){let Ie=Ve.get(P.texture),je=G||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.__webglTexture,Y||0,je)}S=-1},this.readRenderTargetPixels=function(P,G,Y,Z,W,fe,Me){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(ke=ke[Me]),ke){Ge.bindFramebuffer(z.FRAMEBUFFER,ke);try{let Ie=P.texture,je=Ie.format,nt=Ie.type;if(!rt.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Z&&Y>=0&&Y<=P.height-W&&z.readPixels(G,Y,Z,W,st.convert(je),st.convert(nt),fe)}finally{let Ie=T!==null?Ve.get(T).__webglFramebuffer:null;Ge.bindFramebuffer(z.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(P,G,Y,Z,W,fe,Me){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ve.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Me!==void 0&&(ke=ke[Me]),ke){let Ie=P.texture,je=Ie.format,nt=Ie.type;if(!rt.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-Z&&Y>=0&&Y<=P.height-W){Ge.bindFramebuffer(z.FRAMEBUFFER,ke);let Fe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Fe),z.bufferData(z.PIXEL_PACK_BUFFER,fe.byteLength,z.STREAM_READ),z.readPixels(G,Y,Z,W,st.convert(je),st.convert(nt),0);let St=T!==null?Ve.get(T).__webglFramebuffer:null;Ge.bindFramebuffer(z.FRAMEBUFFER,St);let Nt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await iy(z,Nt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Fe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,fe),z.deleteBuffer(Fe),z.deleteSync(Nt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,Y=0){P.isTexture!==!0&&(Lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);let Z=Math.pow(2,-Y),W=Math.floor(P.image.width*Z),fe=Math.floor(P.image.height*Z),Me=G!==null?G.x:0,ke=G!==null?G.y:0;D.setTexture2D(P,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Me,ke,W,fe),Ge.unbindTexture()},this.copyTextureToTexture=function(P,G,Y=null,Z=null,W=0){P.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,P=arguments[1],G=arguments[2],W=arguments[3]||0,Y=null);let fe,Me,ke,Ie,je,nt,Fe,St,Nt,Vt=P.isCompressedTexture?P.mipmaps[W]:P.image;Y!==null?(fe=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,ke=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,je=Y.min.y,nt=Y.isBox3?Y.min.z:0):(fe=Vt.width,Me=Vt.height,ke=Vt.depth||1,Ie=0,je=0,nt=0),Z!==null?(Fe=Z.x,St=Z.y,Nt=Z.z):(Fe=0,St=0,Nt=0);let In=st.convert(G.format),Et=st.convert(G.type),Oe;G.isData3DTexture?(D.setTexture3D(G,0),Oe=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Oe=z.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Oe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let Di=z.getParameter(z.UNPACK_ROW_LENGTH),At=z.getParameter(z.UNPACK_IMAGE_HEIGHT),hi=z.getParameter(z.UNPACK_SKIP_PIXELS),gs=z.getParameter(z.UNPACK_SKIP_ROWS),Hn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Vt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Vt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),z.pixelStorei(z.UNPACK_SKIP_ROWS,je),z.pixelStorei(z.UNPACK_SKIP_IMAGES,nt);let fo=P.isDataArrayTexture||P.isData3DTexture,Gt=G.isDataArrayTexture||G.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let Si=Ve.get(P),po=Ve.get(G),jn=Ve.get(Si.__renderTarget),or=Ve.get(po.__renderTarget);Ge.bindFramebuffer(z.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,or.__webglFramebuffer);for(let ar=0;ar<ke;ar++)fo&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(P).__webglTexture,W,nt+ar),P.isDepthTexture?(Gt&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ve.get(G).__webglTexture,W,Nt+ar),z.blitFramebuffer(Ie,je,fe,Me,Fe,St,fe,Me,z.DEPTH_BUFFER_BIT,z.NEAREST)):Gt?z.copyTexSubImage3D(Oe,W,Fe,St,Nt+ar,Ie,je,fe,Me):z.copyTexSubImage2D(Oe,W,Fe,St,Nt+ar,Ie,je,fe,Me);Ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Gt?P.isDataTexture||P.isData3DTexture?z.texSubImage3D(Oe,W,Fe,St,Nt,fe,Me,ke,In,Et,Vt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Oe,W,Fe,St,Nt,fe,Me,ke,In,Vt.data):z.texSubImage3D(Oe,W,Fe,St,Nt,fe,Me,ke,In,Et,Vt):P.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,W,Fe,St,fe,Me,In,Et,Vt.data):P.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,W,Fe,St,Vt.width,Vt.height,In,Vt.data):z.texSubImage2D(z.TEXTURE_2D,W,Fe,St,fe,Me,In,Et,Vt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Di),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),z.pixelStorei(z.UNPACK_SKIP_PIXELS,hi),z.pixelStorei(z.UNPACK_SKIP_ROWS,gs),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Hn),W===0&&G.generateMipmaps&&z.generateMipmap(Oe),Ge.unbindTexture()},this.copyTextureToTexture3D=function(P,G,Y=null,Z=null,W=0){return P.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,P=arguments[2],G=arguments[3],W=arguments[4]||0),Lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,Y,Z,W)},this.initRenderTarget=function(P){Ve.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),Ge.unbindTexture()},this.resetState=function(){x=0,_=0,T=null,Ge.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var vi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new F,Go=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new He(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var cp=new F,hp=new ht,up=new ht,J2=new F,fp=new ge,ol=new F,Ih=new qn,dp=new ge,Fh=new Js,Rl=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fd,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ih.copy(this.boundingSphere),Ih.applyMatrix4(i),e.ray.intersectsSphere(Ih)!==!1&&(dp.copy(i).invert(),Fh.copy(e.ray).applyMatrix4(dp),!(this.boundingBox!==null&&Fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===R1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;hp.fromBufferAttribute(i.attributes.skinIndex,e),up.fromBufferAttribute(i.attributes.skinWeight,e),cp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=up.getComponent(s);if(o!==0){let a=hp.getComponent(s);fp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(J2.copy(cp).applyMatrix4(fp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Wo=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Cl=class extends hn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Kt,h=Kt,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pp=new ge,ew=new ge,Ll=class r{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ew;pp.multiplyMatrices(a,t[s]),pp.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cl(t,e,e,ti,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Wo),this.bones.push(o),this.boneInverses.push(new ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Yi=class extends He{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new ge,mp=new ge,al=[],gp=new Cn,tw=new ge,Eo=new Je,Ao=new qn,fn=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),gp.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(gp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Ao.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bs),mp.multiplyMatrices(n,Bs),Eo.matrixWorld=mp,Eo.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=s,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cl(new Float32Array(i*this.count),i,this.count,jo,Gn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qr=class extends Xn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new F,kl=new F,yp=new ge,Ro=new Js,ll=new qn,Dh=new F,bp=new F,Mr=class extends Zt{constructor(e=new dt,t=new Qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Pl.fromBufferAttribute(t,i-1),kl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Pl.distanceTo(kl);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(i),ll.radius+=s,e.ray.intersectsSphere(ll)===!1)return;yp.copy(i).invert(),Ro.copy(e.ray).applyMatrix4(yp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let m=h.getX(y),w=h.getX(y+1),b=cl(this,e,Ro,l,m,w);b&&t.push(b)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(d),m=cl(this,e,Ro,l,y,g);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=d,g=p-1;y<g;y+=c){let m=cl(this,e,Ro,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=cl(this,e,Ro,l,p-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cl(r,e,t,n,i,s){let o=r.geometry.attributes.position;if(Pl.fromBufferAttribute(o,i),kl.fromBufferAttribute(o,s),t.distanceSqToSegment(Pl,kl,Dh,bp)>n)return;Dh.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Dh);if(!(l<e.near||l>e.far))return{distance:l,point:bp.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var vp=new F,xp=new F,Il=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)vp.fromBufferAttribute(t,i),xp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vp.distanceTo(xp);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fl=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qo=class extends Xn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wp=new ge,zu=new Js,hl=new qn,ul=new F,Li=class extends Zt{constructor(e=new dt,t=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(i),hl.radius+=s,e.ray.intersectsSphere(hl)===!1)return;wp.copy(i).invert(),zu.copy(e.ray).applyMatrix4(wp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,y=d;p<y;p++){let g=c.getX(p);ul.fromBufferAttribute(u,g),Mp(ul,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,y=d;p<y;p++)ul.fromBufferAttribute(u,p),Mp(ul,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mp(r,e,t,n,i,s,o){let a=zu.distanceSqToPoint(r);if(a<t){let l=new F;zu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xo=class extends hn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Ce:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new F,i=[],s=[],o=[],a=new F,l=new ge;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ln(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(ln(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dl=class extends $n{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vu=class extends Dl{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bf(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var fl=new F,Oh=new bf,Uh=new bf,Nh=new bf,Gu=class extends $n{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(fl.subVectors(i[0],i[1]).add(i[0]),c=fl);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(fl.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=fl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Oh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,y,g),Uh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,y,g),Nh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Nh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Oh.calc(l),Uh.calc(l),Nh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _p(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function nw(r,e){let t=1-r;return t*t*e}function iw(r,e){return 2*(1-r)*r*e}function rw(r,e){return r*r*e}function Oo(r,e,t,n){return nw(r,e)+iw(r,t)+rw(r,n)}function sw(r,e){let t=1-r;return t*t*t*e}function ow(r,e){let t=1-r;return 3*t*t*r*e}function aw(r,e){return 3*(1-r)*r*r*e}function lw(r,e){return r*r*r*e}function Uo(r,e,t,n,i){return sw(r,e)+ow(r,t)+aw(r,n)+lw(r,i)}var Wu=class extends $n{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Uo(e,i.x,s.x,o.x,a.x),Uo(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qu=class extends $n{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Uo(e,i.x,s.x,o.x,a.x),Uo(e,i.y,s.y,o.y,a.y),Uo(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xu=class extends $n{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$u=class extends $n{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yu=class extends $n{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Oo(e,i.x,s.x,o.x),Oo(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends $n{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Oo(e,i.x,s.x,o.x),Oo(e,i.y,s.y,o.y),Oo(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zu=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(_p(a,l.x,c.x,h.x,u.x),_p(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},cw=Object.freeze({__proto__:null,ArcCurve:Vu,CatmullRomCurve3:Gu,CubicBezierCurve:Wu,CubicBezierCurve3:qu,EllipseCurve:Dl,LineCurve:Xu,LineCurve3:$u,QuadraticBezierCurve:Yu,QuadraticBezierCurve3:Ol,SplineCurve:Zu});var Kr=class r extends dt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,y=[],g=n/2,m=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function w(){let v=new F,M=new F,x=0,_=(t-e)/n;for(let T=0;T<=s;T++){let S=[],E=T/s,R=E*(t-e)+e;for(let L=0;L<=i;L++){let k=L/i,I=k*l+a,N=Math.sin(I),U=Math.cos(I);M.x=R*N,M.y=-E*n+g,M.z=R*U,u.push(M.x,M.y,M.z),v.set(N,_,U).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-E),S.push(p++)}y.push(S)}for(let T=0;T<i;T++)for(let S=0;S<s;S++){let E=y[S][T],R=y[S+1][T],L=y[S+1][T+1],k=y[S][T+1];(e>0||S!==0)&&(h.push(E,R,k),x+=3),(t>0||S!==s-1)&&(h.push(R,L,k),x+=3)}c.addGroup(m,x,0),m+=x}function b(v){let M=p,x=new Ce,_=new F,T=0,S=v===!0?e:t,E=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;let R=p;for(let L=0;L<=i;L++){let I=L/i*l+a,N=Math.cos(I),U=Math.sin(I);_.x=S*U,_.y=g*E,_.z=S*N,u.push(_.x,_.y,_.z),f.push(0,E,0),x.x=N*.5+.5,x.y=U*.5*E+.5,d.push(x.x,x.y),p++}for(let L=0;L<i;L++){let k=M+L,I=R+L;v===!0?h.push(I,I+1,k):h.push(I+1,I,k),T+=3}c.addGroup(m,T,v===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class r extends Kr{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ju=class r extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let b=new F,v=new F,M=new F;for(let x=0;x<t.length;x+=3)d(t[x+0],b),d(t[x+1],v),d(t[x+2],M),l(b,v,M,w)}function l(w,b,v,M){let x=M+1,_=[];for(let T=0;T<=x;T++){_[T]=[];let S=w.clone().lerp(v,T/x),E=b.clone().lerp(v,T/x),R=x-T;for(let L=0;L<=R;L++)L===0&&T===x?_[T][L]=S:_[T][L]=S.clone().lerp(E,L/R)}for(let T=0;T<x;T++)for(let S=0;S<2*(x-T)-1;S++){let E=Math.floor(S/2);S%2===0?(f(_[T][E+1]),f(_[T+1][E]),f(_[T][E])):(f(_[T][E+1]),f(_[T+1][E+1]),f(_[T+1][E]))}}function c(w){let b=new F;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(w),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let w=new F;for(let b=0;b<s.length;b+=3){w.x=s[b+0],w.y=s[b+1],w.z=s[b+2];let v=g(w)/2/Math.PI+.5,M=m(w)/Math.PI+.5;o.push(v,1-M)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){let b=o[w+0],v=o[w+2],M=o[w+4],x=Math.max(b,v,M),_=Math.min(b,v,M);x>.9&&_<.1&&(b<.2&&(o[w+0]+=1),v<.2&&(o[w+2]+=1),M<.2&&(o[w+4]+=1))}}function f(w){s.push(w.x,w.y,w.z)}function d(w,b){let v=w*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function p(){let w=new F,b=new F,v=new F,M=new F,x=new Ce,_=new Ce,T=new Ce;for(let S=0,E=0;S<s.length;S+=9,E+=6){w.set(s[S+0],s[S+1],s[S+2]),b.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),x.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),M.copy(w).add(b).add(v).divideScalar(3);let R=g(M);y(x,E+0,w,R),y(_,E+2,b,R),y(T,E+4,v,R)}}function y(w,b,v,M){M<0&&w.x===1&&(o[b]=w.x-1),v.x===0&&v.z===0&&(o[b]=M/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Yn=class r extends ju{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Zi=class r extends dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let w=[],b=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let x=M/t;u.x=-e*Math.cos(i+x*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(i+x*s)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(x+v,1-b),w.push(c++)}h.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let b=h[m][w+1],v=h[m][w],M=h[m+1][w],x=h[m+1][w+1];(m!==0||o>0)&&d.push(b,v,x),(m!==n-1||l<Math.PI)&&d.push(v,M,x)}this.setIndex(d),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $o=class r extends dt{constructor(e=new Ol(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ce,h=new F,u=[],f=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function y(){for(let b=0;b<t;b++)g(b);g(s===!1?t:0),w(),m()}function g(b){h=e.getPointAt(b/t,h);let v=o.normals[b],M=o.binormals[b];for(let x=0;x<=i;x++){let _=x/i*Math.PI*2,T=Math.sin(_),S=-Math.cos(_);l.x=S*v.x+T*M.x,l.y=S*v.y+T*M.y,l.z=S*v.z+T*M.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){let M=(i+1)*(b-1)+(v-1),x=(i+1)*b+(v-1),_=(i+1)*b+v,T=(i+1)*(b-1)+v;p.push(M,x,T),p.push(x,_,T)}}function w(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)c.x=b/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new cw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ri=class extends Xn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zp,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pn=class extends ri{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function dl(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function hw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function uw(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Sp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Qp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var _r=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qu=class extends _r{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dd,endingEnd:dd}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pd:s=e,a=2*t-n;break;case md:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pd:o=e,l=2*n-t;break;case md:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),y=p*p,g=y*p,m=-f*g+2*f*y-f*p,w=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*y+.5*p,v=d*g-d*y;for(let M=0;M!==a;++M)s[M]=m*o[h+M]+w*o[c+M]+b*o[l+M]+v*o[u+M];return s}},Ku=class extends _r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Ju=class extends _r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case oh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&hw(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[f+p]||y!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Qs;var Sr=class extends si{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=js;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends si{};Ul.prototype.ValueTypeName="color";var ji=class extends si{};ji.prototype.ValueTypeName="number";var ef=class extends _r{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Qt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qi=class extends si{InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends si{constructor(e,t,n){super(e,t,n)}};Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=js;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends si{};Ki.prototype.ValueTypeName="vector";var Nl=class{constructor(e="",t=-1,n=[],i=C1){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(dw(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(si.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=uw(l);l=Sp(l,1,h),c=Sp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new ji(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,y){if(d.length!==0){let g=[],m=[];Qp(d,g,m,p),g.length!==0&&y.push(new u(f,g,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let y=0;y<f[p].morphTargets.length;y++)d[f[p].morphTargets[y]]=-1;for(let y in d){let g=[],m=[];for(let w=0;w!==f[p].morphTargets.length;++w){let b=f[p];g.push(b.time),m.push(b.morphTarget===y?1:0)}i.push(new ji(".morphTargetInfluence["+y+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ki,d+".position",f,"pos",i),n(Qi,d+".quaternion",f,"rot",i),n(Ki,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function fw(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return Ul;case"quaternion":return Qi;case"bool":case"boolean":return Sr;case"string":return Tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function dw(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fw(r.type);if(r.times===void 0){let t=[],n=[];Qp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var br={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},tf=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},pw=new tf,Ji=class{constructor(e){this.manager=e!==void 0?e:pw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},nf=class extends Error{constructor(e,t){super(e),this.response=t}},Yo=class extends Ji{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=br.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,y=0,g=new ReadableStream({start(m){w();function w(){u.read().then(({done:b,value:v})=>{if(b)m.close();else{y+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:d});for(let x=0,_=h.length;x<_;x++){let T=h[x];T.onProgress&&T.onProgress(M)}m.enqueue(v),w()}},b=>{m.error(b)})}}});return new Response(g)}else throw new nf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{br.add(e,c);let h=Gi[e];delete Gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var rf=class extends Ji{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=br.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Ho("img");function l(){h(),br.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var no=class extends Ji{constructor(e){super(e)}load(e,t,n,i){let s=new hn,o=new rf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},io=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bl=class extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bh=new ge,Tp=new F,Ep=new F,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sf=class extends Zo{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hl=class extends io{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new sf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ap=new ge,Co=new F,Hh=new F,of=class extends Zo{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Co.setFromMatrixPosition(e.matrixWorld),n.position.copy(Co),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),i.makeTranslation(-Co.x,-Co.y,-Co.z),Ap.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ap)}},zl=class extends io{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},af=class extends Zo{constructor(){super(new Fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new af}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Er=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vl=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=br.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return br.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),br.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});br.add(e,l),s.manager.itemStart(e)}};var vf="\\[\\]\\.:\\/",mw=new RegExp("["+vf+"]","g"),xf="[^"+vf+"]",gw="[^"+vf.replace("\\.","")+"]",yw=/((?:WC+[\/:])*)/.source.replace("WC",xf),bw=/(WCOD+)?/.source.replace("WCOD",gw),vw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),xw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),ww=new RegExp("^"+yw+bw+vw+xw+"$"),Mw=["material","materials","bones","map"],lf=class{constructor(e,t,n){let i=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mw,"")}static parseTrackName(e){let t=ww.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Mw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=lf;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Kp="/match-viewer/dominus-rocketdraft-lite.DQIITMJY.glb";var Jp="/match-viewer/fennec-rocketdraft-lite.CBZZH6OP.glb";var em="";var tm="/match-viewer/octane-rocketdraft-lite.ALLXD3NJ.glb";var Ew=`
#ifndef ENVMAP_TYPE_CUBE_UV
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH ${1/768}
#define CUBEUV_TEXEL_HEIGHT ${1/1024}
#define CUBEUV_MAX_MIP 8.0
#endif
`,Dn=`
vec3 toLin(vec3 c) { c = max(vec3(0.0), c); return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
float veil(float a) { return a * mix(0.24, 1.0, a); }
`,rm=`
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uShadowMat;
uniform vec4 uShadowP; // x, y: filter radius (map uv), z: strength, w: this frame's turn of the filter
uniform vec3 uFogA;
uniform vec3 uFogB;
uniform vec4 uFog; // x: density per uu, y: where it starts, z: thinning with height, w: most of it
// Cars, ball and goal frames on the pitch and on each other: five hardware-filtered taps on a turning spiral
// (the temporal anti-aliasing averages the turns into a soft edge).
float keyShadow(vec3 wp) {
  vec3 s = (uShadowMat * vec4(wp, 1.0)).xyz;
  if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
  float a = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))) + uShadowP.w);
  vec2 d = vec2(cos(a), sin(a));
  float sum = textureLod(uShadowMap, s, 0.0);
#ifdef MV_LITE
  sum += textureLod(uShadowMap, vec3(s.xy + d * 0.6 * uShadowP.xy, s.z), 0.0) + textureLod(uShadowMap, vec3(s.xy - d * 0.6 * uShadowP.xy, s.z), 0.0);
  return 1.0 - uShadowP.z * (1.0 - sum / 3.0);
#endif
  for (int i = 0; i < 4; i++) {
    d = mat2(-0.7374, 0.6755, -0.6755, -0.7374) * d;
    sum += textureLod(uShadowMap, vec3(s.xy + d * sqrt((float(i) + 0.5) * 0.25) * uShadowP.xy, s.z), 0.0);
  }
  return 1.0 - uShadowP.z * (1.0 - sum * 0.2);
}
vec3 air(vec3 c, vec3 wp) {
  float d = length(cameraPosition - wp);
  // The air is thick at the ground and thins with height: its mean along the way from the camera, so the high
  // broadcast camera looks through little of it and a car's own camera through most.
  float h0 = max(cameraPosition.y, 0.0) * uFog.z, h1 = max(wp.y, 0.0) * uFog.z, dh = h1 - h0;
  float thick = abs(dh) < 0.01 ? exp(-h0) : (exp(-h0) - exp(-h1)) / dh;
  float f = uFog.w * (1.0 - exp(-max(d - uFog.y, 0.0) * uFog.x * thick));
  return mix(c, mix(uFogA, uFogB, smoothstep(-5000.0, 5000.0, wp.z)), f);
}
`,ns=`
${Ew}
#include <cube_uv_reflection_fragment>
${Dn}
${rm}
uniform sampler2D uEnvMap;
uniform float uEnvK;
uniform float uEnvLum; // how much the ambient cube was scaled by (setVenue)
uniform vec3 uAmb[6];
uniform float uAmbShare;
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform highp sampler2DShadow uStaticMap;
uniform mat4 uStaticMat;
uniform float uStaticK;
vec3 ambient(vec3 n) {
  vec3 s = n * n;
  return s.x * (n.x > 0.0 ? uAmb[0] : uAmb[1]) + s.y * (n.y > 0.0 ? uAmb[2] : uAmb[3]) + s.z * (n.z > 0.0 ? uAmb[4] : uAmb[5]);
}
// What the stands, the trees and the towers shade outside the pitch (a map drawn once per arena).
float placeShadow(vec3 wp) {
  vec3 s = (uStaticMat * vec4(wp, 1.0)).xyz;
  if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
#ifdef MV_LITE
  return 1.0 - uStaticK * (1.0 - textureLod(uStaticMap, s, 0.0));
#endif
  float r = 1.2 / 2048.0;
  float sum = textureLod(uStaticMap, s + vec3(-r, -r, 0.0), 0.0) + textureLod(uStaticMap, s + vec3(r, -r, 0.0), 0.0)
    + textureLod(uStaticMap, s + vec3(-r, r, 0.0), 0.0) + textureLod(uStaticMap, s + vec3(r, r, 0.0), 0.0);
  return 1.0 - uStaticK * (1.0 - sum * 0.25);
}
// The brightest thing a surface mirrors. The pitch lowers it where it is polished: a floodlight in it was a white spot.
float specTop = 2.5;
vec3 envSpec(vec3 n, vec3 v, vec3 f0, float rough) {
  float ndv = clamp(dot(n, v), 0.0, 1.0);
  vec4 r = rough * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a = min(r.x * r.x, exp2(-9.28 * ndv)) * r.x + r.y;
  vec2 ab = vec2(-1.04, 1.04) * a + r.zw;
#ifdef MV_LITE
  // Rough things mirror a blur: the ambient cube's, without reading the environment.
  vec3 m = rough > 0.6 ? ambient(reflect(-v, n)) * uEnvK / max(uEnvLum, 1e-4) : textureCubeUV(uEnvMap, reflect(-v, n), rough).rgb * uEnvK;
#else
  vec3 m = textureCubeUV(uEnvMap, reflect(-v, n), rough).rgb * uEnvK;
#endif
  m *= specTop / (specTop + max(m.r, max(m.g, m.b)));
  return m * (f0 * ab.x + ab.y);
}
// alb: linear colour, f0: reflectance head on, ao: how much of the sky it sees, sh: the key light's shadow.
vec3 litBy(vec3 alb, vec3 n, vec3 v, float rough, vec3 f0, float ao, float sh) {
  float ndl = max(dot(n, uKeyDir), 0.0);
  float ndv = max(dot(n, v), 1e-3);
  vec3 h = normalize(uKeyDir + v);
  float ndh = max(dot(n, h), 0.0);
  float a2 = rough * rough;
  a2 *= a2;
  float q = ndh * ndh * (a2 - 1.0) + 1.0;
  float k = rough * rough * 0.5;
  float D = a2 / (3.14159 * q * q);
  float V = 0.25 / ((ndl * (1.0 - k) + k) * (ndv * (1.0 - k) + k));
  vec3 F = f0 + (1.0 - f0) * pow(1.0 - max(dot(v, h), 0.0), 5.0);
  vec3 sun = uKeyCol * (1.0 - uAmbShare) * min(ndl / uKeyDir.y, 1.15) * sh;
  // Rough things here are turf, cloth and porous stone: their own blades and pores shade the shine. Without
  // this the dark turf wore a grey film as bright as its colour.
  float matte = mix(1.0, 0.16, smoothstep(0.35, 0.8, rough));
  return alb * (ambient(n) * uAmbShare * ao + sun) + (min(D * V, 2.4 * specTop) * F * sun * 3.14159 + envSpec(n, v, f0, rough) * ao) * matte;
}
`,Yl=class{constructor(e){A(this,"keyDir",e);A(this,"air",{uShadowMap:{value:null},uShadowMat:{value:new ge},uShadowP:{value:new ht(.001,.001,1,0)},uFogA:{value:new ae},uFogB:{value:new ae},uFog:{value:new ht}});A(this,"all");A(this,"amb",Array.from({length:6},()=>new F(1,1,1)));this.all={...this.air,uEnvMap:{value:null},uEnvK:{value:1},uEnvLum:{value:1},uAmb:{value:this.amb},uAmbShare:{value:.5},uKeyDir:{value:e},uKeyCol:{value:new ae(1,1,1)},uStaticMap:{value:null},uStaticMat:{value:new ge},uStaticK:{value:.8}}}setVenue(e,t,n){let i=e.light,s=e.ground.day??0,o=f=>.2126*n[f*4]+.7152*n[f*4+1]+.0722*n[f*4+2],a=1/Math.max(1e-4,o(2));for(let f=0;f<6;f++){let d=o(f)*a,p=y=>.18*n[f*4+y]*a+.82*d;this.amb[f].set(p(0),p(1),p(2))}let l=this.all;l.uEnvMap.value=t,l.uEnvK.value=a*(s?.55:.42),l.uEnvLum.value=a,l.uAmbShare.value=s?.42:.56;let c=new ae(i.key),h=.2126*c.r+.7152*c.g+.0722*c.b;l.uKeyCol.value.copy(c).multiplyScalar(1/h).lerp(new ae(1,1,1),.8);let u=new ae(e.ground.far);return this.air.uFogA.value.set(e.haze.colors[0]).multiplyScalar(s?.55:.16).lerp(u,s?.6:.45),this.air.uFogB.value.set(e.haze.colors[1]).multiplyScalar(s?.55:.16).lerp(u,s?.6:.45),this.air.uFog.value.set(1/(s?6e4:3e4),5500,1/1800,s?.4:.55),a}},nm="getDirectionalLightInfo( directionalLight, directLight );",im="reflectVec = inverseTransformDirection( reflectVec, viewMatrix );";function Ko(r,e,t=!1){return r.onBeforeCompile=n=>{Object.assign(n.uniforms,e.air),t&&(n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRM;
varying vec2 vRM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRM = aRM;`));let i=n.fragmentShader;i=i.replace("#include <common>",`#include <common>
${t?"varying vec2 vRM;":""}
${rm}
vec3 mvW;
float mvShade;
vec3 mvBox(vec3 r) {
  if (r.y <= 0.0) return r;
  vec3 t = (vec3(5600.0, 5200.0, 7400.0) * sign(r) - mvW) / (r + sign(r) * 1e-4);
  return mvW + r * min(min(t.x, t.y), t.z) - vec3(0.0, 150.0, 0.0);
}`),i=i.replace("#include <envmap_physical_pars_fragment>",Xe.envmap_physical_pars_fragment.replace(im,`${im}
			reflectVec = mvBox( reflectVec );`)),i=i.replace("#include <lights_fragment_begin>",Xe.lights_fragment_begin.replace(nm,`${nm}
		if ( UNROLLED_LOOP_INDEX == 0 ) directLight.color *= mvShade;`)),i=i.replace("void main() {",`void main() {
  mvW = cameraPosition - (vec4(vViewPosition, 0.0) * viewMatrix).xyz;
  mvShade = keyShadow(mvW);`),t&&(i=i.replace("#include <roughnessmap_fragment>","float roughnessFactor = vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vRM.y;")),i=i.replace("#include <colorspace_fragment>",`gl_FragColor.rgb = air( max( gl_FragColor.rgb, vec3( 0.0 ) ), mvW );
#include <colorspace_fragment>`),n.fragmentShader=i},r.customProgramCacheKey=()=>`arena-light-${t}`,r}var sm=`
uniform float uBillboard;
varying vec2 vUv;
varying vec3 vC;
varying float vH;
void main() {
  vUv = uv * 2.0 - 1.0;
  vC = instanceColor;
  vec4 c = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
#ifdef CUT
  if (hidesArena((modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
#endif
  float s = length(instanceMatrix[0].xyz);
  if (uBillboard > 0.5) {
    c.xy += position.xy * s;
  } else {
    c = modelViewMatrix * instanceMatrix * vec4(position.x, 0.0, -position.y, 1.0);
  }
  // World height of this corner, for the fade toward the floor.
  vH = (inverse(viewMatrix) * c).y;
  gl_Position = projectionMatrix * c;
}
`,Aw=`
uniform float uShape; // 0: gaussian, 1: a lamp (bright plateau, soft edge)
uniform float uFloorFade; // halo: height over which it fades in from the floor
uniform float uHdr; // how much brighter than its display colour (the light is added in linear)
${Dn}
varying vec2 vUv;
varying vec3 vC;
varying float vH;
void main() {
  float r = length(vUv);
  float g = exp(-r * r * 4.5);
  float lamp = (1.0 - smoothstep(0.35, 1.0, r)) * 0.75 + exp(-r * r * 9.0) * 0.5;
  float a = mix(g, lamp, uShape) * (1.0 - smoothstep(0.82, 1.0, r));
  if (uFloorFade > 0.0) a *= smoothstep(0.0, uFloorFade, vH);
  gl_FragColor = vec4(toLin(vC * a) * uHdr, 1.0);
}
`,Rw=new ge().makeScale(0,0,0),xn=class{constructor(e,t){A(this,"mesh");A(this,"max");A(this,"n",0);A(this,"m",new ge);A(this,"c",new ae);this.max=e,this.mesh=new fn(new en(2,2),new et({vertexShader:t.cut?`#define CUT
${t.cut.glsl}
${sm}`:sm,fragmentShader:Aw,uniforms:{uBillboard:{value:t.billboard?1:0},uShape:{value:t.shape??0},uFloorFade:{value:t.floorFade??0},uHdr:{value:t.hdr??1.5},...t.cut?.uniforms??{}},transparent:!0,depthWrite:!1,blending:rn}),e);for(let n=0;n<e;n++)this.mesh.setColorAt(n,this.c.setRGB(0,0,0)),this.mesh.setMatrixAt(n,Rw);this.mesh.frustumCulled=!1,this.mesh.renderOrder=t.order??7,this.mesh.instanceMatrix.setUsage(xt),this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,s,o,a){this.n>=this.max||i<=0||s+o+a<=.002||(this.m.makeScale(i,i,i).setPosition(e,t,n),this.mesh.setMatrixAt(this.n,this.m),this.mesh.setColorAt(this.n,this.c.setRGB(s,o,a)),this.n++)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}};function Zl(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new dt,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=om(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let p=om(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function om(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new He(o,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let y=h.getComponent(f,p);a.setComponent(f+u,p,y)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function wf(r,e){if(e===Hp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Qo||e===Wl){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Qo)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var jl=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Vf(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Er.extractUrlBase(e);o=Er.resolveURL(c,this.path)}else o=Er.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Yo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===um){try{o[pt.KHR_BINARY_GLTF]=new Gf(e)}catch(u){i&&i(u);return}s=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new Ef;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wf(s,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new qf;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new Xf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Cw(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tf=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],vn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new es(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zl(h),c.distance=u;break;case"spot":c=new Hl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,er(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ef=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pt}extendParams(e,t,n){let i=[];e.color=new ae(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,qt))}return Promise.all(i)}},Af=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(a,a)}return Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],vn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,qt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ae().setRGB(a[0],a[1],a[2],vn),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Df=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ae().setRGB(a[0],a[1],a[2],vn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,qt)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Bf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hf=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zf=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Vf=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==oi.TRIANGLES&&c.mode!==oi.TRIANGLE_STRIP&&c.mode!==oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let y=new ge,g=new F,m=new Qt,w=new F(1,1,1),b=new fn(p.geometry,p.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&w.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,y.compose(g,m,w));for(let v in l)if(v==="_COLOR_0"){let M=l[v];b.instanceColor=new Yi(M.array,M.itemSize,M.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);Zt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},um="glTF",Jo=12,am={JSON:1313821514,BIN:5130562},Gf=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==um)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Jo,s=new DataView(e,Jo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===am.JSON){let c=new Uint8Array(e,Jo+o,a);this.content=n.decode(c)}else if(l===am.BIN){let c=Jo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Yf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Yf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=so[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let y=d.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(d)},a,c,vn,f)})})}},qf=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Xf=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Ql=class extends _r{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,y=p-c,g=-2*d+3*f,m=d-f,w=1-g,b=m-f+u;for(let v=0;v!==a;v++){let M=o[y+v+a],x=o[y+v+l]*h,_=o[p+v+a],T=o[p+v]*h;s[v]=w*M+b*x+g*_+m*T}return s}},Lw=new Qt,$f=class extends Ql{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Lw.fromArray(s).normalize().toArray(s),s}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},lm={9728:Kt,9729:$t,9984:cf,9985:ko,9986:Hs,9987:ei},cm={33071:Xi,33648:No,10497:Ri},Mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Pw={CUBICSPLINE:void 0,LINEAR:Qs,STEP:js},_f={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kw(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),r.DefaultMaterial}function is(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function er(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Iw(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Fw(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dw(r){let e,t=r.extensions&&r.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=r.indices+":"+Sf(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Sf(r.targets[n]);return e}function Sf(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Zf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ow(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Uw=new ge,jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new no(this.options.manager):this.textureLoader=new Vl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return is(s,a,i),er(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Er.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Mf[i.type],a=so[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new He(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Mf[i.type],c=so[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,y,g;if(d&&d!==u){let m=Math.floor(f/d),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,b=t.cache.get(w);b||(y=new c(a,m*d,i.count*d/h),b=new Vo(y,d/h),t.cache.add(w,b)),g=new Go(b,l,f%d/h,p)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),g=new He(y,l,p);if(i.sparse!==void 0){let m=Mf.SCALAR,w=so[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new w(o[1],b,i.sparse.count*m),x=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new He(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,T=M.length;_<T;_++){let S=M[_];if(g.setX(S,x[_*l]),l>=2&&g.setY(S,x[_*l+1]),l>=3&&g.setZ(S,x[_*l+2]),l>=4&&g.setW(S,x[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=lm[f.magFilter]||$t,h.minFilter=lm[f.minFilter]||ei,h.wrapS=cm[f.wrapS]||Ri,h.wrapT=cm[f.wrapT]||Ri,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==$t,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(y){let g=new hn(y);g.needsUpdate=!0,f(g)}),t.load(Er.resolveURL(u,s.path),p,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),er(u,o),u.userData.mimeType=o.mimeType||Ow(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new qo,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Qr,Xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ri}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=i[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],vn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,qt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=It);let h=s.alphaMode||_f.OPAQUE;if(h===_f.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===_f.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Pt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Pt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Pt){let u=s.emissiveFactor;a.emissive=new ae().setRGB(u[0],u[1],u[2],vn)}return s.emissiveTexture!==void 0&&o!==Pt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,qt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),er(u,s),t.associations.set(u,{materials:e}),s.extensions&&is(i,u,s),u})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return hm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Dw(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=hm(new dt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?kw(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let y=h[d],g=o[d],m,w=c[d];if(g.mode===oi.TRIANGLES||g.mode===oi.TRIANGLE_STRIP||g.mode===oi.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new Rl(y,w):new Je(y,w),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===oi.TRIANGLE_STRIP?m.geometry=wf(m.geometry,Wl):g.mode===oi.TRIANGLE_FAN&&(m.geometry=wf(m.geometry,Qo));else if(g.mode===oi.LINES)m=new Il(y,w);else if(g.mode===oi.LINE_STRIP)m=new Mr(y,w);else if(g.mode===oi.LINE_LOOP)m=new Fl(y,w);else if(g.mode===oi.POINTS)m=new Li(y,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Fw(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),er(m,s),g.extensions&&is(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&is(i,u[0],s),u[0];let f=new Dt;s.extensions&&is(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(Vp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Fn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),er(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ge;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ll(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],p=i.samplers[d.sampler],y=d.target,g=y.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,w=i.parameters!==void 0?i.parameters[p.output]:p.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",w)),c.push(p),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],y=u[3],g=u[4],m=[];for(let w=0,b=f.length;w<b;w++){let v=f[w],M=d[w],x=p[w],_=y[w],T=g[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let S=n._createAnimationTracks(v,M,x,_,T);if(S)for(let E=0;E<S.length;E++)m.push(S[E])}return new Nl(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Uw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Wo:c.length>1?h=new Dt:c.length===1?h=c[0]:h=new Zt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),er(h,s),s.extensions&&is(n,h,s),s.matrix!==void 0){let u=new ge;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Dt;n.name&&(s.name=i.createUniqueName(n.name)),er(s,n),n.extensions&&is(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Xn||f instanceof hn)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];Ar[s.path]===Ar.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ar[s.path]){case Ar.weights:c=ji;break;case Ar.rotation:c=Qi;break;case Ar.position:case Ar.scale:c=Ki;break;default:n.itemSize===1?c=ji:c=Ki;break}let h=i.interpolation!==void 0?Pw[i.interpolation]:Qs,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Ar[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zf(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Qi?$f:Ql;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Nw(r,e,t){let n=e.attributes,i=new Cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let h=Zf(so[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new F,l=new F;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let y=Zf(so[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new qn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function hm(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Yf[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return gt.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),er(r,e),Nw(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Iw(r,e.targets,t):r})}var lt={xMin:-.65,xMax:.65,yMin:.02,yMax:.94,zMin:-1.14,zMax:1.16},_e={top:{u0:.02,u1:.49,v0:.05,v1:.9},sidePosX:{u0:.53,u1:.98,v0:.04,v1:.23},sideNegX:{u0:.53,u1:.98,v0:.27,v1:.46},front:{u0:.58,u1:.93,v0:.51,v1:.72},rear:{u0:.58,u1:.93,v0:.76,v1:.97}};function $(r,e,t){let n=(r-lt.xMin)/(lt.xMax-lt.xMin),i=(e-lt.zMin)/(lt.zMax-lt.zMin),s=_e.top;return[(s.u0+n*(s.u1-s.u0))*t,(s.v0+i*(s.v1-s.v0))*t]}function Q(r,e,t,n){let i=(e-lt.zMin)/(lt.zMax-lt.zMin),s=(lt.yMax-t)/(lt.yMax-lt.yMin),o=r==="pos"?_e.sidePosX:_e.sideNegX,a=r==="pos"?1-i:i;return[(o.u0+a*(o.u1-o.u0))*n,(o.v0+s*(o.v1-o.v0))*n]}function Yt(r,e,t){let n=(r-lt.xMin)/(lt.xMax-lt.xMin),i=(lt.yMax-e)/(lt.yMax-lt.yMin),s=_e.front;return[(s.u0+n*(s.u1-s.u0))*t,(s.v0+i*(s.v1-s.v0))*t]}function wt(r,e,t){let n=(r-lt.xMin)/(lt.xMax-lt.xMin),i=(lt.yMax-e)/(lt.yMax-lt.yMin),s=_e.rear;return[(s.u0+(1-n)*(s.u1-s.u0))*t,(s.v0+i*(s.v1-s.v0))*t]}var wn={hood:{centerX:0,centerZ:.67,maxWidthWorld:.44,maxLengthWorld:.44},door:{centerZ:.06,centerY:.425,maxLengthWorld:.46,maxHeightWorld:.26}};var fm=new Map;function Bw(r){let e=fm.get(r);if(e)return e;let t=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>n(i),i.onerror=()=>n(null),i.src=r});return fm.set(r,t),t}function Kl(r){let e=r.replace("#","").trim(),t=e.length===3?e.split("").map(i=>i+i).join(""):e.padEnd(6,"0").slice(0,6),n=parseInt(t,16);return[n>>16&255,n>>8&255,n&255]}function xi(r,e,t){let[n,i,s]=Kl(r),[o,a,l]=Kl(e),c=Math.round(n+(o-n)*t),h=Math.round(i+(a-i)*t),u=Math.round(s+(l-s)*t);return`rgb(${c}, ${h}, ${u})`}function Jl(r,e){let[t,n,i]=Kl(r);return`rgba(${t}, ${n}, ${i}, ${e})`}function Ke(r,e,t,n){let i=t*.012;r.save(),r.beginPath(),r.rect(e.u0*t-i,e.v0*t-i,(e.u1-e.u0)*t+i*2,(e.v1-e.v0)*t+i*2),r.clip(),n(),r.restore()}function Qe(r,e){if(!(e.length<3)){r.beginPath(),r.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)r.lineTo(e[t][0],e[t][1]);r.closePath(),r.fill()}}function Rr(r,e,t=!1){if(!(e.length<2)){r.beginPath(),r.moveTo(e[0][0],e[0][1]);for(let n=1;n<e.length;n++)r.lineTo(e[n][0],e[n][1]);t&&r.closePath(),r.stroke()}}function Hw(r,e,t,n){r.fillStyle=n,Ke(r,_e.top,e,()=>{for(let i of[-1,1]){let[s,o]=$(i*.032,lt.zMin,e),[a,l]=$(i*.165,lt.zMax,e);r.fillRect(Math.min(s,a),o,Math.abs(a-s),l-o);let[c]=$(i*.195,lt.zMin,e),[h]=$(i*.222,lt.zMax,e);r.fillRect(Math.min(c,h),o,Math.abs(h-c),l-o)}});for(let[i,s]of[[_e.front,Yt],[_e.rear,wt]])Ke(r,i,e,()=>{for(let o of[-1,1]){let[a,l]=s(o*.032,lt.yMax,e),[c,h]=s(o*.165,lt.yMin,e);r.fillRect(Math.min(a,c),l,Math.abs(c-a),h-l)}});for(let i of["pos","neg"]){let s=i==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,s,e,()=>{let[o,a]=Q(i,lt.zMax,.255,e),[l,c]=Q(i,lt.zMin,.185,e);r.fillRect(Math.min(o,l),a,Math.abs(l-o),c-a);let[,h]=Q(i,lt.zMax,.282,e),[,u]=Q(i,lt.zMin,.268,e);r.fillRect(Math.min(o,l),h,Math.abs(l-o),u-h)})}}function zw(r,e,t,n){let i=xi(n,"#FFFFFF",.18);Ke(r,_e.top,e,()=>{r.strokeStyle=n,r.lineWidth=e*.011;for(let s of[-1,1])Rr(r,[$(s*.245,1.09,e),$(s*.245,.3,e)]),Rr(r,[$(s*.555,1.04,e),$(s*.555,-.98,e)]);r.fillStyle=n,Qe(r,[$(-.44,-.82,e),$(.44,-.82,e),$(.44,-1.06,e),$(-.44,-1.06,e)]),r.fillStyle=t,Qe(r,[$(-.36,-.86,e),$(.36,-.86,e),$(.36,-.92,e),$(-.36,-.92,e)])});for(let s of["pos","neg"]){let o=s==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,o,e,()=>{r.fillStyle=n,Qe(r,[Q(s,1.12,.245,e),Q(s,-1.08,.275,e),Q(s,-1.08,.08,e),Q(s,1.12,.08,e)]),Qe(r,[Q(s,1.12,.525,e),Q(s,-1.08,.585,e),Q(s,-1.08,.545,e),Q(s,1.12,.495,e)]),r.fillStyle=i,Qe(r,[Q(s,1.12,.492,e),Q(s,-1.08,.542,e),Q(s,-1.08,.528,e),Q(s,1.12,.478,e)])})}Ke(r,_e.front,e,()=>{r.fillStyle=n;let[s,o]=Yt(-.62,.365,e),[a,l]=Yt(.62,.325,e);r.fillRect(s,o,a-s,l-o)}),Ke(r,_e.rear,e,()=>{r.fillStyle=n;let[s,o]=wt(.62,.36,e),[a,l]=wt(-.62,.28,e);r.fillRect(s,o,a-s,l-o)})}function Vw(r,e,t,n){Ke(r,_e.top,e,()=>{let[,i]=$(0,lt.zMin,e),[,s]=$(0,lt.zMax,e),o=r.createLinearGradient(0,s,0,i);o.addColorStop(0,t),o.addColorStop(.32,t),o.addColorStop(.86,n),o.addColorStop(1,n),r.fillStyle=o,r.fillRect(0,0,e,e)});for(let i of["pos","neg"]){let s=i==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,s,e,()=>{let[o]=Q(i,lt.zMax,.5,e),[a]=Q(i,lt.zMin,.5,e),l=r.createLinearGradient(o,0,a,0);l.addColorStop(0,t),l.addColorStop(.32,t),l.addColorStop(.86,n),l.addColorStop(1,n),r.fillStyle=l,r.fillRect(0,0,e,e);let[,c]=Q(i,0,.85,e),[,h]=Q(i,0,.12,e),u=r.createLinearGradient(0,c,0,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.7,"rgba(0,0,0,0)"),u.addColorStop(1,Jl(n,.45)),r.fillStyle=u,r.fillRect(0,0,e,e)})}Ke(r,_e.rear,e,()=>{r.fillStyle=n,r.fillRect(0,0,e,e)})}function Gw(r,e,t,n){let i=xi(n,"#F4F2EA",.25);Ke(r,_e.top,e,()=>{r.fillStyle=n,Qe(r,[$(-.62,-1.14,e),$(.62,-1.14,e),$(.62,-.35,e),$(0,-.52,e),$(-.62,-.35,e)]);for(let s of[-1,1])Qe(r,[$(s*.34,1.12,e),$(s*.62,1.12,e),$(s*.62,.72,e),$(s*.44,.42,e),$(s*.34,.56,e)]),r.fillStyle=i,Qe(r,[$(s*.29,1.12,e),$(s*.325,1.12,e),$(s*.42,.44,e),$(s*.385,.48,e)]),r.fillStyle=n;r.fillStyle=i,Qe(r,[$(-.56,-.26,e),$(0,-.43,e),$(.56,-.26,e),$(.56,-.31,e),$(0,-.48,e),$(-.56,-.31,e)])});for(let s of["pos","neg"]){let o=s==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,o,e,()=>{r.fillStyle=n,Qe(r,[Q(s,-.26,.1,e),Q(s,-1.14,.1,e),Q(s,-1.14,.96,e),Q(s,-.58,.96,e)]),r.fillStyle=i,Qe(r,[Q(s,-.17,.1,e),Q(s,-.22,.1,e),Q(s,-.54,.96,e),Q(s,-.49,.96,e)]),r.fillStyle=n,Qe(r,[Q(s,1.14,.1,e),Q(s,.36,.1,e),Q(s,.52,.35,e),Q(s,1.14,.38,e)]),Qe(r,[Q(s,.4,.195,e),Q(s,-.35,.195,e),Q(s,-.35,.1,e),Q(s,.4,.1,e)])})}Ke(r,_e.front,e,()=>{r.fillStyle=n;for(let s of[-1,1])Qe(r,[Yt(s*.34,.56,e),Yt(s*.62,.56,e),Yt(s*.62,.25,e),Yt(s*.42,.25,e)])}),Ke(r,_e.rear,e,()=>{r.fillStyle=n,r.fillRect(0,0,e,e),r.fillStyle=t;let[s,o]=wt(.42,.385,e),[a,l]=wt(-.42,.345,e);r.fillRect(s,o,a-s,l-o)})}function Ww(r,e,t,n){let i=xi(t,"#FFFFFF",.35);Ke(r,_e.top,e,()=>{r.fillStyle=n,Qe(r,[$(-.65,-1.14,e),$(.65,-1.14,e),$(.65,.45,e),$(-.65,-.25,e)]),r.fillStyle=i,Qe(r,[$(-.65,-.17,e),$(.65,.53,e),$(.65,.46,e),$(-.65,-.24,e)])});for(let s of["pos","neg"]){let o=s==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,o,e,()=>{r.fillStyle=n;let a=s==="pos"?.32:-.18,l=s==="pos"?-.12:-.58;Qe(r,[Q(s,l,.08,e),Q(s,-1.14,.08,e),Q(s,-1.14,.92,e),Q(s,a,.92,e)]),r.fillStyle=i,Qe(r,[Q(s,l+.07,.08,e),Q(s,l,.08,e),Q(s,a,.92,e),Q(s,a+.07,.92,e)])})}Ke(r,_e.rear,e,()=>{r.fillStyle=n,r.fillRect(0,0,e,e)})}function qw(r,e,t,n){let[i,s,o]=Kl(n),l=(.299*i+.587*s+.114*o)/255<.28?xi(n,"#CBD5E1",.22):xi(n,"#FFFFFF",.26);Ke(r,_e.top,e,()=>{for(let[c,h]of[[l,0],[n,.042]]){r.fillStyle=c;for(let u of[-1,1])Qe(r,[$(u*0,1.14,e),$(u*.62,1.14,e),$(u*.6,.66+h,e),$(u*.45,.86+h,e),$(u*.36,.44+h*1.4,e),$(u*.22,.78+h,e),$(u*.08,.36+h*1.6,e),$(u*0,.74+h,e)])}});for(let c of["pos","neg"]){let h=c==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,h,e,()=>{for(let[u,f]of[[l,0],[n,.065]])r.fillStyle=u,Qe(r,[Q(c,1.14,.56,e),Q(c,1.14,.12,e),Q(c,.32+f,.14,e),Q(c,.52+f,.24,e),Q(c,-.24+f*1.6,.24,e),Q(c,.14+f,.34,e),Q(c,-.42+f*1.8,.4,e),Q(c,.18+f,.46,e),Q(c,-.1+f*1.4,.54,e)])})}Ke(r,_e.front,e,()=>{r.fillStyle=n,r.fillRect(0,0,e,e)})}function Xw(r,e,t,n){let i=(s,o,a,l,c,h)=>{let u=c*1.5,f=c*Math.sqrt(3),d=0;for(let p=s-c;p<s+a+c;p+=u,d++){let y=d%2*(f*.5);for(let g=o-c;g<o+l+c;g+=f){let m=p,w=g+y,b=h(m,w);if(b<=.06)continue;let v=c*(.42+.46*Math.min(1,b));r.fillStyle=Jl(n,Math.min(.95,.25+b*.78)),r.beginPath();for(let M=0;M<6;M++){let x=Math.PI/3*M,_=m+v*Math.cos(x),T=w+v*Math.sin(x);M===0?r.moveTo(_,T):r.lineTo(_,T)}r.closePath(),r.fill()}}};Ke(r,_e.top,e,()=>{let s=_e.top,o=s.u0*e,a=s.v0*e,l=(s.u1-s.u0)*e,c=(s.v1-s.v0)*e;i(o,a,l,c,e*.017,(h,u)=>{let f=(u-a)/c,d=Math.abs((h-(o+l*.5))/(l*.5)),p=Math.max(0,1-f*1.55),y=Math.max(0,(d-.52)*1.7)*(1-f*.4);return Math.max(p,y)})});for(let s of["pos","neg"]){let o=s==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,o,e,()=>{let a=o.u0*e,l=o.v0*e,c=(o.u1-o.u0)*e,h=(o.v1-o.v0)*e;i(a,l,c,h,e*.014,(u,f)=>{let d=(u-a)/c,p=s==="pos"?d:1-d,y=(f-l)/h;return Math.max(0,p*1.15-.25)+Math.max(0,y-.65)*.9})})}Ke(r,_e.rear,e,()=>{r.fillStyle=Jl(n,.85),r.fillRect(0,0,e,e)})}function $w(r,e,t,n){let i=xi(n,"#FFFFFF",.32),s=xi(t,"#000000",.28);Ke(r,_e.top,e,()=>{r.fillStyle=n,Qe(r,[$(-.64,-1.14,e),$(.18,-1.14,e),$(-.14,-.35,e),$(-.46,.34,e),$(-.64,.34,e)]);for(let o of[-1,1])r.fillStyle=n,Qe(r,[$(o*.3,1.14,e),$(o*.64,1.14,e),$(o*.64,.36,e),$(o*.46,.56,e),$(o*.48,.78,e),$(o*.34,.92,e)]),r.fillStyle=i,Qe(r,[$(o*.25,1.14,e),$(o*.285,1.14,e),$(o*.44,.52,e),$(o*.405,.55,e)]);r.fillStyle=i,Qe(r,[$(.24,-1.14,e),$(.32,-1.14,e),$(-.08,-.26,e),$(-.16,-.26,e)])});for(let o of["pos","neg"]){let a=o==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,a,e,()=>{r.fillStyle=s,Qe(r,[Q(o,1.14,.08,e),Q(o,-1.14,.08,e),Q(o,-1.14,.44,e),Q(o,.78,.16,e)]),r.fillStyle=n,Qe(r,[Q(o,1.06,.14,e),Q(o,.64,.36,e),Q(o,.48,.25,e),Q(o,.04,.48,e),Q(o,-.14,.36,e),Q(o,-.68,.68,e),Q(o,-1.14,.58,e),Q(o,-1.14,.24,e),Q(o,-.58,.38,e),Q(o,-.2,.18,e),Q(o,.34,.14,e)]),r.strokeStyle=i,r.lineWidth=Math.max(2,e*.0085),Rr(r,[Q(o,1.1,.21,e),Q(o,.65,.43,e),Q(o,.48,.32,e),Q(o,.04,.55,e),Q(o,-.14,.43,e),Q(o,-.68,.75,e),Q(o,-1.14,.65,e)])})}Ke(r,_e.front,e,()=>{r.fillStyle=n,Qe(r,[Yt(-.65,.34,e),Yt(.18,.12,e),Yt(-.65,.02,e)])}),Ke(r,_e.rear,e,()=>{r.fillStyle=n,Qe(r,[wt(-.65,.94,e),wt(.24,.94,e),wt(-.22,.02,e),wt(-.65,.02,e)]),r.fillStyle=i,Qe(r,[wt(.24,.94,e),wt(.32,.94,e),wt(-.14,.02,e),wt(-.22,.02,e)])})}function Yw(r,e,t,n){let i=xi(n,"#FFFFFF",.32);Ke(r,_e.top,e,()=>{for(let s of[-1,1])r.fillStyle=n,Qe(r,[$(s*.32,1.14,e),$(s*.56,1.14,e),$(s*.62,.68,e),$(s*.56,.14,e),$(s*.44,-.54,e),$(s*.62,-1.14,e),$(s*.34,-1.14,e),$(s*.28,-.52,e),$(s*.4,.14,e),$(s*.45,.68,e)]),r.strokeStyle=i,r.lineWidth=Math.max(2,e*.008),Rr(r,[$(s*.26,1.14,e),$(s*.39,.68,e),$(s*.34,.14,e),$(s*.22,-.52,e),$(s*.28,-1.14,e)]);r.fillStyle=n,Qe(r,[$(-.42,-.82,e),$(0,-.94,e),$(.42,-.82,e),$(.42,-1.04,e),$(0,-1.14,e),$(-.42,-1.04,e)])});for(let s of["pos","neg"]){let o=s==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,o,e,()=>{r.fillStyle=n,Qe(r,[Q(s,1.14,.46,e),Q(s,.56,.34,e),Q(s,.02,.26,e),Q(s,-.48,.36,e),Q(s,-1.14,.72,e),Q(s,-1.14,.52,e),Q(s,-.5,.2,e),Q(s,.04,.13,e),Q(s,.6,.21,e),Q(s,1.14,.31,e)]),r.strokeStyle=i,r.lineWidth=Math.max(2,e*.0075),Rr(r,[Q(s,1.14,.51,e),Q(s,.56,.39,e),Q(s,.02,.31,e),Q(s,-.48,.42,e),Q(s,-1.14,.78,e)]),r.fillStyle=n,Qe(r,[Q(s,1.14,.16,e),Q(s,-1.14,.26,e),Q(s,-1.14,.08,e),Q(s,1.14,.08,e)])})}Ke(r,_e.front,e,()=>{r.fillStyle=n;let[s,o]=Yt(-.65,.44,e),[a,l]=Yt(.65,.33,e);r.fillRect(s,o,a-s,l-o),r.fillStyle=i;let[,c]=Yt(-.65,.48,e);r.fillRect(s,c,a-s,Math.max(2,o-c))}),Ke(r,_e.rear,e,()=>{r.fillStyle=n;let[s,o]=wt(.65,.56,e),[a,l]=wt(-.65,.36,e);r.fillRect(s,o,a-s,l-o),r.fillStyle=i;let[,c]=wt(.65,.61,e);r.fillRect(s,c,a-s,Math.max(2,o-c))})}function Zw(r,e,t,n){let i=xi(n,"#FFFFFF",.28);Ke(r,_e.top,e,()=>{for(let s of[-1,1])r.fillStyle=n,Qe(r,[$(s*.04,1.14,e),$(s*.62,1.14,e),$(s*.62,.56,e),$(s*.4,.82,e),$(s*.52,.3,e),$(s*.32,.62,e),$(s*.24,.96,e)]),r.fillStyle=i,Qe(r,[$(s*.16,1.1,e),$(s*.36,.94,e),$(s*.44,.54,e),$(s*.33,.78,e)]),r.fillStyle=n,Qe(r,[$(s*.62,-.34,e),$(s*.62,-1.14,e),$(s*.12,-1.14,e),$(s*.34,-.76,e),$(s*.16,-.52,e),$(s*.42,-.58,e)]);r.fillStyle=n,Qe(r,[$(0,.34,e),$(.16,.04,e),$(0,-.26,e),$(-.16,.04,e)]),r.fillStyle=i,Qe(r,[$(0,.22,e),$(.075,.04,e),$(0,-.14,e),$(-.075,.04,e)])});for(let s of["pos","neg"]){let o=s==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,o,e,()=>{r.fillStyle=n,Qe(r,[Q(s,-1.14,.68,e),Q(s,-.18,.62,e),Q(s,-.46,.46,e),Q(s,.62,.34,e),Q(s,.18,.24,e),Q(s,.88,.14,e),Q(s,-1.14,.1,e)]),r.fillStyle=i,Qe(r,[Q(s,-.92,.56,e),Q(s,-.44,.52,e),Q(s,-.64,.42,e),Q(s,.24,.32,e),Q(s,-.12,.25,e),Q(s,-.92,.3,e)]),r.fillStyle=n,Qe(r,[Q(s,1.14,.54,e),Q(s,.56,.52,e),Q(s,.82,.4,e),Q(s,.42,.36,e),Q(s,1.14,.24,e)])})}Ke(r,_e.front,e,()=>{r.fillStyle=n,Qe(r,[Yt(-.62,.58,e),Yt(0,.26,e),Yt(.62,.58,e),Yt(.62,.34,e),Yt(0,.12,e),Yt(-.62,.34,e)])}),Ke(r,_e.rear,e,()=>{r.fillStyle=n,Qe(r,[wt(.62,.72,e),wt(0,.36,e),wt(-.62,.72,e),wt(-.62,.08,e),wt(.62,.08,e)]),r.fillStyle=i,Qe(r,[wt(.46,.56,e),wt(0,.28,e),wt(-.46,.56,e),wt(-.46,.46,e),wt(0,.18,e),wt(.46,.46,e)])})}function jw(r,e,t,n){let i=xi(t,"#060911",.78),s=n,o=xi(n,"#FFFFFF",.48);r.fillStyle=i,r.fillRect(0,0,e,e);let a=(l,c=1,h=!1)=>{let u=()=>{r.beginPath(),r.moveTo(l[0][0],l[0][1]);for(let f=1;f<l.length;f++)r.lineTo(l[f][0],l[f][1]);h&&r.closePath(),r.stroke()};r.save(),r.lineCap="round",r.lineJoin="round",r.strokeStyle=Jl(s,.45),r.shadowColor=s,r.shadowBlur=e*.016*c,r.lineWidth=Math.max(3.5,e*.014*c),u(),r.shadowBlur=e*.008*c,r.strokeStyle=s,r.lineWidth=Math.max(2.2,e*.0085*c),u(),r.shadowBlur=0,r.strokeStyle=o,r.lineWidth=Math.max(1.2,e*.0036*c),u(),r.restore()};Ke(r,_e.top,e,()=>{for(let l of[-1,1])a([$(l*.56,1.08,e),$(l*.56,-1.06,e)],1.1),a([$(l*.25,1.1,e),$(l*.34,.68,e),$(l*.27,.3,e)],.95);a([$(-.56,1.08,e),$(.56,1.08,e)],1.05),a([$(-.46,.3,e),$(.46,.3,e)],.9),a([$(-.36,.18,e),$(.36,.18,e),$(.38,-.58,e),$(-.38,-.58,e)],.9,!0),a([$(-.54,-.76,e),$(0,-.92,e),$(.54,-.76,e)],1.05),a([$(-.56,-1.06,e),$(.56,-1.06,e)],1.05)});for(let l of["pos","neg"]){let c=l==="pos"?_e.sidePosX:_e.sideNegX;Ke(r,c,e,()=>{a([Q(l,1.12,.48,e),Q(l,.34,.54,e),Q(l,-.36,.62,e),Q(l,-1.12,.6,e)],1.05),a([Q(l,1.12,.16,e),Q(l,-1.12,.18,e)],1.05),a([Q(l,.38,.54,e),Q(l,.48,.17,e)],.85),a([Q(l,-.34,.61,e),Q(l,-.24,.18,e)],.85),a([Q(l,-.58,.62,e),Q(l,-.96,.24,e)],.85)})}Ke(r,_e.front,e,()=>{a([Yt(-.54,.5,e),Yt(.54,.5,e),Yt(.54,.16,e),Yt(-.54,.16,e)],1,!0)}),Ke(r,_e.rear,e,()=>{a([wt(.54,.62,e),wt(-.54,.62,e),wt(-.54,.16,e),wt(.54,.16,e)],1,!0),a([wt(.42,.38,e),wt(-.42,.38,e)],.85)})}function dm(r,e,t,n,i,s){let o=e.naturalWidth||e.width||256,a=e.naturalHeight||e.height||256,l=Math.min(i/o,s/a),c=o*l,h=a*l;r.save(),r.shadowColor="rgba(0, 0, 0, 0.35)",r.shadowBlur=i*.06,r.shadowOffsetY=s*.02,r.drawImage(e,t-c*.5,n-h*.5,c,h),r.restore()}function Qw(r,e){r.save(),r.strokeStyle="rgba(255, 255, 255, 0.45)",r.fillStyle="rgba(255, 255, 255, 0.85)",r.lineWidth=Math.max(1,e*.002),r.font=`bold ${Math.round(e*.018)}px monospace`;let t=[["TOP (HOOD + ROOF)",_e.top],["SIDE +X (RIGHT)",_e.sidePosX],["SIDE -X (LEFT)",_e.sideNegX],["FRONT",_e.front],["REAR",_e.rear]];for(let[n,i]of t){let s=i.u0*e,o=i.v0*e,a=(i.u1-i.u0)*e,l=(i.v1-i.v0)*e;r.strokeRect(s,o,a,l),r.fillText(n,s+6,o+e*.022)}r.restore()}async function pm(r,e){let t=r.textureSize??1024,n=e??document.createElement("canvas");(n.width!==t||n.height!==t)&&(n.width=t,n.height=t);let i=n.getContext("2d");if(!i)return n;let{primaryColor:s,secondaryColor:o,decal:a,teamLogoUrl:l,teamLogoPlacement:c="hood_and_doors",teamLogoScale:h=1,rocketdraftTexture:u=!0,showUvGuides:f=!1}=r;switch(i.clearRect(0,0,t,t),i.fillStyle=s,i.fillRect(0,0,t,t),a){case"stripes":Hw(i,t,s,o);break;case"hardline":zw(i,t,s,o);break;case"ombre":Vw(i,t,s,o);break;case"rocketdraft":Gw(i,t,s,o);break;case"esports_split":Ww(i,t,s,o);break;case"flames":qw(i,t,s,o);break;case"hex":Xw(i,t,s,o);break;case"dune_racer":$w(i,t,s,o);break;case"yorebands":Yw(i,t,s,o);break;case"shisa":Zw(i,t,s,o);break;case"huntress":jw(i,t,s,o);break;default:break}if(u){i.save();let d=t*.0155;i.lineWidth=Math.max(1.2,t*.0042),i.strokeStyle="rgba(255, 255, 255, 0.075)";for(let p=-t;p<t*2;p+=d)i.beginPath(),i.moveTo(p,0),i.lineTo(p+t,t),i.stroke();i.strokeStyle="rgba(0, 0, 0, 0.045)",i.lineWidth=Math.max(1,t*.0022);for(let p=-t+d*.5;p<t*2;p+=d)i.beginPath(),i.moveTo(p,0),i.lineTo(p+t,t),i.stroke();i.restore()}if(i.save(),r.ballPlates)Ke(i,_e.top,t,()=>{let d=t/1024,p=[598,682,790,874];for(let y of p){let g=y*d;i.strokeStyle="rgba(20, 26, 36, 0.24)",i.lineWidth=Math.max(1.5,3*d),i.beginPath(),i.moveTo(20*d,g),i.lineTo(500*d,g),i.stroke(),i.strokeStyle="rgba(255, 255, 255, 0.16)",i.beginPath(),i.moveTo(20*d,g+3.2*d),i.lineTo(500*d,g+3.2*d),i.stroke(),i.fillStyle="rgba(20, 26, 36, 0.30)";for(let m=72;m<=460;m+=64)i.fillRect((m-6)*d,(y-5)*d,4*d,10*d),i.fillRect((m+2)*d,(y-5)*d,4*d,10*d)}i.strokeStyle="rgba(20, 26, 36, 0.14)",i.lineWidth=Math.max(1.2,2.2*d);for(let y of[130,200,322,392])i.beginPath(),i.moveTo(y*d,510*d),i.lineTo(y*d,940*d),i.stroke()});else{i.strokeStyle="rgba(0, 0, 0, 0.14)",i.lineWidth=Math.max(1.2,t*.0022),Ke(i,_e.top,t,()=>{Rr(i,[$(-.46,1.05,t),$(-.46,.28,t),$(.46,.28,t),$(.46,1.05,t)])});for(let d of["pos","neg"]){let p=d==="pos"?_e.sidePosX:_e.sideNegX;Ke(i,p,t,()=>{Rr(i,[Q(d,.31,.56,t),Q(d,.31,.16,t)]),Rr(i,[Q(d,-.32,.58,t),Q(d,-.32,.16,t)])})}}if(i.restore(),l&&c!=="none"){let d=await Bw(l);if(d){let p=Math.max(.45,Math.min(1.5,h));if((c==="hood_and_doors"||c==="hood_only")&&Ke(i,_e.top,t,()=>{let[y,g]=$(wn.hood.centerX,wn.hood.centerZ,t),[m,w]=$(-wn.hood.maxWidthWorld*.5,0,t),[b,v]=$(wn.hood.maxWidthWorld*.5,wn.hood.maxLengthWorld,t);dm(i,d,y,g,Math.abs(b-m)*p,Math.abs(v-w)*p)}),c==="hood_and_doors"||c==="doors_only")for(let y of["pos","neg"]){let g=y==="pos"?_e.sidePosX:_e.sideNegX;Ke(i,g,t,()=>{let[m,w]=Q(y,wn.door.centerZ,wn.door.centerY,t),[b,v]=Q(y,wn.door.centerZ-wn.door.maxLengthWorld*.5,wn.door.centerY+wn.door.maxHeightWorld*.5,t),[M,x]=Q(y,wn.door.centerZ+wn.door.maxLengthWorld*.5,wn.door.centerY-wn.door.maxHeightWorld*.5,t);dm(i,d,m,w,Math.abs(M-b)*p,Math.abs(x-v)*p)})}}}return f&&Qw(i,t),n}var Kw=new Set(["HeadlightGlow","TaillightGlow","BoostGlow"]);function Jw(r,e){let t=r.getAttribute("position").count,n=new Float32Array(t*3);for(let i=0;i<t;i++)n[i*3]=e.r,n[i*3+1]=e.g,n[i*3+2]=e.b;r.setAttribute("color",new He(n,3))}function mm(r,e){for(let t of Object.keys(r.attributes))e.includes(t)||r.deleteAttribute(t)}async function ec(r){let t=(await new jl().loadAsync(r)).scene;t.updateMatrixWorld(!0);let n=[],i=[],s=[],o=null;t.traverse(u=>{let f=u;if(!f.isMesh)return;let d=f.material,p=f.geometry.clone();if(p.applyMatrix4(f.matrixWorld),d.name==="BodyPaint"){mm(p,["position","normal","uv"]),n.push(p);return}mm(p,["position","normal"]);let y=Kw.has(d.name);if(Jw(p,y?d.emissive:d.color),!y){let g=p.getAttribute("position").count,m=new Float32Array(g*2),w=d.name==="WindowGlass"?.06:d.roughness;for(let b=0;b<g;b++)m[b*2]=w,m[b*2+1]=d.metalness;p.setAttribute("aRM",new He(m,2))}(y?s:i).push(p),d.name==="BoostGlow"&&(p.computeBoundingBox(),o=(o??new Cn).union(p.boundingBox))});let[a,l,c]=[n,i,s].map(u=>Zl(u,!1));if(!a||!l||!c)throw new Error(`Kit model ${r}: could not merge`);let h=new Cn;for(let u of[a,l,c])u.computeBoundingBox(),h.union(u.boundingBox);return{paint:a,lit:l,glow:c,box:h,vents:o}}function tc(r,e){for(let t of[r.paint,r.lit,r.glow])t.applyMatrix4(e);r.box.applyMatrix4(e),r.vents?.applyMatrix4(e)}function gm(r){return[r.paint,r.lit,r.glow].reduce((e,t)=>e+(t.index?t.index.count/3:t.getAttribute("position").count/3),0)}function nc(r,e){let t=r.textureSize??512,n=document.createElement("canvas");n.width=n.height=t;let i=new Xo(n);return i.flipY=!1,i.colorSpace=qt,i.anisotropy=4,pm({...r,textureSize:t},n).then(()=>{i.needsUpdate=!0,e()}),i}function ym(r,e){let t=typeof r=="string"?new no().load(r,e):new Xo(r);return t.flipY=!1,t.colorSpace=qt,t.anisotropy=4,t}function ea(r,e,t,n){return Ko(new Pn({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.12,roughness:.46,metalness:n,normalMap:e,normalScale:new Ce(.3,.3),clearcoat:.9,clearcoatRoughness:.07}),t)}function ic(r){return Ko(new ri({vertexColors:!0}),r,!0)}function bm(){return new Pt({color:new ae(3,3,3),vertexColors:!0,toneMapped:!1})}var Lr=1,ta=2,Cr=new F,eM=new ge().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Qf(r){let e=new wr(r,r,bi);return e.compareFunction=Xl,e.minFilter=$t,e.magFilter=$t,new un(r,r,{format:jo,type:Wn,depthTexture:e,minFilter:Kt,magFilter:Kt})}var rc=class{constructor(e){A(this,"light",e);A(this,"live",Qf(2048));A(this,"still",Qf(2048));A(this,"size",2048);A(this,"stale",!0);A(this,"cam",new Fn);A(this,"lit",null);A(this,"mat",new Pt({colorWrite:!1,side:It,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4}));A(this,"look",new ge);A(this,"at",new F);this.cam.matrixAutoUpdate=!1,e.air.uShadowMap.value=this.live.depthTexture,e.all.uStaticMap.value=this.still.depthTexture,this.look.lookAt(e.keyDir,Cr.set(0,0,0),new F(0,0,1))}invalidate(){this.stale=!0}setSize(e){e!==this.size&&(this.size=e,this.live.dispose(),this.live.depthTexture?.dispose(),this.live=Qf(e),this.light.air.uShadowMap.value=this.live.depthTexture)}fit(e,t,n,i,s,o,a){let l=this.cam;l.matrix.copy(this.look),l.matrixWorld.copy(this.look),l.matrixWorldInverse.copy(this.look).invert();let c=1/0,h=-1/0,u=1/0,f=-1/0,d=1/0,p=-1/0;for(let m=0;m<8;m++)Cr.set(e+(m&1?n:-n),m&2?s:0,t+(m&4?i:-i)).applyMatrix4(l.matrixWorldInverse),c=Math.min(c,Cr.x),h=Math.max(h,Cr.x),u=Math.min(u,Cr.y),f=Math.max(f,Cr.y),d=Math.min(d,Cr.z),p=Math.max(p,Cr.z);let y=h-c,g=f-u;return c=Math.floor(c/(y/o))*(y/o),u=Math.floor(u/(g/o))*(g/o),l.projectionMatrix.makeOrthographic(c,c+y,u+g,u,-p-50,-d+50,gi),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),a.multiplyMatrices(eM,l.projectionMatrix).multiply(l.matrixWorldInverse),[y,g]}render(e,t,n,i){let s=e.getRenderTarget(),o=t.background;t.background=null,t.overrideMaterial=this.mat,this.lit!==t&&(this.lit=t,t.traverse(f=>{if(f.isLight)for(let d of[Lr,ta])f.layers.enable(d)}));let a=this.light;this.stale&&(this.stale=!1,this.fit(0,0,13e3,13e3,5200,2048,a.all.uStaticMat.value),this.cam.layers.set(ta),e.setRenderTarget(this.still),e.render(t,this.cam));let l=a.air.uShadowMat.value,c,h;n?(this.at.copy(n.dir).setY(0).normalize().multiplyScalar(1900).add(n.pos),[c,h]=this.fit(this.at.x,this.at.z,2700,2700,se.ceiling,this.size,l)):[c,h]=this.fit(0,0,se.sideX+60,se.backY+se.goalDepth,se.ceiling,this.size,l);let u=n?9:14;a.air.uShadowP.value.set(u/c,u/h,a.air.uShadowP.value.z,i),this.cam.layers.set(Lr),e.setRenderTarget(this.live),e.render(t,this.cam),t.overrideMaterial=null,t.background=o,e.setRenderTarget(s)}dispose(){for(let e of[this.live,this.still])e.depthTexture?.dispose(),e.dispose();this.mat.dispose()}};var wi={hz:120,recordHz:30,gravity:650,ballRestitution:.6,ballDrag:.03,ballFriction:.2,ballMaxSpin:6,ballMaxSpeed:6e3,wallLiftBelow:320,wallLift:.6,wallRestitutionLow:.06,wallFoot:.7,wallFootReach:90,carMaxSpeed:2300,supersonic:2200,throttleMax:1410,boostAccel:991.667,boostAccelAir:1058.333,boostUse:33.3,brake:3500,coast:525,grip:12,turnKeep:.9,gripSlide:2.5,slideYaw:1.7,carBounce:.3,netRound:560,reverseTop:1100,carRestZ:17,startBoost:33.3,jumpImpulse:292,jumpHoldAccel:1460,jumpHoldTime:.2,dodgeImpulse:500,flipTime:.65,flipRate:7,flipSpinRate:5.5,flipHop:.12,flipHopV:305,flipFly:1.1,flipHang:1,landUp:.8,landTurn:11,lean:.012,leanMax:.045,flipSpin:1,flipBoostNose:.7,speedFlipDip:.35,speedFlipRise:.13,speedFlipDipHold:.3,speedFlipDipEnd:.63,speedFlipSwingHold:.4,wallLandZ:180,wallLandUp:.6,flipCooldown:1.3,airTurn:5,airEase:12,airSpin:70,hitHalfX:59,hitHalfY:42,hitHalfZ:18,hitOffX:13.9,hitOffZ:20.75,carMass:180,ballMass:30,hitGrip:2,hitForward:.65,hitPush:1.2,fitCost:90,fitPace:.5,carRadius:62,demoRespawn:3,bump:.85,bumpNose:.9,bumpEvery:.25,bumpHit:.2,bumpDaze:.35,bumpSpin:3.2,countdown:3,celebration:5.5};var tM={thinkHz:15,roleHz:15,etaRuns:1,thinkSync:1,reactBest:.07,reactWorst:.26,aimBest:.02,aimWorst:.11,aimSpread:2,aimPivot:.74,saveBend:12,aimBend:1.35,aimTurnWorst:.308,aimTurnBest:.534,aimTurnDue:2,aimTurnShot:2.71,aimTurnPlay:.505,aimFrontFull:.94,aimFrontNone:.7,fifty:1,fiftyNear:1300,fiftyWithin:1,fiftyFront:.3,fiftyEdge:.18,fiftyBase:.55,fiftyFloor:.08,fiftyEdgeSpeed:300,fiftyEdgeNose:.3,fiftyEdgeZ:60,fiftyPop:.35,fiftyPopPace:1300,fiftyPopUp:.7,fiftyGlance:.8,fiftyLate:.291,airContest:.6,airContestZ:250,airContestHabit:1.5,controlWorst:.56,controlBest:.9,rotateOut:1.34,firstBonus:.219,aheadFlat:.166,aheadPerUu:19e-5,rotatePenalty:.484,groundReach:142,jumpReach:350,doubleReach:560,aerialReach:1800,aerialReachDue:1500,aerialMinBoost:20,aerialBoostPerUu:1/65,aerialMinSkill:.2,aerialFast:1,aerialLeadBase:.5,aerialLeadRate:950,aerialExtra:.2,aerialClimbPad:.15,reachScale:.847,reachNear:.92,reachNearT:.4,reachSave:0,reachGate:0,savePad:1,saveFlip:.1,saveHz:0,bounceFrom:350,bounceSafe:.07,bounceFlip:0,flyRead:1,flyFrom:560,flyRoom:.89,flyRoomAir:.964,flyLength:1.08,flyClimb:1.15,flyMaxT:2.4,flyMinT:.2,flyTurnFree:.4,flyTurnRate:4.94,flyTurnDrive:.25,flyReserve:32e-5,flySlack:.1,flyHold:0,flyHoldAng:1,flyHoldPad:.03,flyTricks:1,flyBack:70,flyUnder:35,airBurnOn:480,airBurnOff:150,airCommit:.2,airAimShare:1,jumpAimShare:.2,airShotLine:0,airShotUnder:0,airShotOver:40,airRollMax:1.3,jumpRollMax:.35,jumpPitchMax:.3,trickMinSkill:.3,trickMargin:.1,trickAll:1,trickAirHabit:.9,trickHabitMax:3.5,trickEager:1,trickEagerSide:300,trickHeadOn:.55,resetHeadOn:.6,trickRunOn:.5,trickRunSpeed:400,tapChance:1.6,resetChance:1.1,tapShare:.5,tapMinZ:430,tapWallMin:1400,tapWallMax:4e3,tapWidth:1500,tapWidthBest:2900,tapBoost:50,tapFirstLine:0,tapFirstMin:.55,tapBoostPerUu:0,tapBoardZ:[770,850,940,1040,1150],tapPace:[1,.88,.76,.64,.52],tapPaceMin:1250,tapPaceMax:4200,tapAimShare:.6,tapWait:1.9,tapTurn:.28,tapMeetWide:1300,tapMeetMinZ:260,tapOver:20,tapThrust:.7,tapThrustBest:.92,tapMinBoost:6,tapCoast:90,tapLate:150,tapSteep:1.1,trickAimShare:1.3,trickControl:.9,trickTurn:.5,trickFar:1.1,trickSlack:.2,wallBack:135,wallBurn:180,wallBurnOff:60,wallNear:40,wallPlaceTurn:.75,trickPaceUp:1.12,trickPaceFlip:1.35,trickDue:1.7,tapStrikeWorst:1800,tapStrikeBest:2600,resetMinZ:300,resetWallMin:1500,resetWallMax:6200,resetWidth:3800,resetBoost:20,resetBallBack:450,resetAcross:1200,resetClosing:2300,resetTakeOff:1.15,resetFlipLead:60,resetPresent:.45,resetBank:1.3,resetBack:52,resetUnder:90,resetWheels:.72,resetPush:150,resetHold:.14,resetHoldSpread:.75,resetHoldTurn:.45,resetLost:420,resetStrikeWorst:2e3,resetStrikeBest:2900,resetAgain:.65,resetAgainFree:2,resetFreeT:.8,resetFreeBy:-.3,resetFreeZ:420,resetFreeWall:1500,resetAgainTime:1.6,resetFreeBoost:5,resetFirst:.85,resetThird:.3,resetAgainSkill:.72,resetAgainZ:500,resetAgainBoost:22,resetAgainSet:200,resetAgainLift:.98,resetAgainTurn:.15,resetAgainMin:.15,resetAgainMax:1.1,resetAgainBack:40,resetAgainUnder:94,resetAgainBurn:110,resetAgainRoom:2400,resetTap:.3,resetTapMin:900,resetTapMax:2900,sideChance:1,sideMinX:2100,sideMaxX:3300,sideHeadOn:.2,sideMinZ:420,sideWallMin:1300,sideWallMax:5600,sideBoost:45,sideRun:.25,sideZ:[650,800,950,1100,1300],sideLead:[200,700,1300,2e3],sideMeetMin:500,sideMeetMax:4600,sideStrikeWorst:1700,sideStrikeBest:2500,psychoChance:1,psychoSkill:.66,psychoWallMin:1500,psychoWallMax:5600,psychoSafe:.45,psychoWidth:2600,psychoMinZ:420,psychoMargin:.2,psychoBoost:38,psychoRun:.3,psychoZ:[1e3,1200,1400,1650],psychoMeetZ:420,psychoGain:.8,psychoGainMax:3200,psychoLift:.63,psychoLineY:.6,psychoUnderMin:50,psychoRunIn:500,psychoMeetFar:2600,psychoPose:.4,psychoQuiet:.6,psychoUp:500,wallDue:3,wallPaceUp:1.3,wallPaceMin:2e3,wallCross:.8,wallCoast:1,sideInverted:.85,psychoEarly:1.1,psychoSure:60,psychoNear:80,sideRead:.35,psychoRead:.35,wallReadZ:300,wallReadBoost:20,psychoReadMax:4200,psychoReadMin:700,psychoReadSpeed:1100,psychoMate:1400,sideGain:.75,sideGainMax:3200,sideNose:.3,wallHard:.3,matchUnder:25,psychoReadRun:-1,sidePose:.3,poseCorner:.4,psychoNose:.35,psychoWorst:1900,psychoBest:2600,psychoBack:70,psychoUnder:45,redirectChance:1,redirectSince:3.5,redirectWall:3800,redirectWidth:2700,redirectIn:650,redirectTurn:.4,redirectWorst:2100,redirectBest:3100,redirectPre:.25,airDribChance:1.4,airDribMargin:.4,airDribBoost:40,airDribMinZ:330,airDribMaxZ:1400,airDribWallMin:2300,airDribPush:150,airDribLift:.85,airDribGapMin:.28,airDribGapMax:.8,airDribThrust:.92,airDribTouches:4,airDribTouchesMore:4,airDribShoot:1800,airDribShootMore:900,airDribShootWide:1900,airDribStrikeWorst:1700,airDribStrikeBest:2600,airDribReset:.8,airDribBump:.5,bumpHome:1500,bumpBoost:20,bumpUntil:2.5,airDribBack:60,airDribUnder:50,airDribEndBack:78,airDribEndUnder:26,airDribLost:450,airDribClosing:700,airDribFirst:1500,airDribGapFirst:1.15,airDribHop:380,softMeet:1,softBurn:160,resetRoomSpeed:150,softEarly:.2,match:1,matchWheels:640,resetDirect:1,resetKeep:1,matchClose:280,matchPulse:.06,matchHold:.1,matchLate:.7,matchAgain:2,matchAgainReach:420,matchAgainSpeed:500,matchShare:1.15,matchEffort:.25,wallFirst:1,wallFirstMin:.55,softBrake:200,softLate:.4,airDribTurn:.35,popTurn:.7,airDribWith:150,airDribAcross:1100,airDribSetPush:450,airDribSetLift:.9,airDribSetMin:.55,airDribSetMax:1,airDribSetWant:.7,airDribEndFlip:.6,wallDribble:1.2,wallPopOut:520,wallPopUp:380,popDribble:.9,popClosing:1100,popAway:-250,popBallSpeed:1500,popMargin:.7,popBoost:45,popUp:620,popAhead:120,popSpeedMin:500,popSpeedMax:2100,follow:1,followBoost:15,followIn:500,followWith:650,wallTry:1.25,resetUnderWith:-50,resetTouchAt:170,resetDrift:1,resetEarly:0,resetOwnHalf:2600,dribSteady:1,dribSteadyWheels:1500,trickKeep:1,trickKeepMargin:-.2,liftChance:1.4,liftBallZ:230,liftBallSpeed:2200,liftAway:-100,liftBounce:115,liftAwayBounce:450,liftSpeedMin:400,liftSpeedMax:2100,liftWallMin:2e3,liftMargin:0,liftBoost:18,liftHeadOn:-.2,liftOwn:.55,liftClosing:500,liftHard:3e3,liftHop:1250,liftTurn:1.05,liftHold:1.5,liftWait:.12,liftWaitMore:.3,liftLate:.4,liftWant:1.15,liftWheels:1.3,liftWheelsZ:600,liftMaxT:2.1,liftClose:1100,wallPopHop:800,wallRun:1.4,wallRunNear:2900,wallRunBack:4e3,wallRunFar:3600,wallRunBoost:20,wallRunYaw:.7,wallRunTurn:.9,wallRunRival:.2,wallRunPace:1500,wallRunZ:250,wallPopTop:1600,wallCatch:.7,wallCatchZ:1300,wallLeave:.08,wallLeaveMore:.3,popFlyMin:.5,popFlyMax:1.15,wallDribbleMinZ:250,wave:.85,waveMaxSpeed:2050,wavePitch:.42,waveLead:.4,waveAt:.05,waveHop:.1,waveHopLow:.3,waveHopFrom:1100,waveBoost:45,waveHopHold:.05,waveWall:.2,waveWallMin:230,waveWallMax:380,waveWindow:1.25,waveHopRoom:1.3,squishy:.7,squishySkill:.6,squishyMinZ:330,squishyMinT:1.15,squishyMaxT:2.6,squishyMouth:620,squishyNear:520,squishyBoost:25,squishySpeed:1500,squishyOut:.34,squishyR:180,squishyAccel:1600,squishyFlip:.2,airRollPlain:.25,styleRoll:1,styleRollBurst:.5,styleRollBurstDown:.4,styleRollSpread:1,styleRollHold:.4,styleRollHoldDown:.4,styleRollRateLo:2.8,styleRollRateHi:5,styleRollSame:.95,styleRollBack:4.5,styleRollTouch:.05,styleRollShow:.8,styleRollLand:.2,styleRollRoom:.05,styleRollMin:.15,styleRollWhole:.6,airLevelZ:230,airAbort:260,airAbortLead:.25,flyPlan:1,flyPlanDue:0,flyOff:150,duelKeeps:1,duelOff:300,flyAgain:1,flyAgainDue:0,flyLevel:0,flyLevelT:.25,flyLevelDown:.09,flyLevelUnder:35,fallBurn:1,fallBurnTank:20,fallBurnFrom:500,fallBurnPitch:.12,fallBurnNose:.8,fallBurnZ:50,airDive:1,airDiveZ:1150,airDiveZOwn:421,airDiveBoost:20,airDiveSpeed:1300,airDiveLevel:.5,airBeaten:0,jumpSlack:.0796,jumpShort:150,jumpShortPerSpeed:.1,jumpLong:90,jumpAcross:100,dribbleChance:1,dribbleMinSkill:.45,catchZ:190,catchClosing:1e3,catchMinSpeed:350,catchMaxSpeed:1900,catchMargin:.3,catchWait:.4,catchPop:330,catchNose:0,settle:1,settleAny:.945,settleZ:125,settleVz:420,settleWait:0,settleAhead:-1,settleDrop:50,settleMinT:.2,settleMaxT:1.7,settleFall:1200,settleMinPace:120,settleLine:.55,settleMatch:650,settleMinSpeed:200,settleMaxSpeed:2200,settleFacing:-.2,settleAcross:260,settleAccel:1500,settleBrake:1500,catchAhead:70,catchSide:28,catchOnTop:250,catchTime:1.3,catchRoom:.75,catchBoost:14,catchCorner:55,catchNoBoostSpeed:1100,catchFacing:.25,catchRoad:1.9,carryRoad:.8,roofGrip:6,roofBounce:.1,roofBounceMin:60,carryDrop:.4,carryBounce:1.3,carryFwd:66,balanceP:60,balanceD:14,carryGain:3,carryAccel:1400,carryTurn:700,carryCutTurn:950,carrySettle:.3,flickCalm:140,flickDelay:.11,flickGainWorst:320,flickGainBest:800,flickLift:.62,flickLean:.3,carryDueTop:1500,carryDueLow:750,carrySpeed:1450,carryMax:3.4,carryPredict:.9,cutThreat:1.15,cutTurn:.75,cutTime:.5,cutEvery:1.3,cutChance:.6,flickThreat:.6,flickRange:2700,flickRangeSpread:700,flickShotFar:3600,flickDueFar:3900,flickAway:1,flickAwaySpread:.18,flickQuick:.45,flickSide:0,flickNose:1,flickRun:0,flickRunT:1.7,flickRunFar:1200,flickRunDue:.8,flickRunFwd:0,flickRunGrip:0,carryPulse:0,carryPulseT:1.3,flickPickTurn:.22,carryBand:30,roofKick:.65,roofKickMin:40,roofKickNose:.35,roofPop:110,roofGripSide:16,roofPopT:.34,carryInside:30,carrySteer:.5,carrySoft:.15,carryTap:.2,flickWorst:1500,flickBest:2350,flickAimShare:1.2,flickTurn:.85,flick45:0,flick45Speed:700,flick45Turn:.78,flick45Delay:.2,flick45Pace:1.22,flick45Aim:.55,wallPlay:1,wallMinZ:240,wallMaxZ:1650,wallOut:620,wallTouch:150,wallSlow:16e-5,wallRide:.25,wallPrefer:349,wallPick:0,wallPickZ:500,wallPickRival:.3,wallGo:1,wallGoZ:160,wallGoBoost:10,wallGoReact:.15,wallGoMin:.25,wallGoMax:1.6,wallGoGain:.1,wallGoMate:.05,wallGoRival:.15,wallGoRoom:.95,wallGoBallZ:250,wallGoBack:.5,wallLaunch:0,wallLaunchZ:300,wallLaunchBoost:20,wallLaunchRoom:.9,wallLaunchMin:.4,wallLaunchMax:1.05,wallLaunchBallZ:450,wallLaunchOut:350,wallLaunchGain:.15,wallLaunchRival:.3,wallLaunchDue:1,wallOutFar:1100,wallLaunchT:.45,wallLaunchSpeed:1500,wallLaunchRise:450,wallHop:2100,wallLand:1,wallLandLead:1,wallLandSpeed:150,wallLandAlong:.7,wallPostGap:260,wallRoad:1,wallRoadSpeed:1100,wallRoadNear:420,wallRoadTurn:1.3,wallMinSkill:.3,flightKeeps:1,saverBonus:.504,saveSwing:.25,saveEarly:0,saveAcross:2600,saveLoft:.15,loftScale:1,loftDown:0,loftDownZ:700,toSpot:.566,toSpotNear:600,toSpotFar:4e3,toSpotCarry:.8,toSpotClear:0,toSpotTime:1.36,toSpotPace:1100,pacePlay:3150,paceChallenge:2600,paceClear:3e3,passLead:0,passTime:1.1,passAhead:150,passPaceMin:1200,passPaceMax:2800,passLeadMax:1.6,readJump:0,readJumpSoon:.947,readFix:450,readTurn:.5,readLift:0,readKeep:1,readEarly:.08,airAgain:0,airChase:1,airChaseMin:.12,airChaseMax:1.2,airChaseZ:140,airChaseAccel:1e3,airChaseBoost:8,airChaseMates:1,airChaseDue:1,airAgainMin:.45,airAgainMax:1.6,airAgainZ:260,airAgainAccel:950,airAgainBoost:18,airAgainSkill:.5,fitAim:1,fitGround:.7,fitPace:2600,fitBack:-.25,fitControl:300,readAhead:.754,readSure:.331,readSpan:2.2,readPace:400,readPaceCar:1,readPacePower:400,readLastUp:1500,scuffLoft:.05,scuffLoftSpread:.12,floorBoostTop:9999,floorBoostRace:1.2,floorBoostBall:0,flyThrift:1.04,flyRunCharge:1,wallFromWall:0,wallFromSpeed:1200,wallFromTurn:.25,wallFromRide:.1,wallFromMaxT:1.6,wallFromSame:1,wallShy:0,wallShyTime:1.3,wallShyMin:1e3,wallShyClear:0,paceCar:1,paceCarBase:883,paceCarGain:1.03,second:0,secondAfter:.45,secondMax:3.2,secondRival:1,swingRound:1,jumpRunUp:1.1,lockSlack:.0849,jumpSteerBoost:20,shootRange:3550,shootRangeKeeper:4400,secondBack:1650,thirdBack:2900,thirdBackUp:1100,formationLead:.9,flow:1,flowKeep:.7,flowBoostAt:.115,flowBoostGap:120,flowThrift:.293,flowThriftGap:350,flowStretch:.682,flowDraw:1,flowNear:.316,flowBrake:320,flowSteer:1.47,flowTurnSpeed:900,flowFlipGap:100,flowFlipTank:101,flowPad:.995,flowBig:46.4,flowBigRun:2180,flowBack:1,flowSet:2,flowLine:1,flowPressFrom:.5,runup:1,lockEarly:.08,lockEarlyFrom:.5,lockEarlyBy:.0402,lockEarlyConcede:1,runupHold:.045,flowHold:.188,runupFrom:.261,lastRun:.688,lastRunSide:96.2,lastRunDue:0,runupAir:1,runupLate:1.23,runupReach:130,runupBoostAt:0,runupBoostGap:250,runupBrake:250,runupDue:1,jumpBurn:300,jumpRun:300,slotMargin:220,formationOn:800,formationFollowX:.4,formationFollowY:.7,formationPrior:500,formationDeep:2e3,formationSwing:700,swingToBall:0,coverFront:1400,coverFrontThird:1700,coverMiddle:400,coverBack:2100,flowHome:800,holdDepth:900,holdWidth:1300,holdLine:160,challengeLate:.316,backOffShare:.365,backOffNear:500,backOffFar:1500,byReflex:1,byAhead:.308,byNear:315,byZ:150,byOwn:1,byBack:-.5,byConcede:1,byDue:1,byConcedeHop:1,byHop:1,byDemo:0,byMateFirst:1,bySide:.317,bySideMin:110,bySideAlong:160,bySideT:.25,byNearGoal:2500,byBackNear:0,byWeak:1.2,space:1,spaceCarry:1,spaceClear:0,spaceT:.9,spaceFar:3e3,spaceCar:1800,spaceUp:.795,spaceOwn:.15,spaceConcede:0,byAimOff:0,byHopZ:260,byWall:0,lunge:1,saveJump:1,saveJumpAhead:.9,saveJumpPlan:0,saveJumpLate:0,saveHit:115,saveJumpConcede:0,contest:1,contestAhead:.958,contestZ:450,contestLate:.179,contestGoalSide:.1,contestFront:.75,contestGain:700,contestRoom:150,contestConcede:0,leave:1,leaveAhead:.35,leaveRival:700,leaveZ:600,leaveLine:1e3,leaveMinZ:130,leaveGoalSide:-.1,leaveFront:.6,leaveSpeed:300,leaveRoom:170,leaveLate:.3,leaveConcede:0,lungeNear:500,lungeAhead:.9,lungeZ:600,lungeLate:.15,lungePlan:.3,lungeBehind:60,lungeLine:250,lungeConcede:1,byHopNear:170,concedeBack:-.4,concedeClear:0,concedeCalls:1,concedeFifty:1,concedeShort:9,concedeBackShort:.5,concedeLag:0,keeperHome:1500,missRange:2300,scuffSpeed:1500,keeperCall:1,keeperCallEta:2.4,keeperCallFrom:300,keeperCallRange:4800,backCall:1,backBy:766,backTwo:.258,backSoon:.7,backSure:.784,backFrom:649,backTank:30,backPad:.4,backSureGoal:2,backGoal:1,backGoalFrom:2300,backGoalX:450,backGoalY:110,backRoll:450,pushFree:2,goalSide:1,goalSideFrom:1e3,goalSideBy:300,goalSideDepth:1600,goalSideX:.35,goalSideFar:500,coverTwo:1,supportDeep:0,facingFirst:0,facingFrom:1e3,facingBy:200,supportDeepMid:.6,coverTwoFrom:1e3,shotLowZ:110,shotHighZ:430,shotPace:2300,freeShotPace:0,freeShotSpread:1100,openNetShot:1,openNetSlack:.15,atKeeperIn:430,atKeeperSpread:180,atKeeperLine:1,missMore:1.6,blockAngle:.5,blockTime:.4,blockFirst:.7,blockWide:.9,blockWideNear:1300,saveSpare:.3,saveMargin:.12,saveAt:.35,saveAtSteps:4,saveAtDrop:300,saveAtSlow:1,saveAtPace:1400,saveAtRewind:1,pivot:1,pivotNear:900,pivotBall:900,pivotFrom:1,pivotSpeed:700,pivotSlideAbove:250,pivotFacing:.4,easyBall:1,easyZ:200,easySpeed:700,easyReach:.9,easyBack:-.5,easySwing:0,easyPace:1200,easyRotate:1,carryRun:1920,looseSlide:2.2,round:1,roundAhead:.9,roundRoom:230,roundSteer:1,roundBall:.4,demoMinBoost:28,spawnDemo:.8,spawnFrom:1e3,spawnLate:.4,spawnRun:700,spawnSlow:1450,spawnOff:.35,spawnBoost:30,spawnReach:3200,spawnBall:-1500,demoMinSpeed:1300,demoRange:2600,demoCone:.45,demoChance:.12,demoRetry:1.5,demoCooldown:6,demoAttack:1.3,demoAttackRange:3e3,demoElsewhere:1.05,demoMarked:1.7,koRiskToo:.7,koRiskCheat:.4,koRiskBack:.9,demoDue:2,demoDueRange:3300,fwdPush:0,fwdChallenge:1,fwdShoot:.3,styleOn:1,styleLine:900,styleLineLast:.3,styleLineDeep:1700,rivalDeep:1300,rivalDeepLast:300,rivalDeepFar:.4,styleLineMan:.9,pressFrom:-500,pressGap:1e3,pressChallenge:.8,pressShoot:.9,fwdWide:600,outletX:1600,outletY:400,counterFrom:-300,counterMargin:.35,counterPass:.8,counterFree:1100,counterLead:1200,pressShot:1,pressShotRange:5600,pressShotWide:900,pressHigh:3,pressHighFrom:1700,pressSecond:1,counterAnchor:1,counterAnchorFrom:0,counterAnchorY:1400,counterFake:1,counterFakeFrom:-600,counterFakeMargin:.15,counterFakeNear:350,counterFakeBack:1900,counterFakeT:.5,counterBox:2,counterBoxFrom:1700,styleOpen:.85,invitedShot:.6,invitedRange:4800,breakRun:1,breakLead:.25,breakFrom:-600,breakX:1700,breakY:2300,breakClear:1,breakAhead:1800,styleAlone:0,coverCounter:.6,coverPress:.45,bitePress:.7,aloneLongFrom:1200,pairPressFrom:600,pairOutletTo:3600,koPairToo:.12,clearFirst:2,styleClear:2200,styleClearLong:.45,styleClearFar:5200,quickMargin:-.1,quickPass:1,quickFree:650,quickLead:1,quickMax:5200,quickPace:0,quickRelay:1,quickPaceUp:400,passLine:1,passOpen:1,centreOpen:.25,passLane:1,laneAngle:.35,laneDist:2e3,laneFree:900,quickStick:.2,passSlack:.15,passFar:.5,quickBack:1200,demoStyle:.8,demoStyleAng:.6,demoStyleTime:.6,demoLead:2100,demoBoostAng:.8,demoStraight:0,demoStraightT:1.3,demoHabitFrom:1.5,demoCommit:2600,demoHold:.3,demoWaitJump:350,demoOnBall:1,demoOnBallRange:2600,demoOnBallBoost:20,demoStyleTank:20,demoStyleSlow:500,demoStyleCool:3,placeBall:1400,placeBallUp:.6,placePace:.2,placePaceLow:.08,proLevel:.9,readLag:.6,fluff:.7,fluffPace:1,layOffFree:0,layOffRange:5200,laneRun:0,laneFrom:1500,laneSure:.2,laneBack:900,laneIn:1100,zeroLoft:.45,zeroDown:.25,hotGames:6,hotHeat:1.45,fwdFirst:.12,fwdSlot:450,scorerFirst:.8,scorerLane:700,supportGap:1700,dueWalk:0,duePass:.35,duePassFree:900,duePassMin:1100,duePassMax:3600,duePassUp:1500,duePassPace:1.1,dueCut:900,dueCutUp:1600,dueCutPace:450,dueRange:5200,setUp:1,setUpWide:1100,setUpFar:3600,setUpRange:4200,layOff:1,layOffAhead:700,layOffSpeed:1.2,landRead:1,flyTouch:105,flyLow:110,flyTake:1,ownFirst:.534,flowApart:1.33,flowApartIn:2630,padApart:1210,rotateFree:.425,lineFirst:0,meetWait:.42,meetFrom:-6e3,meetRoom:.277,meetTurn:.389,meetFree:.35,meetGain:.1,meetZ:1600,fallTo:1,fallToTank:12.1,fallToLand:.161,fallToLack:98.6,fallToPitch:.323,hungryFree:.4,keep:1,keepNear:708,keepFar:1520,keepLook:.5,keepMargin:.25,keepSome:.684,keepTime:.848,keepDribble:1,keepPass:.4,keepHabitMin:.4,keepHabitMax:2.2,keepTurn:.483,keepAhead:279,keepPaceMin:900,keepPaceMax:2220,keepAirBoost:19.9,keepAirAhead:-200,keepAirMax:2300,keepAirLift:.05,keepFirst:.719,keepSpace:1,keepSpotT:1.06,keepUp:.788,keepGoal:.186,keepChase:1,keepBack:-.2,carryHabit:.7,soloMargin:.25,soloRoom:.5,soloFirst:.35,soloRoof:.5,solo:1,soloAhead:350,keepLift:0,keepDue:0,alone:0,aloneClear:.35,aloneFight:.12,aloneFront:2200,aloneSide:900,aloneAhead:350,shadow:0,shadowNear:900,shade:0,shadeHeld:1800,shadeHas:0,shadeLeap:0,shadeLeapT:.8,shadeHasT:.3,shadeHasGo:450,shadeGap:1450,shadeShare:.4,shadeNear:700,shadeCounter:.25,shadePress:.35,shadeMan:.85,shadeClose:1,shadeFrom:250,shadeStart:-400,shadeStay:-600,shadeUpFrom:700,shadeUpFast:1e3,shadeUpTank:35,shadeUpTo:150,shadeComing:600,shadeTank:20,shadeHome:900,shadeSlow:800,shadeWide:5e3,shadePad:400,shadeDry:10,shadeLook:1300,shadeBurn:250,shadeIn:.5,shadeInNear:1.1,shadeInPress:.9,shadeInFar:.7,shadeInWait:.8,shadeFake:.25,shadeFakeCounter:3,shadeFakeNear:500,shadeFakeFar:2600,shadeFakeT:.45,shadeFakeRest:1.2,shadeFakeMost:1.5,shadeFakeTurn:1500,shadeFakeField:2200,shadowHeld:0,shadowMargin:.35,shadowGoal:2200,backPads:0,homeFirst:0,coverShot:0,coverPace:2300,coverGap:.36,coverNear:700,coverDeep:1600,coverSecond:1.45,coverEase:.15,strict:0,airHome:0,airHomeFlip:1,airHomePitch:.5,homeRound:0,homeRoundT:.9,strictFrom:-1e3,strictSoon:.6,strictBehind:0,strictFirst:.1,strictLate:0,strictLateBy:100,bite:0,biteNear:.9,coverFight:.3,coverCaught:.2,coverMate:.35,fuelCover:0,fuelBall:0,shotMade:0,openLook:.85,openLookFar:4310,openLookNear:700,openLookTurn:.1,openLookPace:2500,openLookLift:.5,shotMadeFar:5500,shotMadeFrom:-500,shotMadePace:2700,shotMadeEase:.1,shotMadeSlack:0,shotMadeIn:0,shotEarly:0,onFrame:1.18,onFrameFrom:-2500,onFrameTurn:.4,onFramePace:800,onFrameEase:.2,lineUp:1.03,lineFrom:0,lineOff:.699,lineRoom:.149,lineZ:314,lineBack:500,lineTurn:.3,lineOwn:0,lineAtt:0,arcMeet:0,mineBy:0,mineOff:1.75,mineOffTo:1e3,fuelNear:0,arcRoom:.25,arcZ:180,arcTurn:.7,arcAgain:1,arcUp:9,arcFree:.2,arcGain:.12,arcEase:.05,arcFrom:-6e3,lineLate:1.16,wayFirst:.6,wayRoom:.706,wayFrom:200,wayLook:1.2,wayFlow:1,wayBehind:700,byHome:.6,lineHome:1.6,shotEarlyLead:4,flickEarly:0,wallBrake:0,pairDeep:0,pairShare:.4,pairStart:.5,pairLast:0,pairUp:300,fuelEase:0,padGuard:0,padGuardFrom:0,padGuardRoom:1200,fuelAhead:.35,homeRun:0,homeDeep:1300,homeLook:1.2,homePads:.35,homeSecond:0,homeAhead:250,keepHold:2.12,keepOwn:1,keepWide:1,clearLong:4800,clearLongWide:1200,clearLongLoft:.55,ownPass:.277,ownPassMin:1400,ownPassMax:4800,ownPassUp:600,ownPassFree:1200,shotFree:4610,shotAtMan:.748,shotAtManFwd:.5,shotBlockWide:450,shotBlockFar:1800,shotBlockMouth:1800,shotFreeOff:500,boostLow:28,boostFree:22.3,boostFreeDist:800,bigRunEmpty:6e3,flipFrom:1200,flipRoom:1.35,flipBall:1440,flipRoomFlat:250,wallFlip:1,wallFlipHit:.35,backOut:1,backOutSpeed:350,backOutNear:110,backOutRoom:380,netMouth:620,flipShort:0,flipAim:.25,flipDiag:.93,dodgeIn:1,aerialFastFrom:0,dodgeLead:.1,pushTurn:.75,place:1,placeSlack:.3,shotOn:0,shotOnSlack:.12,shotOnSpare:.12,shotOnAny:0,shotOnFrom:-1500,shotOnPush:0,placeAway:.08,placeDue:.12,placeDueLate:.45,placeLow:.05,pushTurnDue:.9,pushLeast:.65,pushMost:1.4,awayTurn:.9,awayLift:700,awayPush:.95,solid:1,tameLeast:.55,reachDodge:1,reachDodgeMiss:135,reachHop:125,hopTank:12,reachDodgeOff:45,reachDodgeAt:90,reachDodgeZ:100,reachDodgeBack:-.2,reachDodgeHome:2600,dodgeReach:420,dodgeFront:.3,dodgeGround:1,dodgeDue:0,dodgeAny:.7,dodgeSoft:1,dodgeSave:1,aerialOne:1,aerialOneZ:1100,aerialOneFrom:330,doubleOne:.6,doubleOneBoost:22,doubleOneShare:.8,doubleOneDue:0,flyLengthOne:.918,flyFlat:600,flyFlatRoom:.78,flyFlatTank:30,flyFlatFull:30,flyFlatLate:.05,flyFlatDue:0,dodgeWindow:1.5,flipDiagAngle:.7,flipSwingMin:.26,flipSwingMax:.66,flipKeep:1,landOff:.24,hitFlipAt:.2,hitFlipFlat:150,smallDetour:733,bigDetour:2200,smallFull:500,padSpare:60,padSpareDetour:2500,padFull:95,padSafe:1,padSafeFrom:-1500,padSafeWho:0,padArc:1,padEdge:.7,padLean:.45,padFlip:.65,padFlipFar:0,padBurn:0,padSlow:1150,padSlowRun:800,padSlowCost:.5,padKeep:350,hungry:0,koRush:0,koRushEase:.2,koRushLoose:3,hungryT:1.6,hungryEase:.1,hungryPace:2300,hungryBall:.6,hungryDue:5,hungryKeep:.3,hungrySlow:500,padKeepBig:900,padCommit:.6,padCommitTank:72,padCommitBig:420,padCommitSmall:110,padCommitBall:.75,padCommitDue:1.3,ballPadLead:1.1,ballPadTank:35.3,ballPadTankDue:70,ballPadScale:.5,koLeftDiag:.71,koLeftSide:.74,koDiagToo:.13,koDiagCheat:.12,slideMore:0,koPairPad:.35,koSquare:0,koGlance:1,koGlanceFor:.45,koGlanceUp:.65,koRest:.65,koCentreCheat:.14,koCentreBack:.06,koSideCheatNear:.48,koSideCheatFar:.6,koSideTooNear:.04,koSideTooFar:.1,koSideBack:.04,koSideCheatSide:.02,koFlipAt:1050,koFlipAgain:1.23,koFlipIn:.18,koFlipInFlat:165,koCurve:.1,koCheatY:1400,koCheatYCentre:1800,koCheatSpeed:1900,koCheatKeep:22,koSmallOff:300,koBackY:3400,koBackX:600,koAimMin:.3,koAimMax:1.1,koSpread:.8,koOutMin:1e3,koOutMax:3400,koLiftShare:.42,koLiftMax:1400,koReply:.25,koWinFwd:.7,koNoDemo:.5,koDueWithin:9.5,koDueWide:650,koDueSpeed:3e3,koDueLift:340,koPadKeep:1.2,koStyle:1,koStyleRoom:10,koFake:1,koFakeBack:900,koBump:1,koBumpX:900,koBumpY:700,koBumpRange:3e3,koBumpCone:1.5,koBumpFor:3,koPadSlideTo:.9,koPadBoostAt:1.1,koPadOut:1.2,koPadOutDone:.5,koPadOutSlide:.7},vm=600;function nM(r){let e=Object.prototype,t=Object.keys(r);for(let n=0;n<t.length;n+=vm){let i=Object.create(e);for(let s of t.slice(n,n+vm))i[s]=r[s];e=i}return Object.create(e)}var xm=nM(tM);function wm(r,e,t,n,i,s,o,a,l,c){let h=Math.cos(i),u=Math.sin(i),f=Math.cos(s),d=Math.sin(s),p=Math.cos(o),y=Math.sin(o),g=h*f,m=-u*p-h*d*y,w=u*y-h*d*p,b=u*f,v=h*p-u*d*y,M=-h*y-u*d*p,x=d,_=f*y,T=f*p;r.set(-m*a,w*l,g*c,e,-_*a,T*l,x*c,n,-v*a,M*l,b*c,t,0,0,0,1)}function Mm(r,e,t,n,i,s,o){let a=Math.cos(i),l=Math.sin(i);r.set(l*s,0,a*o,e,0,1,0,n,-a*s,0,l*o,t,0,0,0,1)}var Kf=225,Jf=17.5,sc=["fennec","octane","dominus"],iM={fennec:1,octane:1,dominus:127.93/118.01},Pr=new ge().makeScale(0,0,0),rM=Ia,sM={gloss:[.46,.25,.9],matte:[.8,.05,.001],metallic:[.32,.62,.9]},oc=class{constructor(e,t,n){A(this,"light",t);A(this,"surfaces",n);A(this,"group",new Dt);A(this,"ready",!1);A(this,"triangles",0);A(this,"model");A(this,"version",0);A(this,"bodies",sc.map(()=>null));A(this,"bodyOf",new Uint8Array(6));A(this,"paintMats",[]);A(this,"skins",Array.from({length:6},()=>null));A(this,"teams",null);A(this,"trimMat");A(this,"glowMat",bm());A(this,"flameOuter");A(this,"flameCore");A(this,"halos",new xn(6,{billboard:!0,shape:0,floorFade:30,order:9}));A(this,"tip",new F);A(this,"m",new ge);A(this,"local",new ge);A(this,"w",new ge);A(this,"loaded");this.model=e,this.trimMat=ic(t);let i=new Jr(1,1,12,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),s=()=>new Pt({color:16777215,transparent:!0,opacity:.9,blending:rn,depthWrite:!1,toneMapped:!1});this.flameOuter=new fn(i,s(),6),this.flameCore=new fn(i,s(),6);let o=new ae("#ffa51f").multiplyScalar(2.2),a=new ae("#fff1c2").multiplyScalar(4);for(let h=0;h<6;h++)this.flameOuter.setColorAt(h,o),this.flameCore.setColorAt(h,a),this.flameOuter.setMatrixAt(h,Pr),this.flameCore.setMatrixAt(h,Pr);for(let h of[this.flameOuter,this.flameCore])h.frustumCulled=!1,h.renderOrder=8,h.instanceMatrix.setUsage(xt),this.group.add(h);this.group.add(this.halos.mesh);for(let h=0;h<2;h++){let u=nc({primaryColor:ot[h],secondaryColor:rM[h],decal:"rocketdraft",textureSize:512},()=>this.version++);this.paintMats.push(ea(u,n.paint,t,.25))}let l={fennec:e==="full"?em:Jp,octane:tm,dominus:Kp},c=sc.length;this.loaded=Promise.allSettled(sc.map((h,u)=>this.load(h,l[h]).then(f=>{this.bodies[u]=f,this.applyBodies(),h==="fennec"&&(this.triangles=f.triangles),--c===0&&(this.ready=!0),this.version++}))).then(()=>{})}showAll(e){if(!e){this.applyBodies();return}for(let t of this.bodies)t&&(t.group.visible=!0)}setTeams(e){this.teams=e,this.applyBodies(),this.version++}setSkins(e){for(let t of this.skins)t?.mesh?.removeFromParent(),t?.mesh?.dispose(),t?.mat.dispose(),t?.tex.dispose();this.skins.fill(null);for(let{car:t,body:n,livery:i,finish:s="gloss"}of e){if(!(t>=0&&t<6))continue;let[o,a,l]=sM[s],c=ym(i,()=>this.version++),h=ea(c,this.surfaces.paint,this.light,a);h.roughness=o,h.clearcoat=l,this.skins[t]={body:n,mat:h,tex:c,mesh:null}}this.applyBodies(),this.version++}applyBodies(){for(let e=0;e<6;e++){let t=this.skins[e]?.body??this.teams?.[e<3?0:1].players[e%3]?.car??"fennec";this.bodyOf[e]=Math.max(0,sc.indexOf(t))}this.bodies.forEach((e,t)=>{e&&(e.group.visible=this.bodyOf.includes(t))}),this.skins.forEach((e,t)=>{let n=this.bodies[this.bodyOf[t]];!e||e.mesh?.parent===n?.group||(e.mesh?.removeFromParent(),e.mesh?.dispose(),e.mesh=n?this.placed(n.paint[0].geometry,e.mat,1):null,e.mesh&&n.group.add(e.mesh))})}placed(e,t,n){let i=new fn(e,t,n);i.frustumCulled=!1,i.instanceMatrix.setUsage(xt);for(let s=0;s<n;s++)i.setMatrixAt(s,Pr);return i.renderOrder=-6,t!==this.glowMat&&i.layers.enable(Lr),i}async load(e,t){let n=await ec(t),i=n.box.clone(),s=Kf*iM[e]/(i.max.z-i.min.z);tc(n,new ge().makeTranslation(0,-Jf,0).multiply(new ge().makeScale(s,s,s)).multiply(new ge().makeTranslation(0,-i.min.y,-(i.min.z+i.max.z)/2)));let o=new F(0,30,n.box.min.z+8);n.vents&&(n.vents.getCenter(o),o.z=n.vents.min.z);let a=new Dt,l=this.paintMats.map(f=>this.placed(n.paint,f,3)),c=this.placed(n.lit,this.trimMat,6),h=this.placed(n.glow,this.glowMat,6),u=[...l,c,h];return a.add(...u),this.group.add(a),{group:a,paint:l,trim:c,glow:h,all:u,vent:o,triangles:gm(n),box:n.box.clone()}}update(e,t,n,i,s,o){let a=this.m;this.halos.begin();for(let l=0;l<6;l++){let c=3+l*8,h=e[c+7]|0,u=l<3?0:1,f=l%3,d=this.bodyOf[l],p=!(h&4);if(p&&(wm(a,e[c],e[c+1],e[c+2]+(i>0?i:0),e[c+3],e[c+4],e[c+5],n,n,n),i<0)){let m=a.elements,w=i/n;m[12]+=m[4]*w,m[13]+=m[5]*w,m[14]+=m[6]*w;let b=wi.hitOffX/n;m[12]+=m[8]*b,m[13]+=m[9]*b,m[14]+=m[10]*b}o?.(l,p?a:null,this.bodies[d]?.box);let y=this.skins[l]?.mesh;y&&(y.setMatrixAt(0,p?a:Pr),y.instanceMatrix.needsUpdate=!0);for(let m=0;m<this.bodies.length;m++){let w=this.bodies[m];if(!w||!w.group.visible)continue;let b=p&&m===d?a:Pr;w.paint[u].setMatrixAt(f,y?Pr:b),w.trim.setMatrixAt(l,b),w.glow.setMatrixAt(l,b)}let g=this.bodies[d]?.vent;if(p&&g&&h&1){let m=s?1:.86+.14*Math.sin(t*53+l*1.9)*Math.sin(t*31+l);this.local.makeScale(15,15,95*m).setPosition(g.x,g.y,g.z+2),this.flameOuter.setMatrixAt(l,this.w.multiplyMatrices(a,this.local)),this.local.makeScale(8,8,58*m).setPosition(g.x,g.y,g.z+2),this.flameCore.setMatrixAt(l,this.w.multiplyMatrices(a,this.local)),this.tip.set(g.x,g.y,g.z-22).applyMatrix4(a);let w=.55*m;this.halos.add(this.tip.x,this.tip.y,this.tip.z,95*n,1*w,.68*w,.22*w)}else this.flameOuter.setMatrixAt(l,Pr),this.flameCore.setMatrixAt(l,Pr)}for(let l of this.bodies)if(l)for(let c of l.all)c.instanceMatrix.needsUpdate=!0;this.halos.end(),this.flameOuter.instanceMatrix.needsUpdate=!0,this.flameCore.instanceMatrix.needsUpdate=!0}};var _m={trees:0,treeColors:[],lamps:0,lampColor:"#000000",towers:!1},Sm=Pa,e0=[{name:"Night Stadium",place:"night",close:{stands:{tiers:[[2300,.58],[2500,.74]],fill:.88,lit:.95,crowd:["#2c3240","#565c68","#a39c92"],hue:.25,fascia:"#2b303a",struct:"#262b34",near:{front:260,boxes:230,back:240,ends:.56}},props:{banners:900,lampColor:"#fff0d2",lit:.85}},decals:0,floor:{base:"#1b3322",mow:1,mowK:.055,check:1024,grain:.45,hex:1,hexScale:236,paint:1.35,zone:"#121a16",stone:"#59606a",accent:"#c9a25a",line:"#c6d4c6",pool:[1,1.03,1.06],ramp:"#5b6470",rampStyle:0,rampLine:.6},wall:"#9ab4e0",ground:{pattern:1,a:"#161b22",b:"#10141a",apron:"#232a34",far:"#070a11",spill:.15,ring:0},stands:{layout:"ring",tiers:[[2300,.62],[2500,.72]],seat:"#1a1f29",crowd:["#232935","#3b4352","#646d7d"],fill:.8,teamShare:.22,fascia:"#0d1117",struct:"#161b23",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.65,tifo:!1},props:_m,haze:{colors:Sm,k:.35,field:0},sky:{top:"#0b1428",horizon:"#7a3f34",glow:"#ff7a3a",glowK:.25,sun:.1,clouds:.5,stars:.7,reach:.26},light:{sky:"#c9d6ff",ground:"#0b1020",hemi:1.05,key:"#fff1e0",keyI:2,rim:"#7aa5ff",rimI:.7,env:.55},post:{lift:[.98,.99,1.02]}},{name:"Arc Dome",place:"dome",close:{stands:{hue:.8,fill:.92,struct:"#a3aab4",from:2200,near:{front:240,boxes:200,back:160,sweep:!0}},props:{trees:40,swoops:!1,banners:1100}},decals:1,floor:{base:"#1f4a33",mow:0,mowK:0,check:1024,grain:.35,hex:1.1,hexScale:236,paint:1.35,zone:"#15301f",stone:"#7d8c86",accent:"#f2e6c8",line:"#d8e8dc",pool:[1.1,1.08,1.02],ramp:"#c9d2dc",rampStyle:0,rampLine:.85},wall:"#eaf4ff",ground:{pattern:7,a:"#b9b4a6",b:"#a7a293",apron:"#cfcabd",far:"#9fb8c6",spill:0,ring:0,sun:1,day:1},stands:{layout:"ends",tiers:[[2300,.62],[2300,.72]],seat:"#aeb5bf",crowd:["#5a4a4a","#8a7a6a","#c8b8a0"],fill:.86,teamShare:.34,hue:.5,fascia:"#eef0f3",struct:"#c6ccd4",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.98,tifo:!1},props:{trees:90,treeColors:["#3f8a3a","#4c9a43","#5aa84c","#367d3a"],lamps:0,lampColor:"#000000",towers:!1,lit:1.15,swoops:!0},haze:{colors:["#fff6e0","#fff6e0"],k:.25,field:0},sky:{top:"#3f7fc4",horizon:"#b9d4e6",glow:"#fff2d8",glowK:.12,sun:2.2,clouds:.6,stars:0,reach:.4},light:{sky:"#cfe4ff",ground:"#3a4a30",hemi:1.45,key:"#fff6e6",keyI:2.8,rim:"#bfe0ff",rimI:.7,env:.75},post:{bloom:.05,lift:[1,1,1.01],gain:[1.01,1,.99],vignette:.15}},{name:"Downtown",place:"downtown",close:{stands:{layout:"ring",tiers:[[1700,.52]],fill:.88,lit:1,hue:.35,crowd:["#34363e","#6a625e","#b8a696"],near:{front:240,back:200,blocks:[{zone:"side",sign:-1,tiers:1},{zone:"side",sign:1,tiers:1,trim:1100}]}},props:{city:!1,lamps:20,lampColor:"#ffc98a",poles:"#ffe2b8",lit:.7}},decals:1,floor:{base:"#284a2c",mow:1,mowK:.07,check:1024,grain:.45,hex:.3,hexScale:236,paint:1.3,zone:"#1a2a1c",stone:"#6c6f74",accent:"#e8c49a",line:"#d6dccf",pool:[1.1,1,.94],ramp:"#5d626c",rampStyle:0,rampLine:1},wall:"#e8c2a8",ground:{pattern:8,a:"#2c2c31",b:"#232328",apron:"#4a4848",far:"#2a1c26",spill:.3,ring:0},stands:{layout:"ends",from:4e3,tiers:[[1500,.5]],seat:"#2b2e35",crowd:["#2c3038","#56545a","#9a8f86"],fill:.78,teamShare:.3,fascia:"#1c1d22",struct:"#2a2b31",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.85,tifo:!1},props:{trees:0,treeColors:[],lamps:20,lampColor:"#ffb469",towers:!1,lit:.8,city:!0},haze:{colors:["#ff9a68","#ff9a68"],k:.45,field:.2},sky:{top:"#1c3440",horizon:"#a8543f",glow:"#ff8a4a",glowK:.36,sun:.7,clouds:.7,stars:.15,reach:.3},light:{sky:"#d6b4d4",ground:"#24161c",hemi:1.2,key:"#ffc79c",keyI:2.3,rim:"#8fb0ff",rimI:.65,env:.55},post:{lift:[.99,.98,1.02],gain:[1.02,1,.97]}},{name:"Park",place:"park",close:{stands:{layout:"ring",tiers:[[1700,.52],[2300,.66]],fill:.88,lit:1,hue:.4,fascia:"#b09a7c",struct:"#8d7860",crowd:["#463a3a","#7c6a62","#c4ab92"],near:{front:260,arch:720,back:260,blocks:[{zone:"side",sign:1,tiers:2},{zone:"corner",sign:1,half:1,tiers:2},{zone:"end",tiers:0},{zone:"side",sign:-1,tiers:1},{zone:"corner",sign:-1,tiers:1}]}},props:{trees:0,lamps:0,arcades:!1,banners:1650}},decals:3,floor:{base:"#2f5328",mow:1,mowK:.075,check:820,grain:.55,hex:.25,hexScale:236,paint:1.05,zone:"#2b2f31",stone:"#857b6c",accent:"#d9b36a",line:"#e6e0cc",pool:[1.14,1.02,.86],ramp:"#8a7a68",rampStyle:1,rampLine:0},wall:"#f0d2b0",ground:{pattern:2,a:"#6b5a4a",b:"#5a4a3d",apron:"#7a6856",far:"#2a1e2c",spill:0,ring:0,sun:1},stands:{layout:"sides",tiers:[[1500,.5]],seat:"#5a3b2c",crowd:["#3a3236","#6a5a58","#b09a84"],fill:.72,teamShare:.3,fascia:"#8a7560",struct:"#6e5c4a",ledTeam:!1,led:["#ffc27a","#ffc27a"],lit:.95,tifo:!1},props:{trees:44,treeColors:["#2f4a26","#3a5a2c","#44632f","#2a4224"],lamps:18,lampColor:"#ffc27a",towers:!1,lit:.85,arcades:!0},haze:{colors:["#ffb070","#ffb070"],k:.4,field:.2},sky:{top:"#26356c",horizon:"#b98a86",glow:"#ffb070",glowK:.34,sun:.7,clouds:.5,stars:.45,reach:.27},light:{sky:"#c8b8e0",ground:"#2c2018",hemi:1.25,key:"#ffc68e",keyI:2.5,rim:"#ff9a64",rimI:.7,env:.55},post:{lift:[.99,.98,1.01],gain:[1.02,1,.97]}},{name:"Temple",place:"temple",close:{stands:{layout:"ring",hue:.2,fill:.86,lit:1,crowd:["#463349","#7a5b78","#c39bb6"],near:{front:240,back:200,blocks:[{zone:"side",sign:-1,tiers:2},{zone:"corner",sign:-1,tiers:1},{zone:"side",sign:1,tiers:1,open:1500}]}},props:{trees:0,towers:!1,lanterns:!0,banners:1500,lit:.95}},decals:4,floor:{base:"#1d372e",mow:0,mowK:0,check:1024,grain:.5,hex:.9,hexScale:560,paint:1.45,zone:"#1b1a25",stone:"#968898",accent:"#f0c48a",line:"#f0e4f0",pool:[1.12,.96,1.07],ramp:"#8a7486",rampStyle:2,rampLine:.7},wall:"#e6a6d8",ground:{pattern:6,a:"#3c2c3e",b:"#2e2232",apron:"#4c3a4c",far:"#160a16",spill:.2,ring:0},stands:{layout:"sides",tiers:[[1900,.55],[1600,.68]],seat:"#5a1e2a",crowd:["#2e2234","#55405a","#8a6f8e"],fill:.72,teamShare:.22,fascia:"#2e2230",struct:"#3a2c3c",ledTeam:!1,led:["#ffb07a","#ff8fb8"],lit:.85,tifo:!1},props:{trees:110,treeColors:["#e08fc0","#eda6cf","#d27cb2","#f5c2dc"],lamps:22,lampColor:"#ffb07a",towers:!0},haze:{colors:["#ff8fc8","#ff9ad0"],k:.55,field:.55},sky:{top:"#2c1f48",horizon:"#a05f8a",glow:"#ff9ac0",glowK:.3,sun:.5,clouds:.65,stars:.4,reach:.32},light:{sky:"#ffc4e4",ground:"#26102a",hemi:1.15,key:"#ffcadc",keyI:1.9,rim:"#e59bff",rimI:.9,env:.5},post:{lift:[1,.98,1.02],gain:[1.01,1,.99]}},{name:"Neon District",place:"neon",close:{stands:{layout:"ring",tiers:[[1700,.56],[1500,.8]],fill:.9,lit:.9,hue:.4,crowd:["#2a3044","#525b78","#949cb8"],fascia:"#1c2029",near:{front:260,back:220,blocks:[{zone:"side",sign:-1,tiers:2,trim:700},{zone:"corner",sign:-1,tiers:1},{zone:"end",tiers:1},{zone:"side",sign:1,tiers:2,trim:1500}]}},props:{lamps:0,lit:.7,cool:.7}},decals:5,floor:{base:"#25282e",mow:4,mowK:0,check:1024,grain:1,hex:.15,hexScale:236,paint:1.4,zone:"#1c1f25",stone:"#40444b",accent:"#d9782a",line:"#c9d2e0",pool:[.95,1,1.12],ramp:"#3a3f48",rampStyle:0,rampLine:1,wet:1},wall:"#a08cff",ground:{pattern:3,a:"#17191e",b:"#101216",apron:"#24272d",far:"#07080c",spill:.3,ring:0},stands:{layout:"ring",tiers:[[2e3,.78],[2200,.88]],seat:"#151922",crowd:["#1d2230","#363d52","#5d6680"],fill:.78,teamShare:.25,fascia:"#0c0e13",struct:"#12151c",ledTeam:!1,led:["#38c8ff","#e04aa0"],lit:.6,tifo:!1},props:{trees:0,treeColors:[],lamps:16,lampColor:"#7fd8ff",towers:!1},haze:{colors:["#5a6cff","#ff4fa8"],k:.45,field:.4},sky:{top:"#080a18",horizon:"#231c40",glow:"#7a3f9c",glowK:.2,sun:.08,clouds:.6,stars:.3,reach:.4},light:{sky:"#b8c4ff",ground:"#120a1e",hemi:1,key:"#e8ecff",keyI:1.7,rim:"#ff5fb0",rimI:.5,env:.55},post:{bloom:.09,lift:[.99,.98,1.02]}},{name:"Grand Stadium",place:"grand",close:{stands:{tiers:[[1700,.55],[1700,.68],[1600,.8]],lit:.95,hue:.2,near:{front:280,boxes:240,back:200,blocks:[{zone:"side",sign:1,tiers:3},{zone:"corner",sign:1,tiers:2},{zone:"end",tiers:1},{zone:"side",sign:-1,tiers:2},{zone:"corner",sign:-1,tiers:1}]}},props:{banners:1300,canopy:!1}},decals:6,floor:{base:"#33602d",mow:3,mowK:.075,check:1024,grain:.5,hex:.4,hexScale:236,paint:1.4,zone:"#1e2a1a",stone:"#6a7078",accent:"#f0cc72",line:"#eef3e8",pool:[1.08,1.08,1.08],ramp:"#7d8794",rampStyle:0,rampLine:1},wall:"#d0e0ff",ground:{pattern:1,a:"#1c2029",b:"#171a22",apron:"#2c323d",far:"#06080e",spill:.5,ring:1},stands:{layout:"ring",tiers:[[2100,.52],[2200,.64]],seat:"#161a22",crowd:["#1e2330","#3a4050","#6e6c68"],fill:.92,teamShare:.4,fascia:"#0b0d12",struct:"#151920",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.78,tifo:!0,show:1},props:{..._m,lampColor:"#eef4ff",lit:.9,pillars:!0,arms:!0,canopy:!0},haze:{colors:Sm,k:1.1,field:1},sky:{top:"#0a0f24",horizon:"#33305c",glow:"#7a6ad0",glowK:.2,sun:.1,clouds:.6,stars:.9,reach:.35},light:{sky:"#e8f0ff",ground:"#232a1c",hemi:1.35,key:"#fff8ec",keyI:2.5,rim:"#a8c8ff",rimI:.85,env:.7},post:{bloom:.085,lift:[.98,.99,1.02]}}],Tm=e0.map(r=>r.name);function ac(r){let e=e0.length;return e0[(Math.floor(r)%e+e)%e]}function Em(r){let e=r.close;return e?{...r,stands:{...r.stands,...e.stands},props:{...r.props,...e.props},ground:{...r.ground,...e.ground}}:r}var ra=se.sideX,at=se.backY,lc=se.cornerSum-se.backY,cc=se.cornerSum-se.sideX,ki=se.ceiling,On=se.goalHalfW,sa=se.goalH,oo=se.goalDepth,rs=256,kr=640,tr=80,hc=560,Im=268,t0=5,na=300,uc=48,Am=On+tr-uc,oM=40,Rm=sa+uc*.5,n0=8,kn=rs,ia=8,Cm=ki-kn+kn*Math.PI/2;function aM(){let r=(e,t,n)=>({x:e,y:t,r:n});return[r(-lc,-at,kr),r(-On,-at,tr),r(-On,-at-oo,hc),r(On,-at-oo,hc),r(On,-at,tr),r(lc,-at,kr),r(ra,-cc,kr),r(ra,cc,kr),r(lc,at,kr),r(On,at,tr),r(On,at+oo,hc),r(-On,at+oo,hc),r(-On,at,tr),r(-lc,at,kr),r(-ra,cc,kr),r(-ra,-cc,kr)]}function lM(){let r=aM(),e=r.length,t=[],n=(i,s,o,a)=>{let l=t[t.length-1],c=l?l.u+Math.hypot(i-l.x,s-l.y):0;t.push({x:i,y:s,nx:o,ny:a,u:c,goal:Math.abs(s)>at+1})};for(let i=0;i<e;i++){let s=r[(i+e-1)%e],o=r[i],a=r[(i+1)%e],l=o.x-s.x,c=o.y-s.y,h=Math.hypot(l,c);l/=h,c/=h;let u=a.x-o.x,f=a.y-o.y,d=Math.hypot(u,f);u/=d,f/=d;let p=Math.atan2(l*f-c*u,l*u+c*f),y=Math.sign(p),g=o.r*Math.tan(Math.abs(p)/2),m=-c,w=l,b=o.x-l*g,v=o.y-c*g,M=b+y*m*o.r,x=v+y*w*o.r,_=Math.max(2,Math.round(Math.abs(p)/(Math.PI/2)*10));for(let T=0;T<=_;T++){let S=T/_*p,E=Math.cos(S)*m-Math.sin(S)*w,R=Math.sin(S)*m+Math.cos(S)*w;n(M-y*E*o.r,x-y*R*o.r,E,R)}}return t}var fc=class{constructor(){A(this,"pos",[]);A(this,"nor",[]);A(this,"extra",[]);A(this,"idx",[])}v(e,t,n,i,s,o,a=0){return this.pos.push(e,n,t),this.nor.push(i,o,s),this.extra.push(a),this.pos.length/3-1}tri(e,t,n){let i=this.pos,s=i[t*3]-i[e*3],o=i[t*3+1]-i[e*3+1],a=i[t*3+2]-i[e*3+2],l=i[n*3]-i[e*3],c=i[n*3+1]-i[e*3+1],h=i[n*3+2]-i[e*3+2],u=o*h-a*c,f=a*l-s*h,d=s*c-o*l,p=this.nor;(p[e*3]+p[t*3]+p[n*3])*u+(p[e*3+1]+p[t*3+1]+p[n*3+1])*f+(p[e*3+2]+p[t*3+2]+p[n*3+2])*d>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}quad(e,t,n,i){this.tri(e,t,n),this.tri(e,n,i)}geometry(e){let t=new dt;return t.setAttribute("position",new Ne(this.pos,3)),t.setAttribute("normal",new Ne(this.nor,3)),e&&t.setAttribute(e,new Ne(this.extra,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},ut=r=>r.toFixed(1),ss=`
// No sin: on a GPU, sin of a large argument loses its digits and the noise turns to blocks.
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float hexDist(vec2 p) { p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
// Hex tiling: x = distance to the cell edge (0 at the edge, 0.5 at the centre), yz = cell id.
vec3 hexCell(vec2 uv) {
  const vec2 r = vec2(1.0, 1.7320508);
  vec2 h = r * 0.5;
  vec2 a = mod(uv, r) - h;
  vec2 b = mod(uv - h, r) - h;
  vec2 g = dot(a, a) < dot(b, b) ? a : b;
  return vec3(0.5 - hexDist(g), uv - g);
}
// An anti-aliased band of half-width hw (world units) around d = 0; never thinner than ~1 px.
float band(float d, float hw) {
  float fw = max(fwidth(d), 1e-4);
  float w = max(hw, fw * 0.6);
  return (1.0 - smoothstep(w - fw * 0.5, w + fw * 0.5, abs(d))) * min(1.0, hw / (fw * 0.6));
}
// Value noise, 0..1, smooth.
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash12(i);
  float b = hash12(i + vec2(1.0, 0.0));
  float c = hash12(i + vec2(0.0, 1.0));
  float d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float sdBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdSegment(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
// The inside of a signed distance, anti-aliased.
float fill(float d) { float e = max(fwidth(d) * 0.7, 9.0); return 1.0 - smoothstep(-e, e, d); }
// Stripes on t (one per unit, 'duty' of each lit), anti-aliased with the given
// derivative, settling to their average where they get too fine to draw.
float stripesF(float t, float fw, float duty) {
  float f = abs(fract(t) - 0.5);
  float e = max(fw, 0.035);
  float s = 1.0 - smoothstep(duty * 0.5 - e, duty * 0.5 + e, f);
  return mix(s, duty, smoothstep(0.12, 0.3, fw));
}
float stripes(float v, float period, float duty) { float t = v / period; return stripesF(t, max(fwidth(t), 1e-4), duty); }
float sdRoundBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
// A grid of lines every 'cell' units in uv: 1 on a line, fading out where the grid gets too fine to read.
float grid(vec2 uv, float cell) {
  vec2 g = uv / cell;
  vec2 fw = max(fwidth(g), vec2(1e-4));
  vec2 d = abs(fract(g - 0.5) - 0.5) / fw;
  float line = 1.0 - min(min(d.x, d.y), 1.0);
  return line * (1.0 - smoothstep(0.08, 0.2, max(fw.x, fw.y)));
}
// The field's octagon (P = |x|, |y|), inset by i: negative inside.
float sdOct(vec2 P, float i) {
  return max(max(P.x - (${ut(ra)} - i), P.y - (${ut(at)} - i)), (P.x + P.y - (${ut(se.cornerSum)} - i * 1.41421)) * 0.70711);
}
// A row of lines one per unit of t, each w wide (in units of t), box-filtered over a pixel
// footprint fw: exact coverage, settling to w where the lines get finer than a pixel.
float lineF(float t, float w, float fw) {
  float a = t + w * 0.5 - fw * 0.5;
  float b = a + fw;
  float ia = floor(a) * w + min(fract(a), w);
  float ib = floor(b) * w + min(fract(b), w);
  return (ib - ia) / fw;
}
float brickTone(vec2 q) {
  q.x += 0.5 * step(1.0, mod(floor(q.y), 2.0));
  return hash12(floor(q));
}
// Running-bond paving of bricks s: x = how much of the pixel is seam, y = the bricks' tone
// (0..1). Filtered rather than point-sampled: the seams (a fixed width in the world) by their
// exact coverage of the pixel, the tone as the mean of four samples across it, so far off
// the bricks blur into their average instead of shimmering as the camera moves.
vec2 paving(vec2 p, vec2 s) {
  vec2 q = p / s;
  vec2 dx = dFdx(q);
  vec2 dy = dFdy(q);
  vec2 fw = max(abs(dx) + abs(dy), vec2(1e-4));
  vec2 sw = max(vec2(9.0), s * 0.025) / s;
  float row = 0.5 * step(1.0, mod(floor(q.y), 2.0));
  float sy = lineF(q.y, sw.y, fw.y);
  // The joints across a row: offset each row; once rows are thinner than a pixel, their mean.
  float sx = mix(lineF(q.x + row, sw.x, fw.x), sw.x, smoothstep(0.35, 0.7, fw.y));
  float seam = 1.0 - (1.0 - sx) * (1.0 - sy);
  float t = 0.25 * (brickTone(q + 0.25 * (dx + dy)) + brickTone(q + 0.25 * (dx - dy))
                  + brickTone(q - 0.25 * (dx + dy)) + brickTone(q - 0.25 * (dx - dy)));
  float soft = 0.5 + 0.6 * (vnoise(p / (s * 2.5)) - 0.5);
  // The tone of bricks under about two pixels is noise whatever the filter: a calm one then.
  t = mix(t, mix(0.5, soft, 0.8), smoothstep(0.35, 0.8, max(fw.x, fw.y)));
  return vec2(seam, mix(t, soft, 0.3));
}
`,cM=`
varying vec3 vP;
varying vec3 vN;
void main() {
  vP = position;
  vN = normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,hM=`
uniform vec3 uBase;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
uniform vec3 uLine;
uniform vec3 uZone;
uniform vec3 uStone;
uniform vec3 uAccent;
uniform vec3 uRamp;
uniform vec3 uPool;
uniform float uMowK;
uniform float uCheck;
uniform float uGrain;
uniform float uHex;
uniform float uHexScale;
uniform float uPaint;
uniform float uRampLine;
uniform vec3 uSheen;
uniform float uWet;
uniform sampler2D tGround;
uniform sampler2D tRamp;
varying vec3 vP;
varying vec3 vN;
${ss}
${ns}
void main() {
  vec2 w = vP.xz; // world x (across), y (along)
  float up = clamp(vN.y, 0.0, 1.0);
  float isFlat = step(0.999, up);
  float ax = abs(w.x);
  float ay = abs(w.y);
  float inField = step(ay, ${ut(at)});
  // Each half is its team's, split clean at the halfway line.
  float sfw = max(fwidth(w.y), 1.0);
  float side = smoothstep(-sfw, sfw, w.y);
  vec3 team = mix(uTeam0, uTeam1, side);
  const float asphalt = MOW == 4 ? 1.0 : 0.0;
  float r = length(w);

  // The turf (or asphalt): its patches, its mowing. Paint goes on top.
  vec3 col = uBase;
  float n1 = vnoise(w / 1500.0);
  float n2 = vnoise(w / 420.0 + 17.0);
  col *= 1.0 + uGrain * ((n1 - 0.5) * 0.16 + (n2 - 0.5) * 0.08);
  float mowC = 0.5;
#if MOW == 1
  {
    float ma = stripes(w.x + uCheck, 2.0 * uCheck, 0.5);
    float mb = stripes(w.y, 2.0 * uCheck, 0.5);
    mowC = ma + mb - 2.0 * ma * mb;
  }
#elif MOW == 2
  {
    mowC = stripes(w.y + 512.0, 1024.0, 0.5);
  }
#elif MOW == 3
  {
    mowC = stripes(r + 350.0, 1400.0, 0.5);
  }
#endif
  col *= 1.0 + uMowK * (mowC - 0.5) * 2.0;
  if (asphalt > 0.5) {
    // Polished concrete, a car park's: soft clouds in the grey and the seams between slabs, no grit.
    col *= 0.95 + 0.1 * vnoise(w / 800.0 + 9.0);
    col *= 1.0 - 0.25 * grid(w + 683.0, 1365.0) * isFlat;
  }
  // Each half faintly in its defending team's colour, a touch stronger toward the goal.
  col = mix(col, team, 0.03 + 0.03 * smoothstep(1200.0, 5000.0, ay));

  // Decals: one of the layouts (THEME). Each adds to fills (team colour), team
  // lines, grey lines, zones (their own hex material), paving (bricks, team-tinted
  // or grey), plates (smooth stone or metal, team-tinted or grey), a darker verge
  // or lawn, neutral accent paint, white paint, hazard stripes and lit edges.
  float fillA = 0.0;
  float lineT = 0.0;
  float lineG = 0.0;
  float dark = 0.0;
  float paveT = 0.0;
  float paveG = 0.0;
  float plateT = 0.0;
  float plateG = 0.0;
  float verge = 0.0;
  float shade = 0.0;
  float acc = 0.0;
  float wht = 0.0;
  float hazard = 0.0;
  float glowA = 0.0;
  vec2 P = vec2(ax, ay);
  vec2 g = vec2(w.x, ay - ${ut(at)}); // from the goal's centre
  float rg = length(g);
#if THEME == 0
  {
    // Night stadium: a striped team zone in front of each goal, a solid goal box
    // with chevrons, a split centre disc with spokes, long team lines, dashed lanes.
    float zone = sdRoundBox(vec2(w.x, ay - ${ut(at-1050)}), vec2(3000.0, 900.0), 120.0);
    float box = sdRoundBox(vec2(w.x, ay - ${ut(at-560)}), vec2(1150.0, 560.0), 60.0);
    fillA += fill(zone) * (1.0 - fill(box - 70.0)) * stripes(ay - ax, 430.0, 0.5);
    lineG += band(zone, 10.0);
    float bin = fill(box);
    fillA += bin * (1.0 - 0.75 * (1.0 - stripes(ay - ax, 400.0, 0.8)));
    fillA += fill(r - 560.0);
    float ring = fill(r - 1060.0) * (1.0 - fill(r - 720.0));
    float N = 22.0;
    float t = atan(w.y, w.x) / 6.2832 * N;
    float afw = N / 6.2832 * length(fwidth(w)) / max(r, 1.0);
    fillA += ring * stripesF(t + 0.25, afw, 0.35) * 0.9;
    lineG += band(r - 1160.0, 10.0);
    float lanes = step(800.0, ay) * step(ay, ${ut(at-2050)});
    lineT += 0.8 * lanes * (band(ax - 1250.0, 7.0) + band(ax - 2350.0, 7.0) + band(ax - 3350.0, 7.0));
    lineG += lanes * band(ax - 1800.0, 8.0) * stripes(ay, 260.0, 0.55);
    lineG += band(rg - 3350.0, 8.0) * step(ax, 2900.0) * step(ay, ${ut(at-1950)});
  }
#elif THEME == 1
  {
    // Arc dome: a striped half-circle round each goal, chevron lanes pointing into
    // the centre, a split centre disc, a dashed oval, dashed corner lines,
    // team curves along the sides.
    float semi = fill(rg - 1900.0);
    fillA += semi * (1.0 - fill(rg - 1150.0)) * stripes(ay - 0.9 * ax, 300.0, 0.5);
    lineT += band(rg - 1960.0, 12.0) * (1.0 - step(ax, 430.0));
    lineG += band(rg - 1150.0, 10.0);
    float lane = step(1000.0, ay) * step(ay, ${ut(at-1960)});
    lineT += lane * band(ax - 430.0, 10.0);
    float cor = fill(sdBox(vec2(w.x, ay - 2085.0), vec2(300.0, 1000.0)));
    fillA += cor * stripes(ay - 1.1 * ax, 520.0, 0.3) * 0.85;
    fillA += fill(r - 870.0) * 0.8;
    lineG += band(r - 990.0, 10.0);
    lineT += band(r - 1060.0, 10.0) * (1.0 - step(ax, 430.0) * step(900.0, ay));
    vec2 ab = vec2(2750.0, 4350.0);
    float k0 = length(w / ab);
    float de = (k0 - 1.0) * k0 / max(length(w / (ab * ab)), 1e-6);
    float N = 64.0;
    float et = atan(w.y / ab.y, w.x / ab.x) / 6.2832 * N;
    float efw = N / 6.2832 * length(fwidth(w)) / 3200.0;
    lineG += band(de, 11.0) * stripesF(et, efw, 0.55) * (1.0 - fill(rg - 1990.0));
    float diag = sdSegment(P, vec2(3072.0, 4096.0), vec2(1900.0, 3080.0));
    lineG += band(diag, 9.0) * stripes(ay, 200.0, 0.55) * (1.0 - fill(rg - 1990.0));
    float sideX = 3072.0 + 512.0 * (1.0 - (ay / 4096.0) * (ay / 4096.0));
    lineT += band(ax - sideX, 10.0) * step(ay, 4096.0);
  }
#elif THEME == 2
  {
    // Coliseum: grey hex plates with a wide team rim: an end zone at each goal (a shield
    // stepping down from the corners to a flat front, a rounded notch for the goal), a bay
    // along each side wall per half, a four-lobed hub; a thin light team spine with diamonds
    // under its two pads, a grey halfway band; translucent team bars framed by a thin line.
    float e1 = dot(P - vec2(380.0, 3560.0), vec2(120.0, -680.0)) / 690.5;
    float e2 = dot(P - vec2(1060.0, 3680.0), vec2(930.0, -970.0)) / 1343.8;
    float endD = max(max(ax - 2030.0, 3560.0 - ay), max(e1, e2));
    endD = max(endD, -sdRoundBox(vec2(w.x, ay - ${ut(at)}), vec2(930.0, 590.0), 220.0));
    float bay = sdRoundBox(vec2(ax - 4050.0, ay - 1800.0), vec2(500.0, 1400.0), 260.0);
    float hub = r - (600.0 + 90.0 * cos(4.0 * atan(w.y, w.x)));
    float zd = min(min(endD, bay), hub);
    dark += fill(zd);
    lineT += 0.75 * band(zd + 34.0, 34.0) + 0.5 * band(zd, 5.0);
    float off = 1.0 - fill(zd);
    float spine = sdBox(vec2(w.x, ay - 2120.0), vec2(55.0, 1440.0));
    float node = min(ax + abs(ay - 1024.0), ax + abs(ay - 2816.0)) * 0.70711 - 125.0;
    float sp = min(spine, node);
    plateT += 0.6 * fill(sp) * off;
    lineT += 0.35 * band(sp, 4.0) * off;
    plateG += 0.8 * fill(abs(w.y) - 130.0) * (1.0 - fill(hub));
    float bars = sdBox(vec2(ax - 820.0, ay - 2000.0), vec2(95.0, 1300.0));
    bars = min(bars, sdBox(vec2(ax - 1800.0, ay - 2050.0), vec2(95.0, 1350.0)));
    bars = min(bars, min(sdSegment(P, vec2(2850.0, 800.0), vec2(2850.0, 2500.0)), sdSegment(P, vec2(2850.0, 2500.0), vec2(3300.0, 2950.0))) - 95.0);
    fillA += fill(bars) * 0.55 * off;
    lineT += 0.4 * band(sdRoundBox(vec2(ax - 1310.0, ay - 2000.0), vec2(1000.0, 1500.0), 300.0), 5.0) * (1.0 - fill(zd + 40.0));
    lineG += 0.7 * band(r - 1900.0, 7.0) * off;
  }
#elif THEME == 3
  {
    // Park: paved paths, team-tinted and edged in the team's colour with a darker verge,
    // laid on the pads: a path across each half between two pads, its ends turning off
    // through the pads to the big corner boosts and into the corners, two lanes from it to
    // the halfway, a ring round the goal through four pads and a lane from it to the cross
    // path; a grey path down the halfway, a stone hub; dashed white lines on toward the goal.
    float pw = 150.0;
    float path = sdBox(vec2(w.x, ay - 2300.0), vec2(1788.0, pw));
    path = min(path, sdSegment(P, vec2(1788.0, 2300.0), vec2(3446.0, 4619.0)) - pw);
    path = min(path, sdBox(vec2(ax - 1024.0, ay - 1150.0), vec2(pw, 1150.0)));
    path = min(path, max(abs(rg - 2030.0) - pw, ay - ${ut(at)}));
    path = min(path, sdBox(vec2(w.x, ay - 2695.0), vec2(pw, 395.0)));
    // A little quieter than the other floors: the paths not quite solid, their team edge thinner.
    float hubM = 1.0 - fill(r - 640.0);
    paveT += 0.75 * fill(path) * hubM;
    lineT += 0.75 * band(path, 8.0) * hubM;
    verge += 0.75 * band(path - 75.0, 55.0) * hubM;
    float mid = abs(w.y) - 200.0;
    paveG += 0.7 * fill(mid) * hubM;
    verge += 0.75 * band(mid - 75.0, 55.0) * hubM;
    lineG += 0.6 * band(mid, 6.0) * hubM;
    dark += 0.85 * fill(r - 520.0);
    paveG += 0.8 * fill(r - 640.0) * (1.0 - fill(r - 520.0));
    lineT += 0.75 * band(r - 640.0, 8.0);
    wht += band(ax - 1024.0, 7.0) * stripes(ay, 240.0, 0.5) * step(2500.0, ay) * step(ay, 3350.0);
    lineG += band(rg - 1300.0, 6.0) * step(ay, ${ut(at)});
  }
#elif THEME == 4
  {
    // Temple, laid on the pads: pale stone paths (one inside the boundary through the side
    // pads, the halfway, a disc at the centre, and round each goal a loop whose legs run
    // under two pads each side and whose top dips gently to the pad on the axis), glowing
    // team lines (the centre ring through four pads, an inner box with its corners on two
    // pads, a diagonal between two pads each side, rings round the big corner boosts, half
    // rings round the big side boosts), the lawn inside each loop a shade darker.
    float edgeP = abs(sdOct(P, 512.0)) - 115.0;
    edgeP = max(edgeP, min(1675.0 - ax, ay - 4000.0)); // open across the goal, flush with the legs' inner edge
    float dip = 516.0 * max(0.0, 1.0 - (w.x * w.x) / (1500.0 * 1500.0));
    float loopR = sdRoundBox(vec2(w.x, ay - dip - 3950.0), vec2(1790.0, 1650.0), 300.0);
    float loopP = max(abs(loopR) - 115.0, ay - ${ut(at-512)});
    float stoneD = min(min(edgeP, loopP), min(abs(w.y) - 110.0, r - 520.0));
    plateG += fill(stoneD);
    verge += 0.8 * band(stoneD, 7.0);
    shade += 0.12 * fill(loopR) * (1.0 - fill(stoneD));
    float tl = abs(r - 1024.0);
    tl = min(tl, max(abs(sdRoundBox(vec2(w.x, ay - 4500.0), vec2(940.0, 1192.0), 250.0)), ay - ${ut(at)}));
    tl = min(tl, sdSegment(P, vec2(2048.0, 1036.0), vec2(3584.0, 2484.0)));
    tl = min(tl, max(abs(length(P - vec2(3072.0, 4096.0)) - 380.0), sdOct(P, 0.0)));
    tl = min(tl, max(abs(length(P - vec2(3584.0, 0.0)) - 560.0), ax - 3584.0));
    float onStone = fill(stoneD - 10.0) * (1.0 - fill(r - 520.0));
    lineT += (band(tl, 8.0) + 0.3 * (1.0 - smoothstep(8.0, 120.0, tl))) * (1.0 - onStone);
    lineT += band(r - 330.0, 7.0);
  }
#elif THEME == 5
  {
    // Neon district on asphalt, the same in all four quarters, its paint in the half's team
    // colour: a faint stroke from near the centre toward the goal that jogs outward on a
    // diagonal and runs on to the back, a thin lane beside it the same shape (from the pad
    // by the halfway, its diagonal over the pad by the cross), a dashed white lane down
    // the axis, zebra crossings by the centre, quiet metal bays along the side walls (hazard
    // stripes and a thin lit edge), a hatched team box at each goal, a dark centre plate and
    // a broken white ring.
    vec2 bq = vec2(ax - 3500.0, ay - 2050.0);
    float bay = max(sdBox(bq, vec2(650.0, 1250.0)), (abs(bq.x) + abs(bq.y) - 1550.0) * 0.70711);
    dark += 0.45 * fill(bay);
    hazard += 0.4 * fill(bay + 40.0) * (1.0 - fill(bay + 170.0)) * stripes(ax + ay, 150.0, 0.5);
    glowA += 0.45 * band(bay, 6.0) + 0.08 * (1.0 - smoothstep(6.0, 110.0, abs(bay)));
    float z = sdSegment(P, vec2(600.0, 900.0), vec2(600.0, 1700.0));
    z = min(z, sdSegment(P, vec2(600.0, 1700.0), vec2(1500.0, 2600.0)));
    z = min(z, sdSegment(P, vec2(1500.0, 2600.0), vec2(1500.0, 3600.0)));
    acc += 0.5 * fill(z - 110.0);
    float ln = sdSegment(P, vec2(1024.0, 230.0), vec2(1024.0, 1536.0));
    ln = min(ln, sdSegment(P, vec2(1024.0, 1536.0), vec2(1924.0, 2436.0)));
    ln = min(ln, sdSegment(P, vec2(1924.0, 2436.0), vec2(1924.0, 3500.0)));
    acc += 0.6 * band(ln, 22.0);
    wht += band(ax, 13.0) * stripes(ay, 420.0, 0.55) * step(1150.0, ay) * step(ay, 3600.0);
    wht += fill(sdBox(vec2(ax - 2000.0, w.y), vec2(380.0, 330.0))) * stripes(w.x, 150.0, 0.5);
    float gb = max(sdBox(vec2(w.x, ay - ${ut(at-650)}), vec2(1800.0, 650.0)), (ax - (ay - ${ut(at-1300)}) - 1300.0) * 0.70711);
    lineT += 1.2 * band(gb, 12.0);
    fillA += fill(gb) * stripes(ay + ax, 300.0, 0.35) * 0.9;
    dark += fill(r - 560.0) * 0.8;
    wht += band(r - 950.0, 16.0) * step(170.0, min(ax, ay));
  }
#else
  {
    // Grand stadium: a striped half-disc at each goal and a dashed arc round it, a solid
    // split ring at the centre, dashed team bars down each half, thin lines, gold trim.
    float semi = fill(rg - 1750.0);
    fillA += semi * stripes(ay, 210.0, 0.5) * 0.95;
    lineT += band(rg - 1790.0, 12.0);
    acc += 0.9 * band(rg - 1840.0, 7.0) * step(ay, ${ut(at)});
    float N = 44.0;
    float t = atan(g.x, -g.y) / 6.2832 * N;
    float afw = N / 6.2832 * length(fwidth(w)) / max(rg, 1.0);
    lineG += band(rg - 2350.0, 8.0) * stripesF(t, afw, 0.5);
    fillA += fill(r - 980.0) * (1.0 - fill(r - 720.0)) * 1.1;
    lineG += band(r - 1120.0, 9.0) + band(r - 600.0, 8.0);
    float bars = sdBox(vec2(ax - 1300.0, ay - 2150.0), vec2(80.0, 1000.0));
    fillA += fill(bars) * stripes(ay - 1150.0 - 335.0, 670.0, 0.72) * 0.9;
    lineG += band(ax - 3000.0, 7.0) * step(600.0, ay) * step(ay, 3400.0);
    lineG += band(length(P - vec2(2850.0, 3700.0)) - 130.0, 7.0);
  }
#endif
  float dm = isFlat * inField;
  // Asphalt paint is worn: patchy where the wear noise is high; the neutral paint rusty.
  float wear = smoothstep(0.3, 0.75, 0.6 * vnoise(w / 140.0) + 0.4 * vnoise(w / 600.0 + 5.0));
  float pa = uPaint * mix(1.0, 1.0 - 0.5 * wear, asphalt);
  // On asphalt the paint is the half's team colour (rusted); elsewhere the venue's accent.
  vec3 accBase = mix(uAccent, team, asphalt);
  vec3 accC = accBase * mix(vec3(1.0), (0.7 + 0.5 * vnoise(w / 60.0)) * mix(vec3(1.0), vec3(0.62, 0.5, 0.42), smoothstep(0.45, 0.8, vnoise(w / 260.0 + 2.0))), asphalt);
  // Paving (bricks) and plates (big smooth slabs).
  vec2 pv = paving(w, vec2(120.0, 60.0));
  vec3 stone = uStone * (0.88 + 0.24 * pv.y) * (1.0 - 0.3 * pv.x);
  vec2 pl = paving(w, vec2(420.0, 210.0));
  vec3 plate = uStone * (0.94 + 0.08 * pl.y) * (1.0 - 0.14 * pl.x);
  // Zones: their own material, a finer hex.
  vec2 zuv = w / 150.0;
  vec3 zc = hexCell(zuv);
  float zfw = fwidth(zuv.x) + fwidth(zuv.y);
  float zvis = 1.0 - smoothstep(0.08, 0.2, zfw);
  float zedge = (1.0 - smoothstep(0.0, max(0.05, zfw), zc.x)) * zvis;
  vec3 zone = uZone * (0.92 + 0.16 * mix(0.5, hash12(zc.yz), zvis)) * (1.0 + 0.4 * zedge);
  float zoneA = clamp(dark, 0.0, 1.0) * 0.92 * dm;
  col *= 1.0 - 0.3 * clamp(verge, 0.0, 1.0) * dm;
  col *= 1.0 - shade * dm;
  col = mix(col, mix(stone, stone * 0.6 + team * 0.4, 0.75), clamp(paveT, 0.0, 1.0) * dm);
  col = mix(col, stone, clamp(paveG, 0.0, 1.0) * dm);
  col = mix(col, mix(plate, plate * 0.55 + team * 0.45, 0.8), clamp(plateT, 0.0, 1.0) * dm);
  col = mix(col, plate, clamp(plateG, 0.0, 1.0) * dm);
  col = mix(col, zone, zoneA);
  col = mix(col, uLine * 0.55, clamp(hazard, 0.0, 1.0) * 0.6 * dm);
  col = mix(col, team * 0.85, clamp(fillA, 0.0, 1.0) * min(0.9, 0.26 * pa) * dm);
  col = mix(col, team, clamp(lineT, 0.0, 1.0) * min(0.95, 0.42 * pa) * dm);
  col = mix(col, uLine, clamp(lineG, 0.0, 1.0) * 0.2 * pa * dm);
  col = mix(col, accC, clamp(acc, 0.0, 1.0) * min(0.9, 0.5 * pa) * dm);
  col = mix(col, uLine, clamp(wht, 0.0, 1.0) * 0.3 * pa * dm);
  col = mix(col, min(accBase * 1.35, vec3(1.0)), clamp(glowA, 0.0, 1.0) * 0.85 * dm);

  // Stadium light: a soft pool over the middle of the pitch, in the arena's tint.
  vec2 rn = w / vec2(4300.0, 5600.0);
  float pd = dot(rn, rn);
  col *= (1.2 - 0.32 * pd) * mix(vec3(1.0), uPool, clamp(1.0 - pd, 0.0, 1.0));

  // The ground's own relief (surface.ts): the blades, the grit, at two sizes so the tiling does not show.
  // (The turf combed the way its stripe was mown.)
  float comb = MOW == 0 || MOW == 4 ? 1.0 : mix(-1.0, 1.0, step(0.5, mowC));
  vec4 g1 = texture2D(tGround, asphalt > 0.5 ? w / 620.0 : w * comb / 360.0);
  vec4 g2 = texture2D(tGround, mat2(0.8, -0.6, 0.6, 0.8) * w * comb / (asphalt > 0.5 ? 173.0 : 811.0));
  g1.xy = (g1.xy - 0.5) * comb + 0.5;
  g2.xy = (g2.xy - 0.5) * comb + 0.5;
  float laid = clamp(paveT + paveG + plateT + plateG, 0.0, 1.0) * dm;
  float rel = 1.0 - 0.75 * laid - 0.4 * zoneA * (1.0 - laid);
  vec2 lean = ((g1.xy - 0.5) * 1.1 + (g2.xy - 0.5) * 1.5) * rel;
  col *= 1.0 + ((g1.w - 0.5) * 0.42 + (g2.w - 0.5) * 0.2) * rel * (1.0 - 0.7 * asphalt);
  // Tips dry and light, roots deep and cool; and the pitch is never one green: warmer and cooler patches.
  float warm = (g1.w - 0.5) * 0.5 + (vnoise(w / 260.0 + 3.0) - 0.5) * 0.5 + (n1 - 0.5) * 0.5;
  col *= 1.0 + vec3(0.16, 0.02, -0.12) * warm * rel * (1.0 - asphalt);

  // Hex turf (not on the zones, which have their own), faded out where cells get too small to read.
  vec2 huv = w / uHexScale;
  vec3 hc = hexCell(huv);
  float fw = fwidth(huv.x) + fwidth(huv.y);
  float hexVis = isFlat * (1.0 - smoothstep(0.06, 0.22, fw)) * uHex * (1.0 - zoneA);
  float edge = 1.0 - smoothstep(0.0, max(0.035, fw * 0.9), hc.x);
  col *= 1.0 + hexVis * ((hash12(hc.yz) - 0.5) * 0.08 + edge * 0.16);

  // Inside the goals: darker.
  col *= ay > ${ut(at)} ? 0.66 : 1.0;

  // Markings common to every layout: the halfway line and the centre spot.
  float L = band(w.y, 12.0) * inField;
  L = max(L, 1.0 - smoothstep(52.0, 52.0 + fwidth(r) * 1.5, r));
  col = mix(col, uLine, L * 0.3 * isFlat);
  // Goal line, in the defending team's colour.
  float gline = band(ay - ${ut(at)}, 16.0) * step(ax, ${ut(On)});
  col = mix(col, team, gline * 0.8);

  // The ramp: the turf turns into the ramp's own surface as it curves up (steel panels,
  // bricks or stone, by arena), a team light line along it, shaded by how far it has turned.
  float curl = 1.0 - up;
  vec2 hn = vec2(vN.x, vN.z);
  vec2 tn = normalize(vec2(-hn.y, hn.x) + vec2(1e-4, 0.0));
  float s = dot(w, tn);
  float k = acos(up) * ${ut(rs)};
  vec3 rc;
  vec2 bevel = vec2(0.0);
#if RAMP_KIND == 0
  {
    // Steel panels, from the grass to the glass: each its own shade, a dark joint with a bevel that takes the
    // light, a darker kick plate along the foot.
    float cell = floor(s / 768.0 + 0.5);
    float seam = s - cell * 768.0;
    float row = step(96.0, k);
    rc = uRamp * (0.93 + 0.14 * hash12(vec2(cell + step(0.0, seam), row)));
    rc *= 1.0 - 0.24 * (1.0 - row);
    rc *= 1.0 - 0.6 * band(seam, 3.0);
    rc *= 1.0 - 0.5 * band(k - 96.0, 2.5);
    float bw = max(fwidth(s) + fwidth(k), 0.5);
    bevel = vec2(sign(seam) * (1.0 - smoothstep(3.0, 11.0, abs(seam))), sign(k - 96.0) * (1.0 - smoothstep(2.0, 9.0, abs(k - 96.0)))) * (1.0 - smoothstep(3.0, 9.0, bw));
  }
#elif RAMP_KIND == 1
  {
    vec2 rb = paving(vec2(s, k), vec2(110.0, 55.0));
    rc = mix(uRamp, uRamp * 0.55 + team * 0.45, 0.7) * (0.86 + 0.26 * rb.y) * (1.0 - 0.35 * rb.x);
  }
#else
  {
    vec2 rb = paving(vec2(s, k), vec2(360.0, 180.0));
    rc = uRamp * (0.86 + 0.24 * rb.y) * (1.0 - 0.3 * rb.x);
  }
#endif
  // The line keeps its width where the ramp turns tighter (round a post into the goal):
  // there k runs faster than the surface, so measure off it in world units.
  float ks = clamp(fwidth(k) / max(length(fwidth(vP)), 1e-3), 1.0, 8.0);
  float lit = uRampLine * band((k - 250.0) / ks, 8.0) * 0.9;
  // (Gone right at the lens: a player's camera goes through the wall, and the line was a wedge across the picture.)
  lit *= smoothstep(150.0, 600.0, distance(cameraPosition, vP));
  // The ramp starts where the floor starts to curve: a clean edge, the turf cut short against it (it used to climb
  // the foot of the curve, Miguel 23/12), a dark gap between the two.
  float ke = max(fwidth(k), 0.75);
  float onRamp = smoothstep(14.0 - ke, 14.0 + ke, k);
  rc *= 1.0 - 0.55 * (1.0 - smoothstep(14.0, 26.0 + ke, k));
  col = mix(col, rc, onRamp);

  // Light on the surface. The mown stripes are the same grass leant two ways, so they shine differently.
  vec3 V = normalize(cameraPosition - vP);
  vec3 N0 = normalize(vN);
  vec4 r1 = texture2D(tRamp, RAMP_KIND == 0 ? vec2(s, k) / 512.0 : vec2(s, k) / 420.0);
  vec3 Nn = normalize(N0 + mix(vec3(lean.x, 0.0, lean.y), (vec3(tn.x, 0.0, tn.y) * (r1.x - 0.5) + vec3(0.0, 1.0, 0.0) * (r1.y - 0.5)) * 0.9 + (vec3(tn.x, 0.0, tn.y) * bevel.x + vec3(0.0, 1.0, 0.0) * bevel.y) * 0.35, onRamp));
  float rough = mix(mix(0.72, 0.95, g1.z), 0.55, clamp(fillA + lineT + lineG + wht + acc, 0.0, 1.0) * 0.5 * dm);
  rough = mix(rough, 0.5, max(laid, zoneA * 0.8));
  // Sealed concrete looks wet all over: a soft mirror for the stands' lights, a little clearer or duller from
  // place to place with no edge anywhere (puddles and gritty asphalt were both sent back).
  float wet = uWet * isFlat;
  rough = mix(rough, 0.2 + 0.1 * vnoise(w / 1300.0 + 21.0) + 0.25 * (g1.z - 0.26), wet);
  specTop = mix(2.5, 0.4, wet);
  vec3 f0 = vec3(0.04);
#if RAMP_KIND == 0
    rough = mix(rough, r1.z, onRamp);
    f0 = mix(f0, toLin(uRamp) * 0.75, onRamp);
#else
  rough = mix(rough, r1.z, onRamp);
#endif
  float ao = mix(1.0, 0.72, onRamp * smoothstep(1.0, 0.0, k / 160.0));
  float dWall = min(${ut(se.sideX)} - ax, (${ut(se.cornerSum)} - ax - ay) * 0.7071);
  dWall = min(dWall, ax > ${ut(On+tr)} ? ${ut(at)} - ay : 1e4) - ${ut(rs)};
  col *= 1.0 - 0.18 * isFlat * inField * (1.0 - smoothstep(0.0, 700.0, dWall));

  vec3 alb = toLin(col);
  // Light through the blades: living turf gives back more green than its surface colour says (matched to the
  // greens the arenas had before the picture was linear). Asphalt gives back less.
  alb *= mix(mix(vec3(1.25, 1.68, 1.18), vec3(mix(0.62, 1.15, clamp(fillA + lineT + lineG + wht + acc + zoneA, 0.0, 1.0) * dm)), asphalt), vec3(1.0), max(onRamp, laid));
  vec3 c = litBy(alb, Nn, V, rough, f0, ao, keyShadow(vP + N0 * 6.0));
  // Turf's own sheen toward a grazing view (light through the blades), and the arena's light lines.
  c += toLin(uSheen) * pow(1.0 - clamp(dot(N0, V), 0.0, 1.0), 3.0) * 2.0 * (1.0 - onRamp) * (1.0 - asphalt) * (1.0 - laid);
  c += toLin(mix(team, vec3(1.0), 0.15)) * lit * onRamp * 1.9;
  c += toLin(min(accBase * 1.35, vec3(1.0))) * clamp(glowA, 0.0, 1.0) * dm * 0.8;
  gl_FragColor = vec4(air(c, vP), 1.0);
}
`,uM=`
attribute float aU;
varying vec3 vP;
varying float vU;
varying float vH;
varying vec3 vN;
void main() {
  vP = position;
  vN = normal;
  vU = aU;
  // Height along the wall's own profile: up it, then round the curve into the ceiling.
  vH = position.y;
  if (position.y > ${ut(ki-kn-1)} && normal.y < -0.0001) {
    vH = ${ut(ki-kn)} + asin(clamp(-normal.y, 0.0, 1.0)) * ${ut(kn)};
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,fM=`
uniform vec3 uWall;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
varying vec3 vP;
varying float vU;
varying float vH;
varying vec3 vN;
${ss}
${ns}
void main() {
  float h = vP.y;
  vec3 team = mix(uTeam0, uTeam1, step(0.0, vP.z));
  if (abs(vP.z) > ${ut(at+1)}) {
    // Inside a goal: the net, lit in the team's colour.
    float g = grid(vec2(vU, h), 80.0);
    float rim = band(h - ${ut(sa-6)}, 5.0);
    float na = veil(0.1 + 0.42 * g + 0.5 * rim);
    gl_FragColor = vec4(toLin(team) * na * (1.0 + 1.2 * rim), na);
    return;
  }
  h = vH;
  vec2 wuv = vec2(vU, h) / 300.0;
  vec3 hc = hexCell(wuv);
  float fw = fwidth(wuv.x) + fwidth(wuv.y);
  float vis = 1.0 - smoothstep(0.08, 0.3, fw);
  float edge = 1.0 - smoothstep(0.0, max(0.04, fw), hc.x);
  float fade = 1.0 - smoothstep(${ut(rs)}, ${ut(ki*.8)}, h);
  float a = 0.035 + 0.06 * fade + vis * edge * (0.05 + 0.06 * fade);
  // The curve into the ceiling: a little denser as it turns over, a thin rim where it starts and where it ends.
  float turn = smoothstep(${ut(ki-kn)}, ${ut(Cm)}, h);
  a += 0.2 * smoothstep(0.0, 0.5, turn);
  a += 0.3 * band(h - ${ut(ki-kn)}, 6.0) + 0.3 * band(h - ${ut(Cm-8)}, 6.0);
  float end = smoothstep(2400.0, 5120.0, abs(vP.z));
  vec3 col = mix(uWall, team, 0.15 + 0.5 * end);
  // Glass: what it tints, and over that what it mirrors of the arena, more the flatter it is looked at.
  a = veil(a);
  vec3 V = normalize(cameraPosition - vP);
  vec3 n = normalize(vN);
  float fr = 0.03 + 0.5 * pow(1.0 - clamp(abs(dot(n, V)), 0.0, 1.0), 5.0);
  vec3 m = min(textureCubeUV(uEnvMap, reflect(-V, n), 0.12 + 0.1 * edge * vis).rgb * uEnvK, vec3(1.0)) * fr;
  gl_FragColor = vec4(toLin(col) * a + m * 0.7, a + fr * 0.25);
}
`,dM=`
varying vec3 vP;
void main() {
  vP = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,pM=`
uniform vec3 uColor;
varying vec3 vP;
${ss}
${Dn}
void main() {
  float g = grid(vP.xz, 80.0);
  gl_FragColor = vec4(toLin(uColor), veil(0.07 + 0.34 * g));
}
`,Lm=r=>new ae(r),Mi=r=>{let e=parseInt(r.slice(1),16);return new F((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)};function i0(r,e=r.goal){return e?Im:0}function Pm(r,e=r.goal){return e?Math.abs(r.y)-at<=tr+1&&Math.abs(r.x)>=On-1?[-Math.sign(r.x),0]:[r.nx,r.ny]:[r.nx,r.ny]}var dc=class extends $n{constructor(t,n,i,s){super();A(this,"x",t);A(this,"top",n);A(this,"r",i);A(this,"z",s);A(this,"segs");A(this,"total");let o=n-i,a=Math.PI/2*i,l=2*(t-i);this.segs=[o,a,l,a,o],this.total=this.segs.reduce((c,h)=>c+h,0)}getPoint(t,n=new F){let i=t*this.total,{x:s,top:o,r:a,z:l}=this,[c,h,u,f]=this.segs;if(i<=c)return n.set(-s,i,l);if(i-=c,i<=h){let d=i/a;return n.set(-s+a-a*Math.cos(d),o-a+a*Math.sin(d),l)}if(i-=h,i<=u)return n.set(-s+a+i,o,l);if(i-=u,i<=f){let d=i/a;return n.set(s-a+a*Math.sin(d),o-a+a*Math.cos(d),l)}return i-=f,n.set(s,o-a-i,l)}},km=2.6,pc=class{constructor(e,t){A(this,"light",e);A(this,"surfaces",t);A(this,"group",new Dt);A(this,"floorMat");A(this,"wallMat");A(this,"stripMats",[]);A(this,"stripBase",[Lm(ot[0]),Lm(ot[1])]);A(this,"white",new ae(9,9,9));let n=lM(),i=n.length,s=Mi(ot[0]),o=Mi(ot[1]),a=new fc,l=[];for(let m=0;m<=n0;m++){let w=m/n0*(Math.PI/2),b=rs*(1-Math.sin(w)),v=rs*(1-Math.cos(w));l.push(n.map(M=>a.v(M.x+M.nx*b,M.y+M.ny*b,v,M.nx*Math.sin(w),M.ny*Math.sin(w),Math.cos(w))))}for(let m=0;m<n0;m++)for(let w=0;w<i;w++){let b=(w+1)%i;a.quad(l[m][w],l[m][b],l[m+1][b],l[m+1][w])}let c=a.v(0,0,0,0,0,1);for(let m=0;m<i;m++)a.tri(c,l[0][m],l[0][(m+1)%i]);let h=new Je(a.geometry(),new et({vertexShader:cM,fragmentShader:hM,defines:{THEME:0,MOW:0,RAMP_KIND:0},uniforms:{uBase:{value:new F},uTeam0:{value:s},uTeam1:{value:o},uLine:{value:new F},uZone:{value:new F},uStone:{value:new F},uAccent:{value:new F},uRamp:{value:new F},uPool:{value:new F(1,1,1)},uMowK:{value:0},uCheck:{value:1024},uHexScale:{value:236},uRampLine:{value:0},uGrain:{value:0},uHex:{value:1},uPaint:{value:1},uSheen:{value:new F},uWet:{value:0},tGround:{value:null},tRamp:{value:null},...e.all}}));h.renderOrder=-3,this.floorMat=h.material,this.group.add(h);let u=new fc,f=(m,w,b=m.goal)=>{let v=i0(m,b),[M,x]=Pm(m,b),_=[u.v(m.x,m.y,rs,m.nx,m.ny,0,w)];for(let T=0;T<=t0;T++){let S=T/t0*(Math.PI/2),E=v*(1-Math.cos(S));_.push(u.v(m.x+M*E,m.y+x*E,sa-v+v*Math.sin(S),M*Math.cos(S),x*Math.cos(S),-Math.sin(S),w+v*S))}for(let T=0;T<=ia;T++){let S=T/ia*(Math.PI/2),E=kn*(1-Math.cos(S));_.push(u.v(m.x+m.nx*E,m.y+m.ny*E,ki-kn+kn*Math.sin(S),m.nx*Math.cos(S),m.ny*Math.cos(S),-Math.sin(S),w))}return _},d=t0+1,p=f(n[0],n[0].u),y=p;for(let m=0;m<i;m++){let w=(m+1)%i,b=n[w],v=w===0?f(b,n[i-1].u+Math.hypot(n[i-1].x-b.x,n[i-1].y-b.y)):f(b,b.u);if(n[m].goal||b.goal){let M=n[m].goal?p:f(n[m],n[m].u,!0),x=b.goal?v:f(b,b.u,!0);for(let _=0;_<d;_++)u.quad(M[_],x[_],x[_+1],M[_+1])}else{u.quad(p[0],v[0],v[1],p[1]);for(let M=d;M<=d+ia;M++)u.quad(p[M],v[M],v[M+1],p[M+1])}p=w===0?y:v}for(let m of[-1,1]){let w=m*at,b=On+tr,v=na+uc,M=Am-na,x=Rm-na,_=[],T=14;for(let R=0;R<=T;R++){let L=R/T*(Math.PI/2);_.push([-M-v*Math.cos(L),x+v*Math.sin(L)])}for(let R=0;R<=T;R++){let L=R/T*(Math.PI/2);_.push([M+v*Math.sin(L),x+v*Math.cos(L)])}let S=(R,L)=>u.v(R,w,L,0,-m,0,R+b),E=(R,L)=>{let k=L/ia*(Math.PI/2);return u.v(R,w-m*kn*(1-Math.cos(k)),ki-kn+kn*Math.sin(k),0,-m*Math.cos(k),-Math.sin(k),R+b)};for(let R=0;R<_.length-1;R++){let[L,k]=_[R],[I,N]=_[R+1];u.quad(S(L,k),S(I,N),S(I,ki-kn),S(L,ki-kn));for(let U=0;U<ia;U++)u.quad(E(L,U),E(I,U),E(I,U+1),E(L,U+1))}}let g=new Je(u.geometry("aU"),new et({vertexShader:uM,fragmentShader:fM,uniforms:{uWall:{value:new F},uTeam0:{value:s},uTeam1:{value:o},...e.all},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:ii}));g.renderOrder=5,this.wallMat=g.material,this.group.add(g);for(let m of[-1,1])this.goal(n,m,m<0?0:1);this.setVenue(ac(0))}goal(e,t,n){let i=e.filter(x=>x.goal&&Math.sign(x.y)===t),s=[0,sa,t*(at+oo/2)],a=On+tr-Im,l=[...i.map(x=>{let[_,T]=Pm(x);return[x.x+_*i0(x),x.y+T*i0(x)]}),[-a,t*at],[a,t*at]],c=t*(at+oo/2);l.sort((x,_)=>Math.atan2(x[1]-c,x[0])-Math.atan2(_[1]-c,_[0]));for(let x of l)s.push(x[0],sa,x[1]);let h=[];for(let x=0;x<l.length;x++)h.push(0,1+x,1+(x+1)%l.length);let u=new dt;u.setAttribute("position",new Ne(s,3)),u.setIndex(h);let f=new Je(u,new et({vertexShader:dM,fragmentShader:pM,uniforms:{uColor:{value:Mi(ot[n])}},transparent:!0,depthWrite:!1,side:It}));f.renderOrder=6,this.group.add(f);let d=uc,p=t*(at+oM),y=Am,g=Ko(new ri({color:"#3a4458",roughness:.3,metalness:.85}),this.light),m=new Pt({color:this.stripBase[n].clone().multiplyScalar(km),toneMapped:!1});this.stripMats[n]=m;let w=Rm,b=new dc(y,w,na,p),v=p-t*(d-5),M=[[new $o(b,72,d,14),g],[new $o(new dc(y,w,na,v),72,12,6),m]];for(let[x,_]of M){let T=new Je(x,_);T.renderOrder=-4,_===g&&T.layers.enable(Lr),this.group.add(T)}}setVenue(e){let t=this.floorMat.uniforms,n=e.floor;t.uBase.value.copy(Mi(n.base)),t.uLine.value.copy(Mi(n.line)),t.uZone.value.copy(Mi(n.zone)),t.uStone.value.copy(Mi(n.stone)),t.uAccent.value.copy(Mi(n.accent)),t.uRamp.value.copy(Mi(n.ramp)),t.uPool.value.set(n.pool[0],n.pool[1],n.pool[2]),this.floorMat.defines={THEME:e.decals,MOW:n.mow,RAMP_KIND:n.rampStyle},this.floorMat.needsUpdate=!0,t.uMowK.value=n.mowK,t.uCheck.value=n.check,t.uHexScale.value=n.hexScale,t.uRampLine.value=n.rampLine,t.uGrain.value=n.grain,t.uHex.value=n.hex,t.uPaint.value=n.paint;let i=e.ground.day??0;t.uSheen.value.copy(Mi(e.light.key)).multiplyScalar((i?.2:.17)*(e.light.keyI/2.2)),t.uWet.value=n.wet??0,t.tGround.value=n.mow===4?this.surfaces.concrete:this.surfaces.grass,t.tRamp.value=n.rampStyle===0?this.surfaces.steel:this.surfaces.stone,this.wallMat.uniforms.uWall.value.copy(Mi(e.wall))}setFlash(e,t){for(let n=0;n<2;n++){let i=this.stripMats[n],s=e>=0&&t>0&&1-e===n;i.color.copy(this.stripBase[n]).multiplyScalar(km),s&&i.color.lerp(this.white,t)}}};var Fm="/match-viewer/ball-rocketdraft-lite.C7P5OZ2F.glb";var mc=se.ballR,gM=6,yM=.35,bM=.6,vM=4,xM=.12,r0=150,wM=700,MM=new ae("#ffffff");function _M(r,e,t){let n=r.getAttribute("color");for(let i=0;i<n.array.length;i++)n.array[i]=Math.min(1,n.array[i]*e+t);n.needsUpdate=!0}var gc=class{constructor(e,t){A(this,"light",e);A(this,"surfaces",t);A(this,"group",new Dt);A(this,"version",0);A(this,"rot",new Float32Array(4));A(this,"frames",0);A(this,"qa",new Qt);A(this,"qb",new Qt);A(this,"led",new Pt({color:16777215,toneMapped:!1}));A(this,"ledCol",[new ae(vo[0]),new ae(vo[1])]);A(this,"loaded");A(this,"of",null);this.group.renderOrder=3,this.loaded=this.load().catch(()=>{})}async load(){let e=await ec(Fm),t=e.box.getCenter(new F),n=e.box.getSize(new F).multiplyScalar(.5),i=1/Math.max(n.x,n.y,n.z);tc(e,new ge().makeScale(i,i,i).multiply(new ge().makeTranslation(-t.x,-t.y,-t.z)));let s=nc({primaryColor:"#bcc4cf",secondaryColor:"#3a4352",decal:"clean",rocketdraftTexture:!1,ballPlates:!0,textureSize:512},()=>this.version++),o=ea(s,this.surfaces.paint,this.light,.3);o.clearcoat=.6,o.clearcoatRoughness=.16,_M(e.lit,vM,xM);let a=ic(this.light);for(let[l,c]of[[e.paint,o],[e.lit,a],[e.glow,this.led]]){let h=new Je(l,c);h.frustumCulled=!1,h.renderOrder=-6,c!==this.led&&h.layers.enable(Lr),this.group.add(h)}this.version++}setRecording(e){let t=e.frames;if(this.of===e.events&&t===this.frames)return;let n=new Float32Array(t*4),i=e.data,s=1/e.hz,o=this.of===e.events&&t>=this.frames?this.frames:0;this.of=e.events,o>0&&n.set(this.rot.subarray(0,o*4));let a=o>0?new Qt(n[o*4-4],n[o*4-3],n[o*4-2],n[o*4-1]):new Qt,l=new Qt,c=new F,h=new F,u=new F,f=new F,d=se.sideX,p=se.backY,y=mc+12,g=new F,m=new Map;for(let b of e.events)b.type==="touch"&&b.car!==void 0&&m.set(Math.round(b.t*e.hz),b.car);let w=(b,v)=>v.set(i[b+51]-i[b],i[b+51+2]-i[b+2],i[b+51+1]-i[b+1]).multiplyScalar(e.hz);for(let b=o;b<t;b++){if(b>0){let v=b*51,M=v-51;if(h.set(i[v]-i[M],i[v+2]-i[M+2],i[v+1]-i[M+1]).multiplyScalar(e.hz),h.lengthSq()>9e3*9e3)c.set(0,0,0);else{u.set(0,0,0);let _=i[v],T=i[v+1],S=i[v+2];S<y?u.set(0,1,0):S>se.ceiling-y?u.set(0,-1,0):_>d-y?u.set(-1,0,0):_<-d+y?u.set(1,0,0):T>p-y&&Math.abs(_)>se.goalHalfW?u.set(0,0,-1):T<-p+y&&Math.abs(_)>se.goalHalfW&&u.set(0,0,1),u.lengthSq()>0&&c.lerp(f.crossVectors(u,h).divideScalar(mc),yM);let E=m.get(b);E!==void 0&&b>2&&b+2<t&&(w(v+51,u).sub(w(v-102,h)),u.lengthSq()>1&&(u.normalize(),w(v-51+3+E*8,g).sub(h),g.addScaledVector(u,-g.dot(u)),c.lerp(f.crossVectors(g,u).divideScalar(mc),bM))),c.clampLength(0,gM)}let x=c.length();x>1e-6&&(f.copy(c).divideScalar(x),l.setFromAxisAngle(f,x*s),a.premultiply(l).normalize())}n[b*4]=a.x,n[b*4+1]=a.y,n[b*4+2]=a.z,n[b*4+3]=a.w}this.rot=n,this.frames=t}update(e,t,n,i,s){let o=this.group;o.position.set(e,n,t);let a=Math.abs(t),l=a<=r0?0:Math.min(1,(a-r0)/(wM-r0));this.led.color.copy(MM).lerp(this.ledCol[t<0?0:1],l*l*(3-2*l)).multiplyScalar(1.7);let c=mc*i;if(o.scale.set(c,c,c),this.frames>0){let h=Math.min(this.frames-1,Math.floor(s)),u=Math.min(this.frames-1,h+1),f=this.rot;this.qa.set(f[h*4],f[h*4+1],f[h*4+2],f[h*4+3]),this.qb.set(f[u*4],f[u*4+1],f[u*4+2],f[u*4+3]),o.quaternion.slerpQuaternions(this.qa,this.qb,s-h)}}};var oa=se.ballR,nr=24,Bm=19,s0=Bm*nr*2,Dm=.75,SM=3,yc=640,Om=.6,Um=3,aa=560;function Un(r){let e=Math.sin(r*12.9898+78.233)*43758.5453;return e-Math.floor(e)}var TM=`
attribute float aSize;
attribute vec4 aCol;
uniform float uPx; // drawing buffer half height
varying vec4 vCol;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.5, aSize * projectionMatrix[1][1] * uPx / -mv.z);
  vCol = aCol;
}
`,EM=`
${Dn}
varying vec4 vCol; // rgb: sRGB intensity, a: 1 for a glint (a four-point star)
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float soft = exp(-r * r * 6.0);
  vec2 q = abs(p);
  float star = max(0.0, 1.0 - q.x * 7.0) * max(0.0, 1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * max(0.0, 1.0 - q.x);
  float a = mix(soft, max(soft * 0.7, star), vCol.a) * (1.0 - smoothstep(0.8, 1.0, r));
  gl_FragColor = vec4(toLin(vCol.rgb * a) * 3.0, 1.0);
}
`,AM=`
attribute float aSize;
attribute vec3 aCol;
attribute vec2 aSeed; // x: seed, y: heat (1 at birth, 0 at death)
uniform float uPx;
varying vec3 vCol;
varying vec2 vSeed;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(2.0, aSize * projectionMatrix[1][1] * uPx / -mv.z);
  vCol = aCol;
  vSeed = aSeed;
}
`,RM=`
${Dn}
varying vec3 vCol; // sRGB intensity
varying vec2 vSeed;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float s = vSeed.x * 6.2832;
  float ang = atan(p.y, p.x);
  // A ragged rim: a few lobes, turning as the puff ages, so the cloud's edge licks like a flame.
  float lobes = 0.5 * sin(ang * 3.0 + s) + 0.3 * sin(ang * 5.0 - s * 2.0 + vSeed.y * 4.0) + 0.2 * sin(ang * 9.0 + s * 3.0);
  float rr = r * (1.0 + 0.26 * lobes);
  float fw = fwidth(rr) + 0.04;
  float body = 1.0 - smoothstep(0.86 - fw * 2.0, 0.86, rr);
  // Each puff a lit ball of fire: brighter in the middle, a darker rim, a hot core while young.
  float a = body * (0.45 + 0.55 * (1.0 - rr * rr));
  float core = exp(-r * r * 6.0) * vSeed.y;
  vec3 c = vCol * a + vec3(1.0, 0.9, 0.55) * core * 0.6 * vCol.r;
  gl_FragColor = vec4(toLin(c) * 1.7, 1.0);
}
`,CM=`
varying vec2 vUv;
varying vec3 vC;
void main() {
  vUv = uv * 2.0 - 1.0;
  vC = instanceColor;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}
`,LM=`
varying vec2 vUv;
varying vec3 vC; // r: alpha, g: shape exponent (2 round, 4 boxy), b: how far out it is full (tight under a car on its wheels)
void main() {
  float e = vC.g;
  float d = pow(pow(abs(vUv.x), e) + pow(abs(vUv.y), e), 1.0 / e);
  float a = vC.r * (1.0 - smoothstep(vC.b, 1.0, d));
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0 - (1.0 - a) * (1.0 - a));
}
`,os={ballR:1.08,ballLine:.055,ballAlpha:.62,carR:138,carLine:.032,carAlpha:.72,carFill:.14},PM=ka,Nm=1.18,kM=`
attribute vec4 aRing;
varying vec2 vUv;
varying vec3 vC;
varying vec4 vR;
void main() {
  vUv = uv * 2.0 - 1.0;
  vC = instanceColor;
  vR = aRing;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}
`,IM=`
${Dn}
varying vec2 vUv;
varying vec3 vC; // sRGB colour
varying vec4 vR; // x: alpha, y: ring radius (quad half = 1), z: half the line, w: fill alpha inside the ring
void main() {
  float r = length(vUv);
  float aa = fwidth(r);
  // Never thinner than about a pixel and a half, so it does not shimmer at a distance.
  float hw = max(vR.z, aa * 0.75);
  float band = 1.0 - smoothstep(hw - aa * 0.5, hw + aa * 0.5, abs(r - vR.y));
  float fill = vR.w * (1.0 - smoothstep(vR.y - hw - aa, vR.y - hw, r));
  float a = vR.x * max(band, fill);
  if (a < 0.003) discard;
  gl_FragColor = vec4(toLin(vC), mix(a, veil(a), 0.6));
}
`,bc=class{constructor(){A(this,"group",new Dt);A(this,"shadows");A(this,"marks");A(this,"markRing");A(this,"ballMark",!0);A(this,"carMarks",!1);A(this,"carRingsHere",!0);A(this,"ribbon");A(this,"rPos");A(this,"rCol");A(this,"heightLine");A(this,"sparks");A(this,"sPos",new Float32Array(yc*3));A(this,"sSize",new Float32Array(yc));A(this,"sCol",new Float32Array(yc*4));A(this,"ns",0);A(this,"puffs");A(this,"fPos",new Float32Array(aa*3));A(this,"fSize",new Float32Array(aa));A(this,"fCol",new Float32Array(aa*3));A(this,"fSeed",new Float32Array(aa*2));A(this,"nf",0);A(this,"hideBall",!1);A(this,"m",new ge);A(this,"sc",new ae);A(this,"gold",new ae("#ffd27a"));A(this,"white",new ae("#f2f5fb"));A(this,"ballCol",new ae("#d9e0ec"));A(this,"teamCol",[new ae(bo[0]),new ae(bo[1])]);A(this,"touchRec",null);A(this,"touchT",new Float64Array(0));A(this,"touchTeam",new Int8Array(0));A(this,"px",new Float32Array(nr));A(this,"py",new Float32Array(nr));A(this,"pz",new Float32Array(nr));A(this,"pf",new Uint8Array(nr));A(this,"po",new Int32Array(nr));A(this,"nv",0);A(this,"ni",0);let e=new en(1,1).rotateX(-Math.PI/2);this.shadows=new fn(e,new et({vertexShader:CM,fragmentShader:LM,transparent:!0,depthWrite:!1}),7);for(let c=0;c<=6;c++)this.shadows.setColorAt(c,this.sc.setRGB(0,2,.3));this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadows.instanceMatrix.setUsage(xt);let t=new en(1,1).rotateX(-Math.PI/2);this.markRing=new Yi(new Float32Array(28),4).setUsage(xt),t.setAttribute("aRing",this.markRing),this.marks=new fn(t,new et({vertexShader:kM,fragmentShader:IM,transparent:!0,depthWrite:!1}),7);let n=new ae().setRGB(.93,.95,.98);for(let c=0;c<6;c++){let h=parseInt(PM[c<3?0:1].slice(1),16);this.marks.setColorAt(c,new ae().setRGB((h>>16&255)/255,(h>>8&255)/255,(h&255)/255))}this.marks.setColorAt(6,n),this.marks.frustumCulled=!1,this.marks.renderOrder=2,this.marks.instanceMatrix.setUsage(xt);let i=new dt;this.rPos=new Float32Array(s0*3),this.rCol=new Float32Array(s0*4),i.setAttribute("position",new He(this.rPos,3).setUsage(xt)),i.setAttribute("color",new He(this.rCol,4).setUsage(xt));let s=new Uint16Array(Bm*(nr-1)*6);i.setIndex(new He(s,1).setUsage(xt)),this.ribbon=new Je(i,new Pt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:rn,side:It,forceSinglePass:!0,toneMapped:!1})),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=7;let o=new dt;o.setAttribute("position",new He(new Float32Array(6),3).setUsage(xt)),this.heightLine=new Mr(o,new Qr({color:"#8d9ab3",transparent:!0,opacity:.3,depthWrite:!1})),this.heightLine.frustumCulled=!1;let a=new dt;a.setAttribute("position",new He(this.sPos,3).setUsage(xt)),a.setAttribute("aSize",new He(this.sSize,1).setUsage(xt)),a.setAttribute("aCol",new He(this.sCol,4).setUsage(xt)),this.sparks=new Li(a,new et({vertexShader:TM,fragmentShader:EM,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:rn})),this.sparks.frustumCulled=!1,this.sparks.renderOrder=8;let l=new dt;l.setAttribute("position",new He(this.fPos,3).setUsage(xt)),l.setAttribute("aSize",new He(this.fSize,1).setUsage(xt)),l.setAttribute("aCol",new He(this.fCol,3).setUsage(xt)),l.setAttribute("aSeed",new He(this.fSeed,2).setUsage(xt)),this.puffs=new Li(l,new et({vertexShader:AM,fragmentShader:RM,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:rn})),this.puffs.frustumCulled=!1,this.puffs.renderOrder=7,this.group.add(this.shadows,this.marks,this.ribbon,this.heightLine,this.puffs,this.sparks)}updateMarks(e,t,n){for(let s=0;s<6;s++){let o=3+s*8,a=this.carMarks&&this.carRingsHere&&!((e[o+7]|0)&4);this.placeMark(s,a,e[o],e[o+1],os.carR*t,a?os.carAlpha:0,os.carLine,os.carFill,3)}let i=oa*n*os.ballR;this.placeMark(6,this.ballMark&&!this.hideBall,e[0],e[1],i,os.ballAlpha,os.ballLine,0,3.2),this.marks.instanceMatrix.needsUpdate=!0,this.markRing.needsUpdate=!0}placeMark(e,t,n,i,s,o,a,l,c){let h=this.markRing.array;if(!t||o<=0){this.marks.setMatrixAt(e,this.m.makeScale(0,0,0)),h[e*4]=0;return}let u=se.sideX-s,f=(Math.abs(n)<se.goalHalfW-s?se.backY+se.goalDepth:se.backY)-s;n=n>u?u:n<-u?-u:n,i=i>f?f:i<-f?-f:i;let d=s*Nm;this.marks.setMatrixAt(e,this.m.makeScale(d*2,1,d*2).setPosition(n,c,i)),h[e*4]=o,h[e*4+1]=1/Nm,h[e*4+2]=a,h[e*4+3]=l}setPixelScale(e){this.sparks.material.uniforms.uPx.value=e,this.puffs.material.uniforms.uPx.value=e}update(e,t,n,i,s,o,a,l,c){let h=this.m;for(let M=0;M<6;M++){let x=3+M*8;if((i[x+7]|0)&4){this.shadows.setMatrixAt(M,h.makeScale(0,0,0));continue}let _=Math.max(0,i[x+2]-17),T=1/(1+_/700),S=o*(.7+.3*T);Mm(h,i[x],i[x+1],2,i[x+3],165*S,250*S),this.shadows.setMatrixAt(M,h),this.shadows.setColorAt(M,this.sc.setRGB(.6*T,4,.5/(1+_/60)))}let u=i[0],f=i[1],d=i[2],p=Math.max(0,d-oa),y=1/(1+p/1600),g=oa*l*(.7+.5*y)*2.1;this.shadows.setMatrixAt(6,this.hideBall?h.makeScale(0,0,0):h.makeScale(g,1,g).setPosition(u,2.5,f)),this.shadows.setColorAt(6,this.sc.setRGB(.62*y,2,.2/(1+p/120))),this.shadows.instanceMatrix.needsUpdate=!0,this.shadows.instanceColor.needsUpdate=!0,this.updateMarks(i,o,l);let m=this.heightLine.geometry.getAttribute("position");d>250&&!this.hideBall?(m.setXYZ(0,u,2,f),m.setXYZ(1,u,d+c-oa*l,f),this.heightLine.visible=!0):this.heightLine.visible=!1,m.needsUpdate=!0,this.nv=0,this.ni=0,this.ns=0,this.nf=0;for(let M=0;M<6;M++){let x=3+M*8,_=i[x+7]|0;_&4||(_&3&&this.carTrail(e,t,M,i,x,o,a,s),this.carPuffs(e,t,n,M,o,a),this.carSparks(e,t,n,M,o,a))}let w=this.puffs.geometry;w.setDrawRange(0,this.nf);for(let M of["position","aSize","aCol","aSeed"])w.getAttribute(M).needsUpdate=!0;this.puffs.visible=this.nf>0;let b=this.sparks.geometry;b.setDrawRange(0,this.ns),b.getAttribute("position").needsUpdate=!0,b.getAttribute("aSize").needsUpdate=!0,b.getAttribute("aCol").needsUpdate=!0,this.sparks.visible=this.ns>0,this.hideBall||this.ballTrail(e,t,n,u,f,d,l,c,s);let v=this.ribbon.geometry;v.setDrawRange(0,this.ni),v.getAttribute("position").needsUpdate=!0,v.getAttribute("color").needsUpdate=!0,v.getIndex().needsUpdate=!0,this.ribbon.visible=this.ni>0}rear(e,t,n,i,s){let o=e[t+3],a=e[t+4],l=Math.cos(a),c=100*n;this.px[s]=e[t]-Math.cos(o)*l*c,this.pz[s]=e[t+1]-Math.sin(o)*l*c,this.py[s]=e[t+2]-Math.sin(a)*c+10*n+i}wheel(e,t,n,i,s,o){let a=e[t+3],l=e[t+4],c=e[t+5],h=Math.cos(a),u=Math.sin(a),f=Math.cos(l),d=Math.sin(l),p=Math.cos(c),y=Math.sin(c),g=h*f,m=u*f,w=d,b=-h*d,v=-u*d,M=f,x=-u*p+b*y,_=h*p+v*y,T=M*y,S=b*p+u*y,E=v*p-h*y,R=M*p,L=-80*n,k=s*50*n,I=-9*n;this.px[o]=e[t]+g*L+x*k+S*I,this.pz[o]=e[t+1]+m*L+_*k+E*I,this.py[o]=e[t+2]+w*L+T*k+R*I+i}carTrail(e,t,n,i,s,o,a,l){let c=e.data,h=Math.min(nr-1,Math.round(e.hz*.55));this.rear(i,s,o,a,0),this.pf[0]=(i[s+7]|0)&3,this.po[0]=-1;let u=1,f=i[s],d=i[s+1];for(let g=0;g<h;g++){let m=t-g;if(m<0)break;let w=m*51+3+n*8,b=c[w+7]|0;if(b&4)break;let v=c[w]-f,M=c[w+1]-d;if(v*v+M*M>400*400)break;f=c[w],d=c[w+1],this.rear(c,w,o,a,u),this.pf[u]=b&3,this.po[u]=w,u++}let p=1;for(;p<u&&this.pf[p]&1;)p++;p>=3&&this.strip(p,13*o,.42,this.gold,l);let y=1;for(;y<u&&this.pf[y]&2;)y++;if(!(y<3))for(let g of[1,-1]){for(let m=0;m<y;m++){let w=this.po[m];w<0?this.wheel(i,s,o,a,g,m):this.wheel(c,w,o,a,g,m)}this.strip(y,4.5*o,.75,this.white,l)}}carPuffs(e,t,n,i,s,o){let a=e.data,l=Math.ceil(Om*e.hz)+1,c=1/e.hz,h=NaN,u=NaN;for(let f=0;f<=l;f++){let d=t-f;if(d<1)break;let p=d*51+3+i*8,y=a[p+7]|0;if(y&4)break;if(f>0){let _=a[p]-h,T=a[p+1]-u;if(_*_+T*T>400*400)break}if(h=a[p],u=a[p+1],!(y&1))continue;let g=p-51;this.rear(a,p,s,o,0),this.rear(a,g,s,o,1);let m=a[p+3],w=a[p+4],b=Math.cos(w),v=-Math.cos(m)*b,M=-Math.sin(m)*b,x=-Math.sin(w);for(let _=0;_<Um;_++){if(this.nf>=aa)return;let T=i*1e5+d*11+_,S=(_+Un(T+.05))/Um,E=n-(d-S)/e.hz;if(E<0)continue;let R=Om*(.6+.4*Un(T));if(E>R)continue;let L=E/R,k=520*(1-Math.exp(-5*E))/5,I=Un(T+.17)*Math.PI*2,N=(15+30*Un(T+.31))*(1-Math.exp(-3*E))*s,U=this.px[0]+(this.px[1]-this.px[0])*S,H=this.py[0]+(this.py[1]-this.py[0])*S,O=this.pz[0]+(this.pz[1]-this.pz[0])*S,B=this.nf*3;this.fPos[B]=U+v*k*s+Math.cos(I)*N,this.fPos[B+2]=O+M*k*s+Math.sin(I)*N,this.fPos[B+1]=Math.max(12,H+x*k*s+90*E*E+(Un(T+.71)-.5)*20*s);let j=1-Math.exp(-4.5*E);this.fSize[this.nf]=(28+(48+24*Un(T+.41))*j)*s;let ue=Math.min(1,E/(c*.8))*(1-L)*(1-L*.4),me=this.nf*3,q=.45*ue,ee=L<.4?.86-.6*L:.62-.55*(L-.4);this.fCol[me]=1*q,this.fCol[me+1]=ee*q,this.fCol[me+2]=Math.max(.02,.36-.9*L)*q,this.fSeed[this.nf*2]=Un(T+.93),this.fSeed[this.nf*2+1]=Math.max(0,1-L*2.2),this.nf++}}}carSparks(e,t,n,i,s,o){let a=e.data,l=Math.ceil(Dm*e.hz),c=NaN,h=NaN;for(let u=0;u<=l;u++){let f=t-u;if(f<0)break;let d=f*51+3+i*8,p=a[d+7]|0;if(p&4)break;if(u>0){let m=a[d]-c,w=a[d+1]-h;if(m*m+w*w>400*400)break}if(c=a[d],h=a[d+1],!(p&1))continue;let y=n-f/e.hz;if(y<0)continue;this.rear(a,d,s,o,0);let g=a[d+3];for(let m=0;m<SM;m++){if(this.ns>=yc)return;let w=i*1e5+f*7+m,b=Dm*(.55+.45*Un(w));if(y>b)continue;let v=y/b,M=Un(w+.17)*Math.PI*2,_=(50+120*Un(w+.31))*s*y*(1-.45*v),T=-Math.cos(g)*70*s*y,S=-Math.sin(g)*70*s*y,E=(Un(w+.53)-.5)*22*s,R=this.ns*3;this.sPos[R]=this.px[0]+Math.cos(M)*_+T+E,this.sPos[R+2]=this.pz[0]+Math.sin(M)*_+S-E,this.sPos[R+1]=Math.max(4,this.py[0]+(Un(w+.71)-.3)*40*s*y+30*s*y-160*y*y);let L=Un(w+.89)<.22,k=.6+.4*Math.sin(y*34+w),I=(1-v)*(1-v)*k;this.sSize[this.ns]=(L?46:22+14*Un(w+.97))*s*(1-.55*v);let N=this.ns*4;L?(this.sCol[N]=1*I,this.sCol[N+1]=.93*I,this.sCol[N+2]=.72*I,this.sCol[N+3]=1):(this.sCol[N]=1*I,this.sCol[N+1]=(.82-.3*v)*I,this.sCol[N+2]=(.4-.32*v)*I,this.sCol[N+3]=0),this.ns++}}}lastTouch(e,t){if(e!==this.touchRec){let o=e.events.filter(a=>a.type==="kickoff"||a.type==="touch"&&(a.team!==void 0||a.car!==void 0));this.touchT=Float64Array.from(o,a=>a.t),this.touchTeam=Int8Array.from(o,a=>a.type==="kickoff"?-1:a.team??((a.car??0)<3?0:1)),this.touchRec=e}let n=this.touchT,i=0,s=n.length;for(;i<s;){let o=i+s>>1;n[o]<=t?i=o+1:s=o}return i>0?this.touchTeam[i-1]:-1}ballTrail(e,t,n,i,s,o,a,l,c){let h=e.data;if(t<1)return;let u=t*51,f=u-51,d=(h[u]-h[f])*e.hz,p=(h[u+1]-h[f+1])*e.hz,y=(h[u+2]-h[f+2])*e.hz,g=Math.sqrt(d*d+p*p+y*y);if(g<1500||g>8e3)return;let m=Math.min(1,(g-1500)/1500),w=Math.min(nr-1,Math.round(e.hz*.3));this.px[0]=i,this.py[0]=o+l,this.pz[0]=s;let b=1,v=i,M=s;for(let _=0;_<w;_++){let T=t-_;if(T<0)break;let S=T*51,E=h[S]-v,R=h[S+1]-M;if(E*E+R*R>1200*1200)break;v=h[S],M=h[S+1],this.px[b]=h[S],this.py[b]=h[S+2]+l,this.pz[b]=h[S+1],b++}let x=this.lastTouch(e,n);b>=3&&this.strip(b,oa*.8*a,.32*m,x<0?this.ballCol:this.teamCol[x],c)}strip(e,t,n,i,s){if(this.nv+e*2>s0)return;let o=this.rPos,a=this.rCol,l=this.nv;for(let h=0;h<e;h++){let u=h>0?h-1:h,f=h<e-1?h+1:h,d=this.px[f]-this.px[u],p=this.py[f]-this.py[u],y=this.pz[f]-this.pz[u],g=this.px[h]-s.x,m=this.py[h]-s.y,w=this.pz[h]-s.z,b=p*w-y*m,v=y*g-d*w,M=d*m-p*g,x=Math.hypot(b,v,M)||1,_=h/(e-1),T=t*(1-_*.85);b=b/x*T,v=v/x*T,M=M/x*T;let S=(this.nv+h*2)*3;o[S]=this.px[h]+b,o[S+1]=this.py[h]+v,o[S+2]=this.pz[h]+M,o[S+3]=this.px[h]-b,o[S+4]=this.py[h]-v,o[S+5]=this.pz[h]-M;let E=n*(1-_)*(1-_*.5),R=(this.nv+h*2)*4;a[R]=a[R+4]=i.r*E,a[R+1]=a[R+5]=i.g*E,a[R+2]=a[R+6]=i.b*E,a[R+3]=a[R+7]=1}let c=this.ribbon.geometry.getIndex().array;for(let h=0;h<e-1;h++){let u=l+h*2;c[this.ni++]=u,c[this.ni++]=u+1,c[this.ni++]=u+2,c[this.ni++]=u+1,c[this.ni++]=u+3,c[this.ni++]=u+2}this.nv+=e*2}};var l0=2.5,FM=1.7,o0=12,a0=8,la=320,ca=64,DM=46,OM=90,UM=16,NM=36,BM=10,HM=18,lo=160;function Tt(r){let e=Math.sin(r*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function Hm(r){let e=parseInt(r.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}var zm=`
varying vec3 vN;
varying vec3 vObj;
varying vec3 vW;
varying vec3 vC;
void main() {
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vObj = position;
  vC = instanceColor;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,zM=`
${Dn}
varying vec3 vN;
varying vec3 vObj;
varying vec3 vW;
varying vec3 vC; // sRGB intensity
void main() {
  if (vW.y < 0.0) discard;
  vec3 v = normalize(cameraPosition - vW);
  float facing = abs(dot(normalize(vN), v));
  // Bright at the rim like a shell of light, faint through the middle; a few energy streaks across it.
  float rim = pow(max(1.0 - facing, 0.0), 2.3);
  float streaks = 0.8 + 0.2 * sin(atan(vObj.z, vObj.x) * 9.0 + vObj.y * 6.0);
  float a = (0.07 + 1.5 * rim) * streaks * smoothstep(0.0, 40.0, vW.y);
  gl_FragColor = vec4(toLin(vC * a) * 1.8, 1.0);
}
`,VM=`
${Dn}
varying vec3 vN;
varying vec3 vObj;
varying vec3 vW;
varying vec3 vC; // sRGB intensity
void main() {
  if (vW.y < 0.0) discard;
  vec3 v = normalize(cameraPosition - vW);
  float edge = max(1.0 - abs(dot(normalize(vN), v)), 0.0);
  float ripple = 0.75 + 0.25 * sin(atan(vObj.z, vObj.x) * 7.0 + vObj.y * 5.0);
  float a = (pow(edge, 7.0) + 0.06 * pow(edge, 2.0)) * ripple * smoothstep(0.0, 60.0, vW.y);
  gl_FragColor = vec4(toLin(vC * a) * 1.8, 1.0);
}
`,GM=`
varying vec2 vUv;
varying vec3 vC;
varying vec3 vW;
void main() {
  vUv = uv * 2.0 - 1.0;
  vC = instanceColor;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,WM=`
${Dn}
varying vec2 vUv;
varying vec3 vC;
varying vec3 vW; // three space: x across, y up, z along
void main() {
  vec2 a2 = abs(vW.xz);
  float inside = (1.0 - smoothstep(${(se.sideX-150).toFixed(1)}, ${se.sideX.toFixed(1)}, a2.x))
    * (1.0 - smoothstep(${(se.cornerSum-180).toFixed(1)}, ${se.cornerSum.toFixed(1)}, a2.x + a2.y))
    * (1.0 - smoothstep(${(se.backY-150).toFixed(1)}, ${se.backY.toFixed(1)}, a2.y));
  float d = (length(vUv) - 0.9) / 0.04;
  float band = exp(-d * d);
  float wake = d < 0.0 ? exp(d * 0.25) * 0.18 : 0.0;
  gl_FragColor = vec4(toLin(vC * (band + wake) * inside) * 1.8, 1.0);
}
`,qM=`
attribute float aSize;
attribute float aAlpha;
uniform float uPx;
varying float vA;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(2.0, aSize * projectionMatrix[1][1] * uPx / -mv.z);
  vA = aAlpha;
}
`,XM=`
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = exp(-r * r * 3.0) * (1.0 - smoothstep(0.8, 1.0, r)) * vA;
  gl_FragColor = vec4(0.047, 0.051, 0.069, a);
}
`,$M=`
attribute float aSize;
attribute vec3 aCol;
attribute vec2 aSeed; // x: seed, y: heat
uniform float uPx;
varying vec3 vCol;
varying vec2 vSeed;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(2.0, aSize * projectionMatrix[1][1] * uPx / -mv.z);
  vCol = aCol;
  vSeed = aSeed;
}
`,YM=`
${Dn}
varying vec3 vCol; // sRGB intensity
varying vec2 vSeed;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float s = vSeed.x * 6.2832;
  float ang = atan(p.y, p.x);
  // Ragged, licking edges, like the boost flame.
  float lobes = 0.5 * sin(ang * 3.0 + s) + 0.3 * sin(ang * 5.0 - s * 2.0 + vSeed.y * 5.0) + 0.2 * sin(ang * 8.0 + s * 3.0);
  float rr = r * (1.0 + 0.28 * lobes);
  float fw = fwidth(rr) + 0.05;
  float body = 1.0 - smoothstep(0.84 - fw * 2.0, 0.84, rr);
  float a = body * (0.4 + 0.6 * (1.0 - rr * rr));
  float core = exp(-r * r * 5.0) * vSeed.y;
  gl_FragColor = vec4(toLin(vCol * a + vec3(1.0, 0.92, 0.65) * core * 0.7 * vCol.r) * 1.9, 1.0);
}
`,vc=class{constructor(){A(this,"group",new Dt);A(this,"spheres");A(this,"shocks");A(this,"rings");A(this,"nh",0);A(this,"nr",0);A(this,"flat",new ge().makeRotationX(-Math.PI/2));A(this,"sv",new F);A(this,"streaks");A(this,"sPos",new Float32Array(la*4*3));A(this,"sCol",new Float32Array(la*4*3));A(this,"smoke");A(this,"kPos",new Float32Array(ca*3));A(this,"kSize",new Float32Array(ca));A(this,"kAlpha",new Float32Array(ca));A(this,"fire");A(this,"fPos",new Float32Array(lo*3));A(this,"fSize",new Float32Array(lo));A(this,"fCol",new Float32Array(lo*3));A(this,"fSeed",new Float32Array(lo*2));A(this,"nf",0);A(this,"flash",new xn(8,{billboard:!0,floorFade:60,order:10}));A(this,"pool",new xn(8,{billboard:!1,order:4}));A(this,"m",new ge);A(this,"c",new ae);A(this,"teams",[Hm(ot[0]),Hm(ot[1])]);A(this,"demos",[]);A(this,"ns",0);A(this,"nk",0);A(this,"nb",0);A(this,"cam",new F);this.spheres=new fn(new Zi(1,28,14),new et({vertexShader:zm,fragmentShader:zM,transparent:!0,depthWrite:!1,blending:rn,side:It}),o0);for(let a=0;a<o0;a++)this.spheres.setColorAt(a,this.c.setRGB(0,0,0));this.spheres.frustumCulled=!1,this.spheres.renderOrder=9,this.spheres.instanceMatrix.setUsage(xt);let e=new dt;e.setAttribute("position",new He(this.sPos,3).setUsage(xt)),e.setAttribute("color",new He(this.sCol,3).setUsage(xt));let t=new Uint16Array(la*6);for(let a=0;a<la;a++){let l=a*4;t.set([l,l+1,l+2,l+1,l+3,l+2],a*6)}e.setIndex(new He(t,1)),this.streaks=new Je(e,new Pt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:rn,side:It,forceSinglePass:!0,toneMapped:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=10;let n=new dt;n.setAttribute("position",new He(this.kPos,3).setUsage(xt)),n.setAttribute("aSize",new He(this.kSize,1).setUsage(xt)),n.setAttribute("aAlpha",new He(this.kAlpha,1).setUsage(xt)),this.smoke=new Li(n,new et({vertexShader:qM,fragmentShader:XM,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=8;let i=new dt;i.setAttribute("position",new He(this.fPos,3).setUsage(xt)),i.setAttribute("aSize",new He(this.fSize,1).setUsage(xt)),i.setAttribute("aCol",new He(this.fCol,3).setUsage(xt)),i.setAttribute("aSeed",new He(this.fSeed,2).setUsage(xt)),this.fire=new Li(i,new et({vertexShader:$M,fragmentShader:YM,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:rn})),this.fire.frustumCulled=!1,this.fire.renderOrder=9;let s=(a,l)=>new et({vertexShader:l,fragmentShader:a,transparent:!0,depthWrite:!1,blending:rn,side:It}),o=(a,l,c,h)=>{let u=new fn(a,l,c);for(let f=0;f<c;f++)u.setColorAt(f,this.c.setRGB(0,0,0));return u.frustumCulled=!1,u.renderOrder=h,u.instanceMatrix.setUsage(xt),u.count=0,u};this.shocks=o(new Zi(1,40,20),s(VM,zm),a0,9),this.rings=o(new en(2,2),s(WM,GM),a0,5),this.group.add(this.pool.mesh,this.rings,this.smoke,this.fire,this.spheres,this.shocks,this.streaks,this.flash.mesh),this.group.visible=!1}setPixelScale(e){this.smoke.material.uniforms.uPx.value=e,this.fire.material.uniforms.uPx.value=e}setRecording(e){this.demos=[];for(let t of e.events){if(t.type!=="demo")continue;let n=t.x,i=t.y,s=t.z;if(t.other!==void 0){let a=Math.max(0,Math.min(e.frames-1,Math.round(t.t*e.hz)-1))*51+3+t.other*8;n=e.data[a],i=e.data[a+1],s=e.data[a+2]}n===void 0||i===void 0||this.demos.push({t:t.t,x:n,y:i,z:s??17})}}update(e,t,n,i,s){this.ns=0,this.nk=0,this.nb=0,this.nh=0,this.nr=0,this.nf=0,this.cam.copy(i),this.flash.begin(),this.pool.begin();let o=!1;if(t&&n>=t.t&&n-t.t<=l0&&(this.goalBlast(e,t,n-t.t),o=!0),!s)for(let h of this.demos){let u=n-h.t;u<0||u>FM||(this.demoBlast(h,u),o=!0)}if(this.flash.end(),this.pool.end(),this.group.visible=o,!o)return;this.spheres.count=this.nb,this.shocks.count=this.nh,this.shocks.instanceMatrix.needsUpdate=!0,this.nh&&(this.shocks.instanceColor.needsUpdate=!0),this.rings.count=this.nr,this.rings.instanceMatrix.needsUpdate=!0,this.nr&&(this.rings.instanceColor.needsUpdate=!0),this.spheres.instanceMatrix.needsUpdate=!0,this.spheres.instanceColor.needsUpdate=!0;let a=this.streaks.geometry;a.setDrawRange(0,this.ns*6),a.getAttribute("position").needsUpdate=!0,a.getAttribute("color").needsUpdate=!0;let l=this.smoke.geometry;l.setDrawRange(0,this.nk);for(let h of["position","aSize","aAlpha"])l.getAttribute(h).needsUpdate=!0;let c=this.fire.geometry;c.setDrawRange(0,this.nf);for(let h of["position","aSize","aCol","aSeed"])c.getAttribute(h).needsUpdate=!0}goalBlast(e,t,n){let i=t.team??0,[s,o,a]=this.teams[i],l=i===0?1:-1,h=Math.max(0,Math.min(e.frames-1,Math.round(t.t*e.hz)))*51,u=Math.max(-se.goalHalfW+150,Math.min(se.goalHalfW-150,e.data[h])),f=Math.max(se.ballR+40,Math.min(se.goalH-150,e.data[h+2])),d=l*(se.backY-60),p=Math.min(1,n/.03)*Math.exp(-n*8);this.flash.add(u,f,d,2400,p,p*.97,p*.92);let y=Math.min(1,n/.06)*Math.exp(-n*2.4)*.55;this.flash.add(u,f,d-l*300,2e3,s*y,o*y,a*y);let g=Math.min(1,n/.06)*Math.exp(-n*1.6)*.6;this.pool.add(u,2,d-l*600,3e3,s*g,o*g,a*g),this.shock(u,f,d,n,.02,.7,2600,.2+.16*s,.2+.16*o,.2+.16*a);let m=n/.3;if(m<1){let w=(1-m)*(1-m)*1.4;this.sphere(u,f,d,560*(1-Math.exp(-14*n)),w,w*.97,w*.92)}for(let w=0;w<DM&&!(this.nf>=lo);w++){let b=t.t*61.7+w*2.93,v=.85+.7*Tt(b);if(n>v)continue;let M=n/v,x=(l<0?Math.PI/2:-Math.PI/2)+(Tt(b+.1)-.5)*3.4,_=-.1+1.25*Tt(b+.2),T=(150+1150*Math.pow(Tt(b+.3),.8))*(1-Math.exp(-4.5*n)),S=this.nf*3;this.fPos[S]=u+Math.cos(_)*Math.cos(x)*T,this.fPos[S+1]=Math.max(80,f+Math.sin(_)*T+220*n*n),this.fPos[S+2]=d+Math.cos(_)*Math.sin(x)*T,this.fSize[this.nf]=(320+420*Tt(b+.4))*(.45+.55*(1-Math.exp(-5*n)));let E=Math.min(1,n/.04)*(1-M)*(1-M*.2)*.42,R=Math.max(0,1-M*3),L=1-.55*Math.max(0,M-.33)/.67,k=this.nf*3,I=(s+(1-s)*.2)*L,N=(o+(1-o)*.2)*L,U=(a+(1-a)*.2)*L;this.fCol[k]=E*(I+(1-I)*R),this.fCol[k+1]=E*(N+(1-N)*R),this.fCol[k+2]=E*(U+(1-U)*R),this.fSeed[this.nf*2]=Tt(b+.5),this.fSeed[this.nf*2+1]=Math.max(0,1-M*2),this.nf++}for(let w=0;w<OM;w++){let b=t.t*97.13+w*3.71,v=.8+.9*Tt(b+.11);if(n>v)continue;let M=n/v,x=(l<0?Math.PI/2:-Math.PI/2)+(Tt(b)-.5)*3.8,_=.05+1.2*Tt(b+.23),T=1400+2600*Tt(b+.37),S=1.4,E=O=>{let B=(1-Math.exp(-S*O))/S;return[u+Math.cos(_)*Math.cos(x)*T*B,Math.max(6,f+Math.sin(_)*T*B-600*O*O),d+Math.cos(_)*Math.sin(x)*T*B]},[R,L,k]=E(n),[I,N,U]=E(Math.max(0,n-.05)),H=(1-M)*(1-M)*(.8+.5*Tt(b+.5));this.streak(R,L,k,I,N,U,12,H,H*.95,H*.85,s*H,o*H,a*H)}for(let w=0;w<UM&&!(this.nk>=ca);w++){let b=t.t*43.1+w*6.1,v=n-(.45+.35*Tt(b));if(v<0)continue;let M=1+.4*Tt(b+.1);if(v>M)continue;let x=v/M,_=(l<0?Math.PI/2:-Math.PI/2)+(Tt(b+.2)-.5)*3,T=300+900*Tt(b+.3),S=this.nk*3;this.kPos[S]=u+Math.cos(_)*T,this.kPos[S+1]=f+200+260*(v+.6)+200*Tt(b+.4),this.kPos[S+2]=d+Math.sin(_)*T,this.kSize[this.nk]=500+500*(1-Math.exp(-2*v)),this.kAlpha[this.nk]=.4*Math.min(1,v/.25)*(1-x)*(1-x),this.nk++}}demoBlast(e,t){let n=e.x,i=e.y,s=Math.max(40,e.z+20),o=t/.22;if(o<1){let c=(1-o)*1.3;this.sphere(n,s,i,230*(1-Math.exp(-14*t)),c,c*.9,c*.6)}for(let c=0;c<HM&&!(this.nf>=lo);c++){let h=e.t*71.3+c*4.19,u=.45+.4*Tt(h);if(t>u)continue;let f=t/u,d=Tt(h+.1)*Math.PI*2,p=-.2+1.4*Tt(h+.2),y=(120+260*Tt(h+.3))*(1-Math.exp(-6*t)),g=this.nf*3;this.fPos[g]=n+Math.cos(p)*Math.cos(d)*y,this.fPos[g+1]=Math.max(30,s+Math.sin(p)*y+160*t),this.fPos[g+2]=i+Math.cos(p)*Math.sin(d)*y,this.fSize[this.nf]=(140+200*Tt(h+.4))*(.5+.5*(1-Math.exp(-7*t)));let m=Math.min(1,t/.03)*(1-f)*(1-f*.3)*.55,w=this.nf*3;this.fCol[w]=m,this.fCol[w+1]=m*(.78-.6*f),this.fCol[w+2]=m*Math.max(.03,.4-.9*f),this.fSeed[this.nf*2]=Tt(h+.5),this.fSeed[this.nf*2+1]=Math.max(0,1-f*2.5),this.nf++}this.shock(n,s,i,t,.01,.4,900,.4,.3,.18);let a=Math.min(1,t/.02)*Math.exp(-t*6);this.flash.add(n,s,i,1100,a,a*.72,a*.38);let l=Math.exp(-t*3.5)*.55;this.pool.add(n,2,i,900,l,l*.55,l*.2);for(let c=0;c<NM;c++){let h=e.t*53.7+c*5.13,u=.55+.5*Tt(h+.1);if(t>u)continue;let f=t/u,d=Tt(h)*Math.PI*2,p=.15+1.1*Tt(h+.2),y=900+1700*Tt(h+.3),g=1.6,m=Math.cos(p)*Math.cos(d)*y,w=Math.cos(p)*Math.sin(d)*y,b=Math.sin(p)*y,v=L=>{let k=(1-Math.exp(-g*L))/g;return[n+m*k,Math.max(5,s+b*k-700*L*L),i+w*k]},[M,x,_]=v(t),[T,S,E]=v(Math.max(0,t-.05)),R=(1-f)*(.8+.4*Tt(h+.4));this.streak(M,x,_,T,S,E,9,R,R*.82,R*.45,R*.9,R*.42,R*.08)}for(let c=0;c<BM&&!(this.nk>=ca);c++){let h=e.t*31.9+c*7.7,u=.2+.15*Tt(h),f=t-u;if(f<0)continue;let d=1.1+.5*Tt(h+.1);if(f>d)continue;let p=f/d,y=Tt(h+.2)*Math.PI*2,g=(90+160*Tt(h+.3))*(1-Math.exp(-3*f)),m=this.nk*3;this.kPos[m]=n+Math.cos(y)*g,this.kPos[m+1]=s+40+220*f+60*Tt(h+.4),this.kPos[m+2]=i+Math.sin(y)*g,this.kSize[this.nk]=200+360*(1-Math.exp(-2.5*f)),this.kAlpha[this.nk]=.6*Math.min(1,f/.15)*(1-p)*(1-p),this.nk++}}shock(e,t,n,i,s,o,a,l,c,h){let u=(i-s)/o;if(u<0||u>=1||this.nh>=a0)return;let f=1-(1-u)*(1-u)*(1-u),d=200+a*f,p=Math.min(1,u*8)*(1-u)*(1-u);this.shocks.setMatrixAt(this.nh,this.m.makeScale(d,d,d).setPosition(e,t,n)),this.shocks.setColorAt(this.nh,this.c.setRGB(l*p,c*p,h*p)),this.nh++;let y=Math.sqrt(Math.max(0,d*d-t*t))+40;if(y>60){let g=y/.9;this.sv.set(g,g,g),this.rings.setMatrixAt(this.nr,this.m.copy(this.flat).scale(this.sv).setPosition(e,3,n)),this.rings.setColorAt(this.nr,this.c.setRGB(l*p*.8,c*p*.8,h*p*.8)),this.nr++}}sphere(e,t,n,i,s,o,a){this.nb>=o0||i<=1||(this.spheres.setMatrixAt(this.nb,this.m.makeScale(i,i,i).setPosition(e,t,n)),this.spheres.setColorAt(this.nb,this.c.setRGB(s,o,a)),this.nb++)}streak(e,t,n,i,s,o,a,l,c,h,u,f,d){if(this.ns>=la)return;let p=e-i,y=t-s,g=n-o,m=e-this.cam.x,w=t-this.cam.y,b=n-this.cam.z,v=y*b-g*w,M=g*m-p*b,x=p*w-y*m,_=Math.hypot(v,M,x);if(_<1e-6)return;v=v/_*a*.5,M=M/_*a*.5,x=x/_*a*.5;let T=this.sPos,S=this.sCol,E=this.ns*12;T.set([e+v,t+M,n+x,e-v,t-M,n-x,i+v*.4,s+M*.4,o+x*.4,i-v*.4,s-M*.4,o-x*.4],E),S.set([l,c,h,l,c,h,u*.15,f*.15,d*.15,u*.15,f*.15,d*.15],E),this.ns++}};var ha=lr.length,Gm=0;for(let r of lr)r.big&&Gm++;var ZM=new ge().makeScale(0,0,0),c0=.5,ai=[.949,.71,.267],ir=[1,.86,.55];function Vm(r,e,t,n){let i=new fn(r,e,t);return i.frustumCulled=!1,i.renderOrder=n,i.instanceMatrix.setUsage(xt),i}var xc=class{constructor(){A(this,"group",new Dt);A(this,"socket");A(this,"orb");A(this,"lamps",new xn(ha,{billboard:!1,shape:1,order:4}));A(this,"pools",new xn(ha,{billboard:!1,shape:0,order:4}));A(this,"halos",new xn(ha,{billboard:!0,shape:0,floorFade:90,order:9}));A(this,"m",new ge);A(this,"q",new Qt);A(this,"p",new F);A(this,"s",new F);A(this,"up",new F(0,1,0));A(this,"on",!0);let e=new Pt({color:"#0a101d"}),t=new Pt({color:new ae().setRGB(1,.8,.42,qt).multiplyScalar(2.4),toneMapped:!1});this.socket=Vm(new Kr(1,1.08,1,24).translate(0,.5,0),e,ha,1),this.orb=Vm(new Yn(1,2),t,Gm,3),this.group.add(this.socket,this.orb,this.lamps.mesh,this.pools.mesh,this.halos.mesh)}age(e,t,n){let i=Math.floor(t),s=eh(e,i,n);this.on=s;let o=Math.ceil(c0*e.hz),a=0;for(;a<o&&i-a-1>=0&&eh(e,i-a-1,n)===s;)a++;return a>=o?c0:(a+(t-i))/e.hz}update(e,t,n,i,s){let o=1+(i-1)*.55,a=this.m;this.lamps.begin(),this.pools.begin(),this.halos.begin();let l=0;for(let c=0;c<ha;c++){let h=lr[c],u=h.big,f=u?o:i,d=(u?150:56)*f;this.socket.setMatrixAt(c,a.makeScale(d,u?12:7,d).setPosition(h.x,0,h.y)),this.on=!0;let p=e?this.age(e,t,c):c0,y=this.on,g=y?Math.min(1,p/.3):0,m=1-(1-g)*(1-g),w=!y&&p<.4&&!s?1-p/.4:0,b=u?13:8;if(y){let v=.85*m,M=1-m;this.lamps.add(h.x,b,h.y,(u?170:64)*f,(ai[0]+(ir[0]-ai[0])*M)*v,(ai[1]+(ir[1]-ai[1])*M)*v,(ai[2]+(ir[2]-ai[2])*M)*v);let x=(u?.3:.17)*m;this.pools.add(h.x,1.5,h.y,(u?560:230)*f,ai[0]*x,ai[1]*x,ai[2]*x)}else if(this.lamps.add(h.x,b,h.y,(u?150:56)*f,.07,.05,.02),w>0){let v=w*w*(u?.75:.45);this.pools.add(h.x,1.5,h.y,(u?560:230)*f*(1.5-.5*w),ir[0]*v,ir[1]*v,ir[2]*v),this.halos.add(h.x,(u?110:50)*f,h.y,(u?320:150)*f*(1.4-.4*w),ir[0]*v,ir[1]*v,ir[2]*v)}if(u){if(y){let v=s?0:Math.sin(n*2.1+c)*14;this.q.setFromAxisAngle(this.up,s?0:n*.9+c);let M=54*o*m;this.s.set(M,M,M);let x=130*o+v;this.p.set(h.x,x,h.y),this.orb.setMatrixAt(l,a.compose(this.p,this.q,this.s));let _=s?1:.9+.1*Math.sin(n*3+c),T=.6*m*_;this.halos.add(h.x,x,h.y,230*o*(.6+.4*m),ai[0]*T,ai[1]*T,ai[2]*T)}else this.orb.setMatrixAt(l,ZM);l++}}this.socket.instanceMatrix.needsUpdate=!0,this.orb.instanceMatrix.needsUpdate=!0,this.lamps.end(),this.pools.end(),this.halos.end()}};var Xm={exposure:1.12,threshold:1,bloom:.075,saturation:1,contrast:1.02,lift:[1,1,1],gain:[1,1,1],vignette:.2},h0=5,rr=7,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );";Xe.colorspace_fragment.includes(Wm)&&(Xe.colorspace_fragment=Xe.colorspace_fragment.replace(Wm,"gl_FragColor = linearToOutputTexel( max( gl_FragColor, vec4( 0.0 ) ) );"));var u0=`
vec3 clean(vec3 c) { return min(max(vec3(0.0), c), vec3(48.0)); }
`,jM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,QM=`
uniform sampler2D tCur;
uniform sampler2D tHist;
uniform highp sampler2D tDepth;
uniform vec2 uIn;        // the drawn picture's size, px
uniform vec2 uOut;       // the screen's
uniform vec2 uJitter;    // this frame's offset, uv
uniform mat4 uInv;       // clip (moved) to world, about the camera
uniform mat4 uNow;       // world (about the camera) to clip, this frame and the last, neither moved
uniform mat4 uPrev;
uniform float uReset;
uniform mat4 uBox[${rr}];  // world (about the camera) to a body's unit box
uniform mat4 uMove[${rr}]; // where a point of the body was a frame ago
varying vec2 vUv;
${u0}
// Averaged as they will be seen: a lamp must not outweigh its neighbours fifty to one.
vec3 squeeze(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 stretch(vec3 c) { return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.004); }
vec3 ycc(vec3 c) { return vec3(dot(c, vec3(0.25, 0.5, 0.25)), 0.5 * (c.r - c.b), dot(c, vec3(-0.25, 0.5, -0.25))); }
vec3 rgb(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
vec3 cur(ivec2 p) { return ycc(squeeze(clean(texelFetch(tCur, clamp(p, ivec2(0), ivec2(uIn) - 1), 0).rgb))); }
vec3 past(vec2 uv) {
  // Catmull-Rom in five bilinear reads: a plain read would blur a little more every frame.
  vec2 p = uv * uOut, c = floor(p - 0.5) + 0.5, f = p - c;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2;
  vec2 t0 = (c - 1.0) / uOut, t3 = (c + 2.0) / uOut, t12 = (c + w2 / w12) / uOut;
  vec4 s = vec4(texture2D(tHist, vec2(t12.x, t0.y)).rgb, 1.0) * w12.x * w0.y;
  s += vec4(texture2D(tHist, vec2(t0.x, t12.y)).rgb, 1.0) * w0.x * w12.y;
  s += vec4(texture2D(tHist, t12).rgb, 1.0) * w12.x * w12.y;
  s += vec4(texture2D(tHist, vec2(t3.x, t12.y)).rgb, 1.0) * w3.x * w12.y;
  s += vec4(texture2D(tHist, vec2(t12.x, t3.y)).rgb, 1.0) * w12.x * w3.y;
  return clean(s.rgb / s.a);
}
void main() {
  vec2 at = (vUv + uJitter) * uIn;   // where this screen pixel lies in the moved picture
  ivec2 c = ivec2(floor(at));
  vec3 sum = vec3(0.0), m1 = vec3(0.0), m2 = vec3(0.0);
  float ws = 0.0, z = 1.0, near = 0.0;
  ivec2 zp = c;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 p = c + ivec2(x, y);
    vec3 s = cur(p);
    vec2 d = vec2(p) + 0.5 - at;
    float w = exp(-5.0 * dot(d, d)); // narrow: multisampling has the edges already, a wide one only blurs
    sum += s * w;
    ws += w;
    near = max(near, w);
    m1 += s;
    m2 += s * s;
    // The nearest thing round the pixel gives its motion, so an edge moves with what it is the edge of.
    float dz = texelFetch(tDepth, clamp(p, ivec2(0), ivec2(uIn) - 1), 0).r;
    if (dz < z) { z = dz; zp = p; }
  }
  vec3 now = sum / ws;
  if (uReset > 0.5) { gl_FragColor = vec4(clean(stretch(rgb(now))), 1.0); return; }
  vec2 zuv = (vec2(zp) + 0.5) / uIn;
  vec4 w = uInv * vec4(zuv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  vec4 wp = vec4(w.xyz / w.w, 1.0), old = wp;
  for (int i = 0; i < ${rr}; i++) {
    vec3 b = abs((uBox[i] * wp).xyz);
    if (max(b.x, max(b.y, b.z)) < 1.0) { old = uMove[i] * wp; break; }
  }
  vec4 a = uNow * wp, b = uPrev * old;
  vec2 mv = (a.xy / a.w - b.xy / b.w) * 0.5;
  vec2 from = vUv - mv;
  if (any(lessThan(from, vec2(0.0))) || any(greaterThan(from, vec2(1.0))) || b.w <= 0.0) { gl_FragColor = vec4(clean(stretch(rgb(now))), 1.0); return; }
  // The past is only believed as far as the pixel's neighbours now allow.
  m1 /= 9.0;
  vec3 sd = sqrt(max(m2 / 9.0 - m1 * m1, 0.0)) * 1.15 + 0.0008;
  vec3 h = ycc(squeeze(past(from)));
  vec3 q = (h - m1) / sd;
  float k = max(abs(q.x), max(abs(q.y), abs(q.z)));
  if (k > 1.0) h = m1 + (h - m1) / k;
  float px = length(mv * uOut);
  // Still or slow, the past does most of the work. Fast, the multisampled frame stands on its own: glass, crowd
  // and turf lie on top of each other there, move differently, and one depth cannot follow them all.
  // Reading the past between pixels softens it a little every frame, so it is left early: the wide camera is never
  // still, and a slow start here (0.5 to 6 px) cost it a third of its fine detail (Miguel: "um pouco desfocado").
  float blend = mix(0.12, uIn.x < uOut.x ? 0.3 : 0.8, smoothstep(0.3, 3.0, px)) * mix(0.4, 1.0, near);
  gl_FragColor = vec4(clean(stretch(rgb(mix(h, now, blend)))), 1.0);
}`,KM=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
varying vec2 vUv;
${u0}
vec3 tap(vec2 uv, inout float ws) {
  vec3 c = clean(texture2D(tSrc, uv).rgb);
  float l = mix(dot(c, vec3(0.2126, 0.7152, 0.0722)), max(c.r, max(c.g, c.b)), 0.4);
  // A soft start: nothing under half the threshold, all of the excess well over it.
  float s = clamp(l - uThreshold * 0.5, 0.0, uThreshold);
  c *= max(s * s / (2.0 * uThreshold), l - uThreshold) / max(l, 1e-4);
  // Karis average: a spark a pixel wide, there one frame and gone the next, does not light a blob that flickers.
  float w = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
  ws += w;
  return c * w;
}
void main() {
  float ws = 0.0;
  vec3 c = tap(vUv, ws);
  c += tap(vUv - uTexel, ws);
  c += tap(vUv + uTexel, ws);
  c += tap(vUv + vec2(uTexel.x, -uTexel.y), ws);
  c += tap(vUv + vec2(-uTexel.x, uTexel.y), ws);
  gl_FragColor = vec4(c / ws, 1.0);
}`,JM=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb;
  c += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb;
  c += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb;
  c += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}`,e_=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = texture2D(tSrc, vUv + vec2(-o.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(0.0, o.y * 2.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(o.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  c += texture2D(tSrc, vUv + vec2(0.0, -o.y * 2.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  gl_FragColor = vec4(c / 12.0, 1.0);
}`,t_=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform vec2 uTexel;
uniform float uSharp;
uniform float uBloom;
uniform float uExposure;
uniform float uSat;
uniform float uContrast;
uniform vec3 uLift;
uniform vec3 uGain;
uniform float uVignette;
uniform vec2 uAspect;
varying vec2 vUv;
${u0}
vec3 tone(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 untone(vec3 c) { return c / max(1.0 - max(c.r, max(c.g, c.b)), 0.004); }
// Uchimura's curve (Gran Turismo's): a short toe, a straight middle where the palettes keep the colours they
// were chosen with, and a long shoulder that takes a lamp to white without a hard edge.
vec3 film(vec3 x) {
  const float a = 1.0, m = 0.18, l = 0.36, c = 1.12;
  const float l0 = (1.0 - m) * l / a, S0 = m + l0, S1 = m + a * l0, C2 = a / (1.0 - S1);
  vec3 w0 = 1.0 - smoothstep(0.0, m, x), w2 = step(m + l0, x), w1 = 1.0 - w0 - w2;
  return m * pow(max(x, 1e-6) / m, vec3(c)) * w0 + (m + a * (x - m)) * w1 + (1.0 - (1.0 - S1) * exp(-C2 * (x - S0))) * w2;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec3 c = clean(texture2D(tScene, vUv).rgb);
  if (uSharp > 0.0) {
    // Contrast-adaptive sharpening: what the average over frames softened, never past the neighbours' range.
    vec3 e = tone(c);
    vec3 n = tone(clean(texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb)), s = tone(clean(texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb));
    vec3 r = tone(clean(texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb)), l = tone(clean(texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb));
    vec3 lo = min(e, min(min(n, s), min(r, l))), hi = max(e, max(max(n, s), max(r, l)));
    vec3 k = sqrt(clamp(min(lo, 1.0 - hi) / max(hi, 1e-4), 0.0, 1.0)) * -uSharp;
    c = untone(clamp((e + (n + s + r + l) * k) / (1.0 + 4.0 * k), lo, hi));
  }
  c = (c + clean(texture2D(tBloom, vUv).rgb) * uBloom) * uExposure;
  // The curve by channel bleeds a bright orange to yellow; by its brightest channel it stays neon. Between.
  float pk = max(c.r, max(c.g, c.b));
  c = mix(film(c), c * (film(vec3(pk)).x / max(pk, 1e-5)), 0.45);
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  // The grade, on what is seen.
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(lum), c, uSat);
  c = (c - 0.4) * uContrast + 0.4;
  c *= mix(uLift, uGain, smoothstep(0.0, 0.8, lum));
  vec2 d = (vUv - 0.5) * uAspect;
  float v = smoothstep(0.35, 1.05, length(d));
  c *= 1.0 - uVignette * v * v;
  // Dither: the dark skies and hazes band at 8 bits without it.
  c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`,qm=Array.from({length:8},(r,e)=>{let t=n=>{let i=1,s=0;for(let o=e+1;o>0;o=Math.floor(o/n))s+=(i/=n)*(o%n);return s-.5};return[t(2),t(3)]}),n_=24,wc=class{constructor(e,t){A(this,"on");A(this,"lite",!1);A(this,"scale",1);A(this,"gl");A(this,"type");A(this,"target");A(this,"hist",[]);A(this,"mips",[]);A(this,"cam",new Fn(-1,1,1,-1,0,1));A(this,"quadScene",new vi);A(this,"quad");A(this,"temporal");A(this,"prefilter");A(this,"down");A(this,"up");A(this,"finish");A(this,"w",0);A(this,"h",0);A(this,"frame",0);A(this,"reset",!0);A(this,"still",0);A(this,"bloom",0);A(this,"now",new ge);A(this,"prev",new ge);A(this,"eye",new F);A(this,"eyeWas",new F);A(this,"t",new ge);A(this,"body",Array.from({length:rr},()=>new ge));A(this,"bodyWas",Array.from({length:rr},()=>new ge));A(this,"bodyOn",new Uint8Array(rr));A(this,"half",Array.from({length:rr},()=>new F(1,1,1)));this.gl=e,this.on=t;let n=e.getContext();this.type=n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")?ts:Wn,this.target=this.sceneTarget();let i=()=>new un(1,1,{type:this.type,depthBuffer:!1,stencilBuffer:!1,minFilter:$t,magFilter:$t});for(let h=0;h<h0;h++)this.mips.push(i());this.hist.push(i(),i());let s=(h,u,f=!1)=>new et({vertexShader:jM,fragmentShader:h,uniforms:u,depthTest:!1,depthWrite:!1,blending:f?rn:ni,transparent:f}),o=()=>({value:new Ce}),a=()=>({value:new F(1,1,1)}),l=()=>({value:new ge}),c=()=>({value:Array.from({length:rr},()=>new ge)});this.temporal=s(QM,{tCur:{value:null},tHist:{value:null},tDepth:{value:null},uIn:o(),uOut:o(),uJitter:o(),uInv:l(),uNow:l(),uPrev:l(),uReset:{value:1},uBox:c(),uMove:c()}),this.prefilter=s(KM,{tSrc:{value:null},uTexel:o(),uThreshold:{value:1}}),this.down=s(JM,{tSrc:{value:null},uTexel:o()}),this.up=s(e_,{tSrc:{value:null},uTexel:o()},!0),this.finish=s(t_,{tScene:{value:null},tBloom:{value:this.mips[0].texture},uTexel:o(),uSharp:{value:0},uBloom:{value:0},uExposure:{value:1},uSat:{value:1},uContrast:{value:1},uLift:a(),uGain:a(),uVignette:{value:0},uAspect:o()}),this.quad=new Je(new en(2,2),this.finish),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}sceneTarget(){let e=new un(1,1,{type:this.type,samples:this.on||this.lite?2:4,depthBuffer:!0,stencilBuffer:!1,minFilter:$t,magFilter:$t});return this.on&&(e.depthTexture=new wr(1,1,bi),e.depthTexture.minFilter=e.depthTexture.magFilter=Kt),e}get sceneTo(){return this.target}get effects(){return this.on}set effects(e){e!==this.on&&(this.on=e,this.target.depthTexture?.dispose(),this.target.dispose(),this.target=this.sceneTarget(),this.resize())}get settling(){return this.on&&this.still<n_}cut(){this.reset=!0,this.still=0}setLook(e){let t=this.finish.uniforms;this.bloom=e.bloom,t.uExposure.value=e.exposure,t.uSat.value=e.saturation,t.uContrast.value=e.contrast,t.uLift.value.set(...e.lift),t.uGain.value.set(...e.gain),t.uVignette.value=e.vignette,this.prefilter.uniforms.uThreshold.value=e.threshold}setScale(e,t=!1){e===this.scale&&t===this.lite||(this.scale=e,this.lite=t,this.target.depthTexture?.dispose(),this.target.dispose(),this.target=this.sceneTarget(),this.resize())}setSize(e,t){e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),!(e===this.w&&t===this.h)&&(this.w=e,this.h=t,this.resize())}get drawnHeight(){return this.target.height}resize(){let{w:e,h:t}=this;if(!e)return;let n=this.scale;this.target.setSize(Math.max(1,Math.round(e*n)),Math.max(1,Math.round(t*n)));for(let a of this.hist)a.setSize(e,t);let i=e,s=t;for(let a of this.mips)i=Math.max(1,Math.round(i/2)),s=Math.max(1,Math.round(s/2)),a.setSize(i,s);let o=e/t;this.finish.uniforms.uAspect.value.set(o>1?1:o,o>1?1/o:1).multiplyScalar(1.12),this.finish.uniforms.uTexel.value.set(1/e,1/t),this.cut()}setBody(e,t,n=1,i=1,s=1){let o=this.bodyOn[e];if(this.bodyWas[e].copy(this.body[e]),this.bodyOn[e]=t?1:0,!t)return;this.body[e].copy(t),this.half[e].set(n,i,s);let a=t.elements,l=this.bodyWas[e].elements;(!o||Math.abs(a[12]-l[12])+Math.abs(a[13]-l[13])+Math.abs(a[14]-l[14])>1200)&&this.bodyWas[e].copy(t)}pass(e,t){this.quad.material=e,this.gl.setRenderTarget(t),this.gl.render(this.quadScene,this.cam)}get turn(){return this.on?this.frame%8/8:0}render(e,t,n){let i=this.gl,s=i.autoClear;if(!this.on){i.setRenderTarget(this.target),i.render(e,t);let g=this.finish.uniforms;g.tScene.value=this.target.texture,g.uBloom.value=0,g.uSharp.value=0,i.autoClear=!1,this.pass(this.finish,null),i.autoClear=s;return}let o=this.temporal.uniforms,a=t.projectionMatrix;this.eye.setFromMatrixPosition(t.matrix),this.t.copy(t.matrix).setPosition(0,0,0).invert(),this.now.multiplyMatrices(a,this.t);let l=qm[this.frame%qm.length],c=l[0]/this.target.width,h=l[1]/this.target.height;a.elements[8]-=2*c,a.elements[9]-=2*h,t.projectionMatrixInverse.copy(a).invert(),o.uInv.value.multiplyMatrices(a,this.t).invert(),i.setRenderTarget(this.target),i.render(e,t),a.elements[8]+=2*c,a.elements[9]+=2*h,this.reset&&this.prev.copy(this.now),o.uPrev.value.copy(this.prev),this.reset||o.uPrev.value.multiply(this.t.makeTranslation(this.eye.x-this.eyeWas.x,this.eye.y-this.eyeWas.y,this.eye.z-this.eyeWas.z)),o.uNow.value.copy(this.now);for(let g=0;g<rr;g++){let m=o.uBox.value[g],w=o.uMove.value[g];if(!this.bodyOn[g]){m.makeScale(0,0,0).setPosition(9,9,9);continue}let b=this.half[g],v=this.t.copy(this.body[g]).invert();m.makeTranslation(this.eye.x,this.eye.y,this.eye.z).premultiply(v),w.copy(this.bodyWas[g]).multiply(m),w.premultiply(this.t.makeTranslation(-this.eye.x,-this.eye.y,-this.eye.z)),m.premultiply(this.t.makeScale(1/b.x,1/b.y,1/b.z))}i.autoClear=!1;let u=this.hist[this.frame&1];o.tCur.value=this.target.texture,o.tDepth.value=this.target.depthTexture,o.tHist.value=this.hist[1-(this.frame&1)].texture,o.uIn.value.set(this.target.width,this.target.height),o.uOut.value.set(this.w,this.h),o.uJitter.value.set(c,h),o.uReset.value=this.reset?1:0,this.pass(this.temporal,u),this.prev.copy(this.now),this.eyeWas.copy(this.eye),this.still=n||this.reset?0:this.still+1,this.reset=!1,this.frame++;let f=this.prefilter.uniforms;f.tSrc.value=u.texture,f.uTexel.value.set(1/this.w,1/this.h),this.pass(this.prefilter,this.mips[0]);let d=this.down.uniforms;for(let g=1;g<h0;g++){let m=this.mips[g-1];d.tSrc.value=m.texture,d.uTexel.value.set(1/m.width,1/m.height),this.pass(this.down,this.mips[g])}let p=this.up.uniforms;for(let g=h0-1;g>0;g--){let m=this.mips[g];p.tSrc.value=m.texture,p.uTexel.value.set(1/m.width,1/m.height),this.pass(this.up,this.mips[g-1])}let y=this.finish.uniforms;y.tScene.value=u.texture,y.uBloom.value=this.bloom,y.uSharp.value=.2,this.pass(this.finish,null),i.autoClear=s}compile(){let e=this.gl.getRenderTarget();for(let t of[this.temporal,this.prefilter,this.down,this.up,this.finish])this.quad.material=t,this.gl.setRenderTarget(t===this.finish?null:this.mips[0]),this.gl.compile(this.quadScene,this.cam);this.gl.setRenderTarget(e)}dispose(){this.target.depthTexture?.dispose(),this.target.dispose();for(let e of[...this.mips,...this.hist])e.dispose();for(let e of[this.temporal,this.prefilter,this.down,this.up,this.finish])e.dispose();this.quad.geometry.dispose()}};var f0=`
uniform vec3 uTop;
uniform vec3 uHor;
uniform vec3 uGlow;
uniform vec3 uSunDir;
uniform vec3 uSunCol;
uniform vec4 uSkyP; // x: clouds, y: stars, z: how far up the horizon's colour reaches
float skyH(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float skyN(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(skyH(i), skyH(i + vec2(1.0, 0.0)), f.x), mix(skyH(i + vec2(0.0, 1.0)), skyH(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 sky(vec3 d) {
  float h = max(d.y, 0.0);
  float s = max(dot(d, uSunDir), 0.0);
  vec3 c = mix(uHor, uTop, 1.0 - exp(-h / uSkyP.z));
  // Light gathered in the haze low down, and round the sun.
  c += uGlow * exp(-h * 7.0) + uSunCol * (0.05 * pow(s, 6.0) + 0.25 * pow(s, 90.0));
  if (uSkyP.x > 0.0) {
    vec2 p = d.xz / (h + 0.16) * 1.6;
    float n = 0.5 * skyN(p) + 0.27 * skyN(p * 2.3 + 7.0) + 0.15 * skyN(p * 5.1 + 3.0) + 0.08 * skyN(p * 11.0);
    float m = smoothstep(0.62 - 0.25 * uSkyP.x, 0.9, n) * smoothstep(0.02, 0.22, h);
    vec3 lit = uHor * 1.25 + uSunCol * (0.06 + 0.25 * pow(s, 4.0));
    c = mix(c, mix(lit, uTop * 0.7 + uHor * 0.3, smoothstep(0.7, 1.0, n)), m * 0.8);
  }
  if (uSkyP.y > 0.0) {
    vec3 a = abs(d);
    vec2 q = (a.y > a.x && a.y > a.z ? d.xz / a.y : a.x > a.z ? d.yz / a.x : d.xy / a.z) * 90.0;
    float r = skyH(floor(q) + 11.0);
    float st = step(0.965, r) * exp(-dot(fract(q) - 0.5, fract(q) - 0.5) * 60.0);
    c += vec3(0.7, 0.8, 1.0) * st * (r - 0.96) * 14.0 * uSkyP.y * smoothstep(0.05, 0.4, h);
  }
  return c;
}
`;function $m(r){return{uTop:{value:new ae},uHor:{value:new ae},uGlow:{value:new ae},uSunDir:{value:r},uSunCol:{value:new ae},uSkyP:{value:new ht}}}function Ym(r,e){let t=e.sky;r.uTop.value.set(t.top),r.uHor.value.set(t.horizon),r.uGlow.value.set(t.glow).multiplyScalar(t.glowK),r.uSunCol.value.set(e.light.key).multiplyScalar(t.sun),r.uSkyP.value.set(t.clouds,t.stars,t.reach,0)}var i_=`
varying vec3 vD;
void main() {
  vD = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`;function Zm(r){let e=new Je(new Zi(1e3,32,16),new et({vertexShader:i_,fragmentShader:`varying vec3 vD;
${f0}
void main() { gl_FragColor = vec4(sky(normalize(vD)), 1.0); }`,uniforms:r,side:cn,depthWrite:!1,depthFunc:vr}));return e.frustumCulled=!1,e.renderOrder=4,e}var as=(r,e=1)=>new ae(r).multiplyScalar(e),r_=`
varying vec3 vD;
void main() {
  vD = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,s_=`
uniform vec3 uTurf;
uniform vec3 uSeats;
uniform vec3 uLed0;
uniform vec3 uLed1;
uniform float uRise;
varying vec3 vD;
${f0}
void main() {
  vec3 d = normalize(vD);
  vec3 led = d.z < 0.0 ? uLed0 : uLed1;
  if (d.y < -0.05) {
    // The pitch: brighter below, falling off toward the walls.
    gl_FragColor = vec4(uTurf * (0.55 + 0.45 * min(1.0, -d.y * 2.0)), 1.0);
    return;
  }
  vec3 c = sky(d);
  // The stands stand behind the goals and, by arena, along the sides; speckled with their crowd.
  float a = atan(d.x, d.z);
  float top = uRise * (0.75 + 0.25 * abs(cos(a)));
  vec3 s = uSeats * (0.55 + 0.9 * skyH(floor(vec2(a * 60.0, d.y * 90.0))));
  s = mix(s, led, step(abs(d.y - 0.02), 0.011) + 0.7 * step(abs(d.y - top * 0.55), 0.007));
  gl_FragColor = vec4(mix(s, c, smoothstep(top - 0.01, top + 0.01, d.y)), 1.0);
}
`;function o_(r,e){let t=new vi,n=r.light,i=r.ground.day??0,s=r.stands.ledTeam?r.haze.colors:r.stands.led,o=new Je(new Zi(90,48,24),new et({vertexShader:r_,fragmentShader:s_,uniforms:{...e,uTurf:{value:as(r.floor.base,i?1:.9)},uSeats:{value:as(r.stands.seat,.5*r.stands.lit).add(as(r.stands.crowd[1],.5*r.stands.lit))},uLed0:{value:as(s[0],i?.4:1.1)},uLed1:{value:as(s[1],i?.4:1.1)},uRise:{value:r.stands.layout==="ring"?.42:r.stands.layout==="none"?.04:.2}},side:cn,depthWrite:!1}));t.add(o);let a=(l,c,h,u,f,d)=>{let p=new Je(new en(c,h),new Pt({color:l,side:It}));p.position.set(u,f,d),p.lookAt(0,0,0),t.add(p)};if(i)a(as(n.key,90),7,7,-32,72,-22);else for(let l=0;l<10;l++){let c=(l+.5)/10*Math.PI*2;for(let h=-1;h<=1;h++){let u=c+h*.075;a(as(n.key,15*n.keyI),3.6,3.2,Math.sin(u)*66,45,Math.cos(u)*66)}}return t}var a_=`
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_TEXEL_WIDTH ${1/768}
#define CUBEUV_TEXEL_HEIGHT ${1/1024}
#define CUBEUV_MAX_MIP 8.0
uniform sampler2D tEnv;
#include <cube_uv_reflection_fragment>
void main() {
  int i = int(gl_FragCoord.x);
  vec3 d = i == 0 ? vec3(1.0, 0.0, 0.0) : i == 1 ? vec3(-1.0, 0.0, 0.0) : i == 2 ? vec3(0.0, 1.0, 0.0)
    : i == 3 ? vec3(0.0, -1.0, 0.0) : i == 4 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 0.0, -1.0);
  gl_FragColor = vec4(textureCubeUV(tEnv, d, 1.0).rgb, 1.0);
}
`,jm=r=>r.traverse(e=>{let t=e;t.isMesh&&(t.geometry.dispose(),t.material.dispose())});function Qm(r,e,t){let n=r.getRenderTarget(),i=new to(r),s=o_(e,t),o=i.fromScene(s,.01);i.dispose(),jm(s);let a=new Float32Array(24),l=new un(6,1,{type:Gn,depthBuffer:!1}),c=new vi,h=new Je(new en(2,2),new et({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:a_,uniforms:{tEnv:{value:o.texture}},depthTest:!1}));if(h.frustumCulled=!1,c.add(h),r.setRenderTarget(l),r.render(c,new Fn(-1,1,1,-1,0,1)),r.readRenderTargetPixels(l,0,0,6,1,a),r.setRenderTarget(n),l.dispose(),jm(c),!(a[9]>0))for(let u=0;u<6;u++)a.fill([.5,.5,1,.25,.5,.5][u],u*4,u*4+3);return{target:o,probe:a}}var l_=512,c_=`
uniform vec2 uSize;
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// Value noise that repeats every n cells.
float tn(vec2 p, float n) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(mod(i, n)), h1(mod(i + vec2(1.0, 0.0), n)), f.x), mix(h1(mod(i + vec2(0.0, 1.0), n)), h1(mod(i + 1.0, n)), f.x), f.y);
}
float fbm(vec2 u, float n) { return 0.5 * tn(u * n, n) + 0.3 * tn(u * n * 2.0, n * 2.0) + 0.2 * tn(u * n * 4.0, n * 4.0); }
#if KIND == 0
// Mown turf: a dense pile of fine blades, combed one way with some disorder, in soft tufts. (Long blades lying
// every way read as scratches on the pitch, Miguel 23/12.)
float height(vec2 u) {
  float n = 96.0, best = 0.0;
  vec2 p = u * n, c = floor(p);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) for (int k = 0; k < 2; k++) {
    vec2 id = c + vec2(float(x), float(y));
    vec2 m = mod(id, n) + float(k) * 131.0;
    float a = 1.5708 + (h1(m) - 0.5) * 1.9;
    vec2 d = vec2(cos(a), sin(a));
    vec2 q = p - id - vec2(h1(m + 3.1), h1(m + 7.7));
    float t = clamp(dot(q, d) / 0.8, 0.0, 1.0);
    float w = length(q - d * t * 0.8) / (0.3 * (1.1 - t));
    best = max(best, (0.5 + 0.5 * h1(m + 1.7)) * (0.35 + 0.65 * t) * (1.0 - smoothstep(0.2, 1.0, w)));
  }
  return best * (0.72 + 0.28 * tn(u * 24.0, 24.0));
}
const float BUMP = 3.0; const float R0 = 0.95; const float R1 = 0.7;
#elif KIND == 1
// Power-floated concrete, sealed: no grit, only the faint clouds the trowel leaves.
float height(vec2 u) { return 0.8 * fbm(u, 5.0) + 0.2 * fbm(u + 0.37, 24.0); }
const float BUMP = 0.35; const float R0 = 0.34; const float R1 = 0.18;
#elif KIND == 2
// Satin steel: brushed finely along its length (x), a few faint smudges in the shine.
float height(vec2 u) { return 0.5 * tn(u * vec2(6.0, 256.0), 256.0) + 0.5 * fbm(u, 4.0); }
const float BUMP = 0.22; const float R0 = 0.46; const float R1 = 0.3;
#elif KIND == 3
// Stone and concrete: a rough face with pits.
float height(vec2 u) { float f = fbm(u, 10.0); return f - 0.35 * smoothstep(0.62, 0.8, tn(u * 44.0, 44.0)) + 0.2 * tn(u * 128.0, 128.0); }
const float BUMP = 3.0; const float R0 = 0.95; const float R1 = 0.66;
#else
// Car paint under the clear coat: metal flakes, each tipped its own way, on a faint orange peel.
float height(vec2 u) { return 0.75 * tn(u * 256.0, 256.0) + 0.25 * fbm(u, 24.0); }
const float BUMP = 1.6; const float R0 = 0.52; const float R1 = 0.34;
#endif
void main() {
  vec2 u = gl_FragCoord.xy / uSize;
  vec2 e = 1.0 / uSize;
  float h = height(u);
  vec2 g = vec2(height(u + vec2(e.x, 0.0)) - h, height(u + vec2(0.0, e.y)) - h) * BUMP;
  vec3 n = normalize(vec3(-g, 1.0));
  float r = mix(R0, R1, clamp(h, 0.0, 1.0));
#ifdef ORM
  gl_FragColor = vec4(n * 0.5 + 0.5, 1.0);
#else
  gl_FragColor = vec4(n.xy * 0.5 + 0.5, r, clamp(h, 0.0, 1.0));
#endif
}
`;function Km(r){let e=new vi,t=new Je(new en(2,2));t.frustumCulled=!1,e.add(t);let n=new Fn(-1,1,1,-1,0,1),i=r.getRenderTarget(),s=[],o=(l,c=!1,h=l_)=>{let u=new un(h,h,{depthBuffer:!1,generateMipmaps:!0,minFilter:ei,magFilter:$t,wrapS:Ri,wrapT:Ri,anisotropy:8}),f=new et({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`#define KIND ${l}
${c?`#define ORM
`:""}${c_}`,uniforms:{uSize:{value:new Ce(h,h)}},depthTest:!1,blending:ni});return t.material=f,r.setRenderTarget(u),r.render(e,n),f.dispose(),s.push(u),u.texture},a={grass:o(0,!1,1024),concrete:o(1),steel:o(2),stone:o(3),paint:o(4,!0),dispose:()=>s.forEach(l=>l.dispose())};return r.setRenderTarget(i),t.geometry.dispose(),a}var d0=se.sideX,ua=se.backY,p0=se.goalDepth,Ot=r=>{let e=parseInt(r.slice(1),16);return new F((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)};function eg(r){let e=r>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ls=r=>r.toFixed(1),cs=150;function h_(r,e,t=cs){let n=Math.abs(r),i=Math.abs(e);return n<se.goalHalfW+t&&i<ua+p0+t?!0:n<d0+t&&i<ua+t&&n+i<se.cornerSum+t*Math.SQRT2}var u_=(()=>{let r=[],e=33*Math.PI/180;for(let t of[.35,1])for(let n=-3600;n<=3600;n+=600){let i=Math.abs(n)/3600,s=i*i*(3-2*i)*t;for(let o of[-4096,0,4096]){let a=350-400*s+o*.08,l=n*.78*Math.max(.45,t),c=28500-3200*s;r.push([a-c*Math.cos(e),l*.92,c*Math.sin(e)])}}return r})(),_c=!1;function m0(r){_c=r}var Nn=()=>_c;function _i(r,e,t,n){if(t<=0||_c)return!1;let i=n??cs;if(r>d0+i||Math.abs(e)>ua+p0+i)return!1;for(let[s,o,a]of u_){if(t>=a-1)continue;let l=a/(a-t);if(h_(s+(r-s)*l,o+(e-o)*l,n))return!0}return!1}var hs=`
uniform vec3 uCam;
bool hidesArena(vec3 p) {
  vec3 d = p - uCam;
  if (d.y >= -1.0) return false;
  float t = -uCam.y / d.y;
  if (t <= 1.0) return false;
  vec2 h = abs((uCam + d * t).xz);
  if (h.x < ${ls(se.goalHalfW+cs)} && h.y < ${ls(ua+p0+cs)}) return true;
  return h.x < ${ls(d0+cs)} && h.y < ${ls(ua+cs)} && h.x + h.y < ${ls(se.cornerSum+cs*Math.SQRT2)};
}
`,f_=6200,Jm=15e3,d_=1e3,Mc=class{constructor(){A(this,"parts",[]);A(this,"pending",null);A(this,"kept",new Set);A(this,"col",new ae)}piece(e){this.pending=[],e();let t=this.pending;this.pending=null;let n=t.some(i=>{i.computeBoundingBox();let s=i.boundingBox;for(let o of[s.min.x,s.max.x])for(let a of[s.min.z,s.max.z])for(let l of[s.min.y,s.max.y])if(_i(o,a,l))return!0;return!1});if(n)for(let i of t)i.dispose();else this.parts.push(...t);return!n}keep(e){let t=this.parts.length;e();for(let n=t;n<this.parts.length;n++)this.kept.add(this.parts[n])}add(e,t,n,i,s,o=0,a=0,l=0,c){let h=e;e.index&&(h=e.toNonIndexed(),e.dispose()),a&&h.rotateY(a),h.translate(t,i,n);let u=h.getAttribute("position").count,f=new Float32Array(u*3),d=Ot(s);for(let p=0;p<u;p++){let y=l&&c?1+(c()-.5)*l:1;(p%3===0||!l)&&this.col.setRGB(d.x*y,d.y*y,d.z*y),f[p*3]=this.col.r,f[p*3+1]=this.col.g,f[p*3+2]=this.col.b}h.setAttribute("aCol",new He(f,3)),h.setAttribute("aGlow",new He(new Float32Array(u).fill(o),1)),h.getAttribute("aU")||h.setAttribute("aU",new He(new Float32Array(u),1)),h.getAttribute("aV")||h.setAttribute("aV",new He(new Float32Array(u),1)),h.deleteAttribute("uv"),h.getAttribute("normal")||h.computeVertexNormals(),(this.pending??this.parts).push(h)}clear(){let t=[];for(let n of this.parts){if(this.kept.has(n)){t.push(n);continue}let i=n.getAttribute("position").array;n.computeBoundingBox();let s=n.boundingBox;if(Math.hypot(Math.max(s.min.x,-s.max.x,0),Math.max(s.min.z,-s.max.z,0))>Jm){n.dispose();continue}let o=Math.max(s.max.x-s.min.x,s.max.z-s.min.z)>5e3,a=f=>{if(!o)return 0;let d=i[f]+i[f+3]+i[f+6],p=i[f+2]+i[f+5]+i[f+8];return Math.floor((Math.atan2(p,d)/(2*Math.PI)+1)%1*120)},l=s.max.y>2600?d_:void 0,c=new Set;for(let f=0;f<i.length;f+=9){let d=a(f);if(!c.has(d)){for(let p=f;p<f+9;p+=3)if(i[p+1]>f_||_i(i[p],i[p+2],i[p+1],l)){c.add(d);break}}}if(!c.size&&!o){t.push(n);continue}let h=c.size>0&&l?-1200:-1/0,u=[];for(let f=0;f<i.length;f+=9)!c.has(a(f))&&i[f]>h&&Math.hypot(i[f],i[f+2])<Jm&&u.push(f/3,f/3+1,f/3+2);u.length&&(n.setIndex(u),t.push(n.toNonIndexed())),n.dispose()}this.parts.length=0,this.parts.push(...t)}geometry(){if(_c||this.clear(),!this.parts.length)return null;let e=Zl(this.parts,!1);for(let t of this.parts)t.dispose();return e}},Mn=(r,e,t)=>new Ln(r,t,e).translate(0,t/2,0),pe={lit:0,glow:2,arcade:3,led:6,tower:7,sign:8,screen:9,rock:10,cloth:11,stone:12,tiles:13,leaves:14,lamps:15,girder:16,water:17,metal:18},J=class{constructor(){A(this,"pos",[]);A(this,"nor",[]);A(this,"u",[]);A(this,"v",[])}get empty(){return this.pos.length===0}tri(e,t,n,i=[0,0,0,0,0,0]){let s=t[0]-e[0],o=t[1]-e[1],a=t[2]-e[2],l=n[0]-e[0],c=n[1]-e[1],h=n[2]-e[2],u=a*c-o*h,f=o*l-s*c,d=s*h-a*l,p=Math.hypot(u,d,f);if(!(p<1e-6)){u/=p,d/=p,f/=p;for(let y of[e,t,n])this.pos.push(y[0],y[2],y[1]),this.nor.push(u,f,d);this.u.push(i[0],i[2],i[4]),this.v.push(i[1],i[3],i[5])}}quad(e,t,n,i,s=[0,0,0,0,0,0,0,0]){this.tri(e,t,n,s.slice(0,6)),this.tri(e,n,i,[s[0],s[1],s[4],s[5],s[6],s[7]])}block(e,t,n,i,s,o,a=0){let l=Math.cos(a),c=Math.sin(a),h=(d,p,y)=>[e+(d*i*l-p*s*c)/2,t+(d*i*c+p*s*l)/2,y],u=[[-1,-1,i],[1,-1,s],[1,1,i],[-1,1,s]],f=0;for(let d=0;d<4;d++){let[p,y,g]=u[d],[m,w]=u[(d+1)%4];this.quad(h(p,y,n),h(m,w,n),h(m,w,n+o),h(p,y,n+o),[f,0,f+g,0,f+g,o,f,o]),f+=g}this.quad(h(-1,-1,n+o),h(1,-1,n+o),h(1,1,n+o),h(-1,1,n+o))}bar(e,t,n){let i=new F(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),s=Math.abs(i.z)>.95?new F(1,0,0):new F(0,0,1).cross(i).normalize(),o=i.clone().cross(s),a=(c,h,u)=>[c[0]+(s.x*h+o.x*u)*n/2,c[1]+(s.y*h+o.y*u)*n/2,c[2]+(s.z*h+o.z*u)*n/2],l=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let[h,u]=[l[c],l[(c+1)%4]];this.quad(a(e,h[0],h[1]),a(t,h[0],h[1]),a(t,u[0],u[1]),a(e,u[0],u[1]))}}girder(e,t,n){let i=new F(t[0]-e[0],t[1]-e[1],t[2]-e[2]),s=i.length()/n;i.normalize();let o=Math.abs(i.z)>.95?new F(1,0,0):new F(0,0,1).cross(i).normalize(),a=i.clone().cross(o),l=(h,u,f)=>[h[0]+(o.x*u+a.x*f)*n/2,h[1]+(o.y*u+a.y*f)*n/2,h[2]+(o.z*u+a.z*f)*n/2],c=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let h=0;h<4;h++){let[u,f]=[c[h],c[(h+1)%4]];this.quad(l(e,u[0],u[1]),l(t,u[0],u[1]),l(t,f[0],f[1]),l(e,f[0],f[1]),[0,0,s,0,s,1,0,1])}}turned(e,t,n,i){for(let s=0;s<i;s++){let o=s/i*Math.PI*2,a=(s+1)/i*Math.PI*2,l=Math.max(...n.map(c=>c[0]))*(a-o);for(let c=0;c<n.length-1;c++){let[h,u]=n[c],[f,d]=n[c+1];this.quad([e+h*Math.cos(o),t+h*Math.sin(o),u],[e+h*Math.cos(a),t+h*Math.sin(a),u],[e+f*Math.cos(a),t+f*Math.sin(a),d],[e+f*Math.cos(o),t+f*Math.sin(o),d],[s*l,u,(s+1)*l,u,(s+1)*l,d,s*l,d])}}}geometry(){let e=new dt;return e.setAttribute("position",new Ne(this.pos,3)),e.setAttribute("normal",new Ne(this.nor,3)),e.setAttribute("aU",new Ne(this.u,1)),e.setAttribute("aV",new Ne(this.v,1)),e}};var tg=se.backY,ng=se.goalDepth,Ee=(r,e,t)=>r+(e-r)*t,pa=r=>{let e=Math.min(1,Math.max(0,r));return e*e*(3-2*e)};function y0(r){let e=r[0],t=r[r.length-1],n=Math.abs(e.y),i=n+(t.u-e.u)/2*.94;return s=>pa((n+Math.min(s.u-e.u,t.u-s.u)-900)/(i-900))}function b0(r,e=2600,t=200){let n=r[0].u,i=r[r.length-1].u,s=l=>{let c=1;for(;c<r.length-1&&r[c].u<l;)c++;let h=r[c-1],u=r[c],f=(l-h.u)/(u.u-h.u||1);return{x:Ee(h.x,u.x,f),y:Ee(h.y,u.y,f),nx:Ee(h.nx,u.nx,f),ny:Ee(h.ny,u.ny,f),u:l}},o=Math.ceil((i-n)/t),a=[];for(let l=0;l<=o;l++){let c=n+(i-n)*l/o,h=Math.min(e,c-n,i-c),u={x:0,y:0,nx:0,ny:0},f=0;for(let p=-8;p<=8;p++){let y=s(c+h*p/8),g=1-(Math.abs(p)/9)**2;u.x+=y.x*g,u.y+=y.y*g,u.nx+=y.nx*g,u.ny+=y.ny*g,f+=g}let d=Math.hypot(u.nx,u.ny)||1;a.push({x:u.x/f,y:u.y/f,nx:u.nx/d,ny:u.ny/d,u:c})}return a}var Sc=class{constructor(){A(this,"pos",[]);A(this,"at",[]);A(this,"col",[])}add(e,t,n,i,s,o,a,l=[0,0]){for(let h=n;h<=n+i;h+=300)if(_i(e,t,h))return;let c=[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]];for(let[h,u]of c)this.pos.push(e+l[0]*u,n+i*u,t+l[1]*u),this.at.push(h*s,u),this.col.push(o.x*a,o.y*a,o.z*a)}mesh(e){if(!this.pos.length)return null;let t=new dt;t.setAttribute("position",new Ne(this.pos,3)),t.setAttribute("aAt",new Ne(this.at,2)),t.setAttribute("aCol",new Ne(this.col,3));let n=new Je(t,new et({vertexShader:`
attribute vec2 aAt;
attribute vec3 aCol;
varying vec2 vAt;
varying vec3 vC;
varying vec3 vP;
void main() {
  vec2 d = normalize(cameraPosition.xz - position.xz + vec2(1e-3));
  vec3 p = position + vec3(-d.y, 0.0, d.x) * aAt.x * (1.0 + 0.5 * aAt.y);
  vAt = vec2(sign(aAt.x), aAt.y);
  vC = aCol;
  vP = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,fragmentShader:`
varying vec2 vAt;
varying vec3 vC;
varying vec3 vP;
${hs}
void main() {
  if (hidesArena(vP)) discard;
  float s = vAt.x * vAt.x;
  float a = (0.35 * exp(-s * 4.0) + 0.65 * exp(-s * 26.0)) * (1.0 - s) * pow(1.0 - vAt.y, 1.6) * smoothstep(0.0, 0.015, vAt.y);
  gl_FragColor = vec4(vC * vC * a * 1.5, 1.0);
}`,uniforms:{uCam:e},transparent:!0,depthWrite:!1,blending:rn,side:It}));return n.frustumCulled=!1,n.renderOrder=4,n}};function fs(r,e){let t=r.length-1,n=r[t].u,i=0;for(;i<t&&!(e(r[i])&&!e(r[(i+t-1)%t]));)i++;let s=[];for(let o=0;o<t;o++){let a=r[(i+o)%t];if(!e(a))break;s.push(i+o>=t?{...a,u:a.u+n}:a)}return s}var Le=(r,e,t)=>[r.x+r.nx*e,r.y+r.ny*e,t];function _n(r,e,t,n=!1){let i=e.map(t),s=i[0].length;for(let o=0;o<e.length-1;o++){let a=0;for(let l=0;l<(n?s:s-1);l++){let c=i[o][l],h=i[o+1][l],u=i[o+1][(l+1)%s],f=i[o][(l+1)%s],d=Math.hypot(f[0]-c[0],f[1]-c[1]);r.quad(Le(e[o],c[0],c[1]),Le(e[o+1],h[0],h[1]),Le(e[o+1],u[0],u[1]),Le(e[o],f[0],f[1]),[e[o].u,a,e[o+1].u,a,e[o+1].u,a+d,e[o].u,a+d]),a+=d}}}function Sn(r,e,t=e/2){let n=[],i=r[0].u+t;for(let s=1;s<r.length;s++)for(;r[s].u>=i;){let o=r[s-1],a=r[s],l=(i-o.u)/(a.u-o.u||1);n.push({x:Ee(o.x,a.x,l),y:Ee(o.y,a.y,l),nx:Ee(o.nx,a.nx,l),ny:Ee(o.ny,a.ny,l),u:i}),i+=e}return n}function Ii(r){let e=t=>{let n=Math.sin(t*127.1+r*311.7)*43758.5453;return n-Math.floor(n)};return t=>{let n=Math.floor(t);return Ee(e(n),e(n+1),pa(t-n))}}function Tc(r,e){let t=new J,n=Ii(e.seed),i=Ii(e.seed+3),s=Ii(e.seed+7),o=6,a=e.from??0,l=e.to??Math.PI*2,c=e.from===void 0,h=[];for(let u=0;u<=e.steps;u++){let f=c?u%e.steps:u,d=Ee(a,l,u/e.steps),p=e.height(d);h.push(Array.from({length:o},(y,g)=>{let m=g/(o-1),w=Ee(e.near,e.far,m)*(1+.05*(n(f*.7+g*5)-.5)),b=i(f*.9+g*11)-.5+.5*(s(f*1.9+g*17)-.5),v=g===0?-40:Math.max(-40,p*Math.pow(m,1.25)+b*e.rough*m*Math.min(1,p/(e.rough+1)));return[Math.cos(d)*w,Math.sin(d)*w,v]}))}for(let u=0;u<e.steps;u++)for(let f=0;f<o-1;f++){let d=e.green;t.quad(h[u][f],h[u+1][f],h[u+1][f+1],h[u][f+1],[d,0,d,0,d,0,d,0])}r.props.add(t.geometry(),0,0,0,e.color,pe.rock)}function p_(r,e,t,n=-150){for(let i of Sn(r.ring,e))Math.abs(i.y)<500||Math.abs(i.x)<1500||r.props.piece(()=>{let s=new J,[o,a]=Le(i,n,0);s.block(o,a,0,22,22,t),r.props.add(s.geometry(),0,0,0,"#8d95a3");let l=new J,c=-i.ny,h=i.nx,u=130;l.quad([o,a,t-10],[o+c*u,a+h*u,t-60],[o+c*u*.8,a+h*u*.8,t*.28],[o,a,t*.24],[0,0,0,1,0,1,0,0]),r.props.add(l.geometry(),0,0,0,ot[i.y<0?0:1],pe.cloth)})}function ig(r,e,t,n,i){for(let[s,o]of e){let a=Math.hypot(s,o*.4)||1,l=-s/a,c=-o*.4/a,h=-c,u=l;r.props.piece(()=>{let d=new J;d.turned(s,o,[[46,0],[38,120],[24,t]],6),d.bar([s-h*330,o-u*330,t],[s+h*330,o+u*330,t],34),r.props.add(d.geometry(),0,0,0,"#3b414c");let p=new J,y=new J;for(let g of[-1.5,-.5,.5,1.5]){let m=s+h*g*200+l*30,w=o+u*g*200+c*30,b=(v,M,x)=>[m+h*v*74+l*(x+M*26),w+u*v*74+c*(x+M*26),t+70+M*62];p.quad(b(-1,-1,0),b(1,-1,0),b(1,1,0),b(-1,1,0)),y.quad(b(-1.15,-1.15,-14),b(1.15,-1.15,-14),b(1.15,1.15,-14),b(-1.15,1.15,-14))}r.props.add(p.geometry(),0,0,0,n,pe.glow),r.props.add(y.geometry(),0,0,0,"#1a1d24")})&&r.halos.push([s+l*80,t+70,o+c*80,i])}}function g0(r,e,t,n,i){if(!Nn())return;let s=new J,o=Math.cos(i),a=Math.sin(i),l=(h,u)=>[e+o*h,t+a*h,u];s.girder([e,t,0],[e,t,n],230),s.girder(l(-1900,n+180),l(6200,n+180),210),r.props.add(s.geometry(),0,0,0,"#dfa52a",pe.girder);let c=new J;c.bar([e,t,n],[e,t,n+1300],120);for(let h of[-1800,2600,5400])c.bar([e,t,n+1300],l(h,n+280),34);c.block(l(-1650,0)[0],l(-1650,0)[1],n-260,700,420,460,i),c.block(l(200,0)[0],l(200,0)[1],n-130,330,330,320,i),c.bar(l(4300,n+100),l(4300,n-1900),22),c.block(l(4300,0)[0],l(4300,0)[1],n-2060,130,130,170,i),r.props.add(c.geometry(),0,0,0,"#3a3429"),ds(r,e,t,n+1330),ds(r,l(6200,0)[0],l(6200,0)[1],n+320)}function ds(r,e,t,n,i=90){let s=new J;s.block(e,t,n,i,i,i),r.props.add(s.geometry(),0,0,0,"#ff4a3a",pe.glow)}function m_(r,e,t,n,i,s,o,a){let l=new J,c=r.rand,h=c();if(h<.3)l.block(e,t,0,n,i,s,o);else if(h<.72){let u=.55+.25*c();l.block(e,t,0,n,i,s*u,o),l.block(e,t,s*u,n*.72,i*.72,s*(1-u),o)}else l.block(e,t,0,n,i,s*.5,o),l.block(e,t,s*.5,n*.82,i*.82,s*.3,o),l.block(e,t,s*.8,n*.55,i*.55,s*.2,o);if(r.props.add(l.geometry(),0,0,0,a,pe.tower),s>6500){let u=new J;u.block(e,t,s,n*.18,n*.18,260,o),u.bar([e,t,s+200],[e,t,s*1.1+500],70),r.props.add(u.geometry(),0,0,0,"#22252e"),c()<.7&&ds(r,e,t,s*1.1+500,130)}}function ma(r,e,t,n,i,s,o){let a=r.rand,l=new J;l.turned(e,t,[[48*n,0],[30*n,160*n],[24*n,420*n]],5);let c=new Yn(1,1);for(let h=0;h<s;h++){let u=h/s*6.283+a(),f=h===0?0:o*n*(.6+.6*a()),d=(560+200*a()+(h===0?170:0))*n,p=e+Math.cos(u)*f,y=t+Math.sin(u)*f;h&&l.bar([e,t,330*n],[p,y,d],24*n);let g=(230+130*a())*n;r.props.add(c.clone().scale(g,g*.62,g),p,y,d,i,pe.leaves,0,.1,a)}c.dispose(),r.props.add(l.geometry(),0,0,0,"#40302a")}function Ec(r,e){let t=r.rand,n=Ii(5+e.n),i=[];for(let s=0;s<e.n;s++){let o=(s+t()*.8)/e.n*Math.PI*2;if(e.keep&&!e.keep(o))continue;let a=Ee(e.near,e.far,t()),l=Math.cos(o)*a*.9,c=Math.sin(o)*a*1.1,h=e.wide*(.7+.7*t());if(i.some(([f,d,p])=>Math.hypot(f-l,d-c)<(p+h)*.62))continue;i.push([l,c,h]);let u=Ee(e.low,e.high,Math.pow(n(o*2.2)*.65+t()*.35,1.7));m_(r,l,c,h,h*(.7+.5*t()),u,Math.round(t()*3)*.21+o,e.colors[Math.floor(t()*e.colors.length)])}}function fa(r,e,t,n,i,s,o,a,l=!1){if(!Nn()&&e<-1500)return;let c=Math.hypot(e,t*.6)||1,h=-e/c,u=-t*.6/c,f=-u,d=h,p=(M,x,_=0)=>[e+f*M*i/2+h*_,t+d*M*i/2+u*_,x],y=new J;if(y.quad(p(-1.05,n-30),p(1.05,n-30),p(1.05,n+s+30),p(-1.05,n+s+30)),l)for(let M of[-.8,.8])y.bar(p(M,0),p(M,n),50);r.props.add(y.geometry(),0,0,0,"#0d0f16");let g=new J,[m,w]=a??[i,s];a?g.quad(p(-1,n,24),p(1,n,24),p(1,n+s,24),p(-1,n+s,24),[0,0,m,0,m,w,0,w]):g.quad(p(-1,n,24),p(1,n,24),p(1,n+s,24),p(-1,n+s,24),[-m/2,-w/2,m/2,-w/2,m/2,w/2,-m/2,w/2]),r.props.add(g.geometry(),0,0,0,o,a?pe.sign:pe.screen);let b=new J,v=[p(-1.03,n-18,26),p(1.03,n-18,26),p(1.03,n+s+18,26),p(-1.03,n+s+18,26)];for(let M=0;M<4;M++)b.bar(v[M],v[(M+1)%4],16);r.props.add(b.geometry(),0,0,0,o,pe.glow)}function g_(r,e,t){let n=a=>{let l=r.scale(Math.abs(a.y)),c=r.depth*l+260,h=r.top*l;return{back:c,lip:c-t.over,hb:h+180,hl:h+180+t.rise}},i=new J;_n(i,e,a=>{let l=n(a);return[[l.lip,l.hl],[l.back,l.hb],[l.back,l.hb+130],[l.lip,l.hl+130]]},!0),r.props.add(i.geometry(),0,0,0,t.color);let s=new J;for(let a of Sn(e,1050)){let l=n(a),c=(l.back-l.lip)/300;s.quad(Le(a,l.lip,l.hl-40),Le(a,l.back,l.hb-t.under),Le(a,l.back,l.hb),Le(a,l.lip,l.hl),[0,0,c,0,c,1,0,1])}_n(s,e,a=>{let l=n(a);return[[l.lip+90,l.hl-250],[l.lip+90,l.hl]]}),r.props.add(y_(s.geometry(),1/250,1/250),0,0,0,"#2b303a",pe.girder);let o=new J;_n(o,e,a=>{let l=n(a);return[[l.lip+40,l.hl-230],[l.lip-60,l.hl+10]]}),r.props.add(o.geometry(),0,0,0,t.lamp,pe.lamps);for(let a of Sn(e,1900)){let l=n(a),[c,h,u]=Le(a,l.lip-60,l.hl-110);r.halos.push([c,u,h,620])}}function y_(r,e,t){let n=r.getAttribute("aU"),i=r.getAttribute("aV");for(let s=0;s<n.count;s+=3)if(!(Math.max(i.getX(s),i.getX(s+1),i.getX(s+2))<=1))for(let o=s;o<s+3;o++)n.setX(o,n.getX(o)*e),i.setX(o,i.getX(o)*t);return r}function b_(r,e,t,n,i,s,o,a){let l=a.map(()=>new J);Sn(e,i).forEach((c,h)=>{let[u,f]=Le(c,t,0),d=-c.ny*s/2,p=c.nx*s/2,y=n(c);l[(h*5+(h>>2))%a.length].quad([u-d,f-p,y],[u+d,f+p,y],[u+d,f+p,y-o],[u-d,f-p,y-o],[0,0,0,0,0,1,0,1])}),l.forEach((c,h)=>{c.empty||r.props.add(c.geometry(),0,0,0,a[h],pe.cloth)})}var v_=["#c8473f","#e9e4d8","#3f6fb5","#e0b13e","#3f8f5c","#d9743a","#7a5aa0"];function x_(r){for(let n of[-1,1]){let i=fs(r.ring,s=>s.x*n>0&&Math.abs(s.y)<5e3);g_(r,i,{over:3300,rise:520,color:"#1b2029",lamp:"#fff0d2",under:620}),b_(r,i,r.depth-2750,()=>r.top+330,430,250,160,v_)}let e=(n,i,s)=>Math.exp(-(((n-i)/s)**2)),t=Ii(41);Tc(r,{near:14500,far:23500,steps:190,rough:2200,color:"#3a3037",green:.05,seed:12,height:n=>1500+(8600*e(n,1.66,.3)+5200*e(n,1.05,.2)+8e3*e(n,4.62,.3)+5600*e(n,5.3,.22))*(.66+.5*t(n*9)+.2*t(n*23+5))+1900*t(n*7+2)})}function w_(r,e,t,n){let i=r.ring.reduce((U,H)=>H.y*e>0&&Math.abs(H.x)<Math.abs(U.x)+(U.y*e>0?0:1e6)?H:U),s=Math.abs(i.y),o=(U,H,O)=>[U,e*(s+H),O],[a,l]=r.v.stands.tiers[0],c=r.v.stands.near?.front??240,h=U=>c+Math.max(0,U-180)*l,u=180+a,f=new J,d=new J,p=U=>Ee(520,300,(U-60)/u);f.quad(o(-520,-30,0),o(520,-30,0),o(520,-30,c+60),o(-520,-30,c+60));let y=18;for(let U=0;U<y;U++){let H=U/y*u,O=(U+1)/y*u;f.quad(o(-p(H),H-30,h(H)+110),o(p(H),H-30,h(H)+110),o(p(O),O-30,h(O)+110),o(-p(O),O-30,h(O)+110));for(let B of[-1,1]){let j=B*p(H),ne=B*(p(H)+260),ue=h(H)+45,me=h(O)+45;d.quad(o(j,H,ue),o(ne,H,ue),o(ne,H,me),o(j,H,me)),d.quad(o(j,H,me),o(ne,H,me),o(ne,O,me),o(j,O,me)),f.quad(o(j,H,0),o(j,H,h(H)+110),o(B*p(O),O,h(O)+110),o(B*p(O),O,0))}}r.props.add(f.geometry(),0,0,0,"#e9ecef"),r.props.add(d.geometry(),0,0,0,"#a9b0b8");let g=3500,m=n(g)+60,w=16,b=22,v=U=>{let H=U/w,O=Ee(Ee(420,760,H),Ee(760,g,H),H),B=Ee(Ee(120,m*.62,H),Ee(m*.62,m,H),H),j=H*H*H,ne=Ee(300,210,pa(Math.min(1,H*2.4)))+1500*j,ue=Ee(260,190,pa(Math.min(1,H*2.4)))+760*j;return Array.from({length:b},(me,q)=>{let ee=q/b*Math.PI*2,de=O+Math.sin(ee)*ue;return o(Math.cos(ee)*ne,de,Math.min(B,de>O?B:B+(O-de)*.25*j))})},M=new J,x=new J;for(let U=0;U<w;U++){let H=v(U),O=v(U+1);for(let B=0;B<b;B++)M.quad(H[B],H[(B+1)%b],O[(B+1)%b],O[B]);if(U>1)for(let B of[14,16.5,19]){let j=ne=>{let ue=ne[Math.floor(B)],me=ne[Math.ceil(B)];return[(ue[0]+me[0])/2,(ue[1]+me[1])/2-e*12,(ue[2]+me[2])/2-6]};x.bar(j(H),j(O),Ee(26,60,U/w))}}r.props.keep(()=>{r.props.add(M.geometry(),0,0,0,"#eef1f4"),r.props.add(x.geometry(),0,0,0,t,pe.glow)});let _=new J,[T,S]=o(0,330,0);_.turned(T,S,[[430,0],[470,h(330)+230],[410,h(330)+230],[400,h(330)+190]],20),r.props.add(_.geometry(),0,0,0,"#f3f5f7");let E=new Yn(1,2);for(let[U,H]of[[-290,230],[0,90],[290,230],[-180,120],[180,120]]){let O=o(U,H,0);r.props.add(E.clone().scale(150,120,150),O[0],O[1],h(330)+260,"#4c9a43",pe.leaves,0,.1,r.rand)}E.dispose();let R=new J,L=new J,[k,I]=o(0,g+900,0),N=n(g)+350;R.turned(k,I,[[620,N],[330,N+500],[260,N+1250],[560,N+1420],[560,N+1560],[300,N+1640],[230,N+3300],[90,N+5200],[0,N+5260]],18),L.turned(k,I,[[566,N+1455],[566,N+1525]],18),L.turned(k,I,[[240,N+3270],[236,N+3350]],18),r.props.add(R.geometry(),0,0,0,"#c3cbd4"),r.props.add(L.geometry(),0,0,0,t,pe.glow)}function M_(r){for(let s of[-1,1]){let o=b0(fs(r.ring,m=>m.y*s>900)),a=y0(o),l=m=>{let w=a(m),b=r.depth*w+Ee(300,700,w),v=r.top*w+Ee(40,620,w);return{t:w,back:b,lip:b-Ee(280,3300,w),hb:v,hl:v+Ee(50,850,w)}},c=new J;_n(c,o,m=>{let w=l(m),b=(w.lip+w.back)/2,v=(w.hl+w.hb)/2+Ee(60,420,w.t);return[[w.lip,w.hl],[b,v],[w.back,w.hb],[b,v-Ee(60,190,w.t)]]},!0),r.props.add(c.geometry(),0,0,0,"#eceff2");let h=ot[s<0?0:1],u=new J;_n(u,o,m=>{let w=l(m);return[[w.lip-14,w.hl-34],[w.lip-14,w.hl+42]]}),r.props.add(u.geometry(),0,0,0,h,pe.glow);let f=new J,d=new J,p=(m,w)=>{let b=l(m),v=(b.lip+b.back)/2,M=(b.hl+b.hb)/2+Ee(60,420,b.t)-Ee(60,190,b.t)-60;return[Ee(b.lip,v,w),Ee(b.hl,M,w)-30]};_n(f,o,m=>[p(m,.05),p(m,.5),p(m,.98)]);let y=new J;_n(y,o,m=>{let w=l(m);return[p(m,.98),[w.back-30,w.hb-60]]}),r.props.add(y.geometry(),0,0,0,"#6a7079",pe.glow),_n(d,o,m=>{let w=p(m,.5);return[[w[0]-45,w[1]-14],[w[0]+45,w[1]-14]]}),r.props.add(f.geometry(),0,0,0,"#868c94",pe.glow),r.props.add(d.geometry(),0,0,0,h,pe.glow);let g=new J;for(let m of Sn(o,1500,900)){let w=l(m);w.t<.12||g.bar(Le(m,w.back-120,0),Le(m,w.back-60,w.hb),130)}r.props.add(g.geometry(),0,0,0,"#dfe4e9"),w_(r,s,h,m=>{let w=l(o[Math.floor(o.length/2)]);return p(o[Math.floor(o.length/2)],(m-w.lip)/((w.back-w.lip)/2))[1]})}for(let s of[-1,1]){let o=new J,a=new J;o.block(s*5150,0,0,420,1500,190),a.block(s*5150,0,190,340,1420,170),r.props.add(o.geometry(),0,0,0,"#e6e9ed"),r.props.add(a.geometry(),0,0,0,"#3f8a42",pe.leaves);let l=new Yn(1,2);for(let c of[-620,-210,210,620])r.props.add(l.clone().scale(210,190,210),s*5150,c,420,"#4c9a43",pe.leaves,0,.1,r.rand);l.dispose()}let e=Ii(8),t=Ii(19);Tc(r,{near:15e3,far:26e3,steps:90,rough:500,color:"#5d7a4c",green:1,seed:4,height:s=>1500+2600*e(s*2.4)+700*t(s*7)}),Tc(r,{near:3e4,far:47e3,steps:110,rough:2600,color:"#6f7f86",green:.7,seed:9,height:s=>4200+8500*t(s*2.1)*e(s*3.3+4)});for(let s of[-1,1]){let o=new J,a=26,l=c=>{let h=c/a*Math.PI*2,u=1+.12*e(c*.9+s);return[s*12600+Math.cos(h)*2700*u,Math.sin(h)*7800*u,6]};for(let c=0;c<a;c++)o.tri([s*12600,0,6],l(c),l((c+1)%a===0?0:c+1));r.props.add(o.geometry(),0,0,0,"#2f7f9c",pe.water)}let n=(s,o,a,l)=>{let c=new J;c.turned(s,o,[[l*1.25,0],[l*.92,a*.18],[l*.88,a*.86],[l*.98,a*.9]],14),r.props.add(c.geometry(),0,0,0,"#7f95ab",pe.tower);let h=new J;for(let u=0;u<7;u++){let f=u/7*Math.PI*2+.2,d=(p,y)=>[s+Math.cos(f)*p,o+Math.sin(f)*p,y];h.bar(d(l*1.7,0),d(l*1.04,a*.2),l*.42),h.bar(d(l*1.04,a*.2),d(l,a*.95),l*.4)}h.turned(s,o,[[l*1.12,a*.9],[l*1.18,a*.96],[l*.9,a],[0,a]],14),r.props.add(h.geometry(),0,0,0,"#eef1f4")},i=(s,o,a,l)=>{let c=new J;c.turned(s,o,[[l,0],[l,a]],12),r.props.add(c.geometry(),0,0,0,"#7d98a8",pe.tower);let h=new J;for(let f of[a*.32,a*.64,a])h.turned(s,o,[[l*.9,f-60],[l*1.22,f],[l*1.16,f+110],[0,f+130]],12);r.props.add(h.geometry(),0,0,0,"#eceff1");let u=new Yn(1,2);for(let f=0;f<4;f++)r.props.add(u.clone().scale(l*.5,l*.3,l*.5),s+Math.cos(f*1.6)*l*.55,o+Math.sin(f*1.6)*l*.55,a+180,"#4c8f45",pe.leaves);u.dispose()};for(let s of[-1,1]){n(s*19500,s*-4200,12500,1050),i(s*16800,s*900,3e3,760),i(s*17600,s*4600,2200,980),i(s*17200,s*-8800,2600,800);for(let[o,a]of[[7800,6400],[9300,7600],[10900,5600],[-13500,6900]])n(s*28500,s*o,a,420);for(let o=0;o<26;o++){let a=(r.rand()*2-1)*9e3,l=new J,c=.7+r.rand()*.7,h=s*(9100+r.rand()*700);l.turned(h,a,[[90*c,60],[210*c,300*c],[150*c,900*c],[0,1500*c]],6),r.props.add(l.geometry(),0,0,0,o%3?"#2f6b3c":"#3c7d42",pe.leaves)}}}function rg(r,e,t,n,i,s,o,a,l){r.props.keep(()=>{r.props.add(Mn(n,i,s),e,t,0,o,l);let c=new J;c.block(e,t,s,n+60,i+60,40),r.props.add(c.geometry(),0,0,0,a);let h=new J;for(let u of[-1,1])h.block(e+u*n/2,t,s+40,70,i+70,90),h.block(e,t+u*i/2,s+40,n+70,70,90);h.block(e-n*.12,t+i*.2,s+40,520,620,300),h.block(e+n*.24,t-i*.26,s+40,260,420,150),r.props.add(h.geometry(),0,0,0,da(a,.8))})}function __(r){let e=r.rand,t=["#5b4038","#6b5144","#4c4a50","#73614f","#594e4c"],n=[],i=["#8a3f34","#3f5a4c","#a9793a","#3c4f6b"];for(let o of Sn(r.ring,1720,500)){if(o.x<-3300||Math.abs(o.y)<3500&&o.x>0)continue;let a=Math.abs(o.y)>6300,l=1180+e()*380,c=a?760:1050,h=a?760+Math.floor(e()*2)*340:1440+Math.floor(e()*4)*340,u=1050,[f,d]=Le(o,u+c/2,0),p=Math.atan2(o.ny,o.nx)+Math.PI/2,y=t[Math.floor(e()*t.length)],g=i[Math.floor(e()*i.length)];n.push([f,d,l]),r.props.keep(()=>{r.props.add(Mn(l,c,h),f,d,0,y,4,-p);let m=new J;m.block(f,d,h,l*1.04,c*1.05,60,p),m.block(f+(e()-.5)*300,d+(e()-.5)*300,h+60,240,220,170,p),r.props.add(m.geometry(),0,0,0,"#3a3532");let w=new J;for(let b of[-.27,.27]){let v=(_,T,S)=>{let E=Le(o,u-T,S);return[E[0]-o.ny*_,E[1]+o.nx*_,S]},M=(b-.2)*l,x=(b+.2)*l;w.quad(v(M,0,440),v(x,0,440),v(x,190,330),v(M,190,330)),w.quad(v(M,190,330),v(x,190,330),v(x,190,285),v(M,190,285))}r.props.add(w.geometry(),0,0,0,g)})}for(let o of[-1,1])rg(r,-8250,o*5500,1900,2500,2400,o<0?"#5a6072":"#5f4a44","#565262",4),n.push([-8250,o*5500,2700]);let s=n.length;for(let o=0;o<400&&n.length<46+s;o++){let a=e()*Math.PI*2,l=9200+e()*5200,c=Math.cos(a)*l*.95,h=Math.sin(a)*l*1.15,u=1300+e()*1500,f=1100+e()*900;if(Math.abs(c)<7600&&Math.abs(h)<9600||n.some(([m,w,b])=>Math.hypot(m-c,w-h)<(b+u)*.6))continue;n.push([c,h,u]);let d=1300+e()*2100,p=Math.abs(c)*1.2>Math.abs(h)?Math.PI/2:0,y=new J;y.block(c,h,0,u,f,d,p),r.props.add(y.geometry(),0,0,0,t[Math.floor(e()*t.length)],pe.tower);let g=new J;g.block(c,h,d,u*1.03,f*1.03,70,p),g.block(c+(e()-.5)*u*.4,h+(e()-.5)*f*.4,d+70,260,240,220,p),e()<.5&&g.turned(c-u*.2,h,[[130,d+200],[130,d+480],[0,d+580]],7),r.props.add(g.geometry(),0,0,0,"#33302f")}Ec(r,{n:58,near:16500,far:25e3,low:4200,high:17500,wide:1900,colors:["#3a3a4c","#46414f","#2f3547","#54454c","#3c4456"]}),Ec(r,{n:74,near:29e3,far:42e3,low:7e3,high:24e3,wide:2700,colors:["#43414f","#4d434c","#38405a"]});for(let o of[-1,1]){let a=new J,l=new J,c=fs(r.ring,h=>h.y*o>3900);_n(a,c,()=>[[250,0],[250,420],[380,420],[380,0]]),r.props.add(a.geometry(),0,0,0,"#6b4c40",pe.stone);for(let h of Sn(c,300))l.bar(Le(h,315,420),Le(h,315,700),20);for(let h of[560,700])for(let u=0;u<c.length-1;u++)l.bar(Le(c[u],315,h),Le(c[u+1],315,h),20);r.props.add(l.geometry(),0,0,0,"#22252b")}g0(r,11800,7600,7600,3.6),g0(r,12800,-3e3,8600,2.5),g0(r,-12600,1500,8200,.7);for(let o=0;o<54;o++){let a=e()*Math.PI*2,l=7900+e()*1300;n.some(([c,h,u])=>Math.hypot(c-Math.cos(a)*l*.98,h-Math.sin(a)*l*1.17)<u*.62+250)||ma(r,Math.cos(a)*l*.98,Math.sin(a)*l*1.17,1+e()*.9,["#3a4a2c","#46562f","#2f4028"][o%3],3,300)}}function S_(r){let{depth:e,top:t}=r;for(let l of[-1,1]){let c=r.ring.filter(g=>g.nx>.93&&r.standAt(g)[1]>=t-1),h=Math.max(...c.map(g=>Math.abs(g.y)))+60,u=[0,1].map(g=>({...c[0],nx:1,ny:0,y:l*h*g,u:h*g})),f=new J,d=u[u.length-1].u-u[0].u,p=Sn(u,d/Math.round(d/860)-.01,0);for(let g=0;g<p.length-1;g++){let m=p[g],w=p[g+1],b={x:(m.x+w.x)/2,y:(m.y+w.y)/2,nx:(m.nx+w.nx)/2,ny:(m.ny+w.ny)/2,u:(m.u+w.u)/2},v=e-1500,M=t+760,x=t+200,_=130;f.quad(Le(m,e,x),Le(b,e,x),Le(b,v+90,M-_),Le(m,v,M),[0,0,0,0,0,1,0,1]),f.quad(Le(b,e,x),Le(w,e,x),Le(w,v,M),Le(b,v+90,M-_),[0,0,0,0,0,1,0,1])}r.props.add(f.geometry(),0,0,0,l<0?da(ot[0],.62):da(ot[1],.72),pe.cloth);let y=new J;for(let g of p)y.bar(Le(g,e+60,t-100),Le(g,e-1560,t+790),46),y.bar(Le(g,e-260,t-40),Le(g,e-260,t+330),60);r.props.add(y.geometry(),0,0,0,"#5a4436")}let n=r.rand,i=(l,c,h,u)=>{let f=new J;f.turned(l,c,[[70*u,h],[170*u,h+260*u],[120*u,h+780*u],[0,h+1300*u]],6),r.props.add(f.geometry(),0,0,0,n()<.5?"#2c5230":"#38623a",pe.leaves)};for(let l of Sn(r.ring,620,200)){let[c,h]=r.standAt(l);if(c===0){let[u,f]=Le(l,700+n()*500,0);Math.hypot(Math.abs(u)-5650,Math.abs(f)-6e3)>900&&i(u,f,0,.9+n()*.5)}else if(c<1e3){let[u,f]=Le(l,430,0);i(u,f,h-90,.62+n()*.2)}}for(let l=0;l<46;l++){let c=l%3===0,h=(c?Math.PI:0)-1.15+2.3*n(),u=(c?8600:10900)+n()*3600;ma(r,Math.cos(h)*u*1.05,Math.sin(h)*u*1.15,1.5+n()*1.3,["#35552e","#42643a","#2c4a2a"][l%3],4,330)}for(let[l,c,h]of[[8300,8900,2],[7300,9300,1.7],[6300,9e3,1.5],[9300,9700,2.1]])ma(r,l,c,h,"#35552e",4,330);for(let l of[-1]){let[c,h]=[5650,l*6e3],u=new J;u.turned(c,h,[[620,0],[620,130],[540,130]],14);for(let d=0;d<8;d++){let p=d/8*6.2832;u.turned(c+Math.cos(p)*460,h+Math.sin(p)*460,[[62,130],[50,860]],7)}u.turned(c,h,[[540,860],[560,1e3],[480,1e3]],16),r.props.add(u.geometry(),0,0,0,"#c0a582");let f=new J;f.turned(c,h,[[490,1e3],[450,1190],[320,1370],[150,1470],[40,1500],[30,1640],[0,1700]],14),r.props.add(f.geometry(),0,0,0,da(ot[l<0?0:1],.7))}let s=(l,c,h)=>{r.props.piece(()=>{let u=new J,f=-l.ny,d=l.nx,p=(w,b,v)=>[l.x+f*w+l.nx*v,l.y+d*w+l.ny*v,b],y=c/2,g=150,m=14;for(let w of[-1,1]){let[b,v]=p(w*(y+g/2),0,-190);u.turned(b,v,[[130,0],[130,90],[86,120],[78,h-60],[130,h],[130,h+70]],8)}for(let w=0;w<m;w++){let b=w/m*Math.PI,v=(w+1)/m*Math.PI,M=(x,_,T)=>p(Math.cos(x)*_,h+70+Math.sin(x)*_,T);for(let x of[-270,-110])u.quad(M(b,y,x),M(v,y,x),M(v,y+g,x),M(b,y+g,x),[b*y,0,v*y,0,v*y,g,b*y,g]);u.quad(M(b,y,-270),M(v,y,-270),M(v,y,-110),M(b,y,-110)),u.quad(M(b,y+g,-270),M(v,y+g,-270),M(v,y+g,-110),M(b,y+g,-110))}r.props.add(u.geometry(),0,0,0,"#c0a582",pe.stone)})};for(let l of Sn(r.ring,1650,825))r.standAt(l)[0]>0&&s(l,1050,Math.abs(l.y)>6500?620:760);let o=Ot("#dfe8ff");for(let l of Sn(r.ring,5200,2100)){let[c,h]=Le(l,e+500,0);r.beams.add(c,h,300,28e3,520,o,.62,[c*.12,h*.12])}let a=Ii(3);Tc(r,{near:17e3,far:3e4,steps:70,rough:900,color:"#46505a",green:.8,seed:6,height:l=>1200+2600*a(l*2.6)})}var da=(r,e)=>`#${new ae(r).multiplyScalar(e*e).getHexString()}`;function sg(r,e,t,n,i,s,o,a,l,c){let h=new J,u=new J,f=6,d=(p,y,g)=>{let m=Ee(1,a,g),w=(p%2===0?y:1)*m,b=(p%2===0?1:y)*m,v=p<2?1:-1;return[e+w*v*i/2,t+b*v*s/2,n+o*Math.pow(g,1.6)+l*Math.pow(Math.abs(y),4)*(1-g)**2]};for(let p=0;p<4;p++){let y=p%2===0?i:s;for(let g=0;g<f;g++){let m=g/f*2-1,w=(g+1)/f*2-1;for(let M=0;M<3;M++){let x=M/3,_=(M+1)/3;h.quad(d(p,m,x),d(p,w,x),d(p,w,_),d(p,m,_),[m*y/2,x*o*2,w*y/2,x*o*2,w*y/2,_*o*2,m*y/2,_*o*2])}let b=d(p,m,0),v=d(p,w,0);u.quad([b[0],b[1],b[2]-45],[v[0],v[1],v[2]-45],v,b)}}r.props.add(h.geometry(),0,0,0,c,pe.tiles),r.props.add(u.geometry(),0,0,0,"#b5503f")}function us(r,e,t,n,i,s,o){let a=r;return r.props.piece(()=>{let l=new J;l.block(e,t,0,i*1.35,s*1.35,n),r.props.add(l.geometry(),0,0,0,"#8a7486",pe.stone);let c=n;for(let u=0;u<o;u++){let f=1-u*(.5/o),d=i*f,p=s*f,y=430*(1-.07*u),g=new J;g.block(e,t,c,d*.84,p*.84,y),r.props.add(g.geometry(),0,0,0,"#7d2c38");let m=new J;m.block(e,t,c+y*.3,d*.855,p*.855,y*.42),r.props.add(m.geometry(),0,0,0,"#c98a55",pe.glow);let w=new J,b=Math.max(3,Math.round(d/330));for(let v=0;v<=b;v++)for(let M of[-1,1]){let x=(v/b-.5)*.9;w.block(e+x*d,t+M*p*.45,c,46,46,y),w.block(e+M*d*.45,t+x*p,c,46,46,y)}r.props.add(w.geometry(),0,0,0,"#8f2f35"),c+=y,sg(a,e,t,c-20,d*1.32,p*1.32,300,u===o-1?.16:.66,190,"#3c3550"),c+=u===o-1?270:130}let h=new J;h.block(e,t,c,i*.12,s*.12,90),h.turned(e,t,[[60,c+80],[100,c+180],[40,c+270],[0,c+520]],6),r.props.add(h.geometry(),0,0,0,"#d3a960")})}function T_(r){let e=r.rand,t=(s,o,a,l)=>{let c=new J,h=13,u=8,f=Ii(s*.01),d=Ii(o*.01+5),p=(y,g)=>{let m=g/u,w=y%h/h*Math.PI*2,b=a*(m>.98?.1:Math.pow(1-m**2.6*.92,.72))*(.74+.5*f(y%h*.9+g*.45)+.16*d(g*1.7));return[s+Math.cos(w)*b,o+Math.sin(w)*b,l*Ee(m,Math.sin(m*Math.PI/2),.45)*(.96+.06*d(y%h+g*3))]};for(let y=0;y<h;y++)for(let g=0;g<u;g++)c.quad(p(y,g),p(y+1,g),p(y+1,g+1),p(y,g+1),[1,0,1,0,1,0,1,0]);r.props.add(c.geometry(),0,0,0,"#6d5a72",pe.rock)};for(let s=0;s<34;s++){let o=s/34*Math.PI*2+e()*.12,a=Math.exp(-((Math.atan2(Math.sin(o),Math.cos(o))/.5)**2));if(a>.6)continue;let l=17e3+e()*19e3;t(Math.cos(o)*l,Math.sin(o)*l,1700+e()*1700,(5200+e()*7600)*(1-.6*a)*(.7+l/6e4))}us(r,-11200,0,2600,3e3,2200,4);for(let s of[-1,1]){us(r,-9e3,s*8600,900,2100,2100,4),us(r,1700,s*11200,500,2500,1800,3),us(r,9e3,s*8600,200,1300,1e3,1);let o=new J;o.block(-9e3,s*8600,0,3600,3600,520),r.props.add(o.geometry(),0,0,0,"#7c6779",pe.stone),E_(r,s)}if(r.ring.length){let s=new J,o=new J;for(let a of[1750,2350])for(let l=-2700;l<=2700;l+=300){let c=a===1750?5700:7100,h=a-160*Math.cos(l/2700*Math.PI*1.5);s.turned(-c,l,[[50,h-90],[88,h-30],[88,h+30],[50,h+90]],7),o.block(-c,l,h+86,60,60,22)}r.props.add(s.geometry(),0,0,0,"#e0603c",pe.glow),r.props.add(o.geometry(),0,0,0,"#3a2430")}A_(r,7300,0);let n=["#d977ae","#e593c2","#c9649f","#efb0d2"];for(let s=0;s<40;s++){let o=(e()*2-1)*8800;Math.abs(o)<1900||ma(r,7500+e()*2600,o,1.2+e()*1.1,n[s%4],5,420)}for(let s=0;s<34;s++){let o=(e()*2-1)*6500;Math.abs(o)<1500||ma(r,o,(s%2?1:-1)*((o<-2500?8900:7700)+e()*1700),1.1+e()*.9,n[s%4],4,380)}let i=new J;i.quad([10400,-3e4,4],[34e3,-3e4,4],[34e3,3e4,4],[10400,3e4,4]),r.props.add(i.geometry(),0,0,0,"#5a3f63",pe.water);for(let s=0;s<26;s++){let o=new Yn(1,1),a=140+e()*330;r.props.add(o.scale(a*1.4,a,a),10300+e()*500,(e()*2-1)*13e3,a*.2,"#6b5a6b",pe.rock)}}function E_(r,e){r.props.piece(()=>{let t=new J,n=e*(tg+ng+160),i=e*(tg+ng+640),s=24,o=3300,a=h=>90+940*Math.cos(h*Math.PI/2)**1.4,l=h=>{let u=h*o/1500;return Math.abs(u)<1?860*Math.sqrt(1-u*u):0},c=new J;for(let h=0;h<s;h++){let u=h/s*2-1,f=(h+1)/s*2-1,d=u*o,p=f*o,y=a(u),g=a(f),m=d+o,w=p+o;for(let b of[n,i])t.quad([d,b,Math.min(l(u),y-60)],[p,b,Math.min(l(f),g-60)],[p,b,g],[d,b,y],[m,l(u),w,l(f),w,g,m,y]);t.quad([d,n,y],[p,n,g],[p,i,g],[d,i,y]),l(u)+l(f)>0&&t.quad([d,n,l(u)],[p,n,l(f)],[p,i,l(f)],[d,i,l(u)]),c.bar([d,n,y+130],[p,n,g+130],44),c.block(d,n,y,60,60,190)}r.props.add(t.geometry(),0,0,0,"#8d7888",pe.stone),r.props.add(c.geometry(),0,0,0,"#8f2f35")})}function A_(r,e,t){let n=new J,i=[[0,1e3,1900],[-900,700,1450],[900,700,1450]];for(let o of[-1250,-520,520,1250])n.block(e,t+o,0,200,200,170),n.block(e,t+o,170,120,120,Math.abs(o)<600?1700:1250);for(let[o,a,l]of i)n.block(e,t+o,l-330,110,a*1.02,110),n.block(e,t+o,l-130,150,a*1.02,130);r.props.add(n.geometry(),0,0,0,"#7f2b36");for(let[o,a,l]of i)sg(r,e,t+o,l,700,a*1.35,300,.14,170,"#3c3550");let s=new J;s.quad([e-90,t-330,1560],[e-90,t+330,1560],[e-90,t+330,1790],[e-90,t-330,1790],[0,0,3,0,3,1,0,1]),r.props.add(s.geometry(),0,0,0,"#ffc27a",pe.sign);for(let o of[-1,1]){let a=new J,l=t+o*760;a.quad([e-80,l-90,1120],[e-80,l+90,1120],[e-80,l+90,420],[e-80,l-90,420],[0,0,0,0,0,1,0,1]),r.props.add(a.geometry(),0,0,0,ot[o<0?0:1],pe.cloth)}}function R_(r){let e=r.rand,t=["#ff4fa8","#38c8ff","#ffb03a","#ff5a3c","#5af0c0","#b27aff"];for(let h of[-1,1]){let u=ot[h<0?0:1],f=fs(r.ring,E=>E.x>0&&E.y*h>2500&&Math.abs(E.ny)<.93),d=1500,p=(f[0].u+f[f.length-1].u)/2,y=new J,g=new J,m=new J;for(let E=0;E<f.length-1;E++){let R=f[E],L=f[E+1],k=(d-300)/2;y.quad(Le(R,-40,300),Le(L,-40,300),Le(L,60,d),Le(R,60,d),[R.u-p,-k,L.u-p,-k,L.u-p,k,R.u-p,k]),m.bar(Le(R,10,d+14),Le(L,10,d+14),26)}_n(g,f,()=>[[-60,0],[-40,300]]),_n(g,f,()=>[[60,d],[260,d],[260,0]]);for(let E of[f[0],f[f.length-1]])g.block(...Le(E,130,0),420,420,1900,Math.atan2(E.ny,E.nx));let w=f[f.length-1].u-f[0].u;[.15,.33,.67,.85].map(E=>Sn(f,w,w*E)[0]).forEach((E,R)=>{let L=new J,k=(I,N)=>{let U=Le(E,-75,N);return[U[0]+E.ny*I,U[1]-E.nx*I,N]};L.quad(k(-400,700),k(400,700),k(400,1020),k(-400,1020),[0,0,4,0,4,1,0,1]),r.props.add(L.geometry(),0,0,0,R%2?u:"#cfe4ff",pe.sign)}),r.props.keep(()=>{r.props.add(y.geometry(),0,0,0,u,pe.screen),r.props.add(g.geometry(),0,0,0,"#1b1e27"),r.props.add(m.geometry(),0,0,0,u,pe.glow)});let b=h*9500,v=2250,M=new J,x=new J,_=new J,T=new J;M.block(1500,b,v,21e3,1e3,260),M.block(1500,b-h*520,v+260,21e3,60,130);for(let E=-8e3;E<=11e3;E+=2700)M.block(E,b,0,420,420,v-260),M.block(E,b,v-260,480,1e3,260);x.block(1500,b-h*556,v+90,21e3,14,44);let S=h<0?-3900:-1300;for(let E=0;E<4;E++){let R=S+E*1760;_.block(R,b,v+330,1690,520,560),_.block(R,b,v+890,1560,380,50);for(let L=-2;L<=2;L++)T.block(R+L*312,b,v+580,235,532,190)}r.props.add(M.geometry(),0,0,0,"#2a2e3a",pe.stone),r.props.add(x.geometry(),0,0,0,u,pe.glow),r.props.add(_.geometry(),0,0,0,"#8d96a8"),r.props.add(T.geometry(),0,0,0,"#ffdf9a",pe.glow),[-5200,-2500,200,2900,5600].forEach((E,R)=>fa(r,E+650,b-h*540,v-520,1250,330,t[(R*2+(h<0?1:0))%t.length],[5,1])),rg(r,-8950,h*6700,2100,2600,3e3,"#262b38","#2a2f3c",pe.tower)}if(Nn()){let h=fs(r.ring,m=>m.nx<-.93&&Math.abs(m.y)<3700),[u,f]=r.standAt(h[0]),d=new J,p=new J,y=new J,g=h.filter(m=>Math.abs(m.y)<3500);_n(d,g,()=>[[u-1300,f+560],[u+250,f+260],[u+250,f+400],[u-1300,f+700]],!0),_n(p,g,()=>[[u-1312,f+590],[u-1312,f+670]]);for(let m of Sn(g,1300))y.bar(Le(m,u+120,0),Le(m,u+120,f+300),130),y.bar(Le(m,u-150,f-100),Le(m,u-1e3,f+520),70);r.props.add(p.geometry(),0,0,0,"#2fb4e0",pe.glow);for(let m of[-1,1]){let w=ot[m<0?0:1],b=fs(r.ring,I=>I.x<0&&I.y*m>3900&&Math.abs(I.ny)<.97),[v,M]=r.standAt(b[Math.floor(b.length/2)]),x=M+260,_=950,T=v+40,S=[0];for(let I=1;I<b.length;I++){let N=Le(b[I-1],T,0),U=Le(b[I],T,0);S.push(S[I-1]+Math.hypot(U[0]-N[0],U[1]-N[1]))}let E=S[S.length-1],R=E/2,L=new J,k=new J;for(let I=0;I<b.length-1;I++){let N=b[I],U=b[I+1],H=S[I]-R,O=S[I+1]-R;L.quad(Le(N,T,x),Le(U,T,x),Le(U,T,x+_),Le(N,T,x+_),[H,-_/2,O,-_/2,O,_/2,H,_/2]),k.bar(Le(N,T,x+_+20),Le(U,T,x+_+20),26)}_n(d,b,()=>[[T+30,x-50],[T+30,x+_+10],[T+230,x+_+10],[T+230,x-50]],!0);for(let I of Sn(b,1e3))y.bar(Le(I,T+130,0),Le(I,T+130,x),150);[.14,.33,.67,.86].forEach((I,N)=>{let U=1;for(;U<b.length-1&&S[U]<E*I;)U++;let H=(E*I-S[U-1])/(S[U]-S[U-1]),O=b[U-1],B=b[U],j=Math.hypot(Ee(O.nx,B.nx,H),Ee(O.ny,B.ny,H)),ne={x:Ee(O.x,B.x,H),y:Ee(O.y,B.y,H),nx:Ee(O.nx,B.nx,H)/j,ny:Ee(O.ny,B.ny,H)/j,u:0},ue=new J,me=x+_/2,q=(ee,de)=>{let ce=Le(ne,T-60,de);return[ce[0]+ne.ny*ee,ce[1]-ne.nx*ee,de]};ue.quad(q(-480,me-190),q(480,me-190),q(480,me+190),q(-480,me+190),[0,0,4,0,4,1,0,1]),r.props.add(ue.geometry(),0,0,0,N%2?w:"#cfe4ff",pe.sign)}),r.props.add(L.geometry(),0,0,0,w,pe.screen),r.props.add(k.geometry(),0,0,0,w,pe.glow)}r.props.add(d.geometry(),0,0,0,"#1b1e27"),r.props.add(y.geometry(),0,0,0,"#232733")}let n=["#2b3040","#343246","#26303f","#3a3547"];for(let h of Sn(r.ring,2250,400)){let u=(Math.abs(h.y)<4600?r.depth+1500:4e3)+e()*900,f=1700+e()*600,d=1500+e()*700,p=3600+e()*e()*9e3,[y,g]=Le(h,u+d/2,0);if(y<-7500&&Math.abs(Math.abs(g)-6700)<2500)continue;let m=Math.atan2(h.ny,h.nx)+Math.PI/2,w=new J;e()<.3?w.turned(y,g,[[f*.5,0],[f*.5,p*.9],[f*.42,p]],12):(w.block(y,g,0,f,d,p,m),p>5e3&&w.block(y,g,p,f*.6,d*.6,p*.2,m)),r.props.add(w.geometry(),0,0,0,n[Math.floor(e()*n.length)],pe.tower);let b=new J;for(let _ of[.28,.55,.8])b.block(y,g,p*_,f*1.06,d*1.06,90,m);r.props.add(b.geometry(),0,0,0,"#171a22");let v=-h.ny,M=h.nx,x=1+Math.floor(e()*3);for(let _=0;_<x;_++){let T=((_+.5)/x-.5)*f*.9,S=t[Math.floor(e()*t.length)],[E,R]=Le(h,u-60,0),L=1300+e()*900;if(e()<.55){let k=3+Math.floor(e()*4);fa(r,E+v*T,R+M*T,L,330,k*330,S,[1,k])}else if(e()<.6){let k=3+Math.floor(e()*3);fa(r,E+v*T,R+M*T,L+300,k*260,280,S,[k,1])}else fa(r,E+v*T,R+M*T,L+500,1100,660,S,[5,3]);_===0&&(Nn()||E>-1500)&&r.halos.push([E+v*T,L+500,R+M*T,900])}}Ec(r,{n:62,near:15500,far:25e3,low:7e3,high:21e3,wide:2300,colors:["#262b3c","#2f2c44","#212a3a"]});let i=new J,s=9300,o=7e3,a=900,l=4300;i.turned(s,o,[[1100,0],[1100,2900],[500,3300]],14),r.props.add(i.geometry(),0,0,0,"#2b3040",pe.tower);let c=new J;c.turned(s,o,Array.from({length:11},(h,u)=>{let f=u/10*Math.PI;return[Math.sin(f)*a,l-Math.cos(f)*a]}),20),r.props.add(C_(c.geometry(),l),0,0,0,"#7fe6ff",pe.screen),r.halos.push([s,l,o,2100]),ig(r,[[5700,2300],[5700,-2300],[-5700,2300],[-5700,-2300]],1900,"#cfe4ff",520)}function C_(r,e){let t=r.getAttribute("aV");for(let n=0;n<t.count;n++)t.setX(n,t.getX(n)-e);return r}function L_(r){let e=new J,[t,n,i]=[1500,4300,1050];e.block(0,0,n-90,t*1.06,t*1.06,i+180,Math.PI/4),e.block(0,0,n-420,t*.62,t*.62,330,Math.PI/4),r.add(e.geometry(),0,0,0,"#12151d");let s=new J;for(let[o,a]of[[t*.74,n-96],[t*.4,n-426]]){let l=c=>[Math.cos(c*Math.PI/2)*o,Math.sin(c*Math.PI/2)*o,a];for(let c=0;c<4;c++)s.bar(l(c),l(c+1),44)}r.add(s.geometry(),0,0,0,"#dfe8ff",pe.glow);for(let o=0;o<4;o++){let a=o/4*Math.PI*2,l=Math.cos(a+Math.PI/4),c=Math.sin(a+Math.PI/4),h=(f,d)=>[l*t*.54-c*f*t*.48,c*t*.54+l*f*t*.48,d],u=new J;u.quad(h(-1,n),h(1,n),h(1,n+i),h(-1,n+i),[-t/2,-i/2,t/2,-i/2,t/2,i/2,-t/2,i/2]),r.add(u.geometry(),0,0,0,ot[c<0?0:1],pe.screen)}}function P_(r,e){let{props:t}=r,n=ot[e<0?0:1],i=[-4700,-3300,-1450,-760,760,1450,3300,4700],s=[8500,7250,6350,6250,6250,6350,7250,8500],o=[3350,3600,3920,4e3,4e3,3920,3600,3350],a=10100,l=[0,.13,.42,.72,1],c=(M,x,_=0)=>[i[M],e*Ee(s[M],a,x),o[M]-60*x+90*Math.sin(Math.PI*x)+_],h=230,u=new J,f=new J,d=new J,p=new J,y=new J,g=new J,m=i.length-1;for(let M=0;M<m;M++){for(let T=0;T<l.length-1;T++){if(M===3&&(T===1||T===2))continue;let[S,E]=[l[T],l[T+1]];if(u.quad(c(M,S),c(M+1,S),c(M+1,E),c(M,E)),f.quad(c(M,S,h),c(M+1,S,h),c(M+1,E,h),c(M,E,h)),i[M+1]-i[M]>900&&M!==3)for(let[R,L]of[[d,-16],[d,h+16]]){let k=(I,N)=>{let U=c(M,Ee(S,E,N),L),H=c(M+1,Ee(S,E,N),L);return[Ee(U[0],H[0],I),Ee(U[1],H[1],I),Ee(U[2],H[2],I)]};R.quad(k(.1,.14),k(.9,.14),k(.9,.86),k(.1,.86))}}u.quad(c(M,0),c(M+1,0),c(M+1,0,h),c(M,0,h));let x=c(M,0,h*.5),_=c(M+1,0,h*.5);y.bar([x[0],x[1]-e*14,x[2]],[_[0],_[1]-e*14,_[2]],58)}for(let M of[0,m])for(let x=0;x<l.length-1;x++)u.quad(c(M,l[x]),c(M,l[x+1]),c(M,l[x+1],h),c(M,l[x],h)),y.bar(c(M,l[x],h),c(M,l[x+1],h),40);let w=[c(3,l[1],h),c(4,l[1],h),c(4,l[2],h),c(4,l[3],h),c(3,l[3],h),c(3,l[2],h)];for(let M=0;M<6;M++){let x=w[M],_=w[(M+1)%6];y.bar(x,_,44),u.quad(x,_,[_[0],_[1],_[2]-h],[x[0],x[1],x[2]-h])}let b=h/2;p.girder(c(3,l[1],b),c(4,l[2],b),210),p.girder(c(4,l[1],b),c(3,l[2],b),210),p.girder(c(3,l[2],b),c(4,l[2],b),210),p.girder(c(3,l[2],b),c(4,l[3],b),210),p.girder(c(4,l[2],b),c(3,l[3],b),210);let v=[0,e*5750,4080];p.girder(c(3,l[1],b),v,190),p.girder(c(4,l[1],b),v,190),u.block(v[0],v[1],v[2]-170,340,340,340),y.bar([v[0]-172,v[1]-e*172,v[2]+172],[v[0]+172,v[1]-e*172,v[2]+172],36),g.quad([v[0]-150,v[1],v[2]-175],[v[0]+150,v[1],v[2]-175],[v[0]+150,v[1]-e*178,v[2]+120],[v[0]-150,v[1]-e*178,v[2]+120],[0,0,300,0,300,300,0,300]),r.halos.push([v[0],v[2]-60,v[1]-e*190,560]);for(let M of[-4e3,-2800,-1700,1700,2800,4e3]){let x=0;for(;i[x+1]<M;)x++;let _=(M-i[x])/(i[x+1]-i[x]),T=Ee(s[x],s[x+1],_),S=Ee(o[x],o[x+1],_);g.quad([M-330,e*(T+210),S-210],[M+330,e*(T+210),S-210],[M+330,e*(T+60),S-10],[M-330,e*(T+60),S-10],[0,0,660,0,660,240,0,240]),r.halos.push([M,S-90,e*(T+40),620])}for(let M of[-1,1]){let x=[M*1900,e*(a+100),0],_=[M*1500,e*(a-200),7200];p.girder(x,_,300);for(let T of M<0?[0,1,2]:[m,m-1,m-2])u.bar(_,c(T,.06,h),34);u.bar(_,[M*3600,e*(a+900),0],40),ds(r,_[0],_[1],_[2]+60,150)}for(let M of[0,1,m-1,m])u.bar([i[M],e*a,0],c(M,1),190);t.keep(()=>{t.add(u.geometry(),0,0,0,"#343c4b"),t.add(f.geometry(),0,0,0,"#3d4657"),t.add(d.geometry(),0,0,0,"#66718a"),t.add(p.geometry(),0,0,0,"#56607a",pe.girder),t.add(y.geometry(),0,0,0,n,pe.glow),t.add(g.geometry(),0,0,0,"#f2f6ff",pe.lamps)})}function k_(r){let n=new J,i=new J,s=new J;for(let o of[-1,1]){let a=[[-8300,7700],[-6700,6950],[-4950,6050],[-4700,7100],[-4300,8300],[-5200,9500],[-7600,9600]],l=[-6900,8300];a.forEach(([u,f],d)=>{let[p,y]=a[(d+1)%a.length];n.tri([u,o*f,3260],[p,o*y,3260],[l[0],o*l[1],3520]),i.tri([u,o*f,3e3],[p,o*y,3e3],[l[0],o*l[1],3e3]),i.quad([u,o*f,3e3],[p,o*y,3e3],[p,o*y,3260],[u,o*f,3260])});let[c,h]=a[2];s.block(c-60,o*(h+60),2810,260,260,190,o*Math.PI/4),r.halos.push([c-20,2900,o*(h+40),900])}r.props.keep(()=>{r.props.add(n.geometry(),0,0,0,"#272d38"),r.props.add(i.geometry(),0,0,0,"#12151b"),r.props.add(s.geometry(),0,0,0,"#f2f6ff",pe.glow)})}function I_(r,e){let{props:t}=r,n=new J,i=new J,s=new J,o=new J,a=new J,l=new J,c=new J;i.turned(e,0,[[2350,0],[2350,420],[2150,420],[2150,840],[2050,840]],6),n.turned(e,0,[[2050,840],[1800,1250],[1500,2e3],[1270,2900],[1080,3900],[960,4700],[930,5e3],[1080,5250],[0,5250]],36),c.turned(e,0,[[960,4960],[985,5e3],[975,5040]],36);let h=88,u=8750,f=(w,b,v)=>[e+v,-(w-32)*h,u-(b-32)*h],d=[[32,7],[53,19.5],[53,44.5],[32,57],[11,44.5],[11,19.5]],p=([w,b],v)=>[32+(w-32)*v,32+(b-32)*v],y=330;for(let w=0;w<6;w++){let b=d[w],v=d[(w+1)%6],M=[[1.115,0],[1.115,y*.62],[1.07,y],[.93,y],[.885,y*.62],[.885,0]];for(let x of[1,-1])for(let _=0;_<M.length-1;_++){let[T,S]=M[_],[E,R]=M[_+1],[L,k,I,N]=[p(b,T),p(v,T),p(v,E),p(b,E)];(_===2?a:s).quad(f(L[0],L[1],S*x),f(k[0],k[1],S*x),f(I[0],I[1],R*x),f(N[0],N[1],R*x))}}let g=(w,b,v,M,x,_)=>{let T=Math.atan2(M-b,v-w),S=L=>Array.from({length:16},(k,I)=>{let N=I<8?T-Math.PI/2+I/7*Math.PI:T+Math.PI/2+(I-8)/7*Math.PI,[U,H]=I<8?[v,M]:[w,b];return[U+Math.cos(N)*L,H+Math.sin(N)*L]}),E=S(x),R=S(x*.72);for(let L of[1,-1])for(let k=0;k<16;k++){let I=(k+1)%16;l.quad(f(...E[k],0),f(...E[I],0),f(...E[I],_*.7*L),f(...E[k],_*.7*L)),l.quad(f(...E[k],_*.7*L),f(...E[I],_*.7*L),f(...R[I],_*L),f(...R[k],_*L)),k>0&&k<15&&a.tri(f(...R[0],_*L),f(...R[k],_*L),f(...R[I],_*L))}};g(24,40,40,24,2.35,250),g(30.5,24,40,24,2.35,250),g(40,24,40,33.5,2.35,250),o.bar(f(24,40,0),f(16.7,47.3,0),100),o.bar(f(40,24,0),f(47.4,16.6,0),100);let m=40;for(let w of[-1,1]){let b=(v,M,x)=>{let _=v/m,T=w*Math.PI/2-2.9*(1-_)**1.45,S=560-250*Math.sin(Math.PI*_)+640*_**2.4,E=Ee(310,215,_)*M,R=78*x;return[e+Math.cos(T)*(S+R)-Math.sin(T)*E,Math.sin(T)*(S+R)+Math.cos(T)*E,5180+1820*_]};for(let v=0;v<m;v++){for(let M of[-1,1])s.quad(b(v,-1,M),b(v,1,M),b(v+1,1,M),b(v+1,-1,M));for(let M of[-1,1])s.quad(b(v,M,-1),b(v,M,1),b(v+1,M,1),b(v+1,M,-1))}}if(t.piece(()=>{t.add(i.geometry(),0,0,0,"#2c323f",pe.stone),t.add(n.geometry(),0,0,0,"#5f6675",pe.stone),t.add(s.geometry(),0,0,0,"#a3adbf",pe.metal),t.add(o.geometry(),0,0,0,"#5b6476",pe.metal),t.add(a.geometry(),0,0,0,"#7f899b",pe.metal),t.add(l.geometry(),0,0,0,"#c3ccda",pe.metal),t.add(c.geometry(),0,0,0,"#cfdcff",pe.glow)}),Nn())for(let w of[-1,1])r.beams.add(e-1200,w*3e3,300,26e3,420,Ot("#dfe8ff"),.5,[-1500,w*5200])}function F_(r){let{top:e,depth:t,props:n}=r,i=Math.max(...r.ring.map(M=>M.x)),s=(M,x,_)=>[i+M,x,_],o=new J,a=new J,l=new J,c=new J,h=new J,u=new J,f=[-3950,-2700,-1350,0,1350,2700,3950],d=f.map(M=>{let x=1-Math.abs(M)/3950;return{o:t-2500-2300*x,h:e+900+1050*x+(Math.abs(M)===1350?240:0)}});for(let M=0;M<f.length-1;M++){let x=f[M],_=f[M+1],T=d[M],S=d[M+1],E=[(T.o+t)/2+300,T.h*.45+(e+500)*.55-260],R=[(S.o+t)/2+300,S.h*.45+(e+500)*.55-260];o.quad(s(T.o,x,T.h),s(S.o,_,S.h),s(R[0],_,R[1]),s(E[0],x,E[1])),o.quad(s(E[0],x,E[1]),s(R[0],_,R[1]),s(t+250,_,e+150),s(t+250,x,e+150)),o.quad(s(T.o,x,T.h+260),s(S.o,_,S.h+260),s(t+500,_,e+900),s(t+500,x,e+900)),a.quad(s(T.o-8,x,T.h),s(S.o-8,_,S.h),s(S.o-8,_,S.h+260),s(T.o-8,x,T.h+260));let L=(k,I)=>{let N=Ee(T.o,E[0],I),U=Ee(S.o,R[0],I),H=Ee(T.h,E[1],I),O=Ee(S.h,R[1],I);return s(Ee(N,U,k),Ee(x,_,k),Ee(H,O,k)-22)};a.quad(L(.14,.2),L(.86,.2),L(.86,.5),L(.14,.5)),a.quad(L(.14,.58),L(.86,.58),L(.86,.9),L(.14,.9)),h.quad(L(.08,.03),L(.92,.03),L(.92,.12),L(.08,.12),[0,0,960,0,960,240,0,240]),r.halos.push([i+(T.o+S.o)/2,(T.h+S.h)/2-60,(x+_)/2,700])}for(let M of[0,f.length-1])o.quad(s(d[M].o,f[M],d[M].h+260),s(t+500,f[M],e+900),s(t+250,f[M],e+150),s(d[M].o,f[M],d[M].h));let p=[];for(let M of[-1350,1350]){let x=s(300,M*.72,e+2900),_=s(t+300,M,e+3500),T=s(t+500,M,e-900),S=d[M<0?2:4],E=s(S.o,M,S.h+380);l.girder(_,x,420),l.girder(E,x,340),l.girder(T,_,480),l.girder(E,s(t+300,M,e+1100),340);for(let R of[.3,.62])l.girder([Ee(_[0],x[0],R),Ee(_[1],x[1],R),Ee(_[2],x[2],R)],[Ee(s(t,M,0)[0],E[0],R+.25),M,S.h+380],240);o.block(x[0],x[1],x[2]-260,520,520,520,.4),h.quad([x[0]-270,x[1]-220,x[2]-200],[x[0]-270,x[1]+220,x[2]-200],[x[0]-270,x[1]+220,x[2]+200],[x[0]-270,x[1]-220,x[2]+200],[0,0,440,0,440,400,0,400]),r.halos.push([x[0]-280,x[2],x[1],820]),ds(r,_[0],_[1],_[2]+200,170),p.push(x)}for(let M of[-1,1]){let x=M*4150;o.quad(s(350,x-M*20,0),s(t+300,x-M*20,0),s(t+300,x-M*20,e+700),s(1500,x-M*20,700)),c.bar(s(1500,x+M*10,740),s(t+250,x+M*10,e+740),44);let _=s(t+700,M*4500,e+4e3);l.girder(s(t+300,M*4300,0),_,260);for(let O of M<0?[0,1,2]:[6,5,4])u.bar(_,s(d[O].o,f[O],d[O].h+260),30);ds(r,_[0],_[1],_[2],170);let T=fs(r.ring,O=>O.x>0&&O.y*M>3600&&O.x>1200),S=O=>Math.min(1,Math.max(0,(Math.abs(O.y)-3600)/3e3*.55+(i-O.x)/(i-1200)*.45)),E=O=>{let B=S(O),j=Ee(t-1300,2100,B),ne=Ee(1300,30,B),ue=Ee(e+950,e+250,pa(B))+500*B*B;return{c:j,w:ne,h:ue}};_n(o,T,O=>{let B=E(O);return[[B.c-B.w,B.h],[B.c+B.w,B.h-B.w*.25],[B.c+B.w,B.h-B.w*.25+170],[B.c-B.w,B.h+170]]},!0),_n(h,T.filter(O=>S(O)<.8),O=>{let B=E(O);return[[B.c-B.w*.86,B.h-24],[B.c-B.w*.86+230,B.h-50]]});for(let O of Sn(T,1500))if(S(O)<.8){let B=E(O),j=Le(O,B.c-B.w,B.h);r.halos.push([j[0],j[2],j[1],560])}for(let[O,B]of[2e3,2700,3400].entries()){let j=1-B/3950,ne=t-2500-2300*j+60,ue=e+900+1050*j-40,me=new J;me.quad(s(ne,M*(B-190),ue),s(ne,M*(B+190),ue),s(ne,M*(B+190),ue-900),s(ne,M*(B-190),ue-900),[0,0,0,0,0,1,0,1]),n.add(me.geometry(),0,0,0,O===1?"#1a1f2a":da(ot[M<0?0:1],.6),pe.cloth)}let[R,L]=[-7500,M*7900];l.girder([R,L,0],[R,L,5200],380);let k=Math.hypot(R,L*.5),I=-R/k,N=-L*.5/k,U=(O,B,j)=>[R-N*O+I*j,L+I*O+N*j,B];h.quad(U(-900,4900,260),U(900,4900,260),U(900,6100,200),U(-900,6100,200),[0,0,1800,0,1800,1200,0,1200]),o.quad(U(-980,4820,230),U(980,4820,230),U(980,6180,170),U(-980,6180,170)),r.halos.push([R+I*300,5500,L+N*300,1500]),ds(r,R,L,6200,150);let H=ot[M<0?0:1];fa(r,0,M*9100,1950,3600,1300,H,null,!0);for(let O of[-2150,2150]){o.quad([O-170,M*9e3,0],[O+170,M*9e3,0],[O+90,M*8900,4e3],[O-90,M*8900,4e3]);let B=new J;B.bar([O,M*8960,500],[O,M*8880,3950],46),n.add(B.geometry(),0,0,0,H,pe.glow)}}for(let M of[-1,1])P_(r,M);k_(r),I_(r,-11400);for(let M of p)u.bar(M,[0,M[1]*.4,5700],30);for(let M of[-1,1])u.bar([0,M*5750,4250],[0,M*450,5700],30);n.add(o.geometry(),0,0,0,"#343c4b"),n.add(a.geometry(),0,0,0,"#98a4bd"),n.add(l.geometry(),0,0,0,"#485163",pe.girder),n.add(c.geometry(),0,0,0,"#cfdcff",pe.led),n.add(h.geometry(),0,0,0,"#f2f6ff",pe.lamps),Nn()&&(n.add(u.geometry(),0,0,0,"#262c37"),L_(n)),Ec(r,{n:44,near:17e3,far:27e3,low:3e3,high:11e3,wide:2e3,colors:["#262c40","#2c2a42","#222a3a"]});let y=new Yn(1,3).scale(2300,620,620);n.add(y,9500,11500,12500,"#aeb7c6",0,.7);let g=new J,m=Math.cos(.7),w=Math.sin(.7),b=(M,x,_)=>[9500+M*m+x*w,11500-M*w+x*m,12500+_];for(let[M,x]of[[0,1],[0,-1],[1,0],[-1,0]])g.quad(b(-1300,M*380,x*380),b(-2300,M*200,x*200),b(-2500,M*1e3,x*1e3),b(-1950,M*1e3,x*1e3));n.add(g.geometry(),0,0,0,"#e0a83c");let v=new J;v.bar(b(-350,0,-680),b(450,0,-680),190),n.add(v.geometry(),0,0,0,"#ffdf9a",pe.glow)}var D_={night:x_,dome:M_,downtown:__,park:S_,temple:T_,neon:R_,grand:F_};function og(r){let{v:e}=r;if(e.props.banners&&p_(r,e.props.banners,520),e.props.poles){let t=[];for(let n of[-1,1])for(let i of[-4300,-2150,0,2150,4300])t.push([n*(Math.abs(i)>4e3?4550:4760),i]);for(let n of[-1,1])for(let i of[-2100,2100])t.push([i,n*6330]);ig(r,t,1750,e.props.poles,520)}e.place&&D_[e.place](r),Nn()||r.halos.splice(0,r.halos.length,...r.halos.filter(([t,n,i])=>n<6200&&!_i(t,i,n)))}var Ir=se.sideX,Fr=se.backY,ga=se.goalDepth,Ac=Ir+800,Cc=Fr+ga+700,v0=se.cornerSum+1131,O_=1200,U_=`
varying vec3 vP;
void main() {
  vP = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,N_=`
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uApron;
uniform vec3 uFar;
uniform float uPattern;
uniform float uSpill;
uniform float uRing;
uniform float uSun;
uniform float uDay;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
uniform sampler2D tStone;
uniform vec4 uHorizon; // seen from the pitch the ground meets the sky in its own colour (w: 1 on)
varying vec3 vP;
${ss}
${ns}
void main() {
  vec2 w = vP.xz;
  vec3 team = mix(uTeam0, uTeam1, smoothstep(-max(fwidth(w.y), 1.0), max(fwidth(w.y), 1.0), w.y));
  vec2 P = abs(w);
  float d = length(w);
  vec3 col;
  if (uPattern < 0.5) {
    // Square tiles.
    vec2 id = floor(w / 600.0);
    float tvis = 1.0 - smoothstep(0.05, 0.12, length(fwidth(w / 600.0)));
    col = mix(uA, uB, mix(0.35, hash12(id) * 0.7, tvis));
    col *= 1.0 - 0.35 * grid(w, 600.0);
  } else if (uPattern < 1.5) {
    // Hex tiles.
    vec2 huv = w / 340.0;
    vec3 hc = hexCell(huv);
    float fw = fwidth(huv.x) + fwidth(huv.y);
    float hvis = 1.0 - smoothstep(0.06, 0.16, fw);
    col = mix(uA, uB, mix(0.5, hash12(hc.yz), hvis));
    col *= 1.0 - 0.4 * (1.0 - smoothstep(0.0, max(0.04, fw), hc.x)) * hvis;
  } else if (uPattern < 2.5) {
    // Flagstones.
    vec2 pv = paving(w, vec2(520.0, 300.0));
    col = mix(uA, uB, pv.y) * (1.0 - 0.4 * pv.x);
  } else if (uPattern < 3.5) {
    // Asphalt, wet in patches.
    col = mix(uA, uB, vnoise(w / 700.0)) * (0.9 + 0.2 * mix(0.5, vnoise(w / 80.0), 1.0 - smoothstep(0.06, 0.2, length(fwidth(w / 80.0)))));
    col *= 1.0 + 0.25 * smoothstep(0.6, 0.85, vnoise(w / 1100.0 + 4.0));
  } else if (uPattern > 7.5) {
    // The city: pavement slabs close in, then the road (asphalt, a dashed centre line and a
    // kerb), then the blocks' own ground.
    vec2 pv = paving(w, vec2(300.0, 300.0));
    vec3 slab = mix(uApron, uApron * 0.86, pv.y) * (1.0 - 0.3 * pv.x);
    float o = sdOct(P, 0.0);
    vec3 road = mix(uA, uB, vnoise(w / 700.0)) * (0.9 + 0.2 * mix(0.5, vnoise(w / 80.0), 1.0 - smoothstep(0.06, 0.2, length(fwidth(w / 80.0)))));
    float lane = band(o - 900.0, 14.0) * stripes(atan(w.y, w.x) * 6000.0, 700.0, 0.5);
    road = mix(road, vec3(0.85, 0.7, 0.35), lane * 0.7);
    road = mix(road, vec3(0.75), band(o - 660.0, 10.0) * 0.6 + band(o - 1140.0, 10.0) * 0.6);
    col = o < 640.0 ? slab : (o < 1160.0 ? road : slab * 0.8);
  } else if (uPattern > 6.5) {
    // A sunny promenade: pale slabs close in, then a lawn mown in broad stripes.
    vec3 lawn = vec3(0.2, 0.36, 0.17) * (0.88 + 0.24 * vnoise(w / 900.0));
    lawn *= 1.0 + 0.08 * (stripes(w.y, 1400.0, 0.5) - 0.5) * 2.0;
    vec2 pv = paving(w, vec2(400.0, 400.0));
    vec3 slab = mix(uA, uB, pv.y) * (1.0 - 0.22 * pv.x);
    col = mix(lawn, slab, fill(sdOct(P, -1150.0)));
  } else if (uPattern > 5.5) {
    // Temple garden: flagstones close in, then a lawn strewn with blossom.
    vec3 lawn = vec3(0.12, 0.16, 0.13) * (0.85 + 0.3 * vnoise(w / 900.0));
    vec2 pv = paving(w, vec2(520.0, 300.0));
    vec3 flag = mix(uA, uB, pv.y) * (1.0 - 0.4 * pv.x);
    col = mix(lawn, flag, fill(sdOct(P, -2300.0)));
    float pfw = fwidth(w.x / 70.0);
    float petD = length(fract(w / 70.0) - 0.5);
    float pet = step(0.93, hash12(floor(w / 70.0))) * (1.0 - smoothstep(0.22, 0.32, petD)) * (1.0 - smoothstep(0.08, 0.2, pfw));
    vec3 pink = vec3(0.86, 0.52, 0.7);
    col = mix(col, pink, pet * 0.35 + 0.04 * smoothstep(0.08, 0.2, pfw));
  } else {
    // Grass; checker paving close in (pattern 5).
    vec3 grass = vec3(0.105, 0.18, 0.11) * (0.85 + 0.3 * vnoise(w / 900.0));
    col = grass;
    if (uPattern > 4.5) {
      float ca = stripes(w.x, 400.0, 0.5);
      float cb = stripes(w.y, 400.0, 0.5);
      vec3 pave = mix(uA, uB, ca + cb - 2.0 * ca * cb);
      col = mix(grass, pave, fill(sdOct(P, -2600.0)));
    }
  }
  // The walkway round the arena.
  float dO = sdOct(P, 0.0);
  col = mix(col, uApron * (0.94 + 0.12 * vnoise(w / 300.0)), fill(dO - 620.0) * 0.9);
  // Spill light from the arena (tinted by each half's team), a team LED line round the walkway, then the night.
  float near = exp(-max(dO, 0.0) / 2600.0);
  col *= mix(0.72 + 0.5 * near, 1.0, uDay);
  vec3 spill = mix(uTeam0, uTeam1, smoothstep(-2500.0, 2500.0, w.y)) * uSpill * 0.22 * exp(-max(dO, 0.0) / 2000.0);
  float rd = abs(dO - 640.0);
  float ringL = uRing * (band(rd, 12.0) + 0.1 * (1.0 - smoothstep(12.0, 220.0, rd)));
  col *= uSun;
  // The slabs' relief, their shine, and what the stands and the trees shade.
  vec4 g1 = texture2D(tStone, w / 900.0);
  vec4 g2 = texture2D(tStone, w / 230.0);
  vec3 n = normalize(vec3((g1.x + g2.x - 1.0) * 0.8, 1.0, (g1.y + g2.y - 1.0) * 0.8));
  col *= 0.92 + 0.16 * g1.w;
  vec3 V = normalize(cameraPosition - vP);
  vec3 c = litBy(toLin(col), n, V, uPattern < 2.0 || uPattern > 7.5 ? g1.z * 0.62 : g1.z, vec3(0.04), 1.0, placeShadow(vP));
  c += toLin(spill) * 2.4 + toLin(mix(team, vec3(1.0), 0.2)) * ringL * 1.8;
  c = air(c, vP);
  c = mix(c, toLin(uFar), smoothstep(9000.0, 30000.0, d) * (1.0 - uHorizon.w));
  c = mix(c, uHorizon.rgb, smoothstep(9000.0, 46000.0, d) * uHorizon.w);
  gl_FragColor = vec4(c, 1.0);
}
`,B_=`
attribute float aU;
attribute float aV;
attribute float aK;
attribute float aS;
attribute vec2 aN;
uniform vec3 uCam;
varying vec3 vP;
varying float vU;
varying float vV;
varying float vK;
varying float vS;
varying float vFace;
attribute vec4 aQ;
varying vec4 vQ;
void main() {
  vP = position;
  vU = aU;
  vQ = aQ;
  // A stand that comes down round the corners is the full profile scaled: its
  // seats keep their real size (fewer rows), its walls and ribbons scale with it.
  float k = mod(aK, 10.0);
  vV = (k > 0.5 && k < 1.5) || k > 4.5 ? aV : aV / aS;
  vK = aK;
  vS = aS;
  // How squarely this section faces the camera's side of the arena (1: it stands
  // between the camera and the pitch). Off for a camera over the middle.
  float cl = length(uCam.xz);
  vFace = cl > 4000.0 ? dot(uCam.xz / cl, aN) : -1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,H_=`
uniform vec3 uSeat;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
uniform vec3 uFascia;
uniform vec3 uStruct;
uniform vec3 uLed0;
uniform vec3 uLed1;
uniform float uFill;
uniform float uTeamShare;
uniform float uHue;
uniform float uLit;
uniform float uLedTeam;
uniform float uTifo;
uniform float uShow;
uniform float uPerim;
uniform float uTime;
uniform float uArch;
varying vec3 vP;
varying float vU;
varying float vV;
varying float vK;
varying float vS;
varying float vFace;
${ss}
${ns}
${hs}
// The crowd: coloured eggs. vQ: how much a row drops along itself (the egg stands upright on it all the same), and the
// height an egg has in it (uu; 0: nobody, the end of a row that a falling stand cuts off). z: the place along the
// stand's front edge, the same for every row, so the aisles run straight up; w: how fast that goes with the row's own length.
varying vec4 vQ;
const float SEAT = 84.0;
// x: how far this point is from the middle of its seat (uu).
float aisleAt(float x) { return step(fract((vQ.z - x * vQ.w) / 2350.0), 92.0 / 2350.0); }
// q from the middle of its foot (uu), h tall: x cover, y light.
vec2 egg(vec2 q, float h, float px) {
  float n = 2.0 * q.y / h - 1.0;
  float w = h * 0.37 * (1.0 - 0.2 * n);
  float e = length(vec2(q.x / w, n));
  float aa = clamp(px / (h * 0.4), 0.03, 0.7);
  float shine = 1.0 - smoothstep(0.0, 0.42, length(vec2(q.x / w + 0.3, n - 0.42)));
  return vec2(1.0 - smoothstep(1.0 - aa, 1.0 + aa * 0.4, e), 0.66 + 0.26 * smoothstep(-1.0, 0.7, n) - 0.12 * smoothstep(0.3, 1.0, q.x / w) + 0.2 * shine);
}
// Its colour: any, softened, some near white, a share in the side's own.
vec3 shell(float h1, float h2, float h3, float fans, vec3 team) {
  vec3 hc = clamp(abs(fract(fract(h2 * 7.31) + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
  vec3 c = mix(vec3(0.72), hc, h1 > 0.88 ? 0.05 : 0.66) * (0.74 + 0.22 * h1);
  c = mix(h2 < 0.5 ? mix(uC0, uC1, h2 * 2.0) : mix(uC1, uC2, h2 * 2.0 - 1.0), c, max(uHue, 0.78));
  return mix(c, team * (0.72 + 0.36 * h1), step(h3, fans) * 0.9);
}
void main() {
  // The section the camera looks across stays, trimmed only where it would hide the pitch.
  if (vFace > 0.85 && hidesArena(vP)) discard;
  float kind = mod(vK, 10.0);
  float tier = floor(vK / 10.0 + 0.01);
  vec3 team = mix(uTeam0, uTeam1, smoothstep(-60.0, 60.0, vP.z));
  vec3 led = uLedTeam > 0.5 ? mix(team, vec3(1.0), 0.15) : mix(uLed0, uLed1, mod(tier, 2.0));
  // Distance round the bowl from the middle of the far side, the same on both halves: the
  // running lights leave from halfway and run out toward each end.
  float sRun = atan(abs(vP.z), vP.x) * 8000.0;
  // Lit from the arena: the lower rows more.
  float lit = uLit * (0.72 + 0.28 * clamp(1.0 - vP.y / 6000.0, 0.0, 1.0));
  // Behind each goal at the finals, the supporters' end.
  float ends = uTifo * step(${ls(Cc-300)}, abs(vP.z)) * step(abs(vP.x), 3600.0);
  // Round the corners and behind the goals at the finals: the boards all in the side's colour.
  float chevZone = uTifo * step(4600.0, abs(vP.z));
  vec3 col;
  // How much of the colour is light of its own (LEDs, screens, flashes), its reflectance, how open to the sky.
  float em = 0.0;
  float rough = 0.85;
  float ao = 1.0;
  if (kind < 0.5) {
    rough = 0.42;
    // The front wall: dark, boards in a faint glow of the ribbon colour, a lit line along the top.
    col = uFascia * lit;
    col += led * 0.09 * stripes(vU, 1500.0, 0.86) * fill(abs(vV - 200.0) - 120.0) * (1.0 - chevZone);
    float top = band(vV - 390.0, 14.0) * 0.85;
    col = mix(col, led * (0.85 + 0.15 * sin(sRun / 1100.0 - uTime * 2.1)), top);
    // Round the ends, at the finals: a plain lit board under it.
    float cb = 0.42 * stripes(vU, 1500.0, 0.94);
    col = mix(col, led * 0.8, cb * fill(abs(vV - 200.0) - 110.0) * chevZone * 0.75);
    // At the finals, along the sides: LED boards in panels laid out from halfway (a gap on
    // the line, each half in its team's colour), a slow light running out from halfway.
    vec2 bq = vec2((fract(abs(vP.z) / 1800.0) - 0.5) * 1800.0, vV - 200.0);
    float panelB = fill(abs(bq.y) - 120.0) * fill(abs(bq.x) - 860.0) * uShow * (1.0 - chevZone);
    float wipe = smoothstep(0.82, 1.0, fract(sRun / 7000.0 - uTime * 0.11));
    vec3 ad = led * (0.32 + 0.2 * smoothstep(-120.0, 120.0, bq.y) + 0.5 * wipe);
    ad = mix(ad, mix(led, vec3(1.0), 0.35), band(bq.y + 105.0, 6.0) * 0.8);
    col = mix(col, ad, panelB);
    em = max(top, max(cb * fill(abs(vV - 200.0) - 110.0) * chevZone * 0.75, panelB * 0.7));
  } else if (kind < 1.5) {
    // Rows on the slope (vS: the row), most seats taken. One aisle every 28 seats. Far away, the average.
    vec2 cell = vec2(vU / SEAT, vV / 105.0);
    vec2 id = vec2(floor(cell.x), vS);
    vec2 f = vec2(fract(cell.x), clamp(cell.y - vS, 0.0, 1.0));
    float h1 = hash12(id + tier * 37.0);
    float h2 = hash12(id + 91.7);
    float h3 = hash12(id + 13.3);
    float aisle = aisleAt((f.x - 0.5) * SEAT);
    float person = step(h1, uFill) * (1.0 - aisle) * step(1.0, vQ.y);
    vec2 q = vec2((f.x - 0.5) * SEAT, 0.0);
    q.y = f.y * 105.0 - 9.0 + q.x * vQ.x;
    vec2 who = egg(q, max(vQ.y, 1.0), max(fwidth(vU), fwidth(vV)));
    vec3 seat = mix(uSeat, uStruct * 1.2, aisle);
    vec3 c = mix(seat * (0.7 + 0.3 * f.y), shell(fract(h1 * 5.3), h2, h3, uTeamShare, team) * who.y, person * who.x);
    vec2 fwc = fwidth(cell);
    float far = smoothstep(0.15, 0.4, max(fwc.x, fwc.y));
    vec3 avgShirt = mix(mix((uC0 + uC1 + uC2) / 3.0, vec3(0.62, 0.6, 0.59), 0.78), (uTeam0 + uTeam1) * 0.5, uTeamShare * 0.85);
    vec3 avg = mix(uSeat, mix(avgShirt, team, uTeamShare * 0.6), uFill * 0.5) * 0.86;
    float screen = 0.0;
    if (ends > 0.5) {
      // Most in the team's shirt, some in white or their own colours, scarves up in a slow
      // wave; the front tier gives its centre to a big dark screen in the team's colour.
      vec3 fan = shell(fract(h1 * 5.3), h2, h3, 0.62, team);
      fan *= 0.85 + 0.25 * smoothstep(-0.3, 1.0, sin(vU / 700.0 - uTime * 2.4 + tier));
      c = mix(seat * (0.7 + 0.3 * f.y), fan * who.y, person * who.x);
      avg = mix(uSeat, mix(team * 0.8, vec3(0.6), 0.35), uFill * 0.42) * 0.86;
      vec2 sq = vec2(abs(vP.x), vV - 1300.0);
      float sd = sdBox(sq, vec2(1500.0, 520.0));
      screen = fill(sd) * step(tier, 0.5);
      vec3 scr = team * (0.1 + 0.08 * smoothstep(520.0, -520.0, sq.y));
      scr = mix(scr, mix(team, vec3(1.0), 0.25) * 0.6, max(band(length(sq) - 300.0, 26.0), fill(length(sq) - 120.0)));
      scr = mix(scr, uFascia * 0.6, band(sd + 40.0, 40.0));
      c = mix(c, scr, screen);
      avg = mix(avg, scr, screen);
    }
    col = mix(c, avg, far) * mix(lit, 1.0, screen);
    em = screen * 0.7;
    // A row stands in the shade of the one in front.
    ao = mix(0.7 + 0.3 * smoothstep(0.0, 0.7, f.y), 0.82, far);
    if (uShow > 0.0) {
      // The finals: three slow spotlights wander round the bowl, each tinted by the half
      // it lights; here and there a camera flash.
      float spot = 0.0;
      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float cu = mod(uTime * (380.0 + 110.0 * fi) + fi * 0.33 * uPerim, uPerim);
        float du = abs(vU - cu);
        du = min(du, uPerim - du);
        float cv = 1100.0 + 650.0 * sin(uTime * (0.45 + 0.1 * fi) + fi * 2.1);
        spot += exp(-(du * du) / (1000.0 * 1000.0) - (vV - cv) * (vV - cv) / (650.0 * 650.0));
      }
      col *= 1.0 + mix(team, vec3(1.0), 0.4) * min(spot, 1.0) * 1.1 * uShow * (1.0 - screen);
      // A flash is a point (a phone held up); far off, where a seat is under a pixel, the seat.
      float flash = step(0.998, hash12(id + floor(uTime * 7.0) * 7.31)) * person;
      float dotF = 1.0 - smoothstep(0.06, 0.16, length((f - vec2(0.5, 0.78)) * vec2(1.0, 0.6)));
      float fl = flash * mix(dotF, 0.6, far) * uShow;
      col = mix(col, vec3(1.0), fl);
      em = max(em, fl * 1.6);
    }
  } else if (kind < 2.5) {
    // The riser between tiers: an LED ribbon in panels.
    col = uFascia * lit;
    float panel = (0.78 + 0.22 * stripes(vU, 900.0, 0.92)) * (0.82 + 0.18 * sin(vU / 1400.0 - uTime * 1.6 + tier * 1.3));
    float pat = panel;
    em = fill(abs(vV - 190.0) - 120.0) * 0.85;
    col = mix(col, led * pat, em);
    rough = 0.42;
  } else if (kind < 3.5) {
    col = uStruct * lit;
  } else if (kind > 4.5 && kind < 5.5) {
    // The crowd as a camera on the pitch sees it: each row standing in front of the step behind (vS: the row).
    float rowId = vS + tier * 37.0;
    float x = vU / SEAT + 0.5 * mod(vS, 2.0);
    float id = floor(x);
    float h1 = hash12(vec2(id, rowId));
    float h2 = hash12(vec2(id + 91.7, rowId));
    float h3 = hash12(vec2(id + 13.3, rowId));
    float aisle = aisleAt((fract(x) - 0.5) * SEAT);
    // The supporters' ends wear their side's colour; elsewhere a share of each half does.
    float fans = max(uTeamShare, 0.62 * ends);
    // Some bounce with the game.
    float keen = step(0.55, fract(h3 * 5.7));
    float up = keen * 9.0 * abs(sin(uTime * (2.2 + 1.6 * h1) + h2 * 6.28));
    float tall = max(vQ.y, 1.0) * (0.88 + 0.12 * h2);
    vec2 q = vec2((fract(x) - 0.5 + (h1 - 0.5) * 0.1) * SEAT, vV - up);
    q.y += q.x * vQ.x;
    vec2 pr = egg(q, tall, max(fwidth(vU), fwidth(vV)));
    float here = step(fract(h1 * 3.1 + h2), uFill) * (1.0 - aisle) * step(1.0, vQ.y);
    vec3 seat = mix(uSeat * (0.35 + 0.5 * clamp(vV / 110.0, 0.0, 1.0)), uStruct * 1.3, aisle);
    col = mix(seat, shell(fract(h1 * 5.3), h2, h3, fans, team) * pr.y, pr.x * here);
    // Too far to tell people apart: their mean, with the unevenness of a crowd kept.
    float far = smoothstep(0.7, 1.5, max(fwidth(x), fwidth(vV) / 100.0));
    vec3 mean = mix(mix((uC0 + uC1 + uC2) / 3.0, vec3(0.62, 0.6, 0.59), 0.78), team * 0.85, fans * 0.8);
    mean *= 0.86 + 0.28 * hash12(vec2(floor(x / 3.0), rowId));
    col = mix(col, mix(uSeat * 0.6, mean, uFill * 0.72), far) * lit;
    em = 0.3;
    ao = 0.85;
    if (uShow > 0.0) {
      float dotF = 1.0 - smoothstep(12.0, 20.0, length(q - vec2(0.0, tall * 0.7)));
      float fl = step(0.9985, hash12(vec2(id, rowId) + floor(uTime * 7.0) * 7.31)) * here * uShow * mix(dotF, 0.6, far);
      col = mix(col, vec3(1.0), fl);
      em = max(em, fl * 1.7);
    }
  } else if (kind > 5.5 && kind < 6.5) {
    // The step a row stands on.
    col = mix(uSeat, uStruct, 0.25) * lit * 0.4;
  } else if (kind > 6.5 && kind < 7.5) {
    // Stone arches, lit from inside, one storey high (uArch).
    float bw = 520.0;
    float x = (fract(vU / bw) - 0.5) * bw;
    float spring = uArch * 0.55;
    float ow = 175.0;
    float d = vV < spring ? max(abs(x) - ow, 26.0 - vV) : length(vec2(x, vV - spring)) - ow;
    float open = fill(d);
    vec2 pv = paving(vec2(vU, vV), vec2(170.0, 80.0));
    col = uFascia * (0.82 + 0.3 * pv.y) * (1.0 - 0.3 * pv.x) * lit;
    // The arch's own ring of stones, a sill and a cornice.
    col = mix(col, uFascia * 1.18 * lit, band(d - 26.0, 24.0) * 0.8);
    col *= 1.0 - 0.45 * band(vV - uArch + 40.0, 9.0) - 0.3 * band(vV - uArch + 14.0, 7.0);
    float deep = smoothstep(spring + ow, 0.0, vV);
    vec3 warm = uLed0 * (0.22 + 0.62 * deep) * (0.72 + 0.28 * smoothstep(ow, 0.0, abs(x)));
    col = mix(col, warm, open);
    em = open * (0.25 + 0.55 * deep);
    // People at the balustrade.
    float rail = open * step(vV, 150.0);
    col = mix(col, uStruct * 0.35, rail * step(0.35, fract(vU / 52.0)) * step(26.0, vV));
  } else if (kind > 7.5 && kind < 8.5) {
    // Boxes between two tiers: glass, some of them lit, people's shadows in them.
    float bw = 620.0;
    vec2 q = vec2((fract(vU / bw) - 0.5) * bw, vV);
    float on = step(0.3, hash12(vec2(floor(vU / bw), tier + 3.0)));
    float win = fill(abs(q.x) - 280.0) * fill(abs(vV - vS * 0.5) - vS * 0.36);
    vec3 room = mix(uFascia * 0.7, vec3(1.0, 0.8, 0.56) * (0.42 + 0.3 * vV / vS), on);
    float who = egg(vec2((fract(vU / 130.0) - 0.5) * 130.0, vV - vS * 0.1), 110.0, 5.0).x * step(0.45, hash12(vec2(floor(vU / 130.0), tier)));
    room = mix(room, room * 0.25, who);
    col = mix(uFascia * 1.4 * lit, room, win);
    rough = mix(0.7, 0.12, win);
    em = win * on * 0.6;
  } else if (kind > 8.5) {
    // The wall at the top: ribs, panels, a line of light along it.
    float rib = band((fract(vU / 760.0) - 0.5) * 760.0, 34.0);
    col = mix(uStruct * (0.72 + 0.12 * hash12(vec2(floor(vU / 760.0), 5.0))), uStruct * 1.35, rib) * lit;
    col *= 1.0 - 0.3 * band((fract(vV / 230.0) - 0.5) * 230.0, 5.0);
    em = band(vV - vS + 60.0, 12.0) * 0.7;
    col = mix(col, led * 0.9, em);
  } else {
    // A stand's end wall: the structure's colour a shade lighter, a lit line under its top edge.
    col = uStruct * lit * 1.25;
    if (uArch > 1.5) {
      // In stone, where the stands are.
      vec2 pv = paving(vec2(vU, vP.y), vec2(340.0, 160.0));
      col *= (0.78 + 0.3 * pv.y) * (1.0 - 0.35 * pv.x);
    }
    em = band(vV - 40.0, 10.0) * 0.8;
    col = mix(col, led * 0.85, em);
  }
  vec3 V = normalize(cameraPosition - vP);
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP)));
  if (dot(n, V) < 0.0) n = -n;
  vec3 alb = toLin(col);
  vec3 c = litBy(alb, n, V, rough, vec3(0.04), ao, placeShadow(vP + n * 30.0));
  c = mix(c, alb * 1.75, min(em, 1.0)) + alb * max(em - 1.0, 0.0) * 4.0;
  gl_FragColor = vec4(air(c, vP), 1.0);
}
`,z_=`
attribute vec3 aCol;
attribute float aGlow;
attribute float aU;
attribute float aV;
uniform float uTime;
varying vec3 vC;
varying vec3 vN;
varying vec3 vP;
varying float vG;
varying float vU;
varying float vV;
void main() {
  vC = aCol;
  vU = aU;
  vV = aV;
  vN = normal;
  vP = position;
  vG = aGlow;
  // Cloth in the wind, more at its free end.
  if (aGlow > 10.5 && aGlow < 11.5) vP += normal * aV * 26.0 * sin(uTime * 2.6 + position.x * 0.006 + position.z * 0.006 - aV * 2.2);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.0);
}
`,V_=`
uniform float uLit;
uniform float uTime;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
varying vec3 vC;
varying vec3 vN;
varying vec3 vP;
varying float vG;
varying float vU;
varying float vV;
uniform vec4 uHorizon;
uniform float uCool;
${ss}
${ns}
${hs}
// What stands far off fades into the horizon, its foot first.
vec3 distant(vec3 c) {
  float d = length(vP.xz);
  float f = smoothstep(9000.0, 62000.0, d) * (0.45 + 0.55 * exp(-vP.y / 5000.0));
  return mix(c, uHorizon.rgb, f * 1.15 * uHorizon.w);
}
// A made-up sign in a unit cell: bars on a three by three frame, each there or not.
float glyph(vec2 f, vec2 id) {
  vec2 p = (f - 0.5) / 0.38;
  float d = 9.0;
  for (int i = 0; i < 3; i++) {
    float t = float(i) - 1.0;
    float a = hash12(id + t * 3.7 + 1.3), b = hash12(id * 1.7 + t * 5.1 + 8.1);
    d = min(d, sdSegment(p, vec2(a < 0.25 ? 0.0 : -0.9, t * 0.85), vec2(a > 0.75 ? 0.1 : 0.9, t * 0.85)) + (a > 0.9 ? 9.0 : 0.0));
    d = min(d, sdSegment(p, vec2(t * 0.8, b < 0.35 ? 0.0 : -0.9), vec2(t * 0.8, b > 0.7 ? 0.0 : 0.9)) + (b > 0.85 ? 9.0 : 0.0));
  }
  return d;
}
void main() {
  if (hidesArena(vP)) discard;
  int k = int(vG + 0.5);
  if (k == 2) {
    gl_FragColor = vec4(distant(air(toLin(vC) * 2.6, vP)), 1.0);
    return;
  }
  if (k == 8) {
    vec2 id = floor(vec2(vU, vV));
    float fw = max(fwidth(vU), fwidth(vV));
    float g = 1.0 - smoothstep(0.1, 0.1 + max(fw * 3.0, 0.04), glyph(fract(vec2(vU, vV)), id + floor(vC.rg * 97.0)));
    float halo = exp(-3.5 * max(glyph(fract(vec2(vU, vV)), id + floor(vC.rg * 97.0)), 0.0));
    g = mix(g, 0.42, smoothstep(0.25, 0.6, fw));
    vec3 c = toLin(vC) * (0.07 + 0.22 * halo + 2.6 * g) + vec3(0.6) * g * g;
    gl_FragColor = vec4(distant(air(c, vP)), 1.0);
    return;
  }
  if (k == 9) {
    // A screen of LED dots, still but for a slow breath: its light gathered low, a plain ring and disc in the middle.
    float r = length(vec2(vU, vV));
    float mark = max(band(r - 300.0, 24.0), fill(r - 110.0));
    float glow = exp(-(vV + 700.0) / 520.0) * (0.9 + 0.1 * sin(uTime * 0.6 + vU / 2600.0));
    float seam = 1.0 - 0.6 * band((fract(vU / 1350.0) - 0.5) * 1350.0, 7.0);
    vec2 cell = vec2(vU, vV) / 46.0;
    float dots = mix(1.0 - smoothstep(0.28, 0.46, length(fract(cell) - 0.5)), 0.5, smoothstep(0.2, 0.5, fwidth(cell.x) + fwidth(cell.y)));
    vec3 c = toLin(vC) * (0.02 + 0.15 * glow + 0.5 * mark) * seam * (0.35 + 1.3 * dots);
    gl_FragColor = vec4(distant(air(c * 1.3, vP)), 1.0);
    return;
  }
  if (k == 15) {
    vec2 cell = vec2(vU, vV) / 120.0;
    float lamp = mix(1.0 - smoothstep(0.26, 0.44, length(fract(cell) - 0.5)), 0.45, smoothstep(0.25, 0.7, max(fwidth(cell.x), fwidth(cell.y))));
    float gap = step(0.1, fract(vU / 960.0));
    gl_FragColor = vec4(air(toLin(vC) * (0.05 + 4.6 * lamp * gap), vP), 1.0);
    return;
  }
  if (k == 6) {
    // An LED line in the team colour of its half, a slow light running along it.
    // The light runs out from halfway toward each end (s: round the bowl from the far side's middle).
    vec3 team = mix(uTeam0, uTeam1, smoothstep(-60.0, 60.0, vP.z));
    float s = atan(abs(vP.z), vP.x) * 8000.0;
    float run = 0.7 + 0.3 * smoothstep(0.75, 1.0, fract(s / 5000.0 - uTime * 0.12));
    gl_FragColor = vec4(air(toLin(mix(team, vec3(1.0), 0.18) * run) * 2.2, vP), 1.0);
    return;
  }
  vec3 n = normalize(vN);
  vec3 V = normalize(cameraPosition - vP);
  if (dot(n, V) < 0.0) n = -n;
  vec3 c = vC * min(uLit, 1.1);
  float em = 0.0;
  float rough = 0.8;
  float wall = step(abs(n.y), 0.5);
  float ao = 0.75 + 0.25 * smoothstep(0.0, 500.0, vP.y);
  if (k == 7) {
    if (wall > 0.5) {
      // Offices and flats: small windows, whole floors lit here and there, the rest dark glass with the sky in it.
      vec2 cell = vec2(vU / 118.0, vV / 190.0);
      vec2 id = floor(cell), f = fract(cell);
      float seed = floor(hash12(floor(vC.rg * 1013.0)) * 400.0);
      float busy = hash12(vec2(id.y, seed));
      float h = hash12(id + seed);
      float on = step(busy > 0.9 ? 0.3 : 0.86, h);
      float fw = max(fwidth(cell.x), fwidth(cell.y));
      float win = (1.0 - smoothstep(0.32, 0.32 + max(fw, 0.05), abs(f.x - 0.5))) * (1.0 - smoothstep(0.27, 0.27 + max(fw, 0.05), abs(f.y - 0.5)));
      vec3 lamp = hash12(id + 7.7) < uCool ? vec3(0.6, 0.82, 1.0) : vec3(1.0, 0.75, 0.45);
      vec3 room = mix(c * 0.5, lamp * (0.3 + 0.6 * hash12(id + 3.7)), on);
      float far = smoothstep(0.45, 1.1, fw);
      float mean = busy > 0.9 ? 0.7 : 0.14;
      c = mix(mix(c * (0.9 + 0.2 * f.y), room, win), mix(c * 0.8, lamp * 0.7, mean * 0.42), far);
      em = mix(win * on, mean * 0.4, far);
      rough = mix(0.75, 0.15, win * (1.0 - on) * (1.0 - far));
    } else c *= 0.6;
  } else if (k == 10) {
    // Rock in bands and cracks; moss and bushes where it is not too steep.
    float nz = vnoise(vP.xz / 620.0 + vP.y / 1500.0);
    float fine = vnoise(vec2((vP.x + vP.z) * 1.6, vP.y * 0.9) / 230.0);
    c *= 0.62 + 0.45 * nz + 0.35 * fine;
    float grow = smoothstep(0.18, 0.5, n.y + (nz - 0.5) * 0.7 + (fine - 0.5) * 0.35) * vU;
    c = mix(c, vec3(0.2, 0.33, 0.19) * (0.55 + 0.9 * fine), grow);
  } else if (k == 11) {
    // Dyed cloth, the light half through it, a pale band across.
    c = mix(c, vec3(0.94), band(vV - 0.2, 0.035) * 0.75);
    c *= 0.86 + 0.2 * sin(vV * 7.0 - uTime * 2.6 + vP.x * 0.006 + vP.z * 0.006);
    em = 0.32;
  } else if (k == 12) {
    vec2 pv = paving(vec2(vU, vV), vec2(240.0, 110.0));
    c *= (0.78 + 0.4 * pv.y) * (1.0 - 0.4 * pv.x);
  } else if (k == 13) {
    float rib = stripesF(vU / 74.0, max(fwidth(vU / 74.0), 1e-4), 0.5);
    c *= (0.72 + 0.5 * rib) * (1.0 - 0.25 * band((fract(vV / 130.0) - 0.5) * 130.0, 7.0));
    rough = 0.45;
  } else if (k == 14) {
    // Leaves: the outline broken up, clumps in light and shade.
    float nz = 0.5 * (vnoise(vP.xy / 40.0 + vP.z / 90.0) + vnoise(vP.zy / 40.0 - vP.x / 90.0));
    float big = vnoise(vP.xz / 140.0 + vP.y / 110.0);
    if (dot(n, V) < 0.5 * nz && nz > 0.35) discard;
    n = normalize(n + (vec3(nz, big, fract(nz * 7.0)) - 0.5) * 0.9);
    c *= 0.55 + 0.55 * nz + 0.45 * big;
    em = 0.12;
  } else if (k == 16) {
    float t = abs(fract(vU) * 2.0 - 1.0);
    float bar = min(min(vV, 1.0 - vV) - 0.12, abs(t - vV) - 0.09);
    float fw = max(fwidth(vU), fwidth(vV));
    if (bar > 0.0 && fw < 0.45) discard;
    c *= 0.9;
    rough = 0.5;
  } else if (k == 18) {
    // Polished metal, floodlit from below: mostly what it reflects.
    vec3 m = toLin(c);
    vec3 o = litBy(m * 0.22, n, V, 0.22, m, 1.0, placeShadow(vP + n * 45.0));
    // The turf it reflects would turn its undersides green.
    o = mix(o, dot(o, vec3(0.3, 0.55, 0.15)) * vec3(0.92, 0.98, 1.12), 0.85);
    // The bright and dark bands of a stadium in silver: by where it reflects, broken softly across a flat face.
    float to = reflect(-V, n).y + 0.45 * sin(dot(vP, vec3(0.0009, 0.0021, 0.0017)));
    o += m * mix(vec3(0.03, 0.035, 0.05), vec3(0.42, 0.45, 0.52), smoothstep(-0.3, 1.0, to));
    gl_FragColor = vec4(distant(air(o, vP)), 1.0);
    return;
  } else if (k == 17) {
    float w1 = vnoise(vP.xz / 260.0 + uTime * 0.25), w2 = vnoise(vP.zx / 170.0 - uTime * 0.2);
    n = normalize(vec3((w1 - 0.5) * 0.1, 1.0, (w2 - 0.5) * 0.1));
    rough = 0.1;
    ao = 1.0;
  } else if (vG > 0.5 && vG < 1.5) {
    // Lit windows in bands on the walls.
    float h = fract(vP.y / 520.0);
    float win = fill(abs(h - 0.55) * 520.0 - 70.0) * wall;
    c = mix(c, vec3(1.0, 0.72, 0.42), win * 0.75);
    em = win * 0.75;
  } else if (vG > 2.5 && vG < 3.5) {
    // An arcade (u along it): two storeys of round arches lit warm from inside, a cornice
    // between them; far off, where an arch is a few pixels, the average.
    float bw = 470.0;
    float x = (fract(vU / bw) - 0.5) * bw;
    float st = floor(vP.y / 740.0);
    float y = vP.y - st * 740.0;
    float spring = 400.0;
    float ow = 150.0;
    float d = y < spring ? max(abs(x) - ow, 30.0 - y) : length(vec2(x, y - spring)) - ow;
    float open = fill(d) * step(st, 1.5) * wall;
    vec3 warm = vec3(1.0, 0.6, 0.3) * (0.5 + 0.45 * smoothstep(spring + ow, 0.0, y));
    c *= 1.0 - 0.35 * band(y - 725.0, 16.0) * step(st, 1.5) * wall;
    float far = smoothstep(0.08, 0.2, fwidth(vU / bw));
    float af = far * wall * step(st, 1.5);
    c = mix(mix(c, warm, open), mix(c, warm, 0.32), af);
    em = mix(open, 0.32, af) * 0.8;
  } else if (vG > 3.5 && vG < 4.5 && wall > 0.5) {
    // City blocks: a grid of windows, some lit (warm, a few cold), the rest dark glass.
    vec2 t = normalize(vec2(-n.z, n.x) + vec2(1e-4, 0.0));
    vec2 cell = vec2(dot(vP.xz, t) / 260.0, vP.y / 340.0);
    vec2 id = floor(cell);
    vec2 f = fract(cell);
    float h = hash12(id + vC.rg * 517.0);
    float win = (1.0 - smoothstep(0.26, 0.32, abs(f.x - 0.5))) * (1.0 - smoothstep(0.24, 0.3, abs(f.y - 0.55)));
    vec3 lit = h > 0.9 ? vec3(0.62, 0.8, 1.0) : vec3(1.0, 0.74, 0.42);
    vec3 glass = mix(c * 0.55, lit * (0.6 + 0.4 * hash12(id + 3.7)), step(0.4, h));
    float far = smoothstep(0.15, 0.4, max(fwidth(cell.x), fwidth(cell.y)));
    vec3 avg = mix(c, mix(c * 0.55, vec3(1.0, 0.74, 0.42) * 0.75, 0.6), 0.5);
    c = mix(mix(c, glass, win), avg, far);
    em = mix(win * step(0.4, h), 0.3, far);
    rough = mix(0.8, 0.12, win * (1.0 - far) * step(h, 0.4));
    // At street level, shopfronts: lit glass between dark piers, an awning line over them.
    float sh = step(vP.y, 380.0) * step(40.0, vP.y);
    float pier = 1.0 - smoothstep(0.38, 0.44, abs(fract(cell.x * 0.5) - 0.5));
    vec3 shop = mix(vec3(1.0, 0.8, 0.55) * (0.7 + 0.3 * hash12(floor(vec2(cell.x * 0.5, 0.0)) + vC.rg * 91.0)), c * 0.4, pier);
    c = mix(c, shop, sh);
    em = mix(em, 1.0 - pier, sh);
    float awn = band(vP.y - 400.0, 18.0);
    c = mix(c, vec3(0.12), awn);
    em *= 1.0 - awn;
  }
  vec3 alb = toLin(c);
  vec3 o = litBy(alb, n, V, rough, vec3(0.04), ao, placeShadow(vP + n * 45.0));
  gl_FragColor = vec4(distant(air(mix(o, alb * 1.5, em), vP)), 1.0);
}
`;function ps(r){let e=Ac,t=Cc,n=v0,i=O_,s=[],o=(l,c,h,u)=>{let f=s[s.length-1];s.push({x:l,y:c,nx:h,ny:u,u:f?f.u+Math.hypot(l-f.x,c-f.y):0})};if(r){let l=[];for(let c of[-1,1]){s.length=0;let h=12;for(let u=0;u<=h;u++){let f=-(n-e)+2*(n-e)*u/h;o(c*e,c*f,c,0)}l.push(s.slice())}return l}let a=[[e,-(n-e)],[e,n-e],[n-t,t],[-(n-t),t],[-e,n-e],[-e,-(n-e)],[-(n-t),-t],[n-t,-t]];for(let l=0;l<a.length;l++){let[c,h]=a[(l+a.length-1)%a.length],[u,f]=a[l],[d,p]=a[(l+1)%a.length],y=Math.hypot(u-c,f-h),g=Math.hypot(d-u,p-f),m=(u-c)/y,w=(f-h)/y,b=(d-u)/g,v=(p-f)/g,M=Math.acos(Math.max(-1,Math.min(1,m*b+w*v))),x=i*Math.tan(M/2),_=u-m*x,T=f-w*x,S=_-w*i,E=T+m*i,R=Math.atan2(w,m)-Math.PI/2,L=6;for(let k=0;k<=L;k++){let I=R+M*k/L;o(S+i*Math.cos(I),E+i*Math.sin(I),Math.cos(I),Math.sin(I))}}return s.push({...s[0],u:s[s.length-1].u+Math.hypot(s[0].x-s[s.length-1].x,s[0].y-s[s.length-1].y)}),[s]}var Pc=(()=>{let r=ps(!1)[0];return r[r.length-1].u})();function kc(r,e){let t=[],n=0,i=0,s=(o,a,l)=>{t.push([n,i,n+o,i+a,l]),n+=o,i+=a};if(e){let o=e.arch??0;return o?s(0,o,7):s(0,e.front??450,0),s(180,0,3),r.length?(r.forEach(([a,l],c)=>{s(a,a*l,1+10*c),c!==r.length-1&&(o?s(0,o,7+10*c):(s(0,380,2+10*c),e.boxes&&s(0,e.boxes,8+10*c)),s(220,0,3))}),o?s(0,o,7+10*r.length):s(0,e.back??700,9),s(300,0,3),t):(s(520,0,6),s(0,90,3),s(80,0,3),t)}return s(0,450,0),s(220,0,3),r.forEach(([o,a],l)=>{s(o,o*a,1+10*l),l<r.length-1&&(s(0,380,2+10*l),s(220,0,3))}),s(0,700,3),s(300,0,3),t}var G_=165,W_=r=>Math.abs(r.nx)>.93?{zone:"side",sign:Math.sign(r.x)}:Math.abs(r.ny)>.93?{zone:"end",sign:Math.sign(r.y)}:{zone:"corner",sign:Math.sign(r.x)},cg=(r,e)=>{let t=W_(e);return r.find(n=>n.zone===t.zone&&(!n.sign||n.sign===t.sign)&&(!n.half||n.half*e.y>0)&&Math.abs(e.y)>=(n.open??0))};function q_(r,e){let t=e.blocks,n=ba(ps(!1)[0],140).slice(0,-1),i=n.length,s=l=>{let c=n[(l%i+i)%i],h=cg(t,c);return h?t.indexOf(h)*10+(h.zone==="end"?c.y>0?1:2:h.zone==="corner"||h.open?(c.y>0?1:2)+(c.x>0?3:0):c.x>0?1:2):-1},o=0;for(;o<i&&s(o)===s(o-1);)o++;let a=[];for(let l=0;l<i;){let c=s(o+l),h=l;for(;h<i&&s(o+h)===c;)h++;if(c>=0){let u=t[Math.floor(c/10)],f=[];for(let m=l;m<=h;m++){let w=n[(o+m)%i];f.push(o+m>=i?{...w,u:w.u+Pc}:w)}let d=f[0].u+(u.trim??0),p=f[f.length-1].u-(u.trim??0),y=f.filter(m=>m.u>=d-1&&m.u<=p+1),g=u.zone==="corner"?y:y.filter((m,w)=>w%3===0||w===y.length-1);g.length>1&&a.push({run:g,prof:kc(r.stands.tiers.slice(0,u.tiers),e),scale:g.map(()=>1)})}l=h}return a}function X_(r,e){let t=r.stands.near,n=t?.blocks&&cg(t.blocks,e);if(!n)return[0,0];let i=kc(r.stands.tiers.slice(0,n.tiers),t).pop();return[i[2],i[3]]}function ba(r,e){let t=[r[0]];for(let n=1;n<r.length;n++){let i=r[n-1],s=r[n],o=Math.max(1,Math.ceil((s.u-i.u)/e));for(let a=1;a<=o;a++){let l=a/o,c=i.nx+(s.nx-i.nx)*l,h=i.ny+(s.ny-i.ny)*l,u=Math.hypot(c,h)||1;t.push({x:i.x+(s.x-i.x)*l,y:i.y+(s.y-i.y)*l,nx:c/u,ny:h/u,u:i.u+(s.u-i.u)*l})}}return t}var Ic=1700,Rc=(r,e=Ic,t=0)=>{if(r<e)return t;let n=Math.min(1,Math.max(0,(r-e)/(6100-e))),i=Math.max(.1,t);return i+(1-i)*n*n*(3-2*n)},ag=4100,ya=900,x0=300,hg=1500;function $_(r){let e={pos:[],nor:[],u:[]},t={pos:[],nor:[],u:[]},n=(c,h,u,f)=>{for(let d of[0,1,2,0,2,3])c.pos.push(h[d][0],h[d][2],h[d][1]),c.nor.push(u[0],u[2],u[1]),c.u.push(f[d])},i=(c,h,u)=>[c.x+c.nx*h,c.y+c.ny*h,u],s=ya,o=ya+x0,a=hg;for(let c=0;c<r.length-1;c++){let h=r[c],u=r[c+1],f=[h.u,u.u,u.u,h.u],d=[-(h.nx+u.nx)/2,-(h.ny+u.ny)/2,0];n(e,[i(h,s,0),i(u,s,0),i(u,s,a),i(h,s,a)],d,f),n(e,[i(h,o,0),i(u,o,0),i(u,o,a),i(h,o,a)],[-d[0],-d[1],0],f),n(e,[i(h,s,a),i(u,s,a),i(u,o,a),i(h,o,a)],[0,0,1],f);let p=s-140,y=o+90,g=230,m=Math.hypot(y-p,g),w=[d[0]*(g/m),d[1]*(g/m),(y-p)/m];n(t,[i(h,p,a),i(u,p,a),i(u,y,a+g),i(h,y,a+g)],w,f)}for(let[c,h]of[[r[0],r[1]],[r[r.length-1],r[r.length-2]]]){let u=c.x-h.x,f=c.y-h.y,d=Math.hypot(u,f)||1;n(e,[i(c,s,0),i(c,o,0),i(c,o,a),i(c,s,a)],[u/d,f/d,0],[0,0,0,0])}let l=c=>{let h=new dt;return h.setAttribute("position",new Ne(c.pos,3)),h.setAttribute("normal",new Ne(c.nor,3)),h.setAttribute("aU",new Ne(c.u,1)),h};return{wall:l(e),roof:l(t)}}function w0(r,e=Ic,t=220){let n=ba(ps(!1)[0],t).slice(0,-1),i=0;for(let a=1;a<n.length;a++)n[a].y*r<n[i].y*r&&(i=a);let s=[],o=Pc;for(let a=0;a<n.length;a++){let l=(i+a)%n.length,c=n[l];if(c.y*r<e)continue;let h=l<i?c.u+o:c.u;s.push({...c,u:h})}return s}function Y_(r,e=Ic,t=0,n=!1){if(r==="ends")return[-1,1].map(h=>{let u=w0(h,t>0?0:e);if(n){let f=b0(w0(h,900)),d=y0(f),p=f.filter(y=>Math.abs(y.y)>e);return{run:p,scale:p.map(d)}}return{run:u,scale:u.map(f=>Rc(Math.abs(f.y),e,t))}});let i=r==="sides",s=ps(i);if(i)return s.map(h=>({run:h,nx:h[0].nx,ny:h[0].ny}));let o=s[0].slice(0,-1),a=7,l=Pc,c=[];for(let h=0;h<o.length/a;h++){let u=[];for(let d=h*a+3;d<=h*a+a+3;d++){let p=o[d%o.length];u.push(d>=o.length?{...p,u:p.u+l}:p)}let f=o[h*a+a-1];c.push({run:u,nx:f.nx,ny:f.ny})}return c}function Z_(r,e,t){for(let n=0;n<6e3;n+=50){let i=!0;for(let[s,o,a,l]of e){let c=s*t+n,h=a*t+n;if(_i(r.x+r.nx*c,r.y+r.ny*c,o*t)||_i(r.x+r.nx*h,r.y+r.ny*h,l*t)){i=!1;break}}if(i)return n}return 6e3}function ug(r,e){if(!r?.ends)return 1;let t=Math.min(1,Math.max(0,(e-3600)/2900));return 1+(r.ends-1)*t*t*(3-2*t)}function j_(r,e){let t=r.stands.near;return(t?.blocks?q_(r,t):Y_(r.stands.layout,r.stands.from,r.stands.low,t?.sweep)).filter(i=>!t?.only||i.run[0].x*t.only>0).map(i=>{let s=i.scale?i.run:ba(i.run,Nn()?420:300);t?.span&&(s=s.filter(l=>Math.abs(l.y)<=t.span));let o=i.scale??s.map(l=>ug(t,Math.abs(l.y))),a=s.map((l,c)=>{let h=Z_(l,i.prof??e,o[c]);return h?{...l,x:l.x+l.nx*h,y:l.y+l.ny*h}:l});return{...i,run:a,scale:o}})}function Q_(r){if(r.stands.layout==="none")return null;let e=Nn(),t=kc(r.stands.tiers,r.stands.near??{}),n=j_(r,t),i=[],s=[],o=[],a=[],l=[],c=[],h=[],u=[],f=()=>{for(;u.length/4<i.length/3;)u.push(0,0,0,0)},d=(y,g,m,w,b,v,M,x)=>{let _=(v-w)/(b-m),T=Math.hypot(1,_),S=b-m,E=Math.max(1,Math.round(S/(e?G_:105/T))),R=e?S/E:105/T,L=e?Math.min(98,R*_*.95):92;for(let k=0;k<(e?E:Math.ceil(S/R));k++){let I=Math.min((k+1)*R,S)-.5,N=[];y.forEach((O,B)=>{if(B){let j=y[B-1],ne=S*g(B-1),ue=S*g(B);if(ne>I+1!=ue>I+1&&Math.abs(ne-ue)>1){let me=Math.min(1,Math.max(0,(I-ne)/(ue-ne)));if(me>.01&&me<.99){let q=(ee,de)=>ee+(de-ee)*me;N.push({p:{x:q(j.x,O.x),y:q(j.y,O.y),nx:q(j.nx,O.nx),ny:q(j.ny,O.ny),u:q(j.u,O.u)},k:q(g(B-1),g(B))})}}}N.push({p:O,k:g(B)})});let U=N.map(({p:O,k:B})=>{let j=S*B,ne=Math.min(k*R,j),ue=Math.min((k+1)*R,j),me=w*B+ne*_,q=w*B+ue*_,ee=m*B+ne,de=m*B+ue,ce=e?de:ee;return{p:O,d0:ee,d:de,lo:me,hi:q,x:O.x+O.nx*ce,y:O.y+O.ny*ce,whole:ue>=I-1,u:0,drop:0}}),H=[];U[0].u=y[0].u;for(let O=1;O<U.length;O++){let B=U[O-1],j=U[O],ne=j.x-B.x,ue=j.y-B.y,me=j.lo-B.lo,q=e?me:((B.p.nx+j.p.nx)/2*ne+(B.p.ny+j.p.ny)/2*ue+_*me)/T,ee=Math.sqrt(Math.max(1,ne*ne+ue*ue+me*me-q*q));j.u=B.u+ee,H.push(Math.max(-1.2,Math.min(1.2,q/ee)))}U.forEach((O,B)=>{let j=H[B-1],ne=H[B];O.drop=j===void 0?ne:ne===void 0?j:(j+ne)/2});for(let O=0;O<U.length-1;O++){let B=[U[O],U[O+1]];if(B[0].hi-B[0].lo<1&&B[1].hi-B[1].lo<1)continue;let j=B[0].whole&&B[1].whole,ne=(B[1].p.u-B[0].p.u)/Math.max(1,B[1].u-B[0].u);for(let ue of e?[!1,!0]:[!0]){f();let me=i.length/3;for(let{p:q,d:ee,d0:de,lo:ce,hi:Pe,u:Ue,drop:ze}of B){let yt=e&&ue?ee:de;i.push(q.x+q.nx*yt,ce,q.y+q.ny*yt,q.x+q.nx*ee,ue?Pe:ce,q.y+q.ny*ee),s.push(Ue,Ue),e?o.push(0,ue?Pe-ce:1):o.push(k*105,k*105+(Pe-ce)/_*T);let qe=e?M+(ue?4:5):M;a.push(qe,qe),l.push(k,k);let ct=x(q);c.push(ct[0],ct[1],ct[0],ct[1]);let z=j?L/(1+.6*Math.abs(ze)):0;u.push(ze,z,q.u,ne,ze,z,q.u,ne)}h.push(me,me+2,me+1,me+1,me+2,me+3)}}}};for(let{run:y,nx:g,ny:m,scale:w,prof:b}of n){let v=b??t,M=T=>g??T.nx,x=T=>m??T.ny,_=T=>w?w[T]:1;for(let[T,S,E,R,L]of v){if(L%10===1){d(y,_,T,S,E,R,L,N=>[M(N),x(N)]);continue}let k=L%10>=7,I=i.length/3;y.forEach((N,U)=>{let H=_(U),O=T*H,B=S*H,j=E*H,ne=R*H;i.push(N.x+N.nx*O,B,N.y+N.ny*O,N.x+N.nx*j,ne,N.y+N.ny*j),s.push(N.u,N.u),o.push(0,k?R-S:Math.hypot(j-O,ne-B)),a.push(L,L),l.push(k?R-S:H,k?R-S:H),c.push(M(N),x(N),M(N),x(N))});for(let N=0;N<y.length-1;N++){let U=I+2*N;h.push(U,U+2,U+1,U+1,U+2,U+3)}}for(let T of[0,y.length-1]){let S=y[T],E=_(T);for(let[R,L,k,I]of v){if(k-R<1)continue;let N=R*E,U=L*E,H=k*E,O=I*E,B=i.length/3;i.push(S.x+S.nx*N,0,S.y+S.ny*N,S.x+S.nx*H,0,S.y+S.ny*H,S.x+S.nx*N,U,S.y+S.ny*N,S.x+S.nx*H,O,S.y+S.ny*H),s.push(N,H,N,H),o.push(U,O,0,0),a.push(4,4,4,4),l.push(E,E,E,E),c.push(M(S),x(S),M(S),x(S),M(S),x(S),M(S),x(S)),h.push(B,B+1,B+2,B+2,B+1,B+3)}}}f();let p=new dt;return p.setAttribute("aQ",new Ne(u,4)),p.setAttribute("position",new Ne(i,3)),p.setAttribute("aU",new Ne(s,1)),p.setAttribute("aV",new Ne(o,1)),p.setAttribute("aK",new Ne(a,1)),p.setAttribute("aS",new Ne(l,1)),p.setAttribute("aN",new Ne(c,2)),p.setIndex(h),p.computeBoundingSphere(),p}function lg(r,e,t){let n=[],i=[],s=[],o=e.reduce((u,f)=>u+f[0],0)/e.length,a=e.reduce((u,f)=>u+f[1],0)/e.length,l=t?e.length:e.length-1,c=(u,f,d,p,y)=>{n.push(u.x+u.nx*f,d,u.y+u.ny*f),i.push(u.nx*p,y,u.ny*p),s.push(u.u)};for(let u=0;u<l;u++){let[f,d]=e[u],[p,y]=e[(u+1)%e.length],g=y-d,m=-(p-f),w=Math.hypot(g,m)||1;g/=w,m/=w;let b=(f+p)/2-o,v=(d+y)/2-a;(t?g*b+m*v<0:g>0)&&(g=-g,m=-m);for(let M=0;M<r.length-1;M++){let x=r[M],_=r[M+1];c(x,f,d,g,m),c(_,f,d,g,m),c(_,p,y,g,m),c(x,f,d,g,m),c(_,p,y,g,m),c(x,p,y,g,m)}}if(t&&e.length===4)for(let[u,f]of[[r[0],r[1]],[r[r.length-1],r[r.length-2]]]){let d=u.x-f.x,p=u.y-f.y,y=Math.hypot(d,p)||1,g={...u,nx:u.nx,ny:u.ny};for(let m of[0,1,2,0,2,3]){let[w,b]=e[m];n.push(g.x+g.nx*w,b,g.y+g.ny*w),i.push(d/y,0,p/y),s.push(u.u)}}let h=new dt;return h.setAttribute("position",new Ne(n,3)),h.setAttribute("normal",new Ne(i,3)),h.setAttribute("aU",new Ne(s,1)),h}var Lc=class{constructor(e,t,n){A(this,"light",e);A(this,"changed",n);A(this,"group",new Dt);A(this,"groundMat");A(this,"team0",Ot(ot[0]));A(this,"team1",Ot(ot[1]));A(this,"sets",[new Dt,new Dt]);A(this,"inside",!1);A(this,"venue",null);A(this,"cam",{value:new F});A(this,"horizon",{value:new ht});A(this,"time",{value:0});let i=new Je(new en(12e4,12e4).rotateX(-Math.PI/2).translate(0,-6,0),new et({vertexShader:U_,fragmentShader:N_,uniforms:{uA:{value:new F},uB:{value:new F},uApron:{value:new F},uFar:{value:new F},uPattern:{value:0},uSpill:{value:0},uRing:{value:0},uSun:{value:1},uDay:{value:0},uTeam0:{value:Ot(ot[0])},uTeam1:{value:Ot(ot[1])},tStone:{value:t.stone},uHorizon:this.horizon,...e.all}}));i.renderOrder=0,this.groundMat=i.material,this.group.add(i,...this.sets)}setVenue(e){for(let i of this.sets){for(let s of i.children){let o=s;o.geometry.dispose(),o.material.dispose()}i.clear()}this.venue=e;let t=this.groundMat.uniforms;t.uA.value.copy(Ot(e.ground.a)),t.uB.value.copy(Ot(e.ground.b)),t.uApron.value.copy(Ot(e.ground.apron)),t.uFar.value.copy(Ot(e.ground.far)),t.uPattern.value=e.ground.pattern,t.uSpill.value=e.ground.spill,t.uRing.value=e.ground.ring,t.uSun.value=e.ground.sun??1,t.uDay.value=e.ground.day??0;let n=new ae(e.sky.horizon).add(new ae(e.sky.glow).multiplyScalar(e.sky.glowK*.8));this.horizon.value.set(n.r,n.g,n.b,this.inside?1:0),this.build()}setInside(e){e!==this.inside&&(this.inside=e,this.build())}build(){let e=this.venue&&Em(this.venue),t=this.sets[this.inside?1:0];if(this.horizon.value.w=this.inside?1:0,this.sets[0].visible=!this.inside,this.sets[1].visible=this.inside,this.changed(),!(!e||t.children.length)){m0(this.inside);try{this.surround(e)}finally{m0(!1)}}}surround(e){let t=Q_(e);if(t){let n=e.stands,i=new Je(t,new et({vertexShader:B_,fragmentShader:H_,uniforms:{uSeat:{value:Ot(n.seat)},uC0:{value:Ot(n.crowd[0])},uC1:{value:Ot(n.crowd[1])},uC2:{value:Ot(n.crowd[2])},uTeam0:{value:this.team0},uTeam1:{value:this.team1},uFascia:{value:Ot(n.fascia)},uStruct:{value:Ot(n.struct)},uLed0:{value:Ot(n.led[0])},uLed1:{value:Ot(n.led[1])},uFill:{value:n.fill},uTeamShare:{value:n.teamShare},uHue:{value:n.hue??0},uLit:{value:n.lit},uLedTeam:{value:n.ledTeam?1:0},uTifo:{value:n.tifo?1:0},uShow:{value:n.show??0},uPerim:{value:Pc},uArch:{value:n.near?.arch??1},uTime:this.time,uCam:this.cam,...this.light.all},side:It}));i.renderOrder=-1,i.layers.enable(ta),this.add(i)}this.scenery(e)}update(e,t){this.cam.value.copy(e),this.time.value=t}add(e){this.sets[this.inside?1:0].add(e)}scenery(e){let t=e.props,n=eg(e.decals*7919+17+e.name.length*131),i=new Mc,s=[],o=Ot(t.lampColor),a=e.stands.layout,l=e.stands.from??Ic,c=e.stands.near??{},h=kc(e.stands.tiers,c),u=h[h.length-1][2],f=new Sc,d=(b,v)=>Math.max(b-Ac,v-Cc,(b+v-v0)*Math.SQRT1_2),p=(b,v,M)=>{let x=Math.abs(b),_=Math.abs(v);if(x<Ir+900+M&&_<Fr+ga+600+M||x+_<se.cornerSum+1500+M)return!1;let T=d(x,_);return a==="ring"&&T<u+M||a==="sides"&&x>Ac-M&&_<v0-Ac+M||a==="ends"&&T>-M&&T<(c.sweep?_>900?u+700:0:u*Rc(_+M,l,e.stands.low))+M||t.arcades&&_>ag-M&&T<ya+x0+M?!1:_>Fr+ga+600||x>Ir+900},y=b=>5600+1500*(b/5600)**2,g=b=>300+4200*(b/6e3)**2.4;if(t.trees>0){let b=new Yn(1,Nn()?2:1),v=0;for(let M=0;v<t.trees&&M<t.trees*40;M++){let x=(n()*2-1)*9e3,_=(n()*2-1)*12500;if(!p(x,_,350)||Math.abs(_)>12500||Math.hypot(x,_)>14e3||t.swoops&&Math.abs(Math.abs(x)-y(Math.abs(_)))<650&&g(Math.abs(_))<1800||t.towers&&Math.abs(Math.abs(x)-3600)<1200&&Math.abs(Math.abs(_)-8200)<1200||t.towers&&Math.abs(x)<2900&&Math.abs(_)>6400&&Math.abs(_)<10400)continue;let T=.8+n()*.6,S=t.treeColors[Math.floor(n()*t.treeColors.length)];i.piece(()=>{i.add(new Kr(22*T,34*T,360*T,5).translate(0,180*T,0),x,_,0,"#3a2b24"),i.add(b.clone().scale(380*T,300*T,380*T),x,_,520*T,S,pe.leaves,0,.1,n),i.add(b.clone().scale(260*T,220*T,260*T),x+160*T,_-120*T,700*T,S,pe.leaves,0,.1,n),Nn()&&i.add(b.clone().scale(240*T,190*T,240*T),x-210*T,_+130*T,640*T,S,pe.leaves,0,.1,n)})&&v++}}if(t.lamps>0){let b=t.towers||t.lanterns,v=[],M=t.lamps;for(let x=0;x<M;x++){let T=(x+.5)/M*Math.PI*2,S=Math.cos(T),E=Math.sin(T),R=Math.min((Ir+700)/Math.max(Math.abs(S),.001),(Fr+ga+450)/Math.max(Math.abs(E),.001));v.push([S*R,E*R])}for(let[x,_]of v)b?i.piece(()=>{i.add(Mn(110,110,220),x,_,0,"#4a4352"),i.add(Mn(130,130,120),x,_,220,e.props.lampColor,2),i.add(new Jr(150,90,4).rotateY(Math.PI/4).translate(0,45,0),x,_,340,"#2a2432")})&&s.push([x,280,_,260]):i.piece(()=>{i.add(Mn(28,28,520),x,_,0,"#252a33"),i.add(Mn(80,80,40),x,_,520,e.props.lampColor,2)})&&s.push([x,540,_,220])}if(t.towers)for(let b of[-1,1]){us({props:i},0,b*9300,160,1700,1500,4);for(let v of[-1,1])us({props:i},v*3600,b*8200,160,1250,1150,3)&&s.push([v*3600,300,b*7500,380])}if(t.swoops){let b=new Qt,v=new F(0,0,1),M=new F;for(let x of[-1,1])i.piece(()=>{for(let T=0;T<48;T++){let S=-6e3+12e3*T/48,E=-6e3+12e3*(T+1)/48,R=[x*y(Math.abs(S)),S,g(Math.abs(S))],L=[x*y(Math.abs(E)),E,g(Math.abs(E))];M.set(L[0]-R[0],L[2]-R[2],L[1]-R[1]);let k=M.length()+6;b.setFromUnitVectors(v,M.normalize());let I=(R[0]+L[0])/2,N=(R[1]+L[1])/2,U=(R[2]+L[2])/2;i.add(new Ln(420,150,k).applyQuaternion(b),I,N,U,"#f1f3f6");let H=ot[N<0?0:1];i.add(new Ln(300,40,k).applyQuaternion(b),I,N,U-100,H,2)}for(let T of[-1400,1400])i.add(Mn(120,120,g(Math.abs(T))),x*y(Math.abs(T)),T,0,"#dfe3e8")})}if(t.arcades){let b=v=>[ya-140,ya+x0+90].some(M=>_i(v.x+v.nx*M,v.y+v.ny*M,hg+230));for(let v of[-1,1]){let M=[],x=()=>{if(M.length>2){let{wall:_,roof:T}=$_(M);i.add(_,0,0,0,"#cbb89a",3),i.add(T,0,0,0,"#a9532c",0,0,.12,n)}M=[]};for(let _ of w0(v,ag,140))b(_)?x():M.push(_);x()}}if(t.city){let b=[],v=["#7a5242","#8a6048","#666a76","#575e6e","#776e64","#4e5a6c","#8a7a68"],M=(_,T,S,E,R)=>{if(b.some(([N,U,H,O])=>Math.abs(N-_)<(H+S)/2+260&&Math.abs(U-T)<(O+E)/2+260))return;let L=v[Math.floor(n()*v.length)],k=n()<.5;i.piece(()=>{i.add(Mn(S,E,R),_,T,0,L,4),k&&i.add(Mn(S*.3,E*.3,260),_,T,R,"#3a3d44")})&&b.push([_,T,S,E])};for(let _ of[-1,1]){let T=-4600;for(;T<4600;){let S=1300+n()*900,E=1500+n()*900,R=T+S/2,L=_*(Ir+900+E/2),k=Math.abs(R)+S/2;k<6e3&&d(Math.abs(L)-E/2,k)>u*Rc(k,l)+50&&M(L,R,S,E,1800+n()*2600),T+=S+260}}for(let _=0;b.length<60&&_<4e3;_++){let T=(n()*2-1)*13e3,S=(n()*2-1)*15500,E=1100+n()*1600,R=1e3+n()*1500,L=Math.max(E,R)*.6;if(Math.hypot(T,S)>17500||!p(T,S,L+300)||!Nn()&&T<-800&&Math.abs(S)>Fr-600&&d(Math.abs(T),Math.abs(S))<u+7e3)continue;let k=Math.min(1,Math.max(0,(d(Math.abs(T),Math.abs(S))-u)/5e3));M(T,S,E,R,2200+n()*2600+k*n()*6e3)}let x=(_,T,S)=>{i.piece(()=>{i.add(Mn(150,150,7200),_,T,0,"#d1a12c"),i.add(Mn(200,200,260),_,T,7200,"#2e3138"),i.add(new Ln(5200,150,150).translate(1900,0,0),_,T,7530,"#d1a12c",0,S),i.add(new Ln(400,260,260).translate(-1500,0,0),_,T,7400,"#555a62",0,S),i.add(new Jr(110,700,4).translate(0,350,0),_,T,7460,"#d1a12c")})&&s.push([_,8180,T,120])};x(-3400,11200,.6),x(4200,-11800,2.4)}if(t.pillars){let b=(v,M)=>{let x=ot[M<0?0:1];for(let T=300;T<=6300;T+=300)if(_i(v,M,T))return;i.piece(()=>{i.add(Mn(300,300,110),v,M,0,"#1b1f27"),i.add(Mn(220,220,24),v,M,110,x,2)})&&f.add(v,M,120,6500,330,Ot(x),1.25)};for(let v of[-1,1]){for(let M of[-1,1])b(M*1550,v*(Fr+ga+330));b(Ir+260,v*(Fr-600)),b(-(Ir+260),v*(Fr-600))}}if(t.arms){let b=new Qt,v=new F(0,0,1),M=new F,x=(_,T)=>{let S=Math.hypot(_,T*.35),E=-_/S,R=-T*.35/S,L=520,k=1050,I=[[_,T,0],[_,T,k]];for(let B=1;B<=8;B++){let j=B/8*(Math.PI/2);I.push([_+E*L*(1-Math.cos(j)),T+R*L*(1-Math.cos(j)),k+L*Math.sin(j)])}let N=I[I.length-1],U=N[0]+E*160,H=N[1]+R*160;i.piece(()=>{for(let ne=0;ne<I.length-1;ne++){let[ue,me,q]=I[ne],[ee,de,ce]=I[ne+1];M.set(ee-ue,ce-q,de-me);let Pe=M.length()+20;b.setFromUnitVectors(v,M.normalize()),i.add(new Ln(70,70,Pe).applyQuaternion(b),(ue+ee)/2,(me+de)/2,(q+ce)/2,"#3b4352")}let B=Math.atan2(R,E),j=.75;i.add(new Ln(110,230,380).rotateZ(-j).rotateY(-B),U,H,N[2],"#1d222b"),i.add(new Ln(20,200,340).rotateZ(-j).translate(62*Math.cos(j),-62*Math.sin(j),0).rotateY(-B),U,H,N[2],"#f6f9ff",2)})&&s.push([U+E*60,N[2]-40,H+R*60,760])};for(let _ of[-1,1]){for(let T of[-3400,-1150,1150,3400])x(_*(Ir+680),T);for(let T of[-1,1])x(_*3720,T*5150)}}if(t.canopy&&a==="ring"){let b=h[h.length-1][3],v=u,M=u-2600,x=[[M,b+900],[M,b+1120],[v+200,b+760],[v+200,b+560]],_=ba(ps(!1)[0],200),T=L=>x.some(([k,I])=>_i(L.x+L.nx*k,L.y+L.ny*k,I)),S=[],E=0,R=()=>{if(S.length>2){i.add(lg(S,x,!0),0,0,0,"#20252e"),i.add(lg(S,[[M-12,b+940],[M-12,b+990]],!1),0,0,0,"#ffffff",6);for(let L=0;L<S.length;L+=2){let k=S[L],I=k.x+k.nx*(M+180),N=k.y+k.ny*(M+180);i.add(Mn(200,200,50),I,N,b+850,"#f6f9ff",2),E++%3===0&&s.push([I,b+800,N,700])}}S=[]};for(let L of _)T(L)?R():S.push(L);R()}og({v:e,props:i,rand:n,halos:s,beams:f,depth:u,ring:ba(ps(!1)[0],420),top:h[h.length-1][3],standAt:b=>X_(e,b),scale:b=>a==="ends"?Rc(b,l,e.stands.low):ug(c,b)});let m=i.geometry();if(m){let b=new Je(m,new et({vertexShader:z_,fragmentShader:V_,uniforms:{uLit:{value:t.lit??.75},uHorizon:this.horizon,uCool:{value:t.cool??.12},uTime:this.time,uTeam0:{value:this.team0},uTeam1:{value:this.team1},uCam:this.cam,...this.light.all},side:It}));b.renderOrder=-1,b.layers.enable(ta),this.add(b)}if(e.haze.k>0){let b=e.haze,v=Ot(b.colors[0]),M=Ot(b.colors[1]),x=[];for(let T of ps(!1))for(let S=0;S<T.length;S+=3)x.push([T[S].x+T[S].nx*2600,T[S].y+T[S].ny*2600]);let _=new xn(x.length,{billboard:!0,floorFade:2600,order:4,cut:{glsl:hs,uniforms:{uCam:this.cam}}});_.begin();for(let[T,S]of x){let E=S<0?v:M,R=b.k*.12*(Math.abs(S)>Cc+2e3&&Math.abs(T)<3e3?.45:1);_.add(T,2800,S,4200,E.x*R,E.y*R,E.z*R)}_.end(),this.add(_.mesh)}if(e.haze.field>0){let b=Ot(e.haze.colors[0]),v=Ot(e.haze.colors[1]),M=new xn(6,{billboard:!0,floorFade:900,order:4});M.begin();let x=e.haze.field*.1;for(let _ of[-1,1]){let T=_<0?b:v;M.add(0,1500,_*3600,5200,T.x*x,T.y*x,T.z*x),M.add(0,1800,_*7600,4200,T.x*x*1.2,T.y*x*1.2,T.z*x*1.2)}M.end(),this.add(M.mesh)}let w=f.mesh(this.cam);if(w&&this.add(w),s.length){let b={glsl:hs,uniforms:{uCam:this.cam}},v=new xn(s.length,{billboard:!0,floorFade:0,order:3,cut:b}),M=new xn(s.length,{billboard:!1,order:1,cut:b});v.begin(),M.begin();for(let[x,_,T,S]of s)v.add(x,_,T,S,o.x*.55,o.y*.55,o.z*.55),M.add(x,2,T,S*3.2,o.x*.12,o.y*.12,o.z*.12);v.end(),M.end(),this.add(v.mesh),this.add(M.mesh)}}};var K_=8e3,J_=15e3,e3=6e3,M0=new F(-.45,1,-.3).normalize(),co={high:{effects:!0,lite:!1,dpr:2},medium:{effects:!0,lite:!0,dpr:1.5},low:{effects:!1,lite:!0,dpr:1}};function pg(r){let e=r.getExtension("WEBGL_debug_renderer_info"),t=String(r.getParameter(e?e.UNMASKED_RENDERER_WEBGL:r.RENDERER));return/swiftshader|llvmpipe|software|basic render/i.test(t)?"low":/intel(?!.*\barc\b)|mali|adreno|powervr|videocore|radeon\(tm\) (vega \d+ )?graphics/i.test(t)?"medium":"high"}var _0={high:[{scale:1,shadow:2048},{scale:.87,shadow:1536},{scale:.72,shadow:1024}],medium:[{scale:.85,shadow:1024},{scale:.75,shadow:1024},{scale:.65,shadow:1024}],low:[{scale:.8,shadow:1024},{scale:.7,shadow:512},{scale:.6,shadow:512}]},t3=24,fg=90,n3=2,dg=5,Fc=class{constructor(e,t){A(this,"canvas");A(this,"gl");A(this,"cars");A(this,"scene",new vi);A(this,"camera",new nn);A(this,"light",new Yl(M0));A(this,"sky",$m(M0));A(this,"surfaces");A(this,"shadows");A(this,"arena");A(this,"pads",new xc);A(this,"ball");A(this,"fx",new bc);A(this,"blast",new vc);A(this,"venue");A(this,"hemi",new Bl("#dbe5ff","#0b1020",1.1));A(this,"key",new es("#fff6ec",2.1));A(this,"rim",new es("#7aa5ff",.7));A(this,"camPos",new F);A(this,"current",null);A(this,"post");A(this,"env",null);A(this,"camDir",new F);A(this,"camWas",new F);A(this,"dirWas",new F);A(this,"focalWas",0);A(this,"timeWas",NaN);A(this,"inside",!1);A(this,"tier",0);A(this,"level","high");A(this,"wantEffects",!0);A(this,"dpr",1);A(this,"lateRun",0);A(this,"goodRun",0);A(this,"goodNeed",dg);A(this,"climbed",!1);A(this,"gaps",[]);A(this,"drawnAt",0);A(this,"w",1);A(this,"h",1);A(this,"warmedInside",!1);A(this,"warmedLite",!1);A(this,"warmedFor",null);A(this,"warming",null);A(this,"body",(e,t,n)=>{!t||!n?this.post.setBody(e,null):this.post.setBody(e,t,Math.max(-n.min.x,n.max.x)+4,Math.max(-n.min.y,n.max.y)+1,Math.max(-n.min.z,n.max.z)+6)});this.canvas=e,this.gl=new Al({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),this.gl.setClearColor(Bt.page,1),this.gl.outputColorSpace=qt,this.gl.toneMapping=Ai;let n=this.scene;n.background=new ae(Bt.page),this.post=new wc(this.gl,!0),this.surfaces=Km(this.gl),this.shadows=new rc(this.light),this.arena=new pc(this.light,this.surfaces),this.ball=new gc(this.light,this.surfaces),this.venue=new Lc(this.light,this.surfaces,()=>this.shadows.invalidate()),n.add(this.hemi),this.key.position.copy(M0).multiplyScalar(1e4),n.add(this.key),this.rim.position.set(6e3,3e3,5e3),n.add(this.rim),this.cars=new oc(t,this.light,this.surfaces),n.add(Zm(this.sky),this.venue.group,this.arena.group,this.pads.group,this.fx.group,this.ball.group,this.cars.group,this.blast.group);let i=this.camera;i.matrixAutoUpdate=!1,i.near=500,i.far=9e4,this.setArena(0)}dispose(){this.post.dispose(),this.env?.target.dispose(),this.shadows.dispose(),this.surfaces.dispose(),this.gl.dispose(),this.gl.forceContextLoss(),this.canvas.remove()}get version(){return this.cars.version+this.ball.version}spin(e){this.ball.setRecording(e)}setRecording(e){this.ball.setRecording(e),this.cars.setTeams(e.teams),this.blast.setRecording(e)}get ready(){return this.current!==null&&this.warmedFor===this.current&&this.warmedInside===this.inside&&this.warmedLite===co[this.level].lite}warmUp(){if(this.warming)return this.warming;let e=t=>new Promise(n=>setTimeout(n,t));return this.warming=(async()=>{for(await Promise.race([Promise.allSettled([this.cars.loaded,this.ball.loaded]),e(K_)]);this.current&&!this.ready;){let t=this.current,n=this.inside,i=co[this.level].lite;this.applyLite();let s=[this.blast.group,this.fx.group,this.ball.group].filter(o=>!o.visible);for(let o of s)o.visible=!0;this.cars.showAll(!0);try{await Promise.race([this.compileAll(),e(J_)]),this.post.compile(),this.shadows.invalidate(),this.shadows.render(this.gl,this.scene,null,0);let o=this.drawAll();try{this.post.render(this.scene,this.camera,!0)}finally{o()}this.post.cut(),await this.drawn()}catch{}finally{for(let o of s)o.visible=!1;this.cars.showAll(!1),this.warmedFor=t,this.warmedInside=n,this.warmedLite=i}}})().finally(()=>{this.warming=null}),this.warming}drawAll(){let e=[];return this.scene.traverse(t=>{t.visible||(t.visible=!0,e.push(()=>t.visible=!1));let n=t;n.isInstancedMesh&&n.count===0&&(n.count=1,e.push(()=>n.count=0));let i=t.geometry;i?.drawRange&&i.drawRange.count===0&&(i.setDrawRange(0,6),e.push(()=>i.setDrawRange(0,0))),i&&t.frustumCulled&&(t.frustumCulled=!1,e.push(()=>t.frustumCulled=!0))}),()=>{for(let t of e)t()}}async drawn(){let e=this.gl.getContext(),t=e.fenceSync?.(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)return;e.flush();let n=performance.now()+e3;for(;performance.now()<n&&(await new Promise(s=>setTimeout(s,8)),e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED););e.deleteSync(t)}compileAll(){this.gl.setRenderTarget(this.post.sceneTo);let e=this.gl.compile(this.scene,this.camera);return this.gl.setRenderTarget(null),new Promise(t=>{let n=()=>{for(let i of[...e]){let s=this.gl.properties.get(i).currentProgram;(!s||s.isReady())&&e.delete(i)}e.size===0?t():setTimeout(n,10)};n()})}setArena(e){let t=ac(e);if(t===this.current)return;this.current=t,this.arena.setVenue(t),this.venue.setVenue(t);let n=t.light;this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.ground),this.hemi.intensity=n.hemi*.3,this.key.color.set(n.key),this.key.intensity=n.keyI*.85,this.rim.color.set(n.rim),this.rim.intensity=n.rimI,Ym(this.sky,t),this.env?.target.dispose(),this.env=Qm(this.gl,t,this.sky),this.scene.environment=this.env.target.texture,this.scene.environmentIntensity=this.light.setVenue(t,this.env.target.texture,this.env.probe)*n.env*.62,this.post.cut(),this.post.setLook({...Xm,...t.post}),this.scene.background.set(t.ground.far),this.gl.setClearColor(t.ground.far,1),this.applyLite()}setInside(e){this.inside=e,this.venue.setInside(e),this.applyLite()}resize(e,t,n){this.w=e,this.h=t,this.dpr=n,n=Math.min(n,co[this.level].dpr),this.gl.setPixelRatio(n),this.gl.setSize(e,t,!1),this.post.setSize(e*n,t*n),this.scalePoints()}scalePoints(){this.fx.setPixelScale(this.post.drawnHeight/2),this.blast.setPixelScale(this.post.drawnHeight/2)}applyLite(){let e=co[this.level].lite;this.scene.traverse(t=>{let n=t.material;for(let i of Array.isArray(n)?n:n?[n]:[]){if(!(i instanceof et||i instanceof ri))continue;let s=i.defines??(i.defines={});"MV_LITE"in s!==e&&(e?s.MV_LITE=1:delete s.MV_LITE,i.needsUpdate=!0)}})}setLevel(e){e!==this.level&&(this.level=e,this.applyLite(),this.post.effects=this.wantEffects&&co[e].effects,this.gaps.length=this.lateRun=this.goodRun=0,this.goodNeed=dg,this.climbed=!1,this.setQuality(0),this.resize(this.w,this.h,this.dpr))}get qualityLevel(){return this.level}get quality(){return this.tier}pace(){let e=performance.now(),t=e-this.drawnAt;if(this.drawnAt=e,t>160||(this.gaps.push(t),this.gaps.length<fg))return;let n=this.gaps.sort((i,s)=>i-s)[fg>>1];if(this.gaps.length=0,n>t3){if(this.goodRun=0,++this.lateRun<n3||this.tier>=_0[this.level].length-1)return;this.climbed&&(this.goodNeed*=3),this.climbed=!1,this.setQuality(this.tier+1)}else{if(this.lateRun=0,!this.tier||++this.goodRun<this.goodNeed)return;this.climbed=!0,this.setQuality(this.tier-1)}this.lateRun=this.goodRun=0}setQuality(e){this.tier=Math.max(0,Math.min(_0[this.level].length-1,e));let t=_0[this.level][this.tier];this.post.setScale(t.scale,this.level==="low"),this.shadows.setSize(t.shadow),this.scalePoints()}get settling(){return this.post.settling}syncCamera(e){let t=this.camera;t.matrix.set(e.rx,e.ux,-e.fx,e.px,e.rz,e.uz,-e.fz,e.pz,e.ry,e.uy,-e.fy,e.py,0,0,0,1),t.matrixWorldNeedsUpdate=!0,this.camPos.set(e.px,e.pz,e.py);let n=this.w,i=this.h,s=e.focal,o=t.near=e.worldNear,a=t.far;t.projectionMatrix.set(2*s/n,0,(n-2*e.cx)/n,0,0,2*s/i,(2*e.cy-i)/i,0,0,0,-(a+o)/(a-o),-2*a*o/(a-o),0,0,-1,0),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}setEffects(e){this.wantEffects=e,this.post.effects=e&&co[this.level].effects,this.scalePoints()}get effects(){return this.post.effects}setSkins(e){this.cars.setSkins(e)}setMarkers(e,t){this.fx.ballMark=e,this.fx.carMarks=t}render(e,t){this.pace(),this.syncCamera(e),this.camDir.set(e.fx,e.fz,e.fy);let n=Math.abs(t.time-this.timeWas),i=n!==0||this.camPos.distanceToSquared(this.camWas)>1e-4||this.camDir.dot(this.dirWas)<1-1e-9;(!(n<.3)||this.camPos.distanceTo(this.camWas)>900||this.camDir.dot(this.dirWas)<.85||Math.abs(e.focal/this.focalWas-1)>.1)&&this.post.cut(),this.timeWas=t.time,this.camWas.copy(this.camPos),this.dirWas.copy(this.camDir),this.focalWas=e.focal,this.arena.setFlash(t.flashTeam,t.flash),this.venue.update(this.camPos,t.time);let s=t.d;if(t.rec){this.pads.update(t.rec,t.ft,t.time,t.padSize,t.reduced);let o=t.goal!==null&&t.time-t.goal.t>.03;this.ball.group.visible=!o,this.ball.update(s[0],s[1],s[2]+t.ballLift,t.ballSize,t.ft),this.cars.update(s,t.time,t.carSize,t.carLift,t.reduced,this.body),this.ball.group.updateMatrix(),this.post.setBody(6,o?null:this.ball.group.matrix,1.06,1.06,1.06),this.fx.group.visible=!0,this.fx.hideBall=o,this.fx.carRingsHere=!t.tactical,this.fx.update(t.rec,t.frame,t.time,s,this.camPos,t.carSize,t.carLift,t.ballSize,t.ballLift),this.blast.update(t.rec,t.goal&&t.time-t.goal.t<=l0?t.goal:null,t.time,this.camPos,t.reduced)}else this.pads.update(null,0,t.time,t.padSize,t.reduced),this.ball.group.visible=!1,this.fx.group.visible=!1,this.blast.group.visible=!1;this.shadows.render(this.gl,this.scene,this.inside?{pos:this.camPos,dir:this.camDir}:null,this.post.turn),this.post.render(this.scene,this.camera,i)}};var mg="mv-hud-style",i3=`
.mv-hud { position: absolute; inset: 0; pointer-events: none; container-type: size;
  font-family: var(--mv-text, Barlow, system-ui, sans-serif); color: #e9eef8; }
.mv-board { position: absolute; top: clamp(6px, 1.6cqmin, 14px); left: 50%; transform: translateX(-50%);
  display: flex; align-items: stretch; height: clamp(26px, 5.4cqmin, 42px);
  background: #0d1322; border: 1px solid rgba(141, 154, 179, 0.26); border-radius: 7px; overflow: hidden;
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); text-transform: uppercase;
  letter-spacing: 0.05em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.mv-tag { display: flex; align-items: center; gap: 6px; padding: 0 clamp(6px, 1.4cqmin, 12px);
  font-weight: 600; font-size: clamp(12px, 2.4cqmin, 17px); color: #e9eef8; min-width: 3.2em; justify-content: center; }
.mv-tag i { display: block; width: 3px; height: 1.1em; border-radius: 1px; }
.mv-score { display: flex; align-items: center; justify-content: center; min-width: clamp(24px, 5.2cqmin, 42px);
  font-weight: 700; font-size: clamp(17px, 3.6cqmin, 26px); color: #fff; }
.mv-clock { display: flex; align-items: center; justify-content: center; min-width: 3.6em; padding: 0 2px;
  background: #121a2c; font-weight: 600; font-size: clamp(14px, 2.9cqmin, 22px); color: #e9eef8;
  border-left: 1px solid rgba(141, 154, 179, 0.13); border-right: 1px solid rgba(141, 154, 179, 0.13); }
/* 0.8.2 (Miguel, 11/12): the counts (3-2-1, the last ten seconds) and the time notices in the page's display face,
   a lighter weight, gold. */
.mv-count { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%);
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 400; font-size: clamp(44px, 17cqmin, 130px); line-height: 1;
  color: #f2c14e; text-shadow: 0 2px 18px rgba(7, 10, 17, 0.55); font-variant-numeric: tabular-nums; }
.mv-goal { position: absolute; left: 0; right: 0; bottom: 7%;
  display: flex; flex-direction: column; align-items: center; gap: 2px; padding: clamp(4px, 1.6cqmin, 14px) 12px;
  background: rgba(7, 10, 17, 0.82); border-top: 2px solid var(--mv-team, #7aa5ff); border-bottom: 1px solid rgba(141, 154, 179, 0.13);
  opacity: 0; transition: opacity 180ms ease-out; }
.mv-goal.on { opacity: 1; }
.mv-goal b { font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 700; font-size: clamp(24px, 10cqmin, 76px); line-height: 0.95;
  letter-spacing: 0.08em; text-transform: uppercase; color: var(--mv-team, #7aa5ff); }
.mv-goal span { font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 600; font-size: clamp(13px, 2.8cqmin, 19px);
  letter-spacing: 0.05em; text-transform: uppercase; color: #e9eef8; display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.mv-goal span i { display: block; width: 3px; height: 1em; border-radius: 1px; }
.mv-goal span em { font-style: normal; color: #8d9ab3; }
.mv-replay { position: absolute; top: clamp(8px, 2.2cqmin, 18px); left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; gap: clamp(8px, 1.5cqmin, 12px); height: clamp(32px, 7.2cqmin, 54px);
  padding: 0 clamp(12px, 2.6cqmin, 20px) 0 clamp(10px, 2.2cqmin, 16px);
  background: rgba(7, 10, 17, 0.9); border: 1px solid rgba(141, 154, 179, 0.26); border-bottom: 2px solid var(--mv-team, #7aa5ff); border-radius: 7px;
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 700; font-size: clamp(16px, 3.9cqmin, 30px); line-height: 1;
  letter-spacing: 0.16em; text-transform: uppercase; color: #fff; }
.mv-replay svg { flex: none; width: 0.95em; height: 0.95em; fill: var(--mv-team, #7aa5ff); }
.mv-hud:not(.no-board) .mv-replay { left: clamp(6px, 1.6cqmin, 14px); transform: none; }
.mv-feed { position: absolute; right: clamp(6px, 1.6cqmin, 14px); top: calc(clamp(6px, 1.6cqmin, 14px) + clamp(26px, 5.4cqmin, 42px) + 8px);
  display: flex; flex-direction: column; align-items: flex-end; gap: 4px; max-width: min(46%, 300px); }
.mv-item { display: flex; align-items: center; gap: 7px; max-width: 100%; padding: 4px 9px 4px 7px;
  background: rgba(7, 10, 17, 0.84); border: 1px solid rgba(141, 154, 179, 0.2); border-radius: 6px;
  font-family: var(--mv-text, Barlow, system-ui, sans-serif); font-size: clamp(11px, 2.1cqmin, 13px); line-height: 1.2; color: #e9eef8;
  white-space: nowrap; transition: opacity 200ms ease-out; }
.mv-item i { flex: none; display: block; width: 3px; height: 1.15em; border-radius: 1px; }
.mv-item b { flex: none; font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 600; letter-spacing: 0.07em;
  text-transform: uppercase; font-size: 0.95em; color: var(--mv-team, #7aa5ff); }
.mv-item span { overflow: hidden; text-overflow: ellipsis; }
.mv-item em { flex: none; font-style: normal; color: #8d9ab3; }
.mv-item svg { flex: none; display: block; width: 1.1em; height: 1.1em; fill: var(--mv-team, #7aa5ff); }
/* The last 30 seconds: a short notice under the scoreboard (at the top when the page shows its own). */
.mv-notice { position: absolute; left: 50%; top: calc(clamp(6px, 1.6cqmin, 14px) + clamp(26px, 5.4cqmin, 42px) + 10px); transform: translateX(-50%);
  display: flex; align-items: center; gap: clamp(6px, 1.2cqmin, 10px); padding: clamp(5px, 1.1cqmin, 9px) clamp(10px, 2.4cqmin, 18px);
  background: rgba(7, 10, 17, 0.88); border: 1px solid rgba(141, 154, 179, 0.26); border-bottom: 2px solid #f2c14e; border-radius: 7px;
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 400; font-size: clamp(13px, 3cqmin, 22px); line-height: 1;
  letter-spacing: 0.12em; text-transform: uppercase; color: #f2c14e; white-space: nowrap; opacity: 0; transition: opacity 220ms ease-out; }
.mv-notice.on { opacity: 1; }
.mv-notice svg { flex: none; width: 1em; height: 1em; fill: #f2c14e; }
.mv-hud.no-board .mv-notice { top: clamp(8px, 2.2cqmin, 18px); }
/* The last 10 seconds: the count, large and quiet, where the 3-2-1 stands. */
.mv-final { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%);
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 400; font-size: clamp(40px, 15cqmin, 116px); line-height: 1;
  color: #f2c14e; opacity: 0.55; font-variant-numeric: tabular-nums; }
.mv-clock.late { color: #ff6a1a; }
/* The whistle: the winning side and the score, before the page's numbers. */
.mv-win { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  background: linear-gradient(180deg, rgba(7, 10, 17, 0.3) 0%, rgba(7, 10, 17, 0.78) 100%); opacity: 0; transition: opacity 420ms ease-out; }
.mv-win.on { opacity: 1; }
.mv-win > div { display: flex; flex-direction: column; align-items: center; gap: clamp(4px, 1.2cqmin, 10px); padding: 0 16px; max-width: 100%;
  transform: translateY(6px); transition: transform 520ms cubic-bezier(0.2, 0.7, 0.2, 1); }
.mv-win.on > div { transform: none; }
.mv-win-word { font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 700; font-size: clamp(13px, 3.2cqmin, 24px);
  letter-spacing: 0.32em; text-transform: uppercase; color: var(--mv-team, #7aa5ff); padding-left: 0.32em; }
.mv-win-team { font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 700; font-size: clamp(28px, 10.5cqmin, 84px); line-height: 0.95;
  letter-spacing: 0.03em; text-transform: uppercase; color: #fff; text-align: center; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mv-win-bar { width: clamp(40px, 9cqmin, 72px); height: 3px; border-radius: 1px; background: var(--mv-team, #7aa5ff); }
.mv-win-score { display: flex; align-items: stretch; height: clamp(30px, 7cqmin, 52px); margin-top: clamp(2px, 0.8cqmin, 8px);
  background: #0d1322; border: 1px solid rgba(141, 154, 179, 0.26); border-radius: 7px; overflow: hidden;
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); text-transform: uppercase; letter-spacing: 0.05em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.mv-win-score span { display: flex; align-items: center; padding: 0 clamp(8px, 1.8cqmin, 14px); font-weight: 600; font-size: clamp(13px, 2.8cqmin, 20px); color: #e9eef8; }
.mv-win-score b { display: flex; align-items: center; justify-content: center; min-width: clamp(30px, 6.4cqmin, 50px); font-weight: 700; font-size: clamp(18px, 4.4cqmin, 32px); color: #fff; }
.mv-win-score b.lose { opacity: 0.55; }
.mv-hud.no-board .mv-board { display: none; }
/* 0.8.2: the page draws a broadcast HUD over the stage (scoreboard on top, player panels at the sides). The feed
   is the panels' now, and the replay tag and the 0:30 notice sit under the page's scoreboard (--mv-page-top). */
.mv-hud.page-hud .mv-feed { display: none; }
.mv-hud.page-hud .mv-notice { top: var(--mv-page-top, 18%); }
/* The replay tag in the bottom-left corner, small (Miguel, 11/12: it was too big in the middle of the picture). */
.mv-hud.page-hud .mv-replay { top: auto; bottom: clamp(8px, 2cqmin, 16px); left: clamp(8px, 2cqmin, 16px); transform: none;
  height: clamp(22px, 4.4cqmin, 32px); gap: 6px; padding: 0 clamp(8px, 1.6cqmin, 12px); border-radius: 5px;
  font-size: clamp(11px, 2.2cqmin, 16px); letter-spacing: 0.14em; }
.mv-hud.no-board .mv-feed { top: clamp(6px, 1.6cqmin, 14px); }
.mv-hud [hidden] { display: none !important; }
/* Portrait stage: the near goal sits at the bottom, so the band goes higher. */
@container (max-aspect-ratio: 1 / 1) { .mv-goal { bottom: auto; top: 36%; } .mv-count { top: 34%; } }
@container (max-width: 420px) { .mv-feed { max-width: 62%; } }
@media (prefers-reduced-motion: reduce) { .mv-goal, .mv-item, .mv-notice, .mv-win, .mv-win > div { transition: none; } }
`,Dr=ot,S0=ui;function Mt(r,e,t){let n=document.createElement(r);return e&&(n.className=e),t.appendChild(n),n}function Uc(r){if(r<0){let t=Math.floor(-r);return`+${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}let e=Math.ceil(r-1e-4);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var Nc={goal:"Goal",shot:"Shot",save:"Save",epicSave:"Epic save",demo:"Demo",replay:"Replay",assist:r=>`assist ${r}`,thirty:"30 seconds remaining",minute:"1 minute remaining",winner:"Winner",stats:["Score","Goals","Assists","Saves","Shots"]},Dc={goal:"Gol",shot:"Chute",save:"Defesa",epicSave:"Defesa\xE7a",demo:"Demo",replay:"Replay",assist:r=>`assist. ${r}`,thirty:"30 segundos restantes",minute:"1 minuto restante",winner:"Vencedor",stats:["Pontos","Gols","Assist.","Defesas","Chutes"]};function vg(r){return{...r.save===Dc.save||r.goal===Dc.goal||r.shot===Dc.shot?Dc:Nc,...r}}var r3={goal:'<path d="M2 5h20v15h-2.2V7.2H4.2V20H2z"/><circle cx="12" cy="14.2" r="4.3"/>',shot:'<circle cx="15.5" cy="12" r="5.5"/><path d="M1.5 9.2h6.4v2.1H1.5zM.5 12.9h7.2V15H.5zM3.5 5.6h5.3v2.1H3.5zM3.5 16.5h5.3v2.1H3.5z"/>',save:'<path d="M12 2 4 5.2v6.1c0 5 3.4 9.3 8 10.7 4.6-1.4 8-5.7 8-10.7V5.2z"/>',epicSave:'<path fill-rule="evenodd" d="M12 2 4 5.2v6.1c0 5 3.4 9.3 8 10.7 4.6-1.4 8-5.7 8-10.7V5.2zm0 4.6 1.6 3.4 3.7.4-2.8 2.5.8 3.7L12 14.7l-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z"/>',demo:'<path d="m12 1 2.3 5.6 5.5-2.6-2.4 5.6L23 12l-5.6 2.3 2.4 5.6-5.5-2.5L12 23l-2.3-5.6-5.5 2.5 2.4-5.6L1 12l5.6-2.4L4.2 4l5.5 2.6z"/>'},s3="http://www.w3.org/2000/svg",o3='<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.2a7.8 7.8 0 1 1 0 15.6 7.8 7.8 0 0 1 0-15.6zM11 6.5v6.2l4.6 2.8 1-1.7-3.5-2.1V6.5z"/>',a3=2.8,gg=10;function yg(r){let e=document.createElementNS(s3,"svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.innerHTML=r,e}var bg=4.2,l3=3,Oc=class{constructor(e,t=!0,n,i=!1){A(this,"root");A(this,"words",Nc);A(this,"replay");A(this,"replayWord");A(this,"feedBox");A(this,"feed",[]);A(this,"plays",[]);A(this,"names",[]);A(this,"lastReplay",-2);A(this,"feedKey","");A(this,"tagA");A(this,"tagB");A(this,"scoreA");A(this,"scoreB");A(this,"clock");A(this,"count");A(this,"goal");A(this,"goalWord");A(this,"goalTick");A(this,"goalName");A(this,"goalAssist");A(this,"lastA",-1);A(this,"lastB",-1);A(this,"lastClock",Number.NaN);A(this,"lastCount",-1);A(this,"lastGoal",null);A(this,"notice");A(this,"noticeWord");A(this,"finalCount");A(this,"win");A(this,"winWord");A(this,"winTeam");A(this,"winTagA");A(this,"winTagB");A(this,"winA");A(this,"winB");A(this,"tMarks",[Number.NaN,Number.NaN]);A(this,"lastNotice",-1);A(this,"lastFinal",-1);A(this,"lastLate",!1);A(this,"lastWin","");A(this,"teamNames",["",""]);if(!document.getElementById(mg)){let d=document.createElement("style");d.id=mg,d.textContent=i3,document.head.appendChild(d)}getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.root=Mt("div",(t?"mv-hud":"mv-hud no-board")+(i?" page-hud":""),e),n?.text&&this.root.style.setProperty("--mv-text",n.text),n?.display&&this.root.style.setProperty("--mv-display",n.display),this.root.setAttribute("aria-hidden","true");let s=Mt("div","mv-board",this.root),o=Mt("div","mv-tag",s);Mt("i","",o).style.background=Dr[0],this.tagA=Mt("span","",o),this.scoreA=Mt("div","mv-score",s),this.scoreA.style.background=Dr[0],this.clock=Mt("div","mv-clock",s),this.scoreB=Mt("div","mv-score",s),this.scoreB.style.background=Dr[1];let a=Mt("div","mv-tag",s);this.tagB=Mt("span","",a),Mt("i","",a).style.background=Dr[1],this.count=Mt("div","mv-count",this.root),this.count.hidden=!0,this.goal=Mt("div","mv-goal",this.root),this.goalWord=Mt("b","",this.goal),this.goalWord.textContent="Goal";let l=Mt("span","",this.goal);this.goalTick=Mt("i","",l),this.goalName=Mt("span","",l),this.goalAssist=Mt("em","",l),this.replay=Mt("div","mv-replay",this.root),this.replay.hidden=!0;let c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("viewBox","0 0 24 24");let h=document.createElementNS("http://www.w3.org/2000/svg","path");h.setAttribute("d","M11.5 5.5v13L2 12zM22 5.5v13L12.5 12z"),c.appendChild(h),this.replay.appendChild(c),this.replayWord=Mt("span","",this.replay),this.replayWord.textContent=this.words.replay,this.feedBox=Mt("div","mv-feed",this.root),this.notice=Mt("div","mv-notice",this.root),this.notice.appendChild(yg(o3)),this.noticeWord=Mt("span","",this.notice),this.noticeWord.textContent=this.words.thirty,this.finalCount=Mt("div","mv-final",this.root),this.finalCount.hidden=!0,this.win=Mt("div","mv-win",this.root);let u=Mt("div","",this.win);this.winWord=Mt("span","mv-win-word",u),this.winWord.textContent=this.words.winner,this.winTeam=Mt("b","mv-win-team",u),Mt("i","mv-win-bar",u);let f=Mt("div","mv-win-score",u);this.winTagA=Mt("span","",f),this.winA=Mt("b","",f),this.winA.style.background=Dr[0],this.winB=Mt("b","",f),this.winB.style.background=Dr[1],this.winTagB=Mt("span","",f)}setWords(e){this.words=e,this.goalWord.textContent=e.goal,this.replayWord.textContent=e.replay,this.noticeWord.textContent=e.thirty,this.lastNotice=-1,this.winWord.textContent=e.winner,this.feedKey="",this.lastGoal=null}setFeed(e){this.plays=Na(e),this.feed=ld(this.plays),this.tMarks=[Number.NaN,Number.NaN],[60,30].forEach((t,n)=>{let i=!1;for(let s=0;s<e.frames;s++){if(e.phase[s]!==1)continue;let o=e.clock[s];if(o>t)i=!0;else if(i&&o>=0){this.tMarks[n]=s/e.hz;break}}}),this.names=[];for(let t=0;t<6;t++)this.names.push(e.teams[t<3?0:1].players[t%3]?.name??"");this.feedKey=""}drawFeed(e,t){let n=this.feed.length;for(;n>0&&this.feed[n-1].t>e;)n--;let i=n;for(;i>0&&n-i<l3&&e-this.feed[i-1].t<bg;)i--;let s=t?`${i}:${n}`:"";if(s!==this.feedKey&&(this.feedKey=s,this.feedBox.textContent="",t))for(let a=i;a<n;a++)this.feedBox.appendChild(this.item(this.feed[a]));if(!t)return;let o=this.feedBox.children;for(let a=0;a<o.length;a++){let l=e-this.feed[i+a].t;o[a].style.opacity=l>bg-.6?"0":"1"}}item(e){let t=this.words,n=document.createElement("div");n.className="mv-item",n.style.setProperty("--mv-team",S0[e.team]),n.appendChild(yg(r3[e.kind]));let i=document.createElement("b");i.textContent=e.kind==="goal"?t.goal:e.kind==="shot"?t.shot:e.kind==="save"?t.save:e.kind==="epicSave"?t.epicSave:t.demo,n.appendChild(i);let s=document.createElement("span");if(s.textContent=this.names[e.car]??"",n.appendChild(s),e.kind==="demo"&&e.other!==void 0){let o=document.createElement("em");o.textContent=`> ${this.names[e.other]??""}`,n.appendChild(o)}return n}setRecording(e){this.tagA.textContent=e.teams[0].tag,this.tagB.textContent=e.teams[1].tag,this.winTagA.textContent=e.teams[0].tag,this.winTagB.textContent=e.teams[1].tag,this.teamNames=[e.teams[0].name,e.teams[1].name],this.lastA=this.lastB=this.lastCount=-1,this.lastClock=Number.NaN,this.lastGoal=null,this.goal.classList.remove("on"),this.setFeed(e)}update(e,t,n,i,s,o,a,l=-1,c=0,h=!1){this.drawClockEnd(t,n,l,c,h),this.drawWin(h,i,s),l!==this.lastReplay&&(this.lastReplay=l,this.replay.hidden=l<0,l>=0&&this.replay.style.setProperty("--mv-team",Dr[l])),this.drawFeed(c,l<0&&t!==0),i!==this.lastA&&(this.lastA=i,this.scoreA.textContent=String(i)),s!==this.lastB&&(this.lastB=s,this.scoreB.textContent=String(s));let u=t===3&&n>=0?0:n<0?-1-Math.floor(-n):Math.ceil(n-1e-4);u!==this.lastClock&&(this.lastClock=u,this.clock.textContent=u===0?"0:00":Uc(n));let f=o>0?Math.min(3,Math.ceil(o-.001)):0;if(f!==this.lastCount&&(this.lastCount=f,this.count.hidden=f<=0,f>0&&(this.count.textContent=String(f))),a!==this.lastGoal)if(this.lastGoal=a,a){let d=a.team??0;this.goal.style.setProperty("--mv-team",S0[d]),this.goalTick.style.background=Dr[d];let p=a.car!==void 0?e.teams[d].players[a.car%3]?.name??"":"";this.goalName.textContent=p||e.teams[d].name;let y=a.other!==void 0?e.teams[d].players[a.other%3]?.name??"":"";this.goalAssist.textContent=y?this.words.assist(y):"",this.goal.classList.add("on")}else this.goal.classList.remove("on")}drawClockEnd(e,t,n,i,s){let o=e===1&&n<0&&!s,a=-1;for(let h=0;h<2;h++){let u=i-this.tMarks[h];o&&u>=0&&u<a3&&(a=h)}a!==this.lastNotice&&(this.lastNotice=a,a>=0&&(this.noticeWord.textContent=a===0?this.words.minute:this.words.thirty),this.notice.classList.toggle("on",a>=0));let l=o&&t>0&&t<=gg?Math.ceil(t-1e-4):0;l!==this.lastFinal&&(this.lastFinal=l,this.finalCount.hidden=l<=0,l>0&&(this.finalCount.textContent=String(l),typeof this.finalCount.animate=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&this.finalCount.animate([{opacity:.95,transform:"translate(-50%, -50%) scale(1.14)"},{opacity:.55,transform:"translate(-50%, -50%) scale(1)"}],{duration:650,easing:"cubic-bezier(0.2, 0.7, 0.2, 1)"})));let c=t>=0&&t<=gg&&e!==3&&t>0;c!==this.lastLate&&(this.lastLate=c,this.clock.classList.toggle("late",c))}drawWin(e,t,n){if(!e||t===n){this.lastWin&&(this.lastWin="",this.win.classList.remove("on"));return}let i=t>n?0:1,s=`${i}:${t}:${n}`;s!==this.lastWin&&(this.lastWin=s,this.win.style.setProperty("--mv-team",S0[i]),this.winTeam.textContent=this.teamNames[i],this.winA.textContent=String(t),this.winB.textContent=String(n),this.winA.classList.toggle("lose",i!==0),this.winB.classList.toggle("lose",i!==1),this.win.classList.add("on"))}};var sr={floor:4,air:4,flip:2,land:1,path:3,lean:.12,track:.8,trackFull:18,trackNone:45,dip:.007,dipMax:5,dipTime:.22,pop:10,popTime:.4,popTimeBall:.2,touch:1,touchSpan:5,fitIn:12,fitOut:15},h3=Math.PI/180,u3=r=>Math.atan2(Math.sin(r),Math.cos(r)),Bc=class{constructor(){A(this,"from",null);A(this,"data",new Float32Array(0))}of(e){let t=this.steps(e);for(;;){let n=t.next();if(n.done)return n.value}}*steps(e){let t=this.from,n=t!==null&&t.events===e.events&&e.frames>=t.frames,i=n?t.frames:0,s=e.data.slice(0,e.frames*51);n&&s.set(this.data.subarray(0,i*51));let o=[[],[],[],[],[],[]],a=[[],[],[],[],[],[]],l=new Uint8Array(e.frames+4);for(let c of e.events){if(c.type!=="touch"||c.car===void 0)continue;let h=Math.floor(c.t*e.hz);if(!(h<i||h>=e.frames)){o[c.car].push(c.t*e.hz),c.fit&&a[c.car].push([c.t*e.hz,c.fit]);for(let u=Math.max(0,h-1);u<=h+2;u++)l[u]=1}}yield,p3(e,s,i,l),yield;for(let c=0;c<6;c++)m3(e,s,c,i),f3(e,s,c,i,o[c]),d3(e,s,c,i,a[c]),yield;return this.from=e,this.data=s,{...e,data:s}}};function f3(r,e,t,n,i){let s=r.data,o=sr.touchSpan,a=new Float64Array(8),l=new Map;for(let c of i)for(let h=Math.max(n,Math.ceil(c-o));h<=Math.min(r.frames-1,c+o);h++){let u=sr.touch*Hc(Math.min(1,Math.max(0,1-(Math.abs(h-c)-1)/o)));u>(l.get(h)??0)&&l.set(h,u)}for(let[c,h]of l){let u=c*51+3+t*8;if((s[u+7]|0)&4)continue;for(let d=0;d<3;d++)e[u+d]+=(s[u+d]-e[u+d])*h;ys(e[u+3],e[u+4],e[u+5],a,0),ys(s[u+3],s[u+4],s[u+5],a,4);let f=a[0]*a[4]+a[1]*a[5]+a[2]*a[6]+a[3]*a[7]<0?-h:h;for(let d=0;d<4;d++)a[d]=a[d]*(1-h)+a[4+d]*f;go(a,e,u)}}function d3(r,e,t,n,i){let s=new Float64Array(8),o=new Map;for(let[a,l]of i)for(let c=Math.max(n,Math.ceil(a-sr.fitIn));c<=Math.min(r.frames-1,a+sr.fitOut);c++){let h=Hc(1-Math.abs(c-a)/(c<a?sr.fitIn:sr.fitOut)),u=o.get(c);(u===void 0||h>u[0])&&o.set(c,[h,l])}for(let[a,[l,c]]of o){let h=a*51+3+t*8;if((r.data[h+7]|0)&4)continue;ys(e[h+3],e[h+4],e[h+5],s,0);let u=s[0],f=s[1],d=s[2],p=s[3],y=1-2*(d*d+p*p),g=2*(f*d+u*p),m=2*(f*p-u*d),w=2*(f*d-u*p),b=1-2*(f*f+p*p),v=2*(d*p+u*f),M=2*(f*p+u*d),x=2*(d*p-u*f),_=1-2*(f*f+d*d);e[h]+=(c[0]*y+c[1]*w+c[2]*M)*l,e[h+1]+=(c[0]*g+c[1]*b+c[2]*x)*l,e[h+2]=Math.max(17,e[h+2]+(c[0]*m+c[1]*v+c[2]*_)*l);let T=c[3]*l/2,S=c[4]*l/2,E=Math.sin(T),R=Math.cos(T),L=Math.sin(S),k=Math.cos(S),I=-E*L,N=R*L,U=E*k,H=R*k;s[1]=u*I+f*H+d*U-p*N,s[2]=u*N-f*U+d*H+p*I,s[3]=u*U+f*N-d*I+p*H,s[0]=u*H-f*I-d*N-p*U,go(s,e,h)}}function p3(r,e,t,n){let i=r.data,s=o=>o*51;for(let o=t;o<r.frames;){let a=o+1;for(;a<r.frames;a++){let c=s(a),h=c-51;if(Math.hypot(i[c]-i[h],i[c+1]-i[h+1],i[c+2]-i[h+2])>600||r.phase[a]===0&&r.phase[a-1]!==0)break}let l=xg(i,s,o,a-o,Math.round(sr.popTimeBall*r.hz),se.ballR,n);for(let c=0;c<a-o;c++)e.set(l.subarray(c*3,c*3+3),s(o+c));o=a}}function m3(r,e,t,n){let i=r.data,s=a=>a*51+3+t*8,o=a=>((i[s(a)+7]|0)&4)!==0;for(let a=n;a<r.frames;){let l=a+1;if(o(a)){a=l;continue}for(;l<r.frames&&!o(l);l++){let c=s(l),h=c-51;if(Math.hypot(i[c]-i[h],i[c+1]-i[h+1],i[c+2]-i[h+2])>600||r.phase[l]===0&&r.phase[l-1]!==0)break}l-a>2&&g3(r,e,s,a,l),a=l}}function g3(r,e,t,n,i){let s=sr,o=r.data,a=r.hz,l=i-n,c=new Float64Array(l*4),h=new Float32Array(l);for(let p=0;p<l;p++){let y=t(n+p),g=o[y+7]|0,m=o[y+3],w=o[y+5],b=o[y+4];if((g&8)!==0&&o[y+2]<30&&Math.abs(b)<.05&&Math.abs(w)<.2&&(w*=s.lean,!(g&32))){let M=t(n+Math.max(0,p-2)),x=t(n+Math.min(l-1,p+2)),_=o[x]-o[M],T=o[x+1]-o[M+1],S=Math.hypot(_,T)*a/(Math.min(l-1,p+2)-Math.max(0,p-2)),E=u3(Math.atan2(T,_)-m),R=Math.abs(E)/h3,L=Math.min(1,Math.max(0,(s.trackNone-R)/(s.trackNone-s.trackFull)));m+=E*s.track*L*Math.min(1,Math.max(0,(S-300)/500))}ys(m,b,w,c,p*4),h[p]=g&16?s.flip:g&8?s.floor:s.air}for(let p=1;p<l;p++){let y=t(n+p);if(!(!((o[y+7]|0)&8)||(o[y-51+7]|0)&8||o[y+2]>30))for(let g=Math.max(0,p-2);g<Math.min(l,p+3);g++)h[g]=s.land}let u=new Float32Array(l);for(let p=0;p<l;p++){let y=0,g=0;for(let m=Math.max(0,p-2);m<=Math.min(l-1,p+2);m++)y+=h[m],g++;u[p]=Math.min(y/g,p,l-1-p)}let f=xg(o,t,n,l,Math.round(s.popTime*a),17),d=new Float64Array(4);for(let p=0;p<l;p++){let y=t(n+p),g=u[p],m=Math.ceil(g);d.fill(0);for(let b=Math.max(0,p-m);b<=Math.min(l-1,p+m);b++){let v=1-Math.abs(b-p)/(g+1);if(v<=0)continue;let M=b*4,x=p*4,_=c[M]*c[x]+c[M+1]*c[x+1]+c[M+2]*c[x+2]+c[M+3]*c[x+3]<0?-v:v;for(let T=0;T<4;T++)d[T]+=c[M+T]*_}go(d,e,y);let w=Math.min(s.path,p,l-1-p);if(e[y]=f[p*3],e[y+1]=f[p*3+1],e[y+2]=f[p*3+2],w>0){let b=0,v=0,M=0;for(let x=p-w;x<=p+w;x++){let _=w+1-Math.abs(x-p);b+=f[x*3]*_,v+=f[x*3+1]*_,M+=_}e[y]=b/M,e[y+1]=v/M}}for(let p=4;p<l;p++){let y=t(n+p);if(!((o[y+7]|0)&8)||(o[y-51+7]|0)&8||o[y+2]>30)continue;let g=(o[t(n+p-4)+2]-o[t(n+p-1)+2])*a/3;if(g<150)continue;let m=Math.min(s.dipMax,g*s.dip);for(let w=0;w<s.dipTime*a&&p+w<l;w++){let b=t(n+p+w);if(!((o[b+7]|0)&8)||o[b+2]>30)break;let v=(w+.5)/(s.dipTime*a);e[b+2]-=m*Math.sin(Math.PI*Math.sqrt(v))}}}function xg(r,e,t,n,i,s,o){let a=new Float32Array(n*3),l=[0,0,0],c=0,h=[0,0,0],u=[0,0,0],f=[0,0,0];for(let d=0;d<n;d++){let p=e(t+d);if(d>1&&d+1<n&&!(o&&o[t+d])){let g=0,m=0;for(let x=0;x<3;x++)f[x]=r[p+x]-r[p-51+x],h[x]=r[p-51+x]-r[p-102+x],u[x]=r[p+51+x]-r[p+x],g+=(u[x]-h[x])**2,m+=(f[x]-h[x])*(u[x]-h[x]);let w=g>1e-6?Math.min(1,Math.max(0,m/g)):0,b=f[0]-h[0]-(u[0]-h[0])*w,v=f[1]-h[1]-(u[1]-h[1])*w,M=f[2]-h[2]-(u[2]-h[2])*w;if(Math.hypot(b,v,M)>sr.pop){let x=Hc(c/i);l[0]=l[0]*x+b,l[1]=l[1]*x+v,l[2]=l[2]*x+M,c=i}}let y=c>0?Hc(c/i):0;for(let g=0;g<3;g++)a[d*3+g]=r[p+g]-l[g]*y;a[d*3+2]=Math.max(a[d*3+2],Math.min(r[p+2],s)),c>0&&c--}return a}var Hc=r=>r*r*(3-2*r);var y3={min:3.2,max:9,long:5.5,tire:.16,cut:1.1,near:1300,ahead:2.2,touch:.9,after:.7,afterFor:.8,goal:3,goalAhead:5,big:.8,gone:-2.5,cutBefore:.5,cutAfter:.35,cutTouch:1.4},b3=.25;function T0(r,e){let t=new Uint8Array(r.frames),n=0;for(let i=1;i<=r.frames;i++)i<r.frames&&!(r.phase[i]===0&&r.phase[i-1]!==0)||(v3(r,n,i,Math.max(1,e),t),n=i);return t}function v3(r,e,t,n,i){let s=y3,o=r.hz,a=Math.max(1,Math.round(b3*o)),l=Math.ceil((t-e)/a),c=a/o,h=r.data,u=e/o,f=new Float64Array(6*l),d=new Float64Array(l+1).fill(s.cut);for(let T=0;T<l;T++){let S=Math.min(t-1,e+T*a)*51;for(let E=0;E<6;E++){let R=S+3+E*8;f[E*l+T]=(h[R+7]|0)&4?s.gone:Math.exp(-Math.hypot(h[R]-h[S],h[R+1]-h[S+1],h[R+2]-h[S+2])/s.near)}}let p=(T,S,E,R)=>{let L=Math.max(0,Math.floor((S-u)/c)),k=Math.min(l-1,Math.floor((E-u)/c));for(let I=L;I<=k;I++)f[T*l+I]+=R(u+I*c)},y=t/o;for(let T of r.events){if(T.t<u||T.t>=y||T.car===void 0)continue;let S=T.t;if(T.type==="touch"){p(T.car,S-s.ahead,S,L=>s.touch*(1-.5*Math.max(0,(S-L)/s.ahead))),p(T.car,S+c,S+s.afterFor,()=>s.after);let E=Math.max(0,Math.ceil((S-s.cutBefore*n-u)/c)),R=Math.min(l,Math.floor((S+s.cutAfter*n-u)/c));for(let L=E;L<=R;L++)d[L]=s.cut+s.cutTouch}else T.type==="save"||T.type==="shot"?p(T.car,S-s.ahead,S+s.afterFor,()=>s.big):T.type==="goal"&&p(T.car,S-s.goalAhead,y,()=>s.goal)}let g=new Float64Array(6*(l+1));for(let T=0;T<6;T++)for(let S=0;S<l;S++)g[T*(l+1)+S+1]=g[T*(l+1)+S]+f[T*l+S]*c/n;let m=Math.max(1,Math.round(s.min*n/c)),w=Math.max(m,Math.round(s.max*n/c)),b=new Float64Array(6*(l+1)).fill(-1/0),v=new Int32Array(6*(l+1)),M=new Int8Array(6*(l+1)).fill(-1);for(let T=1;T<=l;T++)for(let S=0;S<6;S++){let E=S*(l+1)+T,R=T===l?l:w;for(let L=Math.min(m,l);L<=Math.min(T,R);L++){let k=T-L,I=Math.max(0,L*c/n-s.long),N=g[E]-g[E-L]-s.tire*I*I/2,U=-1;if(k>0){let H=-1/0;for(let O=0;O<6;O++){if(O===S)continue;let B=b[O*(l+1)+k];B>H&&(H=B,U=O)}if(H===-1/0)continue;N+=H-d[k]}N>b[E]&&(b[E]=N,v[E]=L,M[E]=U)}}let x=0;for(let T=1;T<6;T++)b[T*(l+1)+l]>b[x*(l+1)+l]&&(x=T);let _=l;for(;_>0;){let T=x*(l+1)+_,S=_-v[T];i.fill(x,e+S*a,Math.min(t,e+_*a)),_=S,_>0&&(x=M[T])}}var va=Math.PI/180,ms={from:1.8,end:0,back:3.6,after:.55,fade:.18,min:1.5},Sg={slow:.25,slowBefore:.3,slowAfter:.2,ramp:.3,back:5,touchLead:2,maxBack:7.5,wallMin:8,wallMax:10,wallAt:1.5},Zn={top:950,height:980,lift:.75,maxHeight:1950,ballMargin:.09,lowTop:1450,lowDrop:140,lowAim:140,lowTo:250,lowFrom:900},wg=11,ho=11,Mg={fade:.1,far:.6},x3=560,_g=se.ballR,Vc=class{constructor(e,t={}){A(this,"canvas");A(this,"ctx");A(this,"cam",new _a);A(this,"world");A(this,"hud");A(this,"sample",Kc());A(this,"live",Kc());A(this,"replays",new Float64Array(0));A(this,"replayWarp",[]);A(this,"replayK",-1);A(this,"replayGoal",null);A(this,"segStart",new Float32Array(0));A(this,"rec",null);A(this,"mode","broadcast");A(this,"bottom",0);A(this,"player",0);A(this,"onCar",-1);A(this,"chase",new La);A(this,"motion",new Bc);A(this,"pose",{x:0,y:0,z:0,lx:1,ly:0,lz:0});A(this,"shots",null);A(this,"pace",1.5);A(this,"w",0);A(this,"h",0);A(this,"dpr",1);A(this,"reduced",!1);A(this,"maxDpr");A(this,"fontText");A(this,"fontDisplay");A(this,"mq",null);A(this,"onMq",e=>{this.reduced=e.matches,this.dirty=!0});A(this,"tx",0);A(this,"ty",0);A(this,"tz",0);A(this,"carSize",1);A(this,"ballSize",1);A(this,"padSize",1);A(this,"lastTime",NaN);A(this,"overlayCold",2);A(this,"lastVersion",-1);A(this,"dirty",!0);A(this,"arena");A(this,"markers",{ball:!0,cars:!1});A(this,"winner",!1);A(this,"ringEvents",[]);A(this,"tmp3",new Float32Array(3));A(this,"evBall",new Float32Array(3));A(this,"evBallFn",e=>(this.rec&&Ea(this.rec,e,this.evBall),this.evBall));A(this,"tagX",new Float32Array(6));A(this,"tagY",new Float32Array(6));A(this,"tagOn",new Uint8Array(6));A(this,"tagInk",new Float32Array(6).fill(NaN));A(this,"tagAway",new Float32Array(6));A(this,"tagOrder",Array.from({length:6},(e,t)=>t));A(this,"tagFar",new Float32Array(6));A(this,"tagCar",-1);A(this,"words",Nc);A(this,"board",[]);A(this,"boardAt",NaN);A(this,"boardOf",null);A(this,"own",new Float32Array(4));A(this,"tagWall",-1);A(this,"tagTime",-1);A(this,"ballSX",-1e4);A(this,"ballSY",-1e4);A(this,"ballSR",0);A(this,"nextPlay",new Int32Array(0));A(this,"goals",[]);A(this,"names",[]);A(this,"labels",["","","","","",""]);A(this,"nameW",new Float32Array(6));A(this,"nameFont","");A(this,"feeding",null);A(this,"queued",null);A(this,"raw",null);this.canvas=e;let n=e.getContext("2d",{alpha:!0});if(!n)throw new Error("Canvas 2D is not available");this.ctx=n;let i=document.createElement("canvas");i.className=e.className,i.setAttribute("aria-hidden","true"),e.parentElement?.insertBefore(i,e),this.world=new Fc(i,t.car??"lite"),this.arena=t.arena,t.arena!==void 0&&this.world.setArena(t.arena),this.setMarkers(t.markers??{}),t.effects===!1&&this.world.setEffects(!1),this.maxDpr=t.maxDpr??2,this.setQuality(t.quality??"auto"),this.fontText=t.fonts?.text??"Barlow, system-ui, sans-serif",this.fontDisplay=t.fonts?.display??null,this.hud=new Oc(e.parentElement??document.body,t.board??!0,t.fonts,t.pageHud??!1);let s=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;s&&(this.mq=s,this.reduced=s.matches,s.addEventListener("change",this.onMq)),typeof document<"u"&&document.fonts&&document.fonts.ready.then(()=>this.measureNames()).catch(()=>{}),this.resize(),this.world.warmUp().then(()=>{this.dirty=!0})}get ready(){return this.world.ready}setRecording(e){this.feeding=null,this.queued=null,this.show(e,this.motion.of(e))}feed(e,t){!this.rec||!this.raw||this.raw.events!==e.events||e.frames<this.raw.frames?(this.setRecording(e),t()):this.feeding?this.queued={raw:e,then:t}:this.feeding={steps:this.takeIn(e),then:t}}work(e){let t=performance.now()+e;for(;this.feeding&&performance.now()<t;){if(!this.feeding.steps.next().done)continue;let{then:n}=this.feeding,i=this.queued;this.queued=null,this.feeding=i&&{steps:this.takeIn(i.raw),then:i.then},n()}}*takeIn(e){let t=yield*this.motion.steps(e);this.chase.setRecording(t),yield*this.chase.catchUp(),this.world.spin(t),yield,Ua(e),yield;let n=this.pace,i=this.shots?T0(t,n):null;yield,this.show(e,t),n===this.pace&&(this.shots=i)}show(e,t){if(this.raw=e,this.rec=t,this.arena===void 0){let a=0;for(let l of t.teams[0].name+"|"+t.teams[1].name)a=a*31+l.charCodeAt(0)|0;this.world.setArena(Math.abs(a)),this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}let n=new Int32Array(t.frames),i=-1;for(let a=t.frames-1;a>=0;a--)t.phase[a]===1&&(i=a),n[a]=i;this.nextPlay=n,this.goals=t.events.filter(a=>a.type==="goal");let s=Ua(e);this.ringEvents=e.events.filter(a=>a.type!=="shot"&&a.type!=="save").concat(s.shots,s.saves).sort((a,l)=>a.t-l.t);let o=M3(t,this.goals);this.replays=o.windows,this.replayWarp=o.warps,this.segStart=_3(t),this.chase.setRecording(t),this.shots=null,this.names=[];for(let a=0;a<6;a++)this.names.push(t.teams[a<3?0:1].players[a%3]?.name??"");this.measureNames(),this.world.setRecording(t),this.dirty=!0,this.hud.setRecording(t)}setWords(e){this.words=vg(e),this.hud.setWords(this.words)}setQuality(e){this.world.setLevel(e==="auto"?pg(this.world.gl.getContext()):e),this.dirty=!0,this.world.ready||this.world.warmUp().then(()=>this.dirty=!0)}get quality(){return this.world.qualityLevel}setEffects(e){this.world.setEffects(e),this.dirty=!0}get effects(){return this.world.effects}setSkins(e){this.world.setSkins(e),this.dirty=!0}setMarkers(e){this.markers={...this.markers,...e},this.world.setMarkers(this.markers.ball,this.markers.cars),this.dirty=!0}get floorMarkers(){return{...this.markers}}showWinner(e){e!==this.winner&&(this.winner=e,this.dirty=!0)}dispose(){this.mq?.removeEventListener("change",this.onMq),this.world.dispose(),this.hud.root.remove(),this.rec=null}setCamera(e){this.mode=e,this.world.setInside(e==="player"||e==="director"),this.dirty=!0,this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}setPlayer(e){this.player=Math.max(0,Math.min(5,Math.floor(e)||0)),this.dirty=!0}get watching(){return this.onCar}setPace(e){e!==this.pace&&(this.pace=e,this.shots=null,this.dirty=!0)}get camera(){return this.mode}setBottomTeam(e){this.bottom=e,this.dirty=!0}get bottomTeam(){return this.bottom}resize(){this.dirty=!0;let e=this.canvas.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.dpr=Math.min(this.maxDpr,typeof devicePixelRatio=="number"&&devicePixelRatio||1);let t=Math.round(this.w*this.dpr),n=Math.round(this.h*this.dpr);this.canvas.width!==t&&(this.canvas.width=t),this.canvas.height!==n&&(this.canvas.height=n),this.world.resize(this.w,this.h,this.dpr),this.measureNames()}setArena(e){this.arena=e,this.world.setArena(e),this.dirty=!0,this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}get carModel(){return{model:this.world.cars.model,triangles:this.world.cars.triangles}}profile(e,t=120){let n=this.world.gl.getContext();n.finish();let i=performance.now();for(let s=0;s<t;s++)this.draw(e+s/600);return n.finish(),(performance.now()-i)/t}get compact(){return this.w<x3}measureNames(){let e=this.compact;this.nameFont=this.fontDisplay?`600 ${e?11:wg+1}px ${this.fontDisplay}`:e?'600 11px "Barlow Condensed", "Arial Narrow", sans-serif':`500 ${wg}px ${this.fontText}`,this.ctx.font=this.nameFont;for(let t=0;t<6;t++){let n=this.names[t]??"";this.labels[t]=n,this.nameW[t]=this.labels[t]?this.ctx.measureText(this.labels[t]).width:0}}segAt(e,t){let n=this.segStart;if(!n.length)return 0;let i=Math.floor(t*e.hz);return i=i<0?0:i>=n.length?n.length-1:i,n[i]}replayAt(e){let t=this.replays;for(let n=0;n<t.length;n+=E0)if(e>=t[n]&&e<t[n+1])return n;return-1}rateAt(e,t){if(this.reduced)return t;let n=this.replayAt(e);if(n<0)return t;let i=this.replays;return(i[n+1]-i[n])/(i[n+5]*Math.min(1,Sg.wallAt/t))}pastReplay(e){let t=this.replayAt(e);return t<0?e:this.replays[t+1]}sinceReplay(e){let t=this.replays;for(let n=0;n<t.length;n+=E0)if(e>=t[n+1]&&e<t[n+1]+.6)return e-t[n+1];return-1}replayCam(e,t){let n=this.replayGoal;if(!n||!e)return!1;let i=this.cam,s=this.w,o=this.h,a=s/o,l=this.tmp3,c=this.segAt(e,t),h=0,u=0,f=0,d=0;for(let yt=0;yt<10;yt++){let qe=Math.exp(-yt*.06/.18),ct=t-yt*.06;ct<c&&(ct=c),Ea(e,ct,l),h+=l[0]*qe,u+=l[1]*qe,f+=l[2]*qe,d+=qe}h/=d,u/=d,f/=d;let p=n.y!==void 0?n.y>=0?1:-1:(n.team??0)===0?1:-1,y=p*se.backY,g=p*(se.backY+se.goalDepth+600),m=h,w=u-g,b=Math.hypot(m,w)||1;m/=b,w/=b;let v=m*.5,M=w*.5-p,x=Math.hypot(v,M)||1;v/=x,M/=x;let _=Math.min(1,b/5200),T=(2650+1700*_)*(a<1?.78:1),S=h+v*T-h*.18,E=u+M*T,R=(Zn.lowFrom-f)/(Zn.lowFrom-Zn.lowTo);R=R<0?0:R>1?1:R*R*(3-2*R);let L=Zn.height+f*Zn.lift+420*_-Zn.lowDrop*R;S=S>3650?3650:S<-3650?-3650:S,E=E>4850?4850:E<-4850?-4850:E,L>Zn.maxHeight&&(L=Zn.maxHeight);let k=.32+.1*(1-_),I=h+(0-h)*k,N=u+(y-u)*k,U=f*.65+280*.35+Zn.lowAim*R;this.tx=h,this.ty=u,this.tz=0;let H=46*va,O=a<16/9?Math.pow(16/9/a,.5):1,B=Math.atan(Math.tan(H/2)*O),j=I-S,ne=N-E,ue=Math.hypot(j,ne)||1,me=Math.atan2(L-U,ue),q=j/ue,ee=ne/ue,de=Math.abs(ee)>.02?(y-E)/ee:1e5;Math.abs(q)>.02&&(de=Math.min(de,((q>0?se.sideX:-se.sideX)-S)/q)),de<1&&(de=1);let ce=Zn.top+(Zn.lowTop-Zn.top)*R,Pe=B-Math.atan((ce-L)/de),Ue=Math.atan2(f-L,Math.hypot(h-S,u-E)||1),ze=B-Ue-Zn.ballMargin;return me<Pe&&(me=Pe),me>ze&&(me=ze),U=L-ue*Math.tan(me),i.set(S,E,L,I,N,U,0,0,1,2*B,s,o),!0}followBall(e,t){let n=0,i=0,s=0;if(e){let o=this.tmp3,a=0,l=this.segAt(e,t);for(let c=0;c<16;c++){let h=Math.exp(-c*.2/.8),u=t-c*.2;u<l&&(u=l),Ea(e,u,o),n+=o[0]*h,i+=o[1]*h,s+=o[2]*h,a+=h}n/=a,i/=a,s/=a}this.tmp3[0]=n,this.tmp3[1]=i,this.tmp3[2]=s}chaseCam(e,t){let n=bs(e,t),i=this.player;this.mode==="director"&&(this.shots||(this.shots=T0(e,this.pace),this.chase.all()),i=this.shots[Math.min(e.frames-1,Math.floor(n))]);let s=this.sample.data,o=3+i*8,a=this.pose;if(!this.chase.at(i,n,s[o],s[o+1],s[o+2],this.mode==="player",a))return!1;this.onCar=i;let l=this.w/this.h,c=l<16/9?Math.pow(16/9/l,.25):1,h=Math.tan(Ft.fov*va/2)/(16/9)*c,u=this.cam;return u.worldNear=Ft.near,u.near=Ft.near,u.set(a.x,a.y,a.z,a.x+a.lx*1e3,a.y+a.ly*1e3,a.z+a.lz*1e3,0,0,1,2*Math.atan(h),this.w,this.h),!0}placeCamera(e,t){let n=this.cam,i=this.w/this.h,s=this.w,o=this.h,a=this.bottom===0?1:-1;if(this.tz=0,this.onCar=-1,n.near=50,n.worldNear=500,this.mode==="tactical"||this.mode==="tactical-vertical"){if(this.tx=0,this.ty=0,this.mode==="tactical"){let _=Math.max(4720,6420/i);n.set(0,0,17e3,0,0,0,1,0,0,2*Math.atan(_/17e3),s,o)}else{let _=Math.max(6420,4720/i);n.set(0,0,17e3,0,0,0,0,a,0,2*Math.atan(_/17e3),s,o)}return}if(this.replayK>=0&&this.replayCam(e,t)||e&&(this.mode==="player"||this.mode==="director")&&this.chaseCam(e,t))return;this.followBall(e,t);let l=this.tmp3[0],c=this.tmp3[1],h=this.tmp3[2];if(this.mode==="vertical"){let x=c*a,_=3600,T=x>_?_:x<-_?-_:x,S=Math.abs(T)/_,E=S*S*(3-2*S),R=T*.3;this.tx=l*.12,this.ty=a*R,this.tz=Math.min(1200,h)*.1;let L=54*va,k=3e4-3e3*E,I=this.ty-a*k*Math.cos(L),N=this.tz+k*Math.sin(L),H=4350/k/Math.min(i,1.2);n.set(this.tx,I,N,this.tx,this.ty,this.tz,0,0,1,2*Math.atan(H),s,o),n.cy+=o*.035;return}let u=3600;c=c>u?u:c<-u?-u:c;let f=Math.min(1,Math.abs(c)/u),d=Math.max(.35,Math.min(1,(s-300)/800)),p=f*f*(3-2*f)*d;this.tx=350-400*p+l*.08,this.ty=c*.78*Math.max(.45,d),this.tz=Math.min(1200,h)*.1;let y=28500-3200*p,g=33*va,m=this.tx-y*Math.cos(g),w=this.ty*.92,b=this.tz+y*Math.sin(g)+Math.min(900,h)*.2,v=14.6*va,M=i<16/9?16/9/i:1;n.set(m,w,b,this.tx,this.ty,this.tz,0,0,1,2*Math.atan(Math.tan(v/2)*M),s,o)}sizeFactors(){if(this.onCar>=0){this.carSize=Ft.carSize,this.ballSize=this.padSize=1;return}let e=this.cam,t=.05;e.project(this.tx,this.ty,0)&&(t=e.scale);let i=15+.0075*Math.max(this.w,this.h),s=Kf*t,o=i/s;o=o<1?1:o>3.4?3.4:o,this.carSize=o,this.ballSize=1+(o-1)*.72,this.padSize=1+(o-1)*.62}worldTime(e){if(this.replayK=-1,this.replayGoal=null,this.reduced)return e;let t=this.replayAt(e);if(t<0)return e;let n=this.replays,i=(e-n[t])/(n[t+1]-n[t]);this.replayK=i,this.replayGoal=this.goals[n[t+7]]??null;let s=this.replayWarp[n[t+6]],o=i*(s.length-1),a=Math.floor(o);return a>=s.length-1?s[s.length-1]:s[a]+(s[a+1]-s[a])*(o-a)}get inReplay(){return this.replayK>=0}draw(e){if(!this.world.ready)return;let t=this.world.version;if(e===this.lastTime&&!this.dirty&&t===this.lastVersion&&!this.world.settling)return;this.lastTime=e,this.lastVersion=t,this.dirty=!1;let n=this.ctx,i=this.rec,s=this.dpr,o=e;e=this.worldTime(o);let a=this.replayK,l=this.sample;i&&Jc(i,e,l),this.placeCamera(i,e),this.sizeFactors();let c=this.cam,h=a>=0&&i?Jc(i,o,this.live):l,u=l.data,f=this.carSize,d=this.ballSize,p=Jf*(f-1),y=_g*(d-1),g=i?this.lastGoalBefore(e):null,m=g!==null&&l.phase===2&&!this.reduced;if(this.world.render(c,{rec:i,d:u,frame:l.frame,ft:i?bs(i,e):0,time:e,carSize:f,carLift:p,ballSize:d,ballLift:y,padSize:this.padSize,reduced:this.reduced,flashTeam:m&&g?g.team??0:-1,flash:m&&g?Math.max(0,1-(e-g.t)/.9):0,goal:m?g:null,tactical:this.mode==="tactical"||this.mode==="tactical-vertical"}),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.canvas.width,this.canvas.height),n.setTransform(s,0,0,s,0,0),n.globalAlpha=1,this.overlayCold>0&&(this.overlayCold--,nd(n),this.dirty=!0),!i)return;let w=u[0],b=u[1],v=u[2];if(this.mode==="tactical"||this.mode==="tactical-vertical"){n.lineWidth=1.5;for(let T=0;T<6;T++){let S=3+T*8;(u[S+7]|0)&4||(n.strokeStyle=ot[T<3?0:1],n.beginPath(),ed(n,c,u[S],u[S+1],0,150*f,3),n.stroke())}}this.ballSX=-1e4,this.ballSY=-1e4,this.ballSR=0,c.project(w,b,v+y)&&(this.ballSX=c.sx,this.ballSY=c.sy,this.ballSR=Math.max(2,_g*d*c.scale)),this.own.fill(-1e4);for(let T=0;T<6;T++){this.tagOn[T]=0;let S=3+T*8;if((u[S+7]|0)&4||!c.project(u[S],u[S+1],u[S+2]+p))continue;if(T===this.onCar){let L=c.scale*f;this.own[0]=c.sx-95*L,this.own[1]=c.sy-70*L,this.own[2]=c.sx+95*L,this.own[3]=c.sy+50*L;continue}let E=c.sy-c.scale*85*f,R=c.sx;if(c.project(u[S],u[S+1],u[S+2]+p+70*f)){this.tagOn[T]=1,this.tagX[T]=R,this.tagY[T]=Math.min(c.sy,E);let L=Math.hypot(u[S]-c.px,u[S+1]-c.py,u[S+2]-c.pz);this.tagAway[T]=L,this.tagFar[T]=this.onCar<0?1:1-(1-Mg.far)*Math.min(1,Math.max(0,(L-2500)/4500))}}if(td(n,c,this.ringEvents,e,this.reduced,this.evBallFn,d),id(n,c,i,e,f,d,this.reduced),this.compact&&this.onCar<0&&this.pickNearest(i,l.frame),this.drawTags(u,e),this.onCar>=0&&(this.mode==="director"&&this.drawPlate(this.onCar,o),this.drawBoost(u[3+this.onCar*8+6],this.onCar)),a>=0){let T=this.replayWindowLength(o),S=Math.min(a,1-a)*T;S<ms.fade&&(n.globalAlpha=.9*(1-S/ms.fade),n.fillStyle=Bt.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}else if(!this.reduced){let T=this.sinceReplay(o),S=ms.fade*1.6;T>=0&&T<S&&(n.globalAlpha=.9*(1-T/S),n.fillStyle=Bt.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}let M=-1;if(h.phase===0){let T=this.nextPlay[h.frame];T>=0&&(M=(T-bs(i,o))/i.hz)}let x=a>=0?this.lastGoalBefore(o):g,_=a<0&&x&&o-x.t<=2.5?x:null;this.hud.update(i,h.phase,h.clock,h.blue,h.orange,M,_,a>=0&&x?x.team??0:-1,o,this.winner)}pickNearest(e,t){let n=e.data,i=-1,s=-1,o=1/0,a=1/0;for(let l=0;l<6;l++){if(!this.tagOn[l])continue;let c=0;for(let h=0;h<3;h++){let f=(t-h*6<0?0:t-h*6)*51,d=f+3+l*8,p=n[d]-n[f],y=n[d+1]-n[f+1];c+=Math.sqrt(p*p+y*y)}l<3?c<o&&(o=c,i=l):c<a&&(a=c,s=l)}for(let l=0;l<6;l++)l!==i&&l!==s&&(this.tagOn[l]=0)}drawTags(e,t){let n=this.ctx,i=this.compact;n.font=this.nameFont,n.textBaseline="alphabetic",n.textAlign="left";let s=i?2:3,o=i?3:4,a=i?3:4,l=ho+9,c=typeof performance<"u"?performance.now()/1e3:t,h=this.tagWall<0?0:Math.min(.25,Math.max(0,c-this.tagWall)),u=this.tagTime<0||t<this.tagTime-.05||t-this.tagTime>1.5||this.tagCar!==this.onCar;this.tagWall=c,this.tagTime=t,this.tagCar=this.onCar;let d=(p=>this.reduced||h===0?1:1-Math.exp(-h/p))(Mg.fade);this.tagOrder.sort((p,y)=>this.tagAway[y]-this.tagAway[p]||p-y),n.save(),n.beginPath(),n.rect(0,0,this.w,this.h),this.ballSR>0&&(n.moveTo(this.ballSX+this.ballSR+1,this.ballSY),n.arc(this.ballSX,this.ballSY,this.ballSR+1,0,Math.PI*2)),n.clip("evenodd");for(let p of this.tagOrder){if(!this.tagOn[p]){this.tagInk[p]=NaN;continue}let y=Math.max(s+o+this.nameW[p],i?26:0),g=Math.round(this.tagX[p]-y/2),m=Math.round(this.tagY[p]-8),w=m-ho-1,v=g-a<this.own[2]&&g+y+a>this.own[0]&&w<this.own[3]&&w+l>this.own[1]?0:1;this.tagInk[p]=u||Number.isNaN(this.tagInk[p])?v:this.tagInk[p]+(v-this.tagInk[p])*d;let M=this.tagInk[p]*this.tagFar[p];M>=.03&&this.tag(e,p,g,m,y,s,o,a,M)}n.restore()}get hudScale(){return Math.min(1.5,Math.max(.62,Math.min(this.h/720,this.w/900)))}drawPlate(e,t){if(!this.labels[e])return;let n=Math.floor(t*4);(n!==this.boardAt||this.boardOf!==this.hud.plays)&&(this.boardAt=n,this.boardOf=this.hud.plays,this.board=Ba(this.hud.plays,t).players);let i=this.board[e],s=this.ctx,o=this.hudScale,a=Math.round(Math.min(72*o,(this.w-176*o)/5)),l=Math.round(26*o),c=Math.round(16*o),h=Math.round(38*o),u=Math.round(92*o),f=Math.round(this.h-26*o-u),d=g=>this.nameFont.replace(/[\d.]+px/,`${Math.max(8,Math.round(g*o))}px`);s.font=d(23),s.textBaseline="middle",s.textAlign="left";let p=Math.max(Math.round(s.measureText(this.labels[e]).width)+c*2,a*5+c);s.globalAlpha=.72,s.fillStyle=Bt.page,s.fillRect(l,f,p,u),s.globalAlpha=1,s.fillStyle=ot[e<3?0:1],s.fillRect(l,f,Math.max(3,Math.round(4*o)),u),s.fillStyle=Bt.text,s.fillText(this.labels[e],l+c,f+h/2+2*o),s.fillStyle=Bt.hairStrong,s.fillRect(l+c,f+h+Math.round(2*o),p-c*2,1);let y=[i.score,i.goals,i.assists,i.saves,i.shots];for(let g=0;g<5;g++){let m=l+c+g*a;s.fillStyle=Bt.text,s.font=d(21),s.fillText(String(y[g]),m,f+56*o),s.fillStyle=Bt.textMute,s.font=d(15),s.fillText(this.words.stats[g],m,f+77*o)}s.textBaseline="alphabetic"}drawBoost(e,t){let n=this.ctx,i=this.hudScale,s=48*i,o=this.w-26*i-s,a=this.h-26*i-s,l=Math.min(1,Math.max(0,e/100)),c=Math.PI*.75,h=Math.PI*1.5;n.globalAlpha=.72,n.fillStyle=Bt.page,n.beginPath(),n.arc(o,a,s,0,Math.PI*2),n.fill(),n.globalAlpha=1,n.lineWidth=8*i,n.lineCap="butt",n.strokeStyle=Bt.hairStrong,n.beginPath(),n.arc(o,a,s-9*i,c,c+h),n.stroke(),l>.004&&(n.strokeStyle=ot[t<3?0:1],n.beginPath(),n.arc(o,a,s-9*i,c,c+h*l),n.stroke()),n.font=this.nameFont.replace(/[\d.]+px/,`${Math.round(32*i)}px`),n.textAlign="center",n.textBaseline="middle",n.fillStyle=Bt.text,n.fillText(String(Math.round(l*100)),o,a+1),n.textAlign="left",n.textBaseline="alphabetic"}tag(e,t,n,i,s,o,a,l,c){let h=this.ctx;h.globalAlpha=.7*c,h.fillStyle=Bt.page,h.fillRect(n-l,i-ho-1,s+l*2,ho+9),h.globalAlpha=c,h.fillStyle=ot[t<3?0:1],h.fillRect(n,i-ho+2,o,ho-1),h.fillStyle=Bt.text,h.fillText(this.labels[t],n+o+a,i);let u=e[3+t*8+6],f=u<=0?0:u>=100?1:u/100;h.fillStyle=Bt.hairStrong,h.fillRect(n,i+3,s,2),h.fillStyle=Bt.amber,h.fillRect(n,i+3,s*f,2),h.globalAlpha=1}replayWindowLength(e){let t=this.replays;for(let n=0;n<t.length;n+=E0)if(e>=t[n]&&e<t[n+1])return t[n+1]-t[n];return 1}lastGoalBefore(e){let t=this.goals,n=sh(t,e+1e-6)-1;return n>=0?t[n]:null}},E0=8,w3=480,A0=241;function M3(r,e){let t=Sg,n=[],i=[];for(let s=0;s<e.length;s++){let o=e[s],a=Math.max(0,Math.min(r.frames-1,Math.ceil(o.t*r.hz)));for(;a<r.frames&&r.phase[a]===2;)a++;if(a>=r.frames||r.phase[a]!==0&&r.phase[a]!==3)continue;let l=o.t+ms.from,c=a/r.hz-ms.end;if(r.phase[a]===3)for(let M of r.events)M.type==="end"&&M.t<c&&(c=M.t);if(c-l<ms.min)continue;let h=NaN;if(o.car!==void 0)for(let M=r.events.length-1;M>=0;M--){let x=r.events[M];if(!(x.type!=="touch"||x.t>o.t+.05)){if(x.t<o.t-t.maxBack)break;if(x.car===o.car){h=x.t;break}}}let u=o.t-t.back,f=o.t+ms.after;h===h&&h-t.touchLead<u&&(u=Math.max(o.t-t.maxBack,h-t.touchLead));let d=h===h&&h>=u+.3,p=w3,y=new Float64Array(p+1),g=(f-u)/p;for(let M=1;M<=p;M++){let x=u+(M-.5)*g,_=1;if(d){let T=h-t.slowBefore,S=h+t.slowAfter,E=x<T?x<T-t.ramp?0:.5-.5*Math.cos(Math.PI*(x-(T-t.ramp))/t.ramp):x<=S?1:x<S+t.ramp?.5+.5*Math.cos(Math.PI*(x-S)/t.ramp):0;_=1-(1-t.slow)*E}y[M]=y[M-1]+g/_}let m=y[p],w=new Float32Array(A0),b=0;for(let M=0;M<A0;M++){let x=m*M/(A0-1);for(;b<p-1&&y[b+1]<x;)b++;let _=(x-y[b])/(y[b+1]-y[b]||1);w[M]=u+(b+(_<0?0:_>1?1:_))*g}let v=Math.max(t.wallMin,Math.min(t.wallMax,m));n.push(l,c,o.t,u,f,v,i.length,s),i.push(w)}return{windows:new Float64Array(n),warps:i}}function _3(r){let e=r.frames,t=new Float32Array(e),n=0;for(let i=0;i<e;i++)r.phase[i]===0&&(i===0||r.phase[i-1]!==0)&&(n=i/r.hz),t[i]=n;return t}var Gc=class{constructor(e=60){A(this,"fps",e);A(this,"every",1);A(this,"count",0);A(this,"last",0);A(this,"gaps",[])}due(e){let t=e-this.last;if(this.last=e,t>0&&t<100&&this.gaps.push(t)===24){let n=this.gaps.sort((i,s)=>i-s)[12];this.gaps.length=0,this.every=this.fps>0?Math.max(1,Math.floor(1e3/n/(this.fps-2))):1}return++this.count<this.every?!1:(this.count=0,!0)}};var Tg=se.ballR,R0=wi.carMass,T3=wi.ballMass,Wc=wi.hitHalfX,qc=wi.hitHalfY,Xc=wi.hitHalfZ,lA=3/(R0*(qc*qc+Xc*Xc)),cA=3/(R0*(Wc*Wc+Xc*Xc)),hA=3/(R0*(Wc*Wc+qc*qc)),uA=1/(.4*T3*Tg*Tg),Eg=()=>({x:0,y:0,z:0,fx:1,fy:0,fz:0,lx:0,ly:1,lz:0,ux:0,uy:0,uz:1,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0});var MA=1/wi.hz,_A=wi.gravity,SA=se.ballR;function Or(r,e,t,n){return{nx:r,ny:e,tx:-e,ty:r,off:t,end:n}}var li=Math.SQRT1_2,TA=[Or(-1,0,se.sideX,!1),Or(1,0,se.sideX,!1),Or(0,-1,se.backY,!0),Or(0,1,se.backY,!0),Or(-li,-li,se.cornerSum*li,!1),Or(li,-li,se.cornerSum*li,!1),Or(-li,li,se.cornerSum*li,!1),Or(li,li,se.cornerSum*li,!1)];var EA=Eg();var uo={demos:0,forward:0,dribble:0,air:0,passing:0,press:0,line:0,counter:0,quick:0,clear:0,open:0,koToo:1,koCheat:1,koBack:1,koFake:0,koBump:0},DA={balanced:uo,pressure:{...uo,forward:.8,press:1,line:1,clear:-.2,open:1,koToo:3.5,koCheat:1.3,koBack:.2,koBump:.1},counter:{...uo,demos:-.1,forward:-.8,press:-1,line:-1,counter:1,clear:1,koToo:.2,koCheat:.4,koBack:4,koFake:.2}},OA={demos:{...uo,demos:1,dribble:-.2,koBump:.3},passing:{...uo,demos:-.2,dribble:-.4,passing:1,quick:1.6,koCheat:1.5,koFake:.05},solo:{...uo,dribble:1,air:.8,passing:-.9,quick:-1,koToo:.8}};var E3=r=>r<Ag?Ag:r>1?1:r;var Ag=-.4,A3=r=>E3((r-60)/38);var $c=class{constructor(e,t=3){A(this,"teams",e);A(this,"size",t);A(this,"hz",30);A(this,"frames",0);A(this,"cap",0);A(this,"data",new Float32Array(0));A(this,"clock",new Float32Array(0));A(this,"phase",new Uint8Array(0));A(this,"score",new Uint8Array(0));A(this,"pads",new Uint8Array(0));A(this,"events",[]);A(this,"done",!1)}ensure(e){if(e<=this.cap)return;let t=Math.max(e,Math.ceil(this.cap*1.6),4096),n=(i,s)=>{let o=new i.constructor(t*s);return o.set(i.subarray(0,this.frames*s)),o};this.data=n(this.data,51),this.clock=n(this.clock,1),this.phase=n(this.phase,1),this.score=n(this.score,2),this.pads=n(this.pads,5),this.cap=t}append(e){this.hz=e.hz,this.ensure(e.to),this.data.set(e.data,e.from*51),this.clock.set(e.clock,e.from),this.phase.set(e.phase,e.from),this.score.set(e.score,e.from*2),this.pads.set(e.pads,e.from*5),this.frames=e.to;for(let t of e.events)this.events.push(t);this.done=e.done}view(){let e=this.frames;return{hz:this.hz,frames:e,data:this.data.subarray(0,e*51),clock:this.clock.subarray(0,e),phase:this.phase.subarray(0,e),score:this.score.subarray(0,e*2),pads:this.pads.subarray(0,e*5),events:this.events,teams:this.teams,...this.size!==3?{size:this.size}:{}}}};function kg(r){return JSON.stringify(r)}var Zc=class{constructor(e,t,n){A(this,"key",e);A(this,"script",t);A(this,"workerUrl",n);A(this,"grow");A(this,"worker",null);A(this,"error",null);A(this,"onPiece",null);A(this,"onError",null);this.grow=new $c(t.teams,t.size)}get started(){return this.worker!==null||this.grow.done||this.error!==null}start(){if(this.started)return;let e=new Worker(this.workerUrl);this.worker=e,e.onmessage=t=>{if(this.worker!==e)return;let n=t.data;if(n.type==="error"){this.fail(n.message);return}this.grow.append(n),n.done&&this.stop(),this.onPiece?.(n.done)},e.onerror=t=>this.fail(t.message||"worker failed"),e.postMessage({type:"run",id:0,script:this.script})}fail(e){this.error=e,this.stop(),this.onError?.(e)}stop(){this.worker&&(this.worker.terminate(),this.worker=null,C3(this))}},xa=new Set,Bn=null;function C3(r){xa.delete(r),xa.size===0&&Bn&&!Bn.started&&Bn.start()}function jA(r,e){let t=kg(r);Bn&&Bn.key===t&&!Bn.error||(Bn?.stop(),Bn=new Zc(t,r,e),xa.size===0&&Bn.start())}function L3(r){if(!Bn||Bn.key!==r||Bn.error)return null;let e=Bn;return Bn=null,e}var Ur={before:10,saveBefore:6,saveAfter:2.6,kickoffAfter:4.5,end:6,merge:1.2,saves:3,restart:1.3},Yc={out:.32,hold:.16,in:.5},P3=.12,Rg=6,k3=34,I3=2500,F3=3,D3=1/30,C0={delay:.45,hold:4.4,holdFast:3.4},Cg="mv-timeline-style",O3=`
.mv-tl { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 12px;
  padding: 22px 14px 8px; background: linear-gradient(180deg, rgba(7, 10, 17, 0) 0%, rgba(7, 10, 17, 0.86) 62%);
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); color: #e9eef8; user-select: none; touch-action: none; }
.mv-tl[hidden] { display: none; }
.mv-tl-track { position: relative; flex: 1 1 auto; height: 30px; cursor: pointer; outline: none; }
.mv-tl-track:focus-visible { outline: 1px solid #7aa5ff; outline-offset: 2px; border-radius: 3px; }
.mv-tl-line, .mv-tl-fill { position: absolute; left: 0; top: 50%; height: 3px; margin-top: -1.5px; border-radius: 1px; }
.mv-tl-line { right: 0; background: rgba(141, 154, 179, 0.34); }
.mv-tl-fill { width: 0; background: #ff6a1a; }
.mv-tl-head { position: absolute; top: 50%; left: 0; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%;
  background: #fff; border: 2px solid #070a11; }
.mv-tl-goal { position: absolute; top: 50%; width: 3px; height: 11px; margin: -13px 0 0 -1.5px; border-radius: 1px; }
.mv-tl-save { position: absolute; top: 50%; width: 7px; height: 7px; margin: 4px 0 0 -3.5px; border-radius: 50%; border: 1.5px solid; background: #0d1322; box-sizing: border-box; }
.mv-tl-time { flex: none; min-width: 3.4em; text-align: right; font-weight: 600; font-size: 15px; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; }
.mv-tl-on .mv-goal { bottom: calc(7% + 40px); }
`,Lg=ui,Pg=class{constructor(e,t){A(this,"canvas");A(this,"veil");A(this,"renderer");A(this,"opts");A(this,"run",null);A(this,"grow",null);A(this,"rec",null);A(this,"whole",!1);A(this,"playsCache",[]);A(this,"clipsCache",[]);A(this,"marksCache",[]);A(this,"mode","full");A(this,"speed",2);A(this,"paused",!1);A(this,"time",0);A(this,"clipIdx",0);A(this,"dipping",!1);A(this,"dipOff");A(this,"buffering",!0);A(this,"settle",Rg);A(this,"settleBy",-1);A(this,"over",!1);A(this,"overAt",-1);A(this,"ended",!1);A(this,"raf",0);A(this,"last",0);A(this,"lastEmit",0);A(this,"onScreen",!0);A(this,"disposed",!1);A(this,"listeners",new Set);A(this,"endListeners",new Set);A(this,"errorListeners",new Set);A(this,"ro");A(this,"io");A(this,"host");A(this,"tl");A(this,"tlTrack");A(this,"tlFill");A(this,"tlHead");A(this,"tlMarks");A(this,"tlTime");A(this,"tlOn",!1);A(this,"tlShown",-1);A(this,"tlSecond",Number.NaN);A(this,"tlMarksKey","");A(this,"dragging",!1);A(this,"rewatching",!1);A(this,"skipReplays",!1);A(this,"cap",new Gc);A(this,"frame",e=>{if(this.disposed||(this.raf=requestAnimationFrame(this.frame),!this.cap.due(e)))return;let t=Math.min(.1,Math.max(0,e-this.last)/1e3);this.last=e,this.renderer.work(this.buffering||!this.onScreen?40:F3),this.advance(t),this.onScreen&&(this.renderer.draw(this.time),this.drawTimeline()),this.emit()});this.opts=t,getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.canvas=document.createElement("canvas"),this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",e.appendChild(this.canvas),this.host=e,$0(t.teams??null),this.skipReplays=t.skipReplays??!1,this.cap.fps=t.maxFps??60,this.renderer=new Vc(this.canvas,{arena:t.arena,board:t.board??!1,pageHud:t.pageHud??!1,fonts:t.fonts,maxDpr:t.maxDpr,quality:t.quality,markers:t.markers});let n=this.canvas.previousElementSibling;if(n&&n.tagName==="CANVAS"&&(n.style.cssText=this.canvas.style.cssText),t.words&&this.renderer.setWords(t.words),this.renderer.setPace(this.speed),t.player!==void 0&&this.renderer.setPlayer(t.player),t.skins&&this.renderer.setSkins(t.skins),this.veil=document.createElement("div"),this.veil.style.cssText="position:absolute;inset:0;background:#070a11;opacity:0;pointer-events:none;transition:opacity .26s ease-out",e.appendChild(this.veil),!document.getElementById(Cg)){let s=document.createElement("style");s.id=Cg,s.textContent=O3,document.head.appendChild(s)}this.tl=document.createElement("div"),this.tl.className="mv-tl",this.tl.hidden=!0,t.fonts?.display&&this.tl.style.setProperty("--mv-display",t.fonts.display),this.tlTrack=document.createElement("div"),this.tlTrack.className="mv-tl-track",this.tlTrack.tabIndex=0,this.tlTrack.setAttribute("role","slider"),this.tlTrack.setAttribute("aria-valuemin","0"),this.tlTrack.setAttribute("aria-label","Game timeline");let i=document.createElement("div");i.className="mv-tl-line",this.tlFill=document.createElement("div"),this.tlFill.className="mv-tl-fill",this.tlMarks=document.createElement("div"),this.tlHead=document.createElement("div"),this.tlHead.className="mv-tl-head",this.tlTrack.append(i,this.tlFill,this.tlMarks,this.tlHead),this.tlTime=document.createElement("span"),this.tlTime.className="mv-tl-time",this.tl.append(this.tlTrack,this.tlTime),e.appendChild(this.tl),this.bindTimeline(),this.ro=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.renderer.resize()):null,this.ro?.observe(e),this.io=typeof IntersectionObserver=="function"?new IntersectionObserver(s=>{for(let o of s)this.onScreen=o.isIntersecting}):null,this.io?.observe(e),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}load(e,t=this.mode,n){this.stopRun(),this.dipping=!1,this.veil.style.opacity="0",this.mode=t,this.rec=null,this.whole=!1,this.playsCache=[],this.clipsCache=[],this.marksCache=[],this.time=0,this.clipIdx=0,this.buffering=!0,this.over=!1,this.overAt=-1,this.ended=!1,this.settle=Rg,this.settleBy=-1,this.renderer.showWinner(!1),this.rewatching=!1,this.dragging=!1,this.setTimeline(!1),n!==void 0&&this.renderer.setArena(n);let i=kg(e),s=L3(i)??new Zc(i,e,this.opts.workerUrl);this.run=s,this.grow=s.grow,s.onPiece=()=>{this.run===s&&!this.disposed&&this.refresh()},s.onError=o=>{if(!(this.run!==s||this.disposed))for(let a of this.errorListeners)a(o)},s.grow.done||(xa.add(s),s.start()),s.grow.frames>0&&this.refresh(),this.emit(!0)}stopRun(){let e=this.run;e&&(e.onPiece=null,e.onError=null,e.stop(),xa.delete(e),this.run=null)}refresh(){let e=this.grow;if(!e)return;let t=e.view(),n=e.done;this.renderer.feed(t,()=>{this.grow!==e||this.disposed||(this.rec=t,this.whole=n,this.playsCache=Na(t),this.marksCache=N3(t,this.playsCache),this.clipsCache=B3(t,n,this.playsCache),this.emit(!0))})}setMode(e){this.mode=e,this.clipIdx=0,this.dipping=!1,this.veil.style.opacity="0",this.emit(!0)}setSpeed(e){this.speed=e,this.renderer.setPace(e)}setPaused(e){this.paused=e,this.last=performance.now(),this.emit(!0)}setView(e,t){let n=e==="player"||e==="director"?e:t==="vertical"?e==="tactical"?"tactical-vertical":"vertical":e==="tactical"?"tactical":"broadcast";this.renderer.setCamera(n)}setBottomTeam(e){this.renderer.setBottomTeam(e)}setArena(e){this.renderer.setArena(e)}setWords(e){this.renderer.setWords(e)}setMarkers(e){this.renderer.setMarkers(e)}rewatch(){this.rec&&(this.mode="full",this.clipIdx=0,this.dipping=!1,this.veil.style.opacity="0",this.rewatching=!0,this.setTimeline(!0),this.seek(0))}seek(e){if(!this.rec)return;let n=this.duration;if(this.time=Math.max(0,Math.min(n,e)),this.mode==="highlights"){let i=this.clipsCache,s=i.findIndex(o=>this.time<o.to);s<0&&(s=Math.max(0,i.length-1)),this.clipIdx=s}this.over&&this.time<n-.001&&(this.over=!1,this.ended=!1,this.overAt=-1,this.renderer.showWinner(!1)),this.last=performance.now(),this.emit(!0)}setTimeline(e){this.tlOn=e,this.tl.hidden=!e,this.host.classList.toggle("mv-tl-on",e),this.tlShown=-1,this.tlSecond=Number.NaN,this.tlMarksKey=""}bindTimeline(){let e=this.tlTrack,t=i=>{let s=e.getBoundingClientRect(),o=s.width>0?Math.max(0,Math.min(1,(i-s.left)/s.width)):0;this.seek(o*this.duration)};e.addEventListener("pointerdown",i=>{this.dragging=!0,e.setPointerCapture(i.pointerId),t(i.clientX)}),e.addEventListener("pointermove",i=>{this.dragging&&t(i.clientX)});let n=()=>{this.dragging=!1,this.last=performance.now()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("keydown",i=>{let s=i.shiftKey?15:5;if(i.key==="ArrowLeft")this.seek(this.time-s);else if(i.key==="ArrowRight")this.seek(this.time+s);else if(i.key==="Home")this.seek(0);else if(i.key==="End")this.seek(this.duration);else return;i.preventDefault()})}drawTimeline(){if(!this.tlOn||!this.rec)return;let e=this.duration||1,t=this.marksCache.length+":"+Math.round(e*10);if(t!==this.tlMarksKey){this.tlMarksKey=t,this.tlMarks.textContent="";for(let c of this.marksCache){if(c.t>e)continue;let h=document.createElement("span");h.className=c.kind==="goal"?"mv-tl-goal":"mv-tl-save",h.style.left=`${c.t/e*100}%`,c.kind==="goal"?h.style.background=Lg[c.team]:h.style.borderColor=Lg[c.team],this.tlMarks.appendChild(h)}this.tlTrack.setAttribute("aria-valuemax",String(Math.round(e)))}let n=Math.max(0,Math.min(1,this.time/e)),i=Math.round(n*2e3);i!==this.tlShown&&(this.tlShown=i,this.tlFill.style.width=`${n*100}%`,this.tlHead.style.left=`${n*100}%`);let s=this.rec,o=Math.max(0,Math.min(s.frames-1,Math.floor(this.time*s.hz))),a=s.clock[o],l=a<0?-1-Math.floor(-a):Math.ceil(a-1e-4);l!==this.tlSecond&&(this.tlSecond=l,this.tlTime.textContent=Uc(a),this.tlTrack.setAttribute("aria-valuenow",String(Math.round(this.time))),this.tlTrack.setAttribute("aria-valuetext",Uc(a)))}setPlayer(e){this.renderer.setPlayer(e)}setSkins(e){this.renderer.setSkins(e)}setQuality(e){this.renderer.setQuality(e)}get quality(){return this.renderer.quality}setMaxFps(e){this.cap.fps=e}setSkipReplays(e){this.skipReplays=e}cars(){let e=this.rec;if(!e||e.frames<1)return[];let t=this.renderer.inReplay?this.renderer.worldTime(this.time):this.time,n=Math.max(0,Math.min(e.frames-1,Math.floor(t*e.hz))),i=[];for(let s=0;s<6;s++){let o=n*51+3+s*8,a=e.data[o+7];i.push({boost:Math.max(0,Math.min(100,e.data[o+6])),boosting:(a&1)!==0,supersonic:(a&2)!==0,demolished:(a&4)!==0,...a&128?{absent:!0}:{}})}return i}box(e=this.time){return Ba(this.playsCache,e)}marks(e=this.time){return this.marksCache.filter(t=>t.t<=e)}plays(){return this.playsCache}get duration(){return this.rec?Ig(this.rec):0}get ready(){return this.whole}get finished(){return this.over}state(){let e=this.rec,t=300,n=0,i=[0,0],s=0;if(e&&e.frames>0){let o=Math.max(0,Math.min(e.frames-1,Math.floor(this.time*e.hz)));t=e.clock[o],n=e.phase[o],i=[e.score[o*2],e.score[o*2+1]];let a=e.clock[e.frames-1];s=this.whole?1:a<0?.97:Math.min(.97,(300-a)/300)}return{time:this.time,clock:t<0?-t:t,overtime:t<0,score:i,phase:n,buffering:this.buffering,ready:this.whole,progress:s,replay:this.renderer.inReplay,clip:this.clipIdx,clips:this.clipsCache.length,over:this.over,started:!!e&&e.frames>0&&this.renderer.ready,rewatching:this.rewatching,duration:this.duration,watching:this.renderer.watching}}onState(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onEnd(e){return this.endListeners.add(e),()=>this.endListeners.delete(e)}onError(e){return this.errorListeners.add(e),()=>this.errorListeners.delete(e)}emit(e=!1){let t=performance.now();if(!e&&t-this.lastEmit<120)return;this.lastEmit=t;let n=this.state();for(let i of this.listeners)i(n)}skipToEnd(){!this.rec||!this.whole||(this.time=this.duration,this.mode==="highlights"&&(this.clipIdx=Math.max(0,this.clipsCache.length-1)))}advance(e){let t=this.rec,n=this.whole;if(!t||t.frames<2||!this.renderer.ready){this.buffering=!0;return}this.settle>0&&(this.settleBy<0&&(this.settleBy=performance.now()+I3),(e*1e3<k3||performance.now()>this.settleBy)&&this.settle--,e=0),t.phase[Math.min(t.frames-1,Math.floor(this.time*t.hz))]===0&&(e=Math.min(e,D3));let i=this.duration,s=n?i:i-P3;if(this.over){let o=(performance.now()-this.overAt)/1e3;if(o>=C0.delay&&this.renderer.showWinner(!0),!this.ended&&this.overAt>=0&&o>(this.speed>2?C0.holdFast:C0.hold)){this.ended=!0;for(let a of this.endListeners)a()}return}if(this.dragging&&(e=0),this.mode==="highlights"){let o=this.clipsCache,a=o[this.clipIdx];if(!a){this.buffering=!n,n&&this.finish();return}if(this.time<a.from&&(this.time=a.from),a.to>s&&this.time>=s){this.buffering=!0;return}if(this.buffering=!1,this.paused||(this.time=Math.min(this.time+e*this.renderer.rateAt(this.time,this.speed),Math.min(a.to,s))),this.skipReplays&&(this.time=Math.min(this.renderer.pastReplay(this.time),a.to,s)),this.dip(o[this.clipIdx+1]?a.to-this.time:1/0),this.time>=a.to-1e-6){let l=o[this.clipIdx+1];l?(this.clipIdx++,this.time=l.from,this.cut()):n?this.finish():this.buffering=!0}return}if(this.time>=s){n?this.finish():this.buffering=!0;return}this.buffering=!1,this.paused||(this.time=Math.min(s,this.time+e*this.renderer.rateAt(this.time,this.speed))),this.skipReplays&&(this.time=Math.min(s,this.renderer.pastReplay(this.time)))}dip(e){if(this.dipOff===void 0&&(this.dipOff=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),this.dipOff)return;let t=e/Math.max(.25,this.speed),n=this.veil;t<Yc.out?(n.style.transition="none",n.style.opacity=String(Math.min(1,1-t/Yc.out)),this.dipping=!0):this.dipping&&(n.style.transition="none",n.style.opacity="0",this.dipping=!1)}cut(){if(this.dipping=!1,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=this.veil;e.style.transition="none",e.style.opacity="1",e.offsetWidth,e.style.transition=`opacity ${Yc.in}s ease-out ${Yc.hold}s`,e.style.opacity="0"}finish(){this.over||(this.over=!0,this.buffering=!1,this.overAt=performance.now(),this.emit(!0))}dispose(){this.disposed||(this.disposed=!0,cancelAnimationFrame(this.raf),this.stopRun(),this.ro?.disconnect(),this.io?.disconnect(),this.renderer.dispose(),this.canvas.remove(),this.veil.remove(),this.tl.remove(),this.host.classList.remove("mv-tl-on"),this.listeners.clear(),this.endListeners.clear(),this.errorListeners.clear())}};function U3(r,e){let t=Math.max(0,Math.min(r.frames-1,Math.round(e*r.hz)));return r.clock[t]}function N3(r,e){let t=[];for(let n of e){if(n.kind!=="goal"&&n.kind!=="save"&&n.kind!=="epicSave")continue;let i=U3(r,n.t);t.push({t:n.t,clock:Math.abs(i),overtime:i<0,kind:n.kind==="goal"?"goal":"save",team:n.team,car:n.car})}return t}function Ig(r){let e=(r.frames-1)/r.hz,t=r.events;for(let n=t.length-1;n>=0;n--)if(t[n].type==="end")return Math.min(e,t[n].t);return e}function B3(r,e,t){let n=Ig(r),i=[],s=r.events.find(h=>h.type==="kickoff");s&&i.push({from:0,to:Math.min(n,s.t+Ur.kickoffAfter),kind:"kickoff"});for(let h of r.events){if(h.type!=="goal")continue;let u=Math.ceil(h.t*r.hz);for(;u<r.frames&&r.phase[u]===2;)u++;let f=n;if(u<r.frames){let d=u;for(;d<r.frames&&r.phase[d]===0;)d++;f=Math.min(n,d/r.hz+Ur.restart)}i.push({from:Math.max(0,h.t-Ur.before),to:f,kind:"goal"})}let o=t.filter(h=>h.kind==="save"||h.kind==="epicSave"),a=h=>{let u=0;for(let f of r.events)f.type==="shot"&&f.t<=h.t&&h.t-f.t<2.5&&(f.team??0)!==h.team&&(u=Math.max(u,f.speed??0));return(h.kind==="epicSave"?1e5:0)+u},l=o.map(h=>({p:h,v:a(h)})).sort((h,u)=>u.v-h.v).slice(0,Ur.saves);for(let{p:h}of l)i.push({from:Math.max(0,h.t-Ur.saveBefore),to:Math.min(n,h.t+Ur.saveAfter),kind:"save"});e&&i.push({from:Math.max(0,n-Ur.end),to:n,kind:"end"}),i.sort((h,u)=>h.from-u.from);let c=[];for(let h of i){let u=c[c.length-1];u&&h.from<=u.to+Ur.merge?(u.to=Math.max(u.to,h.to),h.kind==="goal"&&(u.kind="goal")):c.push({...h})}return c}export{Tm as ARENA_THEMES,Pg as MatchViewer,Hr as RL_POINTS,jA as preloadMatch,A3 as skillFromOverall};
