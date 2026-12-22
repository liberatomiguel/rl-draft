var C0=Object.defineProperty;var L0=(s,e,t)=>e in s?C0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var A=(s,e,t)=>L0(s,typeof e!="symbol"?e+"":e,t);var me={sideX:4096,backY:5120,ceiling:2044,goalHalfW:893,goalH:642.775,goalDepth:880,cornerSum:8064,ballR:92.75},ot=(s,e,t=!1)=>({x:s,y:e,big:t}),zi=[ot(0,-4240),ot(-1792,-4184),ot(1792,-4184),ot(-3072,-4096,!0),ot(3072,-4096,!0),ot(-940,-3308),ot(940,-3308),ot(0,-2816),ot(-3584,-2484),ot(3584,-2484),ot(-1788,-2300),ot(1788,-2300),ot(-2048,-1036),ot(0,-1024),ot(2048,-1036),ot(-3584,0,!0),ot(-1024,0),ot(1024,0),ot(3584,0,!0),ot(-2048,1036),ot(0,1024),ot(2048,1036),ot(-1788,2300),ot(1788,2300),ot(-3584,2484),ot(3584,2484),ot(0,2816),ot(-940,3308),ot(940,3308),ot(-3072,4096,!0),ot(3072,4096,!0),ot(-1792,4184),ot(1792,4184),ot(0,4240)],L2=zi.length,I2=Float64Array.from(zi,s=>s.x),P2=Float64Array.from(zi,s=>s.y),D2=Uint8Array.from(zi,s=>s.big?1:0);var O2=[{x:-2048,y:-2560,yaw:Math.PI*.25},{x:2048,y:-2560,yaw:Math.PI*.75},{x:-256,y:-3840,yaw:Math.PI*.5},{x:256,y:-3840,yaw:Math.PI*.5},{x:0,y:-4608,yaw:Math.PI*.5}];var Ao=class{constructor(){A(this,"px",0);A(this,"py",0);A(this,"pz",0);A(this,"fx",1);A(this,"fy",0);A(this,"fz",0);A(this,"rx",0);A(this,"ry",1);A(this,"rz",0);A(this,"ux",0);A(this,"uy",0);A(this,"uz",1);A(this,"focal",800);A(this,"cx",0);A(this,"cy",0);A(this,"near",50);A(this,"sx",0);A(this,"sy",0);A(this,"depth",0);A(this,"scale",0)}set(e,t,n,i,r,o,a,l,c,h,u,f){this.px=e,this.py=t,this.pz=n;let d=i-e,g=r-t,y=o-n,m=Math.hypot(d,g,y)||1;d/=m,g/=m,y/=m;let p=l*y-c*g,x=c*d-a*y,v=a*g-l*d;m=Math.hypot(p,x,v)||1,p/=m,x/=m,v/=m,this.ux=g*v-y*x,this.uy=y*p-d*v,this.uz=d*x-g*p,this.fx=d,this.fy=g,this.fz=y,this.rx=p,this.ry=x,this.rz=v,this.focal=f/2/Math.tan(h/2),this.cx=u/2,this.cy=f/2}project(e,t,n){let i=e-this.px,r=t-this.py,o=n-this.pz,a=i*this.fx+r*this.fy+o*this.fz;if(this.depth=a,a<this.near)return!1;let l=this.focal/a;return this.scale=l,this.sx=this.cx+(i*this.rx+r*this.ry+o*this.rz)*l,this.sy=this.cy-(i*this.ux+r*this.uy+o*this.uz)*l,!0}depthOf(e,t,n){return(e-this.px)*this.fx+(t-this.py)*this.fy+(n-this.pz)*this.fz}};var Jt={page:"#070a11",raised:"#0a0e17",floor:"#0c1322",floorEdge:"#101a2e",hair:"rgba(141, 154, 179, 0.13)",hairStrong:"rgba(141, 154, 179, 0.26)",marking:"rgba(170, 186, 214, 0.22)",text:"#e9eef8",textDim:"#8d9ab3",textMute:"#7c8aa3",orange:"#ff6a1a",blueUi:"#7aa5ff",blueCar:"#3d7dff",amber:"#f2b544",ball:"#d9e0ec",shadow:"#000000"},sn={rgb:[[61,125,255],[255,106,26]],light:["#8fb4ff","#ffa266"],box:["#3d7dff","#ff6a1a"],ui:[Jt.blueUi,Jt.orange],haze:["#4f7dff","#ff7a2a"],led:["#00b8ff","#ff9568"],mark:[Jt.blueUi,"#ff8a3d"],secondary:["#163172","#7a2c08"]},cf=sn.rgb.map(s=>[...s]),Cr=[...sn.light],Rt=[...sn.box],si=[...sn.ui],Ro=[...sn.haze],Lr=[...sn.led],Co=[...sn.mark],Lo=[...sn.secondary];function hf(s){let e=parseInt(s.replace("#","").slice(0,6),16);return[e>>16&255,e>>8&255,e&255]}function I0(s){return`#${s.map(e=>Math.max(0,Math.min(255,Math.round(e))).toString(16).padStart(2,"0")).join("")}`}function Us(s,e,t=[255,255,255]){let n=hf(s);return I0(n.map((i,r)=>i+(t[r]-i)*e))}function uf(s){let e=s&&s.every(t=>/^#[0-9a-f]{6}$/i.test(t));for(let t=0;t<2;t++){if(!e){cf[t]=[...sn.rgb[t]],Cr[t]=sn.light[t],Rt[t]=sn.box[t],si[t]=sn.ui[t],Ro[t]=sn.haze[t],Lr[t]=sn.led[t],Co[t]=sn.mark[t],Lo[t]=sn.secondary[t];continue}let n=s[t];cf[t]=hf(n),Rt[t]=n.toLowerCase(),Cr[t]=Us(n,.4),si[t]=Us(n,.22),Ro[t]=Us(n,.08),Lr[t]=Us(n,.3),Co[t]=Us(n,.18),Lo[t]=Us(n,.62,[0,0,0])}}var Fs=48,gf=new Float32Array(Fs),yf=new Float32Array(Fs);for(let s=0;s<Fs;s++)gf[s]=Math.cos(s/Fs*Math.PI*2),yf[s]=Math.sin(s/Fs*Math.PI*2);function vf(s,e,t,n,i,r,o=1){for(let a=0;a<Fs;a+=o)e.project(t+gf[a]*r,n+yf[a]*r,i)&&(a===0?s.moveTo(e.sx,e.sy):s.lineTo(e.sx,e.sy));s.closePath()}function Cl(s,e){let t=0,n=s.length;for(;t<n;){let i=t+n>>1;s[i].t<e?t=i+1:n=i}return t}var O0=.7;function bf(s,e,t,n,i,r,o,a){let l=t.events,c=Cl(l,n-O0);for(;c<l.length;c++){let h=l[c];if(h.t>n)break;let u=n-h.t;if(h.type!=="touch"&&h.type!=="shot"&&h.type!=="save"&&h.type!=="demo"||(h.type==="shot"||h.type==="save")&&a&&!a(h))continue;let f=h.x,d=h.y,g=h.z;if(f===void 0||d===void 0){let v=r(h.t);f=v[0],d=v[1],g=v[2]}if(g===void 0&&(g=0),!e.project(f,d,g))continue;let y=e.sx,m=e.sy,p=e.scale*o,x=h.team??(h.car!==void 0?h.car<3?0:1:0);if(h.type==="touch"){if(u>.3)continue;let b=u/.3,T=1-(1-b)*(1-b);s.globalAlpha=.95*(1-b),s.strokeStyle=si[x],s.lineWidth=1.5,s.beginPath(),s.arc(y,m,Math.max(4,p*(me.ballR+20+140*T)),0,Math.PI*2),s.stroke()}else if(h.type==="shot"||h.type==="save"){if(u>.5)continue;let b=u/.5,T=1-(1-b)*(1-b);if(s.globalAlpha=.95*(1-b),s.strokeStyle=si[x],s.lineWidth=2,s.beginPath(),s.arc(y,m,Math.max(6,p*(me.ballR+60+300*T)),0,Math.PI*2),s.stroke(),s.strokeStyle=Jt.text,s.lineWidth=1,s.beginPath(),s.arc(y,m,Math.max(4,p*(me.ballR+30+150*T)),0,Math.PI*2),s.stroke(),h.type==="save"){let _=Math.max(6,p*(me.ballR+120));s.strokeStyle=si[x],s.lineWidth=2,s.beginPath(),s.moveTo(y-_,m),s.lineTo(y+_,m),s.stroke()}}else{if(!i||u>.6)continue;s.strokeStyle=Jt.text,s.lineCap="round",s.globalAlpha=.8,s.lineWidth=1.5;let v=Math.max(4,p*110);s.beginPath(),s.moveTo(y-v,m-v),s.lineTo(y+v,m+v),s.moveTo(y+v,m-v),s.lineTo(y-v,m+v),s.stroke()}}s.globalAlpha=1}var us={resetLife:.42,resetFrom:8,resetTo:85,resetLine:1.3,resetAlpha:.95},xt={life:.55,smoke:4,smokeFrom:20,smokeTo:48,drift:80,rise:38,smokeAlpha:.55,flashLife:.18,flashFrom:24,flashTo:56,flashAlpha:1,sparks:4,sparkLife:.22,sparkReach:100,sparkLen:26,sparkLine:1.5,floorZ:60,floorLift:8,flipDrop:14};function df(s,e,t,n,i){let r=3+t*8+7;for(let o=e;o>0&&o>=e-i;o--){let a=(s[o*51+r]|0)&n,l=(s[(o-1)*51+r]|0)&n;if(a&&!l)return o}return-1}function U0(s,e,t,n){let i=3+t*8;for(let r=e;r>0&&r>=e-n;r--){let o=s[r*51+i+7]|0;if(!((s[(r-1)*51+i+7]|0)&8)||o&12)continue;let l=s[(r-1)*51+i+2];if(!(l>xt.floorZ)&&!(s[r*51+i+2]-l<4))return r}return-1}function Rl(s,e){let t=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),t^=t>>>16,(t>>>0)/4294967296}function pf(s,e,t,n,i,r,o,a,l,c){let h=a/xt.life,u=1-(1-h)*(1-h),f=Math.min(1,a/.05),d=xt.smokeAlpha*f*Math.pow(1-h,1.6);for(let p=0;p<xt.smoke;p++){let x=Rl(c,p*3+1),v=Rl(c,p*3+2),b=(p+x*.8)/xt.smoke*Math.PI*2,T=Math.cos(b)*.75+r*.7,_=Math.sin(b)*.75+o*.7,S=Math.hypot(T,_)||1;T/=S,_/=S;let E=xt.drift*l*u*(.55+.45*v);if(!e.project(t+T*E,n+_*E,i+xt.rise*l*u*(.4+.6*x)))continue;let M=Math.max(1.5,e.scale*l*(xt.smokeFrom+(xt.smokeTo-xt.smokeFrom)*u)*(.8+.4*v)),w=s.createRadialGradient(e.sx,e.sy,0,e.sx,e.sy,M);w.addColorStop(0,`rgba(14,14,16,${d.toFixed(3)})`),w.addColorStop(.6,`rgba(14,14,16,${(d*.75).toFixed(3)})`),w.addColorStop(1,"rgba(14,14,16,0)"),s.fillStyle=w,s.beginPath(),s.arc(e.sx,e.sy,M,0,Math.PI*2),s.fill()}if(!e.project(t,n,i))return;let g=e.sx,y=e.sy,m=e.scale*l;if(a<xt.flashLife){let p=a/xt.flashLife,x=xt.flashAlpha*(1-p)*(1-p),v=Math.max(2,m*(xt.flashFrom+(xt.flashTo-xt.flashFrom)*(1-(1-p)*(1-p)))),b=s.createRadialGradient(g,y,0,g,y,v);b.addColorStop(0,`rgba(255,222,150,${x.toFixed(3)})`),b.addColorStop(.35,`rgba(255,150,40,${(x*.9).toFixed(3)})`),b.addColorStop(1,"rgba(255,100,20,0)"),s.fillStyle=b,s.beginPath(),s.arc(g,y,v,0,Math.PI*2),s.fill()}if(a<xt.sparkLife){let p=a/xt.sparkLife,x=1-(1-p)*(1-p);s.strokeStyle="#ffa23a",s.lineWidth=xt.sparkLine,s.globalAlpha=1-p,s.beginPath();for(let v=0;v<xt.sparks;v++){let b=Rl(c,40+v),T=(v+b)/xt.sparks*Math.PI*2+.4,_=Math.cos(T),S=Math.sin(T)*.6,E=m*xt.sparkReach*x*(.7+.3*b),M=Math.max(0,E-m*xt.sparkLen);s.moveTo(g+_*M,y+S*M),s.lineTo(g+_*E,y+S*E)}s.stroke(),s.globalAlpha=1}}function mf(s,e,t,n,i){let r=3+n*8,o=Math.max(0,t-1)*51+r,a=Math.min(e-1,t+1)*51+r,l=s[a]-s[o],c=s[a+1]-s[o+1],h=Math.hypot(l,c);h<8?(i[0]=0,i[1]=0):(i[0]=-l/h,i[1]=-c/h)}var Ns=new Float32Array(2);function xf(s,e,t,n,i,r,o){let a=t.data,l=t.hz,c=Math.min(t.frames-1,Math.floor(n*l+1e-6));if(c<1)return;let h=Math.ceil(us.resetLife*l),u=Math.ceil(xt.life*l);for(let f=0;f<6;f++){if(!o){let v=U0(a,c,f,u);if(v>0){let T=n-v/l;if(T>=0&&T<xt.life){let _=(v-1)*51+3+f*8;mf(a,t.frames,v,f,Ns),pf(s,e,a[_],a[_+1],xt.floorLift,Ns[0],Ns[1],T,i,v*8+f)}}let b=df(a,c,f,16,u);if(b>0){let T=n-b/l;if(T>=0&&T<xt.life){let _=b*51+3+f*8;mf(a,t.frames,b,f,Ns),pf(s,e,a[_],a[_+1],Math.max(xt.floorLift,a[_+2]-xt.flipDrop),Ns[0],Ns[1],T,i,b*8+f+4096)}}}if((a[c*51+3+f*8+7]|0)&4)continue;let d=df(a,c,f,64,h);if(d<=0)continue;let g=n-d/l;if(g<0||g>=us.resetLife)continue;let y=d*51,m=y+3+f*8;if(!e.project((a[y]+a[m])/2,(a[y+1]+a[m+1])/2,(a[y+2]+a[m+2])/2))continue;let p=g/us.resetLife,x=1-(1-p)*(1-p);s.strokeStyle=Jt.text,s.lineWidth=us.resetLine,s.globalAlpha=us.resetAlpha*(1-p),s.beginPath(),s.arc(e.sx,e.sy,Math.max(3,e.scale*r*(me.ballR*.55+us.resetFrom+us.resetTo*x)),0,Math.PI*2),s.stroke()}s.globalAlpha=1}var Pr={touch:2,center:10,clear:20,shot:10,save:50,epicSave:75,assist:50,goal:100,aerialGoal:20,longGoal:20,overtimeGoal:25,hatTrick:25,playmaker:25,savior:25,extermination:20},N0=.4,F0=1300,k0=1500,B0=900,H0=me.backY-2500,V0=1500,z0=750,G0=300,W0=5600,Io=s=>s<3?0:1,Il=s=>s===0?1:-1,_f={depth:2500,halfW:2200},q0=4;function Ll(s,e,t){return e*t>me.backY-_f.depth&&Math.abs(s)<_f.halfW}function Pl(s){let e=new Set,t=new Set,n=s.events;for(let i=0;i<n.length;i++){let r=n[i];if(r.type!=="shot"&&r.type!=="save")continue;let o=r.team??(r.car!==void 0?Io(r.car):0),a=r.x,l=r.y;if((a===void 0||l===void 0)&&([a,l]=Ir(s,r.t)),r.type==="save"){Ll(a,l,-Il(o))&&t.add(r);continue}let c=Il(o);if(Ll(a,l,c)){e.add(r);continue}let h=r.t+q0;for(let d=i+1;d<n.length;d++){let g=n[d];if(g.t>h)break;if(g.type==="touch"&&g.t>r.t+1e-6||g.type==="goal"||g.type==="kickoff"){h=g.t;break}}let u=Math.max(0,Math.ceil(r.t*s.hz)),f=Math.min(s.frames-1,Math.round(h*s.hz));for(let d=u;d<=f;d++){let g=d*51;if(Ll(s.data[g],s.data[g+1],c)){e.add(r);break}}}return{shots:e,saves:t}}function Ir(s,e){let n=Math.max(0,Math.min(s.frames-1,Math.round(e*s.hz)))*51;return[s.data[n],s.data[n+1]]}function Po(s){let e=[],t=f=>f!==void 0&&f>=0&&f<6,n=new Float64Array(6).fill(-9),i=Array.from({length:6},()=>({t:-9,z:0,x:0,y:0})),r=new Set,o=new Int32Array(6),a=new Int32Array(6),l=new Int32Array(6),c=new Int32Array(6),h=!1,u=Pl(s);for(let f of s.events)f.type==="save"&&t(f.car)&&u.saves.has(f)&&r.add(`${f.car}:${Math.round(f.t*60)}`);for(let f of s.events){if(f.type==="overtime"&&(h=!0),!t(f.car))continue;let d=f.car,g=Io(d),y=Il(g),m=(p,x)=>e.push({t:f.t,car:d,team:g,kind:p,points:p==="demo"?0:Pr[p],...x});if(f.type==="touch"){let p=f.x??Ir(s,f.t)[0],x=f.y??Ir(s,f.t)[1];if(i[d]={t:f.t,z:f.z??0,x:p,y:x},f.t-n[d]>=N0&&(n[d]=f.t,m("touch")),r.has(`${d}:${Math.round(f.t*60)}`))continue;let[v,b]=Ir(s,f.t+.9);x*y>F0&&Math.abs(p)>k0&&Math.abs(v)<Math.abs(p)-B0&&b*y>0?m("center"):x*y<-H0&&b*y>x*y+V0&&m("clear")}else if(f.type==="shot")u.shots.has(f)&&m("shot");else if(f.type==="save"){if(!u.saves.has(f))continue;let p=f.y??Ir(s,f.t)[1],x=me.backY+p*y<z0&&Math.abs(f.x??0)<me.goalHalfW+300;m(x?"epicSave":"save"),l[d]++,l[d]===3&&m("savior")}else if(f.type==="goal"){m("goal",t(f.other)&&f.other!==d?{other:f.other}:void 0),o[d]++;let p=i[d];if(f.t-p.t<4&&(p.z>G0?m("aerialGoal"):Math.hypot(p.x,p.y-y*me.backY)>W0&&m("longGoal")),h&&m("overtimeGoal"),o[d]===3&&m("hatTrick"),t(f.other)&&f.other!==d&&Io(f.other)===g){let x=f.other;e.push({t:f.t,car:x,team:g,kind:"assist",points:Pr.assist}),a[x]++,a[x]===3&&e.push({t:f.t,car:x,team:g,kind:"playmaker",points:Pr.playmaker})}}else f.type==="demo"&&(m("demo",t(f.other)?{other:f.other}:void 0),c[d]++,c[d]===7&&m("extermination"))}return e}function Mf(s,e=1/0){let t=[];for(let a=0;a<6;a++)t.push({car:a,team:Io(a),roster:a%3,score:0,goals:0,assists:0,saves:0,shots:0,demos:0,touches:0,clears:0,centers:0,epicSaves:0});for(let a of s){if(a.t>e)break;let l=t[a.car];switch(l.score+=a.points,a.kind){case"touch":l.touches++;break;case"center":l.centers++;break;case"clear":l.clears++;break;case"shot":l.shots++;break;case"save":l.saves++;break;case"epicSave":l.saves++,l.epicSaves++;break;case"goal":l.goals++;break;case"assist":l.assists++;break;case"demo":l.demos++;break;default:break}}let n=()=>({score:0,goals:0,assists:0,saves:0,shots:0,demos:0,touches:0,possession:.5}),i=[n(),n()];for(let a of t){a.shots<a.goals&&(a.score+=(a.goals-a.shots)*Pr.shot,a.shots=a.goals);let l=i[a.team];l.score+=a.score,l.goals+=a.goals,l.assists+=a.assists,l.saves+=a.saves,l.shots+=a.shots,l.demos+=a.demos,l.touches+=a.touches}let r=i[0].touches+i[1].touches;r&&(i[0].possession=i[0].touches/r,i[1].possession=i[1].touches/r);let o=-1;if(i[0].goals!==i[1].goals){let a=i[0].goals>i[1].goals?0:1;for(let l of t){if(l.team!==a)continue;let c=o<0?null:t[o];(!c||l.score>c.score||l.score===c.score&&l.goals>c.goals)&&(o=l.car)}}return{players:t,teams:i,mvp:o}}function wf(s){let e=[];for(let t of s)t.kind!=="goal"&&t.kind!=="shot"&&t.kind!=="save"&&t.kind!=="epicSave"&&t.kind!=="demo"||t.kind==="shot"&&s.some(n=>n.kind==="goal"&&n.car===t.car&&n.t>=t.t&&n.t-t.t<2.5)||e.push({t:t.t,kind:t.kind,team:t.team,car:t.car,...t.other!==void 0?{other:t.other}:{}});return e}var X0=0,Tf=1,$0=2;var Gd=1,Y0=2,Ti=3,Fn=0,ln=1,Ft=2,ai=0,tr=1,jt=2,Sf=3,Ef=4,Z0=5,bs=100,Q0=101,J0=102,K0=103,j0=104,em=200,tm=201,nm=202,im=203,pc=204,mc=205,sm=206,rm=207,om=208,am=209,lm=210,cm=211,hm=212,um=213,fm=214,gc=0,yc=1,vc=2,rr=3,bc=4,xc=5,_c=6,Mc=7,Wd=0,dm=1,pm=2,li=0,mm=1,gm=2,ym=3,vm=4,bm=5,xm=6,_m=7,Af="attached",Mm="detached",qd=300,or=301,ar=302,wc=303,Tc=304,Ba=306,Ms=1e3,Ei=1001,Zr=1002,cn=1003,Uh=1004;var js=1005;var Kt=1006,Gr=1007;var oi=1008;var jn=1009,Xd=1010,$d=1011,Qr=1012,Nh=1013,ws=1014,Jn=1015,oo=1016,Fh=1017,kh=1018,lr=1020,Yd=35902,Zd=1021,Qd=1022,Nn=1023,Jd=1024,Kd=1025,nr=1026,cr=1027,Bh=1028,Hh=1029,jd=1030,Vh=1031;var zh=1033,aa=33776,la=33777,ca=33778,ha=33779,Sc=35840,Ec=35841,Ac=35842,Rc=35843,Cc=36196,Lc=37492,Ic=37496,Pc=37808,Dc=37809,Oc=37810,Uc=37811,Nc=37812,Fc=37813,kc=37814,Bc=37815,Hc=37816,Vc=37817,zc=37818,Gc=37819,Wc=37820,qc=37821,ua=36492,Xc=36494,$c=36495,ep=36283,Yc=36284,Zc=36285,Qc=36286;var hr=2300,ur=2301,Dl=2302,Rf=2400,Cf=2401,Lf=2402,wm=2500;var tp=0,Ha=1,ao=2,Tm=3200,Sm=3201;var np=0,Em=1,Zi="",Lt="srgb",hn="srgb-linear",Va="linear",Tt="srgb";var ks=7680;var If=519,Am=512,Rm=513,Cm=514,ip=515,Lm=516,Im=517,Pm=518,Dm=519,Jc=35044,at=35048;var Pf="300 es",Ai=2e3,fa=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Wr=Math.PI/180,fr=180/Math.PI;function Kn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Zt(s,e,t){return Math.max(e,Math.min(t,s))}function Gh(s,e){return(s%e+e)%e}function Om(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Um(s,e,t){return s!==e?(t-s)/(e-s):0}function qr(s,e,t){return(1-t)*s+t*e}function Nm(s,e,t,n){return qr(s,e,1-Math.exp(-t*n))}function Fm(s,e=1){return e-Math.abs(Gh(s,e*2)-e)}function km(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Bm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vm(s,e){return s+Math.random()*(e-s)}function zm(s){return s*(.5-Math.random())}function Gm(s){s!==void 0&&(Df=s);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wm(s){return s*Wr}function qm(s){return s*fr}function Xm(s){return(s&s-1)===0&&s!==0}function $m(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ym(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Zm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var sp={DEG2RAD:Wr,RAD2DEG:fr,generateUUID:Kn,clamp:Zt,euclideanModulo:Gh,mapLinear:Om,inverseLerp:Um,lerp:qr,damp:Nm,pingpong:Fm,smoothstep:km,smootherstep:Bm,randInt:Hm,randFloat:Vm,randFloatSpread:zm,seededRandom:Gm,degToRad:Wm,radToDeg:qm,isPowerOfTwo:Xm,ceilPowerOfTwo:$m,floorPowerOfTwo:Ym,setQuaternionFromProperEuler:Zm,normalize:Mt,denormalize:Qn},_e=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=i[0],m=i[3],p=i[6],x=i[1],v=i[4],b=i[7],T=i[2],_=i[5],S=i[8];return r[0]=o*y+a*x+l*T,r[3]=o*m+a*v+l*_,r[6]=o*p+a*b+l*S,r[1]=c*y+h*x+u*T,r[4]=c*m+h*v+u*_,r[7]=c*p+h*b+u*S,r[2]=f*y+d*x+g*T,r[5]=f*m+d*v+g*_,r[8]=f*p+d*b+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Xe;function rp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qm(){let s=Jr("canvas");return s.style.display="block",s}var Of={};function Vr(s){s in Of||(Of[s]=!0,console.warn(s))}function Jm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Km(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jm(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Tt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Tt&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Uf=[.64,.33,.3,.6,.15,.06],Nf=[.2126,.7152,.0722],Ff=[.3127,.329],kf=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[hn]:{primaries:Uf,whitePoint:Ff,transfer:Va,toXYZ:kf,fromXYZ:Bf,luminanceCoefficients:Nf,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:Uf,whitePoint:Ff,transfer:Tt,toXYZ:kf,fromXYZ:Bf,luminanceCoefficients:Nf,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});var Bs,Kc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bs===void 0&&(Bs=Jr("canvas")),Bs.width=e.width,Bs.height=e.height;let n=Bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eg=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ul(i[o].image)):r.push(Ul(i[o]))}else r=Ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tg=0,Qt=class s extends Ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ei,i=Ei,r=Kt,o=oi,a=Nn,l=jn,c=s.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Kn(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=qd;Qt.DEFAULT_ANISOTROPY=1;var mt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,T=(p+1)/2,_=(h+f)/4,S=(u+y)/4,E=(g+m)/4;return v>b&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=_/n,r=S/n):b>T?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=_/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=S/r,i=E/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends Ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*y,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),_=Math.atan2(T,p*x);m=Math.sin(m*_)/T,a=Math.sin(a*_)/T}let b=a*x;if(l=l*m+f*b,c=c*m+d*b,h=h*m+g*b,u=u*m+y*b,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new I,Hf=new zt,pn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Oo.subVectors(this.max,Dr),Hs.subVectors(e.a,Dr),Vs.subVectors(e.b,Dr),zs.subVectors(e.c,Dr),Gi.subVectors(Vs,Hs),Wi.subVectors(zs,Vs),fs.subVectors(Hs,zs);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-fs.z,fs.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,fs.z,0,-fs.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-fs.y,fs.x,0];return!Fl(t,Hs,Vs,zs,Oo)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Hs,Vs,zs,Oo))?!1:(Uo.crossVectors(Gi,Wi),t=[Uo.x,Uo.y,Uo.z],Fl(t,Hs,Vs,zs,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new I,new I,new I,new I,new I,new I,new I,new I],$n=new I,Do=new pn,Hs=new I,Vs=new I,zs=new I,Gi=new I,Wi=new I,fs=new I,Dr=new I,Oo=new I,Uo=new I,ds=new I;function Fl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ds.fromArray(s,r);let a=i.x*Math.abs(ds.x)+i.y*Math.abs(ds.y)+i.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ng=new pn,Or=new I,kl=new I,An=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ng.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Or,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(kl)),this.expandByPoint(Or.copy(e.center).sub(kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new I,Bl=new I,No=new I,qi=new I,Hl=new I,Fo=new I,Vl=new I,dr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Bl.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(No),a=qi.dot(this.direction),l=-qi.dot(No),c=qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bl).addScaledVector(No,f),d}intersectSphere(e,t){bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,r){Hl.subVectors(t,e),Fo.subVectors(n,e),Vl.crossVectors(Hl,Fo);let o=this.direction.dot(Vl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qi.subVectors(this.origin,e);let l=a*this.direction.dot(Fo.crossVectors(qi,Fo));if(l<0)return null;let c=a*this.direction.dot(Hl.cross(qi));if(c<0||l+c>o)return null;let h=-a*qi.dot(Vl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,y,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,n){let i=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Xi.crossVectors(n,Sn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Xi.crossVectors(n,Sn)),Xi.normalize(),ko.crossVectors(Sn,Xi),i[0]=Xi.x,i[4]=ko.x,i[8]=Sn.x,i[1]=Xi.y,i[5]=ko.y,i[9]=Sn.y,i[2]=Xi.z,i[6]=ko.z,i[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],x=n[3],v=n[7],b=n[11],T=n[15],_=i[0],S=i[4],E=i[8],M=i[12],w=i[1],L=i[5],D=i[9],O=i[13],k=i[2],X=i[6],q=i[10],j=i[14],V=i[3],ne=i[7],oe=i[11],Me=i[15];return r[0]=o*_+a*w+l*k+c*V,r[4]=o*S+a*L+l*X+c*ne,r[8]=o*E+a*D+l*q+c*oe,r[12]=o*M+a*O+l*j+c*Me,r[1]=h*_+u*w+f*k+d*V,r[5]=h*S+u*L+f*X+d*ne,r[9]=h*E+u*D+f*q+d*oe,r[13]=h*M+u*O+f*j+d*Me,r[2]=g*_+y*w+m*k+p*V,r[6]=g*S+y*L+m*X+p*ne,r[10]=g*E+y*D+m*q+p*oe,r[14]=g*M+y*O+m*j+p*Me,r[3]=x*_+v*w+b*k+T*V,r[7]=x*S+v*L+b*X+T*ne,r[11]=x*E+v*D+b*q+T*oe,r[15]=x*M+v*O+b*j+T*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+y*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],x=u*m*c-y*f*c+y*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,b=h*y*c-g*u*c+g*a*d-o*y*d-h*a*p+o*u*p,T=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,_=t*x+n*v+i*b+r*T;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=x*S,e[1]=(y*f*r-u*m*r-y*i*d+n*m*d+u*i*p-n*f*p)*S,e[2]=(a*m*r-y*l*r+y*i*c-n*m*c-a*i*p+n*l*p)*S,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*S,e[4]=v*S,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*S,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*S,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*S,e[8]=b*S,e[9]=(g*u*r-h*y*r-g*n*d+t*y*d+h*n*p-t*u*p)*S,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*S,e[12]=T*S,e[13]=(h*y*i-g*u*i+g*n*f-t*y*f-h*n*m+t*u*m)*S,e[14]=(g*a*i-o*y*i-g*n*l+t*y*l+o*n*m-t*a*m)*S,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,x=l*c,v=l*h,b=l*u,T=n.x,_=n.y,S=n.z;return i[0]=(1-(y+p))*T,i[1]=(d+b)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(d-b)*_,i[5]=(1-(f+p))*_,i[6]=(m+x)*_,i[7]=0,i[8]=(g+v)*S,i[9]=(m-x)*S,i[10]=(1-(f+y))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Gs.set(i[0],i[1],i[2]).length(),o=Gs.set(i[4],i[5],i[6]).length(),a=Gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Yn.copy(this);let c=1/r,h=1/o,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ai){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===Ai)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ai){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,g,y;if(a===Ai)g=(o+r)*u,y=-2*u;else if(a===fa)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new I,Yn=new ve,ig=new I(0,0,0),sg=new I(1,1,1),Xi=new I,ko=new I,Sn=new I,Vf=new ve,zf=new zt,ci=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,Gf=new I,Ws=new zt,xi=new ve,Bo=new I,Ur=new I,og=new I,ag=new zt,Wf=new I(1,0,0),qf=new I(0,1,0),Xf=new I(0,0,1),$f={type:"added"},lg={type:"removed"},qs={type:"childadded",child:null},zl={type:"childremoved",child:null},Bt=class s extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new ci,n=new zt,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new Xe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ur,Bo,this.up):xi.lookAt(Bo,Ur,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),Ws.setFromRotationMatrix(xi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Bt.DEFAULT_UP=new I(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new I,_i=new I,Gl=new I,Mi=new I,Xs=new I,$s=new I,Yf=new I,Wl=new I,ql=new I,Xl=new I,$l=new mt,Yl=new mt,Zl=new mt,xs=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Zn.subVectors(e,t),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Zn.subVectors(i,t),_i.subVectors(n,t),Gl.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(_i),l=Zn.dot(Gl),c=_i.dot(_i),h=_i.dot(Gl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return $l.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),$l.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector($l,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(e,t,n,i){return Zn.subVectors(n,t),_i.subVectors(e,t),Zn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Zn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Xs.subVectors(i,n),$s.subVectors(r,n),Wl.subVectors(e,n);let l=Xs.dot(Wl),c=$s.dot(Wl);if(l<=0&&c<=0)return t.copy(n);ql.subVectors(e,i);let h=Xs.dot(ql),u=$s.dot(ql);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Xs,o);Xl.subVectors(e,r);let d=Xs.dot(Xl),g=$s.dot(Xl);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($s,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Yf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Yf,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Xs,o).addScaledVector($s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Ql(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Gh(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ql(o,r,e+1/3),this.g=Ql(o,r,e),this.b=Ql(o,r,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=op[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return tt.fromWorkingColorSpace(an.copy(this),e),Math.round(Zt(an.r*255,0,255))*65536+Math.round(Zt(an.g*255,0,255))*256+Math.round(Zt(an.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,i=an.g,r=an.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Lt){tt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,i=an.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ho);let n=qr($i.h,Ho.h,t),i=qr($i.s,Ho.s,t),r=qr($i.l,Ho.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new re;re.NAMES=op;var cg=0,Rn=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Kn(),this.name="",this.blending=tr,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},St=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new I,Vo=new _e,De=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jc&&(e.usage=this.usage),e}};var ga=class extends De{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends De{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends De{constructor(e,t,n){super(new Float32Array(e),t,n)}},hg=0,Un=new ve,Jl=new Bt,Ys=new I,En=new pn,Nr=new pn,Yt=new I,ut=class s extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?ya:ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(En.min,Nr.min),En.expandByPoint(Yt),Yt.addVectors(En.max,Nr.max),En.expandByPoint(Yt)):(En.expandByPoint(Nr.min),En.expandByPoint(Nr.max))}En.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Yt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),Yt.add(Ys)),i=Math.max(i,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new I,l[E]=new I;let c=new I,h=new I,u=new I,f=new _e,d=new _e,g=new _e,y=new I,m=new I;function p(E,M,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[E].add(y),a[M].add(y),a[w].add(y),l[E].add(m),l[M].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,M=x.length;E<M;++E){let w=x[E],L=w.start,D=w.count;for(let O=L,k=L+D;O<k;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new I,b=new I,T=new I,_=new I;function S(E){T.fromBufferAttribute(i,E),_.copy(T);let M=a[E];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),b.crossVectors(_,M);let L=b.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,L)}for(let E=0,M=x.length;E<M;++E){let w=x[E],L=w.start,D=w.count;for(let O=L,k=L+D;O<k;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zf=new ve,ps=new dr,zo=new An,Qf=new I,Go=new I,Wo=new I,qo=new I,Kl=new I,Xo=new I,Jf=new I,$o=new I,nt=class extends Bt{constructor(e=new ut,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Kl.fromBufferAttribute(u,e),o?Xo.addScaledVector(Kl,h):Xo.addScaledVector(Kl.sub(t),h))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(zo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(zo,Qf)===null||ps.origin.distanceToSquared(Qf)>(e.far-e.near)**2))&&(Zf.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,T=v;b<T;b+=3){let _=a.getX(b),S=a.getX(b+1),E=a.getX(b+2);i=Yo(this,p,e,n,c,h,u,_,S,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let x=a.getX(m),v=a.getX(m+1),b=a.getX(m+2);i=Yo(this,o,e,n,c,h,u,x,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,T=v;b<T;b+=3){let _=b,S=b+1,E=b+2;i=Yo(this,p,e,n,c,h,u,_,S,E),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let x=m,v=m+1,b=m+2;i=Yo(this,o,e,n,c,h,u,x,v,b),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function ug(s,e,t,n,i,r,o,a){let l;if(e.side===ln?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Fn,a),l===null)return null;$o.copy(a),$o.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:s}}function Yo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Go),s.getVertexPosition(l,Wo),s.getVertexPosition(c,qo);let h=ug(s,e,t,n,Go,Wo,qo,Jf);if(h){let u=new I;xs.getBarycoord(Jf,Go,Wo,qo,u),i&&(h.uv=xs.getInterpolatedAttribute(i,a,l,c,u,new _e)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,u,new _e)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};xs.getNormal(Go,Wo,qo,f.normal),h.face=f,h.barycoord=u}return h}var yn=class s extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function g(y,m,p,x,v,b,T,_,S,E,M){let w=b/S,L=T/E,D=b/2,O=T/2,k=_/2,X=S+1,q=E+1,j=0,V=0,ne=new I;for(let oe=0;oe<q;oe++){let Me=oe*L-O;for(let Ue=0;Ue<X;Ue++){let $e=Ue*w-D;ne[y]=$e*x,ne[m]=Me*v,ne[p]=k,c.push(ne.x,ne.y,ne.z),ne[y]=0,ne[m]=0,ne[p]=_>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Ue/S),u.push(1-oe/E),j+=1}}for(let oe=0;oe<E;oe++)for(let Me=0;Me<S;Me++){let Ue=f+Me+X*oe,$e=f+Me+X*(oe+1),Z=f+(Me+1)+X*(oe+1),te=f+(Me+1)+X*oe;l.push(Ue,$e,te),l.push($e,Z,te),V+=6}a.addGroup(d,V,M),d+=V,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function dn(s){let e={};for(let t=0;t<s.length;t++){let n=pr(s[t]);for(let i in n)e[i]=n[i]}return e}function fg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ap(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var dg={clone:pr,merge:dn},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Rn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},va=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new I,Kf=new _e,jf=new _e,qt=class extends va{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,jf),t.subVectors(jf,Kf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zs=-90,Qs=1,th=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(Zs,Qs,e,t);i.layers=this.layers,this.add(i);let r=new qt(Zs,Qs,e,t);r.layers=this.layers,this.add(r);let o=new qt(Zs,Qs,e,t);o.layers=this.layers,this.add(o);let a=new qt(Zs,Qs,e,t);a.layers=this.layers,this.add(a);let l=new qt(Zs,Qs,e,t);l.layers=this.layers,this.add(l);let c=new qt(Zs,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends Qt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nh=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ba(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yn(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ai});r.uniforms.tEquirect.value=t;let o=new nt(i,r),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=Kt),new th(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},jl=new I,gg=new I,yg=new Xe,Si=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=jl.subVectors(n,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yg.getNormalMatrix(e),i=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new An,Zo=new I,Kr=class{constructor(e=new Si,t=new Si,n=new Si,i=new Si,r=new Si,o=new Si){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],y=i[10],m=i[11],p=i[12],x=i[13],v=i[14],b=i[15];if(n[0].setComponents(l-r,f-c,m-d,b-p).normalize(),n[1].setComponents(l+r,f+c,m+d,b+p).normalize(),n[2].setComponents(l+o,f+h,m+g,b+x).normalize(),n[3].setComponents(l-o,f-h,m-g,b-x).normalize(),n[4].setComponents(l-a,f-u,m-y,b-v).normalize(),t===Ai)n[5].setComponents(l+a,f+u,m+y,b+v).normalize();else if(t===fa)n[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zo.x=i.normal.x>0?e.max.x:e.min.x,Zo.y=i.normal.y>0?e.max.y:e.min.y,Zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function vg(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var en=class s extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let x=p*f-o;for(let v=0;v<c;v++){let b=v*u-r;g.push(b,-x,0),y.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=x+c*p,b=x+c*(p+1),T=x+1+c*(p+1),_=x+1+c*p;d.push(v,b,_),d.push(b,T,_)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sg=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zg=`#define PI 3.141592653589793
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
} // validated`,Gg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ry=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oy=`#ifdef USE_GRADIENTMAP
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
}`,ay=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gy=`PhysicalMaterial material;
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
#endif`,yy=`struct PhysicalMaterial {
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
}`,vy=`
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ry=`#if defined( USE_POINTS_UV )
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
#endif`,Cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`#ifdef USE_MORPHTARGETS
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
#endif`,Uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$y=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,O1=`#define LAMBERT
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define MATCAP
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
}`,F1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,z1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,q1=`#define TOON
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
}`,X1=`uniform float size;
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
}`,$1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 color;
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
}`,Q1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:bg,alphahash_pars_fragment:xg,alphamap_fragment:_g,alphamap_pars_fragment:Mg,alphatest_fragment:wg,alphatest_pars_fragment:Tg,aomap_fragment:Sg,aomap_pars_fragment:Eg,batching_pars_vertex:Ag,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Lg,bsdfs:Ig,iridescence_fragment:Pg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Fg,color_fragment:kg,color_pars_fragment:Bg,color_pars_vertex:Hg,color_vertex:Vg,common:zg,cube_uv_reflection_fragment:Gg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:qg,displacementmap_vertex:Xg,emissivemap_fragment:$g,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Qg,envmap_fragment:Jg,envmap_common_pars_fragment:Kg,envmap_pars_fragment:jg,envmap_pars_vertex:ey,envmap_physical_pars_fragment:uy,envmap_vertex:ty,fog_vertex:ny,fog_pars_vertex:iy,fog_fragment:sy,fog_pars_fragment:ry,gradientmap_pars_fragment:oy,lightmap_pars_fragment:ay,lights_lambert_fragment:ly,lights_lambert_pars_fragment:cy,lights_pars_begin:hy,lights_toon_fragment:fy,lights_toon_pars_fragment:dy,lights_phong_fragment:py,lights_phong_pars_fragment:my,lights_physical_fragment:gy,lights_physical_pars_fragment:yy,lights_fragment_begin:vy,lights_fragment_maps:by,lights_fragment_end:xy,logdepthbuf_fragment:_y,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:wy,logdepthbuf_vertex:Ty,map_fragment:Sy,map_pars_fragment:Ey,map_particle_fragment:Ay,map_particle_pars_fragment:Ry,metalnessmap_fragment:Cy,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Iy,morphcolor_vertex:Py,morphnormal_vertex:Dy,morphtarget_pars_vertex:Oy,morphtarget_vertex:Uy,normal_fragment_begin:Ny,normal_fragment_maps:Fy,normal_pars_fragment:ky,normal_pars_vertex:By,normal_vertex:Hy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:zy,clearcoat_normal_fragment_maps:Gy,clearcoat_pars_fragment:Wy,iridescence_pars_fragment:qy,opaque_fragment:Xy,packing:$y,premultiplied_alpha_fragment:Yy,project_vertex:Zy,dithering_fragment:Qy,dithering_pars_fragment:Jy,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:t1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:o1,skinnormal_vertex:a1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:f1,transmission_pars_fragment:d1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:y1,background_vert:v1,background_frag:b1,backgroundCube_vert:x1,backgroundCube_frag:_1,cube_vert:M1,cube_frag:w1,depth_vert:T1,depth_frag:S1,distanceRGBA_vert:E1,distanceRGBA_frag:A1,equirect_vert:R1,equirect_frag:C1,linedashed_vert:L1,linedashed_frag:I1,meshbasic_vert:P1,meshbasic_frag:D1,meshlambert_vert:O1,meshlambert_frag:U1,meshmatcap_vert:N1,meshmatcap_frag:F1,meshnormal_vert:k1,meshnormal_frag:B1,meshphong_vert:H1,meshphong_frag:V1,meshphysical_vert:z1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:q1,points_vert:X1,points_frag:$1,shadow_vert:Y1,shadow_frag:Z1,sprite_vert:Q1,sprite_frag:J1},ae={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},ri={basic:{uniforms:dn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:dn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new re(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:dn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:dn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:dn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new re(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:dn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:dn([ae.points,ae.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:dn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:dn([ae.common,ae.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:dn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:dn([ae.sprite,ae.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:dn([ae.common,ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:dn([ae.lights,ae.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Qo={r:0,b:0,g:0},gs=new ci,K1=new ve;function j1(s,e,t,n,i,r,o){let a=new re(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,b=g(x);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Ba)?(h===void 0&&(h=new nt(new yn(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:pr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),gs.copy(v.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K1.makeRotationFromEuler(gs)),h.material.toneMapped=tt.getTransfer(b.colorSpace)!==Tt,(u!==b||f!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new nt(new en(2,2),new dt({name:"BackgroundMaterial",uniforms:pr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(b.colorSpace)!==Tt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Qo,ap(s)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:m}}function ev(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,L,D,O,k){let X=!1,q=u(O,D,L);r!==q&&(r=q,c(r.object)),X=d(w,O,D,k),X&&g(w,O,D,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(w,L,D,O),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,D){let O=D.wireframe===!0,k=n[w.id];k===void 0&&(k={},n[w.id]=k);let X=k[L.id];X===void 0&&(X={},k[L.id]=X);let q=X[O];return q===void 0&&(q=f(l()),X[O]=q),q}function f(w){let L=[],D=[],O=[];for(let k=0;k<t;k++)L[k]=0,D[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:w,attributes:{},index:null}}function d(w,L,D,O){let k=r.attributes,X=L.attributes,q=0,j=D.getAttributes();for(let V in j)if(j[V].location>=0){let oe=k[V],Me=X[V];if(Me===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor)),oe===void 0||oe.attribute!==Me||Me&&oe.data!==Me.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(w,L,D,O){let k={},X=L.attributes,q=0,j=D.getAttributes();for(let V in j)if(j[V].location>=0){let oe=X[V];oe===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor));let Me={};Me.attribute=oe,oe&&oe.data&&(Me.data=oe.data),k[V]=Me,q++}r.attributes=k,r.attributesNum=q,r.index=O}function y(){let w=r.newAttributes;for(let L=0,D=w.length;L<D;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){let D=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;D[w]=1,O[w]===0&&(s.enableVertexAttribArray(w),O[w]=1),k[w]!==L&&(s.vertexAttribDivisor(w,L),k[w]=L)}function x(){let w=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==w[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function v(w,L,D,O,k,X,q){q===!0?s.vertexAttribIPointer(w,L,D,k,X):s.vertexAttribPointer(w,L,D,O,k,X)}function b(w,L,D,O){y();let k=O.attributes,X=D.getAttributes(),q=L.defaultAttributeValues;for(let j in X){let V=X[j];if(V.location>=0){let ne=k[j];if(ne===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor)),ne!==void 0){let oe=ne.normalized,Me=ne.itemSize,Ue=e.get(ne);if(Ue===void 0)continue;let $e=Ue.buffer,Z=Ue.type,te=Ue.bytesPerElement,ge=Z===s.INT||Z===s.UNSIGNED_INT||ne.gpuType===Nh;if(ne.isInterleavedBufferAttribute){let le=ne.data,Le=le.stride,Fe=ne.offset;if(le.isInstancedInterleavedBuffer){for(let Ye=0;Ye<V.locationSize;Ye++)p(V.location+Ye,le.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ye=0;Ye<V.locationSize;Ye++)m(V.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Ye=0;Ye<V.locationSize;Ye++)v(V.location+Ye,Me/V.locationSize,Z,oe,Le*te,(Fe+Me/V.locationSize*Ye)*te,ge)}else{if(ne.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)p(V.location+le,ne.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let le=0;le<V.locationSize;le++)v(V.location+le,Me/V.locationSize,Z,oe,Me*te,Me/V.locationSize*le*te,ge)}}else if(q!==void 0){let oe=q[j];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(V.location,oe);break;case 3:s.vertexAttrib3fv(V.location,oe);break;case 4:s.vertexAttrib4fv(V.location,oe);break;default:s.vertexAttrib1fv(V.location,oe)}}}}x()}function T(){E();for(let w in n){let L=n[w];for(let D in L){let O=L[D];for(let k in O)h(O[k].object),delete O[k];delete L[D]}delete n[w]}}function _(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let D in L){let O=L[D];for(let k in O)h(O[k].object),delete O[k];delete L[D]}delete n[w.id]}function S(w){for(let L in n){let D=n[L];if(D[w.id]===void 0)continue;let O=D[w.id];for(let k in O)h(O[k].object),delete O[k];delete D[w.id]}}function E(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function tv(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Nn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let E=S===oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==jn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Jn&&!E)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:T,maxSamples:_}}function iv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Si,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,v=x*4,b=p.clippingState||null;l.value=b,b=h(g,f,v,d);for(let T=0;T!==v;++T)b[T]=t[T];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=d;v!==y;++v,b+=4)o.copy(u[v]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function sv(s){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=or:a===Tc&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nh(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ki=class extends va{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,ed=[.125,.215,.35,.446,.526,.582],_s=20,ec=new Ki,td=new re,tc=null,nc=0,ic=0,sc=!1,vs=(1+Math.sqrt(5))/2,Js=1/vs,nd=[new I(-vs,Js,0),new I(vs,Js,0),new I(-Js,0,vs),new I(Js,0,vs),new I(0,vs,-Js),new I(0,vs,Js),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tc,nc,ic),this._renderer.xr.enabled=sc,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tc=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:oo,format:Nn,colorSpace:hn,depthBuffer:!1},i=id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rv(r)),this._blurMaterial=ov(r,e,t)}return i}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,i){let a=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(td),h.toneMapping=li,h.autoClear=!1;let d=new St({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new nt(new yn,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(td),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Jo(i,x*v,p>2?v:0,v,v),h.setRenderTarget(i),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===or||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Jo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nd[(i-r-1)%nd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],x=0;for(let S=0;S<_s;++S){let E=S/y,M=Math.exp(-E*E/2);p.push(M),S===0?x+=M:S<m&&(x+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let b=this._sizeLods[i],T=3*b*(i>v-er?i-v+er:0),_=4*(this._cubeSize-b);Jo(t,T,_,3*b,2*b),l.setRenderTarget(t),l.render(u,ec)}};function rv(s){let e=[],t=[],n=[],i=s,r=s-er+1+ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-er?l=ed[o-s+er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*d),v=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let _=0;_<d;_++){let S=_%3*2/3-1,E=_>2?0:-1,M=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];x.set(M,y*g*_),v.set(f,m*g*_);let w=[_,_,_,_,_,_];b.set(w,p*g*_)}let T=new ut;T.setAttribute("position",new De(x,y)),T.setAttribute("uv",new De(v,m)),T.setAttribute("faceIndex",new De(b,p)),e.push(T),i>er&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function id(s,e,t){let n=new kn(s,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ov(s,e,t){let n=new Float32Array(_s),i=new I(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function sd(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function rd(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function av(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Tc,h=l===or||l===ar;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new mr(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new mr(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function lv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cv(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let x=d.array;y=d.version;for(let v=0,b=x.length;v<b;v+=3){let T=x[v+0],_=x[v+1],S=x[v+2];f.push(T,_,_,S,S,T)}}else if(g!==void 0){let x=g.array;y=g.version;for(let v=0,b=x.length/3-1;v<b;v+=3){let T=v+0,_=v+1,S=v+2;f.push(T,_,_,S,S,T)}}else return;let m=new(rp(f)?ya:ga)(f,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hv(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*y[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function fv(s,e,t){let n=new WeakMap,i=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let b=a.attributes.position.count*v,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*T*4*u),S=new pa(_,b,T,u);S.type=Jn,S.needsUpdate=!0;let E=v*4;for(let w=0;w<u;w++){let L=m[w],D=p[w],O=x[w],k=b*T*4*w;for(let X=0;X<L.count;X++){let q=X*E;d===!0&&(i.fromBufferAttribute(L,X),_[k+q+0]=i.x,_[k+q+1]=i.y,_[k+q+2]=i.z,_[k+q+3]=0),g===!0&&(i.fromBufferAttribute(D,X),_[k+q+4]=i.x,_[k+q+5]=i.y,_[k+q+6]=i.z,_[k+q+7]=0),y===!0&&(i.fromBufferAttribute(O,X),_[k+q+8]=i.x,_[k+q+9]=i.y,_[k+q+10]=i.z,_[k+q+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:S,size:new _e(b,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function dv(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xa=class extends Qt{constructor(e,t,n,i,r,o,a,l,c,h=nr){if(h!==nr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===nr&&(n=ws),n===void 0&&h===cr&&(n=lr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cp=new Qt,od=new xa(1,1),hp=new pa,up=new eh,fp=new ba,ad=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function vr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ad[i];if(r===void 0&&(r=new Float32Array(i),ad[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function za(s,e){let t=ld[e];t===void 0&&(t=new Int32Array(e),ld[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function pv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function vv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,n))return;ud.set(n),s.uniformMatrix2fv(this.addr,!1,ud),$t(t,n)}}function bv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,n))return;hd.set(n),s.uniformMatrix3fv(this.addr,!1,hd),$t(t,n)}}function xv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,n))return;cd.set(n),s.uniformMatrix4fv(this.addr,!1,cd),$t(t,n)}}function _v(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function Tv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function Sv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ev(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function Av(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function Rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function Cv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(od.compareFunction=ip,r=od):r=cp,t.setTexture2D(e||r,i)}function Lv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||up,i)}function Iv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fp,i)}function Pv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||hp,i)}function Dv(s){switch(s){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return yv;case 35674:return vv;case 35675:return bv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return Mv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Sv;case 36294:return Ev;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Ov(s,e){s.uniform1fv(this.addr,e)}function Uv(s,e){let t=vr(e,this.size,2);s.uniform2fv(this.addr,t)}function Nv(s,e){let t=vr(e,this.size,3);s.uniform3fv(this.addr,t)}function Fv(s,e){let t=vr(e,this.size,4);s.uniform4fv(this.addr,t)}function kv(s,e){let t=vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Bv(s,e){let t=vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Hv(s,e){let t=vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Vv(s,e){s.uniform1iv(this.addr,e)}function zv(s,e){s.uniform2iv(this.addr,e)}function Gv(s,e){s.uniform3iv(this.addr,e)}function Wv(s,e){s.uniform4iv(this.addr,e)}function qv(s,e){s.uniform1uiv(this.addr,e)}function Xv(s,e){s.uniform2uiv(this.addr,e)}function $v(s,e){s.uniform3uiv(this.addr,e)}function Yv(s,e){s.uniform4uiv(this.addr,e)}function Zv(s,e,t){let n=this.cache,i=e.length,r=za(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||cp,r[o])}function Qv(s,e,t){let n=this.cache,i=e.length,r=za(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||up,r[o])}function Jv(s,e,t){let n=this.cache,i=e.length,r=za(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||fp,r[o])}function Kv(s,e,t){let n=this.cache,i=e.length,r=za(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||hp,r[o])}function jv(s){switch(s){case 5126:return Ov;case 35664:return Uv;case 35665:return Nv;case 35666:return Fv;case 35674:return kv;case 35675:return Bv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return zv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return qv;case 36294:return Xv;case 36295:return $v;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dv(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jv(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function fd(s,e){s.seq.push(e),s.map[e.id]=e}function eb(s,e,t){let n=s.name,i=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),o=rc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){fd(t,c===void 0?new ih(a,s,e):new sh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new rh(a),fd(t,u)),t=u}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);eb(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function dd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var tb=37297,nb=0;function ib(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pd=new Xe;function sb(s){tt._getMatrix(pd,tt.workingColorSpace,s);let e=`mat3( ${pd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function md(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ib(s.getShaderSource(e),o)}else return i}function rb(s,e){let t=sb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ob(s,e){let t;switch(e){case mm:t="Linear";break;case gm:t="Reinhard";break;case ym:t="Cineon";break;case vm:t="ACESFilmic";break;case xm:t="AgX";break;case _m:t="Neutral";break;case bm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new I;function ab(){tt.getLuminanceCoefficients(Ko);let s=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function cb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function zr(s){return s!==""}function gd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(s){return s.replace(ub,db)}var fb=new Map;function db(s,e){let t=Be[e];if(t===void 0){let n=fb.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oh(t)}var pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(s){return s.replace(pb,mb)}function mb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Y0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function yb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vb(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function bb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wd:e="ENVMAP_BLENDING_MULTIPLY";break;case dm:e="ENVMAP_BLENDING_MIX";break;case pm:e="ENVMAP_BLENDING_ADD";break}return e}function xb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function _b(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=gb(t),c=yb(t),h=vb(t),u=bb(t),f=xb(t),d=lb(t),g=cb(r),y=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?Be.tonemapping_pars_fragment:"",t.toneMapping!==li?ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,rb("linearToOutputTexel",t.outputColorSpace),ab(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=oh(o),o=gd(o,t),o=yd(o,t),a=oh(a),a=gd(a,t),a=yd(a,t),o=vd(o),a=vd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+o,b=x+p+a,T=dd(i,i.VERTEX_SHADER,v),_=dd(i,i.FRAGMENT_SHADER,b);i.attachShader(y,T),i.attachShader(y,_),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function S(L){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(y).trim(),O=i.getShaderInfoLog(T).trim(),k=i.getShaderInfoLog(_).trim(),X=!0,q=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,T,_);else{let j=md(i,T,"vertex"),V=md(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+j+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||k==="")&&(q=!1);q&&(L.diagnostics={runnable:X,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:p}})}i.deleteShader(T),i.deleteShader(_),E=new sr(i,y),M=hb(i,y)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(y,tb)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nb++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=_,this}var Mb=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lh(e),t.set(e,n)),n}},lh=class{constructor(e){this.id=Mb++,this.code=e,this.usedTimes=0}};function wb(s,e,t,n,i,r,o){let a=new ma,l=new ah,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,L,D,O){let k=D.fog,X=O.geometry,q=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),V=j&&j.mapping===Ba?j.image.height:null,ne=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Me=oe!==void 0?oe.length:0,Ue=0;X.morphAttributes.position!==void 0&&(Ue=1),X.morphAttributes.normal!==void 0&&(Ue=2),X.morphAttributes.color!==void 0&&(Ue=3);let $e,Z,te,ge;if(ne){let bt=ri[ne];$e=bt.vertexShader,Z=bt.fragmentShader}else $e=M.vertexShader,Z=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);let le=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),Fe=O.isInstancedMesh===!0,Ye=O.isBatchedMesh===!0,wt=!!M.map,Ke=!!M.matcap,Pt=!!j,B=!!M.aoMap,Dn=!!M.lightMap,it=!!M.bumpMap,st=!!M.normalMap,Pe=!!M.displacementMap,Dt=!!M.emissiveMap,Ie=!!M.metalnessMap,P=!!M.roughnessMap,R=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,ee=M.iridescence>0,Q=M.sheen>0,Ee=M.transmission>0,he=R&&!!M.anisotropyMap,ye=H&&!!M.clearcoatMap,ht=H&&!!M.clearcoatNormalMap,ie=H&&!!M.clearcoatRoughnessMap,be=ee&&!!M.iridescenceMap,Oe=ee&&!!M.iridescenceThicknessMap,Ne=Q&&!!M.sheenColorMap,xe=Q&&!!M.sheenRoughnessMap,rt=!!M.specularMap,Ze=!!M.specularColorMap,Et=!!M.specularIntensityMap,U=Ee&&!!M.transmissionMap,ce=Ee&&!!M.thicknessMap,Y=!!M.gradientMap,K=!!M.alphaMap,pe=M.alphaTest>0,ue=!!M.alphaHash,We=!!M.extensions,Ht=li;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ht=s.toneMapping);let nn={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:$e,fragmentShader:Z,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ye,batchingColor:Ye&&O._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&O.instanceColor!==null,instancingMorph:Fe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:hn,alphaToCoverage:!!M.alphaToCoverage,map:wt,matcap:Ke,envMap:Pt,envMapMode:Pt&&j.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:Dn,bumpMap:it,normalMap:st,displacementMap:f&&Pe,emissiveMap:Dt,normalMapObjectSpace:st&&M.normalMapType===Em,normalMapTangentSpace:st&&M.normalMapType===np,metalnessMap:Ie,roughnessMap:P,anisotropy:R,anisotropyMap:he,clearcoat:H,clearcoatMap:ye,clearcoatNormalMap:ht,clearcoatRoughnessMap:ie,dispersion:J,iridescence:ee,iridescenceMap:be,iridescenceThicknessMap:Oe,sheen:Q,sheenColorMap:Ne,sheenRoughnessMap:xe,specularMap:rt,specularColorMap:Ze,specularIntensityMap:Et,transmission:Ee,transmissionMap:U,thicknessMap:ce,gradientMap:Y,opaque:M.transparent===!1&&M.blending===tr&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:pe,alphaHash:ue,combine:M.combine,mapUv:wt&&y(M.map.channel),aoMapUv:B&&y(M.aoMap.channel),lightMapUv:Dn&&y(M.lightMap.channel),bumpMapUv:it&&y(M.bumpMap.channel),normalMapUv:st&&y(M.normalMap.channel),displacementMapUv:Pe&&y(M.displacementMap.channel),emissiveMapUv:Dt&&y(M.emissiveMap.channel),metalnessMapUv:Ie&&y(M.metalnessMap.channel),roughnessMapUv:P&&y(M.roughnessMap.channel),anisotropyMapUv:he&&y(M.anisotropyMap.channel),clearcoatMapUv:ye&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ht&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&y(M.sheenRoughnessMap.channel),specularMapUv:rt&&y(M.specularMap.channel),specularColorMapUv:Ze&&y(M.specularColorMap.channel),specularIntensityMapUv:Et&&y(M.specularIntensityMap.channel),transmissionMapUv:U&&y(M.transmissionMap.channel),thicknessMapUv:ce&&y(M.thicknessMap.channel),alphaMapUv:K&&y(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(st||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(wt||K),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Le,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:wt&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:Dt&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ft,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&M.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(x(w,M),v(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){let w=g[M.type],L;if(w){let D=ri[w];L=dg.clone(D.uniforms)}else L=M.uniforms;return L}function T(M,w){let L;for(let D=0,O=h.length;D<O;D++){let k=h[D];if(k.cacheKey===w){L=k,++L.usedTimes;break}}return L===void 0&&(L=new _b(s,w,M,r),h.push(L)),L}function _(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function S(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:T,releaseProgram:_,releaseShaderCache:S,programs:h,dispose:E}}function Tb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Sb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function _d(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,y,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Sb),n.length>1&&n.sort(f||xd),i.length>1&&i.sort(f||xd)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Eb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new _d,s.set(n,[o])):i>=r.length?(o=new _d,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ab(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new re};break;case"SpotLight":t={position:new I,direction:new I,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Rb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Cb=0;function Lb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ib(s){let e=new Ab,t=Rb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new ve,o=new ve;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,x=0,v=0,b=0,T=0,_=0,S=0;c.sort(Lb);for(let M=0,w=c.length;M<w;M++){let L=c[M],D=L.color,O=L.intensity,k=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],O);S++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,V=t.get(L);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,x++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(D).multiplyScalar(O),q.distance=k,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[y]=q;let j=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,j.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[y]=j.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=X,b++}y++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(D).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let j=L.shadow,V=t.get(L);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==x||E.numPointShadows!==v||E.numSpotShadows!==b||E.numSpotMaps!==T||E.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+T-_,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=S,E.directionalLength=d,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=x,E.numPointShadows=v,E.numSpotShadows=b,E.numSpotMaps=T,E.numLightProbes=S,n.version=Cb++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let v=c[p];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),u++}else if(v.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Md(s){let e=new Ib(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pb(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Md(s),e.set(i,[a])):r>=o.length?(a=new Md(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ch=class extends Rn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hh=class extends Rn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Db=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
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
}`;function Ub(s,e,t){let n=new Kr,i=new _e,r=new _e,o=new mt,a=new ch({depthPacking:Sm}),l=new hh,c={},h=t.maxTextureSize,u={[Fn]:ln,[ln]:Fn,[Ft]:Ft},f=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Db,fragmentShader:Ob}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let p=this.type;this.render=function(_,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let M=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ai),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==Ti&&this.type===Ti,k=p===Ti&&this.type!==Ti;for(let X=0,q=_.length;X<q;X++){let j=_[X],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ne=V.getFrameExtents();if(i.multiply(ne),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ne.x),i.x=r.x*ne.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ne.y),i.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||O===!0||k===!0){let Me=this.type!==Ti?{minFilter:cn,magFilter:cn}:{};V.map!==null&&V.map.dispose(),V.map=new kn(i.x,i.y,Me),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let oe=V.getViewportCount();for(let Me=0;Me<oe;Me++){let Ue=V.getViewport(Me);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),D.viewport(o),V.updateMatrices(j,Me),n=V.getFrustum(),b(S,E,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Ti&&x(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,w,L)};function x(_,S){let E=e.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new kn(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(S,null,E,f,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(S,null,E,d,y,null)}function v(_,S,E,M){let w=null,L=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)w=L;else if(w=E.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let D=w.uuid,O=S.uuid,k=c[D];k===void 0&&(k={},c[D]=k);let X=k[O];X===void 0&&(X=w.clone(),k[O]=X,S.addEventListener("dispose",T)),w=X}if(w.visible=S.visible,w.wireframe=S.wireframe,M===Ti?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=E}return w}function b(_,S,E,M,w){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Ti)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let O=e.update(_),k=_.material;if(Array.isArray(k)){let X=O.groups;for(let q=0,j=X.length;q<j;q++){let V=X[q],ne=k[V.materialIndex];if(ne&&ne.visible){let oe=v(_,ne,M,w);_.onBeforeShadow(s,_,S,E,O,oe,V),s.renderBufferDirect(E,null,O,oe,_,V),_.onAfterShadow(s,_,S,E,O,oe,V)}}}else if(k.visible){let X=v(_,k,M,w);_.onBeforeShadow(s,_,S,E,O,X,null),s.renderBufferDirect(E,null,O,X,_,null),_.onAfterShadow(s,_,S,E,O,X,null)}}let D=_.children;for(let O=0,k=D.length;O<k;O++)b(D[O],S,E,M,w)}function T(_){_.target.removeEventListener("dispose",T);for(let E in c){let M=c[E],w=_.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Nb={[gc]:yc,[vc]:_c,[bc]:Mc,[rr]:xc,[yc]:gc,[_c]:vc,[Mc]:bc,[xc]:rr};function Fb(s,e){function t(){let U=!1,ce=new mt,Y=null,K=new mt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!U&&(s.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){U=pe},setClear:function(pe,ue,We,Ht,nn){nn===!0&&(pe*=Ht,ue*=Ht,We*=Ht),ce.set(pe,ue,We,Ht),K.equals(ce)===!1&&(s.clearColor(pe,ue,We,Ht),K.copy(ce))},reset:function(){U=!1,Y=null,K.set(-1,0,0,0)}}}function n(){let U=!1,ce=!1,Y=null,K=null,pe=null;return{setReversed:function(ue){if(ce!==ue){let We=e.get("EXT_clip_control");ce?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Ht=pe;pe=null,this.setClear(Ht)}ce=ue},getReversed:function(){return ce},setTest:function(ue){ue?le(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!U&&(s.depthMask(ue),Y=ue)},setFunc:function(ue){if(ce&&(ue=Nb[ue]),K!==ue){switch(ue){case gc:s.depthFunc(s.NEVER);break;case yc:s.depthFunc(s.ALWAYS);break;case vc:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case bc:s.depthFunc(s.EQUAL);break;case xc:s.depthFunc(s.GEQUAL);break;case _c:s.depthFunc(s.GREATER);break;case Mc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ue}},setLocked:function(ue){U=ue},setClear:function(ue){pe!==ue&&(ce&&(ue=1-ue),s.clearDepth(ue),pe=ue)},reset:function(){U=!1,Y=null,K=null,pe=null,ce=!1}}}function i(){let U=!1,ce=null,Y=null,K=null,pe=null,ue=null,We=null,Ht=null,nn=null;return{setTest:function(bt){U||(bt?le(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(bt){ce!==bt&&!U&&(s.stencilMask(bt),ce=bt)},setFunc:function(bt,qn,gi){(Y!==bt||K!==qn||pe!==gi)&&(s.stencilFunc(bt,qn,gi),Y=bt,K=qn,pe=gi)},setOp:function(bt,qn,gi){(ue!==bt||We!==qn||Ht!==gi)&&(s.stencilOp(bt,qn,gi),ue=bt,We=qn,Ht=gi)},setLocked:function(bt){U=bt},setClear:function(bt){nn!==bt&&(s.clearStencil(bt),nn=bt)},reset:function(){U=!1,ce=null,Y=null,K=null,pe=null,ue=null,We=null,Ht=null,nn=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,x=null,v=null,b=null,T=null,_=null,S=new re(0,0,0),E=0,M=!1,w=null,L=null,D=null,O=null,k=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,j=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=j>=2);let ne=null,oe={},Me=s.getParameter(s.SCISSOR_BOX),Ue=s.getParameter(s.VIEWPORT),$e=new mt().fromArray(Me),Z=new mt().fromArray(Ue);function te(U,ce,Y,K){let pe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(U,ue),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let We=0;We<Y;We++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(ce+We,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ue}let ge={};ge[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(rr),it(!1),st(Tf),le(s.CULL_FACE),B(ai);function le(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Le(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Fe(U,ce){return u[U]!==ce?(s.bindFramebuffer(U,ce),u[U]=ce,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ce),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ye(U,ce){let Y=d,K=!1;if(U){Y=f.get(ce),Y===void 0&&(Y=[],f.set(ce,Y));let pe=U.textures;if(Y.length!==pe.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,We=pe.length;ue<We;ue++)Y[ue]=s.COLOR_ATTACHMENT0+ue;Y.length=pe.length,K=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,K=!0);K&&s.drawBuffers(Y)}function wt(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let Ke={[bs]:s.FUNC_ADD,[Q0]:s.FUNC_SUBTRACT,[J0]:s.FUNC_REVERSE_SUBTRACT};Ke[K0]=s.MIN,Ke[j0]=s.MAX;let Pt={[em]:s.ZERO,[tm]:s.ONE,[nm]:s.SRC_COLOR,[pc]:s.SRC_ALPHA,[lm]:s.SRC_ALPHA_SATURATE,[om]:s.DST_COLOR,[sm]:s.DST_ALPHA,[im]:s.ONE_MINUS_SRC_COLOR,[mc]:s.ONE_MINUS_SRC_ALPHA,[am]:s.ONE_MINUS_DST_COLOR,[rm]:s.ONE_MINUS_DST_ALPHA,[cm]:s.CONSTANT_COLOR,[hm]:s.ONE_MINUS_CONSTANT_COLOR,[um]:s.CONSTANT_ALPHA,[fm]:s.ONE_MINUS_CONSTANT_ALPHA};function B(U,ce,Y,K,pe,ue,We,Ht,nn,bt){if(U===ai){y===!0&&(Le(s.BLEND),y=!1);return}if(y===!1&&(le(s.BLEND),y=!0),U!==Z0){if(U!==m||bt!==M){if((p!==bs||b!==bs)&&(s.blendEquation(s.FUNC_ADD),p=bs,b=bs),bt)switch(U){case tr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jt:s.blendFunc(s.ONE,s.ONE);break;case Sf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ef:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case tr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jt:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Sf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ef:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,v=null,T=null,_=null,S.set(0,0,0),E=0,m=U,M=bt}return}pe=pe||ce,ue=ue||Y,We=We||K,(ce!==p||pe!==b)&&(s.blendEquationSeparate(Ke[ce],Ke[pe]),p=ce,b=pe),(Y!==x||K!==v||ue!==T||We!==_)&&(s.blendFuncSeparate(Pt[Y],Pt[K],Pt[ue],Pt[We]),x=Y,v=K,T=ue,_=We),(Ht.equals(S)===!1||nn!==E)&&(s.blendColor(Ht.r,Ht.g,Ht.b,nn),S.copy(Ht),E=nn),m=U,M=!1}function Dn(U,ce){U.side===Ft?Le(s.CULL_FACE):le(s.CULL_FACE);let Y=U.side===ln;ce&&(Y=!Y),it(Y),U.blending===tr&&U.transparent===!1?B(ai):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let K=U.stencilWrite;a.setTest(K),K&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function st(U){U!==X0?(le(s.CULL_FACE),U!==L&&(U===Tf?s.cullFace(s.BACK):U===$0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),L=U}function Pe(U){U!==D&&(q&&s.lineWidth(U),D=U)}function Dt(U,ce,Y){U?(le(s.POLYGON_OFFSET_FILL),(O!==ce||k!==Y)&&(s.polygonOffset(ce,Y),O=ce,k=Y)):Le(s.POLYGON_OFFSET_FILL)}function Ie(U){U?le(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function P(U){U===void 0&&(U=s.TEXTURE0+X-1),ne!==U&&(s.activeTexture(U),ne=U)}function R(U,ce,Y){Y===void 0&&(ne===null?Y=s.TEXTURE0+X-1:Y=ne);let K=oe[Y];K===void 0&&(K={type:void 0,texture:void 0},oe[Y]=K),(K.type!==U||K.texture!==ce)&&(ne!==Y&&(s.activeTexture(Y),ne=Y),s.bindTexture(U,ce||ge[U]),K.type=U,K.texture=ce)}function H(){let U=oe[ne];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(U){$e.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),$e.copy(U))}function xe(U){Z.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function rt(U,ce){let Y=c.get(ce);Y===void 0&&(Y=new WeakMap,c.set(ce,Y));let K=Y.get(U);K===void 0&&(K=s.getUniformBlockIndex(ce,U.name),Y.set(U,K))}function Ze(U,ce){let K=c.get(ce).get(U);l.get(ce)!==K&&(s.uniformBlockBinding(ce,K,U.__bindingPointIndex),l.set(ce,K))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ne=null,oe={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,x=null,v=null,b=null,T=null,_=null,S=new re(0,0,0),E=0,M=!1,w=null,L=null,D=null,O=null,k=null,$e.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Le,bindFramebuffer:Fe,drawBuffers:Ye,useProgram:wt,setBlending:B,setMaterial:Dn,setFlipSided:it,setCullFace:st,setLineWidth:Pe,setPolygonOffset:Dt,setScissorTest:Ie,activeTexture:P,bindTexture:R,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:be,texImage3D:Oe,updateUBOMapping:rt,uniformBlockBinding:Ze,texStorage2D:ht,texStorage3D:ie,texSubImage2D:Q,texSubImage3D:Ee,compressedTexSubImage2D:he,compressedTexSubImage3D:ye,scissor:Ne,viewport:xe,reset:Et}}function wd(s,e,t,n){let i=kb(n);switch(t){case Zd:return s*e;case Jd:return s*e;case Kd:return s*e*2;case Bh:return s*e/i.components*i.byteLength;case Hh:return s*e/i.components*i.byteLength;case jd:return s*e*2/i.components*i.byteLength;case Vh:return s*e*2/i.components*i.byteLength;case Qd:return s*e*3/i.components*i.byteLength;case Nn:return s*e*4/i.components*i.byteLength;case zh:return s*e*4/i.components*i.byteLength;case aa:case la:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(s,16)*Math.max(e,8)/4;case Sc:case Ac:return Math.max(s,8)*Math.max(e,8)/2;case Cc:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ua:case Xc:case $c:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ep:case Yc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Zc:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kb(s){switch(s){case jn:case Xd:return{byteLength:1,components:1};case Qr:case $d:case oo:return{byteLength:2,components:1};case Fh:case kh:return{byteLength:2,components:4};case ws:case Nh:case Jn:return{byteLength:4,components:1};case Yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Bb(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,R){return d?new OffscreenCanvas(P,R):Jr("canvas")}function y(P,R,H){let J=1,ee=Ie(P);if((ee.width>H||ee.height>H)&&(J=H/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(J*ee.width),Ee=Math.floor(J*ee.height);u===void 0&&(u=g(Q,Ee));let he=R?g(Q,Ee):u;return he.width=Q,he.height=Ee,he.getContext("2d").drawImage(P,0,0,Q,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Q+"x"+Ee+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(P,R,H,J,ee=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=R;if(R===s.RED&&(H===s.FLOAT&&(Q=s.R32F),H===s.HALF_FLOAT&&(Q=s.R16F),H===s.UNSIGNED_BYTE&&(Q=s.R8)),R===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.R8UI),H===s.UNSIGNED_SHORT&&(Q=s.R16UI),H===s.UNSIGNED_INT&&(Q=s.R32UI),H===s.BYTE&&(Q=s.R8I),H===s.SHORT&&(Q=s.R16I),H===s.INT&&(Q=s.R32I)),R===s.RG&&(H===s.FLOAT&&(Q=s.RG32F),H===s.HALF_FLOAT&&(Q=s.RG16F),H===s.UNSIGNED_BYTE&&(Q=s.RG8)),R===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RG8UI),H===s.UNSIGNED_SHORT&&(Q=s.RG16UI),H===s.UNSIGNED_INT&&(Q=s.RG32UI),H===s.BYTE&&(Q=s.RG8I),H===s.SHORT&&(Q=s.RG16I),H===s.INT&&(Q=s.RG32I)),R===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),H===s.UNSIGNED_INT&&(Q=s.RGB32UI),H===s.BYTE&&(Q=s.RGB8I),H===s.SHORT&&(Q=s.RGB16I),H===s.INT&&(Q=s.RGB32I)),R===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),H===s.UNSIGNED_INT&&(Q=s.RGBA32UI),H===s.BYTE&&(Q=s.RGBA8I),H===s.SHORT&&(Q=s.RGBA16I),H===s.INT&&(Q=s.RGBA32I)),R===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),R===s.RGBA){let Ee=ee?Va:tt.getTransfer(J);H===s.FLOAT&&(Q=s.RGBA32F),H===s.HALF_FLOAT&&(Q=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Q=Ee===Tt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(P,R){let H;return P?R===null||R===ws||R===lr?H=s.DEPTH24_STENCIL8:R===Jn?H=s.DEPTH32F_STENCIL8:R===Qr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ws||R===lr?H=s.DEPTH_COMPONENT24:R===Jn?H=s.DEPTH_COMPONENT32F:R===Qr&&(H=s.DEPTH_COMPONENT16),H}function T(P,R){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Kt?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function _(P){let R=P.target;R.removeEventListener("dispose",_),E(R),R.isVideoTexture&&h.delete(R)}function S(P){let R=P.target;R.removeEventListener("dispose",S),w(R)}function E(P){let R=n.get(P);if(R.__webglInit===void 0)return;let H=P.source,J=f.get(H);if(J){let ee=J[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(P),Object.keys(J).length===0&&f.delete(H)}n.remove(P)}function M(P){let R=n.get(P);s.deleteTexture(R.__webglTexture);let H=P.source,J=f.get(H);delete J[R.__cacheKey],o.memory.textures--}function w(P){let R=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let ee=0;ee<R.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)s.deleteFramebuffer(R.__webglFramebuffer[J]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let H=P.textures;for(let J=0,ee=H.length;J<ee;J++){let Q=n.get(H[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(P)}let L=0;function D(){L=0}function O(){let P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function k(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function X(P,R){let H=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,P,R);return}}t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+R)}function q(P,R){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Z(H,P,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+R)}function j(P,R){let H=n.get(P);if(P.version>0&&H.__version!==P.version){Z(H,P,R);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+R)}function V(P,R){let H=n.get(P);if(P.version>0&&H.__version!==P.version){te(H,P,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+R)}let ne={[Ms]:s.REPEAT,[Ei]:s.CLAMP_TO_EDGE,[Zr]:s.MIRRORED_REPEAT},oe={[cn]:s.NEAREST,[Uh]:s.NEAREST_MIPMAP_NEAREST,[js]:s.NEAREST_MIPMAP_LINEAR,[Kt]:s.LINEAR,[Gr]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},Me={[Am]:s.NEVER,[Dm]:s.ALWAYS,[Rm]:s.LESS,[ip]:s.LEQUAL,[Cm]:s.EQUAL,[Pm]:s.GEQUAL,[Lm]:s.GREATER,[Im]:s.NOTEQUAL};function Ue(P,R){if(R.type===Jn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Kt||R.magFilter===Gr||R.magFilter===js||R.magFilter===oi||R.minFilter===Kt||R.minFilter===Gr||R.minFilter===js||R.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,ne[R.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,ne[R.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,ne[R.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,oe[R.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,oe[R.minFilter]),R.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Me[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===cn||R.minFilter!==js&&R.minFilter!==oi||R.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function $e(P,R){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",_));let J=R.source,ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));let Q=k(R);if(Q!==P.__cacheKey){ee[Q]===void 0&&(ee[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[Q].usedTimes++;let Ee=ee[P.__cacheKey];Ee!==void 0&&(ee[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(R)),P.__cacheKey=Q,P.__webglTexture=ee[Q].texture}return H}function Z(P,R,H){let J=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=s.TEXTURE_3D);let ee=$e(P,R),Q=R.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+H);let Ee=n.get(Q);if(Q.version!==Ee.__version||ee===!0){t.activeTexture(s.TEXTURE0+H);let he=tt.getPrimaries(tt.workingColorSpace),ye=R.colorSpace===Zi?null:tt.getPrimaries(R.colorSpace),ht=R.colorSpace===Zi||he===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let ie=y(R.image,!1,i.maxTextureSize);ie=Dt(R,ie);let be=r.convert(R.format,R.colorSpace),Oe=r.convert(R.type),Ne=v(R.internalFormat,be,Oe,R.colorSpace,R.isVideoTexture);Ue(J,R);let xe,rt=R.mipmaps,Ze=R.isVideoTexture!==!0,Et=Ee.__version===void 0||ee===!0,U=Q.dataReady,ce=T(R,ie);if(R.isDepthTexture)Ne=b(R.format===cr,R.type),Et&&(Ze?t.texStorage2D(s.TEXTURE_2D,1,Ne,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Ne,ie.width,ie.height,0,be,Oe,null));else if(R.isDataTexture)if(rt.length>0){Ze&&Et&&t.texStorage2D(s.TEXTURE_2D,ce,Ne,rt[0].width,rt[0].height);for(let Y=0,K=rt.length;Y<K;Y++)xe=rt[Y],Ze?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,be,Oe,xe.data):t.texImage2D(s.TEXTURE_2D,Y,Ne,xe.width,xe.height,0,be,Oe,xe.data);R.generateMipmaps=!1}else Ze?(Et&&t.texStorage2D(s.TEXTURE_2D,ce,Ne,ie.width,ie.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,be,Oe,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Ne,ie.width,ie.height,0,be,Oe,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ze&&Et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Ne,rt[0].width,rt[0].height,ie.depth);for(let Y=0,K=rt.length;Y<K;Y++)if(xe=rt[Y],R.format!==Nn)if(be!==null)if(Ze){if(U)if(R.layerUpdates.size>0){let pe=wd(xe.width,xe.height,R.format,R.type);for(let ue of R.layerUpdates){let We=xe.data.subarray(ue*pe/xe.data.BYTES_PER_ELEMENT,(ue+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,ue,xe.width,xe.height,1,be,We)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,ie.depth,be,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Ne,xe.width,xe.height,ie.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,ie.depth,be,Oe,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,Ne,xe.width,xe.height,ie.depth,0,be,Oe,xe.data)}else{Ze&&Et&&t.texStorage2D(s.TEXTURE_2D,ce,Ne,rt[0].width,rt[0].height);for(let Y=0,K=rt.length;Y<K;Y++)xe=rt[Y],R.format!==Nn?be!==null?Ze?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,be,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,Ne,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,be,Oe,xe.data):t.texImage2D(s.TEXTURE_2D,Y,Ne,xe.width,xe.height,0,be,Oe,xe.data)}else if(R.isDataArrayTexture)if(Ze){if(Et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Ne,ie.width,ie.height,ie.depth),U)if(R.layerUpdates.size>0){let Y=wd(ie.width,ie.height,R.format,R.type);for(let K of R.layerUpdates){let pe=ie.data.subarray(K*Y/ie.data.BYTES_PER_ELEMENT,(K+1)*Y/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,be,Oe,pe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,Oe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,ie.width,ie.height,ie.depth,0,be,Oe,ie.data);else if(R.isData3DTexture)Ze?(Et&&t.texStorage3D(s.TEXTURE_3D,ce,Ne,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,Oe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,ie.width,ie.height,ie.depth,0,be,Oe,ie.data);else if(R.isFramebufferTexture){if(Et)if(Ze)t.texStorage2D(s.TEXTURE_2D,ce,Ne,ie.width,ie.height);else{let Y=ie.width,K=ie.height;for(let pe=0;pe<ce;pe++)t.texImage2D(s.TEXTURE_2D,pe,Ne,Y,K,0,be,Oe,null),Y>>=1,K>>=1}}else if(rt.length>0){if(Ze&&Et){let Y=Ie(rt[0]);t.texStorage2D(s.TEXTURE_2D,ce,Ne,Y.width,Y.height)}for(let Y=0,K=rt.length;Y<K;Y++)xe=rt[Y],Ze?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,be,Oe,xe):t.texImage2D(s.TEXTURE_2D,Y,Ne,be,Oe,xe);R.generateMipmaps=!1}else if(Ze){if(Et){let Y=Ie(ie);t.texStorage2D(s.TEXTURE_2D,ce,Ne,Y.width,Y.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Oe,ie)}else t.texImage2D(s.TEXTURE_2D,0,Ne,be,Oe,ie);m(R)&&p(J),Ee.__version=Q.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function te(P,R,H){if(R.image.length!==6)return;let J=$e(P,R),ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let Q=n.get(ee);if(ee.version!==Q.__version||J===!0){t.activeTexture(s.TEXTURE0+H);let Ee=tt.getPrimaries(tt.workingColorSpace),he=R.colorSpace===Zi?null:tt.getPrimaries(R.colorSpace),ye=R.colorSpace===Zi||Ee===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ht=R.isCompressedTexture||R.image[0].isCompressedTexture,ie=R.image[0]&&R.image[0].isDataTexture,be=[];for(let K=0;K<6;K++)!ht&&!ie?be[K]=y(R.image[K],!0,i.maxCubemapSize):be[K]=ie?R.image[K].image:R.image[K],be[K]=Dt(R,be[K]);let Oe=be[0],Ne=r.convert(R.format,R.colorSpace),xe=r.convert(R.type),rt=v(R.internalFormat,Ne,xe,R.colorSpace),Ze=R.isVideoTexture!==!0,Et=Q.__version===void 0||J===!0,U=ee.dataReady,ce=T(R,Oe);Ue(s.TEXTURE_CUBE_MAP,R);let Y;if(ht){Ze&&Et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,rt,Oe.width,Oe.height);for(let K=0;K<6;K++){Y=be[K].mipmaps;for(let pe=0;pe<Y.length;pe++){let ue=Y[pe];R.format!==Nn?Ne!==null?Ze?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,ue.width,ue.height,Ne,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,rt,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,0,0,ue.width,ue.height,Ne,xe,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe,rt,ue.width,ue.height,0,Ne,xe,ue.data)}}}else{if(Y=R.mipmaps,Ze&&Et){Y.length>0&&ce++;let K=Ie(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,rt,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,be[K].width,be[K].height,Ne,xe,be[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,rt,be[K].width,be[K].height,0,Ne,xe,be[K].data);for(let pe=0;pe<Y.length;pe++){let We=Y[pe].image[K].image;Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,We.width,We.height,Ne,xe,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,rt,We.width,We.height,0,Ne,xe,We.data)}}else{Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ne,xe,be[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,rt,Ne,xe,be[K]);for(let pe=0;pe<Y.length;pe++){let ue=Y[pe];Ze?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,0,0,Ne,xe,ue.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,pe+1,rt,Ne,xe,ue.image[K])}}}m(R)&&p(s.TEXTURE_CUBE_MAP),Q.__version=ee.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ge(P,R,H,J,ee,Q){let Ee=r.convert(H.format,H.colorSpace),he=r.convert(H.type),ye=v(H.internalFormat,Ee,he,H.colorSpace),ht=n.get(R),ie=n.get(H);if(ie.__renderTarget=R,!ht.__hasExternalTextures){let be=Math.max(1,R.width>>Q),Oe=Math.max(1,R.height>>Q);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Q,ye,be,Oe,R.depth,0,Ee,he,null):t.texImage2D(ee,Q,ye,be,Oe,0,Ee,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),st(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,ie.__webglTexture,0,it(R)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,ie.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(P,R,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),R.depthBuffer){let J=R.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Q=b(R.stencilBuffer,ee),Ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=it(R);st(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,Q,R.width,R.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,Q,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Q,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,P)}else{let J=R.textures;for(let ee=0;ee<J.length;ee++){let Q=J[ee],Ee=r.convert(Q.format,Q.colorSpace),he=r.convert(Q.type),ye=v(Q.internalFormat,Ee,he,Q.colorSpace),ht=it(R);H&&st(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,ye,R.width,R.height):st(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,ye,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ye,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),X(R.depthTexture,0);let ee=J.__webglTexture,Q=it(R);if(R.depthTexture.format===nr)st(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(R.depthTexture.format===cr)st(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Fe(P){let R=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=J}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Le(R.__webglFramebuffer,P)}else if(H){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=s.createRenderbuffer(),le(R.__webglDepthbuffer[J],P,!1);else{let ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),le(R.__webglDepthbuffer,P,!1);else{let J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(P,R,H){let J=n.get(P);R!==void 0&&ge(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Fe(P)}function wt(P){let R=P.texture,H=n.get(P),J=n.get(R);P.addEventListener("dispose",S);let ee=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ee=ee.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=R.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[he]=[];for(let ye=0;ye<R.mipmaps.length;ye++)H.__webglFramebuffer[he][ye]=s.createFramebuffer()}else H.__webglFramebuffer[he]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)H.__webglFramebuffer[he]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let he=0,ye=ee.length;he<ye;he++){let ht=n.get(ee[he]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&st(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let he=0;he<ee.length;he++){let ye=ee[he];H.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[he]);let ht=r.convert(ye.format,ye.colorSpace),ie=r.convert(ye.type),be=v(ye.internalFormat,ht,ie,ye.colorSpace,P.isXRRenderTarget===!0),Oe=it(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,be,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,H.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),le(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ue(s.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps&&R.mipmaps.length>0)for(let ye=0;ye<R.mipmaps.length;ye++)ge(H.__webglFramebuffer[he][ye],P,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,ye);else ge(H.__webglFramebuffer[he],P,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let he=0,ye=ee.length;he<ye;he++){let ht=ee[he],ie=n.get(ht);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),Ue(s.TEXTURE_2D,ht),ge(H.__webglFramebuffer,P,ht,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),m(ht)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),Ue(he,R),R.mipmaps&&R.mipmaps.length>0)for(let ye=0;ye<R.mipmaps.length;ye++)ge(H.__webglFramebuffer[ye],P,R,s.COLOR_ATTACHMENT0,he,ye);else ge(H.__webglFramebuffer,P,R,s.COLOR_ATTACHMENT0,he,0);m(R)&&p(he),t.unbindTexture()}P.depthBuffer&&Fe(P)}function Ke(P){let R=P.textures;for(let H=0,J=R.length;H<J;H++){let ee=R[H];if(m(ee)){let Q=x(P),Ee=n.get(ee).__webglTexture;t.bindTexture(Q,Ee),p(Q),t.unbindTexture()}}}let Pt=[],B=[];function Dn(P){if(P.samples>0){if(st(P)===!1){let R=P.textures,H=P.width,J=P.height,ee=s.COLOR_BUFFER_BIT,Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(P),he=R.length>1;if(he)for(let ye=0;ye<R.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<R.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let ht=n.get(R[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,H,J,0,0,H,J,ee,s.NEAREST),l===!0&&(Pt.length=0,B.length=0,Pt.push(s.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Pt.push(Q),B.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let ye=0;ye<R.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let ht=n.get(R[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,ht,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let R=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function it(P){return Math.min(i.maxSamples,P.samples)}function st(P){let R=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Pe(P){let R=o.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Dt(P,R){let H=P.colorSpace,J=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==hn&&H!==Zi&&(tt.getTransfer(H)===Tt?(J!==Nn||ee!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function Ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Ye,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Dn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=st}function Hb(s,e){function t(n,i=Zi){let r,o=tt.getTransfer(i);if(n===jn)return s.UNSIGNED_BYTE;if(n===Fh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===kh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xd)return s.BYTE;if(n===$d)return s.SHORT;if(n===Qr)return s.UNSIGNED_SHORT;if(n===Nh)return s.INT;if(n===ws)return s.UNSIGNED_INT;if(n===Jn)return s.FLOAT;if(n===oo)return s.HALF_FLOAT;if(n===Zd)return s.ALPHA;if(n===Qd)return s.RGB;if(n===Nn)return s.RGBA;if(n===Jd)return s.LUMINANCE;if(n===Kd)return s.LUMINANCE_ALPHA;if(n===nr)return s.DEPTH_COMPONENT;if(n===cr)return s.DEPTH_STENCIL;if(n===Bh)return s.RED;if(n===Hh)return s.RED_INTEGER;if(n===jd)return s.RG;if(n===Vh)return s.RG_INTEGER;if(n===zh)return s.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===Ec||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Lc||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Lc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pc||n===Dc||n===Oc||n===Uc||n===Nc||n===Fc||n===kc||n===Bc||n===Hc||n===Vc||n===zc||n===Gc||n===Wc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===Xc||n===$c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ep||n===Yc||n===Zc||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var uh=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vb={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gb=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Qt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:zb,fragmentShader:Gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends Ji{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=new fh,m=t.getContextAttributes(),p=null,x=null,v=[],b=[],T=new _e,_=null,S=new qt;S.viewport=new mt;let E=new qt;E.viewport=new mt;let M=[S,E],w=new uh,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=v[Z];return te===void 0&&(te=new Xr,v[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=v[Z];return te===void 0&&(te=new Xr,v[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=v[Z];return te===void 0&&(te=new Xr,v[Z]=te),te.getHandSpace()};function O(Z){let te=b.indexOf(Z.inputSource);if(te===-1)return;let ge=v[te];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,c||o),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<v.length;Z++){let te=b[Z];te!==null&&(b[Z]=null,v[Z].disconnect(te))}L=null,D=null,y.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,x=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(T),i.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new kn(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ge=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?cr:nr,ge=m.stencil?lr:ws);let Le={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Le),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new kn(f.textureWidth,f.textureHeight,{format:Nn,type:jn,depthTexture:new xa(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$e.setContext(i),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(Z){for(let te=0;te<Z.removed.length;te++){let ge=Z.removed[te],le=b.indexOf(ge);le>=0&&(b[le]=null,v[le].disconnect(ge))}for(let te=0;te<Z.added.length;te++){let ge=Z.added[te],le=b.indexOf(ge);if(le===-1){for(let Fe=0;Fe<v.length;Fe++)if(Fe>=b.length){b.push(ge),le=Fe;break}else if(b[Fe]===null){b[Fe]=ge,le=Fe;break}if(le===-1)break}let Le=v[le];Le&&Le.connect(ge)}}let q=new I,j=new I;function V(Z,te,ge){q.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(ge.matrixWorld);let le=q.distanceTo(j),Le=te.projectionMatrix.elements,Fe=ge.projectionMatrix.elements,Ye=Le[14]/(Le[10]-1),wt=Le[14]/(Le[10]+1),Ke=(Le[9]+1)/Le[5],Pt=(Le[9]-1)/Le[5],B=(Le[8]-1)/Le[0],Dn=(Fe[8]+1)/Fe[0],it=Ye*B,st=Ye*Dn,Pe=le/(-B+Dn),Dt=Pe*-B;if(te.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Dt),Z.translateZ(Pe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Le[10]===-1)Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ie=Ye+Pe,P=wt+Pe,R=it-Dt,H=st+(le-Dt),J=Ke*wt/P*Ie,ee=Pt*wt/P*Ie;Z.projectionMatrix.makePerspective(R,H,J,ee,Ie,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ne(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let te=Z.near,ge=Z.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(ge=y.depthFar)),w.near=E.near=S.near=te,w.far=E.far=S.far=ge,(L!==w.near||D!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,D=w.far),S.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,w.layers.mask=S.layers.mask|E.layers.mask;let le=Z.parent,Le=w.cameras;ne(w,le);for(let Fe=0;Fe<Le.length;Fe++)ne(Le[Fe],le);Le.length===2?V(w,S,E):w.projectionMatrix.copy(S.projectionMatrix),oe(Z,w,le)};function oe(Z,te,ge){ge===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let Me=null;function Ue(Z,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let le=!1;ge.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let Fe=0;Fe<ge.length;Fe++){let Ye=ge[Fe],wt=null;if(d!==null)wt=d.getViewport(Ye);else{let Pt=u.getViewSubImage(f,Ye);wt=Pt.viewport,Fe===0&&(e.setRenderTargetTextures(x,Pt.colorTexture,f.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(x))}let Ke=M[Fe];Ke===void 0&&(Ke=new qt,Ke.layers.enable(Fe),Ke.viewport=new mt,M[Fe]=Ke),Ke.matrix.fromArray(Ye.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ye.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(wt.x,wt.y,wt.width,wt.height),Fe===0&&(w.matrix.copy(Ke.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),le===!0&&w.cameras.push(Ke)}let Le=i.enabledFeatures;if(Le&&Le.includes("depth-sensing")){let Fe=u.getDepthInformation(ge[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,i.renderState)}}for(let ge=0;ge<v.length;ge++){let le=b[ge],Le=v[ge];le!==null&&Le!==void 0&&Le.update(le,te,c||o)}Me&&Me(Z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let $e=new lp;$e.setAnimationLoop(Ue),this.setAnimationLoop=function(Z){Me=Z},this.dispose=function(){}}},ys=new ci,Wb=new ve;function qb(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ap(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,b=x.envMapRotation;v&&(m.envMap.value=v,ys.copy(b),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(ys)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xb(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){let b=v.program;n.uniformBlockBinding(x,b)}function c(x,v){let b=i[x.id];b===void 0&&(g(x),b=h(x),i[x.id]=b,x.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(x,T);let _=e.render.frame;r[x.id]!==_&&(f(x),r[x.id]=_)}function h(x){let v=u();x.__bindingPointIndex=v;let b=s.createBuffer(),T=x.__size,_=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,T,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,b),b}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let v=i[x.id],b=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let _=0,S=b.length;_<S;_++){let E=Array.isArray(b[_])?b[_]:[b[_]];for(let M=0,w=E.length;M<w;M++){let L=E[M];if(d(L,_,M,T)===!0){let D=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],k=0;for(let X=0;X<O.length;X++){let q=O[X],j=y(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,D+k,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,v,b,T){let _=x.value,S=v+"_"+b;if(T[S]===void 0)return typeof _=="number"||typeof _=="boolean"?T[S]=_:T[S]=_.clone(),!0;{let E=T[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[S]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function g(x){let v=x.uniforms,b=0,T=16;for(let S=0,E=v.length;S<E;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,L=M.length;w<L;w++){let D=M[w],O=Array.isArray(D.value)?D.value:[D.value];for(let k=0,X=O.length;k<X;k++){let q=O[k],j=y(q),V=b%T,ne=V%j.boundary,oe=V+ne;b+=ne,oe!==0&&T-oe<j.storage&&(b+=T-oe),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=j.storage}}}let _=b%T;return _>0&&(b+=T-_),x.__size=b,x.__cache={},this}function y(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var _a=class{constructor(e={}){let{canvas:t=Qm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=li,this.toneMappingExposure=1;let b=this,T=!1,_=0,S=0,E=null,M=-1,w=null,L=new mt,D=new mt,O=null,k=new re(0),X=0,q=t.width,j=t.height,V=1,ne=null,oe=null,Me=new mt(0,0,q,j),Ue=new mt(0,0,q,j),$e=!1,Z=new Kr,te=!1,ge=!1,le=new ve,Le=new ve,Fe=new I,Ye=new mt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Pt(){return E===null?V:1}let B=n;function Dn(C,N){return t.getContext(C,N)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),B===null){let N="webgl2";if(B=Dn(N,C),B===null)throw Dn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let it,st,Pe,Dt,Ie,P,R,H,J,ee,Q,Ee,he,ye,ht,ie,be,Oe,Ne,xe,rt,Ze,Et,U;function ce(){it=new lv(B),it.init(),Ze=new Hb(B,it),st=new nv(B,it,e,Ze),Pe=new Fb(B,it),st.reverseDepthBuffer&&f&&Pe.buffers.depth.setReversed(!0),Dt=new uv(B),Ie=new Tb,P=new Bb(B,it,Pe,Ie,st,Ze,Dt),R=new sv(b),H=new av(b),J=new vg(B),Et=new ev(B,J),ee=new cv(B,J,Dt,Et),Q=new dv(B,ee,J,Dt),Ne=new fv(B,st,P),ie=new iv(Ie),Ee=new wb(b,R,H,it,st,Et,ie),he=new qb(b,Ie),ye=new Eb,ht=new Pb(it),Oe=new j1(b,R,H,Pe,Q,d,l),be=new Ub(b,Q,st),U=new Xb(B,Dt,st,Pe),xe=new tv(B,it,Dt),rt=new hv(B,it,Dt),Dt.programs=Ee.programs,b.capabilities=st,b.extensions=it,b.properties=Ie,b.renderLists=ye,b.shadowMap=be,b.state=Pe,b.info=Dt}ce();let Y=new dh(b,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(q,j,!1))},this.getSize=function(C){return C.set(q,j)},this.setSize=function(C,N,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,j=N,t.width=Math.floor(C*V),t.height=Math.floor(N*V),G===!0&&(t.style.width=C+"px",t.style.height=N+"px"),this.setViewport(0,0,C,N)},this.getDrawingBufferSize=function(C){return C.set(q*V,j*V).floor()},this.setDrawingBufferSize=function(C,N,G){q=C,j=N,V=G,t.width=Math.floor(C*G),t.height=Math.floor(N*G),this.setViewport(0,0,C,N)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(Me)},this.setViewport=function(C,N,G,W){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,N,G,W),Pe.viewport(L.copy(Me).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(Ue)},this.setScissor=function(C,N,G,W){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,N,G,W),Pe.scissor(D.copy(Ue).multiplyScalar(V).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(C){Pe.setScissorTest($e=C)},this.setOpaqueSort=function(C){ne=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(C=!0,N=!0,G=!0){let W=0;if(C){let F=!1;if(E!==null){let se=E.texture.format;F=se===zh||se===Vh||se===Hh}if(F){let se=E.texture.type,fe=se===jn||se===ws||se===Qr||se===lr||se===Fh||se===kh,we=Oe.getClearColor(),Te=Oe.getClearAlpha(),ke=we.r,qe=we.g,Se=we.b;fe?(g[0]=ke,g[1]=qe,g[2]=Se,g[3]=Te,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=ke,y[1]=qe,y[2]=Se,y[3]=Te,B.clearBufferiv(B.COLOR,0,y))}else W|=B.COLOR_BUFFER_BIT}N&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ye.dispose(),ht.dispose(),Ie.dispose(),R.dispose(),H.dispose(),Q.dispose(),Et.dispose(),U.dispose(),Ee.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ef),Y.removeEventListener("sessionend",tf),hs.stop()};function K(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Dt.autoReset,N=be.enabled,G=be.autoUpdate,W=be.needsUpdate,F=be.type;ce(),Dt.autoReset=C,be.enabled=N,be.autoUpdate=G,be.needsUpdate=W,be.type=F}function ue(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function We(C){let N=C.target;N.removeEventListener("dispose",We),Ht(N)}function Ht(C){nn(C),Ie.remove(C)}function nn(C){let N=Ie.get(C).programs;N!==void 0&&(N.forEach(function(G){Ee.releaseProgram(G)}),C.isShaderMaterial&&Ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,N,G,W,F,se){N===null&&(N=wt);let fe=F.isMesh&&F.matrixWorld.determinant()<0,we=E0(C,N,G,W,F);Pe.setMaterial(W,fe);let Te=G.index,ke=1;if(W.wireframe===!0){if(Te=ee.getWireframeAttribute(G),Te===void 0)return;ke=2}let qe=G.drawRange,Se=G.attributes.position,ft=qe.start*ke,At=(qe.start+qe.count)*ke;se!==null&&(ft=Math.max(ft,se.start*ke),At=Math.min(At,(se.start+se.count)*ke)),Te!==null?(ft=Math.max(ft,0),At=Math.min(At,Te.count)):Se!=null&&(ft=Math.max(ft,0),At=Math.min(At,Se.count));let Ot=At-ft;if(Ot<0||Ot===1/0)return;Et.setup(F,W,we,G,Te);let gn,gt=xe;if(Te!==null&&(gn=J.get(Te),gt=rt,gt.setIndex(gn)),F.isMesh)W.wireframe===!0?(Pe.setLineWidth(W.wireframeLinewidth*Pt()),gt.setMode(B.LINES)):gt.setMode(B.TRIANGLES);else if(F.isLine){let Ae=W.linewidth;Ae===void 0&&(Ae=1),Pe.setLineWidth(Ae*Pt()),F.isLineSegments?gt.setMode(B.LINES):F.isLineLoop?gt.setMode(B.LINE_LOOP):gt.setMode(B.LINE_STRIP)}else F.isPoints?gt.setMode(B.POINTS):F.isSprite&&gt.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)gt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))gt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ae=F._multiDrawStarts,yi=F._multiDrawCounts,yt=F._multiDrawCount,Xn=Te?J.get(Te).bytesPerElement:1,Os=Ie.get(W).currentProgram.getUniforms();for(let Tn=0;Tn<yt;Tn++)Os.setValue(B,"_gl_DrawID",Tn),gt.render(Ae[Tn]/Xn,yi[Tn])}else if(F.isInstancedMesh)gt.renderInstances(ft,Ot,F.count);else if(G.isInstancedBufferGeometry){let Ae=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,yi=Math.min(G.instanceCount,Ae);gt.renderInstances(ft,Ot,yi)}else gt.render(ft,Ot)};function bt(C,N,G){C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,Eo(C,N,G),C.side=Fn,C.needsUpdate=!0,Eo(C,N,G),C.side=Ft):Eo(C,N,G)}this.compile=function(C,N,G=null){G===null&&(G=C),p=ht.get(G),p.init(N),v.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),C!==G&&C.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return C.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let se=F.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let we=se[fe];bt(we,G,F),W.add(we)}else bt(se,G,F),W.add(se)}),v.pop(),p=null,W},this.compileAsync=function(C,N,G=null){let W=this.compile(C,N,G);return new Promise(F=>{function se(){if(W.forEach(function(fe){Ie.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){F(C);return}setTimeout(se,10)}it.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let qn=null;function gi(C){qn&&qn(C)}function ef(){hs.stop()}function tf(){hs.start()}let hs=new lp;hs.setAnimationLoop(gi),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(C){qn=C,Y.setAnimationLoop(C),C===null?hs.stop():hs.start()},Y.addEventListener("sessionstart",ef),Y.addEventListener("sessionend",tf),this.render=function(C,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,N,E),p=ht.get(C,v.length),p.init(N),v.push(p),Le.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(Le),ge=this.localClippingEnabled,te=ie.init(this.clippingPlanes,ge),m=ye.get(C,x.length),m.init(),x.push(m),Y.enabled===!0&&Y.isPresenting===!0){let se=b.xr.getDepthSensingMesh();se!==null&&Al(se,N,-1/0,b.sortObjects)}Al(C,N,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ne,oe),Ke=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ke&&Oe.addToRenderList(m,C),this.info.render.frame++,te===!0&&ie.beginShadows();let G=p.state.shadowsArray;be.render(G,C,N),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let se=N.cameras;if(F.length>0)for(let fe=0,we=se.length;fe<we;fe++){let Te=se[fe];sf(W,F,C,Te)}Ke&&Oe.render(C);for(let fe=0,we=se.length;fe<we;fe++){let Te=se[fe];nf(m,C,Te,Te.viewport)}}else F.length>0&&sf(W,F,C,N),Ke&&Oe.render(C),nf(m,C,N);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(b,C,N),Et.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],te===!0&&ie.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Al(C,N,G,W){if(C.visible===!1)return;if(C.layers.test(N.layers)){if(C.isGroup)G=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(N);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){W&&Ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Le);let fe=Q.update(C),we=C.material;we.visible&&m.push(C,fe,we,G,Ye.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let fe=Q.update(C),we=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ye.copy(C.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ye.copy(fe.boundingSphere.center)),Ye.applyMatrix4(C.matrixWorld).applyMatrix4(Le)),Array.isArray(we)){let Te=fe.groups;for(let ke=0,qe=Te.length;ke<qe;ke++){let Se=Te[ke],ft=we[Se.materialIndex];ft&&ft.visible&&m.push(C,fe,ft,G,Ye.z,Se)}}else we.visible&&m.push(C,fe,we,G,Ye.z,null)}}let se=C.children;for(let fe=0,we=se.length;fe<we;fe++)Al(se[fe],N,G,W)}function nf(C,N,G,W){let F=C.opaque,se=C.transmissive,fe=C.transparent;p.setupLightsView(G),te===!0&&ie.setGlobalState(b.clippingPlanes,G),W&&Pe.viewport(L.copy(W)),F.length>0&&So(F,N,G),se.length>0&&So(se,N,G),fe.length>0&&So(fe,N,G),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function sf(C,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new kn(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?oo:jn,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let se=p.state.transmissionRenderTarget[W.id],fe=W.viewport||L;se.setSize(fe.z,fe.w);let we=b.getRenderTarget();b.setRenderTarget(se),b.getClearColor(k),X=b.getClearAlpha(),X<1&&b.setClearColor(16777215,.5),b.clear(),Ke&&Oe.render(G);let Te=b.toneMapping;b.toneMapping=li;let ke=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),te===!0&&ie.setGlobalState(b.clippingPlanes,W),So(C,G,W),P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se),it.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Se=0,ft=N.length;Se<ft;Se++){let At=N[Se],Ot=At.object,gn=At.geometry,gt=At.material,Ae=At.group;if(gt.side===Ft&&Ot.layers.test(W.layers)){let yi=gt.side;gt.side=ln,gt.needsUpdate=!0,rf(Ot,G,W,gn,gt,Ae),gt.side=yi,gt.needsUpdate=!0,qe=!0}}qe===!0&&(P.updateMultisampleRenderTarget(se),P.updateRenderTargetMipmap(se))}b.setRenderTarget(we),b.setClearColor(k,X),ke!==void 0&&(W.viewport=ke),b.toneMapping=Te}function So(C,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,se=C.length;F<se;F++){let fe=C[F],we=fe.object,Te=fe.geometry,ke=W===null?fe.material:W,qe=fe.group;we.layers.test(G.layers)&&rf(we,N,G,Te,ke,qe)}}function rf(C,N,G,W,F,se){C.onBeforeRender(b,N,G,W,F,se),C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),F.onBeforeRender(b,N,G,W,C,se),F.transparent===!0&&F.side===Ft&&F.forceSinglePass===!1?(F.side=ln,F.needsUpdate=!0,b.renderBufferDirect(G,N,W,F,C,se),F.side=Fn,F.needsUpdate=!0,b.renderBufferDirect(G,N,W,F,C,se),F.side=Ft):b.renderBufferDirect(G,N,W,F,C,se),C.onAfterRender(b,N,G,W,F,se)}function Eo(C,N,G){N.isScene!==!0&&(N=wt);let W=Ie.get(C),F=p.state.lights,se=p.state.shadowsArray,fe=F.state.version,we=Ee.getParameters(C,F.state,se,N,G),Te=Ee.getProgramCacheKey(we),ke=W.programs;W.environment=C.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(C.isMeshStandardMaterial?H:R).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?N.environmentRotation:C.envMapRotation,ke===void 0&&(C.addEventListener("dispose",We),ke=new Map,W.programs=ke);let qe=ke.get(Te);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===fe)return af(C,we),qe}else we.uniforms=Ee.getUniforms(C),C.onBeforeCompile(we,b),qe=Ee.acquireProgram(we,Te),ke.set(Te,qe),W.uniforms=we.uniforms;let Se=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Se.clippingPlanes=ie.uniform),af(C,we),W.needsLights=R0(C),W.lightsStateVersion=fe,W.needsLights&&(Se.ambientLightColor.value=F.state.ambient,Se.lightProbe.value=F.state.probe,Se.directionalLights.value=F.state.directional,Se.directionalLightShadows.value=F.state.directionalShadow,Se.spotLights.value=F.state.spot,Se.spotLightShadows.value=F.state.spotShadow,Se.rectAreaLights.value=F.state.rectArea,Se.ltc_1.value=F.state.rectAreaLTC1,Se.ltc_2.value=F.state.rectAreaLTC2,Se.pointLights.value=F.state.point,Se.pointLightShadows.value=F.state.pointShadow,Se.hemisphereLights.value=F.state.hemi,Se.directionalShadowMap.value=F.state.directionalShadowMap,Se.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Se.spotShadowMap.value=F.state.spotShadowMap,Se.spotLightMatrix.value=F.state.spotLightMatrix,Se.spotLightMap.value=F.state.spotLightMap,Se.pointShadowMap.value=F.state.pointShadowMap,Se.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=qe,W.uniformsList=null,qe}function of(C){if(C.uniformsList===null){let N=C.currentProgram.getUniforms();C.uniformsList=sr.seqWithValue(N.seq,C.uniforms)}return C.uniformsList}function af(C,N){let G=Ie.get(C);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function E0(C,N,G,W,F){N.isScene!==!0&&(N=wt),P.resetTextureUnits();let se=N.fog,fe=W.isMeshStandardMaterial?N.environment:null,we=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:hn,Te=(W.isMeshStandardMaterial?H:R).get(W.envMap||fe),ke=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Se=!!G.morphAttributes.position,ft=!!G.morphAttributes.normal,At=!!G.morphAttributes.color,Ot=li;W.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=b.toneMapping);let gn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=gn!==void 0?gn.length:0,Ae=Ie.get(W),yi=p.state.lights;if(te===!0&&(ge===!0||C!==w)){let On=C===w&&W.id===M;ie.setState(W,C,On)}let yt=!1;W.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==yi.state.version||Ae.outputColorSpace!==we||F.isBatchedMesh&&Ae.batching===!1||!F.isBatchedMesh&&Ae.batching===!0||F.isBatchedMesh&&Ae.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ae.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ae.instancing===!1||!F.isInstancedMesh&&Ae.instancing===!0||F.isSkinnedMesh&&Ae.skinning===!1||!F.isSkinnedMesh&&Ae.skinning===!0||F.isInstancedMesh&&Ae.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ae.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ae.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ae.instancingMorph===!1&&F.morphTexture!==null||Ae.envMap!==Te||W.fog===!0&&Ae.fog!==se||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==qe||Ae.morphTargets!==Se||Ae.morphNormals!==ft||Ae.morphColors!==At||Ae.toneMapping!==Ot||Ae.morphTargetsCount!==gt)&&(yt=!0):(yt=!0,Ae.__version=W.version);let Xn=Ae.currentProgram;yt===!0&&(Xn=Eo(W,N,F));let Os=!1,Tn=!1,Ar=!1,Ut=Xn.getUniforms(),ii=Ae.uniforms;if(Pe.useProgram(Xn.program)&&(Os=!0,Tn=!0,Ar=!0),W.id!==M&&(M=W.id,Tn=!0),Os||w!==C){Pe.buffers.depth.getReversed()?(le.copy(C.projectionMatrix),Km(le),jm(le),Ut.setValue(B,"projectionMatrix",le)):Ut.setValue(B,"projectionMatrix",C.projectionMatrix),Ut.setValue(B,"viewMatrix",C.matrixWorldInverse);let Hi=Ut.map.cameraPosition;Hi!==void 0&&Hi.setValue(B,Fe.setFromMatrixPosition(C.matrixWorld)),st.logarithmicDepthBuffer&&Ut.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ut.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Tn=!0,Ar=!0)}if(F.isSkinnedMesh){Ut.setOptional(B,F,"bindMatrix"),Ut.setOptional(B,F,"bindMatrixInverse");let On=F.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ut.setValue(B,"boneTexture",On.boneTexture,P))}F.isBatchedMesh&&(Ut.setOptional(B,F,"batchingTexture"),Ut.setValue(B,"batchingTexture",F._matricesTexture,P),Ut.setOptional(B,F,"batchingIdTexture"),Ut.setValue(B,"batchingIdTexture",F._indirectTexture,P),Ut.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Ut.setValue(B,"batchingColorTexture",F._colorsTexture,P));let Rr=G.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&Ne.update(F,G,Xn),(Tn||Ae.receiveShadow!==F.receiveShadow)&&(Ae.receiveShadow=F.receiveShadow,Ut.setValue(B,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ii.envMap.value=Te,ii.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(ii.envMapIntensity.value=N.environmentIntensity),Tn&&(Ut.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ae.needsLights&&A0(ii,Ar),se&&W.fog===!0&&he.refreshFogUniforms(ii,se),he.refreshMaterialUniforms(ii,W,V,j,p.state.transmissionRenderTarget[C.id]),sr.upload(B,of(Ae),ii,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(B,of(Ae),ii,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ut.setValue(B,"center",F.center),Ut.setValue(B,"modelViewMatrix",F.modelViewMatrix),Ut.setValue(B,"normalMatrix",F.normalMatrix),Ut.setValue(B,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let On=W.uniformsGroups;for(let Hi=0,Vi=On.length;Hi<Vi;Hi++){let lf=On[Hi];U.update(lf,Xn),U.bind(lf,Xn)}}return Xn}function A0(C,N){C.ambientLightColor.needsUpdate=N,C.lightProbe.needsUpdate=N,C.directionalLights.needsUpdate=N,C.directionalLightShadows.needsUpdate=N,C.pointLights.needsUpdate=N,C.pointLightShadows.needsUpdate=N,C.spotLights.needsUpdate=N,C.spotLightShadows.needsUpdate=N,C.rectAreaLights.needsUpdate=N,C.hemisphereLights.needsUpdate=N}function R0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,N,G){Ie.get(C.texture).__webglTexture=N,Ie.get(C.depthTexture).__webglTexture=G;let W=Ie.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,N){let G=Ie.get(C);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(C,N=0,G=0){E=C,_=N,S=G;let W=!0,F=null,se=!1,fe=!1;if(C){let Te=Ie.get(C);if(Te.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(Te.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Te.__hasExternalTextures)P.rebindTextures(C,Ie.get(C.texture).__webglTexture,Ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Se=C.depthTexture;if(Te.__boundDepthTexture!==Se){if(Se!==null&&Ie.has(Se)&&(C.width!==Se.image.width||C.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(fe=!0);let qe=Ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?F=qe[N][G]:F=qe[N],se=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?F=Ie.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?F=qe[G]:F=qe,L.copy(C.viewport),D.copy(C.scissor),O=C.scissorTest}else L.copy(Me).multiplyScalar(V).floor(),D.copy(Ue).multiplyScalar(V).floor(),O=$e;if(Pe.bindFramebuffer(B.FRAMEBUFFER,F)&&W&&Pe.drawBuffers(C,F),Pe.viewport(L),Pe.scissor(D),Pe.setScissorTest(O),se){let Te=Ie.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,Te.__webglTexture,G)}else if(fe){let Te=Ie.get(C.texture),ke=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,G||0,ke)}M=-1},this.readRenderTargetPixels=function(C,N,G,W,F,se,fe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&fe!==void 0&&(we=we[fe]),we){Pe.bindFramebuffer(B.FRAMEBUFFER,we);try{let Te=C.texture,ke=Te.format,qe=Te.type;if(!st.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=C.width-W&&G>=0&&G<=C.height-F&&B.readPixels(N,G,W,F,Ze.convert(ke),Ze.convert(qe),se)}finally{let Te=E!==null?Ie.get(E).__webglFramebuffer:null;Pe.bindFramebuffer(B.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(C,N,G,W,F,se,fe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&fe!==void 0&&(we=we[fe]),we){let Te=C.texture,ke=Te.format,qe=Te.type;if(!st.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=C.width-W&&G>=0&&G<=C.height-F){Pe.bindFramebuffer(B.FRAMEBUFFER,we);let Se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.bufferData(B.PIXEL_PACK_BUFFER,se.byteLength,B.STREAM_READ),B.readPixels(N,G,W,F,Ze.convert(ke),Ze.convert(qe),0);let ft=E!==null?Ie.get(E).__webglFramebuffer:null;Pe.bindFramebuffer(B.FRAMEBUFFER,ft);let At=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Jm(B,At,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,se),B.deleteBuffer(Se),B.deleteSync(At),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,N=null,G=0){C.isTexture!==!0&&(Vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,C=arguments[1]);let W=Math.pow(2,-G),F=Math.floor(C.image.width*W),se=Math.floor(C.image.height*W),fe=N!==null?N.x:0,we=N!==null?N.y:0;P.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,fe,we,F,se),Pe.unbindTexture()},this.copyTextureToTexture=function(C,N,G=null,W=null,F=0){C.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let se,fe,we,Te,ke,qe,Se,ft,At,Ot=C.isCompressedTexture?C.mipmaps[F]:C.image;G!==null?(se=G.max.x-G.min.x,fe=G.max.y-G.min.y,we=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,ke=G.min.y,qe=G.isBox3?G.min.z:0):(se=Ot.width,fe=Ot.height,we=Ot.depth||1,Te=0,ke=0,qe=0),W!==null?(Se=W.x,ft=W.y,At=W.z):(Se=0,ft=0,At=0);let gn=Ze.convert(N.format),gt=Ze.convert(N.type),Ae;N.isData3DTexture?(P.setTexture3D(N,0),Ae=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Ae=B.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Ae=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let yi=B.getParameter(B.UNPACK_ROW_LENGTH),yt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xn=B.getParameter(B.UNPACK_SKIP_PIXELS),Os=B.getParameter(B.UNPACK_SKIP_ROWS),Tn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ot.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ot.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Te),B.pixelStorei(B.UNPACK_SKIP_ROWS,ke),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qe);let Ar=C.isDataArrayTexture||C.isData3DTexture,Ut=N.isDataArrayTexture||N.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ii=Ie.get(C),Rr=Ie.get(N),On=Ie.get(ii.__renderTarget),Hi=Ie.get(Rr.__renderTarget);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,On.__webglFramebuffer),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Vi=0;Vi<we;Vi++)Ar&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(C).__webglTexture,F,qe+Vi),C.isDepthTexture?(Ut&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,F,At+Vi),B.blitFramebuffer(Te,ke,se,fe,Se,ft,se,fe,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ut?B.copyTexSubImage3D(Ae,F,Se,ft,At+Vi,Te,ke,se,fe):B.copyTexSubImage2D(Ae,F,Se,ft,At+Vi,Te,ke,se,fe);Pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ut?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Ae,F,Se,ft,At,se,fe,we,gn,gt,Ot.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,F,Se,ft,At,se,fe,we,gn,Ot.data):B.texSubImage3D(Ae,F,Se,ft,At,se,fe,we,gn,gt,Ot):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Se,ft,se,fe,gn,gt,Ot.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Se,ft,Ot.width,Ot.height,gn,Ot.data):B.texSubImage2D(B.TEXTURE_2D,F,Se,ft,se,fe,gn,gt,Ot);B.pixelStorei(B.UNPACK_ROW_LENGTH,yi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Os),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Tn),F===0&&N.generateMipmaps&&B.generateMipmap(Ae),Pe.unbindTexture()},this.copyTextureToTexture3D=function(C,N,G=null,W=null,F=0){return C.isTexture!==!0&&(Vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,C=arguments[2],N=arguments[3],F=arguments[4]||0),Vr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,N,G,W,F)},this.initRenderTarget=function(C){Ie.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){_=0,S=0,E=null,Pe.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var ji=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new I,eo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),i=Mt(i,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new De(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Td=new I,Sd=new mt,Ed=new mt,$b=new I,Ad=new ve,jo=new I,oc=new An,Rd=new ve,ac=new dr,Ma=class extends nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Af,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingBox.expandByPoint(jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jo),this.boundingSphere.expandByPoint(jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(i),e.ray.intersectsSphere(oc)!==!1&&(Rd.copy(i).invert(),ac.copy(e.ray).applyMatrix4(Rd),!(this.boundingBox!==null&&ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Sd.fromBufferAttribute(i.attributes.skinIndex,e),Ed.fromBufferAttribute(i.attributes.skinWeight,e),Td.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ed.getComponent(r);if(o!==0){let a=Sd.getComponent(r);Ad.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector($b.copy(Td).applyMatrix4(Ad),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},to=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},wa=class extends Qt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=cn,h=cn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cd=new ve,Yb=new ve,Ta=class s{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yb;Cd.multiplyMatrices(a,t[r]),Cd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wa(t,e,e,Nn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ci=class extends De{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new ve,Ld=new ve,ea=[],Id=new pn,Zb=new ve,Fr=new nt,kr=new An,Wt=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Id.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),kr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ks),Ld.multiplyMatrices(n,Ks),Fr.matrixWorld=Ld,Fr.raycast(e,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(i*this.count),i,this.count,Bh,Jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ts=class extends Rn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new I,Ea=new I,Pd=new ve,Br=new dr,ta=new An,lc=new I,Dd=new I,es=class extends Bt{constructor(e=new ut,t=new Ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Sa.fromBufferAttribute(t,i-1),Ea.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sa.distanceTo(Ea);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(i),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;Pd.copy(i).invert(),Br.copy(e.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),x=h.getX(y+1),v=na(this,e,Br,l,p,x);v&&t.push(v)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=na(this,e,Br,l,y,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=na(this,e,Br,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=na(this,e,Br,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function na(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Sa.fromBufferAttribute(o,i),Ea.fromBufferAttribute(o,r),t.distanceSqToSegment(Sa,Ea,lc,Dd)>n)return;lc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(lc);if(!(l<e.near||l>e.far))return{distance:l,point:Dd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Od=new I,Ud=new I,Aa=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Od.fromBufferAttribute(t,i),Ud.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Od.distanceTo(Ud);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},no=class extends Rn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nd=new ve,ph=new dr,ia=new An,sa=new I,hi=class extends Bt{constructor(e=new ut,t=new no){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;Nd.copy(i).invert(),ph.copy(e.ray).applyMatrix4(Nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);sa.fromBufferAttribute(u,m),Fd(sa,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)sa.fromBufferAttribute(u,g),Fd(sa,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fd(s,e,t,n,i,r,o){let a=ph.distanceSqToPoint(s);if(a<t){let l=new I;ph.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends Qt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new _e:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,i=[],r=[],o=[],a=new I,l=new ve;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Zt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},La=class extends Cn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mh=class extends La{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var ra=new I,cc=new qh,hc=new qh,uc=new qh,gh=class extends Cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ra.subVectors(i[0],i[1]).add(i[0]),c=ra);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ra.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),cc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),hc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),uc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),hc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),uc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(cc.calc(l),hc.calc(l),uc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function kd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Qb(s,e){let t=1-s;return t*t*e}function Jb(s,e){return 2*(1-s)*s*e}function Kb(s,e){return s*s*e}function $r(s,e,t,n){return Qb(s,e)+Jb(s,t)+Kb(s,n)}function jb(s,e){let t=1-s;return t*t*t*e}function ex(s,e){let t=1-s;return 3*t*t*s*e}function tx(s,e){return 3*(1-s)*s*s*e}function nx(s,e){return s*s*s*e}function Yr(s,e,t,n,i){return jb(s,e)+ex(s,t)+tx(s,n)+nx(s,i)}var yh=class extends Cn{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,i.x,r.x,o.x,a.x),Yr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vh=class extends Cn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,i.x,r.x,o.x,a.x),Yr(e,i.y,r.y,o.y,a.y),Yr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bh=class extends Cn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xh=class extends Cn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends Cn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set($r(e,i.x,r.x,o.x),$r(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Cn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set($r(e,i.x,r.x,o.x),$r(e,i.y,r.y,o.y),$r(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mh=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(kd(a,l.x,c.x,h.x,u.x),kd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new _e().fromArray(i))}return this}},ix=Object.freeze({__proto__:null,ArcCurve:mh,CatmullRomCurve3:gh,CubicBezierCurve:yh,CubicBezierCurve3:vh,EllipseCurve:La,LineCurve:bh,LineCurve3:xh,QuadraticBezierCurve:_h,QuadraticBezierCurve3:Ia,SplineCurve:Mh});var Ss=class s extends ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function x(){let b=new I,T=new I,_=0,S=(t-e)/n;for(let E=0;E<=r;E++){let M=[],w=E/r,L=w*(t-e)+e;for(let D=0;D<=i;D++){let O=D/i,k=O*l+a,X=Math.sin(k),q=Math.cos(k);T.x=L*X,T.y=-w*n+m,T.z=L*q,u.push(T.x,T.y,T.z),b.set(X,S,q).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-w),M.push(g++)}y.push(M)}for(let E=0;E<i;E++)for(let M=0;M<r;M++){let w=y[M][E],L=y[M+1][E],D=y[M+1][E+1],O=y[M][E+1];(e>0||M!==0)&&(h.push(w,L,O),_+=3),(t>0||M!==r-1)&&(h.push(L,D,O),_+=3)}c.addGroup(p,_,0),p+=_}function v(b){let T=g,_=new _e,S=new I,E=0,M=b===!0?e:t,w=b===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let L=g;for(let D=0;D<=i;D++){let k=D/i*l+a,X=Math.cos(k),q=Math.sin(k);S.x=M*q,S.y=m*w,S.z=M*X,u.push(S.x,S.y,S.z),f.push(0,w,0),_.x=X*.5+.5,_.y=q*.5*w+.5,d.push(_.x,_.y),g++}for(let D=0;D<i;D++){let O=T+D,k=L+D;b===!0?h.push(k,k+1,O):h.push(k+1,k,O),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Li=class s extends Ss{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wh=class s extends ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new I,b=new I,T=new I;for(let _=0;_<t.length;_+=3)d(t[_+0],v),d(t[_+1],b),d(t[_+2],T),l(v,b,T,x)}function l(x,v,b,T){let _=T+1,S=[];for(let E=0;E<=_;E++){S[E]=[];let M=x.clone().lerp(b,E/_),w=v.clone().lerp(b,E/_),L=_-E;for(let D=0;D<=L;D++)D===0&&E===_?S[E][D]=M:S[E][D]=M.clone().lerp(w,D/L)}for(let E=0;E<_;E++)for(let M=0;M<2*(_-E)-1;M++){let w=Math.floor(M/2);M%2===0?(f(S[E][w+1]),f(S[E+1][w]),f(S[E][w])):(f(S[E][w+1]),f(S[E+1][w+1]),f(S[E+1][w]))}}function c(x){let v=new I;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(x),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let x=new I;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let b=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(b,1-T)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let v=o[x+0],b=o[x+2],T=o[x+4],_=Math.max(v,b,T),S=Math.min(v,b,T);_>.9&&S<.1&&(v<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){let b=x*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){let x=new I,v=new I,b=new I,T=new I,_=new _e,S=new _e,E=new _e;for(let M=0,w=0;M<r.length;M+=9,w+=6){x.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),b.set(r[M+6],r[M+7],r[M+8]),_.set(o[w+0],o[w+1]),S.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),T.copy(x).add(v).add(b).divideScalar(3);let L=m(T);y(_,w+0,x,L),y(S,w+2,v,L),y(E,w+4,b,L)}}function y(x,v,b,T){T<0&&x.x===1&&(o[v]=x.x-1),b.x===0&&b.z===0&&(o[v]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var gr=class s extends wh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Es=class s extends ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let x=[],v=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let _=T/t;u.x=-e*Math.cos(i+_*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+_*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(_+b,1-v),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let v=h[p][x+1],b=h[p][x],T=h[p+1][x],_=h[p+1][x+1];(p!==0||o>0)&&d.push(v,b,_),(p!==n-1||l<Math.PI)&&d.push(b,T,_)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var io=class s extends ut{constructor(e=new Ia(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new _e,h=new I,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function y(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),x(),p()}function m(v){h=e.getPointAt(v/t,h);let b=o.normals[v],T=o.binormals[v];for(let _=0;_<=i;_++){let S=_/i*Math.PI*2,E=Math.sin(S),M=-Math.cos(S);l.x=M*b.x+E*T.x,l.y=M*b.y+E*T.y,l.z=M*b.z+E*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let b=1;b<=i;b++){let T=(i+1)*(v-1)+(b-1),_=(i+1)*v+(b-1),S=(i+1)*v+b,E=(i+1)*(v-1)+b;g.push(T,_,E),g.push(_,S,E)}}function x(){for(let v=0;v<=t;v++)for(let b=0;b<=i;b++)c.x=v/t,c.y=b/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ix[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var vn=class extends Rn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=np,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends vn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function oa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function sx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function rx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function dp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Th=class extends ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rf,endingEnd:Rf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cf:r=e,a=2*t-n;break;case Lf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cf:o=e,l=2*n-t;break;case Lf:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*y+.5*g,b=d*m-d*y;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+x*o[c+T]+v*o[l+T]+b*o[u+T];return r}},Sh=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Eh=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&sx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ur;var ns=class extends Bn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=hr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Bn{};Pa.prototype.ValueTypeName="color";var Ii=class extends Bn{};Ii.prototype.ValueTypeName="number";var Ah=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pi=class extends Bn{InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=hr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Bn{};Di.prototype.ValueTypeName="vector";var Da=class{constructor(e="",t=-1,n=[],i=wm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ax(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=rx(l);l=Bd(l,1,h),c=Bd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ii(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,y){if(d.length!==0){let m=[],p=[];dp(d,m,p,g),m.length!==0&&y.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let v=f[g];m.push(v.time),p.push(v.morphTarget===y?1:0)}i.push(new Ii(".morphTargetInfluence["+y+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Di,d+".position",f,"pos",i),n(Pi,d+".quaternion",f,"rot",i),n(Di,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ox(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return Pa;case"quaternion":return Pi;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ax(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ox(s.type);if(s.times===void 0){let t=[],n=[];dp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Rh=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},lx=new Rh,Oi=class{constructor(e){this.manager=e!==void 0?e:lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi={},Ch=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends Oi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(wi[e]!==void 0){wi[e].push({onLoad:t,onProgress:n,onError:i});return}wi[e]=[],wi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=wi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:v,value:b})=>{if(v)p.close();else{y+=b.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let _=0,S=h.length;_<S;_++){let E=h[_];E.onProgress&&E.onProgress(T)}p.enqueue(b),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Ch(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Qi.add(e,c);let h=wi[e];delete wi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete wi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Lh=class extends Oi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Jr("img");function l(){h(),Qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Oa=class extends Oi{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,o=new Lh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},yr=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fc=new ve,Hd=new I,Vd=new I,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ih=class extends ro{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Na=class extends yr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zd=new ve,Hr=new I,dc=new I,Ph=class extends ro{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hr),dc.copy(n.position),dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(dc),n.updateMatrixWorld(),i.makeTranslation(-Hr.x,-Hr.y,-Hr.z),zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},Fa=class extends yr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dh=class extends ro{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ka=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(e,l),r.manager.itemStart(e)}};var Xh="\\[\\]\\.:\\/",cx=new RegExp("["+Xh+"]","g"),$h="[^"+Xh+"]",hx="[^"+Xh.replace("\\.","")+"]",ux=/((?:WC+[\/:])*)/.source.replace("WC",$h),fx=/(WCOD+)?/.source.replace("WCOD",hx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),mx=new RegExp("^"+ux+fx+dx+px+"$"),gx=["material","materials","bones","map"],Oh=class{constructor(e,t,n){let i=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Oh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var pp="/match-viewer/dominus-rocketdraft-lite.DQIITMJY.glb";var mp="/match-viewer/fennec-rocketdraft-lite.CBZZH6OP.glb";var gp="";var yp="/match-viewer/octane-rocketdraft-lite.ALLXD3NJ.glb";var vp=`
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
`,xx=`
uniform float uShape; // 0: gaussian, 1: a lamp (bright plateau, soft edge)
uniform float uFloorFade; // halo: height over which it fades in from the floor
varying vec2 vUv;
varying vec3 vC;
varying float vH;
void main() {
  float r = length(vUv);
  float g = exp(-r * r * 4.5);
  float lamp = (1.0 - smoothstep(0.35, 1.0, r)) * 0.75 + exp(-r * r * 9.0) * 0.5;
  float a = mix(g, lamp, uShape) * (1.0 - smoothstep(0.82, 1.0, r));
  if (uFloorFade > 0.0) a *= smoothstep(0.0, uFloorFade, vH);
  gl_FragColor = vec4(vC * a, 1.0);
}
`,_x=new ve().makeScale(0,0,0),tn=class{constructor(e,t){A(this,"mesh");A(this,"max");A(this,"n",0);A(this,"m",new ve);A(this,"c",new re);this.max=e,this.mesh=new Wt(new en(2,2),new dt({vertexShader:t.cut?`#define CUT
${t.cut.glsl}
${vp}`:vp,fragmentShader:xx,uniforms:{uBillboard:{value:t.billboard?1:0},uShape:{value:t.shape??0},uFloorFade:{value:t.floorFade??0},...t.cut?.uniforms??{}},transparent:!0,depthWrite:!1,blending:jt}),e);for(let n=0;n<e;n++)this.mesh.setColorAt(n,this.c.setRGB(0,0,0)),this.mesh.setMatrixAt(n,_x);this.mesh.frustumCulled=!1,this.mesh.renderOrder=t.order??7,this.mesh.instanceMatrix.setUsage(at),this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,r,o,a){this.n>=this.max||i<=0||r+o+a<=.002||(this.m.makeScale(i,i,i).setPosition(e,t,n),this.mesh.setMatrixAt(this.n,this.m),this.mesh.setColorAt(this.n,this.c.setRGB(r,o,a)),this.n++)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}};function Ga(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ut,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=bp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function bp(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new De(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let y=h.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Yh(s,e){if(e===tp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ao||e===Ha){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===ao)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Wa=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(e);o=ss.resolveURL(c,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new so(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tp){try{o[et.KHR_BINARY_GLTF]=new gu(e)}catch(u){i&&i(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new wu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new jh;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new yu(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new vu;break;case et.KHR_MESH_QUANTIZATION:o[u]=new bu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Mx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kh=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new As(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fa(h),c.distance=u;break;case"spot":c=new Na(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},jh=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let i=[];e.color=new re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}},eu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new re().setRGB(a[0],a[1],a[2],hn),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new re().setRGB(a[0],a[1],a[2],hn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},fu=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},du=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},pu=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},mu=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let y=new ve,m=new I,p=new zt,x=new I(1,1,1),v=new Wt(g.geometry,g.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,y.compose(m,p,x));for(let b in l)if(b==="_COLOR_0"){let T=l[b];v.instanceColor=new Ci(T.array,T.itemSize,T.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);Bt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Tp="glTF",lo=12,xp={JSON:1313821514,BIN:5130562},gu=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lo,r=new DataView(e,lo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===xp.JSON){let c=new Uint8Array(e,lo+o,a);this.content=n.decode(c)}else if(l===xp.BIN){let c=lo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=_u[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=_u[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=br[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let y=d.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(d)},a,c,hn,f)})})}},vu=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bu=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},qa=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,y=g-c,m=-2*d+3*f,p=d-f,x=1-m,v=p-f+u;for(let b=0;b!==a;b++){let T=o[y+b+a],_=o[y+b+l]*h,S=o[g+b+a],E=o[g+b]*h;r[b]=x*T+v*_+m*S+p*E}return r}},wx=new zt,xu=class extends qa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return wx.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},br={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_p={9728:cn,9729:Kt,9984:Uh,9985:Gr,9986:js,9987:oi},Mp={33071:Ei,33648:Zr,10497:Ms},Zh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tx={CUBICSPLINE:void 0,LINEAR:ur,STEP:hr},Qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),s.DefaultMaterial}function Rs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ex(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ax(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rx(s){let e,t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=s.indices+":"+Jh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Jh(s.targets[n]);return e}function Jh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Mu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lx=new ve,wu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Mx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Oa(this.options.manager):this.textureLoader=new ka(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Rs(r,a,i),Ui(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Zh[i.type],a=br[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new De(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Zh[i.type],c=br[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(x);v||(y=new c(a,p*d,i.count*d/h),v=new jr(y,d/h),t.cache.add(x,v)),m=new eo(v,l,f%d/h,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),m=new De(y,l,g);if(i.sparse!==void 0){let p=Zh.SCALAR,x=br[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,T=new x(o[1],v,i.sparse.count*p),_=new c(o[2],b,i.sparse.count*l);a!==null&&(m=new De(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,E=T.length;S<E;S++){let M=T[S];if(m.setX(M,_[S*l]),l>=2&&m.setY(M,_[S*l+1]),l>=3&&m.setZ(M,_[S*l+2]),l>=4&&m.setW(M,_[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=_p[f.magFilter]||Kt,h.minFilter=_p[f.minFilter]||oi,h.wrapS=Mp[f.wrapS]||Ms,h.wrapT=Mp[f.wrapT]||Ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==Kt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new Qt(y);m.needsUpdate=!0,f(m)}),t.load(ss.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ui(u,o),u.userData.mimeType=o.mimeType||Cx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new no,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ts,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let u=i[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],hn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Lt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let h=r.alphaMode||Qh.OPAQUE;if(h===Qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let u=r.emissiveFactor;a.emissive=new re().setRGB(u[0],u[1],u[2],hn)}return r.emissiveTexture!==void 0&&o!==St&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rs(i,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Rx(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=wp(new ut,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Sx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let y=h[d],m=o[d],p,x=c[d];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ma(y,x):new nt(y,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Vn.TRIANGLE_STRIP?p.geometry=Yh(p.geometry,Ha):m.mode===Vn.TRIANGLE_FAN&&(p.geometry=Yh(p.geometry,ao));else if(m.mode===Vn.LINES)p=new Aa(y,x);else if(m.mode===Vn.LINE_STRIP)p=new es(y,x);else if(m.mode===Vn.LINE_LOOP)p=new Ra(y,x);else if(m.mode===Vn.POINTS)p=new hi(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ax(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ui(p,r),m.extensions&&Rs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Rs(i,u[0],r),u[0];let f=new Nt;r.extensions&&Rs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(sp.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ve;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ta(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],y=d.target,m=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let x=0,v=f.length;x<v;x++){let b=f[x],T=d[x],_=g[x],S=y[x],E=m[x];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let M=n._createAnimationTracks(b,T,_,S,E);if(M)for(let w=0;w<M.length;w++)p.push(M[w])}return new Da(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Lx)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new to:c.length>1?h=new Nt:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ui(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let u=new ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Nt;n.name&&(r.name=i.createUniqueName(n.name)),Ui(r,n),n.extensions&&Rs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof Rn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];rs[r.path]===rs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(rs[r.path]){case rs.weights:c=Ii;break;case rs.rotation:c=Pi;break;case rs.position:case rs.scale:c=Di;break;default:n.itemSize===1?c=Ii:c=Di;break}let h=i.interpolation!==void 0?Tx[i.interpolation]:ur,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+rs[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Mu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pi?xu:qa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ix(s,e,t){let n=e.attributes,i=new pn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=Mu(br[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=Mu(br[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wp(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=_u[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return tt.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Ui(s,e),Ix(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ex(s,e.targets,t):s})}var Je={xMin:-.65,xMax:.65,yMin:.02,yMax:.94,zMin:-1.14,zMax:1.16},de={top:{u0:.02,u1:.49,v0:.05,v1:.9},sidePosX:{u0:.53,u1:.98,v0:.04,v1:.23},sideNegX:{u0:.53,u1:.98,v0:.27,v1:.46},front:{u0:.58,u1:.93,v0:.51,v1:.72},rear:{u0:.58,u1:.93,v0:.76,v1:.97}};function z(s,e,t){let n=(s-Je.xMin)/(Je.xMax-Je.xMin),i=(e-Je.zMin)/(Je.zMax-Je.zMin),r=de.top;return[(r.u0+n*(r.u1-r.u0))*t,(r.v0+i*(r.v1-r.v0))*t]}function $(s,e,t,n){let i=(e-Je.zMin)/(Je.zMax-Je.zMin),r=(Je.yMax-t)/(Je.yMax-Je.yMin),o=s==="pos"?de.sidePosX:de.sideNegX,a=s==="pos"?1-i:i;return[(o.u0+a*(o.u1-o.u0))*n,(o.v0+r*(o.v1-o.v0))*n]}function kt(s,e,t){let n=(s-Je.xMin)/(Je.xMax-Je.xMin),i=(Je.yMax-e)/(Je.yMax-Je.yMin),r=de.front;return[(r.u0+n*(r.u1-r.u0))*t,(r.v0+i*(r.v1-r.v0))*t]}function lt(s,e,t){let n=(s-Je.xMin)/(Je.xMax-Je.xMin),i=(Je.yMax-e)/(Je.yMax-Je.yMin),r=de.rear;return[(r.u0+(1-n)*(r.u1-r.u0))*t,(r.v0+i*(r.v1-r.v0))*t]}var un={hood:{centerX:0,centerZ:.67,maxWidthWorld:.44,maxLengthWorld:.44},door:{centerZ:.06,centerY:.425,maxLengthWorld:.46,maxHeightWorld:.26}};var Sp=new Map;function Px(s){let e=Sp.get(s);if(e)return e;let t=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>n(i),i.onerror=()=>n(null),i.src=s});return Sp.set(s,t),t}function Xa(s){let e=s.replace("#","").trim(),t=e.length===3?e.split("").map(i=>i+i).join(""):e.padEnd(6,"0").slice(0,6),n=parseInt(t,16);return[n>>16&255,n>>8&255,n&255]}function ei(s,e,t){let[n,i,r]=Xa(s),[o,a,l]=Xa(e),c=Math.round(n+(o-n)*t),h=Math.round(i+(a-i)*t),u=Math.round(r+(l-r)*t);return`rgb(${c}, ${h}, ${u})`}function $a(s,e){let[t,n,i]=Xa(s);return`rgba(${t}, ${n}, ${i}, ${e})`}function ze(s,e,t,n){let i=t*.012;s.save(),s.beginPath(),s.rect(e.u0*t-i,e.v0*t-i,(e.u1-e.u0)*t+i*2,(e.v1-e.v0)*t+i*2),s.clip(),n(),s.restore()}function Ve(s,e){if(!(e.length<3)){s.beginPath(),s.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)s.lineTo(e[t][0],e[t][1]);s.closePath(),s.fill()}}function os(s,e,t=!1){if(!(e.length<2)){s.beginPath(),s.moveTo(e[0][0],e[0][1]);for(let n=1;n<e.length;n++)s.lineTo(e[n][0],e[n][1]);t&&s.closePath(),s.stroke()}}function Dx(s,e,t,n){s.fillStyle=n,ze(s,de.top,e,()=>{for(let i of[-1,1]){let[r,o]=z(i*.032,Je.zMin,e),[a,l]=z(i*.165,Je.zMax,e);s.fillRect(Math.min(r,a),o,Math.abs(a-r),l-o);let[c]=z(i*.195,Je.zMin,e),[h]=z(i*.222,Je.zMax,e);s.fillRect(Math.min(c,h),o,Math.abs(h-c),l-o)}});for(let[i,r]of[[de.front,kt],[de.rear,lt]])ze(s,i,e,()=>{for(let o of[-1,1]){let[a,l]=r(o*.032,Je.yMax,e),[c,h]=r(o*.165,Je.yMin,e);s.fillRect(Math.min(a,c),l,Math.abs(c-a),h-l)}});for(let i of["pos","neg"]){let r=i==="pos"?de.sidePosX:de.sideNegX;ze(s,r,e,()=>{let[o,a]=$(i,Je.zMax,.255,e),[l,c]=$(i,Je.zMin,.185,e);s.fillRect(Math.min(o,l),a,Math.abs(l-o),c-a);let[,h]=$(i,Je.zMax,.282,e),[,u]=$(i,Je.zMin,.268,e);s.fillRect(Math.min(o,l),h,Math.abs(l-o),u-h)})}}function Ox(s,e,t,n){let i=ei(n,"#FFFFFF",.18);ze(s,de.top,e,()=>{s.strokeStyle=n,s.lineWidth=e*.011;for(let r of[-1,1])os(s,[z(r*.245,1.09,e),z(r*.245,.3,e)]),os(s,[z(r*.555,1.04,e),z(r*.555,-.98,e)]);s.fillStyle=n,Ve(s,[z(-.44,-.82,e),z(.44,-.82,e),z(.44,-1.06,e),z(-.44,-1.06,e)]),s.fillStyle=t,Ve(s,[z(-.36,-.86,e),z(.36,-.86,e),z(.36,-.92,e),z(-.36,-.92,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;ze(s,o,e,()=>{s.fillStyle=n,Ve(s,[$(r,1.12,.245,e),$(r,-1.08,.275,e),$(r,-1.08,.08,e),$(r,1.12,.08,e)]),Ve(s,[$(r,1.12,.525,e),$(r,-1.08,.585,e),$(r,-1.08,.545,e),$(r,1.12,.495,e)]),s.fillStyle=i,Ve(s,[$(r,1.12,.492,e),$(r,-1.08,.542,e),$(r,-1.08,.528,e),$(r,1.12,.478,e)])})}ze(s,de.front,e,()=>{s.fillStyle=n;let[r,o]=kt(-.62,.365,e),[a,l]=kt(.62,.325,e);s.fillRect(r,o,a-r,l-o)}),ze(s,de.rear,e,()=>{s.fillStyle=n;let[r,o]=lt(.62,.36,e),[a,l]=lt(-.62,.28,e);s.fillRect(r,o,a-r,l-o)})}function Ux(s,e,t,n){ze(s,de.top,e,()=>{let[,i]=z(0,Je.zMin,e),[,r]=z(0,Je.zMax,e),o=s.createLinearGradient(0,r,0,i);o.addColorStop(0,t),o.addColorStop(.32,t),o.addColorStop(.86,n),o.addColorStop(1,n),s.fillStyle=o,s.fillRect(0,0,e,e)});for(let i of["pos","neg"]){let r=i==="pos"?de.sidePosX:de.sideNegX;ze(s,r,e,()=>{let[o]=$(i,Je.zMax,.5,e),[a]=$(i,Je.zMin,.5,e),l=s.createLinearGradient(o,0,a,0);l.addColorStop(0,t),l.addColorStop(.32,t),l.addColorStop(.86,n),l.addColorStop(1,n),s.fillStyle=l,s.fillRect(0,0,e,e);let[,c]=$(i,0,.85,e),[,h]=$(i,0,.12,e),u=s.createLinearGradient(0,c,0,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.7,"rgba(0,0,0,0)"),u.addColorStop(1,$a(n,.45)),s.fillStyle=u,s.fillRect(0,0,e,e)})}ze(s,de.rear,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e)})}function Nx(s,e,t,n){let i=ei(n,"#F4F2EA",.25);ze(s,de.top,e,()=>{s.fillStyle=n,Ve(s,[z(-.62,-1.14,e),z(.62,-1.14,e),z(.62,-.35,e),z(0,-.52,e),z(-.62,-.35,e)]);for(let r of[-1,1])Ve(s,[z(r*.34,1.12,e),z(r*.62,1.12,e),z(r*.62,.72,e),z(r*.44,.42,e),z(r*.34,.56,e)]),s.fillStyle=i,Ve(s,[z(r*.29,1.12,e),z(r*.325,1.12,e),z(r*.42,.44,e),z(r*.385,.48,e)]),s.fillStyle=n;s.fillStyle=i,Ve(s,[z(-.56,-.26,e),z(0,-.43,e),z(.56,-.26,e),z(.56,-.31,e),z(0,-.48,e),z(-.56,-.31,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;ze(s,o,e,()=>{s.fillStyle=n,Ve(s,[$(r,-.26,.1,e),$(r,-1.14,.1,e),$(r,-1.14,.96,e),$(r,-.58,.96,e)]),s.fillStyle=i,Ve(s,[$(r,-.17,.1,e),$(r,-.22,.1,e),$(r,-.54,.96,e),$(r,-.49,.96,e)]),s.fillStyle=n,Ve(s,[$(r,1.14,.1,e),$(r,.36,.1,e),$(r,.52,.35,e),$(r,1.14,.38,e)]),Ve(s,[$(r,.4,.195,e),$(r,-.35,.195,e),$(r,-.35,.1,e),$(r,.4,.1,e)])})}ze(s,de.front,e,()=>{s.fillStyle=n;for(let r of[-1,1])Ve(s,[kt(r*.34,.56,e),kt(r*.62,.56,e),kt(r*.62,.25,e),kt(r*.42,.25,e)])}),ze(s,de.rear,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e),s.fillStyle=t;let[r,o]=lt(.42,.385,e),[a,l]=lt(-.42,.345,e);s.fillRect(r,o,a-r,l-o)})}function Fx(s,e,t,n){let i=ei(t,"#FFFFFF",.35);ze(s,de.top,e,()=>{s.fillStyle=n,Ve(s,[z(-.65,-1.14,e),z(.65,-1.14,e),z(.65,.45,e),z(-.65,-.25,e)]),s.fillStyle=i,Ve(s,[z(-.65,-.17,e),z(.65,.53,e),z(.65,.46,e),z(-.65,-.24,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;ze(s,o,e,()=>{s.fillStyle=n;let a=r==="pos"?.32:-.18,l=r==="pos"?-.12:-.58;Ve(s,[$(r,l,.08,e),$(r,-1.14,.08,e),$(r,-1.14,.92,e),$(r,a,.92,e)]),s.fillStyle=i,Ve(s,[$(r,l+.07,.08,e),$(r,l,.08,e),$(r,a,.92,e),$(r,a+.07,.92,e)])})}ze(s,de.rear,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e)})}function kx(s,e,t,n){let[i,r,o]=Xa(n),l=(.299*i+.587*r+.114*o)/255<.28?ei(n,"#CBD5E1",.22):ei(n,"#FFFFFF",.26);ze(s,de.top,e,()=>{for(let[c,h]of[[l,0],[n,.042]]){s.fillStyle=c;for(let u of[-1,1])Ve(s,[z(u*0,1.14,e),z(u*.62,1.14,e),z(u*.6,.66+h,e),z(u*.45,.86+h,e),z(u*.36,.44+h*1.4,e),z(u*.22,.78+h,e),z(u*.08,.36+h*1.6,e),z(u*0,.74+h,e)])}});for(let c of["pos","neg"]){let h=c==="pos"?de.sidePosX:de.sideNegX;ze(s,h,e,()=>{for(let[u,f]of[[l,0],[n,.065]])s.fillStyle=u,Ve(s,[$(c,1.14,.56,e),$(c,1.14,.12,e),$(c,.32+f,.14,e),$(c,.52+f,.24,e),$(c,-.24+f*1.6,.24,e),$(c,.14+f,.34,e),$(c,-.42+f*1.8,.4,e),$(c,.18+f,.46,e),$(c,-.1+f*1.4,.54,e)])})}ze(s,de.front,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e)})}function Bx(s,e,t,n){let i=(r,o,a,l,c,h)=>{let u=c*1.5,f=c*Math.sqrt(3),d=0;for(let g=r-c;g<r+a+c;g+=u,d++){let y=d%2*(f*.5);for(let m=o-c;m<o+l+c;m+=f){let p=g,x=m+y,v=h(p,x);if(v<=.06)continue;let b=c*(.42+.46*Math.min(1,v));s.fillStyle=$a(n,Math.min(.95,.25+v*.78)),s.beginPath();for(let T=0;T<6;T++){let _=Math.PI/3*T,S=p+b*Math.cos(_),E=x+b*Math.sin(_);T===0?s.moveTo(S,E):s.lineTo(S,E)}s.closePath(),s.fill()}}};ze(s,de.top,e,()=>{let r=de.top,o=r.u0*e,a=r.v0*e,l=(r.u1-r.u0)*e,c=(r.v1-r.v0)*e;i(o,a,l,c,e*.017,(h,u)=>{let f=(u-a)/c,d=Math.abs((h-(o+l*.5))/(l*.5)),g=Math.max(0,1-f*1.55),y=Math.max(0,(d-.52)*1.7)*(1-f*.4);return Math.max(g,y)})});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;ze(s,o,e,()=>{let a=o.u0*e,l=o.v0*e,c=(o.u1-o.u0)*e,h=(o.v1-o.v0)*e;i(a,l,c,h,e*.014,(u,f)=>{let d=(u-a)/c,g=r==="pos"?d:1-d,y=(f-l)/h;return Math.max(0,g*1.15-.25)+Math.max(0,y-.65)*.9})})}ze(s,de.rear,e,()=>{s.fillStyle=$a(n,.85),s.fillRect(0,0,e,e)})}function Hx(s,e,t,n){let i=ei(n,"#FFFFFF",.32),r=ei(t,"#000000",.28);ze(s,de.top,e,()=>{s.fillStyle=n,Ve(s,[z(-.64,-1.14,e),z(.18,-1.14,e),z(-.14,-.35,e),z(-.46,.34,e),z(-.64,.34,e)]);for(let o of[-1,1])s.fillStyle=n,Ve(s,[z(o*.3,1.14,e),z(o*.64,1.14,e),z(o*.64,.36,e),z(o*.46,.56,e),z(o*.48,.78,e),z(o*.34,.92,e)]),s.fillStyle=i,Ve(s,[z(o*.25,1.14,e),z(o*.285,1.14,e),z(o*.44,.52,e),z(o*.405,.55,e)]);s.fillStyle=i,Ve(s,[z(.24,-1.14,e),z(.32,-1.14,e),z(-.08,-.26,e),z(-.16,-.26,e)])});for(let o of["pos","neg"]){let a=o==="pos"?de.sidePosX:de.sideNegX;ze(s,a,e,()=>{s.fillStyle=r,Ve(s,[$(o,1.14,.08,e),$(o,-1.14,.08,e),$(o,-1.14,.44,e),$(o,.78,.16,e)]),s.fillStyle=n,Ve(s,[$(o,1.06,.14,e),$(o,.64,.36,e),$(o,.48,.25,e),$(o,.04,.48,e),$(o,-.14,.36,e),$(o,-.68,.68,e),$(o,-1.14,.58,e),$(o,-1.14,.24,e),$(o,-.58,.38,e),$(o,-.2,.18,e),$(o,.34,.14,e)]),s.strokeStyle=i,s.lineWidth=Math.max(2,e*.0085),os(s,[$(o,1.1,.21,e),$(o,.65,.43,e),$(o,.48,.32,e),$(o,.04,.55,e),$(o,-.14,.43,e),$(o,-.68,.75,e),$(o,-1.14,.65,e)])})}ze(s,de.front,e,()=>{s.fillStyle=n,Ve(s,[kt(-.65,.34,e),kt(.18,.12,e),kt(-.65,.02,e)])}),ze(s,de.rear,e,()=>{s.fillStyle=n,Ve(s,[lt(-.65,.94,e),lt(.24,.94,e),lt(-.22,.02,e),lt(-.65,.02,e)]),s.fillStyle=i,Ve(s,[lt(.24,.94,e),lt(.32,.94,e),lt(-.14,.02,e),lt(-.22,.02,e)])})}function Vx(s,e,t,n){let i=ei(n,"#FFFFFF",.32);ze(s,de.top,e,()=>{for(let r of[-1,1])s.fillStyle=n,Ve(s,[z(r*.32,1.14,e),z(r*.56,1.14,e),z(r*.62,.68,e),z(r*.56,.14,e),z(r*.44,-.54,e),z(r*.62,-1.14,e),z(r*.34,-1.14,e),z(r*.28,-.52,e),z(r*.4,.14,e),z(r*.45,.68,e)]),s.strokeStyle=i,s.lineWidth=Math.max(2,e*.008),os(s,[z(r*.26,1.14,e),z(r*.39,.68,e),z(r*.34,.14,e),z(r*.22,-.52,e),z(r*.28,-1.14,e)]);s.fillStyle=n,Ve(s,[z(-.42,-.82,e),z(0,-.94,e),z(.42,-.82,e),z(.42,-1.04,e),z(0,-1.14,e),z(-.42,-1.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;ze(s,o,e,()=>{s.fillStyle=n,Ve(s,[$(r,1.14,.46,e),$(r,.56,.34,e),$(r,.02,.26,e),$(r,-.48,.36,e),$(r,-1.14,.72,e),$(r,-1.14,.52,e),$(r,-.5,.2,e),$(r,.04,.13,e),$(r,.6,.21,e),$(r,1.14,.31,e)]),s.strokeStyle=i,s.lineWidth=Math.max(2,e*.0075),os(s,[$(r,1.14,.51,e),$(r,.56,.39,e),$(r,.02,.31,e),$(r,-.48,.42,e),$(r,-1.14,.78,e)]),s.fillStyle=n,Ve(s,[$(r,1.14,.16,e),$(r,-1.14,.26,e),$(r,-1.14,.08,e),$(r,1.14,.08,e)])})}ze(s,de.front,e,()=>{s.fillStyle=n;let[r,o]=kt(-.65,.44,e),[a,l]=kt(.65,.33,e);s.fillRect(r,o,a-r,l-o),s.fillStyle=i;let[,c]=kt(-.65,.48,e);s.fillRect(r,c,a-r,Math.max(2,o-c))}),ze(s,de.rear,e,()=>{s.fillStyle=n;let[r,o]=lt(.65,.56,e),[a,l]=lt(-.65,.36,e);s.fillRect(r,o,a-r,l-o),s.fillStyle=i;let[,c]=lt(.65,.61,e);s.fillRect(r,c,a-r,Math.max(2,o-c))})}function zx(s,e,t,n){let i=ei(n,"#FFFFFF",.28);ze(s,de.top,e,()=>{for(let r of[-1,1])s.fillStyle=n,Ve(s,[z(r*.04,1.14,e),z(r*.62,1.14,e),z(r*.62,.56,e),z(r*.4,.82,e),z(r*.52,.3,e),z(r*.32,.62,e),z(r*.24,.96,e)]),s.fillStyle=i,Ve(s,[z(r*.16,1.1,e),z(r*.36,.94,e),z(r*.44,.54,e),z(r*.33,.78,e)]),s.fillStyle=n,Ve(s,[z(r*.62,-.34,e),z(r*.62,-1.14,e),z(r*.12,-1.14,e),z(r*.34,-.76,e),z(r*.16,-.52,e),z(r*.42,-.58,e)]);s.fillStyle=n,Ve(s,[z(0,.34,e),z(.16,.04,e),z(0,-.26,e),z(-.16,.04,e)]),s.fillStyle=i,Ve(s,[z(0,.22,e),z(.075,.04,e),z(0,-.14,e),z(-.075,.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;ze(s,o,e,()=>{s.fillStyle=n,Ve(s,[$(r,-1.14,.68,e),$(r,-.18,.62,e),$(r,-.46,.46,e),$(r,.62,.34,e),$(r,.18,.24,e),$(r,.88,.14,e),$(r,-1.14,.1,e)]),s.fillStyle=i,Ve(s,[$(r,-.92,.56,e),$(r,-.44,.52,e),$(r,-.64,.42,e),$(r,.24,.32,e),$(r,-.12,.25,e),$(r,-.92,.3,e)]),s.fillStyle=n,Ve(s,[$(r,1.14,.54,e),$(r,.56,.52,e),$(r,.82,.4,e),$(r,.42,.36,e),$(r,1.14,.24,e)])})}ze(s,de.front,e,()=>{s.fillStyle=n,Ve(s,[kt(-.62,.58,e),kt(0,.26,e),kt(.62,.58,e),kt(.62,.34,e),kt(0,.12,e),kt(-.62,.34,e)])}),ze(s,de.rear,e,()=>{s.fillStyle=n,Ve(s,[lt(.62,.72,e),lt(0,.36,e),lt(-.62,.72,e),lt(-.62,.08,e),lt(.62,.08,e)]),s.fillStyle=i,Ve(s,[lt(.46,.56,e),lt(0,.28,e),lt(-.46,.56,e),lt(-.46,.46,e),lt(0,.18,e),lt(.46,.46,e)])})}function Gx(s,e,t,n){let i=ei(t,"#060911",.78),r=n,o=ei(n,"#FFFFFF",.48);s.fillStyle=i,s.fillRect(0,0,e,e);let a=(l,c=1,h=!1)=>{let u=()=>{s.beginPath(),s.moveTo(l[0][0],l[0][1]);for(let f=1;f<l.length;f++)s.lineTo(l[f][0],l[f][1]);h&&s.closePath(),s.stroke()};s.save(),s.lineCap="round",s.lineJoin="round",s.strokeStyle=$a(r,.45),s.shadowColor=r,s.shadowBlur=e*.016*c,s.lineWidth=Math.max(3.5,e*.014*c),u(),s.shadowBlur=e*.008*c,s.strokeStyle=r,s.lineWidth=Math.max(2.2,e*.0085*c),u(),s.shadowBlur=0,s.strokeStyle=o,s.lineWidth=Math.max(1.2,e*.0036*c),u(),s.restore()};ze(s,de.top,e,()=>{for(let l of[-1,1])a([z(l*.56,1.08,e),z(l*.56,-1.06,e)],1.1),a([z(l*.25,1.1,e),z(l*.34,.68,e),z(l*.27,.3,e)],.95);a([z(-.56,1.08,e),z(.56,1.08,e)],1.05),a([z(-.46,.3,e),z(.46,.3,e)],.9),a([z(-.36,.18,e),z(.36,.18,e),z(.38,-.58,e),z(-.38,-.58,e)],.9,!0),a([z(-.54,-.76,e),z(0,-.92,e),z(.54,-.76,e)],1.05),a([z(-.56,-1.06,e),z(.56,-1.06,e)],1.05)});for(let l of["pos","neg"]){let c=l==="pos"?de.sidePosX:de.sideNegX;ze(s,c,e,()=>{a([$(l,1.12,.48,e),$(l,.34,.54,e),$(l,-.36,.62,e),$(l,-1.12,.6,e)],1.05),a([$(l,1.12,.16,e),$(l,-1.12,.18,e)],1.05),a([$(l,.38,.54,e),$(l,.48,.17,e)],.85),a([$(l,-.34,.61,e),$(l,-.24,.18,e)],.85),a([$(l,-.58,.62,e),$(l,-.96,.24,e)],.85)})}ze(s,de.front,e,()=>{a([kt(-.54,.5,e),kt(.54,.5,e),kt(.54,.16,e),kt(-.54,.16,e)],1,!0)}),ze(s,de.rear,e,()=>{a([lt(.54,.62,e),lt(-.54,.62,e),lt(-.54,.16,e),lt(.54,.16,e)],1,!0),a([lt(.42,.38,e),lt(-.42,.38,e)],.85)})}function Ep(s,e,t,n,i,r){let o=e.naturalWidth||e.width||256,a=e.naturalHeight||e.height||256,l=Math.min(i/o,r/a),c=o*l,h=a*l;s.save(),s.shadowColor="rgba(0, 0, 0, 0.35)",s.shadowBlur=i*.06,s.shadowOffsetY=r*.02,s.drawImage(e,t-c*.5,n-h*.5,c,h),s.restore()}function Wx(s,e){s.save(),s.strokeStyle="rgba(255, 255, 255, 0.45)",s.fillStyle="rgba(255, 255, 255, 0.85)",s.lineWidth=Math.max(1,e*.002),s.font=`bold ${Math.round(e*.018)}px monospace`;let t=[["TOP (HOOD + ROOF)",de.top],["SIDE +X (RIGHT)",de.sidePosX],["SIDE -X (LEFT)",de.sideNegX],["FRONT",de.front],["REAR",de.rear]];for(let[n,i]of t){let r=i.u0*e,o=i.v0*e,a=(i.u1-i.u0)*e,l=(i.v1-i.v0)*e;s.strokeRect(r,o,a,l),s.fillText(n,r+6,o+e*.022)}s.restore()}async function Ap(s,e){let t=s.textureSize??1024,n=e??document.createElement("canvas");(n.width!==t||n.height!==t)&&(n.width=t,n.height=t);let i=n.getContext("2d");if(!i)return n;let{primaryColor:r,secondaryColor:o,decal:a,teamLogoUrl:l,teamLogoPlacement:c="hood_and_doors",teamLogoScale:h=1,rocketdraftTexture:u=!0,showUvGuides:f=!1}=s;switch(i.clearRect(0,0,t,t),i.fillStyle=r,i.fillRect(0,0,t,t),a){case"stripes":Dx(i,t,r,o);break;case"hardline":Ox(i,t,r,o);break;case"ombre":Ux(i,t,r,o);break;case"rocketdraft":Nx(i,t,r,o);break;case"esports_split":Fx(i,t,r,o);break;case"flames":kx(i,t,r,o);break;case"hex":Bx(i,t,r,o);break;case"dune_racer":Hx(i,t,r,o);break;case"yorebands":Vx(i,t,r,o);break;case"shisa":zx(i,t,r,o);break;case"huntress":Gx(i,t,r,o);break;default:break}if(u){i.save();let d=t*.0155;i.lineWidth=Math.max(1.2,t*.0042),i.strokeStyle="rgba(255, 255, 255, 0.075)";for(let g=-t;g<t*2;g+=d)i.beginPath(),i.moveTo(g,0),i.lineTo(g+t,t),i.stroke();i.strokeStyle="rgba(0, 0, 0, 0.045)",i.lineWidth=Math.max(1,t*.0022);for(let g=-t+d*.5;g<t*2;g+=d)i.beginPath(),i.moveTo(g,0),i.lineTo(g+t,t),i.stroke();i.restore()}if(i.save(),s.ballPlates)ze(i,de.top,t,()=>{let d=t/1024,g=[598,682,790,874];for(let y of g){let m=y*d;i.strokeStyle="rgba(20, 26, 36, 0.24)",i.lineWidth=Math.max(1.5,3*d),i.beginPath(),i.moveTo(20*d,m),i.lineTo(500*d,m),i.stroke(),i.strokeStyle="rgba(255, 255, 255, 0.16)",i.beginPath(),i.moveTo(20*d,m+3.2*d),i.lineTo(500*d,m+3.2*d),i.stroke(),i.fillStyle="rgba(20, 26, 36, 0.30)";for(let p=72;p<=460;p+=64)i.fillRect((p-6)*d,(y-5)*d,4*d,10*d),i.fillRect((p+2)*d,(y-5)*d,4*d,10*d)}i.strokeStyle="rgba(20, 26, 36, 0.14)",i.lineWidth=Math.max(1.2,2.2*d);for(let y of[130,200,322,392])i.beginPath(),i.moveTo(y*d,510*d),i.lineTo(y*d,940*d),i.stroke()});else{i.strokeStyle="rgba(0, 0, 0, 0.14)",i.lineWidth=Math.max(1.2,t*.0022),ze(i,de.top,t,()=>{os(i,[z(-.46,1.05,t),z(-.46,.28,t),z(.46,.28,t),z(.46,1.05,t)])});for(let d of["pos","neg"]){let g=d==="pos"?de.sidePosX:de.sideNegX;ze(i,g,t,()=>{os(i,[$(d,.31,.56,t),$(d,.31,.16,t)]),os(i,[$(d,-.32,.58,t),$(d,-.32,.16,t)])})}}if(i.restore(),l&&c!=="none"){let d=await Px(l);if(d){let g=Math.max(.45,Math.min(1.5,h));if((c==="hood_and_doors"||c==="hood_only")&&ze(i,de.top,t,()=>{let[y,m]=z(un.hood.centerX,un.hood.centerZ,t),[p,x]=z(-un.hood.maxWidthWorld*.5,0,t),[v,b]=z(un.hood.maxWidthWorld*.5,un.hood.maxLengthWorld,t);Ep(i,d,y,m,Math.abs(v-p)*g,Math.abs(b-x)*g)}),c==="hood_and_doors"||c==="doors_only")for(let y of["pos","neg"]){let m=y==="pos"?de.sidePosX:de.sideNegX;ze(i,m,t,()=>{let[p,x]=$(y,un.door.centerZ,un.door.centerY,t),[v,b]=$(y,un.door.centerZ-un.door.maxLengthWorld*.5,un.door.centerY+un.door.maxHeightWorld*.5,t),[T,_]=$(y,un.door.centerZ+un.door.maxLengthWorld*.5,un.door.centerY-un.door.maxHeightWorld*.5,t);Ep(i,d,p,x,Math.abs(T-v)*g,Math.abs(_-b)*g)})}}}return f&&Wx(i,t),n}var qx=new Set(["HeadlightGlow","TaillightGlow","BoostGlow"]);function Xx(s,e){let t=s.getAttribute("position").count,n=new Float32Array(t*3);for(let i=0;i<t;i++)n[i*3]=e.r,n[i*3+1]=e.g,n[i*3+2]=e.b;s.setAttribute("color",new De(n,3))}function Rp(s,e){for(let t of Object.keys(s.attributes))e.includes(t)||s.deleteAttribute(t)}async function Ya(s){let t=(await new Wa().loadAsync(s)).scene;t.updateMatrixWorld(!0);let n=[],i=[],r=[],o=null;t.traverse(u=>{let f=u;if(!f.isMesh)return;let d=f.material,g=f.geometry.clone();if(g.applyMatrix4(f.matrixWorld),d.name==="BodyPaint"){Rp(g,["position","normal","uv"]),n.push(g);return}Rp(g,["position","normal"]);let y=qx.has(d.name);Xx(g,y?d.emissive:d.color),(y?r:i).push(g),d.name==="BoostGlow"&&(g.computeBoundingBox(),o=(o??new pn).union(g.boundingBox))});let[a,l,c]=[n,i,r].map(u=>Ga(u,!1));if(!a||!l||!c)throw new Error(`Kit model ${s}: could not merge`);let h=new pn;for(let u of[a,l,c])u.computeBoundingBox(),h.union(u.boundingBox);return{paint:a,lit:l,glow:c,box:h,vents:o}}function Za(s,e){for(let t of[s.paint,s.lit,s.glow])t.applyMatrix4(e);s.box.applyMatrix4(e),s.vents?.applyMatrix4(e)}function Cp(s){return[s.paint,s.lit,s.glow].reduce((e,t)=>e+(t.index?t.index.count/3:t.getAttribute("position").count/3),0)}function Qa(s,e){let t=s.textureSize??512,n=document.createElement("canvas");n.width=n.height=t;let i=new Ca(n);return i.flipY=!1,i.colorSpace=Lt,i.anisotropy=4,Ap({...s,textureSize:t},n).then(()=>{i.needsUpdate=!0,e()}),i}function Ja(){return new vn({vertexColors:!0,roughness:.48,metalness:.35})}function Lp(){return new St({vertexColors:!0,toneMapped:!1})}function Ip(s,e,t,n,i,r,o,a,l,c){let h=Math.cos(i),u=Math.sin(i),f=Math.cos(r),d=Math.sin(r),g=Math.cos(o),y=Math.sin(o),m=h*f,p=-u*g-h*d*y,x=u*y-h*d*g,v=u*f,b=h*g-u*d*y,T=-h*y-u*d*g,_=d,S=f*y,E=f*g;s.set(-p*a,x*l,m*c,e,-S*a,E*l,_*c,n,-b*a,T*l,v*c,t,0,0,0,1)}function Pp(s,e,t,n,i,r,o){let a=Math.cos(i),l=Math.sin(i);s.set(l*r,0,a*o,e,0,1,0,n,-a*r,0,l*o,t,0,0,0,1)}var Tu=225,Su=17.5,Ka=["fennec","octane","dominus"],$x={fennec:1,octane:1,dominus:127.93/118.01},xr=new ve().makeScale(0,0,0),Yx=Lo,ja=class{constructor(e){A(this,"group",new Nt);A(this,"ready",!1);A(this,"triangles",0);A(this,"model");A(this,"version",0);A(this,"bodies",Ka.map(()=>null));A(this,"bodyOf",new Uint8Array(6));A(this,"paintMats",[]);A(this,"trimMat",Ja());A(this,"glowMat",Lp());A(this,"flameOuter");A(this,"flameCore");A(this,"halos",new tn(6,{billboard:!0,shape:0,floorFade:30,order:9}));A(this,"tip",new I);A(this,"m",new ve);A(this,"local",new ve);A(this,"w",new ve);A(this,"loaded");this.model=e;let t=new Li(1,1,12,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),n=()=>new St({color:16777215,transparent:!0,opacity:.9,blending:jt,depthWrite:!1,toneMapped:!1});this.flameOuter=new Wt(t,n(),6),this.flameCore=new Wt(t,n(),6);let i=new re("#ffa51f"),r=new re("#fff1c2");for(let l=0;l<6;l++)this.flameOuter.setColorAt(l,i),this.flameCore.setColorAt(l,r),this.flameOuter.setMatrixAt(l,xr),this.flameCore.setMatrixAt(l,xr);for(let l of[this.flameOuter,this.flameCore])l.frustumCulled=!1,l.renderOrder=8,l.instanceMatrix.setUsage(at),this.group.add(l);this.group.add(this.halos.mesh);for(let l=0;l<2;l++){let c=Qa({primaryColor:Rt[l],secondaryColor:Yx[l],decal:"rocketdraft",textureSize:512},()=>this.version++);this.paintMats.push(new vn({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.28,roughness:.36,metalness:.18,envMapIntensity:.85}))}let o={fennec:e==="full"?gp:mp,octane:yp,dominus:pp},a=Ka.length;this.loaded=Promise.allSettled(Ka.map((l,c)=>this.load(l,o[l]).then(h=>{this.bodies[c]=h,this.applyVisibility(),l==="fennec"&&(this.triangles=h.triangles),--a===0&&(this.ready=!0),this.version++}))).then(()=>{})}showAll(e){if(!e){this.applyVisibility();return}for(let t of this.bodies)t&&(t.group.visible=!0)}setTeams(e){for(let t=0;t<6;t++){let n=e[t<3?0:1].players[t%3]?.car??"fennec";this.bodyOf[t]=Math.max(0,Ka.indexOf(n))}this.applyVisibility(),this.version++}applyVisibility(){this.bodies.forEach((e,t)=>{e&&(e.group.visible=this.bodyOf.includes(t))})}async load(e,t){let n=await Ya(t),i=n.box.clone(),r=Tu*$x[e]/(i.max.z-i.min.z);Za(n,new ve().makeTranslation(0,-Su,0).multiply(new ve().makeScale(r,r,r)).multiply(new ve().makeTranslation(0,-i.min.y,-(i.min.z+i.max.z)/2)));let o=new I(0,30,n.box.min.z+8);n.vents&&(n.vents.getCenter(o),o.z=n.vents.min.z);let a=new Nt,l=this.paintMats.map(f=>new Wt(n.paint,f,3)),c=new Wt(n.lit,this.trimMat,6),h=new Wt(n.glow,this.glowMat,6),u=[...l,c,h];for(let f of u){f.frustumCulled=!1,f.instanceMatrix.setUsage(at);for(let d=0;d<f.count;d++)f.setMatrixAt(d,xr);f.renderOrder=2,a.add(f)}return this.group.add(a),{group:a,paint:l,trim:c,glow:h,all:u,vent:o,triangles:Cp(n)}}update(e,t,n,i,r){let o=this.m;this.halos.begin();for(let a=0;a<6;a++){let l=3+a*8,c=e[l+7]|0,h=a<3?0:1,u=a%3,f=this.bodyOf[a],d=!(c&4);d&&Ip(o,e[l],e[l+1],e[l+2]+i,e[l+3],e[l+4],e[l+5],n,n,n);for(let y=0;y<this.bodies.length;y++){let m=this.bodies[y];if(!m||!m.group.visible)continue;let p=d&&y===f?o:xr;m.paint[h].setMatrixAt(u,p),m.trim.setMatrixAt(a,p),m.glow.setMatrixAt(a,p)}let g=this.bodies[f]?.vent;if(d&&g&&c&1){let y=r?1:.86+.14*Math.sin(t*53+a*1.9)*Math.sin(t*31+a);this.local.makeScale(15,15,95*y).setPosition(g.x,g.y,g.z+2),this.flameOuter.setMatrixAt(a,this.w.multiplyMatrices(o,this.local)),this.local.makeScale(8,8,58*y).setPosition(g.x,g.y,g.z+2),this.flameCore.setMatrixAt(a,this.w.multiplyMatrices(o,this.local)),this.tip.set(g.x,g.y,g.z-22).applyMatrix4(o);let m=.55*y;this.halos.add(this.tip.x,this.tip.y,this.tip.z,95*n,1*m,.68*m,.22*m)}else this.flameOuter.setMatrixAt(a,xr),this.flameCore.setMatrixAt(a,xr)}for(let a of this.bodies)if(a)for(let l of a.all)l.instanceMatrix.needsUpdate=!0;this.halos.end(),this.flameOuter.instanceMatrix.needsUpdate=!0,this.flameCore.instanceMatrix.needsUpdate=!0}};var Dp={trees:0,treeColors:[],lamps:0,lampColor:"#000000",towers:!1},Op=Ro,Eu=[{name:"Night Stadium",decals:0,floor:{base:"#1b3322",mow:1,mowK:.055,check:1024,grain:.45,hex:1,hexScale:236,paint:1.35,zone:"#121a16",stone:"#59606a",accent:"#c9a25a",line:"#c6d4c6",pool:[1,1.03,1.06],ramp:"#5b6470",rampStyle:0,rampLine:.6},wall:"#9ab4e0",ground:{pattern:1,a:"#161b22",b:"#10141a",apron:"#232a34",far:"#070a11",spill:.15,ring:0},stands:{layout:"ring",tiers:[[2300,.62],[2500,.72]],seat:"#1a1f29",crowd:["#232935","#3b4352","#646d7d"],fill:.8,teamShare:.22,fascia:"#0d1117",struct:"#161b23",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.65,tifo:!1},props:Dp,haze:{colors:Op,k:.35,field:0},light:{sky:"#c9d6ff",ground:"#0b1020",hemi:1.05,key:"#fff1e0",keyI:2,rim:"#7aa5ff",rimI:.7,env:.55},post:{lift:[.98,.99,1.02]}},{name:"Arc Dome",decals:1,floor:{base:"#1f4a33",mow:0,mowK:0,check:1024,grain:.35,hex:1.1,hexScale:236,paint:1.35,zone:"#15301f",stone:"#7d8c86",accent:"#f2e6c8",line:"#d8e8dc",pool:[1.1,1.08,1.02],ramp:"#c9d2dc",rampStyle:0,rampLine:.85},wall:"#eaf4ff",ground:{pattern:7,a:"#b9b4a6",b:"#a7a293",apron:"#cfcabd",far:"#9fb8c6",spill:0,ring:0,sun:1,day:1},stands:{layout:"ends",tiers:[[2300,.62],[2300,.72]],seat:"#aeb5bf",crowd:["#5a4a4a","#8a7a6a","#c8b8a0"],fill:.86,teamShare:.34,hue:.5,fascia:"#eef0f3",struct:"#c6ccd4",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.98,tifo:!1},props:{trees:90,treeColors:["#3f8a3a","#4c9a43","#5aa84c","#367d3a"],lamps:0,lampColor:"#000000",towers:!1,lit:1.15,swoops:!0},haze:{colors:["#fff6e0","#fff6e0"],k:.25,field:0},light:{sky:"#cfe4ff",ground:"#3a4a30",hemi:1.45,key:"#fff6e6",keyI:2.8,rim:"#bfe0ff",rimI:.7,env:.75},post:{threshold:.97,knee:.2,bloom:.25,contrast:1.02,lift:[1,1,1.01],gain:[1.01,1,.99],vignette:.15}},{name:"Downtown",decals:1,floor:{base:"#284a2c",mow:1,mowK:.07,check:1024,grain:.45,hex:.3,hexScale:236,paint:1.3,zone:"#1a2a1c",stone:"#6c6f74",accent:"#e8c49a",line:"#d6dccf",pool:[1.1,1,.94],ramp:"#5d626c",rampStyle:0,rampLine:1},wall:"#e8c2a8",ground:{pattern:8,a:"#2c2c31",b:"#232328",apron:"#4a4848",far:"#2a1c26",spill:.3,ring:0},stands:{layout:"ends",from:4e3,tiers:[[1500,.5]],seat:"#2b2e35",crowd:["#2c3038","#56545a","#9a8f86"],fill:.78,teamShare:.3,fascia:"#1c1d22",struct:"#2a2b31",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.85,tifo:!1},props:{trees:0,treeColors:[],lamps:20,lampColor:"#ffb469",towers:!1,lit:.8,city:!0},haze:{colors:["#ff9a68","#ff9a68"],k:.45,field:.2},light:{sky:"#d6b4d4",ground:"#24161c",hemi:1.2,key:"#ffc79c",keyI:2.3,rim:"#8fb0ff",rimI:.65,env:.55},post:{lift:[.99,.98,1.02],gain:[1.02,1,.97]}},{name:"Park",decals:3,floor:{base:"#2f5328",mow:1,mowK:.075,check:820,grain:.55,hex:.25,hexScale:236,paint:1.05,zone:"#2b2f31",stone:"#857b6c",accent:"#d9b36a",line:"#e6e0cc",pool:[1.14,1.02,.86],ramp:"#8a7a68",rampStyle:1,rampLine:0},wall:"#f0d2b0",ground:{pattern:2,a:"#6b5a4a",b:"#5a4a3d",apron:"#7a6856",far:"#2a1e2c",spill:0,ring:0,sun:1},stands:{layout:"sides",tiers:[[1500,.5]],seat:"#5a3b2c",crowd:["#3a3236","#6a5a58","#b09a84"],fill:.72,teamShare:.3,fascia:"#8a7560",struct:"#6e5c4a",ledTeam:!1,led:["#ffc27a","#ffc27a"],lit:.95,tifo:!1},props:{trees:44,treeColors:["#2f4a26","#3a5a2c","#44632f","#2a4224"],lamps:18,lampColor:"#ffc27a",towers:!1,lit:.85,arcades:!0},haze:{colors:["#ffb070","#ffb070"],k:.4,field:.2},light:{sky:"#c8b8e0",ground:"#2c2018",hemi:1.25,key:"#ffc68e",keyI:2.5,rim:"#ff9a64",rimI:.7,env:.55},post:{lift:[.99,.98,1.01],gain:[1.02,1,.97]}},{name:"Temple",decals:4,floor:{base:"#1d372e",mow:0,mowK:0,check:1024,grain:.5,hex:.9,hexScale:560,paint:1.45,zone:"#1b1a25",stone:"#968898",accent:"#f0c48a",line:"#f0e4f0",pool:[1.12,.96,1.07],ramp:"#8a7486",rampStyle:2,rampLine:.7},wall:"#e6a6d8",ground:{pattern:6,a:"#3c2c3e",b:"#2e2232",apron:"#4c3a4c",far:"#160a16",spill:.2,ring:0},stands:{layout:"sides",tiers:[[1900,.55],[1600,.68]],seat:"#5a1e2a",crowd:["#2e2234","#55405a","#8a6f8e"],fill:.72,teamShare:.22,fascia:"#2e2230",struct:"#3a2c3c",ledTeam:!1,led:["#ffb07a","#ff8fb8"],lit:.85,tifo:!1},props:{trees:110,treeColors:["#e08fc0","#eda6cf","#d27cb2","#f5c2dc"],lamps:22,lampColor:"#ffb07a",towers:!0},haze:{colors:["#ff8fc8","#ff9ad0"],k:.55,field:.55},light:{sky:"#ffc4e4",ground:"#26102a",hemi:1.15,key:"#ffcadc",keyI:1.9,rim:"#e59bff",rimI:.9,env:.5},post:{lift:[1,.98,1.02],gain:[1.01,1,.99]}},{name:"Neon District",decals:5,floor:{base:"#25282e",mow:4,mowK:0,check:1024,grain:1,hex:.15,hexScale:236,paint:1.4,zone:"#1c1f25",stone:"#40444b",accent:"#d9782a",line:"#c9d2e0",pool:[.95,1,1.12],ramp:"#3a3f48",rampStyle:0,rampLine:1},wall:"#a08cff",ground:{pattern:3,a:"#17191e",b:"#101216",apron:"#24272d",far:"#07080c",spill:.3,ring:0},stands:{layout:"ring",tiers:[[2e3,.78],[2200,.88]],seat:"#151922",crowd:["#1d2230","#363d52","#5d6680"],fill:.78,teamShare:.25,fascia:"#0c0e13",struct:"#12151c",ledTeam:!1,led:["#38c8ff","#e04aa0"],lit:.6,tifo:!1},props:{trees:0,treeColors:[],lamps:16,lampColor:"#7fd8ff",towers:!1},haze:{colors:["#5a6cff","#ff4fa8"],k:.45,field:.4},light:{sky:"#b8c4ff",ground:"#120a1e",hemi:1,key:"#e8ecff",keyI:1.7,rim:"#ff5fb0",rimI:.5,env:.55},post:{bloom:.5,lift:[.99,.98,1.02]}},{name:"Grand Stadium",decals:6,floor:{base:"#33602d",mow:3,mowK:.075,check:1024,grain:.5,hex:.4,hexScale:236,paint:1.4,zone:"#1e2a1a",stone:"#6a7078",accent:"#f0cc72",line:"#eef3e8",pool:[1.08,1.08,1.08],ramp:"#7d8794",rampStyle:0,rampLine:1},wall:"#d0e0ff",ground:{pattern:1,a:"#1c2029",b:"#171a22",apron:"#2c323d",far:"#06080e",spill:.5,ring:1},stands:{layout:"ring",tiers:[[2100,.52],[2200,.64]],seat:"#161a22",crowd:["#1e2330","#3a4050","#6e6c68"],fill:.92,teamShare:.4,fascia:"#0b0d12",struct:"#151920",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.78,tifo:!0,show:1},props:{...Dp,lampColor:"#eef4ff",lit:.9,pillars:!0,arms:!0,canopy:!0},haze:{colors:Op,k:1.1,field:1},light:{sky:"#e8f0ff",ground:"#232a1c",hemi:1.35,key:"#fff8ec",keyI:2.5,rim:"#a8c8ff",rimI:.85,env:.7},post:{bloom:.48,lift:[.98,.99,1.02]}}],Up=Eu.map(s=>s.name);function el(s){let e=Eu.length;return Eu[(Math.floor(s)%e+e)%e]}var uo=me.sideX,Qe=me.backY,tl=me.cornerSum-me.backY,nl=me.cornerSum-me.sideX,di=me.ceiling,xn=me.goalHalfW,fo=me.goalH,_r=me.goalDepth,Cs=256,as=640,Ni=80,il=560,Vp=268,Au=5,co=300,sl=48,Np=xn+Ni-sl,Zx=40,Fp=fo+sl*.5,Ru=8,mn=Cs,ho=8,kp=di-mn+mn*Math.PI/2;function Qx(){let s=(e,t,n)=>({x:e,y:t,r:n});return[s(-tl,-Qe,as),s(-xn,-Qe,Ni),s(-xn,-Qe-_r,il),s(xn,-Qe-_r,il),s(xn,-Qe,Ni),s(tl,-Qe,as),s(uo,-nl,as),s(uo,nl,as),s(tl,Qe,as),s(xn,Qe,Ni),s(xn,Qe+_r,il),s(-xn,Qe+_r,il),s(-xn,Qe,Ni),s(-tl,Qe,as),s(-uo,nl,as),s(-uo,-nl,as)]}function Jx(){let s=Qx(),e=s.length,t=[],n=(i,r,o,a)=>{let l=t[t.length-1],c=l?l.u+Math.hypot(i-l.x,r-l.y):0;t.push({x:i,y:r,nx:o,ny:a,u:c,goal:Math.abs(r)>Qe+1})};for(let i=0;i<e;i++){let r=s[(i+e-1)%e],o=s[i],a=s[(i+1)%e],l=o.x-r.x,c=o.y-r.y,h=Math.hypot(l,c);l/=h,c/=h;let u=a.x-o.x,f=a.y-o.y,d=Math.hypot(u,f);u/=d,f/=d;let g=Math.atan2(l*f-c*u,l*u+c*f),y=Math.sign(g),m=o.r*Math.tan(Math.abs(g)/2),p=-c,x=l,v=o.x-l*m,b=o.y-c*m,T=v+y*p*o.r,_=b+y*x*o.r,S=Math.max(2,Math.round(Math.abs(g)/(Math.PI/2)*10));for(let E=0;E<=S;E++){let M=E/S*g,w=Math.cos(M)*p-Math.sin(M)*x,L=Math.sin(M)*p+Math.cos(M)*x;n(T-y*w*o.r,_-y*L*o.r,w,L)}}return t}var rl=class{constructor(){A(this,"pos",[]);A(this,"nor",[]);A(this,"extra",[]);A(this,"idx",[])}v(e,t,n,i,r,o,a=0){return this.pos.push(e,n,t),this.nor.push(i,o,r),this.extra.push(a),this.pos.length/3-1}tri(e,t,n){let i=this.pos,r=i[t*3]-i[e*3],o=i[t*3+1]-i[e*3+1],a=i[t*3+2]-i[e*3+2],l=i[n*3]-i[e*3],c=i[n*3+1]-i[e*3+1],h=i[n*3+2]-i[e*3+2],u=o*h-a*c,f=a*l-r*h,d=r*c-o*l,g=this.nor;(g[e*3]+g[t*3]+g[n*3])*u+(g[e*3+1]+g[t*3+1]+g[n*3+1])*f+(g[e*3+2]+g[t*3+2]+g[n*3+2])*d>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}quad(e,t,n,i){this.tri(e,t,n),this.tri(e,n,i)}geometry(e){let t=new ut;return t.setAttribute("position",new He(this.pos,3)),t.setAttribute("normal",new He(this.nor,3)),e&&t.setAttribute(e,new He(this.extra,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},je=s=>s.toFixed(1),Ls=`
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
  return max(max(P.x - (${je(uo)} - i), P.y - (${je(Qe)} - i)), (P.x + P.y - (${je(me.cornerSum)} - i * 1.41421)) * 0.70711);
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
`,Kx=`
varying vec3 vP;
varying vec3 vN;
void main() {
  vP = position;
  vN = normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,jx=`
uniform vec3 uBase;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
uniform vec3 uLine;
uniform vec3 uZone;
uniform vec3 uStone;
uniform vec3 uAccent;
uniform vec3 uRamp;
uniform vec3 uPool;
uniform float uTheme;
uniform float uMow;
uniform float uMowK;
uniform float uCheck;
uniform float uGrain;
uniform float uHex;
uniform float uHexScale;
uniform float uPaint;
uniform float uRampStyle;
uniform float uRampLine;
uniform vec3 uKey;
uniform vec3 uSheen;
varying vec3 vP;
varying vec3 vN;
${Ls}
void main() {
  vec2 w = vP.xz; // world x (across), y (along)
  float up = clamp(vN.y, 0.0, 1.0);
  float isFlat = step(0.999, up);
  float ax = abs(w.x);
  float ay = abs(w.y);
  float inField = step(ay, ${je(Qe)});
  // Each half is its team's, split clean at the halfway line.
  float sfw = max(fwidth(w.y), 1.0);
  float side = smoothstep(-sfw, sfw, w.y);
  vec3 team = mix(uTeam0, uTeam1, side);
  float asphalt = step(3.5, uMow);
  float r = length(w);

  // The turf (or asphalt): its patches, its mowing. Paint goes on top.
  vec3 col = uBase;
  float n1 = vnoise(w / 1500.0);
  float n2 = vnoise(w / 420.0 + 17.0);
  col *= 1.0 + uGrain * ((n1 - 0.5) * 0.16 + (n2 - 0.5) * 0.08);
  float mowC = 0.5;
  if (uMow > 0.5 && uMow < 1.5) {
    float ma = stripes(w.x + uCheck, 2.0 * uCheck, 0.5);
    float mb = stripes(w.y, 2.0 * uCheck, 0.5);
    mowC = ma + mb - 2.0 * ma * mb;
  } else if (uMow > 1.5 && uMow < 2.5) {
    mowC = stripes(w.y + 512.0, 1024.0, 0.5);
  } else if (uMow > 2.5 && uMow < 3.5) {
    mowC = stripes(r + 350.0, 1400.0, 0.5);
  }
  col *= 1.0 + uMowK * (mowC - 0.5) * 2.0;
  if (asphalt > 0.5) {
    // Asphalt: grit, stains, the seams between slabs.
    float gfw = fwidth(w.x / 90.0);
    col *= 0.92 + 0.16 * mix(0.5, vnoise(w / 90.0 + 3.0), 1.0 - smoothstep(0.06, 0.2, gfw));
    col *= 1.0 - 0.22 * smoothstep(0.5, 0.8, vnoise(w / 800.0 + 9.0));
    col *= 1.0 - 0.25 * grid(w + 683.0, 1365.0) * isFlat;
  }
  // Each half faintly in its defending team's colour, a touch stronger toward the goal.
  col = mix(col, team, 0.03 + 0.03 * smoothstep(1200.0, 5000.0, ay));

  // Decals: one of the layouts (uTheme). Each adds to fills (team colour), team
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
  vec2 g = vec2(w.x, ay - ${je(Qe)}); // from the goal's centre
  float rg = length(g);
  if (uTheme < 0.5) {
    // Night stadium: a striped team zone in front of each goal, a solid goal box
    // with chevrons, a split centre disc with spokes, long team lines, dashed lanes.
    float zone = sdRoundBox(vec2(w.x, ay - ${je(Qe-1050)}), vec2(3000.0, 900.0), 120.0);
    float box = sdRoundBox(vec2(w.x, ay - ${je(Qe-560)}), vec2(1150.0, 560.0), 60.0);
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
    float lanes = step(800.0, ay) * step(ay, ${je(Qe-2050)});
    lineT += 0.8 * lanes * (band(ax - 1250.0, 7.0) + band(ax - 2350.0, 7.0) + band(ax - 3350.0, 7.0));
    lineG += lanes * band(ax - 1800.0, 8.0) * stripes(ay, 260.0, 0.55);
    lineG += band(rg - 3350.0, 8.0) * step(ax, 2900.0) * step(ay, ${je(Qe-1950)});
  } else if (uTheme < 1.5) {
    // Arc dome: a striped half-circle round each goal, chevron lanes pointing into
    // the centre, a split centre disc, a dashed oval, dashed corner lines,
    // team curves along the sides.
    float semi = fill(rg - 1900.0);
    fillA += semi * (1.0 - fill(rg - 1150.0)) * stripes(ay - 0.9 * ax, 300.0, 0.5);
    lineT += band(rg - 1960.0, 12.0) * (1.0 - step(ax, 430.0));
    lineG += band(rg - 1150.0, 10.0);
    float lane = step(1000.0, ay) * step(ay, ${je(Qe-1960)});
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
  } else if (uTheme < 2.5) {
    // Coliseum: grey hex plates with a wide team rim: an end zone at each goal (a shield
    // stepping down from the corners to a flat front, a rounded notch for the goal), a bay
    // along each side wall per half, a four-lobed hub; a thin light team spine with diamonds
    // under its two pads, a grey halfway band; translucent team bars framed by a thin line.
    float e1 = dot(P - vec2(380.0, 3560.0), vec2(120.0, -680.0)) / 690.5;
    float e2 = dot(P - vec2(1060.0, 3680.0), vec2(930.0, -970.0)) / 1343.8;
    float endD = max(max(ax - 2030.0, 3560.0 - ay), max(e1, e2));
    endD = max(endD, -sdRoundBox(vec2(w.x, ay - ${je(Qe)}), vec2(930.0, 590.0), 220.0));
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
  } else if (uTheme < 3.5) {
    // Park: paved paths, team-tinted and edged in the team's colour with a darker verge,
    // laid on the pads: a path across each half between two pads, its ends turning off
    // through the pads to the big corner boosts and into the corners, two lanes from it to
    // the halfway, a ring round the goal through four pads and a lane from it to the cross
    // path; a grey path down the halfway, a stone hub; dashed white lines on toward the goal.
    float pw = 150.0;
    float path = sdBox(vec2(w.x, ay - 2300.0), vec2(1788.0, pw));
    path = min(path, sdSegment(P, vec2(1788.0, 2300.0), vec2(3446.0, 4619.0)) - pw);
    path = min(path, sdBox(vec2(ax - 1024.0, ay - 1150.0), vec2(pw, 1150.0)));
    path = min(path, max(abs(rg - 2030.0) - pw, ay - ${je(Qe)}));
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
    lineG += band(rg - 1300.0, 6.0) * step(ay, ${je(Qe)});
  } else if (uTheme < 4.5) {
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
    float loopP = max(abs(loopR) - 115.0, ay - ${je(Qe-512)});
    float stoneD = min(min(edgeP, loopP), min(abs(w.y) - 110.0, r - 520.0));
    plateG += fill(stoneD);
    verge += 0.8 * band(stoneD, 7.0);
    shade += 0.12 * fill(loopR) * (1.0 - fill(stoneD));
    float tl = abs(r - 1024.0);
    tl = min(tl, max(abs(sdRoundBox(vec2(w.x, ay - 4500.0), vec2(940.0, 1192.0), 250.0)), ay - ${je(Qe)}));
    tl = min(tl, sdSegment(P, vec2(2048.0, 1036.0), vec2(3584.0, 2484.0)));
    tl = min(tl, max(abs(length(P - vec2(3072.0, 4096.0)) - 380.0), sdOct(P, 0.0)));
    tl = min(tl, max(abs(length(P - vec2(3584.0, 0.0)) - 560.0), ax - 3584.0));
    float onStone = fill(stoneD - 10.0) * (1.0 - fill(r - 520.0));
    lineT += (band(tl, 8.0) + 0.3 * (1.0 - smoothstep(8.0, 120.0, tl))) * (1.0 - onStone);
    lineT += band(r - 330.0, 7.0);
  } else if (uTheme < 5.5) {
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
    float gb = max(sdBox(vec2(w.x, ay - ${je(Qe-650)}), vec2(1800.0, 650.0)), (ax - (ay - ${je(Qe-1300)}) - 1300.0) * 0.70711);
    lineT += 1.2 * band(gb, 12.0);
    fillA += fill(gb) * stripes(ay + ax, 300.0, 0.35) * 0.9;
    dark += fill(r - 560.0) * 0.8;
    wht += band(r - 950.0, 16.0) * step(170.0, min(ax, ay));
  } else {
    // Grand stadium: a striped half-disc at each goal and a dashed arc round it, a solid
    // split ring at the centre, dashed team bars down each half, thin lines, gold trim.
    float semi = fill(rg - 1750.0);
    fillA += semi * stripes(ay, 210.0, 0.5) * 0.95;
    lineT += band(rg - 1790.0, 12.0);
    acc += 0.9 * band(rg - 1840.0, 7.0) * step(ay, ${je(Qe)});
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

  // Hex turf (not on the zones, which have their own), faded out where cells get too small to read.
  vec2 huv = w / uHexScale;
  vec3 hc = hexCell(huv);
  float fw = fwidth(huv.x) + fwidth(huv.y);
  float hexVis = isFlat * (1.0 - smoothstep(0.06, 0.22, fw)) * uHex * (1.0 - zoneA);
  float edge = 1.0 - smoothstep(0.0, max(0.035, fw * 0.9), hc.x);
  col *= 1.0 + hexVis * ((hash12(hc.yz) - 0.5) * 0.08 + edge * 0.16);

  // Inside the goals: darker.
  col *= ay > ${je(Qe)} ? 0.66 : 1.0;

  // Markings common to every layout: the halfway line and the centre spot.
  float L = band(w.y, 12.0) * inField;
  L = max(L, 1.0 - smoothstep(52.0, 52.0 + fwidth(r) * 1.5, r));
  col = mix(col, uLine, L * 0.3 * isFlat);
  // Goal line, in the defending team's colour.
  float gline = band(ay - ${je(Qe)}, 16.0) * step(ax, ${je(xn)});
  col = mix(col, team, gline * 0.8);

  // The ramp: the turf turns into the ramp's own surface as it curves up (steel panels,
  // bricks or stone, by arena), a team light line along it, shaded by how far it has turned.
  float curl = 1.0 - up;
  vec2 hn = vec2(vN.x, vN.z);
  vec2 tn = normalize(vec2(-hn.y, hn.x) + vec2(1e-4, 0.0));
  float s = dot(w, tn);
  float k = acos(up) * ${je(Cs)};
  vec3 rc;
  if (uRampStyle < 0.5) {
    float seam = (fract(s / 768.0) - 0.5) * 768.0;
    rc = uRamp * (0.9 + 0.12 * vnoise(vec2(s / 900.0, k / 14.0)));
    rc *= 1.0 - 0.4 * band(seam, 5.0);
    rc *= 1.0 - 0.35 * band(k - 70.0, 6.0);
    rc *= 1.0 + 0.22 * smoothstep(320.0, 400.0, k);
  } else if (uRampStyle < 1.5) {
    vec2 rb = paving(vec2(s, k), vec2(110.0, 55.0));
    rc = mix(uRamp, uRamp * 0.55 + team * 0.45, 0.7) * (0.86 + 0.26 * rb.y) * (1.0 - 0.35 * rb.x);
  } else {
    vec2 rb = paving(vec2(s, k), vec2(360.0, 180.0));
    rc = uRamp * (0.86 + 0.24 * rb.y) * (1.0 - 0.3 * rb.x);
  }
  // The line keeps its width where the ramp turns tighter (round a post into the goal):
  // there k runs faster than the surface, so measure off it in world units.
  float ks = clamp(fwidth(k) / max(length(fwidth(vP)), 1e-3), 1.0, 8.0);
  rc = mix(rc, mix(team, vec3(1.0), 0.15), uRampLine * band((k - 250.0) / ks, 8.0) * 0.9);
  col = mix(col, rc, smoothstep(0.03, 0.18, curl));
  col *= mix(0.78, 1.0, up);

  // Light on the surface (11/12): the floodlights' sheen on the turf, stronger toward a grazing view (the far
  // side of the pitch from a broadcast camera) and in a broad lobe of the key light; the foot of the walls a
  // little in their own shade. A flat-lit pitch read as a board game.
  vec3 V = normalize(cameraPosition - vP);
  vec3 Nn = normalize(vN);
  float graze = pow(1.0 - clamp(dot(Nn, V), 0.0, 1.0), 3.0);
  vec3 Hv = normalize(uKey + V);
  float lobe = pow(max(dot(Nn, Hv), 0.0), 18.0);
  col += uSheen * (graze * 0.6 + lobe * 0.5) * (1.0 - 0.4 * asphalt);
  float dWall = min(${je(me.sideX)} - ax, (${je(me.cornerSum)} - ax - ay) * 0.7071);
  dWall = min(dWall, ax > ${je(xn+Ni)} ? ${je(Qe)} - ay : 1e4) - ${je(Cs)};
  col *= 1.0 - 0.18 * isFlat * inField * (1.0 - smoothstep(0.0, 700.0, dWall));

  // Colours here are sRGB already (the old 2D palette's blends): no output conversion.
  gl_FragColor = vec4(col, 1.0);
}
`,e_=`
attribute float aU;
varying vec3 vP;
varying float vU;
varying float vH;
void main() {
  vP = position;
  vU = aU;
  // Height along the wall's own profile: up it, then round the curve into the ceiling.
  vH = position.y;
  if (position.y > ${je(di-mn-1)} && normal.y < -0.0001) {
    vH = ${je(di-mn)} + asin(clamp(-normal.y, 0.0, 1.0)) * ${je(mn)};
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,t_=`
uniform vec3 uWall;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
varying vec3 vP;
varying float vU;
varying float vH;
${Ls}
void main() {
  float h = vP.y;
  vec3 team = mix(uTeam0, uTeam1, step(0.0, vP.z));
  if (abs(vP.z) > ${je(Qe+1)}) {
    // Inside a goal: the net, lit in the team's colour.
    float g = grid(vec2(vU, h), 80.0);
    float rim = band(h - ${je(fo-6)}, 5.0);
    gl_FragColor = vec4(team, 0.1 + 0.42 * g + 0.5 * rim);
    return;
  }
  h = vH;
  vec2 wuv = vec2(vU, h) / 300.0;
  vec3 hc = hexCell(wuv);
  float fw = fwidth(wuv.x) + fwidth(wuv.y);
  float vis = 1.0 - smoothstep(0.08, 0.3, fw);
  float edge = 1.0 - smoothstep(0.0, max(0.04, fw), hc.x);
  float fade = 1.0 - smoothstep(${je(Cs)}, ${je(di*.8)}, h);
  float a = 0.035 + 0.06 * fade + vis * edge * (0.05 + 0.06 * fade);
  // The curve into the ceiling: a little denser as it turns over, a thin rim where it starts and where it ends.
  float turn = smoothstep(${je(di-mn)}, ${je(kp)}, h);
  a += 0.2 * smoothstep(0.0, 0.5, turn);
  a += 0.3 * band(h - ${je(di-mn)}, 6.0) + 0.3 * band(h - ${je(kp-8)}, 6.0);
  float end = smoothstep(2400.0, 5120.0, abs(vP.z));
  vec3 col = mix(uWall, team, 0.15 + 0.5 * end);
  gl_FragColor = vec4(col, a); // sRGB
}
`,n_=`
varying vec3 vP;
void main() {
  vP = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,i_=`
uniform vec3 uColor;
varying vec3 vP;
${Ls}
void main() {
  float g = grid(vP.xz, 80.0);
  gl_FragColor = vec4(uColor, 0.07 + 0.34 * g); // sRGB
}
`,Bp=s=>new re(s),ti=s=>{let e=parseInt(s.slice(1),16);return new I((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)};function Cu(s,e=s.goal){return e?Vp:0}function Hp(s,e=s.goal){return e?Math.abs(s.y)-Qe<=Ni+1&&Math.abs(s.x)>=xn-1?[-Math.sign(s.x),0]:[s.nx,s.ny]:[s.nx,s.ny]}var ol=class extends Cn{constructor(t,n,i,r){super();A(this,"x",t);A(this,"top",n);A(this,"r",i);A(this,"z",r);A(this,"segs");A(this,"total");let o=n-i,a=Math.PI/2*i,l=2*(t-i);this.segs=[o,a,l,a,o],this.total=this.segs.reduce((c,h)=>c+h,0)}getPoint(t,n=new I){let i=t*this.total,{x:r,top:o,r:a,z:l}=this,[c,h,u,f]=this.segs;if(i<=c)return n.set(-r,i,l);if(i-=c,i<=h){let d=i/a;return n.set(-r+a-a*Math.cos(d),o-a+a*Math.sin(d),l)}if(i-=h,i<=u)return n.set(-r+a+i,o,l);if(i-=u,i<=f){let d=i/a;return n.set(r-a+a*Math.sin(d),o-a+a*Math.cos(d),l)}return i-=f,n.set(r,o-a-i,l)}},al=class{constructor(){A(this,"group",new Nt);A(this,"floorMat");A(this,"wallMat");A(this,"stripMats",[]);A(this,"stripBase",[Bp(Rt[0]),Bp(Rt[1])]);A(this,"white",new re(1,1,1));let e=Jx(),t=e.length,n=ti(Rt[0]),i=ti(Rt[1]),r=new rl,o=[];for(let y=0;y<=Ru;y++){let m=y/Ru*(Math.PI/2),p=Cs*(1-Math.sin(m)),x=Cs*(1-Math.cos(m));o.push(e.map(v=>r.v(v.x+v.nx*p,v.y+v.ny*p,x,v.nx*Math.sin(m),v.ny*Math.sin(m),Math.cos(m))))}for(let y=0;y<Ru;y++)for(let m=0;m<t;m++){let p=(m+1)%t;r.quad(o[y][m],o[y][p],o[y+1][p],o[y+1][m])}let a=r.v(0,0,0,0,0,1);for(let y=0;y<t;y++)r.tri(a,o[0][y],o[0][(y+1)%t]);let l=new nt(r.geometry(),new dt({vertexShader:Kx,fragmentShader:jx,uniforms:{uBase:{value:new I},uTeam0:{value:n},uTeam1:{value:i},uLine:{value:new I},uZone:{value:new I},uStone:{value:new I},uAccent:{value:new I},uRamp:{value:new I},uPool:{value:new I(1,1,1)},uTheme:{value:0},uMow:{value:0},uMowK:{value:0},uCheck:{value:1024},uHexScale:{value:236},uRampStyle:{value:0},uRampLine:{value:0},uGrain:{value:0},uHex:{value:1},uPaint:{value:1},uKey:{value:new I(-.45,1,-.3).normalize()},uSheen:{value:new I}}}));l.renderOrder=0,this.floorMat=l.material,this.group.add(l);let c=new rl,h=(y,m,p=y.goal)=>{let x=Cu(y,p),[v,b]=Hp(y,p),T=[c.v(y.x,y.y,Cs,y.nx,y.ny,0,m)];for(let _=0;_<=Au;_++){let S=_/Au*(Math.PI/2),E=x*(1-Math.cos(S));T.push(c.v(y.x+v*E,y.y+b*E,fo-x+x*Math.sin(S),v*Math.cos(S),b*Math.cos(S),-Math.sin(S),m+x*S))}for(let _=0;_<=ho;_++){let S=_/ho*(Math.PI/2),E=mn*(1-Math.cos(S));T.push(c.v(y.x+y.nx*E,y.y+y.ny*E,di-mn+mn*Math.sin(S),y.nx*Math.cos(S),y.ny*Math.cos(S),-Math.sin(S),m))}return T},u=Au+1,f=h(e[0],e[0].u),d=f;for(let y=0;y<t;y++){let m=(y+1)%t,p=e[m],x=m===0?h(p,e[t-1].u+Math.hypot(e[t-1].x-p.x,e[t-1].y-p.y)):h(p,p.u);if(e[y].goal||p.goal){let v=e[y].goal?f:h(e[y],e[y].u,!0),b=p.goal?x:h(p,p.u,!0);for(let T=0;T<u;T++)c.quad(v[T],b[T],b[T+1],v[T+1])}else{c.quad(f[0],x[0],x[1],f[1]);for(let v=u;v<=u+ho;v++)c.quad(f[v],x[v],x[v+1],f[v+1])}f=m===0?d:x}for(let y of[-1,1]){let m=y*Qe,p=xn+Ni,x=co+sl,v=Np-co,b=Fp-co,T=[],_=14;for(let M=0;M<=_;M++){let w=M/_*(Math.PI/2);T.push([-v-x*Math.cos(w),b+x*Math.sin(w)])}for(let M=0;M<=_;M++){let w=M/_*(Math.PI/2);T.push([v+x*Math.sin(w),b+x*Math.cos(w)])}let S=(M,w)=>c.v(M,m,w,0,-y,0,M+p),E=(M,w)=>{let L=w/ho*(Math.PI/2);return c.v(M,m-y*mn*(1-Math.cos(L)),di-mn+mn*Math.sin(L),0,-y*Math.cos(L),-Math.sin(L),M+p)};for(let M=0;M<T.length-1;M++){let[w,L]=T[M],[D,O]=T[M+1];c.quad(S(w,L),S(D,O),S(D,di-mn),S(w,di-mn));for(let k=0;k<ho;k++)c.quad(E(w,k),E(D,k),E(D,k+1),E(w,k+1))}}let g=new nt(c.geometry("aU"),new dt({vertexShader:e_,fragmentShader:t_,uniforms:{uWall:{value:new I},uTeam0:{value:n},uTeam1:{value:i}},transparent:!0,depthWrite:!1,side:Fn}));g.renderOrder=5,this.wallMat=g.material,this.group.add(g);for(let y of[-1,1])this.goal(e,y,y<0?0:1);this.setVenue(el(0))}goal(e,t,n){let i=e.filter(_=>_.goal&&Math.sign(_.y)===t),r=[0,fo,t*(Qe+_r/2)],a=xn+Ni-Vp,l=[...i.map(_=>{let[S,E]=Hp(_);return[_.x+S*Cu(_),_.y+E*Cu(_)]}),[-a,t*Qe],[a,t*Qe]],c=t*(Qe+_r/2);l.sort((_,S)=>Math.atan2(_[1]-c,_[0])-Math.atan2(S[1]-c,S[0]));for(let _ of l)r.push(_[0],fo,_[1]);let h=[];for(let _=0;_<l.length;_++)h.push(0,1+_,1+(_+1)%l.length);let u=new ut;u.setAttribute("position",new He(r,3)),u.setIndex(h);let f=new nt(u,new dt({vertexShader:n_,fragmentShader:i_,uniforms:{uColor:{value:ti(Rt[n])}},transparent:!0,depthWrite:!1,side:Ft}));f.renderOrder=6,this.group.add(f);let d=sl,g=t*(Qe+Zx),y=Np,m=new vn({color:"#2a3346",roughness:.38,metalness:.65}),p=new St({color:this.stripBase[n].clone(),toneMapped:!1});this.stripMats[n]=p;let x=Fp,v=new ol(y,x,co,g),b=g-t*(d-5),T=[[new io(v,72,d,14),m],[new io(new ol(y,x,co,b),72,12,6),p]];for(let[_,S]of T){let E=new nt(_,S);E.renderOrder=2,this.group.add(E)}}setVenue(e){let t=this.floorMat.uniforms,n=e.floor;t.uBase.value.copy(ti(n.base)),t.uLine.value.copy(ti(n.line)),t.uZone.value.copy(ti(n.zone)),t.uStone.value.copy(ti(n.stone)),t.uAccent.value.copy(ti(n.accent)),t.uRamp.value.copy(ti(n.ramp)),t.uPool.value.set(n.pool[0],n.pool[1],n.pool[2]),t.uTheme.value=e.decals,t.uMow.value=n.mow,t.uMowK.value=n.mowK,t.uCheck.value=n.check,t.uHexScale.value=n.hexScale,t.uRampStyle.value=n.rampStyle,t.uRampLine.value=n.rampLine,t.uGrain.value=n.grain,t.uHex.value=n.hex,t.uPaint.value=n.paint;let i=e.ground.day??0;t.uSheen.value.copy(ti(e.light.key)).multiplyScalar((i?.09:.075)*(e.light.keyI/2.2)),this.wallMat.uniforms.uWall.value.copy(ti(e.wall))}setFlash(e,t){for(let n=0;n<2;n++){let i=this.stripMats[n],r=e>=0&&t>0&&1-e===n;i.color.copy(this.stripBase[n]),r&&i.color.lerp(this.white,t)}}};var zp="/match-viewer/ball-rocketdraft-lite.C7P5OZ2F.glb";var Lu=me.ballR,r_=4,o_=.12,Iu=150,a_=700,l_=new re("#ffffff");function c_(s,e,t){let n=s.getAttribute("color");for(let i=0;i<n.array.length;i++)n.array[i]=Math.min(1,n.array[i]*e+t);n.needsUpdate=!0}var ll=class{constructor(){A(this,"group",new Nt);A(this,"version",0);A(this,"rot",new Float32Array(4));A(this,"frames",0);A(this,"qa",new zt);A(this,"qb",new zt);A(this,"led",new St({color:16777215,toneMapped:!1}));A(this,"ledCol",[new re(Lr[0]),new re(Lr[1])]);A(this,"loaded");this.group.renderOrder=3,this.loaded=this.load().catch(()=>{})}async load(){let e=await Ya(zp),t=e.box.getCenter(new I),n=e.box.getSize(new I).multiplyScalar(.5),i=1/Math.max(n.x,n.y,n.z);Za(e,new ve().makeScale(i,i,i).multiply(new ve().makeTranslation(-t.x,-t.y,-t.z)));let r=Qa({primaryColor:"#bcc4cf",secondaryColor:"#3a4352",decal:"clean",rocketdraftTexture:!1,ballPlates:!0,textureSize:512},()=>this.version++),o=new vn({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.28,roughness:.34,metalness:.2,envMapIntensity:.9});c_(e.lit,r_,o_);let a=Ja();a.metalness=.2,a.roughness=.45;for(let[l,c]of[[e.paint,o],[e.lit,a],[e.glow,this.led]]){let h=new nt(l,c);h.frustumCulled=!1,h.renderOrder=3,this.group.add(h)}this.version++}setRecording(e){let t=e.frames,n=new Float32Array(t*4),i=e.data,r=1/e.hz,o=new zt,a=new zt,l=new I,c=new I,h=new I,u=new I,f=me.sideX,d=me.backY,g=Lu+40;for(let y=0;y<t;y++){if(y>0){let m=y*51,p=m-51;if(c.set(i[m]-i[p],i[m+2]-i[p+2],i[m+1]-i[p+1]).multiplyScalar(e.hz),c.lengthSq()>9e3*9e3)l.set(0,0,0);else{h.set(0,0,0);let v=i[m],b=i[m+1],T=i[m+2];T<g?h.set(0,1,0):T>me.ceiling-g?h.set(0,-1,0):v>f-g?h.set(-1,0,0):v<-f+g?h.set(1,0,0):b>d-g&&Math.abs(v)>me.goalHalfW?h.set(0,0,-1):b<-d+g&&Math.abs(v)>me.goalHalfW&&h.set(0,0,1),h.lengthSq()>0?l.crossVectors(h,c).divideScalar(Lu):l.multiplyScalar(.997)}let x=l.length();x>1e-6&&(u.copy(l).divideScalar(x),a.setFromAxisAngle(u,x*r),o.premultiply(a).normalize())}n[y*4]=o.x,n[y*4+1]=o.y,n[y*4+2]=o.z,n[y*4+3]=o.w}this.rot=n,this.frames=t}update(e,t,n,i,r){let o=this.group;o.position.set(e,n,t);let a=Math.abs(t),l=a<=Iu?0:Math.min(1,(a-Iu)/(a_-Iu));this.led.color.copy(l_).lerp(this.ledCol[t<0?0:1],l*l*(3-2*l));let c=Lu*i;if(o.scale.set(c,c,c),this.frames>0){let h=Math.min(this.frames-1,Math.floor(r)),u=Math.min(this.frames-1,h+1),f=this.rot;this.qa.set(f[h*4],f[h*4+1],f[h*4+2],f[h*4+3]),this.qb.set(f[u*4],f[u*4+1],f[u*4+2],f[u*4+3]),o.quaternion.slerpQuaternions(this.qa,this.qb,r-h)}}};var po=me.ballR,Fi=24,$p=19,Pu=$p*Fi*2,Gp=.75,h_=3,cl=640,Wp=.6,qp=3,mo=560;function _n(s){let e=Math.sin(s*12.9898+78.233)*43758.5453;return e-Math.floor(e)}var u_=`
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
`,f_=`
varying vec4 vCol; // rgb: sRGB intensity, a: 1 for a glint (a four-point star)
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float soft = exp(-r * r * 6.0);
  vec2 q = abs(p);
  float star = max(0.0, 1.0 - q.x * 7.0) * max(0.0, 1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * max(0.0, 1.0 - q.x);
  float a = mix(soft, max(soft * 0.7, star), vCol.a) * (1.0 - smoothstep(0.8, 1.0, r));
  gl_FragColor = vec4(vCol.rgb * a, 1.0);
}
`,d_=`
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
`,p_=`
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
  gl_FragColor = vec4(c, 1.0);
}
`,m_=`
varying vec2 vUv;
varying vec3 vC;
void main() {
  vUv = uv * 2.0 - 1.0;
  vC = instanceColor;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}
`,g_=`
varying vec2 vUv;
varying vec3 vC; // r: alpha, g: shape exponent (2 round, 4 boxy)
void main() {
  float e = vC.g;
  float d = pow(pow(abs(vUv.x), e) + pow(abs(vUv.y), e), 1.0 / e);
  float a = vC.r * (1.0 - smoothstep(0.35, 1.0, d));
  gl_FragColor = vec4(0.0, 0.0, 0.0, a);
}
`,Is={ballR:1.08,ballLine:.055,ballAlpha:.62,carR:138,carLine:.032,carAlpha:.72,carFill:.14},y_=Co,Xp=1.18,v_=`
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
`,b_=`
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
  gl_FragColor = vec4(vC, a);
}
`,hl=class{constructor(){A(this,"group",new Nt);A(this,"shadows");A(this,"marks");A(this,"markRing");A(this,"ballMark",!0);A(this,"carMarks",!1);A(this,"carRingsHere",!0);A(this,"ribbon");A(this,"rPos");A(this,"rCol");A(this,"heightLine");A(this,"sparks");A(this,"sPos",new Float32Array(cl*3));A(this,"sSize",new Float32Array(cl));A(this,"sCol",new Float32Array(cl*4));A(this,"ns",0);A(this,"puffs");A(this,"fPos",new Float32Array(mo*3));A(this,"fSize",new Float32Array(mo));A(this,"fCol",new Float32Array(mo*3));A(this,"fSeed",new Float32Array(mo*2));A(this,"nf",0);A(this,"hideBall",!1);A(this,"m",new ve);A(this,"sc",new re);A(this,"gold",new re("#ffd27a"));A(this,"white",new re("#f2f5fb"));A(this,"ballCol",new re("#d9e0ec"));A(this,"teamCol",[new re(Cr[0]),new re(Cr[1])]);A(this,"touchRec",null);A(this,"touchT",new Float64Array(0));A(this,"touchTeam",new Int8Array(0));A(this,"px",new Float32Array(Fi));A(this,"py",new Float32Array(Fi));A(this,"pz",new Float32Array(Fi));A(this,"pf",new Uint8Array(Fi));A(this,"po",new Int32Array(Fi));A(this,"nv",0);A(this,"ni",0);let e=new en(1,1).rotateX(-Math.PI/2);this.shadows=new Wt(e,new dt({vertexShader:m_,fragmentShader:g_,transparent:!0,depthWrite:!1}),7);for(let c=0;c<=6;c++)this.shadows.setColorAt(c,this.sc.setRGB(0,2,0));this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadows.instanceMatrix.setUsage(at);let t=new en(1,1).rotateX(-Math.PI/2);this.markRing=new Ci(new Float32Array(28),4).setUsage(at),t.setAttribute("aRing",this.markRing),this.marks=new Wt(t,new dt({vertexShader:v_,fragmentShader:b_,transparent:!0,depthWrite:!1}),7);let n=new re().setRGB(.93,.95,.98);for(let c=0;c<6;c++){let h=parseInt(y_[c<3?0:1].slice(1),16);this.marks.setColorAt(c,new re().setRGB((h>>16&255)/255,(h>>8&255)/255,(h&255)/255))}this.marks.setColorAt(6,n),this.marks.frustumCulled=!1,this.marks.renderOrder=2,this.marks.instanceMatrix.setUsage(at);let i=new ut;this.rPos=new Float32Array(Pu*3),this.rCol=new Float32Array(Pu*4),i.setAttribute("position",new De(this.rPos,3).setUsage(at)),i.setAttribute("color",new De(this.rCol,4).setUsage(at));let r=new Uint16Array($p*(Fi-1)*6);i.setIndex(new De(r,1).setUsage(at)),this.ribbon=new nt(i,new St({vertexColors:!0,transparent:!0,depthWrite:!1,blending:jt,side:Ft,toneMapped:!1})),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=7;let o=new ut;o.setAttribute("position",new De(new Float32Array(6),3).setUsage(at)),this.heightLine=new es(o,new Ts({color:"#8d9ab3",transparent:!0,opacity:.45,depthWrite:!1})),this.heightLine.frustumCulled=!1;let a=new ut;a.setAttribute("position",new De(this.sPos,3).setUsage(at)),a.setAttribute("aSize",new De(this.sSize,1).setUsage(at)),a.setAttribute("aCol",new De(this.sCol,4).setUsage(at)),this.sparks=new hi(a,new dt({vertexShader:u_,fragmentShader:f_,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:jt})),this.sparks.frustumCulled=!1,this.sparks.renderOrder=8;let l=new ut;l.setAttribute("position",new De(this.fPos,3).setUsage(at)),l.setAttribute("aSize",new De(this.fSize,1).setUsage(at)),l.setAttribute("aCol",new De(this.fCol,3).setUsage(at)),l.setAttribute("aSeed",new De(this.fSeed,2).setUsage(at)),this.puffs=new hi(l,new dt({vertexShader:d_,fragmentShader:p_,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:jt})),this.puffs.frustumCulled=!1,this.puffs.renderOrder=7,this.group.add(this.shadows,this.marks,this.ribbon,this.heightLine,this.puffs,this.sparks)}updateMarks(e,t,n){for(let r=0;r<6;r++){let o=3+r*8,a=this.carMarks&&this.carRingsHere&&!((e[o+7]|0)&4);this.placeMark(r,a,e[o],e[o+1],Is.carR*t,a?Is.carAlpha:0,Is.carLine,Is.carFill,3)}let i=po*n*Is.ballR;this.placeMark(6,this.ballMark&&!this.hideBall,e[0],e[1],i,Is.ballAlpha,Is.ballLine,0,3.2),this.marks.instanceMatrix.needsUpdate=!0,this.markRing.needsUpdate=!0}placeMark(e,t,n,i,r,o,a,l,c){let h=this.markRing.array;if(!t||o<=0){this.marks.setMatrixAt(e,this.m.makeScale(0,0,0)),h[e*4]=0;return}let u=me.sideX-r,f=(Math.abs(n)<me.goalHalfW-r?me.backY+me.goalDepth:me.backY)-r;n=n>u?u:n<-u?-u:n,i=i>f?f:i<-f?-f:i;let d=r*Xp;this.marks.setMatrixAt(e,this.m.makeScale(d*2,1,d*2).setPosition(n,c,i)),h[e*4]=o,h[e*4+1]=1/Xp,h[e*4+2]=a,h[e*4+3]=l}setPixelScale(e){this.sparks.material.uniforms.uPx.value=e,this.puffs.material.uniforms.uPx.value=e}update(e,t,n,i,r,o,a,l,c){let h=this.m;for(let T=0;T<6;T++){let _=3+T*8;if((i[_+7]|0)&4){this.shadows.setMatrixAt(T,h.makeScale(0,0,0));continue}let E=1/(1+Math.max(0,i[_+2]-17)/700),M=o*(.7+.3*E);Pp(h,i[_],i[_+1],2,i[_+3],165*M,250*M),this.shadows.setMatrixAt(T,h),this.shadows.setColorAt(T,this.sc.setRGB(.62*E,4,0))}let u=i[0],f=i[1],d=i[2],y=1/(1+Math.max(0,d-po)/1600),m=po*l*(.7+.5*y)*2.1;this.shadows.setMatrixAt(6,this.hideBall?h.makeScale(0,0,0):h.makeScale(m,1,m).setPosition(u,2.5,f)),this.shadows.setColorAt(6,this.sc.setRGB(.7*y,2,0)),this.shadows.instanceMatrix.needsUpdate=!0,this.shadows.instanceColor.needsUpdate=!0,this.updateMarks(i,o,l);let p=this.heightLine.geometry.getAttribute("position");d>250&&!this.hideBall?(p.setXYZ(0,u,2,f),p.setXYZ(1,u,d+c-po*l,f),this.heightLine.visible=!0):this.heightLine.visible=!1,p.needsUpdate=!0,this.nv=0,this.ni=0,this.ns=0,this.nf=0;for(let T=0;T<6;T++){let _=3+T*8,S=i[_+7]|0;S&4||(S&3&&this.carTrail(e,t,T,i,_,o,a,r),this.carPuffs(e,t,n,T,o,a),this.carSparks(e,t,n,T,o,a))}let x=this.puffs.geometry;x.setDrawRange(0,this.nf);for(let T of["position","aSize","aCol","aSeed"])x.getAttribute(T).needsUpdate=!0;this.puffs.visible=this.nf>0;let v=this.sparks.geometry;v.setDrawRange(0,this.ns),v.getAttribute("position").needsUpdate=!0,v.getAttribute("aSize").needsUpdate=!0,v.getAttribute("aCol").needsUpdate=!0,this.sparks.visible=this.ns>0,this.hideBall||this.ballTrail(e,t,n,u,f,d,l,c,r);let b=this.ribbon.geometry;b.setDrawRange(0,this.ni),b.getAttribute("position").needsUpdate=!0,b.getAttribute("color").needsUpdate=!0,b.getIndex().needsUpdate=!0,this.ribbon.visible=this.ni>0}rear(e,t,n,i,r){let o=e[t+3],a=e[t+4],l=Math.cos(a),c=100*n;this.px[r]=e[t]-Math.cos(o)*l*c,this.pz[r]=e[t+1]-Math.sin(o)*l*c,this.py[r]=e[t+2]-Math.sin(a)*c+10*n+i}wheel(e,t,n,i,r,o){let a=e[t+3],l=e[t+4],c=e[t+5],h=Math.cos(a),u=Math.sin(a),f=Math.cos(l),d=Math.sin(l),g=Math.cos(c),y=Math.sin(c),m=h*f,p=u*f,x=d,v=-h*d,b=-u*d,T=f,_=-u*g+v*y,S=h*g+b*y,E=T*y,M=v*g+u*y,w=b*g-h*y,L=T*g,D=-80*n,O=r*50*n,k=-9*n;this.px[o]=e[t]+m*D+_*O+M*k,this.pz[o]=e[t+1]+p*D+S*O+w*k,this.py[o]=e[t+2]+x*D+E*O+L*k+i}carTrail(e,t,n,i,r,o,a,l){let c=e.data,h=Math.min(Fi-1,Math.round(e.hz*.55));this.rear(i,r,o,a,0),this.pf[0]=(i[r+7]|0)&3,this.po[0]=-1;let u=1,f=i[r],d=i[r+1];for(let m=0;m<h;m++){let p=t-m;if(p<0)break;let x=p*51+3+n*8,v=c[x+7]|0;if(v&4)break;let b=c[x]-f,T=c[x+1]-d;if(b*b+T*T>400*400)break;f=c[x],d=c[x+1],this.rear(c,x,o,a,u),this.pf[u]=v&3,this.po[u]=x,u++}let g=1;for(;g<u&&this.pf[g]&1;)g++;g>=3&&this.strip(g,13*o,.42,this.gold,l);let y=1;for(;y<u&&this.pf[y]&2;)y++;if(!(y<3))for(let m of[1,-1]){for(let p=0;p<y;p++){let x=this.po[p];x<0?this.wheel(i,r,o,a,m,p):this.wheel(c,x,o,a,m,p)}this.strip(y,4.5*o,.75,this.white,l)}}carPuffs(e,t,n,i,r,o){let a=e.data,l=Math.ceil(Wp*e.hz)+1,c=1/e.hz,h=NaN,u=NaN;for(let f=0;f<=l;f++){let d=t-f;if(d<1)break;let g=d*51+3+i*8,y=a[g+7]|0;if(y&4)break;if(f>0){let S=a[g]-h,E=a[g+1]-u;if(S*S+E*E>400*400)break}if(h=a[g],u=a[g+1],!(y&1))continue;let m=g-51;this.rear(a,g,r,o,0),this.rear(a,m,r,o,1);let p=a[g+3],x=a[g+4],v=Math.cos(x),b=-Math.cos(p)*v,T=-Math.sin(p)*v,_=-Math.sin(x);for(let S=0;S<qp;S++){if(this.nf>=mo)return;let E=i*1e5+d*11+S,M=(S+_n(E+.05))/qp,w=n-(d-M)/e.hz;if(w<0)continue;let L=Wp*(.6+.4*_n(E));if(w>L)continue;let D=w/L,O=520*(1-Math.exp(-5*w))/5,k=_n(E+.17)*Math.PI*2,X=(15+30*_n(E+.31))*(1-Math.exp(-3*w))*r,q=this.px[0]+(this.px[1]-this.px[0])*M,j=this.py[0]+(this.py[1]-this.py[0])*M,V=this.pz[0]+(this.pz[1]-this.pz[0])*M,ne=this.nf*3;this.fPos[ne]=q+b*O*r+Math.cos(k)*X,this.fPos[ne+2]=V+T*O*r+Math.sin(k)*X,this.fPos[ne+1]=Math.max(12,j+_*O*r+90*w*w+(_n(E+.71)-.5)*20*r);let oe=1-Math.exp(-4.5*w);this.fSize[this.nf]=(28+(48+24*_n(E+.41))*oe)*r;let Ue=Math.min(1,w/(c*.8))*(1-D)*(1-D*.4),$e=this.nf*3,Z=.45*Ue,te=D<.4?.86-.6*D:.62-.55*(D-.4);this.fCol[$e]=1*Z,this.fCol[$e+1]=te*Z,this.fCol[$e+2]=Math.max(.02,.36-.9*D)*Z,this.fSeed[this.nf*2]=_n(E+.93),this.fSeed[this.nf*2+1]=Math.max(0,1-D*2.2),this.nf++}}}carSparks(e,t,n,i,r,o){let a=e.data,l=Math.ceil(Gp*e.hz),c=NaN,h=NaN;for(let u=0;u<=l;u++){let f=t-u;if(f<0)break;let d=f*51+3+i*8,g=a[d+7]|0;if(g&4)break;if(u>0){let p=a[d]-c,x=a[d+1]-h;if(p*p+x*x>400*400)break}if(c=a[d],h=a[d+1],!(g&1))continue;let y=n-f/e.hz;if(y<0)continue;this.rear(a,d,r,o,0);let m=a[d+3];for(let p=0;p<h_;p++){if(this.ns>=cl)return;let x=i*1e5+f*7+p,v=Gp*(.55+.45*_n(x));if(y>v)continue;let b=y/v,T=_n(x+.17)*Math.PI*2,S=(50+120*_n(x+.31))*r*y*(1-.45*b),E=-Math.cos(m)*70*r*y,M=-Math.sin(m)*70*r*y,w=(_n(x+.53)-.5)*22*r,L=this.ns*3;this.sPos[L]=this.px[0]+Math.cos(T)*S+E+w,this.sPos[L+2]=this.pz[0]+Math.sin(T)*S+M-w,this.sPos[L+1]=Math.max(4,this.py[0]+(_n(x+.71)-.3)*40*r*y+30*r*y-160*y*y);let D=_n(x+.89)<.22,O=.6+.4*Math.sin(y*34+x),k=(1-b)*(1-b)*O;this.sSize[this.ns]=(D?46:22+14*_n(x+.97))*r*(1-.55*b);let X=this.ns*4;D?(this.sCol[X]=1*k,this.sCol[X+1]=.93*k,this.sCol[X+2]=.72*k,this.sCol[X+3]=1):(this.sCol[X]=1*k,this.sCol[X+1]=(.82-.3*b)*k,this.sCol[X+2]=(.4-.32*b)*k,this.sCol[X+3]=0),this.ns++}}}lastTouch(e,t){if(e!==this.touchRec){let o=e.events.filter(a=>a.type==="kickoff"||a.type==="touch"&&(a.team!==void 0||a.car!==void 0));this.touchT=Float64Array.from(o,a=>a.t),this.touchTeam=Int8Array.from(o,a=>a.type==="kickoff"?-1:a.team??((a.car??0)<3?0:1)),this.touchRec=e}let n=this.touchT,i=0,r=n.length;for(;i<r;){let o=i+r>>1;n[o]<=t?i=o+1:r=o}return i>0?this.touchTeam[i-1]:-1}ballTrail(e,t,n,i,r,o,a,l,c){let h=e.data;if(t<1)return;let u=t*51,f=u-51,d=(h[u]-h[f])*e.hz,g=(h[u+1]-h[f+1])*e.hz,y=(h[u+2]-h[f+2])*e.hz,m=Math.sqrt(d*d+g*g+y*y);if(m<1500||m>8e3)return;let p=Math.min(1,(m-1500)/1500),x=Math.min(Fi-1,Math.round(e.hz*.3));this.px[0]=i,this.py[0]=o+l,this.pz[0]=r;let v=1,b=i,T=r;for(let S=0;S<x;S++){let E=t-S;if(E<0)break;let M=E*51,w=h[M]-b,L=h[M+1]-T;if(w*w+L*L>1200*1200)break;b=h[M],T=h[M+1],this.px[v]=h[M],this.py[v]=h[M+2]+l,this.pz[v]=h[M+1],v++}let _=this.lastTouch(e,n);v>=3&&this.strip(v,po*.8*a,.32*p,_<0?this.ballCol:this.teamCol[_],c)}strip(e,t,n,i,r){if(this.nv+e*2>Pu)return;let o=this.rPos,a=this.rCol,l=this.nv;for(let h=0;h<e;h++){let u=h>0?h-1:h,f=h<e-1?h+1:h,d=this.px[f]-this.px[u],g=this.py[f]-this.py[u],y=this.pz[f]-this.pz[u],m=this.px[h]-r.x,p=this.py[h]-r.y,x=this.pz[h]-r.z,v=g*x-y*p,b=y*m-d*x,T=d*p-g*m,_=Math.hypot(v,b,T)||1,S=h/(e-1),E=t*(1-S*.85);v=v/_*E,b=b/_*E,T=T/_*E;let M=(this.nv+h*2)*3;o[M]=this.px[h]+v,o[M+1]=this.py[h]+b,o[M+2]=this.pz[h]+T,o[M+3]=this.px[h]-v,o[M+4]=this.py[h]-b,o[M+5]=this.pz[h]-T;let w=n*(1-S)*(1-S*.5),L=(this.nv+h*2)*4;a[L]=a[L+4]=i.r*w,a[L+1]=a[L+5]=i.g*w,a[L+2]=a[L+6]=i.b*w,a[L+3]=a[L+7]=1}let c=this.ribbon.geometry.getIndex().array;for(let h=0;h<e-1;h++){let u=l+h*2;c[this.ni++]=u,c[this.ni++]=u+1,c[this.ni++]=u+2,c[this.ni++]=u+1,c[this.ni++]=u+3,c[this.ni++]=u+2}this.nv+=e*2}};var Uu=2.5,x_=1.7,Du=12,Ou=8,go=320,yo=64,__=46,M_=90,w_=16,T_=36,S_=10,E_=18,wr=160;function pt(s){let e=Math.sin(s*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function Yp(s){let e=parseInt(s.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}var Zp=`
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
`,A_=`
varying vec3 vN;
varying vec3 vObj;
varying vec3 vW;
varying vec3 vC; // sRGB intensity
void main() {
  if (vW.y < 0.0) discard;
  vec3 v = normalize(cameraPosition - vW);
  float facing = abs(dot(normalize(vN), v));
  // Bright at the rim like a shell of light, faint through the middle; a few energy streaks across it.
  float rim = pow(1.0 - facing, 2.3);
  float streaks = 0.8 + 0.2 * sin(atan(vObj.z, vObj.x) * 9.0 + vObj.y * 6.0);
  float a = (0.07 + 1.5 * rim) * streaks * smoothstep(0.0, 40.0, vW.y);
  gl_FragColor = vec4(vC * a, 1.0);
}
`,R_=`
varying vec3 vN;
varying vec3 vObj;
varying vec3 vW;
varying vec3 vC; // sRGB intensity
void main() {
  if (vW.y < 0.0) discard;
  vec3 v = normalize(cameraPosition - vW);
  float edge = 1.0 - abs(dot(normalize(vN), v));
  float ripple = 0.75 + 0.25 * sin(atan(vObj.z, vObj.x) * 7.0 + vObj.y * 5.0);
  float a = (pow(edge, 7.0) + 0.06 * pow(edge, 2.0)) * ripple * smoothstep(0.0, 60.0, vW.y);
  gl_FragColor = vec4(vC * a, 1.0);
}
`,C_=`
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
`,L_=`
varying vec2 vUv;
varying vec3 vC;
varying vec3 vW; // three space: x across, y up, z along
void main() {
  vec2 a2 = abs(vW.xz);
  float inside = (1.0 - smoothstep(${(me.sideX-150).toFixed(1)}, ${me.sideX.toFixed(1)}, a2.x))
    * (1.0 - smoothstep(${(me.cornerSum-180).toFixed(1)}, ${me.cornerSum.toFixed(1)}, a2.x + a2.y))
    * (1.0 - smoothstep(${(me.backY-150).toFixed(1)}, ${me.backY.toFixed(1)}, a2.y));
  float d = (length(vUv) - 0.9) / 0.04;
  float band = exp(-d * d);
  float wake = d < 0.0 ? exp(d * 0.25) * 0.18 : 0.0;
  gl_FragColor = vec4(vC * (band + wake) * inside, 1.0);
}
`,I_=`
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
`,P_=`
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = exp(-r * r * 3.0) * (1.0 - smoothstep(0.8, 1.0, r)) * vA;
  gl_FragColor = vec4(0.24, 0.25, 0.29, a);
}
`,D_=`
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
`,O_=`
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
  gl_FragColor = vec4(vCol * a + vec3(1.0, 0.92, 0.65) * core * 0.7 * vCol.r, 1.0);
}
`,ul=class{constructor(){A(this,"group",new Nt);A(this,"spheres");A(this,"shocks");A(this,"rings");A(this,"nh",0);A(this,"nr",0);A(this,"flat",new ve().makeRotationX(-Math.PI/2));A(this,"sv",new I);A(this,"streaks");A(this,"sPos",new Float32Array(go*4*3));A(this,"sCol",new Float32Array(go*4*3));A(this,"smoke");A(this,"kPos",new Float32Array(yo*3));A(this,"kSize",new Float32Array(yo));A(this,"kAlpha",new Float32Array(yo));A(this,"fire");A(this,"fPos",new Float32Array(wr*3));A(this,"fSize",new Float32Array(wr));A(this,"fCol",new Float32Array(wr*3));A(this,"fSeed",new Float32Array(wr*2));A(this,"nf",0);A(this,"flash",new tn(8,{billboard:!0,floorFade:60,order:10}));A(this,"pool",new tn(8,{billboard:!1,order:4}));A(this,"m",new ve);A(this,"c",new re);A(this,"teams",[Yp(Rt[0]),Yp(Rt[1])]);A(this,"demos",[]);A(this,"ns",0);A(this,"nk",0);A(this,"nb",0);A(this,"cam",new I);this.spheres=new Wt(new Es(1,28,14),new dt({vertexShader:Zp,fragmentShader:A_,transparent:!0,depthWrite:!1,blending:jt,side:Ft}),Du);for(let a=0;a<Du;a++)this.spheres.setColorAt(a,this.c.setRGB(0,0,0));this.spheres.frustumCulled=!1,this.spheres.renderOrder=9,this.spheres.instanceMatrix.setUsage(at);let e=new ut;e.setAttribute("position",new De(this.sPos,3).setUsage(at)),e.setAttribute("color",new De(this.sCol,3).setUsage(at));let t=new Uint16Array(go*6);for(let a=0;a<go;a++){let l=a*4;t.set([l,l+1,l+2,l+1,l+3,l+2],a*6)}e.setIndex(new De(t,1)),this.streaks=new nt(e,new St({vertexColors:!0,transparent:!0,depthWrite:!1,blending:jt,side:Ft,toneMapped:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=10;let n=new ut;n.setAttribute("position",new De(this.kPos,3).setUsage(at)),n.setAttribute("aSize",new De(this.kSize,1).setUsage(at)),n.setAttribute("aAlpha",new De(this.kAlpha,1).setUsage(at)),this.smoke=new hi(n,new dt({vertexShader:I_,fragmentShader:P_,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=8;let i=new ut;i.setAttribute("position",new De(this.fPos,3).setUsage(at)),i.setAttribute("aSize",new De(this.fSize,1).setUsage(at)),i.setAttribute("aCol",new De(this.fCol,3).setUsage(at)),i.setAttribute("aSeed",new De(this.fSeed,2).setUsage(at)),this.fire=new hi(i,new dt({vertexShader:D_,fragmentShader:O_,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:jt})),this.fire.frustumCulled=!1,this.fire.renderOrder=9;let r=(a,l)=>new dt({vertexShader:l,fragmentShader:a,transparent:!0,depthWrite:!1,blending:jt,side:Ft}),o=(a,l,c,h)=>{let u=new Wt(a,l,c);for(let f=0;f<c;f++)u.setColorAt(f,this.c.setRGB(0,0,0));return u.frustumCulled=!1,u.renderOrder=h,u.instanceMatrix.setUsage(at),u.count=0,u};this.shocks=o(new Es(1,40,20),r(R_,Zp),Ou,9),this.rings=o(new en(2,2),r(L_,C_),Ou,5),this.group.add(this.pool.mesh,this.rings,this.smoke,this.fire,this.spheres,this.shocks,this.streaks,this.flash.mesh),this.group.visible=!1}setPixelScale(e){this.smoke.material.uniforms.uPx.value=e,this.fire.material.uniforms.uPx.value=e}setRecording(e){this.demos=[];for(let t of e.events){if(t.type!=="demo")continue;let n=t.x,i=t.y,r=t.z;if(t.other!==void 0){let a=Math.max(0,Math.min(e.frames-1,Math.round(t.t*e.hz)-1))*51+3+t.other*8;n=e.data[a],i=e.data[a+1],r=e.data[a+2]}n===void 0||i===void 0||this.demos.push({t:t.t,x:n,y:i,z:r??17})}}update(e,t,n,i,r){this.ns=0,this.nk=0,this.nb=0,this.nh=0,this.nr=0,this.nf=0,this.cam.copy(i),this.flash.begin(),this.pool.begin();let o=!1;if(t&&n>=t.t&&n-t.t<=Uu&&(this.goalBlast(e,t,n-t.t),o=!0),!r)for(let h of this.demos){let u=n-h.t;u<0||u>x_||(this.demoBlast(h,u),o=!0)}if(this.flash.end(),this.pool.end(),this.group.visible=o,!o)return;this.spheres.count=this.nb,this.shocks.count=this.nh,this.shocks.instanceMatrix.needsUpdate=!0,this.nh&&(this.shocks.instanceColor.needsUpdate=!0),this.rings.count=this.nr,this.rings.instanceMatrix.needsUpdate=!0,this.nr&&(this.rings.instanceColor.needsUpdate=!0),this.spheres.instanceMatrix.needsUpdate=!0,this.spheres.instanceColor.needsUpdate=!0;let a=this.streaks.geometry;a.setDrawRange(0,this.ns*6),a.getAttribute("position").needsUpdate=!0,a.getAttribute("color").needsUpdate=!0;let l=this.smoke.geometry;l.setDrawRange(0,this.nk);for(let h of["position","aSize","aAlpha"])l.getAttribute(h).needsUpdate=!0;let c=this.fire.geometry;c.setDrawRange(0,this.nf);for(let h of["position","aSize","aCol","aSeed"])c.getAttribute(h).needsUpdate=!0}goalBlast(e,t,n){let i=t.team??0,[r,o,a]=this.teams[i],l=i===0?1:-1,h=Math.max(0,Math.min(e.frames-1,Math.round(t.t*e.hz)))*51,u=Math.max(-me.goalHalfW+150,Math.min(me.goalHalfW-150,e.data[h])),f=Math.max(me.ballR+40,Math.min(me.goalH-150,e.data[h+2])),d=l*(me.backY-60),g=Math.min(1,n/.03)*Math.exp(-n*8);this.flash.add(u,f,d,2400,g,g*.97,g*.92);let y=Math.min(1,n/.06)*Math.exp(-n*2.4)*.55;this.flash.add(u,f,d-l*300,2e3,r*y,o*y,a*y);let m=Math.min(1,n/.06)*Math.exp(-n*1.6)*.6;this.pool.add(u,2,d-l*600,3e3,r*m,o*m,a*m),this.shock(u,f,d,n,.02,.7,2600,.2+.16*r,.2+.16*o,.2+.16*a);let p=n/.3;if(p<1){let x=(1-p)*(1-p)*1.4;this.sphere(u,f,d,560*(1-Math.exp(-14*n)),x,x*.97,x*.92)}for(let x=0;x<__&&!(this.nf>=wr);x++){let v=t.t*61.7+x*2.93,b=.85+.7*pt(v);if(n>b)continue;let T=n/b,_=(l<0?Math.PI/2:-Math.PI/2)+(pt(v+.1)-.5)*3.4,S=-.1+1.25*pt(v+.2),E=(150+1150*Math.pow(pt(v+.3),.8))*(1-Math.exp(-4.5*n)),M=this.nf*3;this.fPos[M]=u+Math.cos(S)*Math.cos(_)*E,this.fPos[M+1]=Math.max(80,f+Math.sin(S)*E+220*n*n),this.fPos[M+2]=d+Math.cos(S)*Math.sin(_)*E,this.fSize[this.nf]=(320+420*pt(v+.4))*(.45+.55*(1-Math.exp(-5*n)));let w=Math.min(1,n/.04)*(1-T)*(1-T*.2)*.42,L=Math.max(0,1-T*3),D=1-.55*Math.max(0,T-.33)/.67,O=this.nf*3,k=(r+(1-r)*.2)*D,X=(o+(1-o)*.2)*D,q=(a+(1-a)*.2)*D;this.fCol[O]=w*(k+(1-k)*L),this.fCol[O+1]=w*(X+(1-X)*L),this.fCol[O+2]=w*(q+(1-q)*L),this.fSeed[this.nf*2]=pt(v+.5),this.fSeed[this.nf*2+1]=Math.max(0,1-T*2),this.nf++}for(let x=0;x<M_;x++){let v=t.t*97.13+x*3.71,b=.8+.9*pt(v+.11);if(n>b)continue;let T=n/b,_=(l<0?Math.PI/2:-Math.PI/2)+(pt(v)-.5)*3.8,S=.05+1.2*pt(v+.23),E=1400+2600*pt(v+.37),M=1.4,w=V=>{let ne=(1-Math.exp(-M*V))/M;return[u+Math.cos(S)*Math.cos(_)*E*ne,Math.max(6,f+Math.sin(S)*E*ne-600*V*V),d+Math.cos(S)*Math.sin(_)*E*ne]},[L,D,O]=w(n),[k,X,q]=w(Math.max(0,n-.05)),j=(1-T)*(1-T)*(.8+.5*pt(v+.5));this.streak(L,D,O,k,X,q,12,j,j*.95,j*.85,r*j,o*j,a*j)}for(let x=0;x<w_&&!(this.nk>=yo);x++){let v=t.t*43.1+x*6.1,b=n-(.45+.35*pt(v));if(b<0)continue;let T=1+.4*pt(v+.1);if(b>T)continue;let _=b/T,S=(l<0?Math.PI/2:-Math.PI/2)+(pt(v+.2)-.5)*3,E=300+900*pt(v+.3),M=this.nk*3;this.kPos[M]=u+Math.cos(S)*E,this.kPos[M+1]=f+200+260*(b+.6)+200*pt(v+.4),this.kPos[M+2]=d+Math.sin(S)*E,this.kSize[this.nk]=500+500*(1-Math.exp(-2*b)),this.kAlpha[this.nk]=.4*Math.min(1,b/.25)*(1-_)*(1-_),this.nk++}}demoBlast(e,t){let n=e.x,i=e.y,r=Math.max(40,e.z+20),o=t/.22;if(o<1){let c=(1-o)*1.3;this.sphere(n,r,i,230*(1-Math.exp(-14*t)),c,c*.9,c*.6)}for(let c=0;c<E_&&!(this.nf>=wr);c++){let h=e.t*71.3+c*4.19,u=.45+.4*pt(h);if(t>u)continue;let f=t/u,d=pt(h+.1)*Math.PI*2,g=-.2+1.4*pt(h+.2),y=(120+260*pt(h+.3))*(1-Math.exp(-6*t)),m=this.nf*3;this.fPos[m]=n+Math.cos(g)*Math.cos(d)*y,this.fPos[m+1]=Math.max(30,r+Math.sin(g)*y+160*t),this.fPos[m+2]=i+Math.cos(g)*Math.sin(d)*y,this.fSize[this.nf]=(140+200*pt(h+.4))*(.5+.5*(1-Math.exp(-7*t)));let p=Math.min(1,t/.03)*(1-f)*(1-f*.3)*.55,x=this.nf*3;this.fCol[x]=p,this.fCol[x+1]=p*(.78-.6*f),this.fCol[x+2]=p*Math.max(.03,.4-.9*f),this.fSeed[this.nf*2]=pt(h+.5),this.fSeed[this.nf*2+1]=Math.max(0,1-f*2.5),this.nf++}this.shock(n,r,i,t,.01,.4,900,.4,.3,.18);let a=Math.min(1,t/.02)*Math.exp(-t*6);this.flash.add(n,r,i,1100,a,a*.72,a*.38);let l=Math.exp(-t*3.5)*.55;this.pool.add(n,2,i,900,l,l*.55,l*.2);for(let c=0;c<T_;c++){let h=e.t*53.7+c*5.13,u=.55+.5*pt(h+.1);if(t>u)continue;let f=t/u,d=pt(h)*Math.PI*2,g=.15+1.1*pt(h+.2),y=900+1700*pt(h+.3),m=1.6,p=Math.cos(g)*Math.cos(d)*y,x=Math.cos(g)*Math.sin(d)*y,v=Math.sin(g)*y,b=D=>{let O=(1-Math.exp(-m*D))/m;return[n+p*O,Math.max(5,r+v*O-700*D*D),i+x*O]},[T,_,S]=b(t),[E,M,w]=b(Math.max(0,t-.05)),L=(1-f)*(.8+.4*pt(h+.4));this.streak(T,_,S,E,M,w,9,L,L*.82,L*.45,L*.9,L*.42,L*.08)}for(let c=0;c<S_&&!(this.nk>=yo);c++){let h=e.t*31.9+c*7.7,u=.2+.15*pt(h),f=t-u;if(f<0)continue;let d=1.1+.5*pt(h+.1);if(f>d)continue;let g=f/d,y=pt(h+.2)*Math.PI*2,m=(90+160*pt(h+.3))*(1-Math.exp(-3*f)),p=this.nk*3;this.kPos[p]=n+Math.cos(y)*m,this.kPos[p+1]=r+40+220*f+60*pt(h+.4),this.kPos[p+2]=i+Math.sin(y)*m,this.kSize[this.nk]=200+360*(1-Math.exp(-2.5*f)),this.kAlpha[this.nk]=.6*Math.min(1,f/.15)*(1-g)*(1-g),this.nk++}}shock(e,t,n,i,r,o,a,l,c,h){let u=(i-r)/o;if(u<0||u>=1||this.nh>=Ou)return;let f=1-(1-u)*(1-u)*(1-u),d=200+a*f,g=Math.min(1,u*8)*(1-u)*(1-u);this.shocks.setMatrixAt(this.nh,this.m.makeScale(d,d,d).setPosition(e,t,n)),this.shocks.setColorAt(this.nh,this.c.setRGB(l*g,c*g,h*g)),this.nh++;let y=Math.sqrt(Math.max(0,d*d-t*t))+40;if(y>60){let m=y/.9;this.sv.set(m,m,m),this.rings.setMatrixAt(this.nr,this.m.copy(this.flat).scale(this.sv).setPosition(e,3,n)),this.rings.setColorAt(this.nr,this.c.setRGB(l*g*.8,c*g*.8,h*g*.8)),this.nr++}}sphere(e,t,n,i,r,o,a){this.nb>=Du||i<=1||(this.spheres.setMatrixAt(this.nb,this.m.makeScale(i,i,i).setPosition(e,t,n)),this.spheres.setColorAt(this.nb,this.c.setRGB(r,o,a)),this.nb++)}streak(e,t,n,i,r,o,a,l,c,h,u,f,d){if(this.ns>=go)return;let g=e-i,y=t-r,m=n-o,p=e-this.cam.x,x=t-this.cam.y,v=n-this.cam.z,b=y*v-m*x,T=m*p-g*v,_=g*x-y*p,S=Math.hypot(b,T,_);if(S<1e-6)return;b=b/S*a*.5,T=T/S*a*.5,_=_/S*a*.5;let E=this.sPos,M=this.sCol,w=this.ns*12;E.set([e+b,t+T,n+_,e-b,t-T,n-_,i+b*.4,r+T*.4,o+_*.4,i-b*.4,r-T*.4,o-_*.4],w),M.set([l,c,h,l,c,h,u*.15,f*.15,d*.15,u*.15,f*.15,d*.15],w),this.ns++}};function Fu(){return{data:new Float32Array(51),frame:0,alpha:0,clock:0,phase:0,blue:0,orange:0}}var Nu=Math.PI*2,Tr=600;function U_(s,e,t){let n=(e-s)%Nu;return n>Math.PI?n-=Nu:n<-Math.PI&&(n+=Nu),s+n*t}var In=new Float64Array(4),ki=new Float64Array(4),Ce=new Float64Array(9);function Qp(s,e,t){let n=Math.cos(s),i=Math.sin(s),r=Math.cos(e),o=Math.sin(e),a=Math.cos(t),l=Math.sin(t);Ce[0]=n*r,Ce[1]=-i*a-n*o*l,Ce[2]=i*l-n*o*a,Ce[3]=i*r,Ce[4]=n*a-i*o*l,Ce[5]=-n*l-i*o*a,Ce[6]=o,Ce[7]=r*l,Ce[8]=r*a}function Jp(s){let e=Ce[0]+Ce[4]+Ce[8];if(e>0){let t=.5/Math.sqrt(e+1);s[0]=.25/t,s[1]=(Ce[7]-Ce[5])*t,s[2]=(Ce[2]-Ce[6])*t,s[3]=(Ce[3]-Ce[1])*t}else if(Ce[0]>Ce[4]&&Ce[0]>Ce[8]){let t=2*Math.sqrt(1+Ce[0]-Ce[4]-Ce[8]);s[0]=(Ce[7]-Ce[5])/t,s[1]=.25*t,s[2]=(Ce[1]+Ce[3])/t,s[3]=(Ce[2]+Ce[6])/t}else if(Ce[4]>Ce[8]){let t=2*Math.sqrt(1+Ce[4]-Ce[0]-Ce[8]);s[0]=(Ce[2]-Ce[6])/t,s[1]=(Ce[1]+Ce[3])/t,s[2]=.25*t,s[3]=(Ce[5]+Ce[7])/t}else{let t=2*Math.sqrt(1+Ce[8]-Ce[0]-Ce[4]);s[0]=(Ce[3]-Ce[1])/t,s[1]=(Ce[2]+Ce[6])/t,s[2]=(Ce[5]+Ce[7])/t,s[3]=.25*t}}function N_(s,e,t,n,i,r,o,a,l){Qp(s,e,t),Jp(In),Qp(n,i,r),Jp(ki);let c=In[0]*ki[0]+In[1]*ki[1]+In[2]*ki[2]+In[3]*ki[3]<0?-1:1,h=In[0]+(ki[0]*c-In[0])*o,u=In[1]+(ki[1]*c-In[1])*o,f=In[2]+(ki[2]*c-In[2])*o,d=In[3]+(ki[3]*c-In[3])*o,g=1/Math.sqrt(h*h+u*u+f*f+d*d);h*=g,u*=g,f*=g,d*=g;let y=1-2*(f*f+d*d),m=2*(u*f-h*d),p=2*(u*f+h*d),x=1-2*(u*u+d*d),v=2*(u*d-h*f),b=2*(f*d+h*u),T=1-2*(u*u+f*f);if(v>.999999||v<-.999999){a[l+3]=Math.atan2(-m,x),a[l+4]=v>0?Math.PI/2:-Math.PI/2,a[l+5]=0;return}a[l+3]=Math.atan2(p,y),a[l+4]=Math.asin(v),a[l+5]=Math.atan2(b,T)}function bo(s,e){let t=e*s.hz,n=s.frames-1;return t<0?0:t>n?n:t}function ku(s,e,t){let n=bo(s,e),i=Math.floor(n),r=i+1<s.frames?i+1:i,o=n-i,a=s.data,l=i*51,c=r*51,h=t.data;for(let d=0;d<3;d++)h[d]=a[l+d]+(a[c+d]-a[l+d])*o;let u=a[c]-a[l],f=a[c+1]-a[l+1];u*u+f*f>Tr*Tr*4&&(h[0]=a[l],h[1]=a[l+1],h[2]=a[l+2]);for(let d=0;d<6;d++){let g=l+3+d*8,y=c+3+d*8,m=3+d*8,p=a[y]-a[g],x=a[y+1]-a[g+1],v=a[y+2]-a[g+2],b=p*p+x*x+v*v>Tr*Tr?0:o;h[m]=a[g]+p*b,h[m+1]=a[g+1]+x*b,h[m+2]=a[g+2]+v*b;let T=a[g+3],_=a[g+4],S=a[g+5],E=a[y+3],M=a[y+4],w=a[y+5];b===0||T===E&&_===M&&S===w?(h[m+3]=T,h[m+4]=_,h[m+5]=S):_===0&&M===0&&S===0&&w===0?(h[m+3]=U_(T,E,b),h[m+4]=0,h[m+5]=0):N_(T,_,S,E,M,w,b,h,m),h[m+6]=a[g+6]+(a[y+6]-a[g+6])*b,h[m+7]=a[g+7]}return t.frame=i,t.alpha=o,t.clock=s.clock[i],t.phase=s.phase[i],t.blue=s.score[i*2],t.orange=s.score[i*2+1],t}function fl(s,e,t){let n=bo(s,e),i=Math.floor(n),r=i+1<s.frames?i+1:i,o=n-i,a=s.data,l=i*51,c=r*51,h=a[c]-a[l],u=a[c+1]-a[l+1],f=h*h+u*u>Tr*Tr*4?0:o;t[0]=a[l]+h*f,t[1]=a[l+1]+u*f,t[2]=a[l+2]+(a[c+2]-a[l+2])*f}function Bu(s,e,t){return(s.pads[e*5+(t>>3)]&1<<(t&7))!==0}var xo=zi.length,jp=0;for(let s of zi)s.big&&jp++;var F_=new ve().makeScale(0,0,0),Hu=.5,Gn=[.949,.71,.267],Bi=[1,.86,.55];function Kp(s,e,t,n){let i=new Wt(s,e,t);return i.frustumCulled=!1,i.renderOrder=n,i.instanceMatrix.setUsage(at),i}var dl=class{constructor(){A(this,"group",new Nt);A(this,"socket");A(this,"orb");A(this,"lamps",new tn(xo,{billboard:!1,shape:1,order:4}));A(this,"pools",new tn(xo,{billboard:!1,shape:0,order:4}));A(this,"halos",new tn(xo,{billboard:!0,shape:0,floorFade:90,order:9}));A(this,"m",new ve);A(this,"q",new zt);A(this,"p",new I);A(this,"s",new I);A(this,"up",new I(0,1,0));A(this,"on",!0);let e=new St({color:"#0a101d"}),t=new St({color:new re().setRGB(1,.8,.42,Lt),toneMapped:!1});this.socket=Kp(new Ss(1,1.08,1,24).translate(0,.5,0),e,xo,1),this.orb=Kp(new gr(1,2),t,jp,3),this.group.add(this.socket,this.orb,this.lamps.mesh,this.pools.mesh,this.halos.mesh)}age(e,t,n){let i=Math.floor(t),r=Bu(e,i,n);this.on=r;let o=Math.ceil(Hu*e.hz),a=0;for(;a<o&&i-a-1>=0&&Bu(e,i-a-1,n)===r;)a++;return a>=o?Hu:(a+(t-i))/e.hz}update(e,t,n,i,r){let o=1+(i-1)*.55,a=this.m;this.lamps.begin(),this.pools.begin(),this.halos.begin();let l=0;for(let c=0;c<xo;c++){let h=zi[c],u=h.big,f=u?o:i,d=(u?150:56)*f;this.socket.setMatrixAt(c,a.makeScale(d,u?12:7,d).setPosition(h.x,0,h.y)),this.on=!0;let g=e?this.age(e,t,c):Hu,y=this.on,m=y?Math.min(1,g/.3):0,p=1-(1-m)*(1-m),x=!y&&g<.4&&!r?1-g/.4:0,v=u?13:8;if(y){let b=.85*p,T=1-p;this.lamps.add(h.x,v,h.y,(u?170:64)*f,(Gn[0]+(Bi[0]-Gn[0])*T)*b,(Gn[1]+(Bi[1]-Gn[1])*T)*b,(Gn[2]+(Bi[2]-Gn[2])*T)*b);let _=(u?.3:.17)*p;this.pools.add(h.x,1.5,h.y,(u?560:230)*f,Gn[0]*_,Gn[1]*_,Gn[2]*_)}else if(this.lamps.add(h.x,v,h.y,(u?150:56)*f,.07,.05,.02),x>0){let b=x*x*(u?.75:.45);this.pools.add(h.x,1.5,h.y,(u?560:230)*f*(1.5-.5*x),Bi[0]*b,Bi[1]*b,Bi[2]*b),this.halos.add(h.x,(u?110:50)*f,h.y,(u?320:150)*f*(1.4-.4*x),Bi[0]*b,Bi[1]*b,Bi[2]*b)}if(u){if(y){let b=r?0:Math.sin(n*2.1+c)*14;this.q.setFromAxisAngle(this.up,r?0:n*.9+c);let T=54*o*p;this.s.set(T,T,T);let _=130*o+b;this.p.set(h.x,_,h.y),this.orb.setMatrixAt(l,a.compose(this.p,this.q,this.s));let S=r?1:.9+.1*Math.sin(n*3+c),E=.6*p*S;this.halos.add(h.x,_,h.y,230*o*(.6+.4*p),Gn[0]*E,Gn[1]*E,Gn[2]*E)}else this.orb.setMatrixAt(l,F_);l++}}this.socket.instanceMatrix.needsUpdate=!0,this.orb.instanceMatrix.needsUpdate=!0,this.lamps.end(),this.pools.end(),this.halos.end()}};var t0={threshold:.86,knee:.3,bloom:.42,shoulder:.92,saturation:1,contrast:1.03,lift:[1,1,1],gain:[1,1,1],vignette:.2},Vu=5,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );";Be.colorspace_fragment.includes(e0)&&(Be.colorspace_fragment=Be.colorspace_fragment.replace(e0,"gl_FragColor = linearToOutputTexel( max( gl_FragColor, vec4( 0.0 ) ) );"));var n0=`
vec3 clean(vec3 c) {
  return (any(isnan(c)) || any(isinf(c))) ? vec3(0.0) : max(c, vec3(0.0));
}`,k_=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,B_=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
${n0}
vec3 bright(vec3 c) {
  // Brightness for the glow: mostly luminance, so a saturated paint (an orange car) does not glow like a lamp;
  // a part of the brightest channel, so a coloured LED still does.
  float l = mix(dot(c, vec3(0.2126, 0.7152, 0.0722)), max(c.r, max(c.g, c.b)), 0.4);
  float k = uThreshold * uKnee + 1e-4;
  float s = clamp(l - uThreshold + k, 0.0, 2.0 * k);
  s = s * s / (4.0 * k);
  float w = max(s, l - uThreshold) / max(l, 1e-4);
  return c * w;
}
vec3 tap(vec2 uv, inout float wsum) {
  vec3 c = min(clean(texture2D(tSrc, uv).rgb), vec3(8.0));
  // Karis average: each sample weighed by 1 / (1 + its brightness), so a spark a pixel wide, there one frame
  // and gone the next, does not light up a blob that flickers.
  float w = 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
  wsum += w;
  return c * w;
}
void main() {
  vec2 o = uTexel;
  float ws = 0.0;
  vec3 c = tap(vUv, ws);
  c += tap(vUv + vec2(-o.x, -o.y), ws);
  c += tap(vUv + vec2(o.x, -o.y), ws);
  c += tap(vUv + vec2(-o.x, o.y), ws);
  c += tap(vUv + vec2(o.x, o.y), ws);
  gl_FragColor = vec4(bright(c / ws), 1.0);
}`,H_=`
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
}`,V_=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uWeight;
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
  gl_FragColor = vec4(c / 12.0 * uWeight, 1.0);
}`,z_=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform float uShoulder;
uniform float uSat;
uniform float uContrast;
uniform vec3 uLift;
uniform vec3 uGain;
uniform float uVignette;
uniform vec2 uAspect;
varying vec2 vUv;
${n0}
vec3 shoulder(vec3 c) {
  float k = uShoulder;
  float r = 1.0 - k;
  vec3 over = max(c - k, 0.0);
  return min(c, vec3(k)) + r * (1.0 - exp(-over / r));
}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
void main() {
  vec3 c = clean(texture2D(tScene, vUv).rgb);
  vec3 b = clean(texture2D(tBloom, vUv).rgb);
  c += b * uBloom;
  c = shoulder(c);
  // Grade in display space, as the palette was chosen.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, uSat);
  c = (c - 0.45) * uContrast + 0.45;
  c *= mix(uLift, uGain, smoothstep(0.0, 0.8, l));
  // Corners: an ellipse that follows the stage's shape, darker towards the bottom corners less than the top.
  vec2 d = (vUv - 0.5) * uAspect;
  float v = smoothstep(0.35, 1.05, length(d));
  c *= 1.0 - uVignette * v * v;
  // Dither: the dark skies and hazes band at 8 bits without it.
  c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`,pl=class{constructor(e,t,n){A(this,"effects");A(this,"gl");A(this,"target");A(this,"mips",[]);A(this,"cam",new Ki(-1,1,1,-1,0,1));A(this,"quadScene",new ji);A(this,"quad");A(this,"prefilter");A(this,"down");A(this,"up");A(this,"composite");A(this,"w",0);A(this,"h",0);this.gl=e,this.effects=t;let i=jn;this.target=new kn(1,1,{type:i,samples:n,depthBuffer:!0,stencilBuffer:!1}),this.target.texture.colorSpace=Lt,this.target.texture.internalFormat="RGBA8",this.target.isXRRenderTarget=!0;for(let o=0;o<Vu;o++){let a=new kn(1,1,{type:i,depthBuffer:!1,stencilBuffer:!1});a.texture.minFilter=Kt,a.texture.magFilter=Kt,a.texture.generateMipmaps=!1,this.mips.push(a)}let r=(o,a,l=!1)=>new dt({vertexShader:k_,fragmentShader:o,uniforms:a,depthTest:!1,depthWrite:!1,blending:l?jt:ai,transparent:l});this.prefilter=r(B_,{tSrc:{value:null},uTexel:{value:new _e},uThreshold:{value:1},uKnee:{value:.3}}),this.down=r(H_,{tSrc:{value:null},uTexel:{value:new _e}}),this.up=r(V_,{tSrc:{value:null},uTexel:{value:new _e},uWeight:{value:1}},!0),this.composite=r(z_,{tScene:{value:this.target.texture},tBloom:{value:this.mips[0].texture},uBloom:{value:0},uShoulder:{value:.9},uSat:{value:1},uContrast:{value:1},uLift:{value:new I(1,1,1)},uGain:{value:new I(1,1,1)},uVignette:{value:0},uAspect:{value:new _e(1,1)}}),this.quad=new nt(new en(2,2),this.composite),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setLook(e){let t=this.composite.uniforms;t.uBloom.value=e.bloom,t.uShoulder.value=e.shoulder,t.uSat.value=e.saturation,t.uContrast.value=e.contrast,t.uLift.value.set(...e.lift),t.uGain.value.set(...e.gain),t.uVignette.value=e.vignette,this.prefilter.uniforms.uThreshold.value=e.threshold,this.prefilter.uniforms.uKnee.value=e.knee}setSize(e,t){if(e=Math.max(1,Math.round(e)),t=Math.max(1,Math.round(t)),e===this.w&&t===this.h)return;this.w=e,this.h=t,this.target.setSize(e,t);let n=e,i=t;for(let o of this.mips)n=Math.max(1,Math.round(n/2)),i=Math.max(1,Math.round(i/2)),o.setSize(n,i);let r=e/t;this.composite.uniforms.uAspect.value.set(r>1?1:r,r>1?1/r:1).multiplyScalar(1.12)}pass(e,t){this.quad.material=e,this.gl.setRenderTarget(t),this.gl.render(this.quadScene,this.cam)}render(e,t){let n=this.gl;if(!this.effects){n.setRenderTarget(null),n.render(e,t);return}n.setRenderTarget(this.target),n.render(e,t);let i=n.autoClear;n.autoClear=!1;let r=this.prefilter.uniforms;r.tSrc.value=this.target.texture,r.uTexel.value.set(1/this.w,1/this.h),this.pass(this.prefilter,this.mips[0]);let o=this.down.uniforms;for(let l=1;l<Vu;l++){let c=this.mips[l-1];o.tSrc.value=c.texture,o.uTexel.value.set(1/c.width,1/c.height),this.pass(this.down,this.mips[l])}let a=this.up.uniforms;for(let l=Vu-1;l>0;l--){let c=this.mips[l];a.tSrc.value=c.texture,a.uTexel.value.set(1/c.width,1/c.height),a.uWeight.value=.9,this.pass(this.up,this.mips[l-1])}this.pass(this.composite,null),n.autoClear=i}compile(){let e=this.gl.getRenderTarget();for(let t of[this.prefilter,this.down,this.up,this.composite])this.quad.material=t,this.gl.setRenderTarget(t===this.composite?null:this.mips[0]),this.gl.compile(this.quadScene,this.cam);this.gl.setRenderTarget(e)}dispose(){this.target.dispose();for(let e of this.mips)e.dispose();for(let e of[this.prefilter,this.down,this.up,this.composite])e.dispose();this.quad.geometry.dispose()}};var ni=(s,e=1)=>new re(s).multiplyScalar(e);function G_(s){let e=new ji,t=s.light,n=s.ground.day??0,i=ni(t.sky,n?1.25:.12),r=ni(s.haze.colors[0],n?.9:.35).lerp(ni(s.stands.seat,.5),.5),o=ni(s.floor.base,n?1:.75),a=new Es(100,32,16),l=a.attributes.position,c=[],h=new re,u=ni(s.haze.colors[0],n?.6:.9),f=ni(s.haze.colors[1],n?.6:.9);for(let m=0;m<l.count;m++){let p=l.getY(m)/100,x=l.getZ(m)/100;p>.12?h.copy(r).lerp(i,Math.min(1,(p-.12)/.5)):p>-.08?h.copy(r).lerp(x<0?u:f,.1*(1-n*.6)):h.copy(o).multiplyScalar(.6+.4*Math.min(1,-p*2)),c.push(h.r,h.g,h.b)}a.setAttribute("color",new He(c,3)),e.add(new nt(a,new St({vertexColors:!0,side:ln})));let d=(m,p,x,v,b,T)=>{let _=new nt(new en(p,x),new St({color:m,side:Ft}));_.position.set(v,b,T),_.lookAt(0,0,0),e.add(_)},g=s.stands.ledTeam?[s.haze.colors[0],s.haze.colors[1]]:[s.stands.led[0],s.stands.led[1]],y=n?.3:.7;for(let m=0;m<24;m++){let p=m/24*Math.PI*2,x=Math.sin(p)*90,v=Math.cos(p)*90;d(ni(v<0?g[0]:g[1],y),24,2.2,x,4,v)}if(n)d(ni(t.key,40),9,9,-45,85,-30),d(ni(t.key,3),40,40,-42,75,-28);else{for(let p=0;p<8;p++){let x=(p+.5)/8*Math.PI*2;d(ni(t.key,10*(t.keyI/2)),14,6,Math.sin(x)*70,52,Math.cos(x)*70)}d(ni(t.sky,.5),120,120,0,95,0)}return e}function i0(s,e){let t=new mr(s),n=G_(e),i=t.fromScene(n,.02).texture;return t.dispose(),n.traverse(r=>{let o=r;o.isMesh&&(o.geometry.dispose(),o.material.dispose())}),i}var pi=me.sideX,Wn=me.backY,Ps=me.goalDepth,ml=pi+800,gl=Wn+Ps+700,zu=me.cornerSum+1131,W_=1200,It=s=>{let e=parseInt(s.slice(1),16);return new I((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)};function q_(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Sr=s=>s.toFixed(1),mi=150;function X_(s,e){let t=Math.abs(s),n=Math.abs(e);return t<me.goalHalfW+mi&&n<Wn+Ps+mi?!0:t<pi+mi&&n<Wn+mi&&t+n<me.cornerSum+mi*Math.SQRT2}var $_=(()=>{let s=[],e=33*Math.PI/180;for(let t of[.35,1])for(let n=-3600;n<=3600;n+=600){let i=Math.abs(n)/3600,r=i*i*(3-2*i)*t;for(let o of[-4096,0,4096]){let a=350-400*r+o*.08,l=n*.78*Math.max(.45,t),c=28500-3200*r;s.push([a-c*Math.cos(e),l*.92,c*Math.sin(e)])}}return s})();function Er(s,e,t){if(t<=0)return!1;for(let[n,i,r]of $_){if(t>=r-1)continue;let o=r/(r-t);if(X_(n+(s-n)*o,i+(e-i)*o))return!0}return!1}var _o=`
uniform vec3 uCam;
bool hidesArena(vec3 p) {
  vec3 d = p - uCam;
  if (d.y >= -1.0) return false;
  float t = -uCam.y / d.y;
  if (t <= 1.0) return false;
  vec2 h = abs((uCam + d * t).xz);
  if (h.x < ${Sr(me.goalHalfW+mi)} && h.y < ${Sr(Wn+Ps+mi)}) return true;
  return h.x < ${Sr(pi+mi)} && h.y < ${Sr(Wn+mi)} && h.x + h.y < ${Sr(me.cornerSum+mi*Math.SQRT2)};
}
`,Y_=`
varying vec3 vP;
void main() {
  vP = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Z_=`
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
varying vec3 vP;
${Ls}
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
  col += mix(uTeam0, uTeam1, smoothstep(-2500.0, 2500.0, w.y)) * uSpill * 0.22 * exp(-max(dO, 0.0) / 2000.0);
  float rd = abs(dO - 640.0);
  col = mix(col, mix(team, vec3(1.0), 0.2), uRing * (band(rd, 12.0) * 0.9 + 0.25 * (1.0 - smoothstep(12.0, 220.0, rd))));
  col *= uSun;
  col = mix(col, uFar, smoothstep(9000.0, 30000.0, d));
  gl_FragColor = vec4(col, 1.0);
}
`,Q_=`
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
varying float vFace;
void main() {
  vP = position;
  vU = aU;
  // A stand that comes down round the corners is the full profile scaled: its
  // seats keep their real size (fewer rows), its walls and ribbons scale with it.
  vV = mod(aK, 10.0) > 0.5 && mod(aK, 10.0) < 1.5 ? aV : aV / aS;
  vK = aK;
  // How squarely this section faces the camera's side of the arena (1: it stands
  // between the camera and the pitch). Off for a camera over the middle.
  float cl = length(uCam.xz);
  vFace = cl > 4000.0 ? dot(uCam.xz / cl, aN) : -1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,J_=`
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
varying vec3 vP;
varying float vU;
varying float vV;
varying float vK;
varying float vFace;
${Ls}
${_o}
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
  float ends = uTifo * step(${Sr(gl-300)}, abs(vP.z)) * step(abs(vP.x), 3600.0);
  // Chevron boards round the corners and behind the goals, pointing at the goal and sliding toward it.
  float chevZone = uTifo * step(4600.0, abs(vP.z));
  vec3 col;
  if (kind < 0.5) {
    // The front wall: dark, boards in a faint glow of the ribbon colour, a lit line along the top.
    col = uFascia * lit;
    col += led * 0.09 * stripes(vU, 1500.0, 0.86) * fill(abs(vV - 200.0) - 120.0) * (1.0 - chevZone);
    col = mix(col, led * (0.85 + 0.15 * sin(sRun / 1100.0 - uTime * 2.1)), band(vV - 390.0, 14.0) * 0.85);
    float cb = stripes(abs(vP.x) - abs(vV - 200.0) + uTime * 300.0, 520.0, 0.3);
    col = mix(col, led * 0.8, cb * fill(abs(vV - 200.0) - 110.0) * chevZone * 0.75);
    // At the finals, along the sides: LED boards in panels laid out from halfway (a gap on
    // the line, each half in its team's colour), a slow light running out from halfway.
    vec2 bq = vec2((fract(abs(vP.z) / 1800.0) - 0.5) * 1800.0, vV - 200.0);
    float panelB = fill(abs(bq.y) - 120.0) * fill(abs(bq.x) - 860.0) * uShow * (1.0 - chevZone);
    float wipe = smoothstep(0.82, 1.0, fract(sRun / 7000.0 - uTime * 0.11));
    vec3 ad = led * (0.32 + 0.2 * smoothstep(-120.0, 120.0, bq.y) + 0.5 * wipe);
    ad = mix(ad, mix(led, vec3(1.0), 0.35), band(bq.y + 105.0, 6.0) * 0.8);
    col = mix(col, ad, panelB);
  } else if (kind < 1.5) {
    // Seats in rows, most taken: a person is a soft blob in a shirt of the crowd's colours
    // or a team's. One aisle every 28 seats. Far away, the average.
    vec2 cell = vec2(vU / 64.0, vV / 105.0);
    vec2 id = floor(cell);
    vec2 f = fract(cell);
    float h1 = hash12(id + tier * 37.0);
    float h2 = hash12(id + 91.7);
    float h3 = hash12(id + 13.3);
    vec3 shirt = h2 < 0.5 ? mix(uC0, uC1, h2 * 2.0) : mix(uC1, uC2, h2 * 2.0 - 1.0);
    // A crowd in every colour: a bright hue per head, softened.
    vec3 hc = clamp(abs(fract(fract(h2 * 7.31) + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
    shirt = mix(shirt, mix(vec3(0.62), hc * 0.8, 0.6), uHue);
    shirt = mix(shirt, team, step(h3, uTeamShare) * 0.85);
    float aisle = step(fract((id.x + 0.5) / 28.0), 1.0 / 28.0);
    float person = step(h1, uFill) * (1.0 - aisle);
    float blob = 1.0 - smoothstep(0.3, 0.44, length((f - vec2(0.5, 0.6)) * vec2(1.0, 0.75)));
    vec3 seat = mix(uSeat, uStruct * 1.2, aisle);
    vec3 c = mix(seat, mix(seat, shirt, 0.8), person * blob);
    c *= 0.7 + 0.3 * smoothstep(0.0, 0.3, f.y);
    vec2 fwc = fwidth(cell);
    float far = smoothstep(0.15, 0.4, max(fwc.x, fwc.y));
    vec3 avgShirt = mix(mix((uC0 + uC1 + uC2) / 3.0, vec3(0.68, 0.64, 0.62), uHue), (uTeam0 + uTeam1) * 0.5, uTeamShare * 0.85);
    vec3 avg = mix(uSeat, mix(avgShirt, team, uTeamShare * 0.6), uFill * 0.42) * 0.86;
    float screen = 0.0;
    if (ends > 0.5) {
      // Most in the team's shirt, some in white or their own colours, scarves up in a slow
      // wave; the front tier gives its centre to a big dark screen in the team's colour.
      vec3 own = h3 < 0.5 ? mix(uC0, uC1, h3 * 2.0) : mix(uC1, uC2, h3 * 2.0 - 1.0);
      vec3 fan = h2 < 0.62 ? team * 0.8 : (h2 < 0.8 ? vec3(0.8) : own);
      fan *= 0.85 + 0.25 * smoothstep(-0.3, 1.0, sin(vU / 700.0 - uTime * 2.4 + tier));
      c = mix(seat, mix(seat, fan, 0.85), person * blob);
      c *= 0.7 + 0.3 * smoothstep(0.0, 0.3, f.y);
      avg = mix(uSeat, mix(team * 0.8, vec3(0.6), 0.35), uFill * 0.42) * 0.86;
      vec2 sq = vec2(abs(vP.x), vV - 1300.0);
      float sd = sdBox(sq, vec2(1500.0, 520.0));
      screen = fill(sd) * step(tier, 0.5);
      vec3 scr = team * (0.1 + 0.08 * smoothstep(520.0, -520.0, sq.y));
      scr = mix(scr, mix(team, vec3(1.0), 0.25) * 0.7, stripes(abs(vP.x) - abs(sq.y) * 0.9 + uTime * 300.0, 640.0, 0.26) * fill(sdBox(sq, vec2(1250.0, 300.0))));
      scr = mix(scr, uFascia * 0.6, band(sd + 40.0, 40.0));
      c = mix(c, scr, screen);
      avg = mix(avg, scr, screen);
    }
    col = mix(c, avg, far) * mix(lit, 1.0, screen);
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
      col += mix(team, vec3(1.0), 0.4) * min(spot, 1.0) * 0.2 * uShow * (1.0 - screen);
      // A flash is a point (a phone held up); far off, where a seat is under a pixel, the seat.
      float flash = step(0.998, hash12(id + floor(uTime * 7.0) * 7.31)) * person;
      float dotF = 1.0 - smoothstep(0.06, 0.16, length((f - vec2(0.5, 0.78)) * vec2(1.0, 0.6)));
      col += vec3(0.8) * flash * mix(dotF, 0.6, far) * uShow;
    }
  } else if (kind < 2.5) {
    // The riser between tiers: an LED ribbon in panels.
    col = uFascia * lit;
    float panel = (0.78 + 0.22 * stripes(vU, 900.0, 0.92)) * (0.82 + 0.18 * sin(vU / 1400.0 - uTime * 1.6 + tier * 1.3));
    float chev = stripes(abs(vP.x) - abs(vV - 190.0) + uTime * 300.0, 520.0, 0.3);
    float pat = mix(panel, 0.35 + 0.6 * chev, chevZone);
    col = mix(col, led * pat, fill(abs(vV - 190.0) - 120.0) * 0.85);
  } else if (kind < 3.5) {
    col = uStruct * lit;
  } else {
    // A stand's end wall: the structure's colour a shade lighter, a lit line under its top edge.
    col = uStruct * lit * 1.25;
    col = mix(col, led * 0.85, band(vV - 40.0, 10.0) * 0.8);
  }
  gl_FragColor = vec4(col, 1.0);
}
`,K_=`
attribute vec3 aCol;
attribute float aGlow;
attribute float aU;
varying vec3 vC;
varying vec3 vN;
varying vec3 vP;
varying float vG;
varying float vU;
void main() {
  vC = aCol;
  vU = aU;
  vN = normal;
  vP = position;
  vG = aGlow;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,j_=`
uniform vec3 uSky;
uniform vec3 uGround;
uniform vec3 uKey;
uniform vec3 uKeyDir;
uniform float uLit;
uniform float uTime;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
varying vec3 vC;
varying vec3 vN;
varying vec3 vP;
varying float vG;
varying float vU;
${Ls}
${_o}
void main() {
  if (hidesArena(vP)) discard;
  if (vG > 1.5 && vG < 2.5) {
    gl_FragColor = vec4(vC, 1.0);
    return;
  }
  if (vG > 5.5) {
    // An LED line in the team colour of its half, a slow light running along it.
    // The light runs out from halfway toward each end (s: round the bowl from the far side's middle).
    vec3 team = mix(uTeam0, uTeam1, smoothstep(-60.0, 60.0, vP.z));
    float s = atan(abs(vP.z), vP.x) * 8000.0;
    float run = 0.7 + 0.3 * smoothstep(0.75, 1.0, fract(s / 5000.0 - uTime * 0.12));
    gl_FragColor = vec4(mix(team, vec3(1.0), 0.18) * run, 1.0);
    return;
  }
  vec3 n = normalize(vN);
  vec3 amb = mix(uGround, uSky, n.y * 0.5 + 0.5);
  vec3 c = vC * (amb * 0.6 + uKey * max(dot(n, uKeyDir), 0.0) * 0.55) * uLit;
  float wall = step(abs(n.y), 0.5);
  if (vG > 0.5 && vG < 1.5) {
    // Lit windows in bands on the walls.
    float h = fract(vP.y / 520.0);
    float win = fill(abs(h - 0.55) * 520.0 - 70.0) * wall;
    c = mix(c, vec3(1.0, 0.72, 0.42), win * 0.75);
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
    c = mix(mix(c, warm, open), mix(c, warm, 0.32), far * wall * step(st, 1.5));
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
    // At street level, shopfronts: lit glass between dark piers, an awning line over them.
    float sh = step(vP.y, 380.0) * step(40.0, vP.y);
    float pier = 1.0 - smoothstep(0.38, 0.44, abs(fract(cell.x * 0.5) - 0.5));
    vec3 shop = mix(vec3(1.0, 0.8, 0.55) * (0.7 + 0.3 * hash12(floor(vec2(cell.x * 0.5, 0.0)) + vC.rg * 91.0)), c * 0.4, pier);
    c = mix(c, shop, sh);
    c = mix(c, vec3(0.12), band(vP.y - 400.0, 18.0));
  }
  gl_FragColor = vec4(c, 1.0);
}
`;function wo(s){let e=ml,t=gl,n=zu,i=W_,r=[],o=(l,c,h,u)=>{let f=r[r.length-1];r.push({x:l,y:c,nx:h,ny:u,u:f?f.u+Math.hypot(l-f.x,c-f.y):0})};if(s){let l=[];for(let c of[-1,1]){r.length=0;let h=12;for(let u=0;u<=h;u++){let f=-(n-e)+2*(n-e)*u/h;o(c*e,c*f,c,0)}l.push(r.slice())}return l}let a=[[e,-(n-e)],[e,n-e],[n-t,t],[-(n-t),t],[-e,n-e],[-e,-(n-e)],[-(n-t),-t],[n-t,-t]];for(let l=0;l<a.length;l++){let[c,h]=a[(l+a.length-1)%a.length],[u,f]=a[l],[d,g]=a[(l+1)%a.length],y=Math.hypot(u-c,f-h),m=Math.hypot(d-u,g-f),p=(u-c)/y,x=(f-h)/y,v=(d-u)/m,b=(g-f)/m,T=Math.acos(Math.max(-1,Math.min(1,p*v+x*b))),_=i*Math.tan(T/2),S=u-p*_,E=f-x*_,M=S-x*i,w=E+p*i,L=Math.atan2(x,p)-Math.PI/2,D=6;for(let O=0;O<=D;O++){let k=L+T*O/D;o(M+i*Math.cos(k),w+i*Math.sin(k),Math.cos(k),Math.sin(k))}}return r.push({...r[0],u:r[r.length-1].u+Math.hypot(r[0].x-r[r.length-1].x,r[0].y-r[r.length-1].y)}),[r]}var Xu=(()=>{let s=wo(!1)[0];return s[s.length-1].u})();function o0(s){let e=[],t=0,n=0,i=(r,o,a)=>{e.push([t,n,t+r,n+o,a]),t+=r,n+=o};return i(0,450,0),i(220,0,3),s.forEach(([r,o],a)=>{i(r,r*o,1+10*a),a<s.length-1&&(i(0,380,2+10*a),i(220,0,3))}),i(0,700,3),i(300,0,3),e}function $u(s,e){let t=[s[0]];for(let n=1;n<s.length;n++){let i=s[n-1],r=s[n],o=Math.max(1,Math.ceil((r.u-i.u)/e));for(let a=1;a<=o;a++){let l=a/o,c=i.nx+(r.nx-i.nx)*l,h=i.ny+(r.ny-i.ny)*l,u=Math.hypot(c,h)||1;t.push({x:i.x+(r.x-i.x)*l,y:i.y+(r.y-i.y)*l,nx:c/u,ny:h/u,u:i.u+(r.u-i.u)*l})}}return t}var vl=1700,Gu=(s,e=vl,t=0)=>{if(s<e)return t;let n=Math.min(1,Math.max(0,(s-e)/(6100-e))),i=Math.max(.1,t);return i+(1-i)*n*n*(3-2*n)},s0=4100,Mo=900,Wu=300,a0=1500;function e2(s){let e={pos:[],nor:[],u:[]},t={pos:[],nor:[],u:[]},n=(c,h,u,f)=>{for(let d of[0,1,2,0,2,3])c.pos.push(h[d][0],h[d][2],h[d][1]),c.nor.push(u[0],u[2],u[1]),c.u.push(f[d])},i=(c,h,u)=>[c.x+c.nx*h,c.y+c.ny*h,u],r=Mo,o=Mo+Wu,a=a0;for(let c=0;c<s.length-1;c++){let h=s[c],u=s[c+1],f=[h.u,u.u,u.u,h.u],d=[-(h.nx+u.nx)/2,-(h.ny+u.ny)/2,0];n(e,[i(h,r,0),i(u,r,0),i(u,r,a),i(h,r,a)],d,f),n(e,[i(h,o,0),i(u,o,0),i(u,o,a),i(h,o,a)],[-d[0],-d[1],0],f),n(e,[i(h,r,a),i(u,r,a),i(u,o,a),i(h,o,a)],[0,0,1],f);let g=r-140,y=o+90,m=230,p=Math.hypot(y-g,m),x=[d[0]*(m/p),d[1]*(m/p),(y-g)/p];n(t,[i(h,g,a),i(u,g,a),i(u,y,a+m),i(h,y,a+m)],x,f)}for(let[c,h]of[[s[0],s[1]],[s[s.length-1],s[s.length-2]]]){let u=c.x-h.x,f=c.y-h.y,d=Math.hypot(u,f)||1;n(e,[i(c,r,0),i(c,o,0),i(c,o,a),i(c,r,a)],[u/d,f/d,0],[0,0,0,0])}let l=c=>{let h=new ut;return h.setAttribute("position",new He(c.pos,3)),h.setAttribute("normal",new He(c.nor,3)),h.setAttribute("aU",new He(c.u,1)),h};return{wall:l(e),roof:l(t)}}function l0(s,e=vl,t=220){let n=$u(wo(!1)[0],t).slice(0,-1),i=0;for(let a=1;a<n.length;a++)n[a].y*s<n[i].y*s&&(i=a);let r=[],o=Xu;for(let a=0;a<n.length;a++){let l=(i+a)%n.length,c=n[l];if(c.y*s<e)continue;let h=l<i?c.u+o:c.u;r.push({...c,u:h})}return r}function t2(s,e=vl,t=0){if(s==="ends")return[-1,1].map(c=>{let h=l0(c,t>0?0:e);return{run:h,scale:h.map(u=>Gu(Math.abs(u.y),e,t))}});let n=s==="sides",i=wo(n);if(n)return i.map(c=>({run:c,nx:c[0].nx,ny:c[0].ny}));let r=i[0].slice(0,-1),o=7,a=Xu,l=[];for(let c=0;c<r.length/o;c++){let h=[];for(let f=c*o+3;f<=c*o+o+3;f++){let d=r[f%r.length];h.push(f>=r.length?{...d,u:d.u+a}:d)}let u=r[c*o+o-1];l.push({run:h,nx:u.nx,ny:u.ny})}return l}function n2(s,e,t){for(let n=0;n<6e3;n+=50){let i=!0;for(let[r,o,a,l]of e){let c=r*t+n,h=a*t+n;if(Er(s.x+s.nx*c,s.y+s.ny*c,o*t)||Er(s.x+s.nx*h,s.y+s.ny*h,l*t)){i=!1;break}}if(i)return n}return 6e3}function i2(s,e){return t2(s.stands.layout,s.stands.from,s.stands.low).map(t=>{let n=t.scale?t.run:$u(t.run,300),i=t.scale??n.map(()=>1),r=n.map((o,a)=>{let l=n2(o,e,i[a]);return l?{...o,x:o.x+o.nx*l,y:o.y+o.ny*l}:o});return{...t,run:r,scale:i}})}function s2(s){if(s.stands.layout==="none")return null;let e=o0(s.stands.tiers),t=i2(s,e),n=[],i=[],r=[],o=[],a=[],l=[],c=[];for(let{run:u,nx:f,ny:d,scale:g}of t){let y=x=>f??x.nx,m=x=>d??x.ny,p=x=>g?g[x]:1;for(let[x,v,b,T,_]of e){let S=n.length/3;u.forEach((E,M)=>{let w=p(M),L=x*w,D=v*w,O=b*w,k=T*w;n.push(E.x+E.nx*L,D,E.y+E.ny*L,E.x+E.nx*O,k,E.y+E.ny*O),i.push(E.u,E.u),r.push(0,Math.hypot(O-L,k-D)),o.push(_,_),a.push(w,w),l.push(y(E),m(E),y(E),m(E))});for(let E=0;E<u.length-1;E++){let M=S+2*E;c.push(M,M+2,M+1,M+1,M+2,M+3)}}for(let x of[0,u.length-1]){let v=u[x],b=p(x);for(let[T,_,S,E]of e){if(S-T<1)continue;let M=T*b,w=_*b,L=S*b,D=E*b,O=n.length/3;n.push(v.x+v.nx*M,0,v.y+v.ny*M,v.x+v.nx*L,0,v.y+v.ny*L,v.x+v.nx*M,w,v.y+v.ny*M,v.x+v.nx*L,D,v.y+v.ny*L),i.push(M,L,M,L),r.push(w,D,0,0),o.push(4,4,4,4),a.push(b,b,b,b),l.push(y(v),m(v),y(v),m(v),y(v),m(v),y(v),m(v)),c.push(O,O+1,O+2,O+2,O+1,O+3)}}}let h=new ut;return h.setAttribute("position",new He(n,3)),h.setAttribute("aU",new He(i,1)),h.setAttribute("aV",new He(r,1)),h.setAttribute("aK",new He(o,1)),h.setAttribute("aS",new He(a,1)),h.setAttribute("aN",new He(l,2)),h.setIndex(c),h.computeBoundingSphere(),h}function r0(s,e,t){let n=[],i=[],r=[],o=e.reduce((u,f)=>u+f[0],0)/e.length,a=e.reduce((u,f)=>u+f[1],0)/e.length,l=t?e.length:e.length-1,c=(u,f,d,g,y)=>{n.push(u.x+u.nx*f,d,u.y+u.ny*f),i.push(u.nx*g,y,u.ny*g),r.push(u.u)};for(let u=0;u<l;u++){let[f,d]=e[u],[g,y]=e[(u+1)%e.length],m=y-d,p=-(g-f),x=Math.hypot(m,p)||1;m/=x,p/=x;let v=(f+g)/2-o,b=(d+y)/2-a;(t?m*v+p*b<0:m>0)&&(m=-m,p=-p);for(let T=0;T<s.length-1;T++){let _=s[T],S=s[T+1];c(_,f,d,m,p),c(S,f,d,m,p),c(S,g,y,m,p),c(_,f,d,m,p),c(S,g,y,m,p),c(_,g,y,m,p)}}if(t&&e.length===4)for(let[u,f]of[[s[0],s[1]],[s[s.length-1],s[s.length-2]]]){let d=u.x-f.x,g=u.y-f.y,y=Math.hypot(d,g)||1,m={...u,nx:u.nx,ny:u.ny};for(let p of[0,1,2,0,2,3]){let[x,v]=e[p];n.push(m.x+m.nx*x,v,m.y+m.ny*x),i.push(d/y,0,g/y),r.push(u.u)}}let h=new ut;return h.setAttribute("position",new He(n,3)),h.setAttribute("normal",new He(i,3)),h.setAttribute("aU",new He(r,1)),h}var qu=class{constructor(){A(this,"parts",[]);A(this,"pending",null);A(this,"col",new re)}piece(e){this.pending=[],e();let t=this.pending;this.pending=null;let n=t.some(i=>{i.computeBoundingBox();let r=i.boundingBox;for(let o of[r.min.x,r.max.x])for(let a of[r.min.z,r.max.z])for(let l of[r.min.y,r.max.y])if(Er(o,a,l))return!0;return!1});if(n)for(let i of t)i.dispose();else this.parts.push(...t);return!n}add(e,t,n,i,r,o=0,a=0,l=0,c){let h=e;e.index&&(h=e.toNonIndexed(),e.dispose()),a&&h.rotateY(a),h.translate(t,i,n);let u=h.getAttribute("position").count,f=new Float32Array(u*3),d=It(r);for(let g=0;g<u;g++){let y=l&&c?1+(c()-.5)*l:1;(g%3===0||!l)&&this.col.setRGB(d.x*y,d.y*y,d.z*y),f[g*3]=this.col.r,f[g*3+1]=this.col.g,f[g*3+2]=this.col.b}h.setAttribute("aCol",new De(f,3)),h.setAttribute("aGlow",new De(new Float32Array(u).fill(o),1)),h.getAttribute("aU")||h.setAttribute("aU",new De(new Float32Array(u),1)),h.deleteAttribute("uv"),h.getAttribute("normal")||h.computeVertexNormals(),(this.pending??this.parts).push(h)}geometry(){if(!this.parts.length)return null;let e=Ga(this.parts,!1);for(let t of this.parts)t.dispose();return e}},Mn=(s,e,t)=>new yn(s,t,e).translate(0,t/2,0),yl=class{constructor(e){A(this,"keyDir",e);A(this,"group",new Nt);A(this,"groundMat");A(this,"team0",It(Rt[0]));A(this,"team1",It(Rt[1]));A(this,"built",[]);A(this,"cam",{value:new I});A(this,"time",{value:0});let t=new nt(new en(12e4,12e4).rotateX(-Math.PI/2).translate(0,-6,0),new dt({vertexShader:Y_,fragmentShader:Z_,uniforms:{uA:{value:new I},uB:{value:new I},uApron:{value:new I},uFar:{value:new I},uPattern:{value:0},uSpill:{value:0},uRing:{value:0},uSun:{value:1},uDay:{value:0},uTeam0:{value:It(Rt[0])},uTeam1:{value:It(Rt[1])}}}));t.renderOrder=-1,this.groundMat=t.material,this.group.add(t)}setVenue(e){for(let i of this.built){this.group.remove(i);let r=i;r.geometry.dispose(),r.material.dispose()}this.built=[];let t=this.groundMat.uniforms;t.uA.value.copy(It(e.ground.a)),t.uB.value.copy(It(e.ground.b)),t.uApron.value.copy(It(e.ground.apron)),t.uFar.value.copy(It(e.ground.far)),t.uPattern.value=e.ground.pattern,t.uSpill.value=e.ground.spill,t.uRing.value=e.ground.ring,t.uSun.value=e.ground.sun??1,t.uDay.value=e.ground.day??0;let n=s2(e);if(n){let i=e.stands,r=new nt(n,new dt({vertexShader:Q_,fragmentShader:J_,uniforms:{uSeat:{value:It(i.seat)},uC0:{value:It(i.crowd[0])},uC1:{value:It(i.crowd[1])},uC2:{value:It(i.crowd[2])},uTeam0:{value:this.team0},uTeam1:{value:this.team1},uFascia:{value:It(i.fascia)},uStruct:{value:It(i.struct)},uLed0:{value:It(i.led[0])},uLed1:{value:It(i.led[1])},uFill:{value:i.fill},uTeamShare:{value:i.teamShare},uHue:{value:i.hue??0},uLit:{value:i.lit},uLedTeam:{value:i.ledTeam?1:0},uTifo:{value:i.tifo?1:0},uShow:{value:i.show??0},uPerim:{value:Xu},uTime:this.time,uCam:this.cam},side:Ft}));r.renderOrder=-1,this.add(r)}this.scenery(e)}update(e,t){this.cam.value.copy(e),this.time.value=t}add(e){this.built.push(e),this.group.add(e)}scenery(e){let t=e.props,n=q_(e.decals*7919+17+e.name.length*131),i=new qu,r=[],o=It(t.lampColor),a=e.stands.layout,l=e.stands.from??vl,c=o0(e.stands.tiers),h=c[c.length-1][2],u=(p,x)=>Math.max(p-ml,x-gl,(p+x-zu)*Math.SQRT1_2),f=(p,x,v)=>{let b=Math.abs(p),T=Math.abs(x);if(b<pi+900+v&&T<Wn+Ps+600+v||b+T<me.cornerSum+1500+v)return!1;let _=u(b,T);return a==="ring"&&_<h+v||a==="sides"&&b>ml-v&&T<zu-ml+v||a==="ends"&&_>-v&&_<h*Gu(T+v,l,e.stands.low)+v||t.arcades&&T>s0-v&&_<Mo+Wu+v?!1:T>Wn+Ps+600||b>pi+900},d=p=>5600+1500*(p/5600)**2,g=p=>300+4200*(p/6e3)**2.4;if(t.trees>0){let p=new gr(1,1),x=0;for(let v=0;x<t.trees&&v<t.trees*40;v++){let b=(n()*2-1)*9e3,T=(n()*2-1)*12500;if(!f(b,T,350)||Math.abs(T)>12500||Math.hypot(b,T)>14e3||t.swoops&&Math.abs(Math.abs(b)-d(Math.abs(T)))<650&&g(Math.abs(T))<1800||t.towers&&Math.abs(Math.abs(b)-3600)<1200&&Math.abs(Math.abs(T)-8200)<1200||t.towers&&Math.abs(b)<2900&&Math.abs(T)>6400&&Math.abs(T)<10400)continue;let _=.8+n()*.6,S=t.treeColors[Math.floor(n()*t.treeColors.length)];i.piece(()=>{i.add(new Ss(22*_,34*_,360*_,5).translate(0,180*_,0),b,T,0,"#3a2b24"),i.add(p.clone().scale(380*_,300*_,380*_),b,T,520*_,S,0,0,.22,n),i.add(p.clone().scale(260*_,220*_,260*_),b+160*_,T-120*_,700*_,S,0,0,.22,n)})&&x++}}if(t.lamps>0){let p=t.towers,x=[],v=t.lamps;for(let b=0;b<v;b++){let _=(b+.5)/v*Math.PI*2,S=Math.cos(_),E=Math.sin(_),M=Math.min((pi+700)/Math.max(Math.abs(S),.001),(Wn+Ps+450)/Math.max(Math.abs(E),.001));x.push([S*M,E*M])}for(let[b,T]of x)p?i.piece(()=>{i.add(Mn(110,110,220),b,T,0,"#4a4352"),i.add(Mn(130,130,120),b,T,220,e.props.lampColor,2),i.add(new Li(150,90,4).rotateY(Math.PI/4).translate(0,45,0),b,T,340,"#2a2432")})&&r.push([b,280,T,260]):i.piece(()=>{i.add(Mn(28,28,520),b,T,0,"#252a33"),i.add(Mn(80,80,40),b,T,520,e.props.lampColor,2)})&&r.push([b,540,T,220])}if(t.towers){let p=(x,v,b,T)=>i.piece(()=>{let _=0;i.add(Mn(b*1.25,b*1.25,160),x,v,0,"#4a3c4c"),_=160;for(let S=0;S<T;S++){let E=b-S*(b*.17);i.add(Mn(E,E,520),x,v,_,"#7a2a36",1),_+=520,i.add(new Li(E*.95,320,4).rotateY(Math.PI/4).translate(0,160,0),x,v,_-40,"#33283c"),_+=140}i.add(new Li(70,560,6).translate(0,280,0),x,v,_+120,"#d8b06a")});for(let x of[-1,1]){p(0,x*9300,1500,4);for(let v of[-1,1])p(v*3600,x*8200,1100,3)&&r.push([v*3600,300,x*7500,380])}}if(t.swoops){let p=new zt,x=new I(0,0,1),v=new I;for(let b of[-1,1])i.piece(()=>{for(let _=0;_<48;_++){let S=-6e3+12e3*_/48,E=-6e3+12e3*(_+1)/48,M=[b*d(Math.abs(S)),S,g(Math.abs(S))],w=[b*d(Math.abs(E)),E,g(Math.abs(E))];v.set(w[0]-M[0],w[2]-M[2],w[1]-M[1]);let L=v.length()+6;p.setFromUnitVectors(x,v.normalize());let D=(M[0]+w[0])/2,O=(M[1]+w[1])/2,k=(M[2]+w[2])/2;i.add(new yn(420,150,L).applyQuaternion(p),D,O,k,"#f1f3f6");let X=Rt[O<0?0:1];i.add(new yn(300,40,L).applyQuaternion(p),D,O,k-100,X,2)}for(let _ of[-1400,1400])i.add(Mn(120,120,g(Math.abs(_))),b*d(Math.abs(_)),_,0,"#dfe3e8")})}if(t.arcades){let p=x=>[Mo-140,Mo+Wu+90].some(v=>Er(x.x+x.nx*v,x.y+x.ny*v,a0+230));for(let x of[-1,1]){let v=[],b=()=>{if(v.length>2){let{wall:T,roof:_}=e2(v);i.add(T,0,0,0,"#cbb89a",3),i.add(_,0,0,0,"#a9532c",0,0,.12,n)}v=[]};for(let T of l0(x,s0,140))p(T)?b():v.push(T);b()}}if(t.city){let p=[],x=["#7a5242","#8a6048","#666a76","#575e6e","#776e64","#4e5a6c","#8a7a68"],v=(T,_,S,E,M)=>{if(p.some(([O,k,X,q])=>Math.abs(O-T)<(X+S)/2+260&&Math.abs(k-_)<(q+E)/2+260))return;let w=x[Math.floor(n()*x.length)],L=n()<.5;i.piece(()=>{i.add(Mn(S,E,M),T,_,0,w,4),L&&i.add(Mn(S*.3,E*.3,260),T,_,M,"#3a3d44")})&&p.push([T,_,S,E])};for(let T of[-1,1]){let _=-4600;for(;_<4600;){let S=1300+n()*900,E=1500+n()*900,M=_+S/2,w=T*(pi+900+E/2),L=Math.abs(M)+S/2;L<6e3&&u(Math.abs(w)-E/2,L)>h*Gu(L,l)+50&&v(w,M,S,E,1800+n()*2600),_+=S+260}}for(let T=0;p.length<60&&T<4e3;T++){let _=(n()*2-1)*13e3,S=(n()*2-1)*15500,E=1100+n()*1600,M=1e3+n()*1500,w=Math.max(E,M)*.6;if(Math.hypot(_,S)>17500||!f(_,S,w+300)||_<-800&&Math.abs(S)>Wn-600&&u(Math.abs(_),Math.abs(S))<h+7e3)continue;let L=Math.min(1,Math.max(0,(u(Math.abs(_),Math.abs(S))-h)/5e3));v(_,S,E,M,2200+n()*2600+L*n()*6e3)}let b=(T,_,S)=>{i.piece(()=>{i.add(Mn(150,150,7200),T,_,0,"#d1a12c"),i.add(Mn(200,200,260),T,_,7200,"#2e3138"),i.add(new yn(5200,150,150).translate(1900,0,0),T,_,7530,"#d1a12c",0,S),i.add(new yn(400,260,260).translate(-1500,0,0),T,_,7400,"#555a62",0,S),i.add(new Li(110,700,4).translate(0,350,0),T,_,7460,"#d1a12c")})&&r.push([T,8180,_,120])};b(-3400,11200,.6),b(4200,-11800,2.4)}let y=[];if(t.pillars){let p=(x,v)=>{let b=It(Rt[v<0?0:1]),T=[];for(let S=0;S<18;S++)T.push([x,120+S*340,v,400-S*8,b.x,b.y,b.z,Math.pow(1-S/18,1.2)]);if(T.some(([S,E,M])=>Er(S,M,E+300)))return;i.piece(()=>{i.add(Mn(300,300,110),x,v,0,"#1b1f27"),i.add(Mn(220,220,24),x,v,110,Rt[v<0?0:1],2)})&&y.push(...T)};for(let x of[-1,1]){for(let v of[-1,1])p(v*1550,x*(Wn+Ps+330));p(pi+260,x*(Wn-600)),p(-(pi+260),x*(Wn-600))}}if(t.arms){let p=new zt,x=new I(0,0,1),v=new I,b=(T,_)=>{let S=Math.hypot(T,_*.35),E=-T/S,M=-_*.35/S,w=520,L=1050,D=[[T,_,0],[T,_,L]];for(let j=1;j<=8;j++){let V=j/8*(Math.PI/2);D.push([T+E*w*(1-Math.cos(V)),_+M*w*(1-Math.cos(V)),L+w*Math.sin(V)])}let O=D[D.length-1],k=O[0]+E*160,X=O[1]+M*160;i.piece(()=>{for(let ne=0;ne<D.length-1;ne++){let[oe,Me,Ue]=D[ne],[$e,Z,te]=D[ne+1];v.set($e-oe,te-Ue,Z-Me);let ge=v.length()+20;p.setFromUnitVectors(x,v.normalize()),i.add(new yn(70,70,ge).applyQuaternion(p),(oe+$e)/2,(Me+Z)/2,(Ue+te)/2,"#3b4352")}let j=Math.atan2(M,E),V=.75;i.add(new yn(110,230,380).rotateZ(-V).rotateY(-j),k,X,O[2],"#1d222b"),i.add(new yn(20,200,340).rotateZ(-V).translate(62*Math.cos(V),-62*Math.sin(V),0).rotateY(-j),k,X,O[2],"#f6f9ff",2)})&&r.push([k+E*60,O[2]-40,X+M*60,760])};for(let T of[-1,1]){for(let _ of[-3400,-1150,1150,3400])b(T*(pi+680),_);for(let _ of[-1,1])b(T*3720,_*5150)}}if(t.canopy&&a==="ring"){let p=c[c.length-1][3],x=h,v=h-2600,b=[[v,p+900],[v,p+1120],[x+200,p+760],[x+200,p+560]],T=$u(wo(!1)[0],200),_=w=>b.some(([L,D])=>Er(w.x+w.nx*L,w.y+w.ny*L,D)),S=[],E=0,M=()=>{if(S.length>2){i.add(r0(S,b,!0),0,0,0,"#20252e"),i.add(r0(S,[[v-12,p+940],[v-12,p+990]],!1),0,0,0,"#ffffff",6);for(let w=0;w<S.length;w+=2){let L=S[w],D=L.x+L.nx*(v+180),O=L.y+L.ny*(v+180);i.add(Mn(200,200,50),D,O,p+850,"#f6f9ff",2),E++%3===0&&r.push([D,p+800,O,700])}}S=[]};for(let w of T)_(w)?M():S.push(w);M()}let m=i.geometry();if(m){let p=e.light,x=new nt(m,new dt({vertexShader:K_,fragmentShader:j_,uniforms:{uSky:{value:It(p.sky)},uGround:{value:It(p.ground)},uKey:{value:It(p.key)},uKeyDir:{value:this.keyDir.clone()},uLit:{value:t.lit??.75},uTime:this.time,uTeam0:{value:this.team0},uTeam1:{value:this.team1},uCam:this.cam},side:Ft}));x.renderOrder=-1,this.add(x)}if(e.haze.k>0){let p=e.haze,x=It(p.colors[0]),v=It(p.colors[1]),b=[];for(let _ of wo(!1))for(let S=0;S<_.length;S+=3)b.push([_[S].x+_[S].nx*2600,_[S].y+_[S].ny*2600]);let T=new tn(b.length,{billboard:!0,floorFade:2600,order:4,cut:{glsl:_o,uniforms:{uCam:this.cam}}});T.begin();for(let[_,S]of b){let E=S<0?x:v,M=p.k*.12*(Math.abs(S)>gl+2e3&&Math.abs(_)<3e3?.45:1);T.add(_,2800,S,4200,E.x*M,E.y*M,E.z*M)}T.end(),this.add(T.mesh)}if(e.haze.field>0){let p=It(e.haze.colors[0]),x=It(e.haze.colors[1]),v=new tn(6,{billboard:!0,floorFade:900,order:4});v.begin();let b=e.haze.field*.1;for(let T of[-1,1]){let _=T<0?p:x;v.add(0,1500,T*3600,5200,_.x*b,_.y*b,_.z*b),v.add(0,1800,T*7600,4200,_.x*b*1.2,_.y*b*1.2,_.z*b*1.2)}v.end(),this.add(v.mesh)}if(y.length){let p=new tn(y.length,{billboard:!0,floorFade:300,order:4,cut:{glsl:_o,uniforms:{uCam:this.cam}}});p.begin();for(let[x,v,b,T,_,S,E,M]of y)p.add(x,v,b,T,_*1*M,S*1*M,E*1*M);p.end(),this.add(p.mesh)}if(r.length){let p={glsl:_o,uniforms:{uCam:this.cam}},x=new tn(r.length,{billboard:!0,floorFade:0,order:3,cut:p}),v=new tn(r.length,{billboard:!1,order:1,cut:p});x.begin(),v.begin();for(let[b,T,_,S]of r)x.add(b,T,_,S,o.x*.55,o.y*.55,o.z*.55),v.add(b,2,_,S*3.2,o.x*.12,o.y*.12,o.z*.12);x.end(),v.end(),this.add(x.mesh),this.add(v.mesh)}}};var r2=8e3,o2=15e3,c0=new I(-.45,1,-.3).normalize(),bl=class{constructor(e,t){A(this,"canvas");A(this,"gl");A(this,"cars");A(this,"scene",new ji);A(this,"camera",new qt);A(this,"arena",new al);A(this,"pads",new dl);A(this,"ball",new ll);A(this,"fx",new hl);A(this,"blast",new ul);A(this,"venue",new yl(c0));A(this,"hemi",new Ua("#dbe5ff","#0b1020",1.1));A(this,"key",new As("#fff6ec",2.1));A(this,"rim",new As("#7aa5ff",.7));A(this,"camPos",new I);A(this,"current",null);A(this,"post");A(this,"env",null);A(this,"w",1);A(this,"h",1);A(this,"warmedFor",null);A(this,"warming",null);this.canvas=e;let n=typeof devicePixelRatio=="number"&&devicePixelRatio>=1.5;this.gl=new _a({canvas:e,antialias:!n,alpha:!1,powerPreference:"high-performance"}),this.gl.setClearColor(Jt.page,1),this.gl.outputColorSpace=Lt,this.gl.toneMapping=li;let i=this.scene;i.background=new re(Jt.page),this.post=new pl(this.gl,!0,n?0:4),i.environmentIntensity=.55,i.add(this.hemi),this.key.position.copy(c0).multiplyScalar(1e4),i.add(this.key),this.rim.position.set(6e3,3e3,5e3),i.add(this.rim),this.cars=new ja(t),i.add(this.venue.group,this.arena.group,this.pads.group,this.fx.group,this.ball.group,this.cars.group,this.blast.group);let r=this.camera;r.matrixAutoUpdate=!1,r.near=500,r.far=9e4,this.setArena(0)}dispose(){this.post.dispose(),this.env?.dispose(),this.gl.dispose(),this.gl.forceContextLoss(),this.canvas.remove()}get version(){return this.cars.version+this.ball.version}setRecording(e){this.ball.setRecording(e),this.cars.setTeams(e.teams),this.blast.setRecording(e)}get ready(){return this.current!==null&&this.warmedFor===this.current}warmUp(){if(this.warming)return this.warming;let e=t=>new Promise(n=>setTimeout(n,t));return this.warming=(async()=>{for(await Promise.race([Promise.allSettled([this.cars.loaded,this.ball.loaded]),e(r2)]);this.current&&this.warmedFor!==this.current;){let t=this.current,n=[this.blast.group,this.fx.group,this.ball.group].filter(i=>!i.visible);for(let i of n)i.visible=!0;this.cars.showAll(!0);try{await Promise.race([this.compileAll(),e(o2)]),this.post.compile(),this.post.render(this.scene,this.camera)}catch{}finally{for(let i of n)i.visible=!1;this.cars.showAll(!1),this.warmedFor=t}}})().finally(()=>{this.warming=null}),this.warming}compileAll(){let e=this.gl.compile(this.scene,this.camera);return new Promise(t=>{let n=()=>{for(let i of[...e]){let r=this.gl.properties.get(i).currentProgram;(!r||r.isReady())&&e.delete(i)}e.size===0?t():setTimeout(n,10)};n()})}setArena(e){let t=el(e);if(t===this.current)return;this.current=t,this.arena.setVenue(t),this.venue.setVenue(t);let n=t.light;this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.ground),this.hemi.intensity=n.hemi,this.key.color.set(n.key),this.key.intensity=n.keyI,this.rim.color.set(n.rim),this.rim.intensity=n.rimI,this.scene.environmentIntensity=n.env,this.env?.dispose(),this.env=i0(this.gl,t),this.scene.environment=this.env,this.post.setLook({...t0,...t.post}),this.scene.background.set(t.ground.far),this.gl.setClearColor(t.ground.far,1)}resize(e,t,n){this.w=e,this.h=t,this.gl.setPixelRatio(n),this.gl.setSize(e,t,!1),this.post.setSize(e*n,t*n),this.fx.setPixelScale(t*n/2),this.blast.setPixelScale(t*n/2)}syncCamera(e){let t=this.camera;t.matrix.set(e.rx,e.ux,-e.fx,e.px,e.rz,e.uz,-e.fz,e.pz,e.ry,e.uy,-e.fy,e.py,0,0,0,1),t.matrixWorldNeedsUpdate=!0,this.camPos.set(e.px,e.pz,e.py);let n=this.w,i=this.h,r=e.focal,o=t.near,a=t.far;t.projectionMatrix.set(2*r/n,0,(n-2*e.cx)/n,0,0,2*r/i,(2*e.cy-i)/i,0,0,0,-(a+o)/(a-o),-2*a*o/(a-o),0,0,-1,0),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}setEffects(e){this.post.effects=e}get effects(){return this.post.effects}setMarkers(e,t){this.fx.ballMark=e,this.fx.carMarks=t}render(e,t){this.syncCamera(e),this.arena.setFlash(t.flashTeam,t.flash),this.venue.update(this.camPos,t.time);let n=t.d;if(t.rec){this.pads.update(t.rec,t.ft,t.time,t.padSize,t.reduced);let i=t.goal!==null&&t.time-t.goal.t>.03;this.ball.group.visible=!i,this.ball.update(n[0],n[1],n[2]+t.ballLift,t.ballSize,t.ft),this.cars.update(n,t.time,t.carSize,t.carLift,t.reduced),this.fx.group.visible=!0,this.fx.hideBall=i,this.fx.carRingsHere=!t.tactical,this.fx.update(t.rec,t.frame,t.time,n,this.camPos,t.carSize,t.carLift,t.ballSize,t.ballLift),this.blast.update(t.rec,t.goal&&t.time-t.goal.t<=Uu?t.goal:null,t.time,this.camPos,t.reduced)}else this.pads.update(null,0,t.time,t.padSize,t.reduced),this.ball.group.visible=!1,this.fx.group.visible=!1,this.blast.group.visible=!1;this.post.render(this.scene,this.camera)}};var h0="mv-hud-style",a2=`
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
`,ls=Rt,Yu=si;function ct(s,e,t){let n=document.createElement(s);return e&&(n.className=e),t.appendChild(n),n}function Ml(s){if(s<0){let t=Math.floor(-s);return`+${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}let e=Math.ceil(s-1e-4);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var m0={goal:"Goal",shot:"Shot",save:"Save",epicSave:"Epic save",demo:"Demo",replay:"Replay",assist:s=>`assist ${s}`,thirty:"30 seconds remaining",minute:"1 minute remaining",winner:"Winner"},xl={goal:"Gol",shot:"Chute",save:"Defesa",epicSave:"Defesa\xE7a",demo:"Demo",replay:"Replay",assist:s=>`assist. ${s}`,thirty:"30 segundos restantes",minute:"1 minuto restante",winner:"Vencedor"};function g0(s){return{...s.save===xl.save||s.goal===xl.goal||s.shot===xl.shot?xl:m0,...s}}var l2={goal:'<path d="M2 5h20v15h-2.2V7.2H4.2V20H2z"/><circle cx="12" cy="14.2" r="4.3"/>',shot:'<circle cx="15.5" cy="12" r="5.5"/><path d="M1.5 9.2h6.4v2.1H1.5zM.5 12.9h7.2V15H.5zM3.5 5.6h5.3v2.1H3.5zM3.5 16.5h5.3v2.1H3.5z"/>',save:'<path d="M12 2 4 5.2v6.1c0 5 3.4 9.3 8 10.7 4.6-1.4 8-5.7 8-10.7V5.2z"/>',epicSave:'<path fill-rule="evenodd" d="M12 2 4 5.2v6.1c0 5 3.4 9.3 8 10.7 4.6-1.4 8-5.7 8-10.7V5.2zm0 4.6 1.6 3.4 3.7.4-2.8 2.5.8 3.7L12 14.7l-3.3 1.9.8-3.7-2.8-2.5 3.7-.4z"/>',demo:'<path d="m12 1 2.3 5.6 5.5-2.6-2.4 5.6L23 12l-5.6 2.3 2.4 5.6-5.5-2.5L12 23l-2.3-5.6-5.5 2.5 2.4-5.6L1 12l5.6-2.4L4.2 4l5.5 2.6z"/>'},c2="http://www.w3.org/2000/svg",h2='<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.2a7.8 7.8 0 1 1 0 15.6 7.8 7.8 0 0 1 0-15.6zM11 6.5v6.2l4.6 2.8 1-1.7-3.5-2.1V6.5z"/>',u2=2.8,u0=10;function f0(s){let e=document.createElementNS(c2,"svg");return e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true"),e.innerHTML=s,e}var d0=4.2,f2=3,_l=class{constructor(e,t=!0,n,i=!1){A(this,"root");A(this,"words",m0);A(this,"replay");A(this,"replayWord");A(this,"feedBox");A(this,"feed",[]);A(this,"names",[]);A(this,"lastReplay",-2);A(this,"feedKey","");A(this,"tagA");A(this,"tagB");A(this,"scoreA");A(this,"scoreB");A(this,"clock");A(this,"count");A(this,"goal");A(this,"goalWord");A(this,"goalTick");A(this,"goalName");A(this,"goalAssist");A(this,"lastA",-1);A(this,"lastB",-1);A(this,"lastClock",Number.NaN);A(this,"lastCount",-1);A(this,"lastGoal",null);A(this,"notice");A(this,"noticeWord");A(this,"finalCount");A(this,"win");A(this,"winWord");A(this,"winTeam");A(this,"winTagA");A(this,"winTagB");A(this,"winA");A(this,"winB");A(this,"tMarks",[Number.NaN,Number.NaN]);A(this,"lastNotice",-1);A(this,"lastFinal",-1);A(this,"lastLate",!1);A(this,"lastWin","");A(this,"teamNames",["",""]);if(!document.getElementById(h0)){let d=document.createElement("style");d.id=h0,d.textContent=a2,document.head.appendChild(d)}getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.root=ct("div",(t?"mv-hud":"mv-hud no-board")+(i?" page-hud":""),e),n?.text&&this.root.style.setProperty("--mv-text",n.text),n?.display&&this.root.style.setProperty("--mv-display",n.display),this.root.setAttribute("aria-hidden","true");let r=ct("div","mv-board",this.root),o=ct("div","mv-tag",r);ct("i","",o).style.background=ls[0],this.tagA=ct("span","",o),this.scoreA=ct("div","mv-score",r),this.scoreA.style.background=ls[0],this.clock=ct("div","mv-clock",r),this.scoreB=ct("div","mv-score",r),this.scoreB.style.background=ls[1];let a=ct("div","mv-tag",r);this.tagB=ct("span","",a),ct("i","",a).style.background=ls[1],this.count=ct("div","mv-count",this.root),this.count.hidden=!0,this.goal=ct("div","mv-goal",this.root),this.goalWord=ct("b","",this.goal),this.goalWord.textContent="Goal";let l=ct("span","",this.goal);this.goalTick=ct("i","",l),this.goalName=ct("span","",l),this.goalAssist=ct("em","",l),this.replay=ct("div","mv-replay",this.root),this.replay.hidden=!0;let c=document.createElementNS("http://www.w3.org/2000/svg","svg");c.setAttribute("viewBox","0 0 24 24");let h=document.createElementNS("http://www.w3.org/2000/svg","path");h.setAttribute("d","M11.5 5.5v13L2 12zM22 5.5v13L12.5 12z"),c.appendChild(h),this.replay.appendChild(c),this.replayWord=ct("span","",this.replay),this.replayWord.textContent=this.words.replay,this.feedBox=ct("div","mv-feed",this.root),this.notice=ct("div","mv-notice",this.root),this.notice.appendChild(f0(h2)),this.noticeWord=ct("span","",this.notice),this.noticeWord.textContent=this.words.thirty,this.finalCount=ct("div","mv-final",this.root),this.finalCount.hidden=!0,this.win=ct("div","mv-win",this.root);let u=ct("div","",this.win);this.winWord=ct("span","mv-win-word",u),this.winWord.textContent=this.words.winner,this.winTeam=ct("b","mv-win-team",u),ct("i","mv-win-bar",u);let f=ct("div","mv-win-score",u);this.winTagA=ct("span","",f),this.winA=ct("b","",f),this.winA.style.background=ls[0],this.winB=ct("b","",f),this.winB.style.background=ls[1],this.winTagB=ct("span","",f)}setWords(e){this.words=e,this.goalWord.textContent=e.goal,this.replayWord.textContent=e.replay,this.noticeWord.textContent=e.thirty,this.lastNotice=-1,this.winWord.textContent=e.winner,this.feedKey="",this.lastGoal=null}setFeed(e){this.feed=wf(Po(e)),this.tMarks=[Number.NaN,Number.NaN],[60,30].forEach((t,n)=>{let i=!1;for(let r=0;r<e.frames;r++){if(e.phase[r]!==1)continue;let o=e.clock[r];if(o>t)i=!0;else if(i&&o>=0){this.tMarks[n]=r/e.hz;break}}}),this.names=[];for(let t=0;t<6;t++)this.names.push(e.teams[t<3?0:1].players[t%3]?.name??"");this.feedKey=""}drawFeed(e,t){let n=this.feed.length;for(;n>0&&this.feed[n-1].t>e;)n--;let i=n;for(;i>0&&n-i<f2&&e-this.feed[i-1].t<d0;)i--;let r=t?`${i}:${n}`:"";if(r!==this.feedKey&&(this.feedKey=r,this.feedBox.textContent="",t))for(let a=i;a<n;a++)this.feedBox.appendChild(this.item(this.feed[a]));if(!t)return;let o=this.feedBox.children;for(let a=0;a<o.length;a++){let l=e-this.feed[i+a].t;o[a].style.opacity=l>d0-.6?"0":"1"}}item(e){let t=this.words,n=document.createElement("div");n.className="mv-item",n.style.setProperty("--mv-team",Yu[e.team]),n.appendChild(f0(l2[e.kind]));let i=document.createElement("b");i.textContent=e.kind==="goal"?t.goal:e.kind==="shot"?t.shot:e.kind==="save"?t.save:e.kind==="epicSave"?t.epicSave:t.demo,n.appendChild(i);let r=document.createElement("span");if(r.textContent=this.names[e.car]??"",n.appendChild(r),e.kind==="demo"&&e.other!==void 0){let o=document.createElement("em");o.textContent=`> ${this.names[e.other]??""}`,n.appendChild(o)}return n}setRecording(e){this.tagA.textContent=e.teams[0].tag,this.tagB.textContent=e.teams[1].tag,this.winTagA.textContent=e.teams[0].tag,this.winTagB.textContent=e.teams[1].tag,this.teamNames=[e.teams[0].name,e.teams[1].name],this.lastA=this.lastB=this.lastCount=-1,this.lastClock=Number.NaN,this.lastGoal=null,this.goal.classList.remove("on"),this.setFeed(e)}update(e,t,n,i,r,o,a,l=-1,c=0,h=!1){this.drawClockEnd(t,n,l,c,h),this.drawWin(h,i,r),l!==this.lastReplay&&(this.lastReplay=l,this.replay.hidden=l<0,l>=0&&this.replay.style.setProperty("--mv-team",ls[l])),this.drawFeed(c,l<0&&t!==0),i!==this.lastA&&(this.lastA=i,this.scoreA.textContent=String(i)),r!==this.lastB&&(this.lastB=r,this.scoreB.textContent=String(r));let u=t===3&&n>=0?0:n<0?-1-Math.floor(-n):Math.ceil(n-1e-4);u!==this.lastClock&&(this.lastClock=u,this.clock.textContent=u===0?"0:00":Ml(n));let f=o>0?Math.min(3,Math.ceil(o-.001)):0;if(f!==this.lastCount&&(this.lastCount=f,this.count.hidden=f<=0,f>0&&(this.count.textContent=String(f))),a!==this.lastGoal)if(this.lastGoal=a,a){let d=a.team??0;this.goal.style.setProperty("--mv-team",Yu[d]),this.goalTick.style.background=ls[d];let g=a.car!==void 0?e.teams[d].players[a.car%3]?.name??"":"";this.goalName.textContent=g||e.teams[d].name;let y=a.other!==void 0?e.teams[d].players[a.other%3]?.name??"":"";this.goalAssist.textContent=y?this.words.assist(y):"",this.goal.classList.add("on")}else this.goal.classList.remove("on")}drawClockEnd(e,t,n,i,r){let o=e===1&&n<0&&!r,a=-1;for(let h=0;h<2;h++){let u=i-this.tMarks[h];o&&u>=0&&u<u2&&(a=h)}a!==this.lastNotice&&(this.lastNotice=a,a>=0&&(this.noticeWord.textContent=a===0?this.words.minute:this.words.thirty),this.notice.classList.toggle("on",a>=0));let l=o&&t>0&&t<=u0?Math.ceil(t-1e-4):0;l!==this.lastFinal&&(this.lastFinal=l,this.finalCount.hidden=l<=0,l>0&&(this.finalCount.textContent=String(l),typeof this.finalCount.animate=="function"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&this.finalCount.animate([{opacity:.95,transform:"translate(-50%, -50%) scale(1.14)"},{opacity:.55,transform:"translate(-50%, -50%) scale(1)"}],{duration:650,easing:"cubic-bezier(0.2, 0.7, 0.2, 1)"})));let c=t>=0&&t<=u0&&e!==3&&t>0;c!==this.lastLate&&(this.lastLate=c,this.clock.classList.toggle("late",c))}drawWin(e,t,n){if(!e||t===n){this.lastWin&&(this.lastWin="",this.win.classList.remove("on"));return}let i=t>n?0:1,r=`${i}:${t}:${n}`;r!==this.lastWin&&(this.lastWin=r,this.win.style.setProperty("--mv-team",Yu[i]),this.winTeam.textContent=this.teamNames[i],this.winA.textContent=String(t),this.winB.textContent=String(n),this.winA.classList.toggle("lose",i!==0),this.winB.classList.toggle("lose",i!==1),this.win.classList.add("on"))}};var wl=Math.PI/180,Ds={from:1.8,end:0,back:3.6,after:.55,fade:.18,min:1.5},b0={slow:.25,slowBefore:.3,slowAfter:.2,ramp:.3,back:5,touchLead:2,maxBack:7.5,wallMin:8,wallMax:10,wallAt:1.5},Pn={top:950,height:980,lift:.75,maxHeight:1950,ballMargin:.09,lowTop:1450,lowDrop:140,lowAim:140,lowTo:250,lowFrom:900},y0=11,d2=.35,p2=.09,m2=560,v0=me.ballR,Tl=class{constructor(e,t={}){A(this,"canvas");A(this,"ctx");A(this,"cam",new Ao);A(this,"world");A(this,"hud");A(this,"sample",Fu());A(this,"live",Fu());A(this,"replays",new Float64Array(0));A(this,"replayWarp",[]);A(this,"replayK",-1);A(this,"replayGoal",null);A(this,"segStart",new Float32Array(0));A(this,"rec",null);A(this,"mode","broadcast");A(this,"bottom",0);A(this,"w",0);A(this,"h",0);A(this,"dpr",1);A(this,"reduced",!1);A(this,"maxDpr");A(this,"fontText");A(this,"fontDisplay");A(this,"mq",null);A(this,"onMq",e=>{this.reduced=e.matches,this.dirty=!0});A(this,"tx",0);A(this,"ty",0);A(this,"tz",0);A(this,"carSize",1);A(this,"ballSize",1);A(this,"padSize",1);A(this,"lastTime",NaN);A(this,"lastVersion",-1);A(this,"dirty",!0);A(this,"arena");A(this,"markers",{ball:!0,cars:!1});A(this,"winner",!1);A(this,"counted",{shots:new Set,saves:new Set});A(this,"countsFn",e=>e.type==="shot"?this.counted.shots.has(e):this.counted.saves.has(e));A(this,"tmp3",new Float32Array(3));A(this,"evBall",new Float32Array(3));A(this,"evBallFn",e=>(this.rec&&fl(this.rec,e,this.evBall),this.evBall));A(this,"tagX",new Float32Array(6));A(this,"tagY",new Float32Array(6));A(this,"tagOn",new Uint8Array(6));A(this,"carPxH",new Float32Array(6));A(this,"placed",new Float32Array(28));A(this,"tagSide",new Int8Array(6));A(this,"tagWant",new Int8Array(6));A(this,"tagWait",new Float32Array(6));A(this,"tagOff",new Float32Array(6).fill(NaN));A(this,"tagWall",-1);A(this,"tagTime",-1);A(this,"ballSX",-1e4);A(this,"ballSY",-1e4);A(this,"ballSR",0);A(this,"nextPlay",new Int32Array(0));A(this,"goals",[]);A(this,"names",[]);A(this,"labels",["","","","","",""]);A(this,"nameW",new Float32Array(6));A(this,"nameFont","");this.canvas=e;let n=e.getContext("2d",{alpha:!0});if(!n)throw new Error("Canvas 2D is not available");this.ctx=n;let i=document.createElement("canvas");i.className=e.className,i.setAttribute("aria-hidden","true"),e.parentElement?.insertBefore(i,e),this.world=new bl(i,t.car??"lite"),this.arena=t.arena,t.arena!==void 0&&this.world.setArena(t.arena),this.setMarkers(t.markers??{}),t.effects===!1&&this.world.setEffects(!1),this.maxDpr=t.maxDpr??2,this.fontText=t.fonts?.text??"Barlow, system-ui, sans-serif",this.fontDisplay=t.fonts?.display??null,this.hud=new _l(e.parentElement??document.body,t.board??!0,t.fonts,t.pageHud??!1);let r=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;r&&(this.mq=r,this.reduced=r.matches,r.addEventListener("change",this.onMq)),typeof document<"u"&&document.fonts&&document.fonts.ready.then(()=>this.measureNames()).catch(()=>{}),this.resize(),this.world.warmUp().then(()=>{this.dirty=!0})}get ready(){return this.world.ready}setRecording(e){if(this.rec=e,this.arena===void 0){let r=0;for(let o of e.teams[0].name+"|"+e.teams[1].name)r=r*31+o.charCodeAt(0)|0;this.world.setArena(Math.abs(r)),this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}let t=new Int32Array(e.frames),n=-1;for(let r=e.frames-1;r>=0;r--)e.phase[r]===1&&(n=r),t[r]=n;this.nextPlay=t,this.goals=e.events.filter(r=>r.type==="goal"),this.counted=Pl(e);let i=y2(e,this.goals);this.replays=i.windows,this.replayWarp=i.warps,this.segStart=v2(e),this.names=[];for(let r=0;r<6;r++)this.names.push(e.teams[r<3?0:1].players[r%3]?.name??"");this.measureNames(),this.world.setRecording(e),this.dirty=!0,this.hud.setRecording(e)}setWords(e){this.hud.setWords(g0(e))}setEffects(e){this.world.setEffects(e),this.dirty=!0}get effects(){return this.world.effects}setMarkers(e){this.markers={...this.markers,...e},this.world.setMarkers(this.markers.ball,this.markers.cars),this.dirty=!0}get floorMarkers(){return{...this.markers}}showWinner(e){e!==this.winner&&(this.winner=e,this.dirty=!0)}dispose(){this.mq?.removeEventListener("change",this.onMq),this.world.dispose(),this.hud.root.remove(),this.rec=null}setCamera(e){this.mode=e,this.dirty=!0}get camera(){return this.mode}setBottomTeam(e){this.bottom=e,this.dirty=!0}get bottomTeam(){return this.bottom}resize(){this.dirty=!0;let e=this.canvas.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.dpr=Math.min(this.maxDpr,typeof devicePixelRatio=="number"&&devicePixelRatio||1);let t=Math.round(this.w*this.dpr),n=Math.round(this.h*this.dpr);this.canvas.width!==t&&(this.canvas.width=t),this.canvas.height!==n&&(this.canvas.height=n),this.world.resize(this.w,this.h,this.dpr),this.measureNames()}setArena(e){this.arena=e,this.world.setArena(e),this.dirty=!0,this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}get carModel(){return{model:this.world.cars.model,triangles:this.world.cars.triangles}}profile(e,t=120){let n=this.world.gl.getContext();n.finish();let i=performance.now();for(let r=0;r<t;r++)this.draw(e+r/600);return n.finish(),(performance.now()-i)/t}get compact(){return this.w<m2}measureNames(){let e=this.compact;this.nameFont=this.fontDisplay?`600 ${e?11:y0+1}px ${this.fontDisplay}`:e?'600 11px "Barlow Condensed", "Arial Narrow", sans-serif':`500 ${y0}px ${this.fontText}`,this.ctx.font=this.nameFont;for(let t=0;t<6;t++){let n=this.names[t]??"";this.labels[t]=n,this.nameW[t]=this.labels[t]?this.ctx.measureText(this.labels[t]).width:0}}segAt(e,t){let n=this.segStart;if(!n.length)return 0;let i=Math.floor(t*e.hz);return i=i<0?0:i>=n.length?n.length-1:i,n[i]}replayAt(e){let t=this.replays;for(let n=0;n<t.length;n+=Zu)if(e>=t[n]&&e<t[n+1])return n;return-1}rateAt(e,t){if(this.reduced)return t;let n=this.replayAt(e);if(n<0)return t;let i=this.replays;return(i[n+1]-i[n])/(i[n+5]*Math.min(1,b0.wallAt/t))}pastReplay(e){let t=this.replayAt(e);return t<0?e:this.replays[t+1]}sinceReplay(e){let t=this.replays;for(let n=0;n<t.length;n+=Zu)if(e>=t[n+1]&&e<t[n+1]+.6)return e-t[n+1];return-1}replayCam(e,t){let n=this.replayGoal;if(!n||!e)return!1;let i=this.cam,r=this.w,o=this.h,a=r/o,l=this.tmp3,c=this.segAt(e,t),h=0,u=0,f=0,d=0;for(let wt=0;wt<10;wt++){let Ke=Math.exp(-wt*.06/.18),Pt=t-wt*.06;Pt<c&&(Pt=c),fl(e,Pt,l),h+=l[0]*Ke,u+=l[1]*Ke,f+=l[2]*Ke,d+=Ke}h/=d,u/=d,f/=d;let g=n.y!==void 0?n.y>=0?1:-1:(n.team??0)===0?1:-1,y=g*me.backY,m=g*(me.backY+me.goalDepth+600),p=h,x=u-m,v=Math.hypot(p,x)||1;p/=v,x/=v;let b=p*.5,T=x*.5-g,_=Math.hypot(b,T)||1;b/=_,T/=_;let S=Math.min(1,v/5200),E=(2650+1700*S)*(a<1?.78:1),M=h+b*E-h*.18,w=u+T*E,L=(Pn.lowFrom-f)/(Pn.lowFrom-Pn.lowTo);L=L<0?0:L>1?1:L*L*(3-2*L);let D=Pn.height+f*Pn.lift+420*S-Pn.lowDrop*L;M=M>3650?3650:M<-3650?-3650:M,w=w>4850?4850:w<-4850?-4850:w,D>Pn.maxHeight&&(D=Pn.maxHeight);let O=.32+.1*(1-S),k=h+(0-h)*O,X=u+(y-u)*O,q=f*.65+280*.35+Pn.lowAim*L;this.tx=h,this.ty=u,this.tz=0;let j=46*wl,V=a<16/9?Math.pow(16/9/a,.5):1,ne=Math.atan(Math.tan(j/2)*V),oe=k-M,Me=X-w,Ue=Math.hypot(oe,Me)||1,$e=Math.atan2(D-q,Ue),Z=oe/Ue,te=Me/Ue,ge=Math.abs(te)>.02?(y-w)/te:1e5;Math.abs(Z)>.02&&(ge=Math.min(ge,((Z>0?me.sideX:-me.sideX)-M)/Z)),ge<1&&(ge=1);let le=Pn.top+(Pn.lowTop-Pn.top)*L,Le=ne-Math.atan((le-D)/ge),Fe=Math.atan2(f-D,Math.hypot(h-M,u-w)||1),Ye=ne-Fe-Pn.ballMargin;return $e<Le&&($e=Le),$e>Ye&&($e=Ye),q=D-Ue*Math.tan($e),i.set(M,w,D,k,X,q,0,0,1,2*ne,r,o),!0}followBall(e,t){let n=0,i=0,r=0;if(e){let o=this.tmp3,a=0,l=this.segAt(e,t);for(let c=0;c<16;c++){let h=Math.exp(-c*.2/.8),u=t-c*.2;u<l&&(u=l),fl(e,u,o),n+=o[0]*h,i+=o[1]*h,r+=o[2]*h,a+=h}n/=a,i/=a,r/=a}this.tmp3[0]=n,this.tmp3[1]=i,this.tmp3[2]=r}placeCamera(e,t){let n=this.cam,i=this.w/this.h,r=this.w,o=this.h,a=this.bottom===0?1:-1;if(this.tz=0,this.mode==="tactical"||this.mode==="tactical-vertical"){if(this.tx=0,this.ty=0,this.mode==="tactical"){let S=Math.max(4720,6420/i);n.set(0,0,17e3,0,0,0,1,0,0,2*Math.atan(S/17e3),r,o)}else{let S=Math.max(6420,4720/i);n.set(0,0,17e3,0,0,0,0,a,0,2*Math.atan(S/17e3),r,o)}return}if(this.replayK>=0&&this.replayCam(e,t))return;this.followBall(e,t);let l=this.tmp3[0],c=this.tmp3[1],h=this.tmp3[2];if(this.mode==="vertical"){let _=c*a,S=3600,E=_>S?S:_<-S?-S:_,M=Math.abs(E)/S,w=M*M*(3-2*M),L=E*.3;this.tx=l*.12,this.ty=a*L,this.tz=Math.min(1200,h)*.1;let D=54*wl,O=3e4-3e3*w,k=this.ty-a*O*Math.cos(D),X=this.tz+O*Math.sin(D),j=4350/O/Math.min(i,1.2);n.set(this.tx,k,X,this.tx,this.ty,this.tz,0,0,1,2*Math.atan(j),r,o),n.cy+=o*.035;return}let u=3600;c=c>u?u:c<-u?-u:c;let f=Math.min(1,Math.abs(c)/u),d=Math.max(.35,Math.min(1,(r-300)/800)),g=f*f*(3-2*f)*d;this.tx=350-400*g+l*.08,this.ty=c*.78*Math.max(.45,d),this.tz=Math.min(1200,h)*.1;let y=28500-3200*g,m=33*wl,p=this.tx-y*Math.cos(m),x=this.ty*.92,v=this.tz+y*Math.sin(m)+Math.min(900,h)*.2,b=14.6*wl,T=i<16/9?16/9/i:1;n.set(p,x,v,this.tx,this.ty,this.tz,0,0,1,2*Math.atan(Math.tan(b/2)*T),r,o)}sizeFactors(){let e=this.cam,t=.05;e.project(this.tx,this.ty,0)&&(t=e.scale);let i=15+.0075*Math.max(this.w,this.h),r=Tu*t,o=i/r;o=o<1?1:o>3.4?3.4:o,this.carSize=o,this.ballSize=1+(o-1)*.72,this.padSize=1+(o-1)*.62}worldTime(e){if(this.replayK=-1,this.replayGoal=null,this.reduced)return e;let t=this.replayAt(e);if(t<0)return e;let n=this.replays,i=(e-n[t])/(n[t+1]-n[t]);this.replayK=i,this.replayGoal=this.goals[n[t+7]]??null;let r=this.replayWarp[n[t+6]],o=i*(r.length-1),a=Math.floor(o);return a>=r.length-1?r[r.length-1]:r[a]+(r[a+1]-r[a])*(o-a)}get inReplay(){return this.replayK>=0}draw(e){if(!this.world.ready)return;let t=this.world.version;if(e===this.lastTime&&!this.dirty&&t===this.lastVersion)return;this.lastTime=e,this.lastVersion=t,this.dirty=!1;let n=this.ctx,i=this.rec,r=this.dpr,o=e;e=this.worldTime(o);let a=this.replayK;this.placeCamera(i,e),this.sizeFactors();let l=this.cam,c=this.sample;i&&ku(i,e,c);let h=a>=0&&i?ku(i,o,this.live):c,u=c.data,f=this.carSize,d=this.ballSize,g=Su*(f-1),y=v0*(d-1),m=i?this.lastGoalBefore(e):null,p=m!==null&&c.phase===2&&!this.reduced;if(this.world.render(l,{rec:i,d:u,frame:c.frame,ft:i?bo(i,e):0,time:e,carSize:f,carLift:g,ballSize:d,ballLift:y,padSize:this.padSize,reduced:this.reduced,flashTeam:p&&m?m.team??0:-1,flash:p&&m?Math.max(0,1-(e-m.t)/.9):0,goal:p?m:null,tactical:this.mode==="tactical"||this.mode==="tactical-vertical"}),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.canvas.width,this.canvas.height),n.setTransform(r,0,0,r,0,0),n.globalAlpha=1,!i)return;let x=u[0],v=u[1],b=u[2];if(this.mode==="tactical"||this.mode==="tactical-vertical"){n.lineWidth=1.5;for(let E=0;E<6;E++){let M=3+E*8;(u[M+7]|0)&4||(n.strokeStyle=Rt[E<3?0:1],n.beginPath(),vf(n,l,u[M],u[M+1],0,150*f,3),n.stroke())}}this.ballSX=-1e4,this.ballSY=-1e4,this.ballSR=0,l.project(x,v,b+y)&&(this.ballSX=l.sx,this.ballSY=l.sy,this.ballSR=Math.max(2,v0*d*l.scale));for(let E=0;E<6;E++){this.tagOn[E]=0;let M=3+E*8;(u[M+7]|0)&4||l.project(u[M],u[M+1],u[M+2]+g+70*f)&&(this.tagOn[E]=1,this.tagX[E]=l.sx,this.tagY[E]=l.sy,this.carPxH[E]=Math.min(60,Math.max(6,l.scale*150*f)))}if(bf(n,l,i,e,this.reduced,this.evBallFn,d,this.countsFn),xf(n,l,i,e,f,d,this.reduced),this.compact&&this.pickNearest(i,c.frame),this.drawTags(u,e),a>=0){let E=this.replayWindowLength(o),M=Math.min(a,1-a)*E;M<Ds.fade&&(n.globalAlpha=.9*(1-M/Ds.fade),n.fillStyle=Jt.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}else if(!this.reduced){let E=this.sinceReplay(o),M=Ds.fade*1.6;E>=0&&E<M&&(n.globalAlpha=.9*(1-E/M),n.fillStyle=Jt.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}let T=-1;if(h.phase===0){let E=this.nextPlay[h.frame];E>=0&&(T=(E-bo(i,o))/i.hz)}let _=a>=0?this.lastGoalBefore(o):m,S=a<0&&_&&o-_.t<=2.5?_:null;this.hud.update(i,h.phase,h.clock,h.blue,h.orange,T,S,a>=0&&_?_.team??0:-1,o,this.winner)}pickNearest(e,t){let n=e.data,i=-1,r=-1,o=1/0,a=1/0;for(let l=0;l<6;l++){if(!this.tagOn[l])continue;let c=0;for(let h=0;h<3;h++){let f=(t-h*6<0?0:t-h*6)*51,d=f+3+l*8,g=n[d]-n[f],y=n[d+1]-n[f+1];c+=Math.sqrt(g*g+y*y)}l<3?c<o&&(o=c,i=l):c<a&&(a=c,r=l)}for(let l=0;l<6;l++)l!==i&&l!==r&&(this.tagOn[l]=0)}drawTags(e,t){let n=this.ctx,i=this.compact;n.font=this.nameFont,n.textBaseline="alphabetic",n.textAlign="left";let r=11,o=i?2:3,a=i?3:4,l=i?3:4,c=r+9,h=this.placed,u=typeof performance<"u"?performance.now()/1e3:t,f=this.tagWall<0?0:Math.min(.25,Math.max(0,u-this.tagWall)),d=this.tagTime<0||t<this.tagTime-.05||t-this.tagTime>1.5;this.tagWall=u,this.tagTime=t;let g=this.reduced||f===0?1:1-Math.exp(-f/p2);h[0]=this.ballSX-this.ballSR-2,h[1]=this.ballSY-this.ballSR-2,h[2]=this.ballSX+this.ballSR+2,h[3]=this.ballSY+this.ballSR+2;let y=1,m=(p,x,v)=>{let b=v-r-1,T=b+c;for(let _=0;_<y;_++)if(p<h[_*4+2]&&x>h[_*4]&&b<h[_*4+3]&&T>h[_*4+1])return _;return-1};for(let p=0;p<6;p++){if(!this.tagOn[p]){this.tagOff[p]=NaN;continue}let x=p<3?0:1,v=Math.max(o+a+this.nameW[p],i?26:0),b=Math.round(this.tagX[p]-v/2),T=b-l,_=b+v+l,S=this.tagY[p],E=S-8,M=S+this.carPxH[p]+r+4,w=m(T,_,E),L=w<0?-1:m(T,_,M),D=L>=0?h[L*4+1]-2-9:E,O=w<0?0:L<0?1:2;if(d||Number.isNaN(this.tagOff[p]))this.tagSide[p]=O,this.tagWait[p]=0;else{let V=this.tagSide[p],oe=(V===0?w<0:V===1?m(T,_,M)<0:O===2)&&!(V!==0&&w<0)?V:O;oe===V?this.tagWait[p]=0:(this.tagWant[p]!==oe&&(this.tagWant[p]=oe,this.tagWait[p]=0),this.tagWait[p]+=f,this.tagWait[p]>=d2&&(this.tagSide[p]=oe,this.tagWait[p]=0))}let k=(this.tagSide[p]===0?E:this.tagSide[p]===1?M:D)-S;this.tagOff[p]=Number.isNaN(this.tagOff[p])||d?k:this.tagOff[p]+(k-this.tagOff[p])*g;let X=Math.round(S+this.tagOff[p]);h[y*4]=T,h[y*4+1]=X-r-1,h[y*4+2]=_,h[y*4+3]=X-r-1+c,y++,n.globalAlpha=.7,n.fillStyle=Jt.page,n.fillRect(b-l,X-r-1,v+l*2,r+9),n.globalAlpha=1,n.fillStyle=Rt[x],n.fillRect(b,X-r+2,o,r-1),n.fillStyle=Jt.text,n.fillText(this.labels[p],b+o+a,X);let q=e[3+p*8+6],j=q<=0?0:q>=100?1:q/100;n.fillStyle=Jt.hairStrong,n.fillRect(b,X+3,v,2),n.fillStyle=Jt.amber,n.fillRect(b,X+3,v*j,2)}}replayWindowLength(e){let t=this.replays;for(let n=0;n<t.length;n+=Zu)if(e>=t[n]&&e<t[n+1])return t[n+1]-t[n];return 1}lastGoalBefore(e){let t=this.goals,n=Cl(t,e+1e-6)-1;return n>=0?t[n]:null}},Zu=8,g2=480,Qu=241;function y2(s,e){let t=b0,n=[],i=[];for(let r=0;r<e.length;r++){let o=e[r],a=Math.max(0,Math.min(s.frames-1,Math.ceil(o.t*s.hz)));for(;a<s.frames&&s.phase[a]===2;)a++;if(a>=s.frames||s.phase[a]!==0&&s.phase[a]!==3)continue;let l=o.t+Ds.from,c=a/s.hz-Ds.end;if(s.phase[a]===3)for(let T of s.events)T.type==="end"&&T.t<c&&(c=T.t);if(c-l<Ds.min)continue;let h=NaN;if(o.car!==void 0)for(let T=s.events.length-1;T>=0;T--){let _=s.events[T];if(!(_.type!=="touch"||_.t>o.t+.05)){if(_.t<o.t-t.maxBack)break;if(_.car===o.car){h=_.t;break}}}let u=o.t-t.back,f=o.t+Ds.after;h===h&&h-t.touchLead<u&&(u=Math.max(o.t-t.maxBack,h-t.touchLead));let d=h===h&&h>=u+.3,g=g2,y=new Float64Array(g+1),m=(f-u)/g;for(let T=1;T<=g;T++){let _=u+(T-.5)*m,S=1;if(d){let E=h-t.slowBefore,M=h+t.slowAfter,w=_<E?_<E-t.ramp?0:.5-.5*Math.cos(Math.PI*(_-(E-t.ramp))/t.ramp):_<=M?1:_<M+t.ramp?.5+.5*Math.cos(Math.PI*(_-M)/t.ramp):0;S=1-(1-t.slow)*w}y[T]=y[T-1]+m/S}let p=y[g],x=new Float32Array(Qu),v=0;for(let T=0;T<Qu;T++){let _=p*T/(Qu-1);for(;v<g-1&&y[v+1]<_;)v++;let S=(_-y[v])/(y[v+1]-y[v]||1);x[T]=u+(v+(S<0?0:S>1?1:S))*m}let b=Math.max(t.wallMin,Math.min(t.wallMax,p));n.push(l,c,o.t,u,f,b,i.length,r),i.push(x)}return{windows:new Float64Array(n),warps:i}}function v2(s){let e=s.frames,t=new Float32Array(e),n=0;for(let i=0;i<e;i++)s.phase[i]===0&&(i===0||s.phase[i-1]!==0)&&(n=i/s.hz),t[i]=n;return t}var b2=s=>s<0?0:s>1?1:s;var x2=s=>b2((s-60)/38);var ju=class{constructor(e){A(this,"teams",e);A(this,"hz",30);A(this,"frames",0);A(this,"cap",0);A(this,"data",new Float32Array(0));A(this,"clock",new Float32Array(0));A(this,"phase",new Uint8Array(0));A(this,"score",new Uint8Array(0));A(this,"pads",new Uint8Array(0));A(this,"events",[]);A(this,"done",!1)}ensure(e){if(e<=this.cap)return;let t=Math.max(e,Math.ceil(this.cap*1.6),4096),n=(i,r)=>{let o=new i.constructor(t*r);return o.set(i.subarray(0,this.frames*r)),o};this.data=n(this.data,51),this.clock=n(this.clock,1),this.phase=n(this.phase,1),this.score=n(this.score,2),this.pads=n(this.pads,5),this.cap=t}append(e){this.hz=e.hz,this.ensure(e.to),this.data.set(e.data,e.from*51),this.clock.set(e.clock,e.from),this.phase.set(e.phase,e.from),this.score.set(e.score,e.from*2),this.pads.set(e.pads,e.from*5),this.frames=e.to;for(let t of e.events)this.events.push(t);this.done=e.done}view(){let e=this.frames;return{hz:this.hz,frames:e,data:this.data.subarray(0,e*51),clock:this.clock.subarray(0,e),phase:this.phase.subarray(0,e),score:this.score.subarray(0,e*2),pads:this.pads.subarray(0,e*5),events:this.events,teams:this.teams}}};function T0(s){return JSON.stringify(s)}var El=class{constructor(e,t,n){A(this,"key",e);A(this,"script",t);A(this,"workerUrl",n);A(this,"grow");A(this,"worker",null);A(this,"error",null);A(this,"onPiece",null);A(this,"onError",null);this.grow=new ju(t.teams)}get started(){return this.worker!==null||this.grow.done||this.error!==null}start(){if(this.started)return;let e=new Worker(this.workerUrl);this.worker=e,e.onmessage=t=>{if(this.worker!==e)return;let n=t.data;if(n.type==="error"){this.fail(n.message);return}this.grow.append(n),n.done&&this.stop(),this.onPiece?.(n.done)},e.onerror=t=>this.fail(t.message||"worker failed"),e.postMessage({type:"run",id:0,script:this.script})}fail(e){this.error=e,this.stop(),this.onError?.(e)}stop(){this.worker&&(this.worker.terminate(),this.worker=null,_2(this))}},To=new Set,wn=null;function _2(s){To.delete(s),To.size===0&&wn&&!wn.started&&wn.start()}function jw(s,e){let t=T0(s);wn&&wn.key===t&&!wn.error||(wn?.stop(),wn=new El(t,s,e),To.size===0&&wn.start())}function M2(s){if(!wn||wn.key!==s||wn.error)return null;let e=wn;return wn=null,e}var cs={before:10,saveBefore:6,saveAfter:2.6,kickoffAfter:4.5,end:6,merge:1.2,saves:3,restart:1.3},Sl={out:.32,hold:.16,in:.5},w2=.12,x0=6,T2=1/30,Ku={delay:.45,hold:4.4,holdFast:3.4},_0="mv-timeline-style",S2=`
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
`,M0=si,w0=class{constructor(e,t){A(this,"canvas");A(this,"veil");A(this,"renderer");A(this,"opts");A(this,"run",null);A(this,"grow",null);A(this,"rec",null);A(this,"playsCache",[]);A(this,"clipsCache",[]);A(this,"marksCache",[]);A(this,"mode","full");A(this,"speed",2);A(this,"paused",!1);A(this,"time",0);A(this,"clipIdx",0);A(this,"dipping",!1);A(this,"dipOff");A(this,"buffering",!0);A(this,"settle",x0);A(this,"over",!1);A(this,"overAt",-1);A(this,"ended",!1);A(this,"raf",0);A(this,"last",0);A(this,"lastEmit",0);A(this,"onScreen",!0);A(this,"disposed",!1);A(this,"listeners",new Set);A(this,"endListeners",new Set);A(this,"errorListeners",new Set);A(this,"ro");A(this,"io");A(this,"host");A(this,"tl");A(this,"tlTrack");A(this,"tlFill");A(this,"tlHead");A(this,"tlMarks");A(this,"tlTime");A(this,"tlOn",!1);A(this,"tlShown",-1);A(this,"tlSecond",Number.NaN);A(this,"tlMarksKey","");A(this,"dragging",!1);A(this,"rewatching",!1);A(this,"skipReplays",!1);A(this,"frame",e=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.frame);let t=Math.min(.1,Math.max(0,e-this.last)/1e3);this.last=e,this.advance(t),this.onScreen&&(this.renderer.draw(this.time),this.drawTimeline()),this.emit()});this.opts=t,getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.canvas=document.createElement("canvas"),this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",e.appendChild(this.canvas),this.host=e,uf(t.teams??null),this.skipReplays=t.skipReplays??!1,this.renderer=new Tl(this.canvas,{arena:t.arena,board:t.board??!1,pageHud:t.pageHud??!1,fonts:t.fonts,maxDpr:t.maxDpr,markers:t.markers});let n=this.canvas.previousElementSibling;if(n&&n.tagName==="CANVAS"&&(n.style.cssText=this.canvas.style.cssText),t.words&&this.renderer.setWords(t.words),this.veil=document.createElement("div"),this.veil.style.cssText="position:absolute;inset:0;background:#070a11;opacity:0;pointer-events:none;transition:opacity .26s ease-out",e.appendChild(this.veil),!document.getElementById(_0)){let r=document.createElement("style");r.id=_0,r.textContent=S2,document.head.appendChild(r)}this.tl=document.createElement("div"),this.tl.className="mv-tl",this.tl.hidden=!0,t.fonts?.display&&this.tl.style.setProperty("--mv-display",t.fonts.display),this.tlTrack=document.createElement("div"),this.tlTrack.className="mv-tl-track",this.tlTrack.tabIndex=0,this.tlTrack.setAttribute("role","slider"),this.tlTrack.setAttribute("aria-valuemin","0"),this.tlTrack.setAttribute("aria-label","Game timeline");let i=document.createElement("div");i.className="mv-tl-line",this.tlFill=document.createElement("div"),this.tlFill.className="mv-tl-fill",this.tlMarks=document.createElement("div"),this.tlHead=document.createElement("div"),this.tlHead.className="mv-tl-head",this.tlTrack.append(i,this.tlFill,this.tlMarks,this.tlHead),this.tlTime=document.createElement("span"),this.tlTime.className="mv-tl-time",this.tl.append(this.tlTrack,this.tlTime),e.appendChild(this.tl),this.bindTimeline(),this.ro=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.renderer.resize()):null,this.ro?.observe(e),this.io=typeof IntersectionObserver=="function"?new IntersectionObserver(r=>{for(let o of r)this.onScreen=o.isIntersecting}):null,this.io?.observe(e),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}load(e,t=this.mode,n){this.stopRun(),this.dipping=!1,this.veil.style.opacity="0",this.mode=t,this.rec=null,this.playsCache=[],this.clipsCache=[],this.marksCache=[],this.time=0,this.clipIdx=0,this.buffering=!0,this.over=!1,this.overAt=-1,this.ended=!1,this.settle=x0,this.renderer.showWinner(!1),this.rewatching=!1,this.dragging=!1,this.setTimeline(!1),n!==void 0&&this.renderer.setArena(n);let i=T0(e),r=M2(i)??new El(i,e,this.opts.workerUrl);this.run=r,this.grow=r.grow,r.onPiece=()=>{this.run===r&&!this.disposed&&this.refresh()},r.onError=o=>{if(!(this.run!==r||this.disposed))for(let a of this.errorListeners)a(o)},r.grow.done||(To.add(r),r.start()),r.grow.frames>0&&this.refresh(),this.emit(!0)}stopRun(){let e=this.run;e&&(e.onPiece=null,e.onError=null,e.stop(),To.delete(e),this.run=null)}refresh(){let e=this.grow;if(!e)return;let t=e.view();this.rec=t,this.renderer.setRecording(t),this.playsCache=Po(t),this.marksCache=A2(t,this.playsCache),this.clipsCache=R2(t,e.done,this.playsCache),this.emit(!0)}setMode(e){this.mode=e,this.clipIdx=0,this.dipping=!1,this.veil.style.opacity="0",this.emit(!0)}setSpeed(e){this.speed=e}setPaused(e){this.paused=e,this.last=performance.now(),this.emit(!0)}setView(e,t){let n=t==="vertical"?e==="tactical"?"tactical-vertical":"vertical":e==="tactical"?"tactical":"broadcast";this.renderer.setCamera(n)}setBottomTeam(e){this.renderer.setBottomTeam(e)}setArena(e){this.renderer.setArena(e)}setWords(e){this.renderer.setWords(e)}setMarkers(e){this.renderer.setMarkers(e)}rewatch(){this.rec&&(this.mode="full",this.clipIdx=0,this.dipping=!1,this.veil.style.opacity="0",this.rewatching=!0,this.setTimeline(!0),this.seek(0))}seek(e){if(!this.rec)return;let n=this.duration;if(this.time=Math.max(0,Math.min(n,e)),this.mode==="highlights"){let i=this.clipsCache,r=i.findIndex(o=>this.time<o.to);r<0&&(r=Math.max(0,i.length-1)),this.clipIdx=r}this.over&&this.time<n-.001&&(this.over=!1,this.ended=!1,this.overAt=-1,this.renderer.showWinner(!1)),this.last=performance.now(),this.emit(!0)}setTimeline(e){this.tlOn=e,this.tl.hidden=!e,this.host.classList.toggle("mv-tl-on",e),this.tlShown=-1,this.tlSecond=Number.NaN,this.tlMarksKey=""}bindTimeline(){let e=this.tlTrack,t=i=>{let r=e.getBoundingClientRect(),o=r.width>0?Math.max(0,Math.min(1,(i-r.left)/r.width)):0;this.seek(o*this.duration)};e.addEventListener("pointerdown",i=>{this.dragging=!0,e.setPointerCapture(i.pointerId),t(i.clientX)}),e.addEventListener("pointermove",i=>{this.dragging&&t(i.clientX)});let n=()=>{this.dragging=!1,this.last=performance.now()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("keydown",i=>{let r=i.shiftKey?15:5;if(i.key==="ArrowLeft")this.seek(this.time-r);else if(i.key==="ArrowRight")this.seek(this.time+r);else if(i.key==="Home")this.seek(0);else if(i.key==="End")this.seek(this.duration);else return;i.preventDefault()})}drawTimeline(){if(!this.tlOn||!this.rec)return;let e=this.duration||1,t=this.marksCache.length+":"+Math.round(e*10);if(t!==this.tlMarksKey){this.tlMarksKey=t,this.tlMarks.textContent="";for(let c of this.marksCache){if(c.t>e)continue;let h=document.createElement("span");h.className=c.kind==="goal"?"mv-tl-goal":"mv-tl-save",h.style.left=`${c.t/e*100}%`,c.kind==="goal"?h.style.background=M0[c.team]:h.style.borderColor=M0[c.team],this.tlMarks.appendChild(h)}this.tlTrack.setAttribute("aria-valuemax",String(Math.round(e)))}let n=Math.max(0,Math.min(1,this.time/e)),i=Math.round(n*2e3);i!==this.tlShown&&(this.tlShown=i,this.tlFill.style.width=`${n*100}%`,this.tlHead.style.left=`${n*100}%`);let r=this.rec,o=Math.max(0,Math.min(r.frames-1,Math.floor(this.time*r.hz))),a=r.clock[o],l=a<0?-1-Math.floor(-a):Math.ceil(a-1e-4);l!==this.tlSecond&&(this.tlSecond=l,this.tlTime.textContent=Ml(a),this.tlTrack.setAttribute("aria-valuenow",String(Math.round(this.time))),this.tlTrack.setAttribute("aria-valuetext",Ml(a)))}setSkipReplays(e){this.skipReplays=e}cars(){let e=this.rec;if(!e||e.frames<1)return[];let t=this.renderer.inReplay?this.renderer.worldTime(this.time):this.time,n=Math.max(0,Math.min(e.frames-1,Math.floor(t*e.hz))),i=[];for(let r=0;r<6;r++){let o=n*51+3+r*8,a=e.data[o+7];i.push({boost:Math.max(0,Math.min(100,e.data[o+6])),boosting:(a&1)!==0,supersonic:(a&2)!==0,demolished:(a&4)!==0})}return i}box(e=this.time){return Mf(this.playsCache,e)}marks(e=this.time){return this.marksCache.filter(t=>t.t<=e)}plays(){return this.playsCache}get duration(){return this.rec?S0(this.rec):0}get ready(){return this.grow?.done??!1}get finished(){return this.over}state(){let e=this.rec,t=300,n=0,i=[0,0],r=0;if(e&&e.frames>0){let o=Math.max(0,Math.min(e.frames-1,Math.floor(this.time*e.hz)));t=e.clock[o],n=e.phase[o],i=[e.score[o*2],e.score[o*2+1]];let a=e.clock[e.frames-1];r=this.grow?.done?1:a<0?.97:Math.min(.97,(300-a)/300)}return{time:this.time,clock:t<0?-t:t,overtime:t<0,score:i,phase:n,buffering:this.buffering,ready:this.grow?.done??!1,progress:r,replay:this.renderer.inReplay,clip:this.clipIdx,clips:this.clipsCache.length,over:this.over,started:!!e&&e.frames>0&&this.renderer.ready,rewatching:this.rewatching,duration:this.duration}}onState(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onEnd(e){return this.endListeners.add(e),()=>this.endListeners.delete(e)}onError(e){return this.errorListeners.add(e),()=>this.errorListeners.delete(e)}emit(e=!1){let t=performance.now();if(!e&&t-this.lastEmit<120)return;this.lastEmit=t;let n=this.state();for(let i of this.listeners)i(n)}skipToEnd(){!this.rec||!this.grow?.done||(this.time=this.duration,this.mode==="highlights"&&(this.clipIdx=Math.max(0,this.clipsCache.length-1)))}advance(e){let t=this.rec,n=this.grow?.done??!1;if(!t||t.frames<2||!this.renderer.ready){this.buffering=!0;return}this.settle>0&&(this.settle--,e=0),t.phase[Math.min(t.frames-1,Math.floor(this.time*t.hz))]===0&&(e=Math.min(e,T2));let i=this.duration,r=n?i:i-w2;if(this.over){let o=(performance.now()-this.overAt)/1e3;if(o>=Ku.delay&&this.renderer.showWinner(!0),!this.ended&&this.overAt>=0&&o>(this.speed>2?Ku.holdFast:Ku.hold)){this.ended=!0;for(let a of this.endListeners)a()}return}if(this.dragging&&(e=0),this.mode==="highlights"){let o=this.clipsCache,a=o[this.clipIdx];if(!a){this.buffering=!n,n&&this.finish();return}if(this.time<a.from&&(this.time=a.from),a.to>r&&this.time>=r){this.buffering=!0;return}if(this.buffering=!1,this.paused||(this.time=Math.min(this.time+e*this.renderer.rateAt(this.time,this.speed),Math.min(a.to,r))),this.skipReplays&&(this.time=Math.min(this.renderer.pastReplay(this.time),a.to,r)),this.dip(o[this.clipIdx+1]?a.to-this.time:1/0),this.time>=a.to-1e-6){let l=o[this.clipIdx+1];l?(this.clipIdx++,this.time=l.from,this.cut()):n?this.finish():this.buffering=!0}return}if(this.time>=r){n?this.finish():this.buffering=!0;return}this.buffering=!1,this.paused||(this.time=Math.min(r,this.time+e*this.renderer.rateAt(this.time,this.speed))),this.skipReplays&&(this.time=Math.min(r,this.renderer.pastReplay(this.time)))}dip(e){if(this.dipOff===void 0&&(this.dipOff=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),this.dipOff)return;let t=e/Math.max(.25,this.speed),n=this.veil;t<Sl.out?(n.style.transition="none",n.style.opacity=String(Math.min(1,1-t/Sl.out)),this.dipping=!0):this.dipping&&(n.style.transition="none",n.style.opacity="0",this.dipping=!1)}cut(){if(this.dipping=!1,typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=this.veil;e.style.transition="none",e.style.opacity="1",e.offsetWidth,e.style.transition=`opacity ${Sl.in}s ease-out ${Sl.hold}s`,e.style.opacity="0"}finish(){this.over||(this.over=!0,this.buffering=!1,this.overAt=performance.now(),this.emit(!0))}dispose(){this.disposed||(this.disposed=!0,cancelAnimationFrame(this.raf),this.stopRun(),this.ro?.disconnect(),this.io?.disconnect(),this.renderer.dispose(),this.canvas.remove(),this.veil.remove(),this.tl.remove(),this.host.classList.remove("mv-tl-on"),this.listeners.clear(),this.endListeners.clear(),this.errorListeners.clear())}};function E2(s,e){let t=Math.max(0,Math.min(s.frames-1,Math.round(e*s.hz)));return s.clock[t]}function A2(s,e){let t=[],n=new Set;for(let i of e)(i.kind==="save"||i.kind==="epicSave")&&n.add(`${i.car}:${i.t}`);for(let i of s.events){if(i.type!=="goal"&&i.type!=="save"||i.car===void 0||i.type==="save"&&!n.has(`${i.car}:${i.t}`))continue;let r=E2(s,i.t);t.push({t:i.t,clock:Math.abs(r),overtime:r<0,kind:i.type,team:i.team??(i.car<3?0:1),car:i.car})}return t}function S0(s){let e=(s.frames-1)/s.hz,t=s.events;for(let n=t.length-1;n>=0;n--)if(t[n].type==="end")return Math.min(e,t[n].t);return e}function R2(s,e,t){let n=S0(s),i=[],r=s.events.find(h=>h.type==="kickoff");r&&i.push({from:0,to:Math.min(n,r.t+cs.kickoffAfter),kind:"kickoff"});for(let h of s.events){if(h.type!=="goal")continue;let u=Math.ceil(h.t*s.hz);for(;u<s.frames&&s.phase[u]===2;)u++;let f=n;if(u<s.frames){let d=u;for(;d<s.frames&&s.phase[d]===0;)d++;f=Math.min(n,d/s.hz+cs.restart)}i.push({from:Math.max(0,h.t-cs.before),to:f,kind:"goal"})}let o=t.filter(h=>h.kind==="save"||h.kind==="epicSave"),a=h=>{let u=0;for(let f of s.events)f.type==="shot"&&f.t<=h.t&&h.t-f.t<2.5&&(f.team??0)!==h.team&&(u=Math.max(u,f.speed??0));return(h.kind==="epicSave"?1e5:0)+u},l=o.map(h=>({p:h,v:a(h)})).sort((h,u)=>u.v-h.v).slice(0,cs.saves);for(let{p:h}of l)i.push({from:Math.max(0,h.t-cs.saveBefore),to:Math.min(n,h.t+cs.saveAfter),kind:"save"});e&&i.push({from:Math.max(0,n-cs.end),to:n,kind:"end"}),i.sort((h,u)=>h.from-u.from);let c=[];for(let h of i){let u=c[c.length-1];u&&h.from<=u.to+cs.merge?(u.to=Math.max(u.to,h.to),h.kind==="goal"&&(u.kind="goal")):c.push({...h})}return c}export{Up as ARENA_THEMES,w0 as MatchViewer,Pr as RL_POINTS,jw as preloadMatch,x2 as skillFromOverall};
