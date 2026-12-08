var Bp=Object.defineProperty;var Hp=(s,e,t)=>e in s?Bp(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var C=(s,e,t)=>Hp(s,typeof e!="symbol"?e+"":e,t);var Ae={sideX:4096,backY:5120,ceiling:2044,goalHalfW:893,goalH:642.775,goalDepth:880,cornerSum:8064,ballR:92.75},it=(s,e,t=!1)=>({x:s,y:e,big:t}),Oi=[it(0,-4240),it(-1792,-4184),it(1792,-4184),it(-3072,-4096,!0),it(3072,-4096,!0),it(-940,-3308),it(940,-3308),it(0,-2816),it(-3584,-2484),it(3584,-2484),it(-1788,-2300),it(1788,-2300),it(-2048,-1036),it(0,-1024),it(2048,-1036),it(-3584,0,!0),it(-1024,0),it(1024,0),it(3584,0,!0),it(-2048,1036),it(0,1024),it(2048,1036),it(-1788,2300),it(1788,2300),it(-3584,2484),it(3584,2484),it(0,2816),it(-940,3308),it(940,3308),it(-3072,4096,!0),it(3072,4096,!0),it(-1792,4184),it(1792,4184),it(0,4240)],w_=Oi.length,S_=Float64Array.from(Oi,s=>s.x),T_=Float64Array.from(Oi,s=>s.y),E_=Uint8Array.from(Oi,s=>s.big?1:0);var A_=[{x:-2048,y:-2560,yaw:Math.PI*.25},{x:2048,y:-2560,yaw:Math.PI*.75},{x:-256,y:-3840,yaw:Math.PI*.5},{x:256,y:-3840,yaw:Math.PI*.5},{x:0,y:-4608,yaw:Math.PI*.5}];var mo=class{constructor(){C(this,"px",0);C(this,"py",0);C(this,"pz",0);C(this,"fx",1);C(this,"fy",0);C(this,"fz",0);C(this,"rx",0);C(this,"ry",1);C(this,"rz",0);C(this,"ux",0);C(this,"uy",0);C(this,"uz",1);C(this,"focal",800);C(this,"cx",0);C(this,"cy",0);C(this,"near",50);C(this,"sx",0);C(this,"sy",0);C(this,"depth",0);C(this,"scale",0)}set(e,t,n,i,r,o,a,l,c,h,u,f){this.px=e,this.py=t,this.pz=n;let d=i-e,g=r-t,y=o-n,m=Math.hypot(d,g,y)||1;d/=m,g/=m,y/=m;let p=l*y-c*g,b=c*d-a*y,x=a*g-l*d;m=Math.hypot(p,b,x)||1,p/=m,b/=m,x/=m,this.ux=g*x-y*b,this.uy=y*p-d*x,this.uz=d*b-g*p,this.fx=d,this.fy=g,this.fz=y,this.rx=p,this.ry=b,this.rz=x,this.focal=f/2/Math.tan(h/2),this.cx=u/2,this.cy=f/2}project(e,t,n){let i=e-this.px,r=t-this.py,o=n-this.pz,a=i*this.fx+r*this.fy+o*this.fz;if(this.depth=a,a<this.near)return!1;let l=this.focal/a;return this.scale=l,this.sx=this.cx+(i*this.rx+r*this.ry+o*this.rz)*l,this.sy=this.cy-(i*this.ux+r*this.uy+o*this.uz)*l,!0}depthOf(e,t,n){return(e-this.px)*this.fx+(t-this.py)*this.fy+(n-this.pz)*this.fz}};var fn={page:"#070a11",raised:"#0a0e17",floor:"#0c1322",floorEdge:"#101a2e",hair:"rgba(141, 154, 179, 0.13)",hairStrong:"rgba(141, 154, 179, 0.26)",marking:"rgba(170, 186, 214, 0.22)",text:"#e9eef8",textDim:"#8d9ab3",textMute:"#7c8aa3",orange:"#ff6a1a",blueUi:"#7aa5ff",blueCar:"#3d7dff",amber:"#f2b544",ball:"#d9e0ec",shadow:"#000000"};var hl=["#8fb4ff","#ffa266"],Dt=["#3d7dff","#ff6a1a"],go=[fn.blueUi,fn.orange];var Ss=48,Hu=new Float32Array(Ss),ku=new Float32Array(Ss);for(let s=0;s<Ss;s++)Hu[s]=Math.cos(s/Ss*Math.PI*2),ku[s]=Math.sin(s/Ss*Math.PI*2);function Vu(s,e,t,n,i,r,o=1){for(let a=0;a<Ss;a+=o)e.project(t+Hu[a]*r,n+ku[a]*r,i)&&(a===0?s.moveTo(e.sx,e.sy):s.lineTo(e.sx,e.sy));s.closePath()}function ul(s,e){let t=0,n=s.length;for(;t<n;){let i=t+n>>1;s[i].t<e?t=i+1:n=i}return t}var kp=.7;function zu(s,e,t,n,i,r,o){let a=t.events,l=ul(a,n-kp);for(;l<a.length;l++){let c=a[l];if(c.t>n)break;let h=n-c.t;if(c.type!=="touch"&&c.type!=="shot"&&c.type!=="save"&&c.type!=="demo")continue;let u=c.x,f=c.y,d=c.z;if(u===void 0||f===void 0){let b=r(c.t);u=b[0],f=b[1],d=b[2]}if(d===void 0&&(d=0),!e.project(u,f,d))continue;let g=e.sx,y=e.sy,m=e.scale*o,p=c.team??(c.car!==void 0?c.car<3?0:1:0);if(c.type==="touch"){if(h>.3)continue;let x=h/.3,v=1-(1-x)*(1-x);s.globalAlpha=.95*(1-x),s.strokeStyle=go[p],s.lineWidth=1.5,s.beginPath(),s.arc(g,y,Math.max(4,m*(Ae.ballR+20+140*v)),0,Math.PI*2),s.stroke()}else if(c.type==="shot"||c.type==="save"){if(h>.5)continue;let x=h/.5,v=1-(1-x)*(1-x);if(s.globalAlpha=.95*(1-x),s.strokeStyle=go[p],s.lineWidth=2,s.beginPath(),s.arc(g,y,Math.max(6,m*(Ae.ballR+60+300*v)),0,Math.PI*2),s.stroke(),s.strokeStyle=fn.text,s.lineWidth=1,s.beginPath(),s.arc(g,y,Math.max(4,m*(Ae.ballR+30+150*v)),0,Math.PI*2),s.stroke(),c.type==="save"){let S=Math.max(6,m*(Ae.ballR+120));s.strokeStyle=go[p],s.lineWidth=2,s.beginPath(),s.moveTo(g-S,y),s.lineTo(g+S,y),s.stroke()}}else{if(!i||h>.6)continue;s.strokeStyle=fn.text,s.lineCap="round",s.globalAlpha=.8,s.lineWidth=1.5;let b=Math.max(4,m*110);s.beginPath(),s.moveTo(g-b,y-b),s.lineTo(g+b,y+b),s.moveTo(g+b,y-b),s.lineTo(g-b,y+b),s.stroke()}}s.globalAlpha=1}var Vp=0,Gu=1,zp=2;var cd=1,Gp=2,mi=3,In=0,en=1,Ut=2,zi=0,zs=1,ln=2,Wu=3,qu=4,Wp=5,ls=100,qp=101,Xp=102,$p=103,Yp=104,Qp=200,Zp=201,Jp=202,jp=203,$l=204,Yl=205,Kp=206,e0=207,t0=208,n0=209,i0=210,s0=211,r0=212,o0=213,a0=214,Ql=0,Zl=1,Jl=2,Xs=3,jl=4,Kl=5,ec=6,tc=7,hd=0,l0=1,c0=2,Jn=0,h0=1,u0=2,f0=3,d0=4,p0=5,m0=6,g0=7,Xu="attached",y0="detached",ud=300,$s=301,Ys=302,nc=303,ic=304,Ma=306,us=1e3,yi=1001,Nr=1002,tn=1003,ph=1004;var ks=1005;var dn=1006,Lr=1007;var Zn=1008;var bi=1009,fd=1010,dd=1011,Fr=1012,mh=1013,fs=1014,qn=1015,Yr=1016,gh=1017,yh=1018,Qs=1020,pd=35902,md=1021,gd=1022,Ln=1023,yd=1024,xd=1025,Gs=1026,Zs=1027,xh=1028,vh=1029,vd=1030,bh=1031;var _h=1033,qo=33776,Xo=33777,$o=33778,Yo=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,yc=37814,xc=37815,vc=37816,bc=37817,_c=37818,Mc=37819,wc=37820,Sc=37821,Qo=36492,Tc=36494,Ec=36495,bd=36283,Ac=36284,Rc=36285,Cc=36286;var Js=2300,js=2301,fl=2302,$u=2400,Yu=2401,Qu=2402,x0=2500;var _d=0,wa=1,Qr=2,v0=3200,b0=3201;var Md=0,_0=1,ki="",Ct="srgb",sn="srgb-linear",Sa="linear",xt="srgb";var Ts=7680;var Zu=519,M0=512,w0=513,S0=514,wd=515,T0=516,E0=517,A0=518,R0=519,Lc=35044,ht=35048;var Ju="300 es",xi=2e3,Zo=2001,Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ju=1234567,Ir=Math.PI/180,Ks=180/Math.PI;function Xn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Xt(s,e,t){return Math.max(e,Math.min(t,s))}function Mh(s,e){return(s%e+e)%e}function C0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function L0(s,e,t){return s!==e?(t-s)/(e-s):0}function Pr(s,e,t){return(1-t)*s+t*e}function I0(s,e,t,n){return Pr(s,e,1-Math.exp(-t*n))}function P0(s,e=1){return e-Math.abs(Mh(s,e*2)-e)}function O0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function D0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function U0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function N0(s,e){return s+Math.random()*(e-s)}function F0(s){return s*(.5-Math.random())}function B0(s){s!==void 0&&(ju=s);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function H0(s){return s*Ir}function k0(s){return s*Ks}function V0(s){return(s&s-1)===0&&s!==0}function z0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function G0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function W0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Sd={DEG2RAD:Ir,RAD2DEG:Ks,generateUUID:Xn,clamp:Xt,euclideanModulo:Mh,mapLinear:C0,inverseLerp:L0,lerp:Pr,damp:I0,pingpong:P0,smoothstep:O0,smootherstep:D0,randInt:U0,randFloat:N0,randFloatSpread:F0,seededRandom:B0,degToRad:H0,radToDeg:k0,isPowerOfTwo:V0,ceilPowerOfTwo:z0,floorPowerOfTwo:G0,setQuaternionFromProperEuler:W0,normalize:gt,denormalize:Wn},Se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=i[0],m=i[3],p=i[6],b=i[1],x=i[4],v=i[7],S=i[2],_=i[5],T=i[8];return r[0]=o*y+a*b+l*S,r[3]=o*m+a*x+l*_,r[6]=o*p+a*v+l*T,r[1]=c*y+h*b+u*S,r[4]=c*m+h*x+u*_,r[7]=c*p+h*v+u*T,r[2]=f*y+d*b+g*S,r[5]=f*m+d*x+g*_,r[8]=f*p+d*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(i*c-h*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(h*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dl.makeScale(e,t)),this}rotate(e){return this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dl=new qe;function Td(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Br(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function q0(){let s=Br("canvas");return s.style.display="block",s}var Ku={};function Rr(s){s in Ku||(Ku[s]=!0,console.warn(s))}function X0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $0(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Y0(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var je={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ef=[.64,.33,.3,.6,.15,.06],tf=[.2126,.7152,.0722],nf=[.3127,.329],sf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[sn]:{primaries:ef,whitePoint:nf,transfer:Sa,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:tf,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:ef,whitePoint:nf,transfer:xt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:tf,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var Es,Ic=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Es===void 0&&(Es=Br("canvas")),Es.width=e.width,Es.height=e.height;let n=Es.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Es}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q0=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(pl(i[o].image)):r.push(pl(i[o]))}else r=pl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function pl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ic.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z0=0,$t=class s extends Gi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=yi,i=yi,r=dn,o=Zn,a=Ln,l=bi,c=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Xn(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ud;$t.DEFAULT_ANISOTROPY=1;var ft=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(d+1)/2,S=(p+1)/2,_=(h+f)/4,T=(u+y)/4,E=(g+m)/4;return x>v&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=_/n,r=T/n):v>S?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=_/i,r=E/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=T/r,i=E/r),this.set(n,i,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oc=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*y,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let S=Math.sqrt(x),_=Math.atan2(S,p*b);m=Math.sin(m*_)/S,a=Math.sin(a*_)/S}let v=a*b;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new P,of=new Ft,cn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),xo.subVectors(this.max,br),As.subVectors(e.a,br),Rs.subVectors(e.b,br),Cs.subVectors(e.c,br),Di.subVectors(Rs,As),Ui.subVectors(Cs,Rs),ts.subVectors(As,Cs);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ts.y,ts.x,0];return!gl(t,As,Rs,Cs,xo)||(t=[1,0,0,0,1,0,0,0,1],!gl(t,As,Rs,Cs,xo))?!1:(vo.crossVectors(Di,Ui),t=[vo.x,vo.y,vo.z],gl(t,As,Rs,Cs,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ci=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,yo=new cn,As=new P,Rs=new P,Cs=new P,Di=new P,Ui=new P,ts=new P,br=new P,xo=new P,vo=new P,ns=new P;function gl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ns.fromArray(s,r);let a=i.x*Math.abs(ns.x)+i.y*Math.abs(ns.y)+i.z*Math.abs(ns.z),l=e.dot(ns),c=t.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var J0=new cn,_r=new P,yl=new P,Mn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(yl)),this.expandByPoint(_r.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new P,xl=new P,bo=new P,Ni=new P,vl=new P,_o=new P,bl=new P,er=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){xl.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(xl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(bo),a=Ni.dot(this.direction),l=-Ni.dot(bo),c=Ni.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(xl).addScaledVector(bo,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){vl.subVectors(t,e),_o.subVectors(n,e),bl.crossVectors(vl,_o);let o=this.direction.dot(bl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let l=a*this.direction.dot(_o.crossVectors(Ni,_o));if(l<0)return null;let c=a*this.direction.dot(vl.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(bl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,y,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,K0)}lookAt(e,t,n){let i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(n,bn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(n,bn)),Fi.normalize(),Mo.crossVectors(bn,Fi),i[0]=Fi.x,i[4]=Mo.x,i[8]=bn.x,i[1]=Fi.y,i[5]=Mo.y,i[9]=bn.y,i[2]=Fi.z,i[6]=Mo.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],x=n[7],v=n[11],S=n[15],_=i[0],T=i[4],E=i[8],M=i[12],w=i[1],L=i[5],D=i[9],O=i[13],H=i[2],X=i[6],q=i[10],K=i[14],V=i[3],ie=i[7],oe=i[11],we=i[15];return r[0]=o*_+a*w+l*H+c*V,r[4]=o*T+a*L+l*X+c*ie,r[8]=o*E+a*D+l*q+c*oe,r[12]=o*M+a*O+l*K+c*we,r[1]=h*_+u*w+f*H+d*V,r[5]=h*T+u*L+f*X+d*ie,r[9]=h*E+u*D+f*q+d*oe,r[13]=h*M+u*O+f*K+d*we,r[2]=g*_+y*w+m*H+p*V,r[6]=g*T+y*L+m*X+p*ie,r[10]=g*E+y*D+m*q+p*oe,r[14]=g*M+y*O+m*K+p*we,r[3]=b*_+x*w+v*H+S*V,r[7]=b*T+x*L+v*X+S*ie,r[11]=b*E+x*D+v*q+S*oe,r[15]=b*M+x*O+v*K+S*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+y*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=u*m*c-y*f*c+y*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*y*c-g*u*c+g*a*d-o*y*d-h*a*p+o*u*p,S=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,_=t*b+n*x+i*v+r*S;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/_;return e[0]=b*T,e[1]=(y*f*r-u*m*r-y*i*d+n*m*d+u*i*p-n*f*p)*T,e[2]=(a*m*r-y*l*r+y*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*T,e[4]=x*T,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*T,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*T,e[8]=v*T,e[9]=(g*u*r-h*y*r-g*n*d+t*y*d+h*n*p-t*u*p)*T,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=S*T,e[13]=(h*y*i-g*u*i+g*n*f-t*y*f-h*n*m+t*u*m)*T,e[14]=(g*a*i-o*y*i-g*n*l+t*y*l+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,b=l*c,x=l*h,v=l*u,S=n.x,_=n.y,T=n.z;return i[0]=(1-(y+p))*S,i[1]=(d+v)*S,i[2]=(g-x)*S,i[3]=0,i[4]=(d-v)*_,i[5]=(1-(f+p))*_,i[6]=(m+b)*_,i[7]=0,i[8]=(g+x)*T,i[9]=(m-b)*T,i[10]=(1-(f+y))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ls.set(i[0],i[1],i[2]).length(),o=Ls.set(i[4],i[5],i[6]).length(),a=Ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let c=1/r,h=1/o,u=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=xi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===xi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=xi){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,g,y;if(a===xi)g=(o+r)*u,y=-2*u;else if(a===Zo)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new P,zn=new ge,j0=new P(0,0,0),K0=new P(1,1,1),Fi=new P,Mo=new P,bn=new P,af=new ge,lf=new Ft,jn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,cf=new P,Is=new Ft,ui=new ge,wo=new P,Mr=new P,tm=new P,nm=new Ft,hf=new P(1,0,0),uf=new P(0,1,0),ff=new P(0,0,1),df={type:"added"},im={type:"removed"},Ps={type:"childadded",child:null},_l={type:"childremoved",child:null},Pt=class s extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new jn,n=new Ft,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new qe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(ff,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Mr,wo,this.up):ui.lookAt(wo,Mr,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),Is.setFromRotationMatrix(ui),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Pt.DEFAULT_UP=new P(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new P,fi=new P,Ml=new P,di=new P,Os=new P,Ds=new P,pf=new P,wl=new P,Sl=new P,Tl=new P,El=new ft,Al=new ft,Rl=new ft,cs=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),fi.subVectors(n,t),Ml.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(fi),l=Gn.dot(Ml),c=fi.dot(fi),h=fi.dot(Ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return El.setScalar(0),Al.setScalar(0),Rl.setScalar(0),El.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Al,r.y),o.addScaledVector(Rl,r.z),o}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),fi.subVectors(e,t),Gn.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Gn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Os.subVectors(i,n),Ds.subVectors(r,n),wl.subVectors(e,n);let l=Os.dot(wl),c=Ds.dot(wl);if(l<=0&&c<=0)return t.copy(n);Sl.subVectors(e,i);let h=Os.dot(Sl),u=Ds.dot(Sl);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Os,o);Tl.subVectors(e,r);let d=Os.dot(Tl),g=Ds.dot(Tl);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ds,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return pf.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(pf,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Os,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Cl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=Mh(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cl(o,r,e+1/3),this.g=Cl(o,r,e),this.b=Cl(o,r,e-1/3)}return je.toWorkingColorSpace(this,i),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return je.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Xt(Kt.r*255,0,255))*65536+Math.round(Xt(Kt.g*255,0,255))*256+Math.round(Xt(Kt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,i=Kt.g,r=Kt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ct){je.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,i=Kt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(So);let n=Pr(Bi.h,So.h,t),i=Pr(Bi.s,So.s,t),r=Pr(Bi.l,So.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new ae;ae.NAMES=Ed;var sm=0,wn=class extends Gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Xn(),this.name="",this.blending=zs,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Yl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==Yl&&(n.blendDst=this.blendDst),this.blendEquation!==ls&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vt=class extends wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new P,To=new Se,Ie=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}};var ea=class extends Ie{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends Ie{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends Ie{constructor(e,t,n){super(new Float32Array(e),t,n)}},rm=0,Cn=new ge,Ll=new Pt,Us=new P,_n=new cn,wr=new cn,qt=new P,at=class s extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Td(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(_n.min,wr.min),_n.expandByPoint(qt),qt.addVectors(_n.max,wr.max),_n.expandByPoint(qt)):(_n.expandByPoint(wr.min),_n.expandByPoint(wr.max))}_n.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)qt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qt.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(e,c),qt.add(Us)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new P,l[E]=new P;let c=new P,h=new P,u=new P,f=new Se,d=new Se,g=new Se,y=new P,m=new P;function p(E,M,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[E].add(y),a[M].add(y),a[w].add(y),l[E].add(m),l[M].add(m),l[w].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,M=b.length;E<M;++E){let w=b[E],L=w.start,D=w.count;for(let O=L,H=L+D;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new P,v=new P,S=new P,_=new P;function T(E){S.fromBufferAttribute(i,E),_.copy(S);let M=a[E];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(_,M);let L=v.dot(l[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,L)}for(let E=0,M=b.length;E<M;++E){let w=b[E],L=w.start,D=w.count;for(let O=L,H=L+D;O<H;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new ge,is=new er,Eo=new Mn,gf=new P,Ao=new P,Ro=new P,Co=new P,Il=new P,Lo=new P,yf=new P,Io=new P,Ne=class extends Pt{constructor(e=new at,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Il.fromBufferAttribute(u,e),o?Lo.addScaledVector(Il,h):Lo.addScaledVector(Il.sub(t),h))}t.add(Lo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Eo.containsPoint(is.origin)===!1&&(is.intersectSphere(Eo,gf)===null||is.origin.distanceToSquared(gf)>(e.far-e.near)**2))&&(mf.copy(r).invert(),is.copy(e.ray).applyMatrix4(mf),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,S=x;v<S;v+=3){let _=a.getX(v),T=a.getX(v+1),E=a.getX(v+2);i=Po(this,p,e,n,c,h,u,_,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=Po(this,o,e,n,c,h,u,b,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,S=x;v<S;v+=3){let _=v,T=v+1,E=v+2;i=Po(this,p,e,n,c,h,u,_,T,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=m,x=m+1,v=m+2;i=Po(this,o,e,n,c,h,u,b,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function om(s,e,t,n,i,r,o,a){let l;if(e.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===In,a),l===null)return null;Io.copy(a),Io.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:s}}function Po(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ao),s.getVertexPosition(l,Ro),s.getVertexPosition(c,Co);let h=om(s,e,t,n,Ao,Ro,Co,yf);if(h){let u=new P;cs.getBarycoord(yf,Ao,Ro,Co,u),i&&(h.uv=cs.getInterpolatedAttribute(i,a,l,c,u,new Se)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,l,c,u,new Se)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};cs.getNormal(Ao,Ro,Co,f.normal),h.face=f,h.barycoord=u}return h}var nn=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function g(y,m,p,b,x,v,S,_,T,E,M){let w=v/T,L=S/E,D=v/2,O=S/2,H=_/2,X=T+1,q=E+1,K=0,V=0,ie=new P;for(let oe=0;oe<q;oe++){let we=oe*L-O;for(let ke=0;ke<X;ke++){let Ke=ke*w-D;ie[y]=Ke*b,ie[m]=we*x,ie[p]=H,c.push(ie.x,ie.y,ie.z),ie[y]=0,ie[m]=0,ie[p]=_>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ke/T),u.push(1-oe/E),K+=1}}for(let oe=0;oe<E;oe++)for(let we=0;we<T;we++){let ke=f+we+X*oe,Ke=f+we+X*(oe+1),Q=f+(we+1)+X*(oe+1),te=f+(we+1)+X*oe;l.push(ke,Ke,te),l.push(Ke,Q,te),V+=6}a.addGroup(d,V,M),d+=V,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){let e={};for(let t=0;t<s.length;t++){let n=tr(s[t]);for(let i in n)e[i]=n[i]}return e}function am(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ad(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var lm={clone:tr,merge:an},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},na=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new P,xf=new Se,vf=new Se,kt=class extends na{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,xf,vf),t.subVectors(vf,xf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ns=-90,Fs=1,Dc=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(Ns,Fs,e,t);i.layers=this.layers,this.add(i);let r=new kt(Ns,Fs,e,t);r.layers=this.layers,this.add(r);let o=new kt(Ns,Fs,e,t);o.layers=this.layers,this.add(o);let a=new kt(Ns,Fs,e,t);a.layers=this.layers,this.add(a);let l=new kt(Ns,Fs,e,t);l.layers=this.layers,this.add(l);let c=new kt(Ns,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ia=class extends $t{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uc=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ia(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new nn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:zi});r.uniforms.tEquirect.value=t;let o=new Ne(i,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=dn),new Dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Pl=new P,um=new P,fm=new qe,gi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Pl.subVectors(n,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fm.getNormalMatrix(e),i=this.coplanarPoint(Pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Mn,Oo=new P,Hr=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,o=new gi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],y=i[10],m=i[11],p=i[12],b=i[13],x=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+b).normalize(),n[3].setComponents(l-o,f-h,m-g,v-b).normalize(),n[4].setComponents(l-a,f-u,m-y,v-x).normalize(),t===xi)n[5].setComponents(l+a,f+u,m+y,v+x).normalize();else if(t===Zo)n[5].setComponents(a,u,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oo.x=i.normal.x>0?e.max.x:e.min.x,Oo.y=i.normal.y>0?e.max.y:e.min.y,Oo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dm(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Pn=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let x=0;x<c;x++){let v=x*u-r;g.push(v,-b,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,v=b+c*(p+1),S=b+1+c*(p+1),_=b+1+c*p;d.push(x,v,_),d.push(v,S,_)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rg=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,fg=`struct PhysicalMaterial {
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
}`,dg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$g=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,by=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Ly=`#define LAMBERT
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,ky=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Gy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:ym,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:bm,aomap_pars_fragment:_m,batching_pars_vertex:Mm,batching_vertex:wm,begin_vertex:Sm,beginnormal_vertex:Tm,bsdfs:Em,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Pm,color_fragment:Om,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:Nm,common:Fm,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:km,displacementmap_vertex:Vm,emissivemap_fragment:zm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:qm,envmap_fragment:Xm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Ym,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:og,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:jm,fog_fragment:Km,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:sg,lights_pars_begin:rg,lights_toon_fragment:ag,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:fg,lights_fragment_begin:dg,lights_fragment_maps:pg,lights_fragment_end:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:yg,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:vg,map_fragment:bg,map_pars_fragment:_g,map_particle_fragment:Mg,map_particle_pars_fragment:wg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Eg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Lg,normal_fragment_begin:Ig,normal_fragment_maps:Pg,normal_pars_fragment:Og,normal_pars_vertex:Dg,normal_vertex:Ug,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:kg,opaque_fragment:Vg,packing:zg,premultiplied_alpha_fragment:Gg,project_vertex:Wg,dithering_fragment:qg,dithering_pars_fragment:Xg,roughnessmap_fragment:$g,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:jg,skinbase_vertex:Kg,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:oy,transmission_fragment:ay,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:hy,uv_vertex:uy,worldpos_vertex:fy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:yy,cube_frag:xy,depth_vert:vy,depth_frag:by,distanceRGBA_vert:_y,distanceRGBA_frag:My,equirect_vert:wy,equirect_frag:Sy,linedashed_vert:Ty,linedashed_frag:Ey,meshbasic_vert:Ay,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Ly,meshmatcap_vert:Iy,meshmatcap_frag:Py,meshnormal_vert:Oy,meshnormal_frag:Dy,meshphong_vert:Uy,meshphong_frag:Ny,meshphysical_vert:Fy,meshphysical_frag:By,meshtoon_vert:Hy,meshtoon_frag:ky,points_vert:Vy,points_frag:zy,shadow_vert:Gy,shadow_frag:Wy,sprite_vert:qy,sprite_frag:Xy},re={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:an([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:an([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ae(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:an([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:an([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:an([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new ae(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:an([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:an([re.points,re.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:an([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:an([re.common,re.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:an([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:an([re.sprite,re.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:an([re.common,re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:an([re.lights,re.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Qn.physical={uniforms:an([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Do={r:0,b:0,g:0},rs=new jn,$y=new ge;function Yy(s,e,t,n,i,r,o){let a=new ae(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function y(b){let x=!1,v=g(b);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Ma)?(h===void 0&&(h=new Ne(new nn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:tr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(x.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(rs)),h.material.toneMapped=je.getTransfer(v.colorSpace)!==xt,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new Pn(2,2),new yt({name:"BackgroundMaterial",uniforms:tr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=je.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,x){b.getRGB(Do,Ad(s)),n.buffers.color.setClear(Do.r,Do.g,Do.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:y,addToRenderList:m}}function Qy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(w,L,D,O,H){let X=!1,q=u(O,D,L);r!==q&&(r=q,c(r.object)),X=d(w,O,D,H),X&&g(w,O,D,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(w,L,D,O),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,L,D){let O=D.wireframe===!0,H=n[w.id];H===void 0&&(H={},n[w.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let q=X[O];return q===void 0&&(q=f(l()),X[O]=q),q}function f(w){let L=[],D=[],O=[];for(let H=0;H<t;H++)L[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:O,object:w,attributes:{},index:null}}function d(w,L,D,O){let H=r.attributes,X=L.attributes,q=0,K=D.getAttributes();for(let V in K)if(K[V].location>=0){let oe=H[V],we=X[V];if(we===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(we=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(we=w.instanceColor)),oe===void 0||oe.attribute!==we||we&&oe.data!==we.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(w,L,D,O){let H={},X=L.attributes,q=0,K=D.getAttributes();for(let V in K)if(K[V].location>=0){let oe=X[V];oe===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor));let we={};we.attribute=oe,oe&&oe.data&&(we.data=oe.data),H[V]=we,q++}r.attributes=H,r.attributesNum=q,r.index=O}function y(){let w=r.newAttributes;for(let L=0,D=w.length;L<D;L++)w[L]=0}function m(w){p(w,0)}function p(w,L){let D=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;D[w]=1,O[w]===0&&(s.enableVertexAttribArray(w),O[w]=1),H[w]!==L&&(s.vertexAttribDivisor(w,L),H[w]=L)}function b(){let w=r.newAttributes,L=r.enabledAttributes;for(let D=0,O=L.length;D<O;D++)L[D]!==w[D]&&(s.disableVertexAttribArray(D),L[D]=0)}function x(w,L,D,O,H,X,q){q===!0?s.vertexAttribIPointer(w,L,D,H,X):s.vertexAttribPointer(w,L,D,O,H,X)}function v(w,L,D,O){y();let H=O.attributes,X=D.getAttributes(),q=L.defaultAttributeValues;for(let K in X){let V=X[K];if(V.location>=0){let ie=H[K];if(ie===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(ie=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(ie=w.instanceColor)),ie!==void 0){let oe=ie.normalized,we=ie.itemSize,ke=e.get(ie);if(ke===void 0)continue;let Ke=ke.buffer,Q=ke.type,te=ke.bytesPerElement,ve=Q===s.INT||Q===s.UNSIGNED_INT||ie.gpuType===mh;if(ie.isInterleavedBufferAttribute){let ce=ie.data,Oe=ce.stride,Ve=ie.offset;if(ce.isInstancedInterleavedBuffer){for(let Ze=0;Ze<V.locationSize;Ze++)p(V.location+Ze,ce.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ze=0;Ze<V.locationSize;Ze++)m(V.location+Ze);s.bindBuffer(s.ARRAY_BUFFER,Ke);for(let Ze=0;Ze<V.locationSize;Ze++)x(V.location+Ze,we/V.locationSize,Q,oe,Oe*te,(Ve+we/V.locationSize*Ze)*te,ve)}else{if(ie.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)p(V.location+ce,ie.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce);s.bindBuffer(s.ARRAY_BUFFER,Ke);for(let ce=0;ce<V.locationSize;ce++)x(V.location+ce,we/V.locationSize,Q,oe,we*te,we/V.locationSize*ce*te,ve)}}else if(q!==void 0){let oe=q[K];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(V.location,oe);break;case 3:s.vertexAttrib3fv(V.location,oe);break;case 4:s.vertexAttrib4fv(V.location,oe);break;default:s.vertexAttrib1fv(V.location,oe)}}}}b()}function S(){E();for(let w in n){let L=n[w];for(let D in L){let O=L[D];for(let H in O)h(O[H].object),delete O[H];delete L[D]}delete n[w]}}function _(w){if(n[w.id]===void 0)return;let L=n[w.id];for(let D in L){let O=L[D];for(let H in O)h(O[H].object),delete O[H];delete L[D]}delete n[w.id]}function T(w){for(let L in n){let D=n[L];if(D[w.id]===void 0)continue;let O=D[w.id];for(let H in O)h(O[H].object),delete O[H];delete D[w.id]}}function E(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Zy(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Ln&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==bi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==qn&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:S,maxSamples:_}}function jy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new gi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,v=p.clippingState||null;l.value=v,v=h(g,f,x,d);for(let S=0;S!==x;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==y;++x,v+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Ky(s){let e=new WeakMap;function t(o,a){return a===nc?o.mapping=$s:a===ic&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nc||a===ic)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Uc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var nr=class extends na{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vs=4,bf=[.125,.215,.35,.446,.526,.582],hs=20,Ol=new nr,_f=new ae,Dl=null,Ul=0,Nl=0,Fl=!1,as=(1+Math.sqrt(5))/2,Bs=1/as,Mf=[new P(-as,Bs,0),new P(as,Bs,0),new P(-Bs,0,as),new P(Bs,0,as),new P(0,as,-Bs),new P(0,as,Bs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Ul,Nl),this._renderer.xr.enabled=Fl,e.scissorTest=!1,Uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Yr,format:Ln,colorSpace:sn,depthBuffer:!1},i=wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(r)),this._blurMaterial=t1(r,e,t)}return i}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,i){let a=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(_f),h.toneMapping=Jn,h.autoClear=!1;let d=new vt({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new Ne(new nn,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(_f),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Uo(i,b*x,p>2?x:0,x,x),h.setRenderTarget(i),y&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===$s||e.mapping===Ys;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Uo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mf[(i-r-1)%Mf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):hs;m>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hs}`);let p=[],b=0;for(let T=0;T<hs;++T){let E=T/y,M=Math.exp(-E*E/2);p.push(M),T===0?b+=M:T<m&&(b+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let v=this._sizeLods[i],S=3*v*(i>x-Vs?i-x+Vs:0),_=4*(this._cubeSize-v);Uo(t,S,_,3*v,2*v),l.setRenderTarget(t),l.render(u,Ol)}};function e1(s){let e=[],t=[],n=[],i=s,r=s-Vs+1+bf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Vs?l=bf[o-s+Vs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*d),x=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let _=0;_<d;_++){let T=_%3*2/3-1,E=_>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];b.set(M,y*g*_),x.set(f,m*g*_);let w=[_,_,_,_,_,_];v.set(w,p*g*_)}let S=new at;S.setAttribute("position",new Ie(b,y)),S.setAttribute("uv",new Ie(x,m)),S.setAttribute("faceIndex",new Ie(v,p)),e.push(S),i>Vs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wf(s,e,t){let n=new _i(s,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function t1(s,e,t){let n=new Float32Array(hs),i=new P(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Sf(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Tf(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function wh(){return`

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
	`}function n1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===nc||l===ic,h=l===$s||l===Ys;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ir(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new ir(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function s1(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let x=0,v=b.length;x<v;x+=3){let S=b[x+0],_=b[x+1],T=b[x+2];f.push(S,_,_,T,T,S)}}else if(g!==void 0){let b=g.array;y=g.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let S=x+0,_=x+1,T=x+2;f.push(S,_,_,T,T,S)}}else return;let m=new(Td(f)?ta:ea)(f,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function r1(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*y[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o1(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function a1(s,e,t){let n=new WeakMap,i=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let v=a.attributes.position.count*x,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*S*4*u),T=new jo(_,v,S,u);T.type=qn,T.needsUpdate=!0;let E=x*4;for(let w=0;w<u;w++){let L=m[w],D=p[w],O=b[w],H=v*S*4*w;for(let X=0;X<L.count;X++){let q=X*E;d===!0&&(i.fromBufferAttribute(L,X),_[H+q+0]=i.x,_[H+q+1]=i.y,_[H+q+2]=i.z,_[H+q+3]=0),g===!0&&(i.fromBufferAttribute(D,X),_[H+q+4]=i.x,_[H+q+5]=i.y,_[H+q+6]=i.z,_[H+q+7]=0),y===!0&&(i.fromBufferAttribute(O,X),_[H+q+8]=i.x,_[H+q+9]=i.y,_[H+q+10]=i.z,_[H+q+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new Se(v,S)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function l1(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var sa=class extends $t{constructor(e,t,n,i,r,o,a,l,c,h=Gs){if(h!==Gs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=fs),n===void 0&&h===Zs&&(n=Qs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cd=new $t,Ef=new sa(1,1),Ld=new jo,Id=new Oc,Pd=new ia,Af=[],Rf=[],Cf=new Float32Array(16),Lf=new Float32Array(9),If=new Float32Array(4);function lr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Af[i];if(r===void 0&&(r=new Float32Array(i),Af[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ta(s,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function c1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),zt(t,e)}}function u1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),zt(t,e)}}function f1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),zt(t,e)}}function d1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,n))return;If.set(n),s.uniformMatrix2fv(this.addr,!1,If),zt(t,n)}}function p1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,n))return;Lf.set(n),s.uniformMatrix3fv(this.addr,!1,Lf),zt(t,n)}}function m1(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Vt(t,n))return;Cf.set(n),s.uniformMatrix4fv(this.addr,!1,Cf),zt(t,n)}}function g1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function y1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),zt(t,e)}}function x1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),zt(t,e)}}function v1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),zt(t,e)}}function b1(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function _1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),zt(t,e)}}function M1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),zt(t,e)}}function w1(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),zt(t,e)}}function S1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ef.compareFunction=wd,r=Ef):r=Cd,t.setTexture2D(e||r,i)}function T1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Id,i)}function E1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Pd,i)}function A1(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ld,i)}function R1(s){switch(s){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return y1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return b1;case 36294:return _1;case 36295:return M1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(s,e){s.uniform1fv(this.addr,e)}function L1(s,e){let t=lr(e,this.size,2);s.uniform2fv(this.addr,t)}function I1(s,e){let t=lr(e,this.size,3);s.uniform3fv(this.addr,t)}function P1(s,e){let t=lr(e,this.size,4);s.uniform4fv(this.addr,t)}function O1(s,e){let t=lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function D1(s,e){let t=lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function U1(s,e){let t=lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function N1(s,e){s.uniform1iv(this.addr,e)}function F1(s,e){s.uniform2iv(this.addr,e)}function B1(s,e){s.uniform3iv(this.addr,e)}function H1(s,e){s.uniform4iv(this.addr,e)}function k1(s,e){s.uniform1uiv(this.addr,e)}function V1(s,e){s.uniform2uiv(this.addr,e)}function z1(s,e){s.uniform3uiv(this.addr,e)}function G1(s,e){s.uniform4uiv(this.addr,e)}function W1(s,e,t){let n=this.cache,i=e.length,r=Ta(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Cd,r[o])}function q1(s,e,t){let n=this.cache,i=e.length,r=Ta(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Id,r[o])}function X1(s,e,t){let n=this.cache,i=e.length,r=Ta(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Pd,r[o])}function $1(s,e,t){let n=this.cache,i=e.length,r=Ta(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ld,r[o])}function Y1(s){switch(s){case 5126:return C1;case 35664:return L1;case 35665:return I1;case 35666:return P1;case 35674:return O1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return B1;case 35669:case 35673:return H1;case 5125:return k1;case 36294:return V1;case 36295:return z1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return $1}}var Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R1(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y1(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Pf(s,e){s.seq.push(e),s.map[e.id]=e}function Q1(s,e,t){let n=s.name,i=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),o=Bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Pf(t,c===void 0?new Nc(a,s,e):new Fc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Bc(a),Pf(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Q1(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Of(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Z1=37297,J1=0;function j1(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Df=new qe;function K1(s){je._getMatrix(Df,je.workingColorSpace,s);let e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(s)){case Sa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Uf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+j1(s.getShaderSource(e),o)}else return i}function ex(s,e){let t=K1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(s,e){let t;switch(e){case h0:t="Linear";break;case u0:t="Reinhard";break;case f0:t="Cineon";break;case d0:t="ACESFilmic";break;case m0:t="AgX";break;case g0:t="Neutral";break;case p0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new P;function nx(){je.getLuminanceCoefficients(No);let s=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function sx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Cr(s){return s!==""}function Nf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ff(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(s){return s.replace(ox,lx)}var ax=new Map;function lx(s,e){let t=$e[e];if(t===void 0){let n=ax.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(s){return s.replace(cx,hx)}function hx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function ux(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Gp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $s:case Ys:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ys&&(e="ENVMAP_MODE_REFRACTION"),e}function px(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hd:e="ENVMAP_BLENDING_MULTIPLY";break;case l0:e="ENVMAP_BLENDING_MIX";break;case c0:e="ENVMAP_BLENDING_ADD";break}return e}function mx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ux(t),c=fx(t),h=dx(t),u=px(t),f=mx(t),d=ix(t),g=sx(r),y=i.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Jn?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),o=Hc(o),o=Nf(o,t),o=Ff(o,t),a=Hc(a),a=Nf(a,t),a=Ff(a,t),o=Bf(o),a=Bf(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,v=b+p+a,S=Of(i,i.VERTEX_SHADER,x),_=Of(i,i.FRAGMENT_SHADER,v);i.attachShader(y,S),i.attachShader(y,_),t.index0AttributeName!==void 0?i.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function T(L){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(y).trim(),O=i.getShaderInfoLog(S).trim(),H=i.getShaderInfoLog(_).trim(),X=!0,q=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,S,_);else{let K=Uf(i,S,"vertex"),V=Uf(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+K+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||H==="")&&(q=!1);q&&(L.diagnostics={runnable:X,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(S),i.deleteShader(_),E=new qs(i,y),M=rx(i,y)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(y,Z1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=_,this}var yx=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}};function xx(s,e,t,n,i,r,o){let a=new Ko,l=new kc,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,L,D,O){let H=D.fog,X=O.geometry,q=M.isMeshStandardMaterial?D.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),V=K&&K.mapping===Ma?K.image.height:null,ie=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,we=oe!==void 0?oe.length:0,ke=0;X.morphAttributes.position!==void 0&&(ke=1),X.morphAttributes.normal!==void 0&&(ke=2),X.morphAttributes.color!==void 0&&(ke=3);let Ke,Q,te,ve;if(ie){let mt=Qn[ie];Ke=mt.vertexShader,Q=mt.fragmentShader}else Ke=M.vertexShader,Q=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);let ce=s.getRenderTarget(),Oe=s.state.buffers.depth.getReversed(),Ve=O.isInstancedMesh===!0,Ze=O.isBatchedMesh===!0,It=!!M.map,rt=!!M.matcap,Nt=!!K,B=!!M.aoMap,An=!!M.lightMap,et=!!M.bumpMap,tt=!!M.normalMap,Le=!!M.displacementMap,Tt=!!M.emissiveMap,Ce=!!M.metalnessMap,I=!!M.roughnessMap,A=M.anisotropy>0,k=M.clearcoat>0,J=M.dispersion>0,ee=M.iridescence>0,Z=M.sheen>0,Te=M.transmission>0,he=A&&!!M.anisotropyMap,me=k&&!!M.clearcoatMap,ot=k&&!!M.clearcoatNormalMap,ne=k&&!!M.clearcoatRoughnessMap,ye=ee&&!!M.iridescenceMap,Pe=ee&&!!M.iridescenceThicknessMap,Ue=Z&&!!M.sheenColorMap,xe=Z&&!!M.sheenRoughnessMap,nt=!!M.specularMap,Xe=!!M.specularColorMap,_t=!!M.specularIntensityMap,U=Te&&!!M.transmissionMap,le=Te&&!!M.thicknessMap,Y=!!M.gradientMap,j=!!M.alphaMap,pe=M.alphaTest>0,ue=!!M.alphaHash,Ge=!!M.extensions,Ot=Jn;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ot=s.toneMapping);let Jt={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:Ke,fragmentShader:Q,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ze,batchingColor:Ze&&O._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&O.instanceColor!==null,instancingMorph:Ve&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:sn,alphaToCoverage:!!M.alphaToCoverage,map:It,matcap:rt,envMap:Nt,envMapMode:Nt&&K.mapping,envMapCubeUVHeight:V,aoMap:B,lightMap:An,bumpMap:et,normalMap:tt,displacementMap:f&&Le,emissiveMap:Tt,normalMapObjectSpace:tt&&M.normalMapType===_0,normalMapTangentSpace:tt&&M.normalMapType===Md,metalnessMap:Ce,roughnessMap:I,anisotropy:A,anisotropyMap:he,clearcoat:k,clearcoatMap:me,clearcoatNormalMap:ot,clearcoatRoughnessMap:ne,dispersion:J,iridescence:ee,iridescenceMap:ye,iridescenceThicknessMap:Pe,sheen:Z,sheenColorMap:Ue,sheenRoughnessMap:xe,specularMap:nt,specularColorMap:Xe,specularIntensityMap:_t,transmission:Te,transmissionMap:U,thicknessMap:le,gradientMap:Y,opaque:M.transparent===!1&&M.blending===zs&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:pe,alphaHash:ue,combine:M.combine,mapUv:It&&y(M.map.channel),aoMapUv:B&&y(M.aoMap.channel),lightMapUv:An&&y(M.lightMap.channel),bumpMapUv:et&&y(M.bumpMap.channel),normalMapUv:tt&&y(M.normalMap.channel),displacementMapUv:Le&&y(M.displacementMap.channel),emissiveMapUv:Tt&&y(M.emissiveMap.channel),metalnessMapUv:Ce&&y(M.metalnessMap.channel),roughnessMapUv:I&&y(M.roughnessMap.channel),anisotropyMapUv:he&&y(M.anisotropyMap.channel),clearcoatMapUv:me&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&y(M.sheenRoughnessMap.channel),specularMapUv:nt&&y(M.specularMap.channel),specularColorMapUv:Xe&&y(M.specularColorMap.channel),specularIntensityMapUv:_t&&y(M.specularIntensityMap.channel),transmissionMapUv:U&&y(M.transmissionMap.channel),thicknessMapUv:le&&y(M.thicknessMap.channel),alphaMapUv:j&&y(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(tt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(It||j),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Oe,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:ke,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ot,decodeVideoTexture:It&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===xt,decodeVideoTextureEmissive:Tt&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===en,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(b(w,M),x(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function b(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=g[M.type],L;if(w){let D=Qn[w];L=lm.clone(D.uniforms)}else L=M.uniforms;return L}function S(M,w){let L;for(let D=0,O=h.length;D<O;D++){let H=h[D];if(H.cacheKey===w){L=H,++L.usedTimes;break}}return L===void 0&&(L=new gx(s,w,M,r),h.push(L)),L}function _(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:E}}function vx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function bx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function kf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,y,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||bx),n.length>1&&n.sort(f||kf),i.length>1&&i.sort(f||kf)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function _x(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Vf,s.set(n,[o])):i>=r.length?(o=new Vf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Mx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ae};break;case"SpotLight":t={position:new P,direction:new P,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function wx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Sx=0;function Tx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ex(s){let e=new Mx,t=wx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new ge,o=new ge;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,b=0,x=0,v=0,S=0,_=0,T=0;c.sort(Tx);for(let M=0,w=c.length;M<w;M++){let L=c[M],D=L.color,O=L.intensity,H=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=D.r*O,u+=D.g*O,f+=D.b*O;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],O);T++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,V=t.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,b++}n.directional[d]=q,d++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(D).multiplyScalar(O),q.distance=H,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[y]=q;let K=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,K.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[y]=K.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=X,v++}y++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(D).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let K=L.shadow,V=t.get(L);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=q,g++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=q,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==x||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+S-_,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=T,E.directionalLength=d,E.pointLength=g,E.spotLength=y,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=x,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=T,n.version=Sx++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function zf(s){let e=new Ex(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ax(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new zf(s),e.set(i,[a])):r>=o.length?(a=new zf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zc=class extends wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`;function Lx(s,e,t){let n=new Hr,i=new Se,r=new Se,o=new ft,a=new zc({depthPacking:b0}),l=new Gc,c={},h=t.maxTextureSize,u={[In]:en,[en]:In,[Ut]:Ut},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let p=this.type;this.render=function(_,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let M=s.getRenderTarget(),w=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),D=s.state;D.setBlending(zi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==mi&&this.type===mi,H=p===mi&&this.type!==mi;for(let X=0,q=_.length;X<q;X++){let K=_[X],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ie=V.getFrameExtents();if(i.multiply(ie),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||O===!0||H===!0){let we=this.type!==mi?{minFilter:tn,magFilter:tn}:{};V.map!==null&&V.map.dispose(),V.map=new _i(i.x,i.y,we),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let oe=V.getViewportCount();for(let we=0;we<oe;we++){let ke=V.getViewport(we);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),D.viewport(o),V.updateMatrices(K,we),n=V.getFrustum(),v(T,E,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===mi&&b(V,E),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,w,L)};function b(_,T){let E=e.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new _i(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(T,null,E,f,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(T,null,E,d,y,null)}function x(_,T,E,M){let w=null,L=E.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)w=L;else if(w=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=w.uuid,O=T.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let X=H[O];X===void 0&&(X=w.clone(),H[O]=X,T.addEventListener("dispose",S)),w=X}if(w.visible=T.visible,w.wireframe=T.wireframe,M===mi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=s.properties.get(w);D.light=E}return w}function v(_,T,E,M,w){if(_.visible===!1)return;if(_.layers.test(T.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===mi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,_.matrixWorld);let O=e.update(_),H=_.material;if(Array.isArray(H)){let X=O.groups;for(let q=0,K=X.length;q<K;q++){let V=X[q],ie=H[V.materialIndex];if(ie&&ie.visible){let oe=x(_,ie,M,w);_.onBeforeShadow(s,_,T,E,O,oe,V),s.renderBufferDirect(E,null,O,oe,_,V),_.onAfterShadow(s,_,T,E,O,oe,V)}}}else if(H.visible){let X=x(_,H,M,w);_.onBeforeShadow(s,_,T,E,O,X,null),s.renderBufferDirect(E,null,O,X,_,null),_.onAfterShadow(s,_,T,E,O,X,null)}}let D=_.children;for(let O=0,H=D.length;O<H;O++)v(D[O],T,E,M,w)}function S(_){_.target.removeEventListener("dispose",S);for(let E in c){let M=c[E],w=_.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Ix={[Ql]:Zl,[Jl]:ec,[jl]:tc,[Xs]:Kl,[Zl]:Ql,[ec]:Jl,[tc]:jl,[Kl]:Xs};function Px(s,e){function t(){let U=!1,le=new ft,Y=null,j=new ft(0,0,0,0);return{setMask:function(pe){Y!==pe&&!U&&(s.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){U=pe},setClear:function(pe,ue,Ge,Ot,Jt){Jt===!0&&(pe*=Ot,ue*=Ot,Ge*=Ot),le.set(pe,ue,Ge,Ot),j.equals(le)===!1&&(s.clearColor(pe,ue,Ge,Ot),j.copy(le))},reset:function(){U=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,Y=null,j=null,pe=null;return{setReversed:function(ue){if(le!==ue){let Ge=e.get("EXT_clip_control");le?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let Ot=pe;pe=null,this.setClear(Ot)}le=ue},getReversed:function(){return le},setTest:function(ue){ue?ce(s.DEPTH_TEST):Oe(s.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!U&&(s.depthMask(ue),Y=ue)},setFunc:function(ue){if(le&&(ue=Ix[ue]),j!==ue){switch(ue){case Ql:s.depthFunc(s.NEVER);break;case Zl:s.depthFunc(s.ALWAYS);break;case Jl:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case jl:s.depthFunc(s.EQUAL);break;case Kl:s.depthFunc(s.GEQUAL);break;case ec:s.depthFunc(s.GREATER);break;case tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}j=ue}},setLocked:function(ue){U=ue},setClear:function(ue){pe!==ue&&(le&&(ue=1-ue),s.clearDepth(ue),pe=ue)},reset:function(){U=!1,Y=null,j=null,pe=null,le=!1}}}function i(){let U=!1,le=null,Y=null,j=null,pe=null,ue=null,Ge=null,Ot=null,Jt=null;return{setTest:function(mt){U||(mt?ce(s.STENCIL_TEST):Oe(s.STENCIL_TEST))},setMask:function(mt){le!==mt&&!U&&(s.stencilMask(mt),le=mt)},setFunc:function(mt,Hn,ai){(Y!==mt||j!==Hn||pe!==ai)&&(s.stencilFunc(mt,Hn,ai),Y=mt,j=Hn,pe=ai)},setOp:function(mt,Hn,ai){(ue!==mt||Ge!==Hn||Ot!==ai)&&(s.stencilOp(mt,Hn,ai),ue=mt,Ge=Hn,Ot=ai)},setLocked:function(mt){U=mt},setClear:function(mt){Jt!==mt&&(s.clearStencil(mt),Jt=mt)},reset:function(){U=!1,le=null,Y=null,j=null,pe=null,ue=null,Ge=null,Ot=null,Jt=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,b=null,x=null,v=null,S=null,_=null,T=new ae(0,0,0),E=0,M=!1,w=null,L=null,D=null,O=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,K=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=K>=2);let ie=null,oe={},we=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),Ke=new ft().fromArray(we),Q=new ft().fromArray(ke);function te(U,le,Y,j){let pe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(U,ue),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<Y;Ge++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,j,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(le+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ue}let ve={};ve[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(Xs),et(!1),tt(Gu),ce(s.CULL_FACE),B(zi);function ce(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ve(U,le){return u[U]!==le?(s.bindFramebuffer(U,le),u[U]=le,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=le),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=le),!0):!1}function Ze(U,le){let Y=d,j=!1;if(U){Y=f.get(le),Y===void 0&&(Y=[],f.set(le,Y));let pe=U.textures;if(Y.length!==pe.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Ge=pe.length;ue<Ge;ue++)Y[ue]=s.COLOR_ATTACHMENT0+ue;Y.length=pe.length,j=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,j=!0);j&&s.drawBuffers(Y)}function It(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let rt={[ls]:s.FUNC_ADD,[qp]:s.FUNC_SUBTRACT,[Xp]:s.FUNC_REVERSE_SUBTRACT};rt[$p]=s.MIN,rt[Yp]=s.MAX;let Nt={[Qp]:s.ZERO,[Zp]:s.ONE,[Jp]:s.SRC_COLOR,[$l]:s.SRC_ALPHA,[i0]:s.SRC_ALPHA_SATURATE,[t0]:s.DST_COLOR,[Kp]:s.DST_ALPHA,[jp]:s.ONE_MINUS_SRC_COLOR,[Yl]:s.ONE_MINUS_SRC_ALPHA,[n0]:s.ONE_MINUS_DST_COLOR,[e0]:s.ONE_MINUS_DST_ALPHA,[s0]:s.CONSTANT_COLOR,[r0]:s.ONE_MINUS_CONSTANT_COLOR,[o0]:s.CONSTANT_ALPHA,[a0]:s.ONE_MINUS_CONSTANT_ALPHA};function B(U,le,Y,j,pe,ue,Ge,Ot,Jt,mt){if(U===zi){y===!0&&(Oe(s.BLEND),y=!1);return}if(y===!1&&(ce(s.BLEND),y=!0),U!==Wp){if(U!==m||mt!==M){if((p!==ls||v!==ls)&&(s.blendEquation(s.FUNC_ADD),p=ls,v=ls),mt)switch(U){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ln:s.blendFunc(s.ONE,s.ONE);break;case Wu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ln:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,x=null,S=null,_=null,T.set(0,0,0),E=0,m=U,M=mt}return}pe=pe||le,ue=ue||Y,Ge=Ge||j,(le!==p||pe!==v)&&(s.blendEquationSeparate(rt[le],rt[pe]),p=le,v=pe),(Y!==b||j!==x||ue!==S||Ge!==_)&&(s.blendFuncSeparate(Nt[Y],Nt[j],Nt[ue],Nt[Ge]),b=Y,x=j,S=ue,_=Ge),(Ot.equals(T)===!1||Jt!==E)&&(s.blendColor(Ot.r,Ot.g,Ot.b,Jt),T.copy(Ot),E=Jt),m=U,M=!1}function An(U,le){U.side===Ut?Oe(s.CULL_FACE):ce(s.CULL_FACE);let Y=U.side===en;le&&(Y=!Y),et(Y),U.blending===zs&&U.transparent===!1?B(zi):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let j=U.stencilWrite;a.setTest(j),j&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Tt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function tt(U){U!==Vp?(ce(s.CULL_FACE),U!==L&&(U===Gu?s.cullFace(s.BACK):U===zp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Oe(s.CULL_FACE),L=U}function Le(U){U!==D&&(q&&s.lineWidth(U),D=U)}function Tt(U,le,Y){U?(ce(s.POLYGON_OFFSET_FILL),(O!==le||H!==Y)&&(s.polygonOffset(le,Y),O=le,H=Y)):Oe(s.POLYGON_OFFSET_FILL)}function Ce(U){U?ce(s.SCISSOR_TEST):Oe(s.SCISSOR_TEST)}function I(U){U===void 0&&(U=s.TEXTURE0+X-1),ie!==U&&(s.activeTexture(U),ie=U)}function A(U,le,Y){Y===void 0&&(ie===null?Y=s.TEXTURE0+X-1:Y=ie);let j=oe[Y];j===void 0&&(j={type:void 0,texture:void 0},oe[Y]=j),(j.type!==U||j.texture!==le)&&(ie!==Y&&(s.activeTexture(Y),ie=Y),s.bindTexture(U,le||ve[U]),j.type=U,j.texture=le)}function k(){let U=oe[ie];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(U){Ke.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Ke.copy(U))}function xe(U){Q.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function nt(U,le){let Y=c.get(le);Y===void 0&&(Y=new WeakMap,c.set(le,Y));let j=Y.get(U);j===void 0&&(j=s.getUniformBlockIndex(le,U.name),Y.set(U,j))}function Xe(U,le){let j=c.get(le).get(U);l.get(le)!==j&&(s.uniformBlockBinding(le,j,U.__bindingPointIndex),l.set(le,j))}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,oe={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,b=null,x=null,v=null,S=null,_=null,T=new ae(0,0,0),E=0,M=!1,w=null,L=null,D=null,O=null,H=null,Ke.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Oe,bindFramebuffer:Ve,drawBuffers:Ze,useProgram:It,setBlending:B,setMaterial:An,setFlipSided:et,setCullFace:tt,setLineWidth:Le,setPolygonOffset:Tt,setScissorTest:Ce,activeTexture:I,bindTexture:A,unbindTexture:k,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:ye,texImage3D:Pe,updateUBOMapping:nt,uniformBlockBinding:Xe,texStorage2D:ot,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:Te,compressedTexSubImage2D:he,compressedTexSubImage3D:me,scissor:Ue,viewport:xe,reset:_t}}function Gf(s,e,t,n){let i=Ox(n);switch(t){case md:return s*e;case yd:return s*e;case xd:return s*e*2;case xh:return s*e/i.components*i.byteLength;case vh:return s*e/i.components*i.byteLength;case vd:return s*e*2/i.components*i.byteLength;case bh:return s*e*2/i.components*i.byteLength;case gd:return s*e*3/i.components*i.byteLength;case Ln:return s*e*4/i.components*i.byteLength;case _h:return s*e*4/i.components*i.byteLength;case qo:case Xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $o:case Yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(s,16)*Math.max(e,8)/4;case sc:case oc:return Math.max(s,8)*Math.max(e,8)/2;case lc:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qo:case Tc:case Ec:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bd:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ox(s){switch(s){case bi:case fd:return{byteLength:1,components:1};case Fr:case dd:case Yr:return{byteLength:2,components:1};case gh:case yh:return{byteLength:2,components:4};case fs:case mh:case qn:return{byteLength:4,components:1};case pd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Dx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):Br("canvas")}function y(I,A,k){let J=1,ee=Ce(I);if((ee.width>k||ee.height>k)&&(J=k/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(J*ee.width),Te=Math.floor(J*ee.height);u===void 0&&(u=g(Z,Te));let he=A?g(Z,Te):u;return he.width=Z,he.height=Te,he.getContext("2d").drawImage(I,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Te+")."),he}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,A,k,J,ee=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=A;if(A===s.RED&&(k===s.FLOAT&&(Z=s.R32F),k===s.HALF_FLOAT&&(Z=s.R16F),k===s.UNSIGNED_BYTE&&(Z=s.R8)),A===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.R8UI),k===s.UNSIGNED_SHORT&&(Z=s.R16UI),k===s.UNSIGNED_INT&&(Z=s.R32UI),k===s.BYTE&&(Z=s.R8I),k===s.SHORT&&(Z=s.R16I),k===s.INT&&(Z=s.R32I)),A===s.RG&&(k===s.FLOAT&&(Z=s.RG32F),k===s.HALF_FLOAT&&(Z=s.RG16F),k===s.UNSIGNED_BYTE&&(Z=s.RG8)),A===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RG8UI),k===s.UNSIGNED_SHORT&&(Z=s.RG16UI),k===s.UNSIGNED_INT&&(Z=s.RG32UI),k===s.BYTE&&(Z=s.RG8I),k===s.SHORT&&(Z=s.RG16I),k===s.INT&&(Z=s.RG32I)),A===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),k===s.UNSIGNED_INT&&(Z=s.RGB32UI),k===s.BYTE&&(Z=s.RGB8I),k===s.SHORT&&(Z=s.RGB16I),k===s.INT&&(Z=s.RGB32I)),A===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),k===s.UNSIGNED_INT&&(Z=s.RGBA32UI),k===s.BYTE&&(Z=s.RGBA8I),k===s.SHORT&&(Z=s.RGBA16I),k===s.INT&&(Z=s.RGBA32I)),A===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),A===s.RGBA){let Te=ee?Sa:je.getTransfer(J);k===s.FLOAT&&(Z=s.RGBA32F),k===s.HALF_FLOAT&&(Z=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Z=Te===xt?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(I,A){let k;return I?A===null||A===fs||A===Qs?k=s.DEPTH24_STENCIL8:A===qn?k=s.DEPTH32F_STENCIL8:A===Fr&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===fs||A===Qs?k=s.DEPTH_COMPONENT24:A===qn?k=s.DEPTH_COMPONENT32F:A===Fr&&(k=s.DEPTH_COMPONENT16),k}function S(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function _(I){let A=I.target;A.removeEventListener("dispose",_),E(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),w(A)}function E(I){let A=n.get(I);if(A.__webglInit===void 0)return;let k=I.source,J=f.get(k);if(J){let ee=J[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(I),Object.keys(J).length===0&&f.delete(k)}n.remove(I)}function M(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let k=I.source,J=f.get(k);delete J[A.__cacheKey],o.memory.textures--}function w(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(A.__webglFramebuffer[J]))for(let ee=0;ee<A.__webglFramebuffer[J].length;ee++)s.deleteFramebuffer(A.__webglFramebuffer[J][ee]);else s.deleteFramebuffer(A.__webglFramebuffer[J]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[J])}else{if(Array.isArray(A.__webglFramebuffer))for(let J=0;J<A.__webglFramebuffer.length;J++)s.deleteFramebuffer(A.__webglFramebuffer[J]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let J=0;J<A.__webglColorRenderbuffer.length;J++)A.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[J]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=I.textures;for(let J=0,ee=k.length;J<ee;J++){let Z=n.get(k[J]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[J])}n.remove(I)}let L=0;function D(){L=0}function O(){let I=L;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function H(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function X(I,A){let k=n.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(k,I,A);return}}t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+A)}function q(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){Q(k,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+A)}function K(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){Q(k,I,A);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+A)}function V(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){te(k,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+A)}let ie={[us]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Nr]:s.MIRRORED_REPEAT},oe={[tn]:s.NEAREST,[ph]:s.NEAREST_MIPMAP_NEAREST,[ks]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[Lr]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},we={[M0]:s.NEVER,[R0]:s.ALWAYS,[w0]:s.LESS,[wd]:s.LEQUAL,[S0]:s.EQUAL,[A0]:s.GEQUAL,[T0]:s.GREATER,[E0]:s.NOTEQUAL};function ke(I,A){if(A.type===qn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===Lr||A.magFilter===ks||A.magFilter===Zn||A.minFilter===dn||A.minFilter===Lr||A.minFilter===ks||A.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ie[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ie[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ie[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,oe[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,oe[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,we[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===tn||A.minFilter!==ks&&A.minFilter!==Zn||A.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ke(I,A){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",_));let J=A.source,ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));let Z=H(A);if(Z!==I.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[Z].usedTimes++;let Te=ee[I.__cacheKey];Te!==void 0&&(ee[I.__cacheKey].usedTimes--,Te.usedTimes===0&&M(A)),I.__cacheKey=Z,I.__webglTexture=ee[Z].texture}return k}function Q(I,A,k){let J=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(J=s.TEXTURE_3D);let ee=Ke(I,A),Z=A.source;t.bindTexture(J,I.__webglTexture,s.TEXTURE0+k);let Te=n.get(Z);if(Z.version!==Te.__version||ee===!0){t.activeTexture(s.TEXTURE0+k);let he=je.getPrimaries(je.workingColorSpace),me=A.colorSpace===ki?null:je.getPrimaries(A.colorSpace),ot=A.colorSpace===ki||he===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ne=y(A.image,!1,i.maxTextureSize);ne=Tt(A,ne);let ye=r.convert(A.format,A.colorSpace),Pe=r.convert(A.type),Ue=x(A.internalFormat,ye,Pe,A.colorSpace,A.isVideoTexture);ke(J,A);let xe,nt=A.mipmaps,Xe=A.isVideoTexture!==!0,_t=Te.__version===void 0||ee===!0,U=Z.dataReady,le=S(A,ne);if(A.isDepthTexture)Ue=v(A.format===Zs,A.type),_t&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,Ue,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Ue,ne.width,ne.height,0,ye,Pe,null));else if(A.isDataTexture)if(nt.length>0){Xe&&_t&&t.texStorage2D(s.TEXTURE_2D,le,Ue,nt[0].width,nt[0].height);for(let Y=0,j=nt.length;Y<j;Y++)xe=nt[Y],Xe?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,ye,Pe,xe.data):t.texImage2D(s.TEXTURE_2D,Y,Ue,xe.width,xe.height,0,ye,Pe,xe.data);A.generateMipmaps=!1}else Xe?(_t&&t.texStorage2D(s.TEXTURE_2D,le,Ue,ne.width,ne.height),U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,ye,Pe,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Ue,ne.width,ne.height,0,ye,Pe,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Xe&&_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,le,Ue,nt[0].width,nt[0].height,ne.depth);for(let Y=0,j=nt.length;Y<j;Y++)if(xe=nt[Y],A.format!==Ln)if(ye!==null)if(Xe){if(U)if(A.layerUpdates.size>0){let pe=Gf(xe.width,xe.height,A.format,A.type);for(let ue of A.layerUpdates){let Ge=xe.data.subarray(ue*pe/xe.data.BYTES_PER_ELEMENT,(ue+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,ue,xe.width,xe.height,1,ye,Ge)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,ne.depth,ye,xe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,Ue,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,xe.width,xe.height,ne.depth,ye,Pe,xe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Y,Ue,xe.width,xe.height,ne.depth,0,ye,Pe,xe.data)}else{Xe&&_t&&t.texStorage2D(s.TEXTURE_2D,le,Ue,nt[0].width,nt[0].height);for(let Y=0,j=nt.length;Y<j;Y++)xe=nt[Y],A.format!==Ln?ye!==null?Xe?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,ye,xe.data):t.compressedTexImage2D(s.TEXTURE_2D,Y,Ue,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,xe.width,xe.height,ye,Pe,xe.data):t.texImage2D(s.TEXTURE_2D,Y,Ue,xe.width,xe.height,0,ye,Pe,xe.data)}else if(A.isDataArrayTexture)if(Xe){if(_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,le,Ue,ne.width,ne.height,ne.depth),U)if(A.layerUpdates.size>0){let Y=Gf(ne.width,ne.height,A.format,A.type);for(let j of A.layerUpdates){let pe=ne.data.subarray(j*Y/ne.data.BYTES_PER_ELEMENT,(j+1)*Y/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ne.width,ne.height,1,ye,Pe,pe)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,Pe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ue,ne.width,ne.height,ne.depth,0,ye,Pe,ne.data);else if(A.isData3DTexture)Xe?(_t&&t.texStorage3D(s.TEXTURE_3D,le,Ue,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,Pe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Ue,ne.width,ne.height,ne.depth,0,ye,Pe,ne.data);else if(A.isFramebufferTexture){if(_t)if(Xe)t.texStorage2D(s.TEXTURE_2D,le,Ue,ne.width,ne.height);else{let Y=ne.width,j=ne.height;for(let pe=0;pe<le;pe++)t.texImage2D(s.TEXTURE_2D,pe,Ue,Y,j,0,ye,Pe,null),Y>>=1,j>>=1}}else if(nt.length>0){if(Xe&&_t){let Y=Ce(nt[0]);t.texStorage2D(s.TEXTURE_2D,le,Ue,Y.width,Y.height)}for(let Y=0,j=nt.length;Y<j;Y++)xe=nt[Y],Xe?U&&t.texSubImage2D(s.TEXTURE_2D,Y,0,0,ye,Pe,xe):t.texImage2D(s.TEXTURE_2D,Y,Ue,ye,Pe,xe);A.generateMipmaps=!1}else if(Xe){if(_t){let Y=Ce(ne);t.texStorage2D(s.TEXTURE_2D,le,Ue,Y.width,Y.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Pe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Ue,ye,Pe,ne);m(A)&&p(J),Te.__version=Z.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function te(I,A,k){if(A.image.length!==6)return;let J=Ke(I,A),ee=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+k);let Z=n.get(ee);if(ee.version!==Z.__version||J===!0){t.activeTexture(s.TEXTURE0+k);let Te=je.getPrimaries(je.workingColorSpace),he=A.colorSpace===ki?null:je.getPrimaries(A.colorSpace),me=A.colorSpace===ki||Te===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ot=A.isCompressedTexture||A.image[0].isCompressedTexture,ne=A.image[0]&&A.image[0].isDataTexture,ye=[];for(let j=0;j<6;j++)!ot&&!ne?ye[j]=y(A.image[j],!0,i.maxCubemapSize):ye[j]=ne?A.image[j].image:A.image[j],ye[j]=Tt(A,ye[j]);let Pe=ye[0],Ue=r.convert(A.format,A.colorSpace),xe=r.convert(A.type),nt=x(A.internalFormat,Ue,xe,A.colorSpace),Xe=A.isVideoTexture!==!0,_t=Z.__version===void 0||J===!0,U=ee.dataReady,le=S(A,Pe);ke(s.TEXTURE_CUBE_MAP,A);let Y;if(ot){Xe&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,le,nt,Pe.width,Pe.height);for(let j=0;j<6;j++){Y=ye[j].mipmaps;for(let pe=0;pe<Y.length;pe++){let ue=Y[pe];A.format!==Ln?Ue!==null?Xe?U&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,0,0,ue.width,ue.height,Ue,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,nt,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,0,0,ue.width,ue.height,Ue,xe,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe,nt,ue.width,ue.height,0,Ue,xe,ue.data)}}}else{if(Y=A.mipmaps,Xe&&_t){Y.length>0&&le++;let j=Ce(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,le,nt,j.width,j.height)}for(let j=0;j<6;j++)if(ne){Xe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ye[j].width,ye[j].height,Ue,xe,ye[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,nt,ye[j].width,ye[j].height,0,Ue,xe,ye[j].data);for(let pe=0;pe<Y.length;pe++){let Ge=Y[pe].image[j].image;Xe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,0,0,Ge.width,Ge.height,Ue,xe,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,nt,Ge.width,Ge.height,0,Ue,xe,Ge.data)}}else{Xe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ue,xe,ye[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,nt,Ue,xe,ye[j]);for(let pe=0;pe<Y.length;pe++){let ue=Y[pe];Xe?U&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,0,0,Ue,xe,ue.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,pe+1,nt,Ue,xe,ue.image[j])}}}m(A)&&p(s.TEXTURE_CUBE_MAP),Z.__version=ee.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ve(I,A,k,J,ee,Z){let Te=r.convert(k.format,k.colorSpace),he=r.convert(k.type),me=x(k.internalFormat,Te,he,k.colorSpace),ot=n.get(A),ne=n.get(k);if(ne.__renderTarget=A,!ot.__hasExternalTextures){let ye=Math.max(1,A.width>>Z),Pe=Math.max(1,A.height>>Z);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,me,ye,Pe,A.depth,0,Te,he,null):t.texImage2D(ee,Z,me,ye,Pe,0,Te,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),tt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ee,ne.__webglTexture,0,et(A)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ee,ne.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(I,A,k){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let J=A.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Z=v(A.stencilBuffer,ee),Te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=et(A);tt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,Z,A.width,A.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,Z,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Z,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,I)}else{let J=A.textures;for(let ee=0;ee<J.length;ee++){let Z=J[ee],Te=r.convert(Z.format,Z.colorSpace),he=r.convert(Z.type),me=x(Z.internalFormat,Te,he,Z.colorSpace),ot=et(A);k&&tt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,me,A.width,A.height):tt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(A.depthTexture);J.__renderTarget=A,(!J.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let ee=J.__webglTexture,Z=et(A);if(A.depthTexture.format===Gs)tt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(A.depthTexture.format===Zs)tt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ve(I){let A=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),J){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=J}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Oe(A.__webglFramebuffer,I)}else if(k){A.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[J]),A.__webglDepthbuffer[J]===void 0)A.__webglDepthbuffer[J]=s.createRenderbuffer(),ce(A.__webglDepthbuffer[J],I,!1);else{let ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ce(A.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ee)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ze(I,A,k){let J=n.get(I);A!==void 0&&ve(J.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Ve(I)}function It(I){let A=I.texture,k=n.get(I),J=n.get(A);I.addEventListener("dispose",T);let ee=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Te=ee.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=A.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let me=0;me<A.mipmaps.length;me++)k.__webglFramebuffer[he][me]=s.createFramebuffer()}else k.__webglFramebuffer[he]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<A.mipmaps.length;he++)k.__webglFramebuffer[he]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(Te)for(let he=0,me=ee.length;he<me;he++){let ot=n.get(ee[he]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&tt(I)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let he=0;he<ee.length;he++){let me=ee[he];k.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[he]);let ot=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ye=x(me.internalFormat,ot,ne,me.colorSpace,I.isXRRenderTarget===!0),Pe=et(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ye,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,k.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),ke(s.TEXTURE_CUBE_MAP,A);for(let he=0;he<6;he++)if(A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)ve(k.__webglFramebuffer[he][me],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else ve(k.__webglFramebuffer[he],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let he=0,me=ee.length;he<me;he++){let ot=ee[he],ne=n.get(ot);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),ke(s.TEXTURE_2D,ot),ve(k.__webglFramebuffer,I,ot,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,0),m(ot)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(he=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),ke(he,A),A.mipmaps&&A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)ve(k.__webglFramebuffer[me],I,A,s.COLOR_ATTACHMENT0,he,me);else ve(k.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,he,0);m(A)&&p(he),t.unbindTexture()}I.depthBuffer&&Ve(I)}function rt(I){let A=I.textures;for(let k=0,J=A.length;k<J;k++){let ee=A[k];if(m(ee)){let Z=b(I),Te=n.get(ee).__webglTexture;t.bindTexture(Z,Te),p(Z),t.unbindTexture()}}}let Nt=[],B=[];function An(I){if(I.samples>0){if(tt(I)===!1){let A=I.textures,k=I.width,J=I.height,ee=s.COLOR_BUFFER_BIT,Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(I),he=A.length>1;if(he)for(let me=0;me<A.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let me=0;me<A.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[me]);let ot=n.get(A[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,k,J,0,0,k,J,ee,s.NEAREST),l===!0&&(Nt.length=0,B.length=0,Nt.push(s.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Nt.push(Z),B.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let me=0;me<A.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,Te.__webglColorRenderbuffer[me]);let ot=n.get(A[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,ot,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function et(I){return Math.min(i.maxSamples,I.samples)}function tt(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Tt(I,A){let k=I.colorSpace,J=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==sn&&k!==ki&&(je.getTransfer(k)===xt?(J!==Ln||ee!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Ze,this.setupRenderTarget=It,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=tt}function Ux(s,e){function t(n,i=ki){let r,o=je.getTransfer(i);if(n===bi)return s.UNSIGNED_BYTE;if(n===gh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===yh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return s.BYTE;if(n===dd)return s.SHORT;if(n===Fr)return s.UNSIGNED_SHORT;if(n===mh)return s.INT;if(n===fs)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===Yr)return s.HALF_FLOAT;if(n===md)return s.ALPHA;if(n===gd)return s.RGB;if(n===Ln)return s.RGBA;if(n===yd)return s.LUMINANCE;if(n===xd)return s.LUMINANCE_ALPHA;if(n===Gs)return s.DEPTH_COMPONENT;if(n===Zs)return s.DEPTH_STENCIL;if(n===xh)return s.RED;if(n===vh)return s.RED_INTEGER;if(n===vd)return s.RG;if(n===bh)return s.RG_INTEGER;if(n===_h)return s.RGBA_INTEGER;if(n===qo||n===Xo||n===$o||n===Yo)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===yc||n===xc||n===vc||n===bc||n===_c||n===Mc||n===wc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===Tc||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bd||n===Ac||n===Rc||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Wc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new $t,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:Fx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Gi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=new qc,m=t.getContextAttributes(),p=null,b=null,x=[],v=[],S=new Se,_=null,T=new kt;T.viewport=new ft;let E=new kt;E.viewport=new ft;let M=[T,E],w=new Wc,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=x[Q];return te===void 0&&(te=new Or,x[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=x[Q];return te===void 0&&(te=new Or,x[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=x[Q];return te===void 0&&(te=new Or,x[Q]=te),te.getHandSpace()};function O(Q){let te=v.indexOf(Q.inputSource);if(te===-1)return;let ve=x[te];ve!==void 0&&(ve.update(Q.inputSource,Q.frame,c||o),ve.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let Q=0;Q<x.length;Q++){let te=v[Q];te!==null&&(v[Q]=null,x[Q].disconnect(te))}L=null,D=null,y.reset(),e.setRenderTarget(p),d=null,f=null,u=null,i=null,b=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(S),i.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new _i(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ve=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Zs:Gs,ve=m.stencil?Qs:fs);let Oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Oe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new _i(f.textureWidth,f.textureHeight,{format:Ln,type:bi,depthTexture:new sa(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ke.setContext(i),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function X(Q){for(let te=0;te<Q.removed.length;te++){let ve=Q.removed[te],ce=v.indexOf(ve);ce>=0&&(v[ce]=null,x[ce].disconnect(ve))}for(let te=0;te<Q.added.length;te++){let ve=Q.added[te],ce=v.indexOf(ve);if(ce===-1){for(let Ve=0;Ve<x.length;Ve++)if(Ve>=v.length){v.push(ve),ce=Ve;break}else if(v[Ve]===null){v[Ve]=ve,ce=Ve;break}if(ce===-1)break}let Oe=x[ce];Oe&&Oe.connect(ve)}}let q=new P,K=new P;function V(Q,te,ve){q.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(ve.matrixWorld);let ce=q.distanceTo(K),Oe=te.projectionMatrix.elements,Ve=ve.projectionMatrix.elements,Ze=Oe[14]/(Oe[10]-1),It=Oe[14]/(Oe[10]+1),rt=(Oe[9]+1)/Oe[5],Nt=(Oe[9]-1)/Oe[5],B=(Oe[8]-1)/Oe[0],An=(Ve[8]+1)/Ve[0],et=Ze*B,tt=Ze*An,Le=ce/(-B+An),Tt=Le*-B;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Tt),Q.translateZ(Le),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Oe[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ce=Ze+Le,I=It+Le,A=et-Tt,k=tt+(ce-Tt),J=rt*It/I*Ce,ee=Nt*It/I*Ce;Q.projectionMatrix.makePerspective(A,k,J,ee,Ce,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ie(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let te=Q.near,ve=Q.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(ve=y.depthFar)),w.near=E.near=T.near=te,w.far=E.far=T.far=ve,(L!==w.near||D!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,D=w.far),T.layers.mask=Q.layers.mask|2,E.layers.mask=Q.layers.mask|4,w.layers.mask=T.layers.mask|E.layers.mask;let ce=Q.parent,Oe=w.cameras;ie(w,ce);for(let Ve=0;Ve<Oe.length;Ve++)ie(Oe[Ve],ce);Oe.length===2?V(w,T,E):w.projectionMatrix.copy(T.projectionMatrix),oe(Q,w,ce)};function oe(Q,te,ve){ve===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(ve.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ks*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let we=null;function ke(Q,te){if(h=te.getViewerPose(c||o),g=te,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ce=!1;ve.length!==w.cameras.length&&(w.cameras.length=0,ce=!0);for(let Ve=0;Ve<ve.length;Ve++){let Ze=ve[Ve],It=null;if(d!==null)It=d.getViewport(Ze);else{let Nt=u.getViewSubImage(f,Ze);It=Nt.viewport,Ve===0&&(e.setRenderTargetTextures(b,Nt.colorTexture,f.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(b))}let rt=M[Ve];rt===void 0&&(rt=new kt,rt.layers.enable(Ve),rt.viewport=new ft,M[Ve]=rt),rt.matrix.fromArray(Ze.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ze.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(It.x,It.y,It.width,It.height),Ve===0&&(w.matrix.copy(rt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ce===!0&&w.cameras.push(rt)}let Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){let Ve=u.getDepthInformation(ve[0]);Ve&&Ve.isValid&&Ve.texture&&y.init(e,Ve,i.renderState)}}for(let ve=0;ve<x.length;ve++){let ce=v[ve],Oe=x[ve];ce!==null&&Oe!==void 0&&Oe.update(ce,te,c||o)}we&&we(Q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ke=new Rd;Ke.setAnimationLoop(ke),this.setAnimationLoop=function(Q){we=Q},this.dispose=function(){}}},os=new jn,Hx=new ge;function kx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ad(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,v=b.envMapRotation;x&&(m.envMap.value=x,os.copy(v),os.x*=-1,os.y*=-1,os.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(os)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Vx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let v=x.program;n.uniformBlockBinding(b,v)}function c(b,x){let v=i[b.id];v===void 0&&(g(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));let S=x.program;n.updateUBOMapping(b,S);let _=e.render.frame;r[b.id]!==_&&(f(b),r[b.id]=_)}function h(b){let x=u();b.__bindingPointIndex=x;let v=s.createBuffer(),S=b.__size,_=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,S,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=i[b.id],v=b.uniforms,S=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let _=0,T=v.length;_<T;_++){let E=Array.isArray(v[_])?v[_]:[v[_]];for(let M=0,w=E.length;M<w;M++){let L=E[M];if(d(L,_,M,S)===!0){let D=L.__offset,O=Array.isArray(L.value)?L.value:[L.value],H=0;for(let X=0;X<O.length;X++){let q=O[X],K=y(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,s.bufferSubData(s.UNIFORM_BUFFER,D+H,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,H),H+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,x,v,S){let _=b.value,T=x+"_"+v;if(S[T]===void 0)return typeof _=="number"||typeof _=="boolean"?S[T]=_:S[T]=_.clone(),!0;{let E=S[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[T]=_,!0}else if(E.equals(_)===!1)return E.copy(_),!0}return!1}function g(b){let x=b.uniforms,v=0,S=16;for(let T=0,E=x.length;T<E;T++){let M=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,L=M.length;w<L;w++){let D=M[w],O=Array.isArray(D.value)?D.value:[D.value];for(let H=0,X=O.length;H<X;H++){let q=O[H],K=y(q),V=v%S,ie=V%K.boundary,oe=V+ie;v+=ie,oe!==0&&S-oe<K.storage&&(v+=S-oe),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=K.storage}}}let _=v%S;return _>0&&(v+=S-_),b.__size=v,b.__cache={},this}function y(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var ra=class{constructor(e={}){let{canvas:t=q0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Jn,this.toneMappingExposure=1;let v=this,S=!1,_=0,T=0,E=null,M=-1,w=null,L=new ft,D=new ft,O=null,H=new ae(0),X=0,q=t.width,K=t.height,V=1,ie=null,oe=null,we=new ft(0,0,q,K),ke=new ft(0,0,q,K),Ke=!1,Q=new Hr,te=!1,ve=!1,ce=new ge,Oe=new ge,Ve=new P,Ze=new ft,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function Nt(){return E===null?V:1}let B=n;function An(R,N){return t.getContext(R,N)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),B===null){let N="webgl2";if(B=An(N,R),B===null)throw An(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,tt,Le,Tt,Ce,I,A,k,J,ee,Z,Te,he,me,ot,ne,ye,Pe,Ue,xe,nt,Xe,_t,U;function le(){et=new i1(B),et.init(),Xe=new Ux(B,et),tt=new Jy(B,et,e,Xe),Le=new Px(B,et),tt.reverseDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),Tt=new o1(B),Ce=new vx,I=new Dx(B,et,Le,Ce,tt,Xe,Tt),A=new Ky(v),k=new n1(v),J=new dm(B),_t=new Qy(B,J),ee=new s1(B,J,Tt,_t),Z=new l1(B,ee,J,Tt),Ue=new a1(B,tt,I),ne=new jy(Ce),Te=new xx(v,A,k,et,tt,_t,ne),he=new kx(v,Ce),me=new _x,ot=new Ax(et),Pe=new Yy(v,A,k,Le,Z,d,l),ye=new Lx(v,Z,tt),U=new Vx(B,Tt,tt,Le),xe=new Zy(B,et,Tt),nt=new r1(B,et,Tt),Tt.programs=Te.programs,v.capabilities=tt,v.extensions=et,v.properties=Ce,v.renderLists=me,v.shadowMap=ye,v.state=Le,v.info=Tt}le();let Y=new Xc(v,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(q,K,!1))},this.getSize=function(R){return R.set(q,K)},this.setSize=function(R,N,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,K=N,t.width=Math.floor(R*V),t.height=Math.floor(N*V),G===!0&&(t.style.width=R+"px",t.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(q*V,K*V).floor()},this.setDrawingBufferSize=function(R,N,G){q=R,K=N,V=G,t.width=Math.floor(R*G),t.height=Math.floor(N*G),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(L)},this.getViewport=function(R){return R.copy(we)},this.setViewport=function(R,N,G,W){R.isVector4?we.set(R.x,R.y,R.z,R.w):we.set(R,N,G,W),Le.viewport(L.copy(we).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(ke)},this.setScissor=function(R,N,G,W){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,N,G,W),Le.scissor(D.copy(ke).multiplyScalar(V).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(R){Le.setScissorTest(Ke=R)},this.setOpaqueSort=function(R){ie=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(R=!0,N=!0,G=!0){let W=0;if(R){let F=!1;if(E!==null){let se=E.texture.format;F=se===_h||se===bh||se===vh}if(F){let se=E.texture.type,fe=se===bi||se===fs||se===Fr||se===Qs||se===gh||se===yh,be=Pe.getClearColor(),_e=Pe.getClearAlpha(),Fe=be.r,We=be.g,Me=be.b;fe?(g[0]=Fe,g[1]=We,g[2]=Me,g[3]=_e,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=Fe,y[1]=We,y[2]=Me,y[3]=_e,B.clearBufferiv(B.COLOR,0,y))}else W|=B.COLOR_BUFFER_BIT}N&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),me.dispose(),ot.dispose(),Ce.dispose(),A.dispose(),k.dispose(),Z.dispose(),_t.dispose(),U.dispose(),Te.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Iu),Y.removeEventListener("sessionend",Pu),es.stop()};function j(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=Tt.autoReset,N=ye.enabled,G=ye.autoUpdate,W=ye.needsUpdate,F=ye.type;le(),Tt.autoReset=R,ye.enabled=N,ye.autoUpdate=G,ye.needsUpdate=W,ye.type=F}function ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ge(R){let N=R.target;N.removeEventListener("dispose",Ge),Ot(N)}function Ot(R){Jt(R),Ce.remove(R)}function Jt(R){let N=Ce.get(R).programs;N!==void 0&&(N.forEach(function(G){Te.releaseProgram(G)}),R.isShaderMaterial&&Te.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,G,W,F,se){N===null&&(N=It);let fe=F.isMesh&&F.matrixWorld.determinant()<0,be=Up(R,N,G,W,F);Le.setMaterial(W,fe);let _e=G.index,Fe=1;if(W.wireframe===!0){if(_e=ee.getWireframeAttribute(G),_e===void 0)return;Fe=2}let We=G.drawRange,Me=G.attributes.position,ct=We.start*Fe,Mt=(We.start+We.count)*Fe;se!==null&&(ct=Math.max(ct,se.start*Fe),Mt=Math.min(Mt,(se.start+se.count)*Fe)),_e!==null?(ct=Math.max(ct,0),Mt=Math.min(Mt,_e.count)):Me!=null&&(ct=Math.max(ct,0),Mt=Math.min(Mt,Me.count));let Et=Mt-ct;if(Et<0||Et===1/0)return;_t.setup(F,W,be,G,_e);let un,dt=xe;if(_e!==null&&(un=J.get(_e),dt=nt,dt.setIndex(un)),F.isMesh)W.wireframe===!0?(Le.setLineWidth(W.wireframeLinewidth*Nt()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(F.isLine){let Ee=W.linewidth;Ee===void 0&&(Ee=1),Le.setLineWidth(Ee*Nt()),F.isLineSegments?dt.setMode(B.LINES):F.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else F.isPoints?dt.setMode(B.POINTS):F.isSprite&&dt.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)dt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))dt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ee=F._multiDrawStarts,li=F._multiDrawCounts,pt=F._multiDrawCount,kn=_e?J.get(_e).bytesPerElement:1,ws=Ce.get(W).currentProgram.getUniforms();for(let vn=0;vn<pt;vn++)ws.setValue(B,"_gl_DrawID",vn),dt.render(Ee[vn]/kn,li[vn])}else if(F.isInstancedMesh)dt.renderInstances(ct,Et,F.count);else if(G.isInstancedBufferGeometry){let Ee=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,li=Math.min(G.instanceCount,Ee);dt.renderInstances(ct,Et,li)}else dt.render(ct,Et)};function mt(R,N,G){R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,po(R,N,G),R.side=In,R.needsUpdate=!0,po(R,N,G),R.side=Ut):po(R,N,G)}this.compile=function(R,N,G=null){G===null&&(G=R),p=ot.get(G),p.init(N),x.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),R!==G&&R.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return R.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let se=F.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let be=se[fe];mt(be,G,F),W.add(be)}else mt(se,G,F),W.add(se)}),x.pop(),p=null,W},this.compileAsync=function(R,N,G=null){let W=this.compile(R,N,G);return new Promise(F=>{function se(){if(W.forEach(function(fe){Ce.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){F(R);return}setTimeout(se,10)}et.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Hn=null;function ai(R){Hn&&Hn(R)}function Iu(){es.stop()}function Pu(){es.start()}let es=new Rd;es.setAnimationLoop(ai),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(R){Hn=R,Y.setAnimationLoop(R),R===null?es.stop():es.start()},Y.addEventListener("sessionstart",Iu),Y.addEventListener("sessionend",Pu),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,N,E),p=ot.get(R,x.length),p.init(N),x.push(p),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Q.setFromProjectionMatrix(Oe),ve=this.localClippingEnabled,te=ne.init(this.clippingPlanes,ve),m=me.get(R,b.length),m.init(),b.push(m),Y.enabled===!0&&Y.isPresenting===!0){let se=v.xr.getDepthSensingMesh();se!==null&&cl(se,N,-1/0,v.sortObjects)}cl(R,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,oe),rt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,rt&&Pe.addToRenderList(m,R),this.info.render.frame++,te===!0&&ne.beginShadows();let G=p.state.shadowsArray;ye.render(G,R,N),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let se=N.cameras;if(F.length>0)for(let fe=0,be=se.length;fe<be;fe++){let _e=se[fe];Du(W,F,R,_e)}rt&&Pe.render(R);for(let fe=0,be=se.length;fe<be;fe++){let _e=se[fe];Ou(m,R,_e,_e.viewport)}}else F.length>0&&Du(W,F,R,N),rt&&Pe.render(R),Ou(m,R,N);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(v,R,N),_t.resetDefaultState(),M=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],te===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function cl(R,N,G,W){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)G=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){W&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Oe);let fe=Z.update(R),be=R.material;be.visible&&m.push(R,fe,be,G,Ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){let fe=Z.update(R),be=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ze.copy(fe.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(Oe)),Array.isArray(be)){let _e=fe.groups;for(let Fe=0,We=_e.length;Fe<We;Fe++){let Me=_e[Fe],ct=be[Me.materialIndex];ct&&ct.visible&&m.push(R,fe,ct,G,Ze.z,Me)}}else be.visible&&m.push(R,fe,be,G,Ze.z,null)}}let se=R.children;for(let fe=0,be=se.length;fe<be;fe++)cl(se[fe],N,G,W)}function Ou(R,N,G,W){let F=R.opaque,se=R.transmissive,fe=R.transparent;p.setupLightsView(G),te===!0&&ne.setGlobalState(v.clippingPlanes,G),W&&Le.viewport(L.copy(W)),F.length>0&&fo(F,N,G),se.length>0&&fo(se,N,G),fe.length>0&&fo(fe,N,G),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Du(R,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new _i(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Yr:bi,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let se=p.state.transmissionRenderTarget[W.id],fe=W.viewport||L;se.setSize(fe.z,fe.w);let be=v.getRenderTarget();v.setRenderTarget(se),v.getClearColor(H),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Pe.render(G);let _e=v.toneMapping;v.toneMapping=Jn;let Fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),te===!0&&ne.setGlobalState(v.clippingPlanes,W),fo(R,G,W),I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se),et.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Me=0,ct=N.length;Me<ct;Me++){let Mt=N[Me],Et=Mt.object,un=Mt.geometry,dt=Mt.material,Ee=Mt.group;if(dt.side===Ut&&Et.layers.test(W.layers)){let li=dt.side;dt.side=en,dt.needsUpdate=!0,Uu(Et,G,W,un,dt,Ee),dt.side=li,dt.needsUpdate=!0,We=!0}}We===!0&&(I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se))}v.setRenderTarget(be),v.setClearColor(H,X),Fe!==void 0&&(W.viewport=Fe),v.toneMapping=_e}function fo(R,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,se=R.length;F<se;F++){let fe=R[F],be=fe.object,_e=fe.geometry,Fe=W===null?fe.material:W,We=fe.group;be.layers.test(G.layers)&&Uu(be,N,G,_e,Fe,We)}}function Uu(R,N,G,W,F,se){R.onBeforeRender(v,N,G,W,F,se),R.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),F.onBeforeRender(v,N,G,W,R,se),F.transparent===!0&&F.side===Ut&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,v.renderBufferDirect(G,N,W,F,R,se),F.side=In,F.needsUpdate=!0,v.renderBufferDirect(G,N,W,F,R,se),F.side=Ut):v.renderBufferDirect(G,N,W,F,R,se),R.onAfterRender(v,N,G,W,F,se)}function po(R,N,G){N.isScene!==!0&&(N=It);let W=Ce.get(R),F=p.state.lights,se=p.state.shadowsArray,fe=F.state.version,be=Te.getParameters(R,F.state,se,N,G),_e=Te.getProgramCacheKey(be),Fe=W.programs;W.environment=R.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(R.isMeshStandardMaterial?k:A).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",Ge),Fe=new Map,W.programs=Fe);let We=Fe.get(_e);if(We!==void 0){if(W.currentProgram===We&&W.lightsStateVersion===fe)return Fu(R,be),We}else be.uniforms=Te.getUniforms(R),R.onBeforeCompile(be,v),We=Te.acquireProgram(be,_e),Fe.set(_e,We),W.uniforms=be.uniforms;let Me=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Me.clippingPlanes=ne.uniform),Fu(R,be),W.needsLights=Fp(R),W.lightsStateVersion=fe,W.needsLights&&(Me.ambientLightColor.value=F.state.ambient,Me.lightProbe.value=F.state.probe,Me.directionalLights.value=F.state.directional,Me.directionalLightShadows.value=F.state.directionalShadow,Me.spotLights.value=F.state.spot,Me.spotLightShadows.value=F.state.spotShadow,Me.rectAreaLights.value=F.state.rectArea,Me.ltc_1.value=F.state.rectAreaLTC1,Me.ltc_2.value=F.state.rectAreaLTC2,Me.pointLights.value=F.state.point,Me.pointLightShadows.value=F.state.pointShadow,Me.hemisphereLights.value=F.state.hemi,Me.directionalShadowMap.value=F.state.directionalShadowMap,Me.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Me.spotShadowMap.value=F.state.spotShadowMap,Me.spotLightMatrix.value=F.state.spotLightMatrix,Me.spotLightMap.value=F.state.spotLightMap,Me.pointShadowMap.value=F.state.pointShadowMap,Me.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=We,W.uniformsList=null,We}function Nu(R){if(R.uniformsList===null){let N=R.currentProgram.getUniforms();R.uniformsList=qs.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function Fu(R,N){let G=Ce.get(R);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Up(R,N,G,W,F){N.isScene!==!0&&(N=It),I.resetTextureUnits();let se=N.fog,fe=W.isMeshStandardMaterial?N.environment:null,be=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:sn,_e=(W.isMeshStandardMaterial?k:A).get(W.envMap||fe),Fe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,We=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Me=!!G.morphAttributes.position,ct=!!G.morphAttributes.normal,Mt=!!G.morphAttributes.color,Et=Jn;W.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Et=v.toneMapping);let un=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=un!==void 0?un.length:0,Ee=Ce.get(W),li=p.state.lights;if(te===!0&&(ve===!0||R!==w)){let Rn=R===w&&W.id===M;ne.setState(W,R,Rn)}let pt=!1;W.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==li.state.version||Ee.outputColorSpace!==be||F.isBatchedMesh&&Ee.batching===!1||!F.isBatchedMesh&&Ee.batching===!0||F.isBatchedMesh&&Ee.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ee.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ee.instancing===!1||!F.isInstancedMesh&&Ee.instancing===!0||F.isSkinnedMesh&&Ee.skinning===!1||!F.isSkinnedMesh&&Ee.skinning===!0||F.isInstancedMesh&&Ee.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ee.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ee.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ee.instancingMorph===!1&&F.morphTexture!==null||Ee.envMap!==_e||W.fog===!0&&Ee.fog!==se||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ne.numPlanes||Ee.numIntersection!==ne.numIntersection)||Ee.vertexAlphas!==Fe||Ee.vertexTangents!==We||Ee.morphTargets!==Me||Ee.morphNormals!==ct||Ee.morphColors!==Mt||Ee.toneMapping!==Et||Ee.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,Ee.__version=W.version);let kn=Ee.currentProgram;pt===!0&&(kn=po(W,N,F));let ws=!1,vn=!1,xr=!1,At=kn.getUniforms(),Yn=Ee.uniforms;if(Le.useProgram(kn.program)&&(ws=!0,vn=!0,xr=!0),W.id!==M&&(M=W.id,vn=!0),ws||w!==R){Le.buffers.depth.getReversed()?(ce.copy(R.projectionMatrix),$0(ce),Y0(ce),At.setValue(B,"projectionMatrix",ce)):At.setValue(B,"projectionMatrix",R.projectionMatrix),At.setValue(B,"viewMatrix",R.matrixWorldInverse);let Ii=At.map.cameraPosition;Ii!==void 0&&Ii.setValue(B,Ve.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&At.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&At.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,vn=!0,xr=!0)}if(F.isSkinnedMesh){At.setOptional(B,F,"bindMatrix"),At.setOptional(B,F,"bindMatrixInverse");let Rn=F.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),At.setValue(B,"boneTexture",Rn.boneTexture,I))}F.isBatchedMesh&&(At.setOptional(B,F,"batchingTexture"),At.setValue(B,"batchingTexture",F._matricesTexture,I),At.setOptional(B,F,"batchingIdTexture"),At.setValue(B,"batchingIdTexture",F._indirectTexture,I),At.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&At.setValue(B,"batchingColorTexture",F._colorsTexture,I));let vr=G.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&Ue.update(F,G,kn),(vn||Ee.receiveShadow!==F.receiveShadow)&&(Ee.receiveShadow=F.receiveShadow,At.setValue(B,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Yn.envMap.value=_e,Yn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Yn.envMapIntensity.value=N.environmentIntensity),vn&&(At.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ee.needsLights&&Np(Yn,xr),se&&W.fog===!0&&he.refreshFogUniforms(Yn,se),he.refreshMaterialUniforms(Yn,W,V,K,p.state.transmissionRenderTarget[R.id]),qs.upload(B,Nu(Ee),Yn,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qs.upload(B,Nu(Ee),Yn,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&At.setValue(B,"center",F.center),At.setValue(B,"modelViewMatrix",F.modelViewMatrix),At.setValue(B,"normalMatrix",F.normalMatrix),At.setValue(B,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Rn=W.uniformsGroups;for(let Ii=0,Pi=Rn.length;Ii<Pi;Ii++){let Bu=Rn[Ii];U.update(Bu,kn),U.bind(Bu,kn)}}return kn}function Np(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function Fp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,N,G){Ce.get(R.texture).__webglTexture=N,Ce.get(R.depthTexture).__webglTexture=G;let W=Ce.get(R);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,N){let G=Ce.get(R);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,G=0){E=R,_=N,T=G;let W=!0,F=null,se=!1,fe=!1;if(R){let _e=Ce.get(R);if(_e.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(_e.__hasExternalTextures)I.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Me=R.depthTexture;if(_e.__boundDepthTexture!==Me){if(Me!==null&&Ce.has(Me)&&(R.width!==Me.image.width||R.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);let We=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[N])?F=We[N][G]:F=We[N],se=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?F=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?F=We[G]:F=We,L.copy(R.viewport),D.copy(R.scissor),O=R.scissorTest}else L.copy(we).multiplyScalar(V).floor(),D.copy(ke).multiplyScalar(V).floor(),O=Ke;if(Le.bindFramebuffer(B.FRAMEBUFFER,F)&&W&&Le.drawBuffers(R,F),Le.viewport(L),Le.scissor(D),Le.setScissorTest(O),se){let _e=Ce.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,G)}else if(fe){let _e=Ce.get(R.texture),Fe=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,G||0,Fe)}M=-1},this.readRenderTargetPixels=function(R,N,G,W,F,se,fe){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(be=be[fe]),be){Le.bindFramebuffer(B.FRAMEBUFFER,be);try{let _e=R.texture,Fe=_e.format,We=_e.type;if(!tt.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-W&&G>=0&&G<=R.height-F&&B.readPixels(N,G,W,F,Xe.convert(Fe),Xe.convert(We),se)}finally{let _e=E!==null?Ce.get(E).__webglFramebuffer:null;Le.bindFramebuffer(B.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(R,N,G,W,F,se,fe){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(be=be[fe]),be){let _e=R.texture,Fe=_e.format,We=_e.type;if(!tt.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=R.width-W&&G>=0&&G<=R.height-F){Le.bindFramebuffer(B.FRAMEBUFFER,be);let Me=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.bufferData(B.PIXEL_PACK_BUFFER,se.byteLength,B.STREAM_READ),B.readPixels(N,G,W,F,Xe.convert(Fe),Xe.convert(We),0);let ct=E!==null?Ce.get(E).__webglFramebuffer:null;Le.bindFramebuffer(B.FRAMEBUFFER,ct);let Mt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await X0(B,Mt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Me),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,se),B.deleteBuffer(Me),B.deleteSync(Mt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,N=null,G=0){R.isTexture!==!0&&(Rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,R=arguments[1]);let W=Math.pow(2,-G),F=Math.floor(R.image.width*W),se=Math.floor(R.image.height*W),fe=N!==null?N.x:0,be=N!==null?N.y:0;I.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,fe,be,F,se),Le.unbindTexture()},this.copyTextureToTexture=function(R,N,G=null,W=null,F=0){R.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let se,fe,be,_e,Fe,We,Me,ct,Mt,Et=R.isCompressedTexture?R.mipmaps[F]:R.image;G!==null?(se=G.max.x-G.min.x,fe=G.max.y-G.min.y,be=G.isBox3?G.max.z-G.min.z:1,_e=G.min.x,Fe=G.min.y,We=G.isBox3?G.min.z:0):(se=Et.width,fe=Et.height,be=Et.depth||1,_e=0,Fe=0,We=0),W!==null?(Me=W.x,ct=W.y,Mt=W.z):(Me=0,ct=0,Mt=0);let un=Xe.convert(N.format),dt=Xe.convert(N.type),Ee;N.isData3DTexture?(I.setTexture3D(N,0),Ee=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(I.setTexture2DArray(N,0),Ee=B.TEXTURE_2D_ARRAY):(I.setTexture2D(N,0),Ee=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let li=B.getParameter(B.UNPACK_ROW_LENGTH),pt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),kn=B.getParameter(B.UNPACK_SKIP_PIXELS),ws=B.getParameter(B.UNPACK_SKIP_ROWS),vn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,_e),B.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,We);let xr=R.isDataArrayTexture||R.isData3DTexture,At=N.isDataArrayTexture||N.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Yn=Ce.get(R),vr=Ce.get(N),Rn=Ce.get(Yn.__renderTarget),Ii=Ce.get(vr.__renderTarget);Le.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Pi=0;Pi<be;Pi++)xr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,F,We+Pi),R.isDepthTexture?(At&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,F,Mt+Pi),B.blitFramebuffer(_e,Fe,se,fe,Me,ct,se,fe,B.DEPTH_BUFFER_BIT,B.NEAREST)):At?B.copyTexSubImage3D(Ee,F,Me,ct,Mt+Pi,_e,Fe,se,fe):B.copyTexSubImage2D(Ee,F,Me,ct,Mt+Pi,_e,Fe,se,fe);Le.bindFramebuffer(B.READ_FRAMEBUFFER,null),Le.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else At?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Ee,F,Me,ct,Mt,se,fe,be,un,dt,Et.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Ee,F,Me,ct,Mt,se,fe,be,un,Et.data):B.texSubImage3D(Ee,F,Me,ct,Mt,se,fe,be,un,dt,Et):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Me,ct,se,fe,un,dt,Et.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Me,ct,Et.width,Et.height,un,Et.data):B.texSubImage2D(B.TEXTURE_2D,F,Me,ct,se,fe,un,dt,Et);B.pixelStorei(B.UNPACK_ROW_LENGTH,li),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,kn),B.pixelStorei(B.UNPACK_SKIP_ROWS,ws),B.pixelStorei(B.UNPACK_SKIP_IMAGES,vn),F===0&&N.generateMipmaps&&B.generateMipmap(Ee),Le.unbindTexture()},this.copyTextureToTexture3D=function(R,N,G=null,W=null,F=0){return R.isTexture!==!0&&(Rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,R=arguments[2],N=arguments[3],F=arguments[4]||0),Rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,N,G,W,F)},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Le.unbindTexture()},this.resetState=function(){_=0,T=0,E=null,Le.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var sr=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new P,Vr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ie(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Wf=new P,qf=new ft,Xf=new ft,zx=new P,$f=new ge,Fo=new P,Hl=new Mn,Yf=new ge,kl=new er,oa=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xu,this.bindMatrix=new ge,this.bindMatrixInverse=new ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingBox.expandByPoint(Fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fo),this.boundingSphere.expandByPoint(Fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hl.copy(this.boundingSphere),Hl.applyMatrix4(i),e.ray.intersectsSphere(Hl)!==!1&&(Yf.copy(i).invert(),kl.copy(e.ray).applyMatrix4(Yf),!(this.boundingBox!==null&&kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;qf.fromBufferAttribute(i.attributes.skinIndex,e),Xf.fromBufferAttribute(i.attributes.skinWeight,e),Wf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Xf.getComponent(r);if(o!==0){let a=qf.getComponent(r);$f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(zx.copy(Wf).applyMatrix4($f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},aa=class extends $t{constructor(e=null,t=1,n=1,i,r,o,a,l,c=tn,h=tn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qf=new ge,Gx=new ge,la=class s{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Gx;Qf.multiplyMatrices(a,t[r]),Qf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new aa(t,e,e,Ln,qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zr),this.bones.push(o),this.boneInverses.push(new ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ds=class extends Ie{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new ge,Zf=new ge,Bo=[],Jf=new cn,Wx=new ge,Sr=new Ne,Tr=new Mn,Gt=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Jf.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Jf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Tr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),Zf.multiplyMatrices(n,Hs),Sr.matrixWorld=Zf,Sr.raycast(e,Bo);for(let o=0,a=Bo.length;o<a;o++){let l=Bo[o];l.instanceId=r,l.object=this,t.push(l)}Bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(i*this.count),i,this.count,xh,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ps=class extends wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ca=new P,ha=new P,jf=new ge,Er=new er,Ho=new Mn,Vl=new P,Kf=new P,Wi=class extends Pt{constructor(e=new at,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ca.fromBufferAttribute(t,i-1),ha.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ca.distanceTo(ha);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,e.ray.intersectsSphere(Ho)===!1)return;jf.copy(i).invert(),Er.copy(e.ray).applyMatrix4(jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),b=h.getX(y+1),x=ko(this,e,Er,l,p,b);x&&t.push(x)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=ko(this,e,Er,l,y,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=ko(this,e,Er,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=ko(this,e,Er,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ko(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(ca.fromBufferAttribute(o,i),ha.fromBufferAttribute(o,r),t.distanceSqToSegment(ca,ha,Vl,Kf)>n)return;Vl.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Vl);if(!(l<e.near||l>e.far))return{distance:l,point:Kf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var ed=new P,td=new P,ua=class extends Wi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ed.fromBufferAttribute(t,i),td.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ed.distanceTo(td);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fa=class extends Wi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gr=class extends wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nd=new ge,$c=new er,Vo=new Mn,zo=new P,Kn=class extends Pt{constructor(e=new at,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(i),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;nd.copy(i).invert(),$c.copy(e.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);zo.fromBufferAttribute(u,m),id(zo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)zo.fromBufferAttribute(u,g),id(zo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function id(s,e,t,n,i,r,o){let a=$c.distanceSqToPoint(s);if(a<t){let l=new P;$c.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var da=class extends $t{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Se:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],o=[],a=new P,l=new ge;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Xt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pa=class extends Sn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends pa{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Go=new P,zl=new Sh,Gl=new Sh,Wl=new Sh,Qc=class extends Sn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Go.subVectors(i[0],i[1]).add(i[0]),c=Go);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Go.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),zl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),Gl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),Wl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(zl.calc(l),Gl.calc(l),Wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function qx(s,e){let t=1-s;return t*t*e}function Xx(s,e){return 2*(1-s)*s*e}function $x(s,e){return s*s*e}function Dr(s,e,t,n){return qx(s,e)+Xx(s,t)+$x(s,n)}function Yx(s,e){let t=1-s;return t*t*t*e}function Qx(s,e){let t=1-s;return 3*t*t*s*e}function Zx(s,e){return 3*(1-s)*s*s*e}function Jx(s,e){return s*s*s*e}function Ur(s,e,t,n,i){return Yx(s,e)+Qx(s,t)+Zx(s,n)+Jx(s,i)}var Zc=class extends Sn{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,i.x,r.x,o.x,a.x),Ur(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Sn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,i.x,r.x,o.x,a.x),Ur(e,i.y,r.y,o.y,a.y),Ur(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends Sn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Sn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends Sn{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,i.x,r.x,o.x),Dr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Sn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Dr(e,i.x,r.x,o.x),Dr(e,i.y,r.y,o.y),Dr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(sd(a,l.x,c.x,h.x,u.x),sd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}},jx=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:Qc,CubicBezierCurve:Zc,CubicBezierCurve3:Jc,EllipseCurve:pa,LineCurve:jc,LineCurve3:Kc,QuadraticBezierCurve:eh,QuadraticBezierCurve3:ma,SplineCurve:th});var ms=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2));function b(){let v=new P,S=new P,_=0,T=(t-e)/n;for(let E=0;E<=r;E++){let M=[],w=E/r,L=w*(t-e)+e;for(let D=0;D<=i;D++){let O=D/i,H=O*l+a,X=Math.sin(H),q=Math.cos(H);S.x=L*X,S.y=-w*n+m,S.z=L*q,u.push(S.x,S.y,S.z),v.set(X,T,q).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-w),M.push(g++)}y.push(M)}for(let E=0;E<i;E++)for(let M=0;M<r;M++){let w=y[M][E],L=y[M+1][E],D=y[M+1][E+1],O=y[M][E+1];(e>0||M!==0)&&(h.push(w,L,O),_+=3),(t>0||M!==r-1)&&(h.push(L,D,O),_+=3)}c.addGroup(p,_,0),p+=_}function x(v){let S=g,_=new Se,T=new P,E=0,M=v===!0?e:t,w=v===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),g++;let L=g;for(let D=0;D<=i;D++){let H=D/i*l+a,X=Math.cos(H),q=Math.sin(H);T.x=M*q,T.y=m*w,T.z=M*X,u.push(T.x,T.y,T.z),f.push(0,w,0),_.x=X*.5+.5,_.y=q*.5*w+.5,d.push(_.x,_.y),g++}for(let D=0;D<i;D++){let O=S+D,H=L+D;v===!0?h.push(H,H+1,O):h.push(H+1,H,O),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mi=class s extends ms{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nh=class s extends at{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new P,v=new P,S=new P;for(let _=0;_<t.length;_+=3)d(t[_+0],x),d(t[_+1],v),d(t[_+2],S),l(x,v,S,b)}function l(b,x,v,S){let _=S+1,T=[];for(let E=0;E<=_;E++){T[E]=[];let M=b.clone().lerp(v,E/_),w=x.clone().lerp(v,E/_),L=_-E;for(let D=0;D<=L;D++)D===0&&E===_?T[E][D]=M:T[E][D]=M.clone().lerp(w,D/L)}for(let E=0;E<_;E++)for(let M=0;M<2*(_-E)-1;M++){let w=Math.floor(M/2);M%2===0?(f(T[E][w+1]),f(T[E+1][w]),f(T[E][w])):(f(T[E][w+1]),f(T[E+1][w+1]),f(T[E+1][w]))}}function c(b){let x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(b),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let b=new P;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];let v=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;o.push(v,1-S)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let x=o[b+0],v=o[b+2],S=o[b+4],_=Math.max(x,v,S),T=Math.min(x,v,S);_>.9&&T<.1&&(x<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,x){let v=b*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){let b=new P,x=new P,v=new P,S=new P,_=new Se,T=new Se,E=new Se;for(let M=0,w=0;M<r.length;M+=9,w+=6){b.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),_.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(b).add(x).add(v).divideScalar(3);let L=m(S);y(_,w+0,b,L),y(T,w+2,x,L),y(E,w+4,v,L)}}function y(b,x,v,S){S<0&&b.x===1&&(o[x]=b.x-1),v.x===0&&v.z===0&&(o[x]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var rr=class s extends nh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Wr=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let _=S/t;u.x=-e*Math.cos(i+_*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+_*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(_+v,1-x),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let x=h[p][b+1],v=h[p][b],S=h[p+1][b],_=h[p+1][b+1];(p!==0||o>0)&&d.push(x,v,_),(p!==n-1||l<Math.PI)&&d.push(v,S,_)}this.setIndex(d),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(y,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qr=class s extends at{constructor(e=new ma(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new Se,h=new P,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2));function y(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),b(),p()}function m(x){h=e.getPointAt(x/t,h);let v=o.normals[x],S=o.binormals[x];for(let _=0;_<=i;_++){let T=_/i*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+E*S.x,l.y=M*v.y+E*S.y,l.z=M*v.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=i;v++){let S=(i+1)*(x-1)+(v-1),_=(i+1)*x+(v-1),T=(i+1)*x+v,E=(i+1)*(x-1)+v;g.push(S,_,E),g.push(_,T,E)}}function b(){for(let x=0;x<=t;x++)for(let v=0;v<=i;v++)c.x=x/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new jx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qt=class extends wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Md,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tn=class extends Qt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Wo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ev(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function rd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Od(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ih=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$u,endingEnd:$u}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yu:r=e,a=2*t-n;break;case Qu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yu:o=e,l=2*n-t;break;case Qu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+b*o[c+S]+x*o[l+S]+v*o[u+S];return r}},sh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},rh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wo(t,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wo(e.times,Array),values:Wo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Kx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=js;var Xi=class extends On{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Js;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends On{};ga.prototype.ValueTypeName="color";var wi=class extends On{};wi.prototype.ValueTypeName="number";var oh=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},Si=class extends On{InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};Si.prototype.ValueTypeName="quaternion";Si.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends On{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Js;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends On{};Ti.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,n=[],i=x0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(nv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(On.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=ev(l);l=rd(l,1,h),c=rd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,y){if(d.length!==0){let m=[],p=[];Od(d,m,p,g),m.length!==0&&y.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let x=f[g];m.push(x.time),p.push(x.morphTarget===y?1:0)}i.push(new wi(".morphTargetInfluence["+y+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ti,d+".position",f,"pos",i),n(Si,d+".quaternion",f,"rot",i),n(Ti,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function tv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ti;case"color":return ga;case"quaternion":return Si;case"bool":case"boolean":return Xi;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function nv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=tv(s.type);if(s.times===void 0){let t=[],n=[];Od(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Vi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ah=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},iv=new ah,Ei=class{constructor(e){this.manager=e!==void 0?e:iv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},lh=class extends Error{constructor(e,t){super(e),this.response=t}},Xr=class extends Ei{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Vi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:i});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=pi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{y+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let _=0,T=h.length;_<T;_++){let E=h[_];E.onProgress&&E.onProgress(S)}p.enqueue(v),b()}},x=>{p.error(x)})}}});return new Response(m)}else throw new lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Vi.add(e,c);let h=pi[e];delete pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ch=class extends Ei{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Br("img");function l(){h(),Vi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var xa=class extends Ei{constructor(e){super(e)}load(e,t,n,i){let r=new $t,o=new ch(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},or=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},va=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ql=new ge,od=new P,ad=new P,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hh=class extends $r{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ks*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ba=class extends or{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ld=new ge,Ar=new P,Xl=new P,uh=class extends $r{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ar),Xl.copy(n.position),Xl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xl),n.updateMatrixWorld(),i.makeTranslation(-Ar.x,-Ar.y,-Ar.z),ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld)}},ar=class extends or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fh=class extends $r{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Yi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _a=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Vi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(e,l),r.manager.itemStart(e)}};var Th="\\[\\]\\.:\\/",sv=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",rv="[^"+Th.replace("\\.","")+"]",ov=/((?:WC+[\/:])*)/.source.replace("WC",Eh),av=/(WCOD+)?/.source.replace("WCOD",rv),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),hv=new RegExp("^"+ov+av+lv+cv+"$"),uv=["material","materials","bones","map"],dh=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(e){let t=hv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=dh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Dd="/match-viewer/dominus-rocketdraft-lite.DQIITMJY.glb";var Ud="/match-viewer/fennec-rocketdraft-lite.CBZZH6OP.glb";var Nd="";var Fd="/match-viewer/octane-rocketdraft-lite.ALLXD3NJ.glb";var Bd=`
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
`,mv=`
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
`,gv=new ge().makeScale(0,0,0),Zt=class{constructor(e,t){C(this,"mesh");C(this,"max");C(this,"n",0);C(this,"m",new ge);C(this,"c",new ae);this.max=e,this.mesh=new Gt(new Pn(2,2),new yt({vertexShader:t.cut?`#define CUT
${t.cut.glsl}
${Bd}`:Bd,fragmentShader:mv,uniforms:{uBillboard:{value:t.billboard?1:0},uShape:{value:t.shape??0},uFloorFade:{value:t.floorFade??0},...t.cut?.uniforms??{}},transparent:!0,depthWrite:!1,blending:ln}),e);for(let n=0;n<e;n++)this.mesh.setColorAt(n,this.c.setRGB(0,0,0)),this.mesh.setMatrixAt(n,gv);this.mesh.frustumCulled=!1,this.mesh.renderOrder=t.order??7,this.mesh.instanceMatrix.setUsage(ht),this.mesh.count=0}begin(){this.n=0}add(e,t,n,i,r,o,a){this.n>=this.max||i<=0||r+o+a<=.002||(this.m.makeScale(i,i,i).setPosition(e,t,n),this.mesh.setMatrixAt(this.n,this.m),this.mesh.setColorAt(this.n,this.c.setRGB(r,o,a)),this.n++)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}};function Ea(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new at,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Hd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=Hd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Hd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ie(o,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let y=h.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Ah(s,e){if(e===_d)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Qr||e===wa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Qr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Aa=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Yh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(e);o=Yi.resolveURL(c,this.path)}else o=Yi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Wd){try{o[Je.KHR_BINARY_GLTF]=new Qh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:o[u]=new Ph;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[u]=new Zh(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[u]=new Jh;break;case Je.KHR_MESH_QUANTIZATION:o[u]=new jh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function yv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ih=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ae(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],sn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new gs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ar(h),c.distance=u;break;case"spot":c=new ba(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ph=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return vt}extendParams(e,t,n){let i=[];e.color=new ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(i)}},Oh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(a,a)}return Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ae().setRGB(a[0],a[1],a[2],sn),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ae().setRGB(a[0],a[1],a[2],sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},qh=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xh=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$h=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Yh=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Dn.TRIANGLES&&c.mode!==Dn.TRIANGLE_STRIP&&c.mode!==Dn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let y=new ge,m=new P,p=new Ft,b=new P(1,1,1),x=new Gt(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&b.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,y.compose(m,p,b));for(let v in l)if(v==="_COLOR_0"){let S=l[v];x.instanceColor=new ds(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Wd="glTF",Zr=12,kd={JSON:1313821514,BIN:5130562},Qh=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Zr,r=new DataView(e,Zr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===kd.JSON){let c=new Uint8Array(e,Zr+o,a);this.content=n.decode(c)}else if(l===kd.BIN){let c=Zr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=eu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=eu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=cr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let y=d.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(d)},a,c,sn,f)})})}},Jh=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jh=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Ra=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,y=g-c,m=-2*d+3*f,p=d-f,b=1-m,x=p-f+u;for(let v=0;v!==a;v++){let S=o[y+v+a],_=o[y+v+l]*h,T=o[g+v+a],E=o[g+v]*h;r[v]=b*S+x*_+m*T+p*E}return r}},xv=new Ft,Kh=class extends Ra{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return xv.fromArray(r).normalize().toArray(r),r}},Dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},cr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vd={9728:tn,9729:dn,9984:ph,9985:Lr,9986:ks,9987:Zn},zd={33071:yi,33648:Nr,10497:us},Rh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vv={CUBICSPLINE:void 0,LINEAR:js,STEP:Js},Ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function bv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Qt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),s.DefaultMaterial}function ys(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _v(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Mv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wv(s){let e,t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lh(t.attributes):e=s.indices+":"+Lh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Lh(s.targets[n]);return e}function Lh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function tu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Tv=new ge,nu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new xa(this.options.manager):this.textureLoader=new _a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ys(r,a,i),Ai(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Yi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Rh[i.type],a=cr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ie(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Rh[i.type],c=cr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(b);x||(y=new c(a,p*d,i.count*d/h),x=new kr(y,d/h),t.cache.add(b,x)),m=new Vr(x,l,f%d/h,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),m=new Ie(y,l,g);if(i.sparse!==void 0){let p=Rh.SCALAR,b=cr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,S=new b(o[1],x,i.sparse.count*p),_=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Ie(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=S.length;T<E;T++){let M=S[T];if(m.setX(M,_[T*l]),l>=2&&m.setY(M,_[T*l+1]),l>=3&&m.setZ(M,_[T*l+2]),l>=4&&m.setW(M,_[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Vd[f.magFilter]||dn,h.minFilter=Vd[f.minFilter]||Zn,h.wrapS=zd[f.wrapS]||us,h.wrapT=zd[f.wrapT]||us,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==dn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new $t(y);m.needsUpdate=!0,f(m)}),t.load(Yi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ai(u,o),u.userData.mimeType=o.mimeType||Sv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Gr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=i[Je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ae(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],sn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ct)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);let h=r.alphaMode||Ch.OPAQUE;if(h===Ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==vt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==vt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==vt){let u=r.emissiveFactor;a.emissive=new ae().setRGB(u[0],u[1],u[2],sn)}return r.emissiveTexture!==void 0&&o!==vt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&ys(i,u,r),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Gd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=wv(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Gd(new at,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?bv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let y=h[d],m=o[d],p,b=c[d];if(m.mode===Dn.TRIANGLES||m.mode===Dn.TRIANGLE_STRIP||m.mode===Dn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new oa(y,b):new Ne(y,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Dn.TRIANGLE_STRIP?p.geometry=Ah(p.geometry,wa):m.mode===Dn.TRIANGLE_FAN&&(p.geometry=Ah(p.geometry,Qr));else if(m.mode===Dn.LINES)p=new ua(y,b);else if(m.mode===Dn.LINE_STRIP)p=new Wi(y,b);else if(m.mode===Dn.LINE_LOOP)p=new fa(y,b);else if(m.mode===Dn.POINTS)p=new Kn(y,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Mv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ai(p,r),m.extensions&&ys(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ys(i,u[0],r),u[0];let f=new Rt;r.extensions&&ys(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(Sd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new nr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ge;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new la(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],y=d.target,m=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,b=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let b=0,x=f.length;b<x;b++){let v=f[b],S=d[b],_=g[b],T=y[b],E=m[b];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,S,_,T,E);if(M)for(let w=0;w<M.length;w++)p.push(M[w])}return new ya(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Tv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new zr:c.length>1?h=new Rt:c.length===1?h=c[0]:h=new Pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&ys(n,h,r),r.matrix!==void 0){let u=new ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),Ai(r,n),n.extensions&&ys(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof wn||f instanceof $t)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Qi[r.path]===Qi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Qi[r.path]){case Qi.weights:c=wi;break;case Qi.rotation:c=Si;break;case Qi.position:case Qi.scale:c=Ti;break;default:n.itemSize===1?c=wi:c=Ti;break}let h=i.interpolation!==void 0?vv[i.interpolation]:js,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Qi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=tu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Si?Kh:Ra;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ev(s,e,t){let n=e.attributes,i=new cn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=tu(cr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=tu(cr[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Mn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Gd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=eu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return je.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),Ai(s,e),Ev(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_v(s,e.targets,t):s})}var Ye={xMin:-.65,xMax:.65,yMin:.02,yMax:.94,zMin:-1.14,zMax:1.16},de={top:{u0:.02,u1:.49,v0:.05,v1:.9},sidePosX:{u0:.53,u1:.98,v0:.04,v1:.23},sideNegX:{u0:.53,u1:.98,v0:.27,v1:.46},front:{u0:.58,u1:.93,v0:.51,v1:.72},rear:{u0:.58,u1:.93,v0:.76,v1:.97}};function z(s,e,t){let n=(s-Ye.xMin)/(Ye.xMax-Ye.xMin),i=(e-Ye.zMin)/(Ye.zMax-Ye.zMin),r=de.top;return[(r.u0+n*(r.u1-r.u0))*t,(r.v0+i*(r.v1-r.v0))*t]}function $(s,e,t,n){let i=(e-Ye.zMin)/(Ye.zMax-Ye.zMin),r=(Ye.yMax-t)/(Ye.yMax-Ye.yMin),o=s==="pos"?de.sidePosX:de.sideNegX,a=s==="pos"?1-i:i;return[(o.u0+a*(o.u1-o.u0))*n,(o.v0+r*(o.v1-o.v0))*n]}function Lt(s,e,t){let n=(s-Ye.xMin)/(Ye.xMax-Ye.xMin),i=(Ye.yMax-e)/(Ye.yMax-Ye.yMin),r=de.front;return[(r.u0+n*(r.u1-r.u0))*t,(r.v0+i*(r.v1-r.v0))*t]}function st(s,e,t){let n=(s-Ye.xMin)/(Ye.xMax-Ye.xMin),i=(Ye.yMax-e)/(Ye.yMax-Ye.yMin),r=de.rear;return[(r.u0+(1-n)*(r.u1-r.u0))*t,(r.v0+i*(r.v1-r.v0))*t]}var rn={hood:{centerX:0,centerZ:.67,maxWidthWorld:.44,maxLengthWorld:.44},door:{centerZ:.06,centerY:.425,maxLengthWorld:.46,maxHeightWorld:.26}};var qd=new Map;function Av(s){let e=qd.get(s);if(e)return e;let t=new Promise(n=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>n(i),i.onerror=()=>n(null),i.src=s});return qd.set(s,t),t}function Ca(s){let e=s.replace("#","").trim(),t=e.length===3?e.split("").map(i=>i+i).join(""):e.padEnd(6,"0").slice(0,6),n=parseInt(t,16);return[n>>16&255,n>>8&255,n&255]}function $n(s,e,t){let[n,i,r]=Ca(s),[o,a,l]=Ca(e),c=Math.round(n+(o-n)*t),h=Math.round(i+(a-i)*t),u=Math.round(r+(l-r)*t);return`rgb(${c}, ${h}, ${u})`}function La(s,e){let[t,n,i]=Ca(s);return`rgba(${t}, ${n}, ${i}, ${e})`}function He(s,e,t,n){let i=t*.012;s.save(),s.beginPath(),s.rect(e.u0*t-i,e.v0*t-i,(e.u1-e.u0)*t+i*2,(e.v1-e.v0)*t+i*2),s.clip(),n(),s.restore()}function Be(s,e){if(!(e.length<3)){s.beginPath(),s.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)s.lineTo(e[t][0],e[t][1]);s.closePath(),s.fill()}}function Zi(s,e,t=!1){if(!(e.length<2)){s.beginPath(),s.moveTo(e[0][0],e[0][1]);for(let n=1;n<e.length;n++)s.lineTo(e[n][0],e[n][1]);t&&s.closePath(),s.stroke()}}function Rv(s,e,t,n){s.fillStyle=n,He(s,de.top,e,()=>{for(let i of[-1,1]){let[r,o]=z(i*.032,Ye.zMin,e),[a,l]=z(i*.165,Ye.zMax,e);s.fillRect(Math.min(r,a),o,Math.abs(a-r),l-o);let[c]=z(i*.195,Ye.zMin,e),[h]=z(i*.222,Ye.zMax,e);s.fillRect(Math.min(c,h),o,Math.abs(h-c),l-o)}});for(let[i,r]of[[de.front,Lt],[de.rear,st]])He(s,i,e,()=>{for(let o of[-1,1]){let[a,l]=r(o*.032,Ye.yMax,e),[c,h]=r(o*.165,Ye.yMin,e);s.fillRect(Math.min(a,c),l,Math.abs(c-a),h-l)}});for(let i of["pos","neg"]){let r=i==="pos"?de.sidePosX:de.sideNegX;He(s,r,e,()=>{let[o,a]=$(i,Ye.zMax,.255,e),[l,c]=$(i,Ye.zMin,.185,e);s.fillRect(Math.min(o,l),a,Math.abs(l-o),c-a);let[,h]=$(i,Ye.zMax,.282,e),[,u]=$(i,Ye.zMin,.268,e);s.fillRect(Math.min(o,l),h,Math.abs(l-o),u-h)})}}function Cv(s,e,t,n){let i=$n(n,"#FFFFFF",.18);He(s,de.top,e,()=>{s.strokeStyle=n,s.lineWidth=e*.011;for(let r of[-1,1])Zi(s,[z(r*.245,1.09,e),z(r*.245,.3,e)]),Zi(s,[z(r*.555,1.04,e),z(r*.555,-.98,e)]);s.fillStyle=n,Be(s,[z(-.44,-.82,e),z(.44,-.82,e),z(.44,-1.06,e),z(-.44,-1.06,e)]),s.fillStyle=t,Be(s,[z(-.36,-.86,e),z(.36,-.86,e),z(.36,-.92,e),z(-.36,-.92,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;He(s,o,e,()=>{s.fillStyle=n,Be(s,[$(r,1.12,.245,e),$(r,-1.08,.275,e),$(r,-1.08,.08,e),$(r,1.12,.08,e)]),Be(s,[$(r,1.12,.525,e),$(r,-1.08,.585,e),$(r,-1.08,.545,e),$(r,1.12,.495,e)]),s.fillStyle=i,Be(s,[$(r,1.12,.492,e),$(r,-1.08,.542,e),$(r,-1.08,.528,e),$(r,1.12,.478,e)])})}He(s,de.front,e,()=>{s.fillStyle=n;let[r,o]=Lt(-.62,.365,e),[a,l]=Lt(.62,.325,e);s.fillRect(r,o,a-r,l-o)}),He(s,de.rear,e,()=>{s.fillStyle=n;let[r,o]=st(.62,.36,e),[a,l]=st(-.62,.28,e);s.fillRect(r,o,a-r,l-o)})}function Lv(s,e,t,n){He(s,de.top,e,()=>{let[,i]=z(0,Ye.zMin,e),[,r]=z(0,Ye.zMax,e),o=s.createLinearGradient(0,r,0,i);o.addColorStop(0,t),o.addColorStop(.32,t),o.addColorStop(.86,n),o.addColorStop(1,n),s.fillStyle=o,s.fillRect(0,0,e,e)});for(let i of["pos","neg"]){let r=i==="pos"?de.sidePosX:de.sideNegX;He(s,r,e,()=>{let[o]=$(i,Ye.zMax,.5,e),[a]=$(i,Ye.zMin,.5,e),l=s.createLinearGradient(o,0,a,0);l.addColorStop(0,t),l.addColorStop(.32,t),l.addColorStop(.86,n),l.addColorStop(1,n),s.fillStyle=l,s.fillRect(0,0,e,e);let[,c]=$(i,0,.85,e),[,h]=$(i,0,.12,e),u=s.createLinearGradient(0,c,0,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.7,"rgba(0,0,0,0)"),u.addColorStop(1,La(n,.45)),s.fillStyle=u,s.fillRect(0,0,e,e)})}He(s,de.rear,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e)})}function Iv(s,e,t,n){let i=$n(n,"#F4F2EA",.25);He(s,de.top,e,()=>{s.fillStyle=n,Be(s,[z(-.62,-1.14,e),z(.62,-1.14,e),z(.62,-.35,e),z(0,-.52,e),z(-.62,-.35,e)]);for(let r of[-1,1])Be(s,[z(r*.34,1.12,e),z(r*.62,1.12,e),z(r*.62,.72,e),z(r*.44,.42,e),z(r*.34,.56,e)]),s.fillStyle=i,Be(s,[z(r*.29,1.12,e),z(r*.325,1.12,e),z(r*.42,.44,e),z(r*.385,.48,e)]),s.fillStyle=n;s.fillStyle=i,Be(s,[z(-.56,-.26,e),z(0,-.43,e),z(.56,-.26,e),z(.56,-.31,e),z(0,-.48,e),z(-.56,-.31,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;He(s,o,e,()=>{s.fillStyle=n,Be(s,[$(r,-.26,.1,e),$(r,-1.14,.1,e),$(r,-1.14,.96,e),$(r,-.58,.96,e)]),s.fillStyle=i,Be(s,[$(r,-.17,.1,e),$(r,-.22,.1,e),$(r,-.54,.96,e),$(r,-.49,.96,e)]),s.fillStyle=n,Be(s,[$(r,1.14,.1,e),$(r,.36,.1,e),$(r,.52,.35,e),$(r,1.14,.38,e)]),Be(s,[$(r,.4,.195,e),$(r,-.35,.195,e),$(r,-.35,.1,e),$(r,.4,.1,e)])})}He(s,de.front,e,()=>{s.fillStyle=n;for(let r of[-1,1])Be(s,[Lt(r*.34,.56,e),Lt(r*.62,.56,e),Lt(r*.62,.25,e),Lt(r*.42,.25,e)])}),He(s,de.rear,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e),s.fillStyle=t;let[r,o]=st(.42,.385,e),[a,l]=st(-.42,.345,e);s.fillRect(r,o,a-r,l-o)})}function Pv(s,e,t,n){let i=$n(t,"#FFFFFF",.35);He(s,de.top,e,()=>{s.fillStyle=n,Be(s,[z(-.65,-1.14,e),z(.65,-1.14,e),z(.65,.45,e),z(-.65,-.25,e)]),s.fillStyle=i,Be(s,[z(-.65,-.17,e),z(.65,.53,e),z(.65,.46,e),z(-.65,-.24,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;He(s,o,e,()=>{s.fillStyle=n;let a=r==="pos"?.32:-.18,l=r==="pos"?-.12:-.58;Be(s,[$(r,l,.08,e),$(r,-1.14,.08,e),$(r,-1.14,.92,e),$(r,a,.92,e)]),s.fillStyle=i,Be(s,[$(r,l+.07,.08,e),$(r,l,.08,e),$(r,a,.92,e),$(r,a+.07,.92,e)])})}He(s,de.rear,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e)})}function Ov(s,e,t,n){let[i,r,o]=Ca(n),l=(.299*i+.587*r+.114*o)/255<.28?$n(n,"#CBD5E1",.22):$n(n,"#FFFFFF",.26);He(s,de.top,e,()=>{for(let[c,h]of[[l,0],[n,.042]]){s.fillStyle=c;for(let u of[-1,1])Be(s,[z(u*0,1.14,e),z(u*.62,1.14,e),z(u*.6,.66+h,e),z(u*.45,.86+h,e),z(u*.36,.44+h*1.4,e),z(u*.22,.78+h,e),z(u*.08,.36+h*1.6,e),z(u*0,.74+h,e)])}});for(let c of["pos","neg"]){let h=c==="pos"?de.sidePosX:de.sideNegX;He(s,h,e,()=>{for(let[u,f]of[[l,0],[n,.065]])s.fillStyle=u,Be(s,[$(c,1.14,.56,e),$(c,1.14,.12,e),$(c,.32+f,.14,e),$(c,.52+f,.24,e),$(c,-.24+f*1.6,.24,e),$(c,.14+f,.34,e),$(c,-.42+f*1.8,.4,e),$(c,.18+f,.46,e),$(c,-.1+f*1.4,.54,e)])})}He(s,de.front,e,()=>{s.fillStyle=n,s.fillRect(0,0,e,e)})}function Dv(s,e,t,n){let i=(r,o,a,l,c,h)=>{let u=c*1.5,f=c*Math.sqrt(3),d=0;for(let g=r-c;g<r+a+c;g+=u,d++){let y=d%2*(f*.5);for(let m=o-c;m<o+l+c;m+=f){let p=g,b=m+y,x=h(p,b);if(x<=.06)continue;let v=c*(.42+.46*Math.min(1,x));s.fillStyle=La(n,Math.min(.95,.25+x*.78)),s.beginPath();for(let S=0;S<6;S++){let _=Math.PI/3*S,T=p+v*Math.cos(_),E=b+v*Math.sin(_);S===0?s.moveTo(T,E):s.lineTo(T,E)}s.closePath(),s.fill()}}};He(s,de.top,e,()=>{let r=de.top,o=r.u0*e,a=r.v0*e,l=(r.u1-r.u0)*e,c=(r.v1-r.v0)*e;i(o,a,l,c,e*.017,(h,u)=>{let f=(u-a)/c,d=Math.abs((h-(o+l*.5))/(l*.5)),g=Math.max(0,1-f*1.55),y=Math.max(0,(d-.52)*1.7)*(1-f*.4);return Math.max(g,y)})});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;He(s,o,e,()=>{let a=o.u0*e,l=o.v0*e,c=(o.u1-o.u0)*e,h=(o.v1-o.v0)*e;i(a,l,c,h,e*.014,(u,f)=>{let d=(u-a)/c,g=r==="pos"?d:1-d,y=(f-l)/h;return Math.max(0,g*1.15-.25)+Math.max(0,y-.65)*.9})})}He(s,de.rear,e,()=>{s.fillStyle=La(n,.85),s.fillRect(0,0,e,e)})}function Uv(s,e,t,n){let i=$n(n,"#FFFFFF",.32),r=$n(t,"#000000",.28);He(s,de.top,e,()=>{s.fillStyle=n,Be(s,[z(-.64,-1.14,e),z(.18,-1.14,e),z(-.14,-.35,e),z(-.46,.34,e),z(-.64,.34,e)]);for(let o of[-1,1])s.fillStyle=n,Be(s,[z(o*.3,1.14,e),z(o*.64,1.14,e),z(o*.64,.36,e),z(o*.46,.56,e),z(o*.48,.78,e),z(o*.34,.92,e)]),s.fillStyle=i,Be(s,[z(o*.25,1.14,e),z(o*.285,1.14,e),z(o*.44,.52,e),z(o*.405,.55,e)]);s.fillStyle=i,Be(s,[z(.24,-1.14,e),z(.32,-1.14,e),z(-.08,-.26,e),z(-.16,-.26,e)])});for(let o of["pos","neg"]){let a=o==="pos"?de.sidePosX:de.sideNegX;He(s,a,e,()=>{s.fillStyle=r,Be(s,[$(o,1.14,.08,e),$(o,-1.14,.08,e),$(o,-1.14,.44,e),$(o,.78,.16,e)]),s.fillStyle=n,Be(s,[$(o,1.06,.14,e),$(o,.64,.36,e),$(o,.48,.25,e),$(o,.04,.48,e),$(o,-.14,.36,e),$(o,-.68,.68,e),$(o,-1.14,.58,e),$(o,-1.14,.24,e),$(o,-.58,.38,e),$(o,-.2,.18,e),$(o,.34,.14,e)]),s.strokeStyle=i,s.lineWidth=Math.max(2,e*.0085),Zi(s,[$(o,1.1,.21,e),$(o,.65,.43,e),$(o,.48,.32,e),$(o,.04,.55,e),$(o,-.14,.43,e),$(o,-.68,.75,e),$(o,-1.14,.65,e)])})}He(s,de.front,e,()=>{s.fillStyle=n,Be(s,[Lt(-.65,.34,e),Lt(.18,.12,e),Lt(-.65,.02,e)])}),He(s,de.rear,e,()=>{s.fillStyle=n,Be(s,[st(-.65,.94,e),st(.24,.94,e),st(-.22,.02,e),st(-.65,.02,e)]),s.fillStyle=i,Be(s,[st(.24,.94,e),st(.32,.94,e),st(-.14,.02,e),st(-.22,.02,e)])})}function Nv(s,e,t,n){let i=$n(n,"#FFFFFF",.32);He(s,de.top,e,()=>{for(let r of[-1,1])s.fillStyle=n,Be(s,[z(r*.32,1.14,e),z(r*.56,1.14,e),z(r*.62,.68,e),z(r*.56,.14,e),z(r*.44,-.54,e),z(r*.62,-1.14,e),z(r*.34,-1.14,e),z(r*.28,-.52,e),z(r*.4,.14,e),z(r*.45,.68,e)]),s.strokeStyle=i,s.lineWidth=Math.max(2,e*.008),Zi(s,[z(r*.26,1.14,e),z(r*.39,.68,e),z(r*.34,.14,e),z(r*.22,-.52,e),z(r*.28,-1.14,e)]);s.fillStyle=n,Be(s,[z(-.42,-.82,e),z(0,-.94,e),z(.42,-.82,e),z(.42,-1.04,e),z(0,-1.14,e),z(-.42,-1.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;He(s,o,e,()=>{s.fillStyle=n,Be(s,[$(r,1.14,.46,e),$(r,.56,.34,e),$(r,.02,.26,e),$(r,-.48,.36,e),$(r,-1.14,.72,e),$(r,-1.14,.52,e),$(r,-.5,.2,e),$(r,.04,.13,e),$(r,.6,.21,e),$(r,1.14,.31,e)]),s.strokeStyle=i,s.lineWidth=Math.max(2,e*.0075),Zi(s,[$(r,1.14,.51,e),$(r,.56,.39,e),$(r,.02,.31,e),$(r,-.48,.42,e),$(r,-1.14,.78,e)]),s.fillStyle=n,Be(s,[$(r,1.14,.16,e),$(r,-1.14,.26,e),$(r,-1.14,.08,e),$(r,1.14,.08,e)])})}He(s,de.front,e,()=>{s.fillStyle=n;let[r,o]=Lt(-.65,.44,e),[a,l]=Lt(.65,.33,e);s.fillRect(r,o,a-r,l-o),s.fillStyle=i;let[,c]=Lt(-.65,.48,e);s.fillRect(r,c,a-r,Math.max(2,o-c))}),He(s,de.rear,e,()=>{s.fillStyle=n;let[r,o]=st(.65,.56,e),[a,l]=st(-.65,.36,e);s.fillRect(r,o,a-r,l-o),s.fillStyle=i;let[,c]=st(.65,.61,e);s.fillRect(r,c,a-r,Math.max(2,o-c))})}function Fv(s,e,t,n){let i=$n(n,"#FFFFFF",.28);He(s,de.top,e,()=>{for(let r of[-1,1])s.fillStyle=n,Be(s,[z(r*.04,1.14,e),z(r*.62,1.14,e),z(r*.62,.56,e),z(r*.4,.82,e),z(r*.52,.3,e),z(r*.32,.62,e),z(r*.24,.96,e)]),s.fillStyle=i,Be(s,[z(r*.16,1.1,e),z(r*.36,.94,e),z(r*.44,.54,e),z(r*.33,.78,e)]),s.fillStyle=n,Be(s,[z(r*.62,-.34,e),z(r*.62,-1.14,e),z(r*.12,-1.14,e),z(r*.34,-.76,e),z(r*.16,-.52,e),z(r*.42,-.58,e)]);s.fillStyle=n,Be(s,[z(0,.34,e),z(.16,.04,e),z(0,-.26,e),z(-.16,.04,e)]),s.fillStyle=i,Be(s,[z(0,.22,e),z(.075,.04,e),z(0,-.14,e),z(-.075,.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?de.sidePosX:de.sideNegX;He(s,o,e,()=>{s.fillStyle=n,Be(s,[$(r,-1.14,.68,e),$(r,-.18,.62,e),$(r,-.46,.46,e),$(r,.62,.34,e),$(r,.18,.24,e),$(r,.88,.14,e),$(r,-1.14,.1,e)]),s.fillStyle=i,Be(s,[$(r,-.92,.56,e),$(r,-.44,.52,e),$(r,-.64,.42,e),$(r,.24,.32,e),$(r,-.12,.25,e),$(r,-.92,.3,e)]),s.fillStyle=n,Be(s,[$(r,1.14,.54,e),$(r,.56,.52,e),$(r,.82,.4,e),$(r,.42,.36,e),$(r,1.14,.24,e)])})}He(s,de.front,e,()=>{s.fillStyle=n,Be(s,[Lt(-.62,.58,e),Lt(0,.26,e),Lt(.62,.58,e),Lt(.62,.34,e),Lt(0,.12,e),Lt(-.62,.34,e)])}),He(s,de.rear,e,()=>{s.fillStyle=n,Be(s,[st(.62,.72,e),st(0,.36,e),st(-.62,.72,e),st(-.62,.08,e),st(.62,.08,e)]),s.fillStyle=i,Be(s,[st(.46,.56,e),st(0,.28,e),st(-.46,.56,e),st(-.46,.46,e),st(0,.18,e),st(.46,.46,e)])})}function Bv(s,e,t,n){let i=$n(t,"#060911",.78),r=n,o=$n(n,"#FFFFFF",.48);s.fillStyle=i,s.fillRect(0,0,e,e);let a=(l,c=1,h=!1)=>{let u=()=>{s.beginPath(),s.moveTo(l[0][0],l[0][1]);for(let f=1;f<l.length;f++)s.lineTo(l[f][0],l[f][1]);h&&s.closePath(),s.stroke()};s.save(),s.lineCap="round",s.lineJoin="round",s.strokeStyle=La(r,.45),s.shadowColor=r,s.shadowBlur=e*.016*c,s.lineWidth=Math.max(3.5,e*.014*c),u(),s.shadowBlur=e*.008*c,s.strokeStyle=r,s.lineWidth=Math.max(2.2,e*.0085*c),u(),s.shadowBlur=0,s.strokeStyle=o,s.lineWidth=Math.max(1.2,e*.0036*c),u(),s.restore()};He(s,de.top,e,()=>{for(let l of[-1,1])a([z(l*.56,1.08,e),z(l*.56,-1.06,e)],1.1),a([z(l*.25,1.1,e),z(l*.34,.68,e),z(l*.27,.3,e)],.95);a([z(-.56,1.08,e),z(.56,1.08,e)],1.05),a([z(-.46,.3,e),z(.46,.3,e)],.9),a([z(-.36,.18,e),z(.36,.18,e),z(.38,-.58,e),z(-.38,-.58,e)],.9,!0),a([z(-.54,-.76,e),z(0,-.92,e),z(.54,-.76,e)],1.05),a([z(-.56,-1.06,e),z(.56,-1.06,e)],1.05)});for(let l of["pos","neg"]){let c=l==="pos"?de.sidePosX:de.sideNegX;He(s,c,e,()=>{a([$(l,1.12,.48,e),$(l,.34,.54,e),$(l,-.36,.62,e),$(l,-1.12,.6,e)],1.05),a([$(l,1.12,.16,e),$(l,-1.12,.18,e)],1.05),a([$(l,.38,.54,e),$(l,.48,.17,e)],.85),a([$(l,-.34,.61,e),$(l,-.24,.18,e)],.85),a([$(l,-.58,.62,e),$(l,-.96,.24,e)],.85)})}He(s,de.front,e,()=>{a([Lt(-.54,.5,e),Lt(.54,.5,e),Lt(.54,.16,e),Lt(-.54,.16,e)],1,!0)}),He(s,de.rear,e,()=>{a([st(.54,.62,e),st(-.54,.62,e),st(-.54,.16,e),st(.54,.16,e)],1,!0),a([st(.42,.38,e),st(-.42,.38,e)],.85)})}function Xd(s,e,t,n,i,r){let o=e.naturalWidth||e.width||256,a=e.naturalHeight||e.height||256,l=Math.min(i/o,r/a),c=o*l,h=a*l;s.save(),s.shadowColor="rgba(0, 0, 0, 0.35)",s.shadowBlur=i*.06,s.shadowOffsetY=r*.02,s.drawImage(e,t-c*.5,n-h*.5,c,h),s.restore()}function Hv(s,e){s.save(),s.strokeStyle="rgba(255, 255, 255, 0.45)",s.fillStyle="rgba(255, 255, 255, 0.85)",s.lineWidth=Math.max(1,e*.002),s.font=`bold ${Math.round(e*.018)}px monospace`;let t=[["TOP (HOOD + ROOF)",de.top],["SIDE +X (RIGHT)",de.sidePosX],["SIDE -X (LEFT)",de.sideNegX],["FRONT",de.front],["REAR",de.rear]];for(let[n,i]of t){let r=i.u0*e,o=i.v0*e,a=(i.u1-i.u0)*e,l=(i.v1-i.v0)*e;s.strokeRect(r,o,a,l),s.fillText(n,r+6,o+e*.022)}s.restore()}async function $d(s,e){let t=s.textureSize??1024,n=e??document.createElement("canvas");(n.width!==t||n.height!==t)&&(n.width=t,n.height=t);let i=n.getContext("2d");if(!i)return n;let{primaryColor:r,secondaryColor:o,decal:a,teamLogoUrl:l,teamLogoPlacement:c="hood_and_doors",teamLogoScale:h=1,rocketdraftTexture:u=!0,showUvGuides:f=!1}=s;switch(i.clearRect(0,0,t,t),i.fillStyle=r,i.fillRect(0,0,t,t),a){case"stripes":Rv(i,t,r,o);break;case"hardline":Cv(i,t,r,o);break;case"ombre":Lv(i,t,r,o);break;case"rocketdraft":Iv(i,t,r,o);break;case"esports_split":Pv(i,t,r,o);break;case"flames":Ov(i,t,r,o);break;case"hex":Dv(i,t,r,o);break;case"dune_racer":Uv(i,t,r,o);break;case"yorebands":Nv(i,t,r,o);break;case"shisa":Fv(i,t,r,o);break;case"huntress":Bv(i,t,r,o);break;default:break}if(u){i.save();let d=t*.0155;i.lineWidth=Math.max(1.2,t*.0042),i.strokeStyle="rgba(255, 255, 255, 0.075)";for(let g=-t;g<t*2;g+=d)i.beginPath(),i.moveTo(g,0),i.lineTo(g+t,t),i.stroke();i.strokeStyle="rgba(0, 0, 0, 0.045)",i.lineWidth=Math.max(1,t*.0022);for(let g=-t+d*.5;g<t*2;g+=d)i.beginPath(),i.moveTo(g,0),i.lineTo(g+t,t),i.stroke();i.restore()}if(i.save(),s.ballPlates)He(i,de.top,t,()=>{let d=t/1024,g=[598,682,790,874];for(let y of g){let m=y*d;i.strokeStyle="rgba(20, 26, 36, 0.24)",i.lineWidth=Math.max(1.5,3*d),i.beginPath(),i.moveTo(20*d,m),i.lineTo(500*d,m),i.stroke(),i.strokeStyle="rgba(255, 255, 255, 0.16)",i.beginPath(),i.moveTo(20*d,m+3.2*d),i.lineTo(500*d,m+3.2*d),i.stroke(),i.fillStyle="rgba(20, 26, 36, 0.30)";for(let p=72;p<=460;p+=64)i.fillRect((p-6)*d,(y-5)*d,4*d,10*d),i.fillRect((p+2)*d,(y-5)*d,4*d,10*d)}i.strokeStyle="rgba(20, 26, 36, 0.14)",i.lineWidth=Math.max(1.2,2.2*d);for(let y of[130,200,322,392])i.beginPath(),i.moveTo(y*d,510*d),i.lineTo(y*d,940*d),i.stroke()});else{i.strokeStyle="rgba(0, 0, 0, 0.14)",i.lineWidth=Math.max(1.2,t*.0022),He(i,de.top,t,()=>{Zi(i,[z(-.46,1.05,t),z(-.46,.28,t),z(.46,.28,t),z(.46,1.05,t)])});for(let d of["pos","neg"]){let g=d==="pos"?de.sidePosX:de.sideNegX;He(i,g,t,()=>{Zi(i,[$(d,.31,.56,t),$(d,.31,.16,t)]),Zi(i,[$(d,-.32,.58,t),$(d,-.32,.16,t)])})}}if(i.restore(),l&&c!=="none"){let d=await Av(l);if(d){let g=Math.max(.45,Math.min(1.5,h));if((c==="hood_and_doors"||c==="hood_only")&&He(i,de.top,t,()=>{let[y,m]=z(rn.hood.centerX,rn.hood.centerZ,t),[p,b]=z(-rn.hood.maxWidthWorld*.5,0,t),[x,v]=z(rn.hood.maxWidthWorld*.5,rn.hood.maxLengthWorld,t);Xd(i,d,y,m,Math.abs(x-p)*g,Math.abs(v-b)*g)}),c==="hood_and_doors"||c==="doors_only")for(let y of["pos","neg"]){let m=y==="pos"?de.sidePosX:de.sideNegX;He(i,m,t,()=>{let[p,b]=$(y,rn.door.centerZ,rn.door.centerY,t),[x,v]=$(y,rn.door.centerZ-rn.door.maxLengthWorld*.5,rn.door.centerY+rn.door.maxHeightWorld*.5,t),[S,_]=$(y,rn.door.centerZ+rn.door.maxLengthWorld*.5,rn.door.centerY-rn.door.maxHeightWorld*.5,t);Xd(i,d,p,b,Math.abs(S-x)*g,Math.abs(_-v)*g)})}}}return f&&Hv(i,t),n}var kv=new Set(["HeadlightGlow","TaillightGlow","BoostGlow"]);function Vv(s,e){let t=s.getAttribute("position").count,n=new Float32Array(t*3);for(let i=0;i<t;i++)n[i*3]=e.r,n[i*3+1]=e.g,n[i*3+2]=e.b;s.setAttribute("color",new Ie(n,3))}function Yd(s,e){for(let t of Object.keys(s.attributes))e.includes(t)||s.deleteAttribute(t)}async function Ia(s){let t=(await new Aa().loadAsync(s)).scene;t.updateMatrixWorld(!0);let n=[],i=[],r=[],o=null;t.traverse(u=>{let f=u;if(!f.isMesh)return;let d=f.material,g=f.geometry.clone();if(g.applyMatrix4(f.matrixWorld),d.name==="BodyPaint"){Yd(g,["position","normal","uv"]),n.push(g);return}Yd(g,["position","normal"]);let y=kv.has(d.name);Vv(g,y?d.emissive:d.color),(y?r:i).push(g),d.name==="BoostGlow"&&(g.computeBoundingBox(),o=(o??new cn).union(g.boundingBox))});let[a,l,c]=[n,i,r].map(u=>Ea(u,!1));if(!a||!l||!c)throw new Error(`Kit model ${s}: could not merge`);let h=new cn;for(let u of[a,l,c])u.computeBoundingBox(),h.union(u.boundingBox);return{paint:a,lit:l,glow:c,box:h,vents:o}}function Pa(s,e){for(let t of[s.paint,s.lit,s.glow])t.applyMatrix4(e);s.box.applyMatrix4(e),s.vents?.applyMatrix4(e)}function Qd(s){return[s.paint,s.lit,s.glow].reduce((e,t)=>e+(t.index?t.index.count/3:t.getAttribute("position").count/3),0)}function Oa(s,e){let t=s.textureSize??512,n=document.createElement("canvas");n.width=n.height=t;let i=new da(n);return i.flipY=!1,i.colorSpace=Ct,i.anisotropy=4,$d({...s,textureSize:t},n).then(()=>{i.needsUpdate=!0,e()}),i}function Da(){return new Qt({vertexColors:!0,roughness:.48,metalness:.35})}function Zd(){return new vt({vertexColors:!0,toneMapped:!1})}function Jd(s,e,t,n,i,r,o,a,l,c){let h=Math.cos(i),u=Math.sin(i),f=Math.cos(r),d=Math.sin(r),g=Math.cos(o),y=Math.sin(o),m=h*f,p=-u*g-h*d*y,b=u*y-h*d*g,x=u*f,v=h*g-u*d*y,S=-h*y-u*d*g,_=d,T=f*y,E=f*g;s.set(-p*a,b*l,m*c,e,-T*a,E*l,_*c,n,-v*a,S*l,x*c,t,0,0,0,1)}function jd(s,e,t,n,i,r,o){let a=Math.cos(i),l=Math.sin(i);s.set(l*r,0,a*o,e,0,1,0,n,-a*r,0,l*o,t,0,0,0,1)}var iu=225,su=17.5,Ua=["fennec","octane","dominus"],zv={fennec:1,octane:1,dominus:127.93/118.01},hr=new ge().makeScale(0,0,0),Gv=["#163172","#7a2c08"],Na=class{constructor(e){C(this,"group",new Rt);C(this,"ready",!1);C(this,"triangles",0);C(this,"model");C(this,"version",0);C(this,"bodies",Ua.map(()=>null));C(this,"bodyOf",new Uint8Array(6));C(this,"paintMats",[]);C(this,"trimMat",Da());C(this,"glowMat",Zd());C(this,"flameOuter");C(this,"flameCore");C(this,"halos",new Zt(6,{billboard:!0,shape:0,floorFade:30,order:9}));C(this,"tip",new P);C(this,"m",new ge);C(this,"local",new ge);C(this,"w",new ge);C(this,"loaded");this.model=e;let t=new Mi(1,1,12,1,!0).rotateX(-Math.PI/2).translate(0,0,-.5),n=()=>new vt({color:16777215,transparent:!0,opacity:.9,blending:ln,depthWrite:!1,toneMapped:!1});this.flameOuter=new Gt(t,n(),6),this.flameCore=new Gt(t,n(),6);let i=new ae("#ffa51f"),r=new ae("#fff1c2");for(let l=0;l<6;l++)this.flameOuter.setColorAt(l,i),this.flameCore.setColorAt(l,r),this.flameOuter.setMatrixAt(l,hr),this.flameCore.setMatrixAt(l,hr);for(let l of[this.flameOuter,this.flameCore])l.frustumCulled=!1,l.renderOrder=8,l.instanceMatrix.setUsage(ht),this.group.add(l);this.group.add(this.halos.mesh);for(let l=0;l<2;l++){let c=Oa({primaryColor:Dt[l],secondaryColor:Gv[l],decal:"rocketdraft",textureSize:512},()=>this.version++);this.paintMats.push(new Qt({map:c,emissiveMap:c,emissive:16777215,emissiveIntensity:.28,roughness:.36,metalness:.18,envMapIntensity:.85}))}let o={fennec:e==="full"?Nd:Ud,octane:Fd,dominus:Dd},a=Ua.length;this.loaded=Promise.allSettled(Ua.map((l,c)=>this.load(l,o[l]).then(h=>{this.bodies[c]=h,this.applyVisibility(),l==="fennec"&&(this.triangles=h.triangles),--a===0&&(this.ready=!0),this.version++}))).then(()=>{})}showAll(e){if(!e){this.applyVisibility();return}for(let t of this.bodies)t&&(t.group.visible=!0)}setTeams(e){for(let t=0;t<6;t++){let n=e[t<3?0:1].players[t%3]?.car??"fennec";this.bodyOf[t]=Math.max(0,Ua.indexOf(n))}this.applyVisibility(),this.version++}applyVisibility(){this.bodies.forEach((e,t)=>{e&&(e.group.visible=this.bodyOf.includes(t))})}async load(e,t){let n=await Ia(t),i=n.box.clone(),r=iu*zv[e]/(i.max.z-i.min.z);Pa(n,new ge().makeTranslation(0,-su,0).multiply(new ge().makeScale(r,r,r)).multiply(new ge().makeTranslation(0,-i.min.y,-(i.min.z+i.max.z)/2)));let o=new P(0,30,n.box.min.z+8);n.vents&&(n.vents.getCenter(o),o.z=n.vents.min.z);let a=new Rt,l=this.paintMats.map(f=>new Gt(n.paint,f,3)),c=new Gt(n.lit,this.trimMat,6),h=new Gt(n.glow,this.glowMat,6),u=[...l,c,h];for(let f of u){f.frustumCulled=!1,f.instanceMatrix.setUsage(ht);for(let d=0;d<f.count;d++)f.setMatrixAt(d,hr);f.renderOrder=2,a.add(f)}return this.group.add(a),{group:a,paint:l,trim:c,glow:h,all:u,vent:o,triangles:Qd(n)}}update(e,t,n,i,r){let o=this.m;this.halos.begin();for(let a=0;a<6;a++){let l=3+a*8,c=e[l+7]|0,h=a<3?0:1,u=a%3,f=this.bodyOf[a],d=!(c&4);d&&Jd(o,e[l],e[l+1],e[l+2]+i,e[l+3],e[l+4],e[l+5],n,n,n);for(let y=0;y<this.bodies.length;y++){let m=this.bodies[y];if(!m||!m.group.visible)continue;let p=d&&y===f?o:hr;m.paint[h].setMatrixAt(u,p),m.trim.setMatrixAt(a,p),m.glow.setMatrixAt(a,p)}let g=this.bodies[f]?.vent;if(d&&g&&c&1){let y=r?1:.86+.14*Math.sin(t*53+a*1.9)*Math.sin(t*31+a);this.local.makeScale(15,15,95*y).setPosition(g.x,g.y,g.z+2),this.flameOuter.setMatrixAt(a,this.w.multiplyMatrices(o,this.local)),this.local.makeScale(8,8,58*y).setPosition(g.x,g.y,g.z+2),this.flameCore.setMatrixAt(a,this.w.multiplyMatrices(o,this.local)),this.tip.set(g.x,g.y,g.z-22).applyMatrix4(o);let m=.55*y;this.halos.add(this.tip.x,this.tip.y,this.tip.z,95*n,1*m,.68*m,.22*m)}else this.flameOuter.setMatrixAt(a,hr),this.flameCore.setMatrixAt(a,hr)}for(let a of this.bodies)if(a)for(let l of a.all)l.instanceMatrix.needsUpdate=!0;this.halos.end(),this.flameOuter.instanceMatrix.needsUpdate=!0,this.flameCore.instanceMatrix.needsUpdate=!0}};var Fa=class extends sr{constructor(){super();let e=new nn;e.deleteAttribute("uv");let t=new Qt({side:en}),n=new Qt,i=new ar(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ne(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ne(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ne(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ne(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ne(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ne(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Ne(e,ur(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Ne(e,ur(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Ne(e,ur(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Ne(e,ur(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new Ne(e,ur(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Ne(e,ur(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ur(s){let e=new vt;return e.color.setScalar(s),e}var Kd={trees:0,treeColors:[],lamps:0,lampColor:"#000000",towers:!1},ep=["#4f7dff","#ff7a2a"],ru=[{name:"Night Stadium",decals:0,floor:{base:"#1b3322",mow:1,mowK:.055,check:1024,grain:.45,hex:1,hexScale:236,paint:1.35,zone:"#121a16",stone:"#59606a",accent:"#c9a25a",line:"#c6d4c6",pool:[1,1.03,1.06],ramp:"#5b6470",rampStyle:0,rampLine:.6},wall:"#9ab4e0",ground:{pattern:1,a:"#161b22",b:"#10141a",apron:"#232a34",far:"#070a11",spill:.15,ring:0},stands:{layout:"ring",tiers:[[2300,.62],[2500,.72]],seat:"#1a1f29",crowd:["#232935","#3b4352","#646d7d"],fill:.8,teamShare:.22,fascia:"#0d1117",struct:"#161b23",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.65,tifo:!1},props:Kd,haze:{colors:ep,k:.35,field:0},light:{sky:"#c9d6ff",ground:"#0b1020",hemi:1.05,key:"#fff1e0",keyI:2,rim:"#7aa5ff",rimI:.7,env:.55}},{name:"Arc Dome",decals:1,floor:{base:"#1f4a33",mow:0,mowK:0,check:1024,grain:.35,hex:1.1,hexScale:236,paint:1.35,zone:"#15301f",stone:"#7d8c86",accent:"#f2e6c8",line:"#d8e8dc",pool:[1.1,1.08,1.02],ramp:"#c9d2dc",rampStyle:0,rampLine:.85},wall:"#eaf4ff",ground:{pattern:7,a:"#b9b4a6",b:"#a7a293",apron:"#cfcabd",far:"#9fb8c6",spill:0,ring:0,sun:1,day:1},stands:{layout:"ends",tiers:[[2300,.62],[2300,.72]],seat:"#aeb5bf",crowd:["#5a4a4a","#8a7a6a","#c8b8a0"],fill:.86,teamShare:.34,hue:.5,fascia:"#eef0f3",struct:"#c6ccd4",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.98,tifo:!1},props:{trees:90,treeColors:["#3f8a3a","#4c9a43","#5aa84c","#367d3a"],lamps:0,lampColor:"#000000",towers:!1,lit:1.15,swoops:!0},haze:{colors:["#fff6e0","#fff6e0"],k:.25,field:0},light:{sky:"#cfe4ff",ground:"#3a4a30",hemi:1.45,key:"#fff6e6",keyI:2.8,rim:"#bfe0ff",rimI:.7,env:.75}},{name:"Downtown",decals:1,floor:{base:"#284a2c",mow:1,mowK:.07,check:1024,grain:.45,hex:.3,hexScale:236,paint:1.3,zone:"#1a2a1c",stone:"#6c6f74",accent:"#e8c49a",line:"#d6dccf",pool:[1.1,1,.94],ramp:"#5d626c",rampStyle:0,rampLine:1},wall:"#e8c2a8",ground:{pattern:8,a:"#2c2c31",b:"#232328",apron:"#4a4848",far:"#2a1c26",spill:.3,ring:0},stands:{layout:"ends",from:4e3,tiers:[[1500,.5]],seat:"#2b2e35",crowd:["#2c3038","#56545a","#9a8f86"],fill:.78,teamShare:.3,fascia:"#1c1d22",struct:"#2a2b31",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.85,tifo:!1},props:{trees:0,treeColors:[],lamps:20,lampColor:"#ffb469",towers:!1,lit:.8,city:!0},haze:{colors:["#ff9a68","#ff9a68"],k:.45,field:.2},light:{sky:"#d6b4d4",ground:"#24161c",hemi:1.2,key:"#ffc79c",keyI:2.3,rim:"#8fb0ff",rimI:.65,env:.55}},{name:"Park",decals:3,floor:{base:"#2f5328",mow:1,mowK:.075,check:820,grain:.55,hex:.25,hexScale:236,paint:1.05,zone:"#2b2f31",stone:"#857b6c",accent:"#d9b36a",line:"#e6e0cc",pool:[1.14,1.02,.86],ramp:"#8a7a68",rampStyle:1,rampLine:0},wall:"#f0d2b0",ground:{pattern:2,a:"#6b5a4a",b:"#5a4a3d",apron:"#7a6856",far:"#2a1e2c",spill:0,ring:0,sun:1},stands:{layout:"sides",tiers:[[1500,.5]],seat:"#5a3b2c",crowd:["#3a3236","#6a5a58","#b09a84"],fill:.72,teamShare:.3,fascia:"#8a7560",struct:"#6e5c4a",ledTeam:!1,led:["#ffc27a","#ffc27a"],lit:.95,tifo:!1},props:{trees:44,treeColors:["#2f4a26","#3a5a2c","#44632f","#2a4224"],lamps:18,lampColor:"#ffc27a",towers:!1,lit:.85,arcades:!0},haze:{colors:["#ffb070","#ffb070"],k:.4,field:.2},light:{sky:"#c8b8e0",ground:"#2c2018",hemi:1.25,key:"#ffc68e",keyI:2.5,rim:"#ff9a64",rimI:.7,env:.55}},{name:"Temple",decals:4,floor:{base:"#1d372e",mow:0,mowK:0,check:1024,grain:.5,hex:.9,hexScale:560,paint:1.45,zone:"#1b1a25",stone:"#968898",accent:"#f0c48a",line:"#f0e4f0",pool:[1.12,.96,1.07],ramp:"#8a7486",rampStyle:2,rampLine:.7},wall:"#e6a6d8",ground:{pattern:6,a:"#3c2c3e",b:"#2e2232",apron:"#4c3a4c",far:"#160a16",spill:.2,ring:0},stands:{layout:"sides",tiers:[[1900,.55],[1600,.68]],seat:"#5a1e2a",crowd:["#2e2234","#55405a","#8a6f8e"],fill:.72,teamShare:.22,fascia:"#2e2230",struct:"#3a2c3c",ledTeam:!1,led:["#ffb07a","#ff8fb8"],lit:.85,tifo:!1},props:{trees:110,treeColors:["#e08fc0","#eda6cf","#d27cb2","#f5c2dc"],lamps:22,lampColor:"#ffb07a",towers:!0},haze:{colors:["#ff8fc8","#ff9ad0"],k:.55,field:.55},light:{sky:"#ffc4e4",ground:"#26102a",hemi:1.15,key:"#ffcadc",keyI:1.9,rim:"#e59bff",rimI:.9,env:.5}},{name:"Neon District",decals:5,floor:{base:"#25282e",mow:4,mowK:0,check:1024,grain:1,hex:.15,hexScale:236,paint:1.4,zone:"#1c1f25",stone:"#40444b",accent:"#d9782a",line:"#c9d2e0",pool:[.95,1,1.12],ramp:"#3a3f48",rampStyle:0,rampLine:1},wall:"#a08cff",ground:{pattern:3,a:"#17191e",b:"#101216",apron:"#24272d",far:"#07080c",spill:.3,ring:0},stands:{layout:"ring",tiers:[[2e3,.78],[2200,.88]],seat:"#151922",crowd:["#1d2230","#363d52","#5d6680"],fill:.78,teamShare:.25,fascia:"#0c0e13",struct:"#12151c",ledTeam:!1,led:["#38c8ff","#e04aa0"],lit:.6,tifo:!1},props:{trees:0,treeColors:[],lamps:16,lampColor:"#7fd8ff",towers:!1},haze:{colors:["#5a6cff","#ff4fa8"],k:.45,field:.4},light:{sky:"#b8c4ff",ground:"#120a1e",hemi:1,key:"#e8ecff",keyI:1.7,rim:"#ff5fb0",rimI:.5,env:.55}},{name:"Grand Stadium",decals:6,floor:{base:"#33602d",mow:3,mowK:.075,check:1024,grain:.5,hex:.4,hexScale:236,paint:1.4,zone:"#1e2a1a",stone:"#6a7078",accent:"#f0cc72",line:"#eef3e8",pool:[1.08,1.08,1.08],ramp:"#7d8794",rampStyle:0,rampLine:1},wall:"#d0e0ff",ground:{pattern:1,a:"#1c2029",b:"#171a22",apron:"#2c323d",far:"#06080e",spill:.5,ring:1},stands:{layout:"ring",tiers:[[2100,.52],[2200,.64]],seat:"#161a22",crowd:["#1e2330","#3a4050","#6e6c68"],fill:.92,teamShare:.4,fascia:"#0b0d12",struct:"#151920",ledTeam:!0,led:["#7aa5ff","#ff6a1a"],lit:.78,tifo:!0,show:1},props:{...Kd,lampColor:"#eef4ff",lit:.9,pillars:!0,arms:!0,canopy:!0},haze:{colors:ep,k:1.1,field:1},light:{sky:"#e8f0ff",ground:"#232a1c",hemi:1.35,key:"#fff8ec",keyI:2.5,rim:"#a8c8ff",rimI:.85,env:.7}}],tp=ru.map(s=>s.name);function Ba(s){let e=ru.length;return ru[(Math.floor(s)%e+e)%e]}var Kr=Ae.sideX,Qe=Ae.backY,Ha=Ae.cornerSum-Ae.backY,ka=Ae.cornerSum-Ae.sideX,si=Ae.ceiling,Nn=Ae.goalHalfW,eo=Ae.goalH,fr=Ae.goalDepth,dr=256,ji=640,xs=80,Va=560,op=300,ou=5,Jr=300,za=48,np=Nn+xs-za,Wv=40,ip=eo+za*.5,au=8,hn=dr,jr=8,sp=si-hn+hn*Math.PI/2;function qv(){let s=(e,t,n)=>({x:e,y:t,r:n});return[s(-Ha,-Qe,ji),s(-Nn,-Qe,xs),s(-Nn,-Qe-fr,Va),s(Nn,-Qe-fr,Va),s(Nn,-Qe,xs),s(Ha,-Qe,ji),s(Kr,-ka,ji),s(Kr,ka,ji),s(Ha,Qe,ji),s(Nn,Qe,xs),s(Nn,Qe+fr,Va),s(-Nn,Qe+fr,Va),s(-Nn,Qe,xs),s(-Ha,Qe,ji),s(-Kr,ka,ji),s(-Kr,-ka,ji)]}function Xv(){let s=qv(),e=s.length,t=[],n=(i,r,o,a)=>{let l=t[t.length-1],c=l?l.u+Math.hypot(i-l.x,r-l.y):0;t.push({x:i,y:r,nx:o,ny:a,u:c,goal:Math.abs(r)>Qe+1})};for(let i=0;i<e;i++){let r=s[(i+e-1)%e],o=s[i],a=s[(i+1)%e],l=o.x-r.x,c=o.y-r.y,h=Math.hypot(l,c);l/=h,c/=h;let u=a.x-o.x,f=a.y-o.y,d=Math.hypot(u,f);u/=d,f/=d;let g=Math.atan2(l*f-c*u,l*u+c*f),y=Math.sign(g),m=o.r*Math.tan(Math.abs(g)/2),p=-c,b=l,x=o.x-l*m,v=o.y-c*m,S=x+y*p*o.r,_=v+y*b*o.r,T=Math.max(2,Math.round(Math.abs(g)/(Math.PI/2)*10));for(let E=0;E<=T;E++){let M=E/T*g,w=Math.cos(M)*p-Math.sin(M)*b,L=Math.sin(M)*p+Math.cos(M)*b;n(S-y*w*o.r,_-y*L*o.r,w,L)}}return t}var Ga=class{constructor(){C(this,"pos",[]);C(this,"nor",[]);C(this,"extra",[]);C(this,"idx",[])}v(e,t,n,i,r,o,a=0){return this.pos.push(e,n,t),this.nor.push(i,o,r),this.extra.push(a),this.pos.length/3-1}tri(e,t,n){let i=this.pos,r=i[t*3]-i[e*3],o=i[t*3+1]-i[e*3+1],a=i[t*3+2]-i[e*3+2],l=i[n*3]-i[e*3],c=i[n*3+1]-i[e*3+1],h=i[n*3+2]-i[e*3+2],u=o*h-a*c,f=a*l-r*h,d=r*c-o*l,g=this.nor;(g[e*3]+g[t*3]+g[n*3])*u+(g[e*3+1]+g[t*3+1]+g[n*3+1])*f+(g[e*3+2]+g[t*3+2]+g[n*3+2])*d>=0?this.idx.push(e,t,n):this.idx.push(e,n,t)}quad(e,t,n,i){this.tri(e,t,n),this.tri(e,n,i)}geometry(e){let t=new at;return t.setAttribute("position",new ze(this.pos,3)),t.setAttribute("normal",new ze(this.nor,3)),e&&t.setAttribute(e,new ze(this.extra,1)),t.setIndex(this.idx),t.computeBoundingSphere(),t}},lt=s=>s.toFixed(1),vs=`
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
  return max(max(P.x - (${lt(Kr)} - i), P.y - (${lt(Qe)} - i)), (P.x + P.y - (${lt(Ae.cornerSum)} - i * 1.41421)) * 0.70711);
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
`,$v=`
varying vec3 vP;
varying vec3 vN;
void main() {
  vP = position;
  vN = normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Yv=`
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
varying vec3 vP;
varying vec3 vN;
${vs}
void main() {
  vec2 w = vP.xz; // world x (across), y (along)
  float up = clamp(vN.y, 0.0, 1.0);
  float isFlat = step(0.999, up);
  float ax = abs(w.x);
  float ay = abs(w.y);
  float inField = step(ay, ${lt(Qe)});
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
  vec2 g = vec2(w.x, ay - ${lt(Qe)}); // from the goal's centre
  float rg = length(g);
  if (uTheme < 0.5) {
    // Night stadium: a striped team zone in front of each goal, a solid goal box
    // with chevrons, a split centre disc with spokes, long team lines, dashed lanes.
    float zone = sdRoundBox(vec2(w.x, ay - ${lt(Qe-1050)}), vec2(3000.0, 900.0), 120.0);
    float box = sdRoundBox(vec2(w.x, ay - ${lt(Qe-560)}), vec2(1150.0, 560.0), 60.0);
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
    float lanes = step(800.0, ay) * step(ay, ${lt(Qe-2050)});
    lineT += 0.8 * lanes * (band(ax - 1250.0, 7.0) + band(ax - 2350.0, 7.0) + band(ax - 3350.0, 7.0));
    lineG += lanes * band(ax - 1800.0, 8.0) * stripes(ay, 260.0, 0.55);
    lineG += band(rg - 3350.0, 8.0) * step(ax, 2900.0) * step(ay, ${lt(Qe-1950)});
  } else if (uTheme < 1.5) {
    // Arc dome: a striped half-circle round each goal, chevron lanes pointing into
    // the centre, a split centre disc, a dashed oval, dashed corner lines,
    // team curves along the sides.
    float semi = fill(rg - 1900.0);
    fillA += semi * (1.0 - fill(rg - 1150.0)) * stripes(ay - 0.9 * ax, 300.0, 0.5);
    lineT += band(rg - 1960.0, 12.0) * (1.0 - step(ax, 430.0));
    lineG += band(rg - 1150.0, 10.0);
    float lane = step(1000.0, ay) * step(ay, ${lt(Qe-1960)});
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
    endD = max(endD, -sdRoundBox(vec2(w.x, ay - ${lt(Qe)}), vec2(930.0, 590.0), 220.0));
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
    path = min(path, max(abs(rg - 2030.0) - pw, ay - ${lt(Qe)}));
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
    lineG += band(rg - 1300.0, 6.0) * step(ay, ${lt(Qe)});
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
    float loopP = max(abs(loopR) - 115.0, ay - ${lt(Qe-512)});
    float stoneD = min(min(edgeP, loopP), min(abs(w.y) - 110.0, r - 520.0));
    plateG += fill(stoneD);
    verge += 0.8 * band(stoneD, 7.0);
    shade += 0.12 * fill(loopR) * (1.0 - fill(stoneD));
    float tl = abs(r - 1024.0);
    tl = min(tl, max(abs(sdRoundBox(vec2(w.x, ay - 4500.0), vec2(940.0, 1192.0), 250.0)), ay - ${lt(Qe)}));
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
    float gb = max(sdBox(vec2(w.x, ay - ${lt(Qe-650)}), vec2(1800.0, 650.0)), (ax - (ay - ${lt(Qe-1300)}) - 1300.0) * 0.70711);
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
    acc += 0.9 * band(rg - 1840.0, 7.0) * step(ay, ${lt(Qe)});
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
  col *= ay > ${lt(Qe)} ? 0.66 : 1.0;

  // Markings common to every layout: the halfway line and the centre spot.
  float L = band(w.y, 12.0) * inField;
  L = max(L, 1.0 - smoothstep(52.0, 52.0 + fwidth(r) * 1.5, r));
  col = mix(col, uLine, L * 0.3 * isFlat);
  // Goal line, in the defending team's colour.
  float gline = band(ay - ${lt(Qe)}, 16.0) * step(ax, ${lt(Nn)});
  col = mix(col, team, gline * 0.8);

  // The ramp: the turf turns into the ramp's own surface as it curves up (steel panels,
  // bricks or stone, by arena), a team light line along it, shaded by how far it has turned.
  float curl = 1.0 - up;
  vec2 hn = vec2(vN.x, vN.z);
  vec2 tn = normalize(vec2(-hn.y, hn.x) + vec2(1e-4, 0.0));
  float s = dot(w, tn);
  float k = acos(up) * ${lt(dr)};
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

  // Colours here are sRGB already (the old 2D palette's blends): no output conversion.
  gl_FragColor = vec4(col, 1.0);
}
`,Qv=`
attribute float aU;
varying vec3 vP;
varying float vU;
varying float vH;
void main() {
  vP = position;
  vU = aU;
  // Height along the wall's own profile: up it, then round the curve into the ceiling.
  vH = position.y;
  if (position.y > ${lt(si-hn-1)} && normal.y < -0.0001) {
    vH = ${lt(si-hn)} + asin(clamp(-normal.y, 0.0, 1.0)) * ${lt(hn)};
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Zv=`
uniform vec3 uWall;
uniform vec3 uTeam0;
uniform vec3 uTeam1;
varying vec3 vP;
varying float vU;
varying float vH;
${vs}
void main() {
  float h = vP.y;
  vec3 team = mix(uTeam0, uTeam1, step(0.0, vP.z));
  if (abs(vP.z) > ${lt(Qe+1)}) {
    // Inside a goal: the net, lit in the team's colour.
    float g = grid(vec2(vU, h), 80.0);
    float rim = band(h - ${lt(eo-6)}, 5.0);
    gl_FragColor = vec4(team, 0.1 + 0.42 * g + 0.5 * rim);
    return;
  }
  h = vH;
  vec2 wuv = vec2(vU, h) / 300.0;
  vec3 hc = hexCell(wuv);
  float fw = fwidth(wuv.x) + fwidth(wuv.y);
  float vis = 1.0 - smoothstep(0.08, 0.3, fw);
  float edge = 1.0 - smoothstep(0.0, max(0.04, fw), hc.x);
  float fade = 1.0 - smoothstep(${lt(dr)}, ${lt(si*.8)}, h);
  float a = 0.035 + 0.06 * fade + vis * edge * (0.05 + 0.06 * fade);
  // The curve into the ceiling: a little denser as it turns over, a thin rim where it starts and where it ends.
  float turn = smoothstep(${lt(si-hn)}, ${lt(sp)}, h);
  a += 0.2 * smoothstep(0.0, 0.5, turn);
  a += 0.3 * band(h - ${lt(si-hn)}, 6.0) + 0.3 * band(h - ${lt(sp-8)}, 6.0);
  float end = smoothstep(2400.0, 5120.0, abs(vP.z));
  vec3 col = mix(uWall, team, 0.15 + 0.5 * end);
  gl_FragColor = vec4(col, a); // sRGB
}
`,Jv=`
varying vec3 vP;
void main() {
  vP = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,jv=`
uniform vec3 uColor;
varying vec3 vP;
${vs}
void main() {
  float g = grid(vP.xz, 80.0);
  gl_FragColor = vec4(uColor, 0.07 + 0.34 * g); // sRGB
}
`,rp=s=>new ae(s),ii=s=>{let e=parseInt(s.slice(1),16);return new P((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)};function lu(s){let e=Math.abs(s.y)-Qe;if(e<=0)return 0;let t=Math.min(1,e/40);return op*t}var Wa=class extends Sn{constructor(t,n,i,r){super();C(this,"x",t);C(this,"top",n);C(this,"r",i);C(this,"z",r);C(this,"segs");C(this,"total");let o=n-i,a=Math.PI/2*i,l=2*(t-i);this.segs=[o,a,l,a,o],this.total=this.segs.reduce((c,h)=>c+h,0)}getPoint(t,n=new P){let i=t*this.total,{x:r,top:o,r:a,z:l}=this,[c,h,u,f]=this.segs;if(i<=c)return n.set(-r,i,l);if(i-=c,i<=h){let d=i/a;return n.set(-r+a-a*Math.cos(d),o-a+a*Math.sin(d),l)}if(i-=h,i<=u)return n.set(-r+a+i,o,l);if(i-=u,i<=f){let d=i/a;return n.set(r-a+a*Math.sin(d),o-a+a*Math.cos(d),l)}return i-=f,n.set(r,o-a-i,l)}},qa=class{constructor(){C(this,"group",new Rt);C(this,"floorMat");C(this,"wallMat");C(this,"stripMats",[]);C(this,"stripBase",[rp(Dt[0]),rp(Dt[1])]);C(this,"white",new ae(1,1,1));let e=Xv(),t=e.length,n=ii(Dt[0]),i=ii(Dt[1]),r=new Ga,o=[];for(let y=0;y<=au;y++){let m=y/au*(Math.PI/2),p=dr*(1-Math.sin(m)),b=dr*(1-Math.cos(m));o.push(e.map(x=>r.v(x.x+x.nx*p,x.y+x.ny*p,b,x.nx*Math.sin(m),x.ny*Math.sin(m),Math.cos(m))))}for(let y=0;y<au;y++)for(let m=0;m<t;m++){let p=(m+1)%t;r.quad(o[y][m],o[y][p],o[y+1][p],o[y+1][m])}let a=r.v(0,0,0,0,0,1);for(let y=0;y<t;y++)r.tri(a,o[0][y],o[0][(y+1)%t]);let l=new Ne(r.geometry(),new yt({vertexShader:$v,fragmentShader:Yv,uniforms:{uBase:{value:new P},uTeam0:{value:n},uTeam1:{value:i},uLine:{value:new P},uZone:{value:new P},uStone:{value:new P},uAccent:{value:new P},uRamp:{value:new P},uPool:{value:new P(1,1,1)},uTheme:{value:0},uMow:{value:0},uMowK:{value:0},uCheck:{value:1024},uHexScale:{value:236},uRampStyle:{value:0},uRampLine:{value:0},uGrain:{value:0},uHex:{value:1},uPaint:{value:1}}}));l.renderOrder=0,this.floorMat=l.material,this.group.add(l);let c=new Ga,h=(y,m)=>{let p=lu(y),b=[c.v(y.x,y.y,dr,y.nx,y.ny,0,m)];for(let x=0;x<=ou;x++){let v=x/ou*(Math.PI/2),S=p*(1-Math.cos(v));b.push(c.v(y.x+y.nx*S,y.y+y.ny*S,eo-p+p*Math.sin(v),y.nx*Math.cos(v),y.ny*Math.cos(v),-Math.sin(v),m+p*v))}for(let x=0;x<=jr;x++){let v=x/jr*(Math.PI/2),S=hn*(1-Math.cos(v));b.push(c.v(y.x+y.nx*S,y.y+y.ny*S,si-hn+hn*Math.sin(v),y.nx*Math.cos(v),y.ny*Math.cos(v),-Math.sin(v),m))}return b},u=ou+1,f=h(e[0],e[0].u),d=f;for(let y=0;y<t;y++){let m=(y+1)%t,p=e[m],b=m===0?h(p,e[t-1].u+Math.hypot(e[t-1].x-p.x,e[t-1].y-p.y)):h(p,p.u);if(c.quad(f[0],b[0],b[1],f[1]),e[y].goal||p.goal)for(let x=1;x<u;x++)c.quad(f[x],b[x],b[x+1],f[x+1]);else for(let x=u;x<=u+jr;x++)c.quad(f[x],b[x],b[x+1],f[x+1]);f=m===0?d:b}for(let y of[-1,1]){let m=y*Qe,p=Nn+xs,b=Jr+za,x=np-Jr,v=ip-Jr,S=[],_=14;for(let M=0;M<=_;M++){let w=M/_*(Math.PI/2);S.push([-x-b*Math.cos(w),v+b*Math.sin(w)])}for(let M=0;M<=_;M++){let w=M/_*(Math.PI/2);S.push([x+b*Math.sin(w),v+b*Math.cos(w)])}let T=(M,w)=>c.v(M,m,w,0,-y,0,M+p),E=(M,w)=>{let L=w/jr*(Math.PI/2);return c.v(M,m-y*hn*(1-Math.cos(L)),si-hn+hn*Math.sin(L),0,-y*Math.cos(L),-Math.sin(L),M+p)};for(let M=0;M<S.length-1;M++){let[w,L]=S[M],[D,O]=S[M+1];c.quad(T(w,L),T(D,O),T(D,si-hn),T(w,si-hn));for(let H=0;H<jr;H++)c.quad(E(w,H),E(D,H),E(D,H+1),E(w,H+1))}}let g=new Ne(c.geometry("aU"),new yt({vertexShader:Qv,fragmentShader:Zv,uniforms:{uWall:{value:new P},uTeam0:{value:n},uTeam1:{value:i}},transparent:!0,depthWrite:!1,side:In}));g.renderOrder=5,this.wallMat=g.material,this.group.add(g);for(let y of[-1,1])this.goal(e,y,y<0?0:1);this.setVenue(Ba(0))}goal(e,t,n){let i=e.filter(_=>_.goal&&Math.sign(_.y)===t),r=[0,eo,t*(Qe+fr/2)],a=Nn+xs-op,l=[...i.map(_=>[_.x+_.nx*lu(_),_.y+_.ny*lu(_)]),[-a,t*Qe],[a,t*Qe]],c=t*(Qe+fr/2);l.sort((_,T)=>Math.atan2(_[1]-c,_[0])-Math.atan2(T[1]-c,T[0]));for(let _ of l)r.push(_[0],eo,_[1]);let h=[];for(let _=0;_<l.length;_++)h.push(0,1+_,1+(_+1)%l.length);let u=new at;u.setAttribute("position",new ze(r,3)),u.setIndex(h);let f=new Ne(u,new yt({vertexShader:Jv,fragmentShader:jv,uniforms:{uColor:{value:ii(Dt[n])}},transparent:!0,depthWrite:!1,side:Ut}));f.renderOrder=6,this.group.add(f);let d=za,g=t*(Qe+Wv),y=np,m=new Qt({color:"#2a3346",roughness:.38,metalness:.65}),p=new vt({color:this.stripBase[n].clone(),toneMapped:!1});this.stripMats[n]=p;let b=ip,x=new Wa(y,b,Jr,g),v=g-t*(d-5),S=[[new qr(x,72,d,14),m],[new qr(new Wa(y,b,Jr,v),72,12,6),p]];for(let[_,T]of S){let E=new Ne(_,T);E.renderOrder=2,this.group.add(E)}}setVenue(e){let t=this.floorMat.uniforms,n=e.floor;t.uBase.value.copy(ii(n.base)),t.uLine.value.copy(ii(n.line)),t.uZone.value.copy(ii(n.zone)),t.uStone.value.copy(ii(n.stone)),t.uAccent.value.copy(ii(n.accent)),t.uRamp.value.copy(ii(n.ramp)),t.uPool.value.set(n.pool[0],n.pool[1],n.pool[2]),t.uTheme.value=e.decals,t.uMow.value=n.mow,t.uMowK.value=n.mowK,t.uCheck.value=n.check,t.uHexScale.value=n.hexScale,t.uRampStyle.value=n.rampStyle,t.uRampLine.value=n.rampLine,t.uGrain.value=n.grain,t.uHex.value=n.hex,t.uPaint.value=n.paint,this.wallMat.uniforms.uWall.value.copy(ii(e.wall))}setFlash(e,t){for(let n=0;n<2;n++){let i=this.stripMats[n],r=e>=0&&t>0&&1-e===n;i.color.copy(this.stripBase[n]),r&&i.color.lerp(this.white,t)}}};var ap="/match-viewer/ball-rocketdraft-lite.C7P5OZ2F.glb";var cu=Ae.ballR,eb=4,tb=.12,hu=150,nb=700,ib=[new ae("#00b8ff"),new ae("#ff9568")],sb=new ae("#ffffff");function rb(s,e,t){let n=s.getAttribute("color");for(let i=0;i<n.array.length;i++)n.array[i]=Math.min(1,n.array[i]*e+t);n.needsUpdate=!0}var Xa=class{constructor(){C(this,"group",new Rt);C(this,"version",0);C(this,"rot",new Float32Array(4));C(this,"frames",0);C(this,"qa",new Ft);C(this,"qb",new Ft);C(this,"led",new vt({color:16777215,toneMapped:!1}));C(this,"loaded");this.group.renderOrder=3,this.loaded=this.load().catch(()=>{})}async load(){let e=await Ia(ap),t=e.box.getCenter(new P),n=e.box.getSize(new P).multiplyScalar(.5),i=1/Math.max(n.x,n.y,n.z);Pa(e,new ge().makeScale(i,i,i).multiply(new ge().makeTranslation(-t.x,-t.y,-t.z)));let r=Oa({primaryColor:"#bcc4cf",secondaryColor:"#3a4352",decal:"clean",rocketdraftTexture:!1,ballPlates:!0,textureSize:512},()=>this.version++),o=new Qt({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:.28,roughness:.34,metalness:.2,envMapIntensity:.9});rb(e.lit,eb,tb);let a=Da();a.metalness=.2,a.roughness=.45;for(let[l,c]of[[e.paint,o],[e.lit,a],[e.glow,this.led]]){let h=new Ne(l,c);h.frustumCulled=!1,h.renderOrder=3,this.group.add(h)}this.version++}setRecording(e){let t=e.frames,n=new Float32Array(t*4),i=e.data,r=1/e.hz,o=new Ft,a=new Ft,l=new P,c=new P,h=new P,u=new P,f=Ae.sideX,d=Ae.backY,g=cu+40;for(let y=0;y<t;y++){if(y>0){let m=y*51,p=m-51;if(c.set(i[m]-i[p],i[m+2]-i[p+2],i[m+1]-i[p+1]).multiplyScalar(e.hz),c.lengthSq()>9e3*9e3)l.set(0,0,0);else{h.set(0,0,0);let x=i[m],v=i[m+1],S=i[m+2];S<g?h.set(0,1,0):S>Ae.ceiling-g?h.set(0,-1,0):x>f-g?h.set(-1,0,0):x<-f+g?h.set(1,0,0):v>d-g&&Math.abs(x)>Ae.goalHalfW?h.set(0,0,-1):v<-d+g&&Math.abs(x)>Ae.goalHalfW&&h.set(0,0,1),h.lengthSq()>0?l.crossVectors(h,c).divideScalar(cu):l.multiplyScalar(.997)}let b=l.length();b>1e-6&&(u.copy(l).divideScalar(b),a.setFromAxisAngle(u,b*r),o.premultiply(a).normalize())}n[y*4]=o.x,n[y*4+1]=o.y,n[y*4+2]=o.z,n[y*4+3]=o.w}this.rot=n,this.frames=t}update(e,t,n,i,r){let o=this.group;o.position.set(e,n,t);let a=Math.abs(t),l=a<=hu?0:Math.min(1,(a-hu)/(nb-hu));this.led.color.copy(sb).lerp(ib[t<0?0:1],l*l*(3-2*l));let c=cu*i;if(o.scale.set(c,c,c),this.frames>0){let h=Math.min(this.frames-1,Math.floor(r)),u=Math.min(this.frames-1,h+1),f=this.rot;this.qa.set(f[h*4],f[h*4+1],f[h*4+2],f[h*4+3]),this.qb.set(f[u*4],f[u*4+1],f[u*4+2],f[u*4+3]),o.quaternion.slerpQuaternions(this.qa,this.qb,r-h)}}};var Ya=Ae.ballR,Ri=24,up=19,uu=up*Ri*2,lp=.75,ob=3,Qa=640,cp=.6,hp=3,to=560;function gn(s){let e=Math.sin(s*12.9898+78.233)*43758.5453;return e-Math.floor(e)}var ab=`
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
`,lb=`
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
`,cb=`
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
`,hb=`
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
`,ub=`
varying vec2 vUv;
varying vec3 vC;
void main() {
  vUv = uv * 2.0 - 1.0;
  vC = instanceColor;
  gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
}
`,fb=`
varying vec2 vUv;
varying vec3 vC; // r: alpha, g: shape exponent (2 round, 4 boxy)
void main() {
  float e = vC.g;
  float d = pow(pow(abs(vUv.x), e) + pow(abs(vUv.y), e), 1.0 / e);
  float a = vC.r * (1.0 - smoothstep(0.35, 1.0, d));
  gl_FragColor = vec4(0.0, 0.0, 0.0, a);
}
`,Za=class{constructor(){C(this,"group",new Rt);C(this,"shadows");C(this,"ribbon");C(this,"rPos");C(this,"rCol");C(this,"heightLine");C(this,"sparks");C(this,"sPos",new Float32Array(Qa*3));C(this,"sSize",new Float32Array(Qa));C(this,"sCol",new Float32Array(Qa*4));C(this,"ns",0);C(this,"puffs");C(this,"fPos",new Float32Array(to*3));C(this,"fSize",new Float32Array(to));C(this,"fCol",new Float32Array(to*3));C(this,"fSeed",new Float32Array(to*2));C(this,"nf",0);C(this,"hideBall",!1);C(this,"m",new ge);C(this,"sc",new ae);C(this,"gold",new ae("#ffd27a"));C(this,"white",new ae("#f2f5fb"));C(this,"ballCol",new ae("#d9e0ec"));C(this,"teamCol",[new ae(hl[0]),new ae(hl[1])]);C(this,"touchRec",null);C(this,"touchT",new Float64Array(0));C(this,"touchTeam",new Int8Array(0));C(this,"px",new Float32Array(Ri));C(this,"py",new Float32Array(Ri));C(this,"pz",new Float32Array(Ri));C(this,"pf",new Uint8Array(Ri));C(this,"po",new Int32Array(Ri));C(this,"nv",0);C(this,"ni",0);let e=new Pn(1,1).rotateX(-Math.PI/2);this.shadows=new Gt(e,new yt({vertexShader:ub,fragmentShader:fb,transparent:!0,depthWrite:!1}),7);for(let a=0;a<=6;a++)this.shadows.setColorAt(a,this.sc.setRGB(0,2,0));this.shadows.frustumCulled=!1,this.shadows.renderOrder=1,this.shadows.instanceMatrix.setUsage(ht);let t=new at;this.rPos=new Float32Array(uu*3),this.rCol=new Float32Array(uu*4),t.setAttribute("position",new Ie(this.rPos,3).setUsage(ht)),t.setAttribute("color",new Ie(this.rCol,4).setUsage(ht));let n=new Uint16Array(up*(Ri-1)*6);t.setIndex(new Ie(n,1).setUsage(ht)),this.ribbon=new Ne(t,new vt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ln,side:Ut,toneMapped:!1})),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=7;let i=new at;i.setAttribute("position",new Ie(new Float32Array(6),3).setUsage(ht)),this.heightLine=new Wi(i,new ps({color:"#8d9ab3",transparent:!0,opacity:.45,depthWrite:!1})),this.heightLine.frustumCulled=!1;let r=new at;r.setAttribute("position",new Ie(this.sPos,3).setUsage(ht)),r.setAttribute("aSize",new Ie(this.sSize,1).setUsage(ht)),r.setAttribute("aCol",new Ie(this.sCol,4).setUsage(ht)),this.sparks=new Kn(r,new yt({vertexShader:ab,fragmentShader:lb,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:ln})),this.sparks.frustumCulled=!1,this.sparks.renderOrder=8;let o=new at;o.setAttribute("position",new Ie(this.fPos,3).setUsage(ht)),o.setAttribute("aSize",new Ie(this.fSize,1).setUsage(ht)),o.setAttribute("aCol",new Ie(this.fCol,3).setUsage(ht)),o.setAttribute("aSeed",new Ie(this.fSeed,2).setUsage(ht)),this.puffs=new Kn(o,new yt({vertexShader:cb,fragmentShader:hb,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:ln})),this.puffs.frustumCulled=!1,this.puffs.renderOrder=7,this.group.add(this.shadows,this.ribbon,this.heightLine,this.puffs,this.sparks)}setPixelScale(e){this.sparks.material.uniforms.uPx.value=e,this.puffs.material.uniforms.uPx.value=e}update(e,t,n,i,r,o,a,l,c){let h=this.m;for(let S=0;S<6;S++){let _=3+S*8;if((i[_+7]|0)&4){this.shadows.setMatrixAt(S,h.makeScale(0,0,0));continue}let E=1/(1+Math.max(0,i[_+2]-17)/700),M=o*(.7+.3*E);jd(h,i[_],i[_+1],2,i[_+3],165*M,250*M),this.shadows.setMatrixAt(S,h),this.shadows.setColorAt(S,this.sc.setRGB(.62*E,4,0))}let u=i[0],f=i[1],d=i[2],y=1/(1+Math.max(0,d-Ya)/1600),m=Ya*l*(.7+.5*y)*2.1;this.shadows.setMatrixAt(6,this.hideBall?h.makeScale(0,0,0):h.makeScale(m,1,m).setPosition(u,2.5,f)),this.shadows.setColorAt(6,this.sc.setRGB(.7*y,2,0)),this.shadows.instanceMatrix.needsUpdate=!0,this.shadows.instanceColor.needsUpdate=!0;let p=this.heightLine.geometry.getAttribute("position");d>250&&!this.hideBall?(p.setXYZ(0,u,2,f),p.setXYZ(1,u,d+c-Ya*l,f),this.heightLine.visible=!0):this.heightLine.visible=!1,p.needsUpdate=!0,this.nv=0,this.ni=0,this.ns=0,this.nf=0;for(let S=0;S<6;S++){let _=3+S*8,T=i[_+7]|0;T&4||(T&3&&this.carTrail(e,t,S,i,_,o,a,r),this.carPuffs(e,t,n,S,o,a),this.carSparks(e,t,n,S,o,a))}let b=this.puffs.geometry;b.setDrawRange(0,this.nf);for(let S of["position","aSize","aCol","aSeed"])b.getAttribute(S).needsUpdate=!0;this.puffs.visible=this.nf>0;let x=this.sparks.geometry;x.setDrawRange(0,this.ns),x.getAttribute("position").needsUpdate=!0,x.getAttribute("aSize").needsUpdate=!0,x.getAttribute("aCol").needsUpdate=!0,this.sparks.visible=this.ns>0,this.hideBall||this.ballTrail(e,t,n,u,f,d,l,c,r);let v=this.ribbon.geometry;v.setDrawRange(0,this.ni),v.getAttribute("position").needsUpdate=!0,v.getAttribute("color").needsUpdate=!0,v.getIndex().needsUpdate=!0,this.ribbon.visible=this.ni>0}rear(e,t,n,i,r){let o=e[t+3],a=e[t+4],l=Math.cos(a),c=100*n;this.px[r]=e[t]-Math.cos(o)*l*c,this.pz[r]=e[t+1]-Math.sin(o)*l*c,this.py[r]=e[t+2]-Math.sin(a)*c+10*n+i}wheel(e,t,n,i,r,o){let a=e[t+3],l=e[t+4],c=e[t+5],h=Math.cos(a),u=Math.sin(a),f=Math.cos(l),d=Math.sin(l),g=Math.cos(c),y=Math.sin(c),m=h*f,p=u*f,b=d,x=-h*d,v=-u*d,S=f,_=-u*g+x*y,T=h*g+v*y,E=S*y,M=x*g+u*y,w=v*g-h*y,L=S*g,D=-80*n,O=r*50*n,H=-9*n;this.px[o]=e[t]+m*D+_*O+M*H,this.pz[o]=e[t+1]+p*D+T*O+w*H,this.py[o]=e[t+2]+b*D+E*O+L*H+i}carTrail(e,t,n,i,r,o,a,l){let c=e.data,h=Math.min(Ri-1,Math.round(e.hz*.55));this.rear(i,r,o,a,0),this.pf[0]=(i[r+7]|0)&3,this.po[0]=-1;let u=1,f=i[r],d=i[r+1];for(let m=0;m<h;m++){let p=t-m;if(p<0)break;let b=p*51+3+n*8,x=c[b+7]|0;if(x&4)break;let v=c[b]-f,S=c[b+1]-d;if(v*v+S*S>400*400)break;f=c[b],d=c[b+1],this.rear(c,b,o,a,u),this.pf[u]=x&3,this.po[u]=b,u++}let g=1;for(;g<u&&this.pf[g]&1;)g++;g>=3&&this.strip(g,13*o,.42,this.gold,l);let y=1;for(;y<u&&this.pf[y]&2;)y++;if(!(y<3))for(let m of[1,-1]){for(let p=0;p<y;p++){let b=this.po[p];b<0?this.wheel(i,r,o,a,m,p):this.wheel(c,b,o,a,m,p)}this.strip(y,4.5*o,.75,this.white,l)}}carPuffs(e,t,n,i,r,o){let a=e.data,l=Math.ceil(cp*e.hz)+1,c=1/e.hz,h=NaN,u=NaN;for(let f=0;f<=l;f++){let d=t-f;if(d<1)break;let g=d*51+3+i*8,y=a[g+7]|0;if(y&4)break;if(f>0){let T=a[g]-h,E=a[g+1]-u;if(T*T+E*E>400*400)break}if(h=a[g],u=a[g+1],!(y&1))continue;let m=g-51;this.rear(a,g,r,o,0),this.rear(a,m,r,o,1);let p=a[g+3],b=a[g+4],x=Math.cos(b),v=-Math.cos(p)*x,S=-Math.sin(p)*x,_=-Math.sin(b);for(let T=0;T<hp;T++){if(this.nf>=to)return;let E=i*1e5+d*11+T,M=(T+gn(E+.05))/hp,w=n-(d-M)/e.hz;if(w<0)continue;let L=cp*(.6+.4*gn(E));if(w>L)continue;let D=w/L,O=520*(1-Math.exp(-5*w))/5,H=gn(E+.17)*Math.PI*2,X=(15+30*gn(E+.31))*(1-Math.exp(-3*w))*r,q=this.px[0]+(this.px[1]-this.px[0])*M,K=this.py[0]+(this.py[1]-this.py[0])*M,V=this.pz[0]+(this.pz[1]-this.pz[0])*M,ie=this.nf*3;this.fPos[ie]=q+v*O*r+Math.cos(H)*X,this.fPos[ie+2]=V+S*O*r+Math.sin(H)*X,this.fPos[ie+1]=Math.max(12,K+_*O*r+90*w*w+(gn(E+.71)-.5)*20*r);let oe=1-Math.exp(-4.5*w);this.fSize[this.nf]=(28+(48+24*gn(E+.41))*oe)*r;let ke=Math.min(1,w/(c*.8))*(1-D)*(1-D*.4),Ke=this.nf*3,Q=.45*ke,te=D<.4?.86-.6*D:.62-.55*(D-.4);this.fCol[Ke]=1*Q,this.fCol[Ke+1]=te*Q,this.fCol[Ke+2]=Math.max(.02,.36-.9*D)*Q,this.fSeed[this.nf*2]=gn(E+.93),this.fSeed[this.nf*2+1]=Math.max(0,1-D*2.2),this.nf++}}}carSparks(e,t,n,i,r,o){let a=e.data,l=Math.ceil(lp*e.hz),c=NaN,h=NaN;for(let u=0;u<=l;u++){let f=t-u;if(f<0)break;let d=f*51+3+i*8,g=a[d+7]|0;if(g&4)break;if(u>0){let p=a[d]-c,b=a[d+1]-h;if(p*p+b*b>400*400)break}if(c=a[d],h=a[d+1],!(g&1))continue;let y=n-f/e.hz;if(y<0)continue;this.rear(a,d,r,o,0);let m=a[d+3];for(let p=0;p<ob;p++){if(this.ns>=Qa)return;let b=i*1e5+f*7+p,x=lp*(.55+.45*gn(b));if(y>x)continue;let v=y/x,S=gn(b+.17)*Math.PI*2,T=(50+120*gn(b+.31))*r*y*(1-.45*v),E=-Math.cos(m)*70*r*y,M=-Math.sin(m)*70*r*y,w=(gn(b+.53)-.5)*22*r,L=this.ns*3;this.sPos[L]=this.px[0]+Math.cos(S)*T+E+w,this.sPos[L+2]=this.pz[0]+Math.sin(S)*T+M-w,this.sPos[L+1]=Math.max(4,this.py[0]+(gn(b+.71)-.3)*40*r*y+30*r*y-160*y*y);let D=gn(b+.89)<.22,O=.6+.4*Math.sin(y*34+b),H=(1-v)*(1-v)*O;this.sSize[this.ns]=(D?46:22+14*gn(b+.97))*r*(1-.55*v);let X=this.ns*4;D?(this.sCol[X]=1*H,this.sCol[X+1]=.93*H,this.sCol[X+2]=.72*H,this.sCol[X+3]=1):(this.sCol[X]=1*H,this.sCol[X+1]=(.82-.3*v)*H,this.sCol[X+2]=(.4-.32*v)*H,this.sCol[X+3]=0),this.ns++}}}lastTouch(e,t){if(e!==this.touchRec){let o=e.events.filter(a=>a.type==="kickoff"||a.type==="touch"&&(a.team!==void 0||a.car!==void 0));this.touchT=Float64Array.from(o,a=>a.t),this.touchTeam=Int8Array.from(o,a=>a.type==="kickoff"?-1:a.team??((a.car??0)<3?0:1)),this.touchRec=e}let n=this.touchT,i=0,r=n.length;for(;i<r;){let o=i+r>>1;n[o]<=t?i=o+1:r=o}return i>0?this.touchTeam[i-1]:-1}ballTrail(e,t,n,i,r,o,a,l,c){let h=e.data;if(t<1)return;let u=t*51,f=u-51,d=(h[u]-h[f])*e.hz,g=(h[u+1]-h[f+1])*e.hz,y=(h[u+2]-h[f+2])*e.hz,m=Math.sqrt(d*d+g*g+y*y);if(m<1500||m>8e3)return;let p=Math.min(1,(m-1500)/1500),b=Math.min(Ri-1,Math.round(e.hz*.3));this.px[0]=i,this.py[0]=o+l,this.pz[0]=r;let x=1,v=i,S=r;for(let T=0;T<b;T++){let E=t-T;if(E<0)break;let M=E*51,w=h[M]-v,L=h[M+1]-S;if(w*w+L*L>1200*1200)break;v=h[M],S=h[M+1],this.px[x]=h[M],this.py[x]=h[M+2]+l,this.pz[x]=h[M+1],x++}let _=this.lastTouch(e,n);x>=3&&this.strip(x,Ya*.8*a,.32*p,_<0?this.ballCol:this.teamCol[_],c)}strip(e,t,n,i,r){if(this.nv+e*2>uu)return;let o=this.rPos,a=this.rCol,l=this.nv;for(let h=0;h<e;h++){let u=h>0?h-1:h,f=h<e-1?h+1:h,d=this.px[f]-this.px[u],g=this.py[f]-this.py[u],y=this.pz[f]-this.pz[u],m=this.px[h]-r.x,p=this.py[h]-r.y,b=this.pz[h]-r.z,x=g*b-y*p,v=y*m-d*b,S=d*p-g*m,_=Math.hypot(x,v,S)||1,T=h/(e-1),E=t*(1-T*.85);x=x/_*E,v=v/_*E,S=S/_*E;let M=(this.nv+h*2)*3;o[M]=this.px[h]+x,o[M+1]=this.py[h]+v,o[M+2]=this.pz[h]+S,o[M+3]=this.px[h]-x,o[M+4]=this.py[h]-v,o[M+5]=this.pz[h]-S;let w=n*(1-T)*(1-T*.5),L=(this.nv+h*2)*4;a[L]=a[L+4]=i.r*w,a[L+1]=a[L+5]=i.g*w,a[L+2]=a[L+6]=i.b*w,a[L+3]=a[L+7]=1}let c=this.ribbon.geometry.getIndex().array;for(let h=0;h<e-1;h++){let u=l+h*2;c[this.ni++]=u,c[this.ni++]=u+1,c[this.ni++]=u+2,c[this.ni++]=u+1,c[this.ni++]=u+3,c[this.ni++]=u+2}this.nv+=e*2}};var pu=2.5,db=1.7,fu=12,du=8,no=320,io=64,pb=46,mb=90,gb=16,yb=36,xb=10,vb=18,pr=160;function ut(s){let e=Math.sin(s*12.9898+78.233)*43758.5453;return e-Math.floor(e)}function fp(s){let e=parseInt(s.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}var dp=`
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
`,bb=`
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
`,_b=`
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
`,Mb=`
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
`,wb=`
varying vec2 vUv;
varying vec3 vC;
varying vec3 vW; // three space: x across, y up, z along
void main() {
  vec2 a2 = abs(vW.xz);
  float inside = (1.0 - smoothstep(${(Ae.sideX-150).toFixed(1)}, ${Ae.sideX.toFixed(1)}, a2.x))
    * (1.0 - smoothstep(${(Ae.cornerSum-180).toFixed(1)}, ${Ae.cornerSum.toFixed(1)}, a2.x + a2.y))
    * (1.0 - smoothstep(${(Ae.backY-150).toFixed(1)}, ${Ae.backY.toFixed(1)}, a2.y));
  float d = (length(vUv) - 0.9) / 0.04;
  float band = exp(-d * d);
  float wake = d < 0.0 ? exp(d * 0.25) * 0.18 : 0.0;
  gl_FragColor = vec4(vC * (band + wake) * inside, 1.0);
}
`,Sb=`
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
`,Tb=`
varying float vA;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = length(p);
  float a = exp(-r * r * 3.0) * (1.0 - smoothstep(0.8, 1.0, r)) * vA;
  gl_FragColor = vec4(0.24, 0.25, 0.29, a);
}
`,Eb=`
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
`,Ab=`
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
`,Ja=class{constructor(){C(this,"group",new Rt);C(this,"spheres");C(this,"shocks");C(this,"rings");C(this,"nh",0);C(this,"nr",0);C(this,"flat",new ge().makeRotationX(-Math.PI/2));C(this,"sv",new P);C(this,"streaks");C(this,"sPos",new Float32Array(no*4*3));C(this,"sCol",new Float32Array(no*4*3));C(this,"smoke");C(this,"kPos",new Float32Array(io*3));C(this,"kSize",new Float32Array(io));C(this,"kAlpha",new Float32Array(io));C(this,"fire");C(this,"fPos",new Float32Array(pr*3));C(this,"fSize",new Float32Array(pr));C(this,"fCol",new Float32Array(pr*3));C(this,"fSeed",new Float32Array(pr*2));C(this,"nf",0);C(this,"flash",new Zt(8,{billboard:!0,floorFade:60,order:10}));C(this,"pool",new Zt(8,{billboard:!1,order:4}));C(this,"m",new ge);C(this,"c",new ae);C(this,"teams",[fp(Dt[0]),fp(Dt[1])]);C(this,"demos",[]);C(this,"ns",0);C(this,"nk",0);C(this,"nb",0);C(this,"cam",new P);this.spheres=new Gt(new Wr(1,28,14),new yt({vertexShader:dp,fragmentShader:bb,transparent:!0,depthWrite:!1,blending:ln,side:Ut}),fu);for(let a=0;a<fu;a++)this.spheres.setColorAt(a,this.c.setRGB(0,0,0));this.spheres.frustumCulled=!1,this.spheres.renderOrder=9,this.spheres.instanceMatrix.setUsage(ht);let e=new at;e.setAttribute("position",new Ie(this.sPos,3).setUsage(ht)),e.setAttribute("color",new Ie(this.sCol,3).setUsage(ht));let t=new Uint16Array(no*6);for(let a=0;a<no;a++){let l=a*4;t.set([l,l+1,l+2,l+1,l+3,l+2],a*6)}e.setIndex(new Ie(t,1)),this.streaks=new Ne(e,new vt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ln,side:Ut,toneMapped:!1})),this.streaks.frustumCulled=!1,this.streaks.renderOrder=10;let n=new at;n.setAttribute("position",new Ie(this.kPos,3).setUsage(ht)),n.setAttribute("aSize",new Ie(this.kSize,1).setUsage(ht)),n.setAttribute("aAlpha",new Ie(this.kAlpha,1).setUsage(ht)),this.smoke=new Kn(n,new yt({vertexShader:Sb,fragmentShader:Tb,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=8;let i=new at;i.setAttribute("position",new Ie(this.fPos,3).setUsage(ht)),i.setAttribute("aSize",new Ie(this.fSize,1).setUsage(ht)),i.setAttribute("aCol",new Ie(this.fCol,3).setUsage(ht)),i.setAttribute("aSeed",new Ie(this.fSeed,2).setUsage(ht)),this.fire=new Kn(i,new yt({vertexShader:Eb,fragmentShader:Ab,uniforms:{uPx:{value:400}},transparent:!0,depthWrite:!1,blending:ln})),this.fire.frustumCulled=!1,this.fire.renderOrder=9;let r=(a,l)=>new yt({vertexShader:l,fragmentShader:a,transparent:!0,depthWrite:!1,blending:ln,side:Ut}),o=(a,l,c,h)=>{let u=new Gt(a,l,c);for(let f=0;f<c;f++)u.setColorAt(f,this.c.setRGB(0,0,0));return u.frustumCulled=!1,u.renderOrder=h,u.instanceMatrix.setUsage(ht),u.count=0,u};this.shocks=o(new Wr(1,40,20),r(_b,dp),du,9),this.rings=o(new Pn(2,2),r(wb,Mb),du,5),this.group.add(this.pool.mesh,this.rings,this.smoke,this.fire,this.spheres,this.shocks,this.streaks,this.flash.mesh),this.group.visible=!1}setPixelScale(e){this.smoke.material.uniforms.uPx.value=e,this.fire.material.uniforms.uPx.value=e}setRecording(e){this.demos=[];for(let t of e.events){if(t.type!=="demo")continue;let n=t.x,i=t.y,r=t.z;if(t.other!==void 0){let a=Math.max(0,Math.min(e.frames-1,Math.round(t.t*e.hz)-1))*51+3+t.other*8;n=e.data[a],i=e.data[a+1],r=e.data[a+2]}n===void 0||i===void 0||this.demos.push({t:t.t,x:n,y:i,z:r??17})}}update(e,t,n,i,r){this.ns=0,this.nk=0,this.nb=0,this.nh=0,this.nr=0,this.nf=0,this.cam.copy(i),this.flash.begin(),this.pool.begin();let o=!1;if(t&&n>=t.t&&n-t.t<=pu&&(this.goalBlast(e,t,n-t.t),o=!0),!r)for(let h of this.demos){let u=n-h.t;u<0||u>db||(this.demoBlast(h,u),o=!0)}if(this.flash.end(),this.pool.end(),this.group.visible=o,!o)return;this.spheres.count=this.nb,this.shocks.count=this.nh,this.shocks.instanceMatrix.needsUpdate=!0,this.nh&&(this.shocks.instanceColor.needsUpdate=!0),this.rings.count=this.nr,this.rings.instanceMatrix.needsUpdate=!0,this.nr&&(this.rings.instanceColor.needsUpdate=!0),this.spheres.instanceMatrix.needsUpdate=!0,this.spheres.instanceColor.needsUpdate=!0;let a=this.streaks.geometry;a.setDrawRange(0,this.ns*6),a.getAttribute("position").needsUpdate=!0,a.getAttribute("color").needsUpdate=!0;let l=this.smoke.geometry;l.setDrawRange(0,this.nk);for(let h of["position","aSize","aAlpha"])l.getAttribute(h).needsUpdate=!0;let c=this.fire.geometry;c.setDrawRange(0,this.nf);for(let h of["position","aSize","aCol","aSeed"])c.getAttribute(h).needsUpdate=!0}goalBlast(e,t,n){let i=t.team??0,[r,o,a]=this.teams[i],l=i===0?1:-1,h=Math.max(0,Math.min(e.frames-1,Math.round(t.t*e.hz)))*51,u=Math.max(-Ae.goalHalfW+150,Math.min(Ae.goalHalfW-150,e.data[h])),f=Math.max(Ae.ballR+40,Math.min(Ae.goalH-150,e.data[h+2])),d=l*(Ae.backY-60),g=Math.min(1,n/.03)*Math.exp(-n*8);this.flash.add(u,f,d,2400,g,g*.97,g*.92);let y=Math.min(1,n/.06)*Math.exp(-n*2.4)*.55;this.flash.add(u,f,d-l*300,2e3,r*y,o*y,a*y);let m=Math.min(1,n/.06)*Math.exp(-n*1.6)*.6;this.pool.add(u,2,d-l*600,3e3,r*m,o*m,a*m),this.shock(u,f,d,n,.02,.7,2600,.2+.16*r,.2+.16*o,.2+.16*a);let p=n/.3;if(p<1){let b=(1-p)*(1-p)*1.4;this.sphere(u,f,d,560*(1-Math.exp(-14*n)),b,b*.97,b*.92)}for(let b=0;b<pb&&!(this.nf>=pr);b++){let x=t.t*61.7+b*2.93,v=.85+.7*ut(x);if(n>v)continue;let S=n/v,_=(l<0?Math.PI/2:-Math.PI/2)+(ut(x+.1)-.5)*3.4,T=-.1+1.25*ut(x+.2),E=(150+1150*Math.pow(ut(x+.3),.8))*(1-Math.exp(-4.5*n)),M=this.nf*3;this.fPos[M]=u+Math.cos(T)*Math.cos(_)*E,this.fPos[M+1]=Math.max(80,f+Math.sin(T)*E+220*n*n),this.fPos[M+2]=d+Math.cos(T)*Math.sin(_)*E,this.fSize[this.nf]=(320+420*ut(x+.4))*(.45+.55*(1-Math.exp(-5*n)));let w=Math.min(1,n/.04)*(1-S)*(1-S*.2)*.42,L=Math.max(0,1-S*3),D=1-.55*Math.max(0,S-.33)/.67,O=this.nf*3,H=(r+(1-r)*.2)*D,X=(o+(1-o)*.2)*D,q=(a+(1-a)*.2)*D;this.fCol[O]=w*(H+(1-H)*L),this.fCol[O+1]=w*(X+(1-X)*L),this.fCol[O+2]=w*(q+(1-q)*L),this.fSeed[this.nf*2]=ut(x+.5),this.fSeed[this.nf*2+1]=Math.max(0,1-S*2),this.nf++}for(let b=0;b<mb;b++){let x=t.t*97.13+b*3.71,v=.8+.9*ut(x+.11);if(n>v)continue;let S=n/v,_=(l<0?Math.PI/2:-Math.PI/2)+(ut(x)-.5)*3.8,T=.05+1.2*ut(x+.23),E=1400+2600*ut(x+.37),M=1.4,w=V=>{let ie=(1-Math.exp(-M*V))/M;return[u+Math.cos(T)*Math.cos(_)*E*ie,Math.max(6,f+Math.sin(T)*E*ie-600*V*V),d+Math.cos(T)*Math.sin(_)*E*ie]},[L,D,O]=w(n),[H,X,q]=w(Math.max(0,n-.05)),K=(1-S)*(1-S)*(.8+.5*ut(x+.5));this.streak(L,D,O,H,X,q,12,K,K*.95,K*.85,r*K,o*K,a*K)}for(let b=0;b<gb&&!(this.nk>=io);b++){let x=t.t*43.1+b*6.1,v=n-(.45+.35*ut(x));if(v<0)continue;let S=1+.4*ut(x+.1);if(v>S)continue;let _=v/S,T=(l<0?Math.PI/2:-Math.PI/2)+(ut(x+.2)-.5)*3,E=300+900*ut(x+.3),M=this.nk*3;this.kPos[M]=u+Math.cos(T)*E,this.kPos[M+1]=f+200+260*(v+.6)+200*ut(x+.4),this.kPos[M+2]=d+Math.sin(T)*E,this.kSize[this.nk]=500+500*(1-Math.exp(-2*v)),this.kAlpha[this.nk]=.4*Math.min(1,v/.25)*(1-_)*(1-_),this.nk++}}demoBlast(e,t){let n=e.x,i=e.y,r=Math.max(40,e.z+20),o=t/.22;if(o<1){let c=(1-o)*1.3;this.sphere(n,r,i,230*(1-Math.exp(-14*t)),c,c*.9,c*.6)}for(let c=0;c<vb&&!(this.nf>=pr);c++){let h=e.t*71.3+c*4.19,u=.45+.4*ut(h);if(t>u)continue;let f=t/u,d=ut(h+.1)*Math.PI*2,g=-.2+1.4*ut(h+.2),y=(120+260*ut(h+.3))*(1-Math.exp(-6*t)),m=this.nf*3;this.fPos[m]=n+Math.cos(g)*Math.cos(d)*y,this.fPos[m+1]=Math.max(30,r+Math.sin(g)*y+160*t),this.fPos[m+2]=i+Math.cos(g)*Math.sin(d)*y,this.fSize[this.nf]=(140+200*ut(h+.4))*(.5+.5*(1-Math.exp(-7*t)));let p=Math.min(1,t/.03)*(1-f)*(1-f*.3)*.55,b=this.nf*3;this.fCol[b]=p,this.fCol[b+1]=p*(.78-.6*f),this.fCol[b+2]=p*Math.max(.03,.4-.9*f),this.fSeed[this.nf*2]=ut(h+.5),this.fSeed[this.nf*2+1]=Math.max(0,1-f*2.5),this.nf++}this.shock(n,r,i,t,.01,.4,900,.4,.3,.18);let a=Math.min(1,t/.02)*Math.exp(-t*6);this.flash.add(n,r,i,1100,a,a*.72,a*.38);let l=Math.exp(-t*3.5)*.55;this.pool.add(n,2,i,900,l,l*.55,l*.2);for(let c=0;c<yb;c++){let h=e.t*53.7+c*5.13,u=.55+.5*ut(h+.1);if(t>u)continue;let f=t/u,d=ut(h)*Math.PI*2,g=.15+1.1*ut(h+.2),y=900+1700*ut(h+.3),m=1.6,p=Math.cos(g)*Math.cos(d)*y,b=Math.cos(g)*Math.sin(d)*y,x=Math.sin(g)*y,v=D=>{let O=(1-Math.exp(-m*D))/m;return[n+p*O,Math.max(5,r+x*O-700*D*D),i+b*O]},[S,_,T]=v(t),[E,M,w]=v(Math.max(0,t-.05)),L=(1-f)*(.8+.4*ut(h+.4));this.streak(S,_,T,E,M,w,9,L,L*.82,L*.45,L*.9,L*.42,L*.08)}for(let c=0;c<xb&&!(this.nk>=io);c++){let h=e.t*31.9+c*7.7,u=.2+.15*ut(h),f=t-u;if(f<0)continue;let d=1.1+.5*ut(h+.1);if(f>d)continue;let g=f/d,y=ut(h+.2)*Math.PI*2,m=(90+160*ut(h+.3))*(1-Math.exp(-3*f)),p=this.nk*3;this.kPos[p]=n+Math.cos(y)*m,this.kPos[p+1]=r+40+220*f+60*ut(h+.4),this.kPos[p+2]=i+Math.sin(y)*m,this.kSize[this.nk]=200+360*(1-Math.exp(-2.5*f)),this.kAlpha[this.nk]=.6*Math.min(1,f/.15)*(1-g)*(1-g),this.nk++}}shock(e,t,n,i,r,o,a,l,c,h){let u=(i-r)/o;if(u<0||u>=1||this.nh>=du)return;let f=1-(1-u)*(1-u)*(1-u),d=200+a*f,g=Math.min(1,u*8)*(1-u)*(1-u);this.shocks.setMatrixAt(this.nh,this.m.makeScale(d,d,d).setPosition(e,t,n)),this.shocks.setColorAt(this.nh,this.c.setRGB(l*g,c*g,h*g)),this.nh++;let y=Math.sqrt(Math.max(0,d*d-t*t))+40;if(y>60){let m=y/.9;this.sv.set(m,m,m),this.rings.setMatrixAt(this.nr,this.m.copy(this.flat).scale(this.sv).setPosition(e,3,n)),this.rings.setColorAt(this.nr,this.c.setRGB(l*g*.8,c*g*.8,h*g*.8)),this.nr++}}sphere(e,t,n,i,r,o,a){this.nb>=fu||i<=1||(this.spheres.setMatrixAt(this.nb,this.m.makeScale(i,i,i).setPosition(e,t,n)),this.spheres.setColorAt(this.nb,this.c.setRGB(r,o,a)),this.nb++)}streak(e,t,n,i,r,o,a,l,c,h,u,f,d){if(this.ns>=no)return;let g=e-i,y=t-r,m=n-o,p=e-this.cam.x,b=t-this.cam.y,x=n-this.cam.z,v=y*x-m*b,S=m*p-g*x,_=g*b-y*p,T=Math.hypot(v,S,_);if(T<1e-6)return;v=v/T*a*.5,S=S/T*a*.5,_=_/T*a*.5;let E=this.sPos,M=this.sCol,w=this.ns*12;E.set([e+v,t+S,n+_,e-v,t-S,n-_,i+v*.4,r+S*.4,o+_*.4,i-v*.4,r-S*.4,o-_*.4],w),M.set([l,c,h,l,c,h,u*.15,f*.15,d*.15,u*.15,f*.15,d*.15],w),this.ns++}};function gu(){return{data:new Float32Array(51),frame:0,alpha:0,clock:0,phase:0,blue:0,orange:0}}var mu=Math.PI*2,mr=600;function Rb(s,e,t){let n=(e-s)%mu;return n>Math.PI?n-=mu:n<-Math.PI&&(n+=mu),s+n*t}var En=new Float64Array(4),Ci=new Float64Array(4),Re=new Float64Array(9);function pp(s,e,t){let n=Math.cos(s),i=Math.sin(s),r=Math.cos(e),o=Math.sin(e),a=Math.cos(t),l=Math.sin(t);Re[0]=n*r,Re[1]=-i*a-n*o*l,Re[2]=i*l-n*o*a,Re[3]=i*r,Re[4]=n*a-i*o*l,Re[5]=-n*l-i*o*a,Re[6]=o,Re[7]=r*l,Re[8]=r*a}function mp(s){let e=Re[0]+Re[4]+Re[8];if(e>0){let t=.5/Math.sqrt(e+1);s[0]=.25/t,s[1]=(Re[7]-Re[5])*t,s[2]=(Re[2]-Re[6])*t,s[3]=(Re[3]-Re[1])*t}else if(Re[0]>Re[4]&&Re[0]>Re[8]){let t=2*Math.sqrt(1+Re[0]-Re[4]-Re[8]);s[0]=(Re[7]-Re[5])/t,s[1]=.25*t,s[2]=(Re[1]+Re[3])/t,s[3]=(Re[2]+Re[6])/t}else if(Re[4]>Re[8]){let t=2*Math.sqrt(1+Re[4]-Re[0]-Re[8]);s[0]=(Re[2]-Re[6])/t,s[1]=(Re[1]+Re[3])/t,s[2]=.25*t,s[3]=(Re[5]+Re[7])/t}else{let t=2*Math.sqrt(1+Re[8]-Re[0]-Re[4]);s[0]=(Re[3]-Re[1])/t,s[1]=(Re[2]+Re[6])/t,s[2]=(Re[5]+Re[7])/t,s[3]=.25*t}}function Cb(s,e,t,n,i,r,o,a,l){pp(s,e,t),mp(En),pp(n,i,r),mp(Ci);let c=En[0]*Ci[0]+En[1]*Ci[1]+En[2]*Ci[2]+En[3]*Ci[3]<0?-1:1,h=En[0]+(Ci[0]*c-En[0])*o,u=En[1]+(Ci[1]*c-En[1])*o,f=En[2]+(Ci[2]*c-En[2])*o,d=En[3]+(Ci[3]*c-En[3])*o,g=1/Math.sqrt(h*h+u*u+f*f+d*d);h*=g,u*=g,f*=g,d*=g;let y=1-2*(f*f+d*d),m=2*(u*f-h*d),p=2*(u*f+h*d),b=1-2*(u*u+d*d),x=2*(u*d-h*f),v=2*(f*d+h*u),S=1-2*(u*u+f*f);if(x>.999999||x<-.999999){a[l+3]=Math.atan2(-m,b),a[l+4]=x>0?Math.PI/2:-Math.PI/2,a[l+5]=0;return}a[l+3]=Math.atan2(p,y),a[l+4]=Math.asin(x),a[l+5]=Math.atan2(v,S)}function ro(s,e){let t=e*s.hz,n=s.frames-1;return t<0?0:t>n?n:t}function yu(s,e,t){let n=ro(s,e),i=Math.floor(n),r=i+1<s.frames?i+1:i,o=n-i,a=s.data,l=i*51,c=r*51,h=t.data;for(let d=0;d<3;d++)h[d]=a[l+d]+(a[c+d]-a[l+d])*o;let u=a[c]-a[l],f=a[c+1]-a[l+1];u*u+f*f>mr*mr*4&&(h[0]=a[l],h[1]=a[l+1],h[2]=a[l+2]);for(let d=0;d<6;d++){let g=l+3+d*8,y=c+3+d*8,m=3+d*8,p=a[y]-a[g],b=a[y+1]-a[g+1],x=a[y+2]-a[g+2],v=p*p+b*b+x*x>mr*mr?0:o;h[m]=a[g]+p*v,h[m+1]=a[g+1]+b*v,h[m+2]=a[g+2]+x*v;let S=a[g+3],_=a[g+4],T=a[g+5],E=a[y+3],M=a[y+4],w=a[y+5];v===0||S===E&&_===M&&T===w?(h[m+3]=S,h[m+4]=_,h[m+5]=T):_===0&&M===0&&T===0&&w===0?(h[m+3]=Rb(S,E,v),h[m+4]=0,h[m+5]=0):Cb(S,_,T,E,M,w,v,h,m),h[m+6]=a[g+6]+(a[y+6]-a[g+6])*v,h[m+7]=a[g+7]}return t.frame=i,t.alpha=o,t.clock=s.clock[i],t.phase=s.phase[i],t.blue=s.score[i*2],t.orange=s.score[i*2+1],t}function xu(s,e,t){let n=ro(s,e),i=Math.floor(n),r=i+1<s.frames?i+1:i,o=n-i,a=s.data,l=i*51,c=r*51,h=a[c]-a[l],u=a[c+1]-a[l+1],f=h*h+u*u>mr*mr*4?0:o;t[0]=a[l]+h*f,t[1]=a[l+1]+u*f,t[2]=a[l+2]+(a[c+2]-a[l+2])*f}function vu(s,e,t){return(s.pads[e*5+(t>>3)]&1<<(t&7))!==0}var oo=Oi.length,yp=0;for(let s of Oi)s.big&&yp++;var Lb=new ge().makeScale(0,0,0),bu=.5,Fn=[.949,.71,.267],Li=[1,.86,.55];function gp(s,e,t,n){let i=new Gt(s,e,t);return i.frustumCulled=!1,i.renderOrder=n,i.instanceMatrix.setUsage(ht),i}var ja=class{constructor(){C(this,"group",new Rt);C(this,"socket");C(this,"orb");C(this,"lamps",new Zt(oo,{billboard:!1,shape:1,order:4}));C(this,"pools",new Zt(oo,{billboard:!1,shape:0,order:4}));C(this,"halos",new Zt(oo,{billboard:!0,shape:0,floorFade:90,order:9}));C(this,"m",new ge);C(this,"q",new Ft);C(this,"p",new P);C(this,"s",new P);C(this,"up",new P(0,1,0));C(this,"on",!0);let e=new vt({color:"#0a101d"}),t=new vt({color:new ae().setRGB(1,.8,.42,Ct),toneMapped:!1});this.socket=gp(new ms(1,1.08,1,24).translate(0,.5,0),e,oo,1),this.orb=gp(new rr(1,2),t,yp,3),this.group.add(this.socket,this.orb,this.lamps.mesh,this.pools.mesh,this.halos.mesh)}age(e,t,n){let i=Math.floor(t),r=vu(e,i,n);this.on=r;let o=Math.ceil(bu*e.hz),a=0;for(;a<o&&i-a-1>=0&&vu(e,i-a-1,n)===r;)a++;return a>=o?bu:(a+(t-i))/e.hz}update(e,t,n,i,r){let o=1+(i-1)*.55,a=this.m;this.lamps.begin(),this.pools.begin(),this.halos.begin();let l=0;for(let c=0;c<oo;c++){let h=Oi[c],u=h.big,f=u?o:i,d=(u?150:56)*f;this.socket.setMatrixAt(c,a.makeScale(d,u?12:7,d).setPosition(h.x,0,h.y)),this.on=!0;let g=e?this.age(e,t,c):bu,y=this.on,m=y?Math.min(1,g/.3):0,p=1-(1-m)*(1-m),b=!y&&g<.4&&!r?1-g/.4:0,x=u?13:8;if(y){let v=.85*p,S=1-p;this.lamps.add(h.x,x,h.y,(u?170:64)*f,(Fn[0]+(Li[0]-Fn[0])*S)*v,(Fn[1]+(Li[1]-Fn[1])*S)*v,(Fn[2]+(Li[2]-Fn[2])*S)*v);let _=(u?.3:.17)*p;this.pools.add(h.x,1.5,h.y,(u?560:230)*f,Fn[0]*_,Fn[1]*_,Fn[2]*_)}else if(this.lamps.add(h.x,x,h.y,(u?150:56)*f,.07,.05,.02),b>0){let v=b*b*(u?.75:.45);this.pools.add(h.x,1.5,h.y,(u?560:230)*f*(1.5-.5*b),Li[0]*v,Li[1]*v,Li[2]*v),this.halos.add(h.x,(u?110:50)*f,h.y,(u?320:150)*f*(1.4-.4*b),Li[0]*v,Li[1]*v,Li[2]*v)}if(u){if(y){let v=r?0:Math.sin(n*2.1+c)*14;this.q.setFromAxisAngle(this.up,r?0:n*.9+c);let S=54*o*p;this.s.set(S,S,S);let _=130*o+v;this.p.set(h.x,_,h.y),this.orb.setMatrixAt(l,a.compose(this.p,this.q,this.s));let T=r?1:.9+.1*Math.sin(n*3+c),E=.6*p*T;this.halos.add(h.x,_,h.y,230*o*(.6+.4*p),Fn[0]*E,Fn[1]*E,Fn[2]*E)}else this.orb.setMatrixAt(l,Lb);l++}}this.socket.instanceMatrix.needsUpdate=!0,this.orb.instanceMatrix.needsUpdate=!0,this.lamps.end(),this.pools.end(),this.halos.end()}};var ri=Ae.sideX,Bn=Ae.backY,bs=Ae.goalDepth,Ka=ri+800,el=Bn+bs+700,_u=Ae.cornerSum+1131,Ib=1200,St=s=>{let e=parseInt(s.slice(1),16);return new P((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)};function Pb(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var gr=s=>s.toFixed(1),oi=150;function Ob(s,e){let t=Math.abs(s),n=Math.abs(e);return t<Ae.goalHalfW+oi&&n<Bn+bs+oi?!0:t<ri+oi&&n<Bn+oi&&t+n<Ae.cornerSum+oi*Math.SQRT2}var Db=(()=>{let s=[],e=33*Math.PI/180;for(let t of[.35,1])for(let n=-3600;n<=3600;n+=600){let i=Math.abs(n)/3600,r=i*i*(3-2*i)*t;for(let o of[-4096,0,4096]){let a=350-400*r+o*.08,l=n*.78*Math.max(.45,t),c=28500-3200*r;s.push([a-c*Math.cos(e),l*.92,c*Math.sin(e)])}}return s})();function yr(s,e,t){if(t<=0)return!1;for(let[n,i,r]of Db){if(t>=r-1)continue;let o=r/(r-t);if(Ob(n+(s-n)*o,i+(e-i)*o))return!0}return!1}var ao=`
uniform vec3 uCam;
bool hidesArena(vec3 p) {
  vec3 d = p - uCam;
  if (d.y >= -1.0) return false;
  float t = -uCam.y / d.y;
  if (t <= 1.0) return false;
  vec2 h = abs((uCam + d * t).xz);
  if (h.x < ${gr(Ae.goalHalfW+oi)} && h.y < ${gr(Bn+bs+oi)}) return true;
  return h.x < ${gr(ri+oi)} && h.y < ${gr(Bn+oi)} && h.x + h.y < ${gr(Ae.cornerSum+oi*Math.SQRT2)};
}
`,Ub=`
varying vec3 vP;
void main() {
  vP = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Nb=`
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
${vs}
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
`,Fb=`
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
`,Bb=`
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
${vs}
${ao}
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
  float ends = uTifo * step(${gr(el-300)}, abs(vP.z)) * step(abs(vP.x), 3600.0);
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
`,Hb=`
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
`,kb=`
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
${vs}
${ao}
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
`;function co(s){let e=Ka,t=el,n=_u,i=Ib,r=[],o=(l,c,h,u)=>{let f=r[r.length-1];r.push({x:l,y:c,nx:h,ny:u,u:f?f.u+Math.hypot(l-f.x,c-f.y):0})};if(s){let l=[];for(let c of[-1,1]){r.length=0;let h=12;for(let u=0;u<=h;u++){let f=-(n-e)+2*(n-e)*u/h;o(c*e,c*f,c,0)}l.push(r.slice())}return l}let a=[[e,-(n-e)],[e,n-e],[n-t,t],[-(n-t),t],[-e,n-e],[-e,-(n-e)],[-(n-t),-t],[n-t,-t]];for(let l=0;l<a.length;l++){let[c,h]=a[(l+a.length-1)%a.length],[u,f]=a[l],[d,g]=a[(l+1)%a.length],y=Math.hypot(u-c,f-h),m=Math.hypot(d-u,g-f),p=(u-c)/y,b=(f-h)/y,x=(d-u)/m,v=(g-f)/m,S=Math.acos(Math.max(-1,Math.min(1,p*x+b*v))),_=i*Math.tan(S/2),T=u-p*_,E=f-b*_,M=T-b*i,w=E+p*i,L=Math.atan2(b,p)-Math.PI/2,D=6;for(let O=0;O<=D;O++){let H=L+S*O/D;o(M+i*Math.cos(H),w+i*Math.sin(H),Math.cos(H),Math.sin(H))}}return r.push({...r[0],u:r[r.length-1].u+Math.hypot(r[0].x-r[r.length-1].x,r[0].y-r[r.length-1].y)}),[r]}var Tu=(()=>{let s=co(!1)[0];return s[s.length-1].u})();function bp(s){let e=[],t=0,n=0,i=(r,o,a)=>{e.push([t,n,t+r,n+o,a]),t+=r,n+=o};return i(0,450,0),i(220,0,3),s.forEach(([r,o],a)=>{i(r,r*o,1+10*a),a<s.length-1&&(i(0,380,2+10*a),i(220,0,3))}),i(0,700,3),i(300,0,3),e}function Eu(s,e){let t=[s[0]];for(let n=1;n<s.length;n++){let i=s[n-1],r=s[n],o=Math.max(1,Math.ceil((r.u-i.u)/e));for(let a=1;a<=o;a++){let l=a/o,c=i.nx+(r.nx-i.nx)*l,h=i.ny+(r.ny-i.ny)*l,u=Math.hypot(c,h)||1;t.push({x:i.x+(r.x-i.x)*l,y:i.y+(r.y-i.y)*l,nx:c/u,ny:h/u,u:i.u+(r.u-i.u)*l})}}return t}var nl=1700,Mu=(s,e=nl,t=0)=>{if(s<e)return t;let n=Math.min(1,Math.max(0,(s-e)/(6100-e))),i=Math.max(.1,t);return i+(1-i)*n*n*(3-2*n)},xp=4100,lo=900,wu=300,_p=1500;function Vb(s){let e={pos:[],nor:[],u:[]},t={pos:[],nor:[],u:[]},n=(c,h,u,f)=>{for(let d of[0,1,2,0,2,3])c.pos.push(h[d][0],h[d][2],h[d][1]),c.nor.push(u[0],u[2],u[1]),c.u.push(f[d])},i=(c,h,u)=>[c.x+c.nx*h,c.y+c.ny*h,u],r=lo,o=lo+wu,a=_p;for(let c=0;c<s.length-1;c++){let h=s[c],u=s[c+1],f=[h.u,u.u,u.u,h.u],d=[-(h.nx+u.nx)/2,-(h.ny+u.ny)/2,0];n(e,[i(h,r,0),i(u,r,0),i(u,r,a),i(h,r,a)],d,f),n(e,[i(h,o,0),i(u,o,0),i(u,o,a),i(h,o,a)],[-d[0],-d[1],0],f),n(e,[i(h,r,a),i(u,r,a),i(u,o,a),i(h,o,a)],[0,0,1],f);let g=r-140,y=o+90,m=230,p=Math.hypot(y-g,m),b=[d[0]*(m/p),d[1]*(m/p),(y-g)/p];n(t,[i(h,g,a),i(u,g,a),i(u,y,a+m),i(h,y,a+m)],b,f)}for(let[c,h]of[[s[0],s[1]],[s[s.length-1],s[s.length-2]]]){let u=c.x-h.x,f=c.y-h.y,d=Math.hypot(u,f)||1;n(e,[i(c,r,0),i(c,o,0),i(c,o,a),i(c,r,a)],[u/d,f/d,0],[0,0,0,0])}let l=c=>{let h=new at;return h.setAttribute("position",new ze(c.pos,3)),h.setAttribute("normal",new ze(c.nor,3)),h.setAttribute("aU",new ze(c.u,1)),h};return{wall:l(e),roof:l(t)}}function Mp(s,e=nl,t=220){let n=Eu(co(!1)[0],t).slice(0,-1),i=0;for(let a=1;a<n.length;a++)n[a].y*s<n[i].y*s&&(i=a);let r=[],o=Tu;for(let a=0;a<n.length;a++){let l=(i+a)%n.length,c=n[l];if(c.y*s<e)continue;let h=l<i?c.u+o:c.u;r.push({...c,u:h})}return r}function zb(s,e=nl,t=0){if(s==="ends")return[-1,1].map(c=>{let h=Mp(c,t>0?0:e);return{run:h,scale:h.map(u=>Mu(Math.abs(u.y),e,t))}});let n=s==="sides",i=co(n);if(n)return i.map(c=>({run:c,nx:c[0].nx,ny:c[0].ny}));let r=i[0].slice(0,-1),o=7,a=Tu,l=[];for(let c=0;c<r.length/o;c++){let h=[];for(let f=c*o+3;f<=c*o+o+3;f++){let d=r[f%r.length];h.push(f>=r.length?{...d,u:d.u+a}:d)}let u=r[c*o+o-1];l.push({run:h,nx:u.nx,ny:u.ny})}return l}function Gb(s,e,t){for(let n=0;n<6e3;n+=50){let i=!0;for(let[r,o,a,l]of e){let c=r*t+n,h=a*t+n;if(yr(s.x+s.nx*c,s.y+s.ny*c,o*t)||yr(s.x+s.nx*h,s.y+s.ny*h,l*t)){i=!1;break}}if(i)return n}return 6e3}function Wb(s,e){return zb(s.stands.layout,s.stands.from,s.stands.low).map(t=>{let n=t.scale?t.run:Eu(t.run,300),i=t.scale??n.map(()=>1),r=n.map((o,a)=>{let l=Gb(o,e,i[a]);return l?{...o,x:o.x+o.nx*l,y:o.y+o.ny*l}:o});return{...t,run:r,scale:i}})}function qb(s){if(s.stands.layout==="none")return null;let e=bp(s.stands.tiers),t=Wb(s,e),n=[],i=[],r=[],o=[],a=[],l=[],c=[];for(let{run:u,nx:f,ny:d,scale:g}of t){let y=b=>f??b.nx,m=b=>d??b.ny,p=b=>g?g[b]:1;for(let[b,x,v,S,_]of e){let T=n.length/3;u.forEach((E,M)=>{let w=p(M),L=b*w,D=x*w,O=v*w,H=S*w;n.push(E.x+E.nx*L,D,E.y+E.ny*L,E.x+E.nx*O,H,E.y+E.ny*O),i.push(E.u,E.u),r.push(0,Math.hypot(O-L,H-D)),o.push(_,_),a.push(w,w),l.push(y(E),m(E),y(E),m(E))});for(let E=0;E<u.length-1;E++){let M=T+2*E;c.push(M,M+2,M+1,M+1,M+2,M+3)}}for(let b of[0,u.length-1]){let x=u[b],v=p(b);for(let[S,_,T,E]of e){if(T-S<1)continue;let M=S*v,w=_*v,L=T*v,D=E*v,O=n.length/3;n.push(x.x+x.nx*M,0,x.y+x.ny*M,x.x+x.nx*L,0,x.y+x.ny*L,x.x+x.nx*M,w,x.y+x.ny*M,x.x+x.nx*L,D,x.y+x.ny*L),i.push(M,L,M,L),r.push(w,D,0,0),o.push(4,4,4,4),a.push(v,v,v,v),l.push(y(x),m(x),y(x),m(x),y(x),m(x),y(x),m(x)),c.push(O,O+1,O+2,O+2,O+1,O+3)}}}let h=new at;return h.setAttribute("position",new ze(n,3)),h.setAttribute("aU",new ze(i,1)),h.setAttribute("aV",new ze(r,1)),h.setAttribute("aK",new ze(o,1)),h.setAttribute("aS",new ze(a,1)),h.setAttribute("aN",new ze(l,2)),h.setIndex(c),h.computeBoundingSphere(),h}function vp(s,e,t){let n=[],i=[],r=[],o=e.reduce((u,f)=>u+f[0],0)/e.length,a=e.reduce((u,f)=>u+f[1],0)/e.length,l=t?e.length:e.length-1,c=(u,f,d,g,y)=>{n.push(u.x+u.nx*f,d,u.y+u.ny*f),i.push(u.nx*g,y,u.ny*g),r.push(u.u)};for(let u=0;u<l;u++){let[f,d]=e[u],[g,y]=e[(u+1)%e.length],m=y-d,p=-(g-f),b=Math.hypot(m,p)||1;m/=b,p/=b;let x=(f+g)/2-o,v=(d+y)/2-a;(t?m*x+p*v<0:m>0)&&(m=-m,p=-p);for(let S=0;S<s.length-1;S++){let _=s[S],T=s[S+1];c(_,f,d,m,p),c(T,f,d,m,p),c(T,g,y,m,p),c(_,f,d,m,p),c(T,g,y,m,p),c(_,g,y,m,p)}}if(t&&e.length===4)for(let[u,f]of[[s[0],s[1]],[s[s.length-1],s[s.length-2]]]){let d=u.x-f.x,g=u.y-f.y,y=Math.hypot(d,g)||1,m={...u,nx:u.nx,ny:u.ny};for(let p of[0,1,2,0,2,3]){let[b,x]=e[p];n.push(m.x+m.nx*b,x,m.y+m.ny*b),i.push(d/y,0,g/y),r.push(u.u)}}let h=new at;return h.setAttribute("position",new ze(n,3)),h.setAttribute("normal",new ze(i,3)),h.setAttribute("aU",new ze(r,1)),h}var Su=class{constructor(){C(this,"parts",[]);C(this,"pending",null);C(this,"col",new ae)}piece(e){this.pending=[],e();let t=this.pending;this.pending=null;let n=t.some(i=>{i.computeBoundingBox();let r=i.boundingBox;for(let o of[r.min.x,r.max.x])for(let a of[r.min.z,r.max.z])for(let l of[r.min.y,r.max.y])if(yr(o,a,l))return!0;return!1});if(n)for(let i of t)i.dispose();else this.parts.push(...t);return!n}add(e,t,n,i,r,o=0,a=0,l=0,c){let h=e;e.index&&(h=e.toNonIndexed(),e.dispose()),a&&h.rotateY(a),h.translate(t,i,n);let u=h.getAttribute("position").count,f=new Float32Array(u*3),d=St(r);for(let g=0;g<u;g++){let y=l&&c?1+(c()-.5)*l:1;(g%3===0||!l)&&this.col.setRGB(d.x*y,d.y*y,d.z*y),f[g*3]=this.col.r,f[g*3+1]=this.col.g,f[g*3+2]=this.col.b}h.setAttribute("aCol",new Ie(f,3)),h.setAttribute("aGlow",new Ie(new Float32Array(u).fill(o),1)),h.getAttribute("aU")||h.setAttribute("aU",new Ie(new Float32Array(u),1)),h.deleteAttribute("uv"),h.getAttribute("normal")||h.computeVertexNormals(),(this.pending??this.parts).push(h)}geometry(){if(!this.parts.length)return null;let e=Ea(this.parts,!1);for(let t of this.parts)t.dispose();return e}},yn=(s,e,t)=>new nn(s,t,e).translate(0,t/2,0),tl=class{constructor(e){C(this,"keyDir",e);C(this,"group",new Rt);C(this,"groundMat");C(this,"team0",St(Dt[0]));C(this,"team1",St(Dt[1]));C(this,"built",[]);C(this,"cam",{value:new P});C(this,"time",{value:0});let t=new Ne(new Pn(12e4,12e4).rotateX(-Math.PI/2).translate(0,-6,0),new yt({vertexShader:Ub,fragmentShader:Nb,uniforms:{uA:{value:new P},uB:{value:new P},uApron:{value:new P},uFar:{value:new P},uPattern:{value:0},uSpill:{value:0},uRing:{value:0},uSun:{value:1},uDay:{value:0},uTeam0:{value:St(Dt[0])},uTeam1:{value:St(Dt[1])}}}));t.renderOrder=-1,this.groundMat=t.material,this.group.add(t)}setVenue(e){for(let i of this.built){this.group.remove(i);let r=i;r.geometry.dispose(),r.material.dispose()}this.built=[];let t=this.groundMat.uniforms;t.uA.value.copy(St(e.ground.a)),t.uB.value.copy(St(e.ground.b)),t.uApron.value.copy(St(e.ground.apron)),t.uFar.value.copy(St(e.ground.far)),t.uPattern.value=e.ground.pattern,t.uSpill.value=e.ground.spill,t.uRing.value=e.ground.ring,t.uSun.value=e.ground.sun??1,t.uDay.value=e.ground.day??0;let n=qb(e);if(n){let i=e.stands,r=new Ne(n,new yt({vertexShader:Fb,fragmentShader:Bb,uniforms:{uSeat:{value:St(i.seat)},uC0:{value:St(i.crowd[0])},uC1:{value:St(i.crowd[1])},uC2:{value:St(i.crowd[2])},uTeam0:{value:this.team0},uTeam1:{value:this.team1},uFascia:{value:St(i.fascia)},uStruct:{value:St(i.struct)},uLed0:{value:St(i.led[0])},uLed1:{value:St(i.led[1])},uFill:{value:i.fill},uTeamShare:{value:i.teamShare},uHue:{value:i.hue??0},uLit:{value:i.lit},uLedTeam:{value:i.ledTeam?1:0},uTifo:{value:i.tifo?1:0},uShow:{value:i.show??0},uPerim:{value:Tu},uTime:this.time,uCam:this.cam},side:Ut}));r.renderOrder=-1,this.add(r)}this.scenery(e)}update(e,t){this.cam.value.copy(e),this.time.value=t}add(e){this.built.push(e),this.group.add(e)}scenery(e){let t=e.props,n=Pb(e.decals*7919+17+e.name.length*131),i=new Su,r=[],o=St(t.lampColor),a=e.stands.layout,l=e.stands.from??nl,c=bp(e.stands.tiers),h=c[c.length-1][2],u=(p,b)=>Math.max(p-Ka,b-el,(p+b-_u)*Math.SQRT1_2),f=(p,b,x)=>{let v=Math.abs(p),S=Math.abs(b);if(v<ri+900+x&&S<Bn+bs+600+x||v+S<Ae.cornerSum+1500+x)return!1;let _=u(v,S);return a==="ring"&&_<h+x||a==="sides"&&v>Ka-x&&S<_u-Ka+x||a==="ends"&&_>-x&&_<h*Mu(S+x,l,e.stands.low)+x||t.arcades&&S>xp-x&&_<lo+wu+x?!1:S>Bn+bs+600||v>ri+900},d=p=>5600+1500*(p/5600)**2,g=p=>300+4200*(p/6e3)**2.4;if(t.trees>0){let p=new rr(1,1),b=0;for(let x=0;b<t.trees&&x<t.trees*40;x++){let v=(n()*2-1)*9e3,S=(n()*2-1)*12500;if(!f(v,S,350)||Math.abs(S)>12500||Math.hypot(v,S)>14e3||t.swoops&&Math.abs(Math.abs(v)-d(Math.abs(S)))<650&&g(Math.abs(S))<1800||t.towers&&Math.abs(Math.abs(v)-3600)<1200&&Math.abs(Math.abs(S)-8200)<1200||t.towers&&Math.abs(v)<2900&&Math.abs(S)>6400&&Math.abs(S)<10400)continue;let _=.8+n()*.6,T=t.treeColors[Math.floor(n()*t.treeColors.length)];i.piece(()=>{i.add(new ms(22*_,34*_,360*_,5).translate(0,180*_,0),v,S,0,"#3a2b24"),i.add(p.clone().scale(380*_,300*_,380*_),v,S,520*_,T,0,0,.22,n),i.add(p.clone().scale(260*_,220*_,260*_),v+160*_,S-120*_,700*_,T,0,0,.22,n)})&&b++}}if(t.lamps>0){let p=t.towers,b=[],x=t.lamps;for(let v=0;v<x;v++){let _=(v+.5)/x*Math.PI*2,T=Math.cos(_),E=Math.sin(_),M=Math.min((ri+700)/Math.max(Math.abs(T),.001),(Bn+bs+450)/Math.max(Math.abs(E),.001));b.push([T*M,E*M])}for(let[v,S]of b)p?i.piece(()=>{i.add(yn(110,110,220),v,S,0,"#4a4352"),i.add(yn(130,130,120),v,S,220,e.props.lampColor,2),i.add(new Mi(150,90,4).rotateY(Math.PI/4).translate(0,45,0),v,S,340,"#2a2432")})&&r.push([v,280,S,260]):i.piece(()=>{i.add(yn(28,28,520),v,S,0,"#252a33"),i.add(yn(80,80,40),v,S,520,e.props.lampColor,2)})&&r.push([v,540,S,220])}if(t.towers){let p=(b,x,v,S)=>i.piece(()=>{let _=0;i.add(yn(v*1.25,v*1.25,160),b,x,0,"#4a3c4c"),_=160;for(let T=0;T<S;T++){let E=v-T*(v*.17);i.add(yn(E,E,520),b,x,_,"#7a2a36",1),_+=520,i.add(new Mi(E*.95,320,4).rotateY(Math.PI/4).translate(0,160,0),b,x,_-40,"#33283c"),_+=140}i.add(new Mi(70,560,6).translate(0,280,0),b,x,_+120,"#d8b06a")});for(let b of[-1,1]){p(0,b*9300,1500,4);for(let x of[-1,1])p(x*3600,b*8200,1100,3)&&r.push([x*3600,300,b*7500,380])}}if(t.swoops){let p=new Ft,b=new P(0,0,1),x=new P;for(let v of[-1,1])i.piece(()=>{for(let _=0;_<48;_++){let T=-6e3+12e3*_/48,E=-6e3+12e3*(_+1)/48,M=[v*d(Math.abs(T)),T,g(Math.abs(T))],w=[v*d(Math.abs(E)),E,g(Math.abs(E))];x.set(w[0]-M[0],w[2]-M[2],w[1]-M[1]);let L=x.length()+6;p.setFromUnitVectors(b,x.normalize());let D=(M[0]+w[0])/2,O=(M[1]+w[1])/2,H=(M[2]+w[2])/2;i.add(new nn(420,150,L).applyQuaternion(p),D,O,H,"#f1f3f6");let X=Dt[O<0?0:1];i.add(new nn(300,40,L).applyQuaternion(p),D,O,H-100,X,2)}for(let _ of[-1400,1400])i.add(yn(120,120,g(Math.abs(_))),v*d(Math.abs(_)),_,0,"#dfe3e8")})}if(t.arcades){let p=b=>[lo-140,lo+wu+90].some(x=>yr(b.x+b.nx*x,b.y+b.ny*x,_p+230));for(let b of[-1,1]){let x=[],v=()=>{if(x.length>2){let{wall:S,roof:_}=Vb(x);i.add(S,0,0,0,"#cbb89a",3),i.add(_,0,0,0,"#a9532c",0,0,.12,n)}x=[]};for(let S of Mp(b,xp,140))p(S)?v():x.push(S);v()}}if(t.city){let p=[],b=["#7a5242","#8a6048","#666a76","#575e6e","#776e64","#4e5a6c","#8a7a68"],x=(S,_,T,E,M)=>{if(p.some(([O,H,X,q])=>Math.abs(O-S)<(X+T)/2+260&&Math.abs(H-_)<(q+E)/2+260))return;let w=b[Math.floor(n()*b.length)],L=n()<.5;i.piece(()=>{i.add(yn(T,E,M),S,_,0,w,4),L&&i.add(yn(T*.3,E*.3,260),S,_,M,"#3a3d44")})&&p.push([S,_,T,E])};for(let S of[-1,1]){let _=-4600;for(;_<4600;){let T=1300+n()*900,E=1500+n()*900,M=_+T/2,w=S*(ri+900+E/2),L=Math.abs(M)+T/2;L<6e3&&u(Math.abs(w)-E/2,L)>h*Mu(L,l)+50&&x(w,M,T,E,1800+n()*2600),_+=T+260}}for(let S=0;p.length<60&&S<4e3;S++){let _=(n()*2-1)*13e3,T=(n()*2-1)*15500,E=1100+n()*1600,M=1e3+n()*1500,w=Math.max(E,M)*.6;if(Math.hypot(_,T)>17500||!f(_,T,w+300)||_<-800&&Math.abs(T)>Bn-600&&u(Math.abs(_),Math.abs(T))<h+7e3)continue;let L=Math.min(1,Math.max(0,(u(Math.abs(_),Math.abs(T))-h)/5e3));x(_,T,E,M,2200+n()*2600+L*n()*6e3)}let v=(S,_,T)=>{i.piece(()=>{i.add(yn(150,150,7200),S,_,0,"#d1a12c"),i.add(yn(200,200,260),S,_,7200,"#2e3138"),i.add(new nn(5200,150,150).translate(1900,0,0),S,_,7530,"#d1a12c",0,T),i.add(new nn(400,260,260).translate(-1500,0,0),S,_,7400,"#555a62",0,T),i.add(new Mi(110,700,4).translate(0,350,0),S,_,7460,"#d1a12c")})&&r.push([S,8180,_,120])};v(-3400,11200,.6),v(4200,-11800,2.4)}let y=[];if(t.pillars){let p=(b,x)=>{let v=St(Dt[x<0?0:1]),S=[];for(let T=0;T<18;T++)S.push([b,120+T*340,x,400-T*8,v.x,v.y,v.z,Math.pow(1-T/18,1.2)]);if(S.some(([T,E,M])=>yr(T,M,E+300)))return;i.piece(()=>{i.add(yn(300,300,110),b,x,0,"#1b1f27"),i.add(yn(220,220,24),b,x,110,Dt[x<0?0:1],2)})&&y.push(...S)};for(let b of[-1,1]){for(let x of[-1,1])p(x*1550,b*(Bn+bs+330));p(ri+260,b*(Bn-600)),p(-(ri+260),b*(Bn-600))}}if(t.arms){let p=new Ft,b=new P(0,0,1),x=new P,v=(S,_)=>{let T=Math.hypot(S,_*.35),E=-S/T,M=-_*.35/T,w=520,L=1050,D=[[S,_,0],[S,_,L]];for(let K=1;K<=8;K++){let V=K/8*(Math.PI/2);D.push([S+E*w*(1-Math.cos(V)),_+M*w*(1-Math.cos(V)),L+w*Math.sin(V)])}let O=D[D.length-1],H=O[0]+E*160,X=O[1]+M*160;i.piece(()=>{for(let ie=0;ie<D.length-1;ie++){let[oe,we,ke]=D[ie],[Ke,Q,te]=D[ie+1];x.set(Ke-oe,te-ke,Q-we);let ve=x.length()+20;p.setFromUnitVectors(b,x.normalize()),i.add(new nn(70,70,ve).applyQuaternion(p),(oe+Ke)/2,(we+Q)/2,(ke+te)/2,"#3b4352")}let K=Math.atan2(M,E),V=.75;i.add(new nn(110,230,380).rotateZ(-V).rotateY(-K),H,X,O[2],"#1d222b"),i.add(new nn(20,200,340).rotateZ(-V).translate(62*Math.cos(V),-62*Math.sin(V),0).rotateY(-K),H,X,O[2],"#f6f9ff",2)})&&r.push([H+E*60,O[2]-40,X+M*60,760])};for(let S of[-1,1]){for(let _ of[-3400,-1150,1150,3400])v(S*(ri+680),_);for(let _ of[-1,1])v(S*3720,_*5150)}}if(t.canopy&&a==="ring"){let p=c[c.length-1][3],b=h,x=h-2600,v=[[x,p+900],[x,p+1120],[b+200,p+760],[b+200,p+560]],S=Eu(co(!1)[0],200),_=w=>v.some(([L,D])=>yr(w.x+w.nx*L,w.y+w.ny*L,D)),T=[],E=0,M=()=>{if(T.length>2){i.add(vp(T,v,!0),0,0,0,"#20252e"),i.add(vp(T,[[x-12,p+940],[x-12,p+990]],!1),0,0,0,"#ffffff",6);for(let w=0;w<T.length;w+=2){let L=T[w],D=L.x+L.nx*(x+180),O=L.y+L.ny*(x+180);i.add(yn(200,200,50),D,O,p+850,"#f6f9ff",2),E++%3===0&&r.push([D,p+800,O,700])}}T=[]};for(let w of S)_(w)?M():T.push(w);M()}let m=i.geometry();if(m){let p=e.light,b=new Ne(m,new yt({vertexShader:Hb,fragmentShader:kb,uniforms:{uSky:{value:St(p.sky)},uGround:{value:St(p.ground)},uKey:{value:St(p.key)},uKeyDir:{value:this.keyDir.clone()},uLit:{value:t.lit??.75},uTime:this.time,uTeam0:{value:this.team0},uTeam1:{value:this.team1},uCam:this.cam},side:Ut}));b.renderOrder=-1,this.add(b)}if(e.haze.k>0){let p=e.haze,b=St(p.colors[0]),x=St(p.colors[1]),v=[];for(let _ of co(!1))for(let T=0;T<_.length;T+=3)v.push([_[T].x+_[T].nx*2600,_[T].y+_[T].ny*2600]);let S=new Zt(v.length,{billboard:!0,floorFade:2600,order:4,cut:{glsl:ao,uniforms:{uCam:this.cam}}});S.begin();for(let[_,T]of v){let E=T<0?b:x,M=p.k*.12*(Math.abs(T)>el+2e3&&Math.abs(_)<3e3?.45:1);S.add(_,2800,T,4200,E.x*M,E.y*M,E.z*M)}S.end(),this.add(S.mesh)}if(e.haze.field>0){let p=St(e.haze.colors[0]),b=St(e.haze.colors[1]),x=new Zt(6,{billboard:!0,floorFade:900,order:4});x.begin();let v=e.haze.field*.1;for(let S of[-1,1]){let _=S<0?p:b;x.add(0,1500,S*3600,5200,_.x*v,_.y*v,_.z*v),x.add(0,1800,S*7600,4200,_.x*v*1.2,_.y*v*1.2,_.z*v*1.2)}x.end(),this.add(x.mesh)}if(y.length){let p=new Zt(y.length,{billboard:!0,floorFade:300,order:4,cut:{glsl:ao,uniforms:{uCam:this.cam}}});p.begin();for(let[b,x,v,S,_,T,E,M]of y)p.add(b,x,v,S,_*1*M,T*1*M,E*1*M);p.end(),this.add(p.mesh)}if(r.length){let p={glsl:ao,uniforms:{uCam:this.cam}},b=new Zt(r.length,{billboard:!0,floorFade:0,order:3,cut:p}),x=new Zt(r.length,{billboard:!1,order:1,cut:p});b.begin(),x.begin();for(let[v,S,_,T]of r)b.add(v,S,_,T,o.x*.55,o.y*.55,o.z*.55),x.add(v,2,_,T*3.2,o.x*.12,o.y*.12,o.z*.12);b.end(),x.end(),this.add(b.mesh),this.add(x.mesh)}}};var Xb=8e3,$b=15e3,wp=new P(-.45,1,-.3).normalize(),il=class{constructor(e,t){C(this,"canvas");C(this,"gl");C(this,"cars");C(this,"scene",new sr);C(this,"camera",new kt);C(this,"arena",new qa);C(this,"pads",new ja);C(this,"ball",new Xa);C(this,"fx",new Za);C(this,"blast",new Ja);C(this,"venue",new tl(wp));C(this,"hemi",new va("#dbe5ff","#0b1020",1.1));C(this,"key",new gs("#fff6ec",2.1));C(this,"rim",new gs("#7aa5ff",.7));C(this,"camPos",new P);C(this,"current",null);C(this,"w",1);C(this,"h",1);C(this,"warmedFor",null);C(this,"warming",null);this.canvas=e;let n=typeof devicePixelRatio=="number"&&devicePixelRatio>=1.5;this.gl=new ra({canvas:e,antialias:!n,alpha:!1,powerPreference:"high-performance"}),this.gl.setClearColor(fn.page,1),this.gl.outputColorSpace=Ct,this.gl.toneMapping=Jn;let i=this.scene;i.background=new ae(fn.page);let r=new ir(this.gl);i.environment=r.fromScene(new Fa,.04).texture,i.environmentIntensity=.55,r.dispose(),i.add(this.hemi),this.key.position.copy(wp).multiplyScalar(1e4),i.add(this.key),this.rim.position.set(6e3,3e3,5e3),i.add(this.rim),this.cars=new Na(t),i.add(this.venue.group,this.arena.group,this.pads.group,this.fx.group,this.ball.group,this.cars.group,this.blast.group);let o=this.camera;o.matrixAutoUpdate=!1,o.near=500,o.far=9e4,this.setArena(0)}dispose(){this.gl.dispose(),this.gl.forceContextLoss(),this.canvas.remove()}get version(){return this.cars.version+this.ball.version}setRecording(e){this.ball.setRecording(e),this.cars.setTeams(e.teams),this.blast.setRecording(e)}get ready(){return this.current!==null&&this.warmedFor===this.current}warmUp(){if(this.warming)return this.warming;let e=t=>new Promise(n=>setTimeout(n,t));return this.warming=(async()=>{for(await Promise.race([Promise.allSettled([this.cars.loaded,this.ball.loaded]),e(Xb)]);this.current&&this.warmedFor!==this.current;){let t=this.current,n=[this.blast.group,this.fx.group,this.ball.group].filter(i=>!i.visible);for(let i of n)i.visible=!0;this.cars.showAll(!0);try{await Promise.race([this.gl.compileAsync(this.scene,this.camera),e($b)]),this.gl.render(this.scene,this.camera)}catch{}finally{for(let i of n)i.visible=!1;this.cars.showAll(!1),this.warmedFor=t}}})().finally(()=>{this.warming=null}),this.warming}setArena(e){let t=Ba(e);if(t===this.current)return;this.current=t,this.arena.setVenue(t),this.venue.setVenue(t);let n=t.light;this.hemi.color.set(n.sky),this.hemi.groundColor.set(n.ground),this.hemi.intensity=n.hemi,this.key.color.set(n.key),this.key.intensity=n.keyI,this.rim.color.set(n.rim),this.rim.intensity=n.rimI,this.scene.environmentIntensity=n.env,this.scene.background.set(t.ground.far),this.gl.setClearColor(t.ground.far,1)}resize(e,t,n){this.w=e,this.h=t,this.gl.setPixelRatio(n),this.gl.setSize(e,t,!1),this.fx.setPixelScale(t*n/2),this.blast.setPixelScale(t*n/2)}syncCamera(e){let t=this.camera;t.matrix.set(e.rx,e.ux,-e.fx,e.px,e.rz,e.uz,-e.fz,e.pz,e.ry,e.uy,-e.fy,e.py,0,0,0,1),t.matrixWorldNeedsUpdate=!0,this.camPos.set(e.px,e.pz,e.py);let n=this.w,i=this.h,r=e.focal,o=t.near,a=t.far;t.projectionMatrix.set(2*r/n,0,(n-2*e.cx)/n,0,0,2*r/i,(2*e.cy-i)/i,0,0,0,-(a+o)/(a-o),-2*a*o/(a-o),0,0,-1,0),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}render(e,t){this.syncCamera(e),this.arena.setFlash(t.flashTeam,t.flash),this.venue.update(this.camPos,t.time);let n=t.d;if(t.rec){this.pads.update(t.rec,t.ft,t.time,t.padSize,t.reduced);let i=t.goal!==null&&t.time-t.goal.t>.03;this.ball.group.visible=!i,this.ball.update(n[0],n[1],n[2]+t.ballLift,t.ballSize,t.ft),this.cars.update(n,t.time,t.carSize,t.carLift,t.reduced),this.fx.group.visible=!0,this.fx.hideBall=i,this.fx.update(t.rec,t.frame,t.time,n,this.camPos,t.carSize,t.carLift,t.ballSize,t.ballLift),this.blast.update(t.rec,t.goal&&t.time-t.goal.t<=pu?t.goal:null,t.time,this.camPos,t.reduced)}else this.pads.update(null,0,t.time,t.padSize,t.reduced),this.ball.group.visible=!1,this.fx.group.visible=!1,this.blast.group.visible=!1;this.gl.render(this.scene,this.camera)}};var ho={touch:2,center:10,clear:20,shot:10,save:50,epicSave:75,assist:50,goal:100,aerialGoal:20,longGoal:20,overtimeGoal:25,hatTrick:25,playmaker:25,savior:25,extermination:20},Yb=.4,Qb=1300,Zb=1500,Jb=900,jb=Ae.backY-2500,Kb=1500,e_=750,t_=300,n_=5600,Au=s=>s<3?0:1,i_=s=>s===0?1:-1;function sl(s,e){let n=Math.max(0,Math.min(s.frames-1,Math.round(e*s.hz)))*51;return[s.data[n],s.data[n+1]]}function rl(s){let e=[],t=u=>u!==void 0&&u>=0&&u<6,n=new Float64Array(6).fill(-9),i=Array.from({length:6},()=>({t:-9,z:0,x:0,y:0})),r=new Set,o=new Int32Array(6),a=new Int32Array(6),l=new Int32Array(6),c=new Int32Array(6),h=!1;for(let u of s.events)u.type==="save"&&t(u.car)&&r.add(`${u.car}:${Math.round(u.t*60)}`);for(let u of s.events){if(u.type==="overtime"&&(h=!0),!t(u.car))continue;let f=u.car,d=Au(f),g=i_(d),y=(m,p)=>e.push({t:u.t,car:f,team:d,kind:m,points:m==="demo"?0:ho[m],...p});if(u.type==="touch"){let m=u.x??sl(s,u.t)[0],p=u.y??sl(s,u.t)[1];if(i[f]={t:u.t,z:u.z??0,x:m,y:p},u.t-n[f]>=Yb&&(n[f]=u.t,y("touch")),r.has(`${f}:${Math.round(u.t*60)}`))continue;let[b,x]=sl(s,u.t+.9);p*g>Qb&&Math.abs(m)>Zb&&Math.abs(b)<Math.abs(m)-Jb&&x*g>0?y("center"):p*g<-jb&&x*g>p*g+Kb&&y("clear")}else if(u.type==="shot")y("shot");else if(u.type==="save"){let m=u.y??sl(s,u.t)[1],p=Ae.backY+m*g<e_&&Math.abs(u.x??0)<Ae.goalHalfW+300;y(p?"epicSave":"save"),l[f]++,l[f]===3&&y("savior")}else if(u.type==="goal"){y("goal",t(u.other)&&u.other!==f?{other:u.other}:void 0),o[f]++;let m=i[f];if(u.t-m.t<4&&(m.z>t_?y("aerialGoal"):Math.hypot(m.x,m.y-g*Ae.backY)>n_&&y("longGoal")),h&&y("overtimeGoal"),o[f]===3&&y("hatTrick"),t(u.other)&&u.other!==f&&Au(u.other)===d){let p=u.other;e.push({t:u.t,car:p,team:d,kind:"assist",points:ho.assist}),a[p]++,a[p]===3&&e.push({t:u.t,car:p,team:d,kind:"playmaker",points:ho.playmaker})}}else u.type==="demo"&&(y("demo",t(u.other)?{other:u.other}:void 0),c[f]++,c[f]===7&&y("extermination"))}return e}function Sp(s,e=1/0){let t=[];for(let a=0;a<6;a++)t.push({car:a,team:Au(a),roster:a%3,score:0,goals:0,assists:0,saves:0,shots:0,demos:0,touches:0,clears:0,centers:0,epicSaves:0});for(let a of s){if(a.t>e)break;let l=t[a.car];switch(l.score+=a.points,a.kind){case"touch":l.touches++;break;case"center":l.centers++;break;case"clear":l.clears++;break;case"shot":l.shots++;break;case"save":l.saves++;break;case"epicSave":l.saves++,l.epicSaves++;break;case"goal":l.goals++;break;case"assist":l.assists++;break;case"demo":l.demos++;break;default:break}}let n=()=>({score:0,goals:0,assists:0,saves:0,shots:0,demos:0,touches:0,possession:.5}),i=[n(),n()];for(let a of t){a.shots<a.goals&&(a.score+=(a.goals-a.shots)*ho.shot,a.shots=a.goals);let l=i[a.team];l.score+=a.score,l.goals+=a.goals,l.assists+=a.assists,l.saves+=a.saves,l.shots+=a.shots,l.demos+=a.demos,l.touches+=a.touches}let r=i[0].touches+i[1].touches;r&&(i[0].possession=i[0].touches/r,i[1].possession=i[1].touches/r);let o=-1;if(i[0].goals!==i[1].goals){let a=i[0].goals>i[1].goals?0:1;for(let l of t){if(l.team!==a)continue;let c=o<0?null:t[o];(!c||l.score>c.score||l.score===c.score&&l.goals>c.goals)&&(o=l.car)}}return{players:t,teams:i,mvp:o}}function Tp(s){let e=[];for(let t of s)t.kind!=="goal"&&t.kind!=="shot"&&t.kind!=="save"&&t.kind!=="epicSave"&&t.kind!=="demo"||t.kind==="shot"&&s.some(n=>n.kind==="goal"&&n.car===t.car&&n.t>=t.t&&n.t-t.t<2.5)||e.push({t:t.t,kind:t.kind,team:t.team,car:t.car,...t.other!==void 0?{other:t.other}:{}});return e}var Ep="mv-hud-style",s_=`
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
.mv-count { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%);
  font-family: var(--mv-display, "Barlow Condensed", "Arial Narrow", sans-serif); font-weight: 700; font-size: clamp(44px, 17cqmin, 130px); line-height: 1;
  color: #e9eef8; font-variant-numeric: tabular-nums; }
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
.mv-hud.no-board .mv-board { display: none; }
.mv-hud.no-board .mv-feed { top: clamp(6px, 1.6cqmin, 14px); }
.mv-hud [hidden] { display: none !important; }
/* Portrait stage: the near goal sits at the bottom, so the band goes higher. */
@container (max-aspect-ratio: 1 / 1) { .mv-goal { bottom: auto; top: 36%; } .mv-count { top: 34%; } }
@container (max-width: 420px) { .mv-feed { max-width: 62%; } }
@media (prefers-reduced-motion: reduce) { .mv-goal, .mv-item { transition: none; } }
`,_s=["#3d7dff","#ff6a1a"],Ap=["#7aa5ff","#ff6a1a"];function Bt(s,e,t){let n=document.createElement(s);return e&&(n.className=e),t.appendChild(n),n}function r_(s){if(s<0){let t=Math.floor(-s);return`+${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}let e=Math.ceil(s-1e-4);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var Ru={goal:"Goal",shot:"Shot",save:"Save",epicSave:"Epic save",demo:"Demo",replay:"Replay",assist:s=>`assist ${s}`},Rp=4.2,o_=3,ol=class{constructor(e,t=!0,n){C(this,"root");C(this,"words",Ru);C(this,"replay");C(this,"replayWord");C(this,"feedBox");C(this,"feed",[]);C(this,"names",[]);C(this,"lastReplay",-2);C(this,"feedKey","");C(this,"tagA");C(this,"tagB");C(this,"scoreA");C(this,"scoreB");C(this,"clock");C(this,"count");C(this,"goal");C(this,"goalWord");C(this,"goalTick");C(this,"goalName");C(this,"goalAssist");C(this,"lastA",-1);C(this,"lastB",-1);C(this,"lastClock",Number.NaN);C(this,"lastCount",-1);C(this,"lastGoal",null);if(!document.getElementById(Ep)){let h=document.createElement("style");h.id=Ep,h.textContent=s_,document.head.appendChild(h)}getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.root=Bt("div",t?"mv-hud":"mv-hud no-board",e),n?.text&&this.root.style.setProperty("--mv-text",n.text),n?.display&&this.root.style.setProperty("--mv-display",n.display),this.root.setAttribute("aria-hidden","true");let i=Bt("div","mv-board",this.root),r=Bt("div","mv-tag",i);Bt("i","",r).style.background=_s[0],this.tagA=Bt("span","",r),this.scoreA=Bt("div","mv-score",i),this.scoreA.style.background=_s[0],this.clock=Bt("div","mv-clock",i),this.scoreB=Bt("div","mv-score",i),this.scoreB.style.background=_s[1];let o=Bt("div","mv-tag",i);this.tagB=Bt("span","",o),Bt("i","",o).style.background=_s[1],this.count=Bt("div","mv-count",this.root),this.count.hidden=!0,this.goal=Bt("div","mv-goal",this.root),this.goalWord=Bt("b","",this.goal),this.goalWord.textContent="Goal";let a=Bt("span","",this.goal);this.goalTick=Bt("i","",a),this.goalName=Bt("span","",a),this.goalAssist=Bt("em","",a),this.replay=Bt("div","mv-replay",this.root),this.replay.hidden=!0;let l=document.createElementNS("http://www.w3.org/2000/svg","svg");l.setAttribute("viewBox","0 0 24 24");let c=document.createElementNS("http://www.w3.org/2000/svg","path");c.setAttribute("d","M11.5 5.5v13L2 12zM22 5.5v13L12.5 12z"),l.appendChild(c),this.replay.appendChild(l),this.replayWord=Bt("span","",this.replay),this.replayWord.textContent=this.words.replay,this.feedBox=Bt("div","mv-feed",this.root)}setWords(e){this.words=e,this.goalWord.textContent=e.goal,this.replayWord.textContent=e.replay,this.feedKey="",this.lastGoal=null}setFeed(e){this.feed=Tp(rl(e)),this.names=[];for(let t=0;t<6;t++)this.names.push(e.teams[t<3?0:1].players[t%3]?.name??"");this.feedKey=""}drawFeed(e,t){let n=this.feed.length;for(;n>0&&this.feed[n-1].t>e;)n--;let i=n;for(;i>0&&n-i<o_&&e-this.feed[i-1].t<Rp;)i--;let r=t?`${i}:${n}`:"";if(r!==this.feedKey&&(this.feedKey=r,this.feedBox.textContent="",t))for(let a=i;a<n;a++)this.feedBox.appendChild(this.item(this.feed[a]));if(!t)return;let o=this.feedBox.children;for(let a=0;a<o.length;a++){let l=e-this.feed[i+a].t;o[a].style.opacity=l>Rp-.6?"0":"1"}}item(e){let t=this.words,n=document.createElement("div");n.className="mv-item",n.style.setProperty("--mv-team",Ap[e.team]);let i=document.createElement("i");i.style.background=_s[e.team],n.appendChild(i);let r=document.createElement("b");r.textContent=e.kind==="goal"?t.goal:e.kind==="shot"?t.shot:e.kind==="save"?t.save:e.kind==="epicSave"?t.epicSave:t.demo,n.appendChild(r);let o=document.createElement("span");if(o.textContent=this.names[e.car]??"",n.appendChild(o),e.kind==="demo"&&e.other!==void 0){let a=document.createElement("em");a.textContent=`> ${this.names[e.other]??""}`,n.appendChild(a)}return n}setRecording(e){this.tagA.textContent=e.teams[0].tag,this.tagB.textContent=e.teams[1].tag,this.lastA=this.lastB=this.lastCount=-1,this.lastClock=Number.NaN,this.lastGoal=null,this.goal.classList.remove("on"),this.setFeed(e)}update(e,t,n,i,r,o,a,l=-1,c=0){l!==this.lastReplay&&(this.lastReplay=l,this.replay.hidden=l<0,l>=0&&this.replay.style.setProperty("--mv-team",_s[l])),this.drawFeed(c,l<0&&t!==0),i!==this.lastA&&(this.lastA=i,this.scoreA.textContent=String(i)),r!==this.lastB&&(this.lastB=r,this.scoreB.textContent=String(r));let h=t===3&&n>=0?0:n<0?-1-Math.floor(-n):Math.ceil(n-1e-4);h!==this.lastClock&&(this.lastClock=h,this.clock.textContent=h===0?"0:00":r_(n));let u=o>0?Math.min(3,Math.ceil(o-.001)):0;if(u!==this.lastCount&&(this.lastCount=u,this.count.hidden=u<=0,u>0&&(this.count.textContent=String(u))),a!==this.lastGoal)if(this.lastGoal=a,a){let f=a.team??0;this.goal.style.setProperty("--mv-team",Ap[f]),this.goalTick.style.background=_s[f];let d=a.car!==void 0?e.teams[f].players[a.car%3]?.name??"":"";this.goalName.textContent=d||e.teams[f].name;let g=a.other!==void 0?e.teams[f].players[a.other%3]?.name??"":"";this.goalAssist.textContent=g?this.words.assist(g):"",this.goal.classList.add("on")}else this.goal.classList.remove("on")}};var Cu=Math.PI/180,Ki={from:1.8,end:0,back:3.6,after:.55,fade:.18,min:1.5},Lp=11,l_=.35,c_=.09,h_=560,Ip=Ae.ballR,al=class{constructor(e,t={}){C(this,"canvas");C(this,"ctx");C(this,"cam",new mo);C(this,"world");C(this,"hud");C(this,"sample",gu());C(this,"live",gu());C(this,"replays",new Float64Array(0));C(this,"replayK",-1);C(this,"rec",null);C(this,"mode","broadcast");C(this,"bottom",0);C(this,"w",0);C(this,"h",0);C(this,"dpr",1);C(this,"reduced",!1);C(this,"maxDpr");C(this,"fontText");C(this,"fontDisplay");C(this,"mq",null);C(this,"onMq",e=>{this.reduced=e.matches,this.dirty=!0});C(this,"tx",0);C(this,"ty",0);C(this,"tz",0);C(this,"carSize",1);C(this,"ballSize",1);C(this,"padSize",1);C(this,"lastTime",NaN);C(this,"lastVersion",-1);C(this,"dirty",!0);C(this,"arena");C(this,"tmp3",new Float32Array(3));C(this,"evBall",new Float32Array(3));C(this,"evBallFn",e=>(this.rec&&xu(this.rec,e,this.evBall),this.evBall));C(this,"tagX",new Float32Array(6));C(this,"tagY",new Float32Array(6));C(this,"tagOn",new Uint8Array(6));C(this,"carPxH",new Float32Array(6));C(this,"placed",new Float32Array(28));C(this,"tagSide",new Int8Array(6));C(this,"tagWant",new Int8Array(6));C(this,"tagWait",new Float32Array(6));C(this,"tagOff",new Float32Array(6).fill(NaN));C(this,"tagWall",-1);C(this,"tagTime",-1);C(this,"ballSX",-1e4);C(this,"ballSY",-1e4);C(this,"ballSR",0);C(this,"nextPlay",new Int32Array(0));C(this,"goals",[]);C(this,"names",[]);C(this,"labels",["","","","","",""]);C(this,"nameW",new Float32Array(6));C(this,"nameFont","");this.canvas=e;let n=e.getContext("2d",{alpha:!0});if(!n)throw new Error("Canvas 2D is not available");this.ctx=n;let i=document.createElement("canvas");i.className=e.className,i.setAttribute("aria-hidden","true"),e.parentElement?.insertBefore(i,e),this.world=new il(i,t.car??"lite"),this.arena=t.arena,t.arena!==void 0&&this.world.setArena(t.arena),this.maxDpr=t.maxDpr??2,this.fontText=t.fonts?.text??"Barlow, system-ui, sans-serif",this.fontDisplay=t.fonts?.display??null,this.hud=new ol(e.parentElement??document.body,t.board??!0,t.fonts);let r=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;r&&(this.mq=r,this.reduced=r.matches,r.addEventListener("change",this.onMq)),typeof document<"u"&&document.fonts&&document.fonts.ready.then(()=>this.measureNames()).catch(()=>{}),this.resize(),this.world.warmUp().then(()=>{this.dirty=!0})}get ready(){return this.world.ready}setRecording(e){if(this.rec=e,this.arena===void 0){let i=0;for(let r of e.teams[0].name+"|"+e.teams[1].name)i=i*31+r.charCodeAt(0)|0;this.world.setArena(Math.abs(i)),this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}let t=new Int32Array(e.frames),n=-1;for(let i=e.frames-1;i>=0;i--)e.phase[i]===1&&(n=i),t[i]=n;this.nextPlay=t,this.goals=e.events.filter(i=>i.type==="goal"),this.replays=(()=>{let q=rdReplays_(e,this.goals,{"slow":0.25,"slowBefore":0.3,"slowAfter":0.4,"ramp":0.3,"back":5,"touchLead":2,"maxBack":7.5,"wallMin":8,"wallMax":10,"wallAt":1.5});this.rwarp=q.w;return q.r})(),this.segStart=rdSeg_(e),this.names=[];for(let i=0;i<6;i++)this.names.push(e.teams[i<3?0:1].players[i%3]?.name??"");this.measureNames(),this.world.setRecording(e),this.dirty=!0,this.hud.setRecording(e)}setWords(e){this.hud.setWords({...Ru,...e})}dispose(){this.mq?.removeEventListener("change",this.onMq),this.world.dispose(),this.hud.root.remove(),this.rec=null}setCamera(e){this.mode=e,this.dirty=!0}get camera(){return this.mode}setBottomTeam(e){this.bottom=e,this.dirty=!0}get bottomTeam(){return this.bottom}resize(){this.dirty=!0;let e=this.canvas.getBoundingClientRect();this.w=Math.max(1,e.width),this.h=Math.max(1,e.height),this.dpr=Math.min(this.maxDpr,typeof devicePixelRatio=="number"&&devicePixelRatio||1);let t=Math.round(this.w*this.dpr),n=Math.round(this.h*this.dpr);this.canvas.width!==t&&(this.canvas.width=t),this.canvas.height!==n&&(this.canvas.height=n),this.world.resize(this.w,this.h,this.dpr),this.measureNames()}setArena(e){this.arena=e,this.world.setArena(e),this.dirty=!0,this.world.ready||this.world.warmUp().then(()=>{this.dirty=!0})}get carModel(){return{model:this.world.cars.model,triangles:this.world.cars.triangles}}profile(e,t=120){let n=this.world.gl.getContext();n.finish();let i=performance.now();for(let r=0;r<t;r++)this.draw(e+r/600);return n.finish(),(performance.now()-i)/t}get compact(){return this.w<h_}measureNames(){let e=this.compact;this.nameFont=this.fontDisplay?`600 ${e?11:Lp+1}px ${this.fontDisplay}`:e?'600 11px "Barlow Condensed", "Arial Narrow", sans-serif':`500 ${Lp}px ${this.fontText}`,this.ctx.font=this.nameFont;for(let t=0;t<6;t++){let n=this.names[t]??"";this.labels[t]=e?n.slice(0,3).toUpperCase():n,this.nameW[t]=this.labels[t]?this.ctx.measureText(this.labels[t]).width:0}}followBall(e,t){let n=0,i=0,r=0;if(e){let o=this.tmp3,a=0,s0=this.segAt(e,t);for(let l=0;l<16;l++){let c=Math.exp(-l*.2/.8),q=t-l*.2;q<s0&&(q=s0),xu(e,q,o),n+=o[0]*c,i+=o[1]*c,r+=o[2]*c,a+=c}n/=a,i/=a,r/=a}this.tmp3[0]=n,this.tmp3[1]=i,this.tmp3[2]=r}placeCamera(e,t){let n=this.cam,i=this.w/this.h,r=this.w,o=this.h,a=this.bottom===0?1:-1;if(this.tz=0,this.mode==="tactical"||this.mode==="tactical-vertical"){if(this.tx=0,this.ty=0,this.mode==="tactical"){let T=Math.max(4720,6420/i);n.set(0,0,17e3,0,0,0,1,0,0,2*Math.atan(T/17e3),r,o)}else{let T=Math.max(6420,4720/i);n.set(0,0,17e3,0,0,0,0,a,0,2*Math.atan(T/17e3),r,o)}return}if(this.replayK>=0&&this.replayCam(e,t))return;this.followBall(e,t);let l=this.tmp3[0],c=this.tmp3[1],h=this.tmp3[2];if(this.mode==="vertical"){let _=c*a,T=3600,E=_>T?T:_<-T?-T:_,M=Math.abs(E)/T,w=M*M*(3-2*M),L=E*.3;this.tx=l*.12,this.ty=a*L,this.tz=Math.min(1200,h)*.1;let D=54*Cu,O=3e4-3e3*w,H=this.ty-a*O*Math.cos(D),X=this.tz+O*Math.sin(D),K=4350/O/Math.min(i,1.2);n.set(this.tx,H,X,this.tx,this.ty,this.tz,0,0,1,2*Math.atan(K),r,o),n.cy+=o*.035;return}let u=3600;c=c>u?u:c<-u?-u:c;let f=Math.min(1,Math.abs(c)/u),d=Math.max(.35,Math.min(1,(r-300)/800)),g=f*f*(3-2*f)*d;this.tx=350-400*g+l*.08,this.ty=c*.78*Math.max(.45,d),this.tz=Math.min(1200,h)*.1;let y=28500-3200*g,m=33*Cu,p=this.tx-y*Math.cos(m),b=this.ty*.92,x=this.tz+y*Math.sin(m)+Math.min(900,h)*.2,v=14.6*Cu,S=i<16/9?16/9/i:1;n.set(p,b,x,this.tx,this.ty,this.tz,0,0,1,2*Math.atan(Math.tan(v/2)*S),r,o)}sizeFactors(){let e=this.cam,t=.05;e.project(this.tx,this.ty,0)&&(t=e.scale);let i=15+.0075*Math.max(this.w,this.h),r=iu*t,o=i/r;o=o<1?1:o>3.4?3.4:o,this.carSize=o,this.ballSize=1+(o-1)*.72,this.padSize=1+(o-1)*.62}segAt(e,t){let s=this.segStart;if(!s||!s.length)return 0;let f=Math.floor(t*e.hz);f=f<0?0:f>=s.length?s.length-1:f;return s[f]}replayAt(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n]&&e<t[n+1])return n;return-1}rateAt(e,sp){if(this.reduced)return sp;let n=this.replayAt(e);if(n<0)return sp;let t=this.replays;return(t[n+1]-t[n])/(t[n+5]*Math.min(1,1.5/sp))}sinceReplay(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n+1]&&e<t[n+1]+.6)return e-t[n+1];return-1}replayCam(e,t){let g=this.rgoal;if(!g||!e)return!1;let n=this.cam,W=this.w,H=this.h,asp=W/H,o=this.tmp3,s0=this.segAt(e,t),bx=0,by=0,bz=0,a=0;for(let l=0;l<10;l++){let c=Math.exp(-l*.06/.18),q=t-l*.06;q<s0&&(q=s0),xu(e,q,o),bx+=o[0]*c,by+=o[1]*c,bz+=o[2]*c,a+=c}bx/=a,by/=a,bz/=a;let sg=g.y!==void 0?g.y>=0?1:-1:(g.team??0)===0?1:-1,gy=sg*Ae.backY,ny=sg*(Ae.backY+Ae.goalDepth+600),dx=bx,dy=by-ny,dl=Math.hypot(dx,dy)||1;dx/=dl,dy/=dl;let ax=dx*.5,ay=dy*.5-sg,al2=Math.hypot(ax,ay)||1;ax/=al2,ay/=al2;let far=Math.min(1,dl/5200),dist=(2650+1700*far)*(asp<1?.78:1),cx=bx+ax*dist-bx*.18,cy=by+ay*dist,cz=980+bz*0.75+420*far;cx=cx>3650?3650:cx<-3650?-3650:cx,cy=cy>4850?4850:cy<-4850?-4850:cy,cz=cz>1950?1950:cz;let k=.32+.1*(1-far),tx=bx+(0-bx)*k,ty=by+(gy-by)*k,tz=bz*.65+280*.35;this.tx=bx,this.ty=by,this.tz=0;let fv=46*Cu,S=asp<16/9?Math.pow(16/9/asp,.5):1,fh=Math.atan(Math.tan(fv/2)*S),hx=tx-cx,hy=ty-cy,h=Math.hypot(hx,hy)||1,p=Math.atan2(cz-tz,h),ux=hx/h,uy=hy/h,dw=Math.abs(uy)>.02?(gy-cy)/uy:1e5;Math.abs(ux)>.02&&(dw=Math.min(dw,((ux>0?Ae.sideX:-Ae.sideX)-cx)/ux));dw<1&&(dw=1);let pm=fh-Math.atan((950-cz)/dw),eb=Math.atan2(bz-cz,Math.hypot(bx-cx,by-cy)||1),px=fh-eb-0.09;p<pm&&(p=pm),p>px&&(p=px),tz=cz-h*Math.tan(p);n.set(cx,cy,cz,tx,ty,tz,0,0,1,2*fh,W,H);return!0}worldTime(e){if(this.replayK=-1,this.rgoal=null,this.reduced)return e;let n=this.replayAt(e);if(n<0)return e;let t=this.replays,i=(e-t[n])/(t[n+1]-t[n]);this.replayK=i,this.rgoal=this.goals[t[n+7]]??null;let T=this.rwarp[t[n+6]],x=i*(T.length-1),j=Math.floor(x);if(j>=T.length-1)return T[T.length-1];return T[j]+(T[j+1]-T[j])*(x-j)}get inReplay(){return this.replayK>=0}draw(e){if(!this.world.ready)return;let t=this.world.version;if(e===this.lastTime&&!this.dirty&&t===this.lastVersion)return;this.lastTime=e,this.lastVersion=t,this.dirty=!1;let n=this.ctx,i=this.rec,r=this.dpr,o=e;e=this.worldTime(o);let a=this.replayK;this.placeCamera(i,e),this.sizeFactors();let l=this.cam,c=this.sample;i&&yu(i,e,c);let h=a>=0&&i?yu(i,o,this.live):c,u=c.data,f=this.carSize,d=this.ballSize,g=su*(f-1),y=Ip*(d-1),m=i?this.lastGoalBefore(e):null,p=m!==null&&c.phase===2&&!this.reduced;if(this.world.render(l,{rec:i,d:u,frame:c.frame,ft:i?ro(i,e):0,time:e,carSize:f,carLift:g,ballSize:d,ballLift:y,padSize:this.padSize,reduced:this.reduced,flashTeam:p&&m?m.team??0:-1,flash:p&&m?Math.max(0,1-(e-m.t)/.9):0,goal:p?m:null}),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.canvas.width,this.canvas.height),n.setTransform(r,0,0,r,0,0),n.globalAlpha=1,!i)return;let b=u[0],x=u[1],v=u[2];if(this.mode==="tactical"||this.mode==="tactical-vertical"){n.lineWidth=1.5;for(let E=0;E<6;E++){let M=3+E*8;(u[M+7]|0)&4||(n.strokeStyle=Dt[E<3?0:1],n.beginPath(),Vu(n,l,u[M],u[M+1],0,150*f,3),n.stroke())}}this.ballSX=-1e4,this.ballSY=-1e4,this.ballSR=0,l.project(b,x,v+y)&&(this.ballSX=l.sx,this.ballSY=l.sy,this.ballSR=Math.max(2,Ip*d*l.scale));for(let E=0;E<6;E++){this.tagOn[E]=0;let M=3+E*8;(u[M+7]|0)&4||l.project(u[M],u[M+1],u[M+2]+g+70*f)&&(this.tagOn[E]=1,this.tagX[E]=l.sx,this.tagY[E]=l.sy,this.carPxH[E]=Math.min(60,Math.max(6,l.scale*150*f)))}if(zu(n,l,i,e,this.reduced,this.evBallFn,d),this.compact&&this.pickNearest(i,c.frame),this.drawTags(u,e),a>=0){let E=this.replayWindowLength(o),M=Math.min(a,1-a)*E;M<Ki.fade&&(n.globalAlpha=.9*(1-M/Ki.fade),n.fillStyle=fn.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}else if(!this.reduced){let q=this.sinceReplay(o),F=Ki.fade*1.6;q>=0&&q<F&&(n.globalAlpha=.9*(1-q/F),n.fillStyle=fn.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}let S=-1;if(h.phase===0){let E=this.nextPlay[h.frame];E>=0&&(S=(E-ro(i,o))/i.hz)}let _=a>=0?this.lastGoalBefore(o):m,T=a<0&&_&&o-_.t<=2.5?_:null;this.hud.update(i,h.phase,h.clock,h.blue,h.orange,S,T,a>=0&&_?_.team??0:-1,o)}pickNearest(e,t){let n=e.data,i=-1,r=-1,o=1/0,a=1/0;for(let l=0;l<6;l++){if(!this.tagOn[l])continue;let c=0;for(let h=0;h<3;h++){let f=(t-h*6<0?0:t-h*6)*51,d=f+3+l*8,g=n[d]-n[f],y=n[d+1]-n[f+1];c+=Math.sqrt(g*g+y*y)}l<3?c<o&&(o=c,i=l):c<a&&(a=c,r=l)}for(let l=0;l<6;l++)l!==i&&l!==r&&(this.tagOn[l]=0)}drawTags(e,t){let n=this.ctx,i=this.compact;n.font=this.nameFont,n.textBaseline="alphabetic",n.textAlign="left";let r=11,o=i?2:3,a=i?3:4,l=i?3:4,c=r+9,h=this.placed,u=typeof performance<"u"?performance.now()/1e3:t,f=this.tagWall<0?0:Math.min(.25,Math.max(0,u-this.tagWall)),d=this.tagTime<0||t<this.tagTime-.05||t-this.tagTime>1.5;this.tagWall=u,this.tagTime=t;let g=this.reduced||f===0?1:1-Math.exp(-f/c_);h[0]=this.ballSX-this.ballSR-2,h[1]=this.ballSY-this.ballSR-2,h[2]=this.ballSX+this.ballSR+2,h[3]=this.ballSY+this.ballSR+2;let y=1,m=(p,b,x)=>{let v=x-r-1,S=v+c;for(let _=0;_<y;_++)if(p<h[_*4+2]&&b>h[_*4]&&v<h[_*4+3]&&S>h[_*4+1])return _;return-1};for(let p=0;p<6;p++){if(!this.tagOn[p]){this.tagOff[p]=NaN;continue}let b=p<3?0:1,x=Math.max(o+a+this.nameW[p],i?26:0),v=Math.round(this.tagX[p]-x/2),S=v-l,_=v+x+l,T=this.tagY[p],E=T-8,M=T+this.carPxH[p]+r+4,w=m(S,_,E),L=w<0?-1:m(S,_,M),D=L>=0?h[L*4+1]-2-9:E,O=w<0?0:L<0?1:2;if(d||Number.isNaN(this.tagOff[p]))this.tagSide[p]=O,this.tagWait[p]=0;else{let V=this.tagSide[p],oe=(V===0?w<0:V===1?m(S,_,M)<0:O===2)&&!(V!==0&&w<0)?V:O;oe===V?this.tagWait[p]=0:(this.tagWant[p]!==oe&&(this.tagWant[p]=oe,this.tagWait[p]=0),this.tagWait[p]+=f,this.tagWait[p]>=l_&&(this.tagSide[p]=oe,this.tagWait[p]=0))}let H=(this.tagSide[p]===0?E:this.tagSide[p]===1?M:D)-T;this.tagOff[p]=Number.isNaN(this.tagOff[p])||d?H:this.tagOff[p]+(H-this.tagOff[p])*g;let X=Math.round(T+this.tagOff[p]);h[y*4]=S,h[y*4+1]=X-r-1,h[y*4+2]=_,h[y*4+3]=X-r-1+c,y++,n.globalAlpha=.7,n.fillStyle=fn.page,n.fillRect(v-l,X-r-1,x+l*2,r+9),n.globalAlpha=1,n.fillStyle=Dt[b],n.fillRect(v,X-r+2,o,r-1),n.fillStyle=fn.text,n.fillText(this.labels[p],v+o+a,X);let q=e[3+p*8+6],K=q<=0?0:q>=100?1:q/100;n.fillStyle=fn.hairStrong,n.fillRect(v,X+3,x,2),n.fillStyle=fn.amber,n.fillRect(v,X+3,x*K,2)}}replayWindowLength(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n]&&e<t[n+1])return t[n+1]-t[n];return 1}lastGoalBefore(e){let t=this.goals,n=ul(t,e+1e-6)-1;return n>=0?t[n]:null}};function rdReplays_(s,e,R){let t=[],w=[];for(let gi=0;gi<e.length;gi++){let n=e[gi],i=Math.max(0,Math.min(s.frames-1,Math.ceil(n.t*s.hz)));for(;i<s.frames&&s.phase[i]===2;)i++;if(i>=s.frames||s.phase[i]!==0&&s.phase[i]!==3)continue;let r=n.t+Ki.from,o=i/s.hz;if(s.phase[i]===3)for(let v of s.events)v.type==="end"&&v.t<o&&(o=v.t);if(o-r<Ki.min)continue;let tl=NaN;if(n.car!==void 0)for(let j=s.events.length-1;j>=0;j--){let v=s.events[j];if(v.type!=="touch"||v.t>n.t+.05)continue;if(v.t<n.t-R.maxBack)break;if(v.car===n.car){tl=v.t;break}}let w0=n.t-R.back,w1=n.t+Ki.after;tl===tl&&tl-R.touchLead<w0&&(w0=Math.max(n.t-R.maxBack,tl-R.touchLead));let sl=tl===tl&&tl>=w0+.3,N=480,C=new Float64Array(N+1),du=(w1-w0)/N;for(let j=1;j<=N;j++){let u=w0+(j-.5)*du,v=1;if(sl){let a=tl-R.slowBefore,b=tl+R.slowAfter,m=u<a?(u<a-R.ramp?0:.5-.5*Math.cos(Math.PI*(u-(a-R.ramp))/R.ramp)):u<=b?1:u<b+R.ramp?.5+.5*Math.cos(Math.PI*(u-b)/R.ramp):0;v=1-(1-R.slow)*m}C[j]=C[j-1]+du/v}let tot=C[N],M=241,T=new Float32Array(M),j=0;for(let q=0;q<M;q++){let c=tot*q/(M-1);for(;j<N-1&&C[j+1]<c;)j++;let f=(c-C[j])/((C[j+1]-C[j])||1);T[q]=w0+(j+(f<0?0:f>1?1:f))*du}let k=Math.max(R.wallMin,Math.min(R.wallMax,tot));t.push(r,o,n.t,w0,w1,k,w.length,gi),w.push(T)}return{r:new Float64Array(t),w}}function rdSeg_(s){let n=s.frames,q=new Float32Array(n),c=0;for(let i=0;i<n;i++)s.phase[i]===0&&(i===0||s.phase[i-1]!==0)&&(c=i/s.hz),q[i]=c;return q}function u_(s,e){let t=[];for(let n of e){let i=Math.max(0,Math.min(s.frames-1,Math.ceil(n.t*s.hz)));for(;i<s.frames&&s.phase[i]===2;)i++;if(i>=s.frames||s.phase[i]!==0)continue;let r=n.t+Ki.from,o=i/s.hz-Ki.end;o-r>=Ki.min&&t.push(r,o,n.t)}return new Float64Array(t)}var f_=s=>s<0?0:s>1?1:s,d_=s=>f_((s-60)/38);var Lu=class{constructor(e){C(this,"teams",e);C(this,"hz",30);C(this,"frames",0);C(this,"cap",0);C(this,"data",new Float32Array(0));C(this,"clock",new Float32Array(0));C(this,"phase",new Uint8Array(0));C(this,"score",new Uint8Array(0));C(this,"pads",new Uint8Array(0));C(this,"events",[]);C(this,"done",!1)}ensure(e){if(e<=this.cap)return;let t=Math.max(e,Math.ceil(this.cap*1.6),4096),n=(i,r)=>{let o=new i.constructor(t*r);return o.set(i.subarray(0,this.frames*r)),o};this.data=n(this.data,51),this.clock=n(this.clock,1),this.phase=n(this.phase,1),this.score=n(this.score,2),this.pads=n(this.pads,5),this.cap=t}append(e){this.hz=e.hz,this.ensure(e.to),this.data.set(e.data,e.from*51),this.clock.set(e.clock,e.from),this.phase.set(e.phase,e.from),this.score.set(e.score,e.from*2),this.pads.set(e.pads,e.from*5),this.frames=e.to;for(let t of e.events)this.events.push(t);this.done=e.done}view(){let e=this.frames;return{hz:this.hz,frames:e,data:this.data.subarray(0,e*51),clock:this.clock.subarray(0,e),phase:this.phase.subarray(0,e),score:this.score.subarray(0,e*2),pads:this.pads.subarray(0,e*5),events:this.events,teams:this.teams}}};function Dp(s){return JSON.stringify(s)}var ll=class{constructor(e,t,n){C(this,"key",e);C(this,"script",t);C(this,"workerUrl",n);C(this,"grow");C(this,"worker",null);C(this,"error",null);C(this,"onPiece",null);C(this,"onError",null);this.grow=new Lu(t.teams)}get started(){return this.worker!==null||this.grow.done||this.error!==null}start(){if(this.started)return;let e=new Worker(this.workerUrl);this.worker=e,e.onmessage=t=>{if(this.worker!==e)return;let n=t.data;if(n.type==="error"){this.fail(n.message);return}this.grow.append(n),n.done&&this.stop(),this.onPiece?.(n.done)},e.onerror=t=>this.fail(t.message||"worker failed"),e.postMessage({type:"run",id:0,script:this.script})}fail(e){this.error=e,this.stop(),this.onError?.(e)}stop(){this.worker&&(this.worker.terminate(),this.worker=null,p_(this))}},uo=new Set,xn=null;function p_(s){uo.delete(s),uo.size===0&&xn&&!xn.started&&xn.start()}function F2(s,e){let t=Dp(s);xn&&xn.key===t&&!xn.error||(xn?.stop(),xn=new ll(t,s,e),uo.size===0&&xn.start())}function m_(s){if(!xn||xn.key!==s||xn.error)return null;let e=xn;return xn=null,e}var Ms={before:10,saveBefore:6,saveAfter:2.6,kickoffAfter:4.5,end:6,merge:1.2,saves:3,restart:1.3},g_=.12,y_=1.6,Pp=6,x_=1/30,Op=class{constructor(e,t){C(this,"canvas");C(this,"veil");C(this,"renderer");C(this,"opts");C(this,"run",null);C(this,"grow",null);C(this,"rec",null);C(this,"playsCache",[]);C(this,"clipsCache",[]);C(this,"marksCache",[]);C(this,"mode","full");C(this,"speed",2);C(this,"paused",!1);C(this,"time",0);C(this,"clipIdx",0);C(this,"buffering",!0);C(this,"settle",Pp);C(this,"over",!1);C(this,"overAt",-1);C(this,"ended",!1);C(this,"raf",0);C(this,"last",0);C(this,"lastEmit",0);C(this,"onScreen",!0);C(this,"disposed",!1);C(this,"listeners",new Set);C(this,"endListeners",new Set);C(this,"errorListeners",new Set);C(this,"ro");C(this,"io");C(this,"frame",e=>{if(this.disposed)return;this.raf=requestAnimationFrame(this.frame);let t=Math.min(.1,Math.max(0,e-this.last)/1e3);this.last=e,this.advance(t),this.onScreen&&this.renderer.draw(this.time),this.emit()});this.opts=t,getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.canvas=document.createElement("canvas"),this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",e.appendChild(this.canvas),this.renderer=new al(this.canvas,{arena:t.arena,board:t.board??!1,fonts:t.fonts,maxDpr:t.maxDpr});let n=this.canvas.previousElementSibling;n&&n.tagName==="CANVAS"&&(n.style.cssText=this.canvas.style.cssText),t.words&&this.renderer.setWords(t.words),this.veil=document.createElement("div"),this.veil.style.cssText="position:absolute;inset:0;background:#070a11;opacity:0;pointer-events:none;transition:opacity .26s ease-out",e.appendChild(this.veil),this.ro=typeof ResizeObserver=="function"?new ResizeObserver(()=>this.renderer.resize()):null,this.ro?.observe(e),this.io=typeof IntersectionObserver=="function"?new IntersectionObserver(i=>{for(let r of i)this.onScreen=r.isIntersecting}):null,this.io?.observe(e),this.last=performance.now(),this.raf=requestAnimationFrame(this.frame)}load(e,t=this.mode,n){this.stopRun(),this.dipping=!1,this.veil.style.opacity="0",this.mode=t,this.rec=null,this.playsCache=[],this.clipsCache=[],this.marksCache=[],this.time=0,this.clipIdx=0,this.buffering=!0,this.over=!1,this.overAt=-1,this.ended=!1,this.settle=Pp,n!==void 0&&this.renderer.setArena(n);let i=Dp(e),r=m_(i)??new ll(i,e,this.opts.workerUrl);this.run=r,this.grow=r.grow,r.onPiece=()=>{this.run===r&&!this.disposed&&this.refresh()},r.onError=o=>{if(!(this.run!==r||this.disposed))for(let a of this.errorListeners)a(o)},r.grow.done||(uo.add(r),r.start()),r.grow.frames>0&&this.refresh(),this.emit(!0)}stopRun(){let e=this.run;e&&(e.onPiece=null,e.onError=null,e.stop(),uo.delete(e),this.run=null)}refresh(){let e=this.grow;if(!e)return;let t=e.view();this.rec=t,this.renderer.setRecording(t),this.playsCache=rl(t),this.marksCache=b_(t),this.clipsCache=__(t,e.done,this.playsCache),this.emit(!0)}setMode(e){this.mode=e,this.clipIdx=0,this.dipping=!1,this.veil.style.opacity="0",this.emit(!0)}setSpeed(e){this.speed=e}setPaused(e){this.paused=e,this.last=performance.now(),this.emit(!0)}setView(e,t){let n=t==="vertical"?e==="tactical"?"tactical-vertical":"vertical":e==="tactical"?"tactical":"broadcast";this.renderer.setCamera(n)}setBottomTeam(e){this.renderer.setBottomTeam(e)}setArena(e){this.renderer.setArena(e)}setWords(e){this.renderer.setWords(e)}box(e=this.time){return Sp(this.playsCache,e)}marks(e=this.time){return this.marksCache.filter(t=>t.t<=e)}plays(){return this.playsCache}get duration(){return this.rec?rdEnd_(this.rec):0}get ready(){return this.grow?.done??!1}get finished(){return this.over}state(){let e=this.rec,t=300,n=0,i=[0,0],r=0;if(e&&e.frames>0){let o=Math.max(0,Math.min(e.frames-1,Math.floor(this.time*e.hz)));t=e.clock[o],n=e.phase[o],i=[e.score[o*2],e.score[o*2+1]];let a=e.clock[e.frames-1];r=this.grow?.done?1:a<0?.97:Math.min(.97,(300-a)/300)}return{time:this.time,clock:t<0?-t:t,overtime:t<0,score:i,phase:n,buffering:this.buffering,ready:this.grow?.done??!1,progress:r,replay:this.renderer.inReplay,clip:this.clipIdx,clips:this.clipsCache.length,over:this.over,started:!!e&&e.frames>0&&this.renderer.ready}}onState(e){return this.listeners.add(e),()=>this.listeners.delete(e)}onEnd(e){return this.endListeners.add(e),()=>this.endListeners.delete(e)}onError(e){return this.errorListeners.add(e),()=>this.errorListeners.delete(e)}emit(e=!1){let t=performance.now();if(!e&&t-this.lastEmit<120)return;this.lastEmit=t;let n=this.state();for(let i of this.listeners)i(n)}skipToEnd(){!this.rec||!this.grow?.done||(this.time=this.duration,this.mode==="highlights"&&(this.clipIdx=Math.max(0,this.clipsCache.length-1)))}advance(e){let t=this.rec,n=this.grow?.done??!1;if(!t||t.frames<2||!this.renderer.ready){this.buffering=!0;return}this.settle>0&&(this.settle--,e=0),t.phase[Math.min(t.frames-1,Math.floor(this.time*t.hz))]===0&&(e=Math.min(e,x_));let i=this.duration,r=n?i:i-g_;if(this.over){if(!this.ended&&this.overAt>=0&&performance.now()-this.overAt>y_*1e3/Math.max(1,this.speed)){this.ended=!0;for(let o of this.endListeners)o()}return}if(this.mode==="highlights"){let o=this.clipsCache,a=o[this.clipIdx];if(!a){this.buffering=!n,n&&this.finish();return}if(this.time<a.from&&(this.time=a.from),a.to>r&&this.time>=r){this.buffering=!0;return}if(this.buffering=!1,this.paused||(this.time=Math.min(this.time+e*this.renderer.rateAt(this.time,this.speed),Math.min(a.to,r))),this.dip(o[this.clipIdx+1]?a.to-this.time:1/0),this.time>=a.to-1e-6){let l=o[this.clipIdx+1];l?(this.clipIdx++,this.time=l.from,this.cut()):n?this.finish():this.buffering=!0}return}if(this.time>=r){n?this.finish():this.buffering=!0;return}this.buffering=!1,this.paused||(this.time=Math.min(r,this.time+e*this.renderer.rateAt(this.time,this.speed)))}dip(e){if(this.dipOff===void 0&&(this.dipOff=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),this.dipOff)return;let w=e/Math.max(.25,this.speed),v=this.veil;w<0.32?(v.style.transition="none",v.style.opacity=String(Math.min(1,1-w/0.32)),this.dipping=!0):this.dipping&&(v.style.transition="none",v.style.opacity="0",this.dipping=!1)}cut(){this.dipping=!1;if(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=this.veil;e.style.transition="none",e.style.opacity="1",e.offsetWidth,e.style.transition="opacity 0.5s ease-out 0.16s",e.style.opacity="0"}finish(){this.over||(this.over=!0,this.buffering=!1,this.overAt=performance.now(),this.emit(!0))}dispose(){this.disposed||(this.disposed=!0,cancelAnimationFrame(this.raf),this.stopRun(),this.ro?.disconnect(),this.io?.disconnect(),this.renderer.dispose(),this.canvas.remove(),this.veil.remove(),this.listeners.clear(),this.endListeners.clear(),this.errorListeners.clear())}};function v_(s,e){let t=Math.max(0,Math.min(s.frames-1,Math.round(e*s.hz)));return s.clock[t]}function b_(s){let e=[];for(let t of s.events){if(t.type!=="goal"&&t.type!=="save"||t.car===void 0)continue;let n=v_(s,t.t);e.push({t:t.t,clock:Math.abs(n),overtime:n<0,kind:t.type,team:t.team??(t.car<3?0:1),car:t.car})}return e}function rdEnd_(s){let e=(s.frames-1)/s.hz,t=s.events;for(let n=t.length-1;n>=0;n--)if(t[n].type==="end")return Math.min(e,t[n].t);return e}function __(s,e,t){let n=rdEnd_(s),i=[],r=s.events.find(h=>h.type==="kickoff");r&&i.push({from:0,to:Math.min(n,r.t+Ms.kickoffAfter),kind:"kickoff"});for(let h of s.events){if(h.type!=="goal")continue;let u=Math.ceil(h.t*s.hz);for(;u<s.frames&&s.phase[u]===2;)u++;let f=n;if(u<s.frames){let v=u;for(;v<s.frames&&s.phase[v]===0;)v++;f=Math.min(n,v/s.hz+Ms.restart)}i.push({from:Math.max(0,h.t-Ms.before),to:f,kind:"goal"})}let o=t.filter(h=>h.kind==="save"||h.kind==="epicSave"),a=h=>{let u=0;for(let f of s.events)f.type==="shot"&&f.t<=h.t&&h.t-f.t<2.5&&(f.team??0)!==h.team&&(u=Math.max(u,f.speed??0));return(h.kind==="epicSave"?1e5:0)+u},l=o.map(h=>({p:h,v:a(h)})).sort((h,u)=>u.v-h.v).slice(0,Ms.saves);for(let{p:h}of l)i.push({from:Math.max(0,h.t-Ms.saveBefore),to:Math.min(n,h.t+Ms.saveAfter),kind:"save"});e&&i.push({from:Math.max(0,n-Ms.end),to:n,kind:"end"}),i.sort((h,u)=>h.from-u.from);let c=[];for(let h of i){let u=c[c.length-1];u&&h.from<=u.to+Ms.merge?(u.to=Math.max(u.to,h.to),h.kind==="goal"&&(u.kind="goal")):c.push({...h})}return c}export{tp as ARENA_THEMES,Op as MatchViewer,ho as RL_POINTS,F2 as preloadMatch,d_ as skillFromOverall};
