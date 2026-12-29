var eh=0,Yc=1,nh=2;var cs=1,ih=2,Zs=3,Hi=0,sn=1,vn=2,Ai=0,Js=1,Kr=2,$c=3,Zc=4,Oo=5;var ls=100,sh=101,rh=102,ah=103,oh=104,ch=200,ds=201,lh=202,dh=203,Jc=204,Kc=205,hh=206,fh=207,uh=208,ph=209,mh=210,gh=211,_h=212,xh=213,yh=214,no=0,io=1,so=2,Ls=3,ro=4,ao=5,oo=6,co=7,jc=0,Mh=1,vh=2,di=0,Qc=1,tl=2,el=3,nl=4,il=5,sl=6,rl=7;var al=300,Ei=301,Wi=302,jr=303,Qr=304,Ds=1e3,ri=1001,lo=1002,ze=1003,Bo=1004;var ol=1005;var nn=1006,Sh=1007;var hs=1008;var Tn=1009,cl=1010,ll=1011,Ks=1012,ko=1013,Kn=1014,An=1015,un=1016,zo=1017,Vo=1018,fs=1020,dl=35902,hl=35899,fl=1021,ul=1022,jn=1023,ai=1026,hi=1027,pl=1028,Go=1029,Xi=1030,Ho=1031;var Wo=1033,ta=33776,ea=33777,na=33778,ia=33779,Xo=35840,qo=35841,Yo=35842,$o=35843,Zo=36196,Jo=37492,Ko=37496,jo=37488,Qo=37489,sa=37490,t0=37491,e0=37808,n0=37809,i0=37810,s0=37811,r0=37812,a0=37813,o0=37814,c0=37815,l0=37816,d0=37817,h0=37818,f0=37819,u0=37820,p0=37821,m0=36492,g0=36494,_0=36495,x0=36283,y0=36284,ra=36285,M0=36286;var Sr=2300,ho=2301,to=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var wh=3200;var v0=0,Th=1,bi="",Ee="srgb",wr="srgb-linear",Tr="linear",be="srgb";var eo=7680;var Ah=519,Eh=512,bh=513,Rh=514,ml=515,Ch=516,Ph=517,gl=518,_l=519,Ih=35044;var xl="300 es",Bn=2e3,Ns=2001;function op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cp.Float16Array=Float16Array);function lp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lh(){let n=Ar("canvas");return n.style.display="block",n}var vd={},Us=null;function yl(...n){let t="THREE."+n.shift();Us?Us("log",t,...n):console.log(t,...n)}function Dh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Dh(n);let t="THREE."+n.shift();if(Us)Us("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Jt(...n){n=Dh(n);let t="THREE."+n.shift();if(Us)Us("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function kn(...n){let t=n.join(" ");t in vd||(vd[t]=!0,jt(...n))}function Nh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Uh={[no]:no,[so]:oo,[ro]:ro,[Ls]:ao,[io]:io,[oo]:so,[co]:co,[ao]:Ls},oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,fo=180/Math.PI;function js(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function he(n,t,e){return Math.max(t,Math.min(e,n))}function dp(n,t){return(n%t+t)%t}function lc(n,t,e){return(1-e)*n+e*t}function S0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ml(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function fp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ml(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],h=i[s+3],f=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||c!==f||l!==u||d!==p){let g=c*f+l*u+d*p+h*_;g<0&&(f=-f,u=-u,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,c=c*m+f*o,l=l*m+u*o,d=d*m+p*o,h=h*m+_*o}else{c=c*m+f*o,l=l*m+u*o,d=d*m+p*o,h=h*m+_*o;let M=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=M,l*=M,d*=M,h*=M}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],h=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+d*h+c*u-l*f,t[e+1]=c*p+d*f+l*h-o*u,t[e+2]=l*p+d*u+o*f-c*h,t[e+3]=d*p-o*h-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),h=o(r/2),f=c(i/2),u=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*d*h+l*u*p,this._y=l*u*h-f*d*p,this._z=l*d*p+f*u*h,this._w=l*d*h-f*u*p;break;case"YXZ":this._x=f*d*h+l*u*p,this._y=l*u*h-f*d*p,this._z=l*d*p-f*u*h,this._w=l*d*h+f*u*p;break;case"ZXY":this._x=f*d*h-l*u*p,this._y=l*u*h+f*d*p,this._z=l*d*p+f*u*h,this._w=l*d*h-f*u*p;break;case"ZYX":this._x=f*d*h-l*u*p,this._y=l*u*h+f*d*p,this._z=l*d*p-f*u*h,this._w=l*d*h+f*u*p;break;case"YZX":this._x=f*d*h+l*u*p,this._y=l*u*h+f*d*p,this._z=l*d*p-f*u*h,this._w=l*d*h-f*u*p;break;case"XZY":this._x=f*d*h-l*u*p,this._y=l*u*h-f*d*p,this._z=l*d*p+f*u*h,this._w=l*d*h+f*u*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],h=e[10],f=i+o+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(d-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+d)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),d=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*d,this.y=i+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new I,Sd=new ci,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],f=i[2],u=i[5],p=i[8],_=s[0],g=s[3],m=s[6],M=s[1],A=s[4],v=s[7],b=s[2],T=s[5],x=s[8];return r[0]=a*_+o*M+c*b,r[3]=a*g+o*A+c*T,r[6]=a*m+o*v+c*x,r[1]=l*_+d*M+h*b,r[4]=l*g+d*A+h*T,r[7]=l*m+d*v+h*x,r[2]=f*_+u*M+p*b,r[5]=f*g+u*A+p*T,r[8]=f*m+u*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=d*a-o*l,f=o*c-d*r,u=l*r-a*c,p=e*h+i*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=h*_,t[1]=(s*l-d*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(d*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hc=new te,wd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){let n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:t,whitePoint:i,transfer:Tr,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:i,transfer:be,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),n}var ye=up();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xs,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=Ar("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Si(e[i]/255)*255):e[i]=Si(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fc(s[a].image)):r.push(fc(s[a]))}else r=fc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var mp=0,uc=new I,an=class n extends oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=nn,a=hs,o=jn,c=Tn,l=n.DEFAULT_ANISOTROPY,d=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=js(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=al;an.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],d=c[4],h=c[8],f=c[1],u=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,v=(u+1)/2,b=(m+1)/2,T=(d+f)/4,x=(h+_)/4,E=(p+g)/4;return A>v&&A>b?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=x/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=E/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=E/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-_)/M,this.z=(f-d)/M,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},po=class extends oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends po{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Er=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var we=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,d,h,f,u,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,d,h,f,u,p,_,g)}set(t,e,i,s,r,a,o,c,l,d,h,f,u,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=f,m[3]=u,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*d,u=a*h,p=o*d,_=o*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=u+p*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=p+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*d,u=c*h,p=l*d,_=l*h;e[0]=f+_*o,e[4]=p*o-u,e[8]=a*l,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=u*o-p,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*d,u=c*h,p=l*d,_=l*h;e[0]=f-_*o,e[4]=-a*h,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*d,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*d,u=a*h,p=o*d,_=o*h;e[0]=c*d,e[4]=p*l-u,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=u*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,p=o*c,_=o*l;e[0]=c*d,e[4]=_-f*h,e[8]=p*h+u,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=u*h+p,e[10]=f-_*h}else if(t.order==="XZY"){let f=a*c,u=a*l,p=o*c,_=o*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=f*h+_,e[5]=a*d,e[9]=u*h-p,e[2]=p*h-u,e[6]=o*d,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Di.crossVectors(i,Rn),Di.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Di.crossVectors(i,Rn)),Di.normalize(),ba.crossVectors(Rn,Di),s[0]=Di.x,s[4]=ba.x,s[8]=Rn.x,s[1]=Di.y,s[5]=ba.y,s[9]=Rn.y,s[2]=Di.z,s[6]=ba.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],f=i[9],u=i[13],p=i[2],_=i[6],g=i[10],m=i[14],M=i[3],A=i[7],v=i[11],b=i[15],T=s[0],x=s[4],E=s[8],O=s[12],C=s[1],L=s[5],H=s[9],F=s[13],k=s[2],W=s[6],Z=s[10],z=s[14],Y=s[3],D=s[7],B=s[11],tt=s[15];return r[0]=a*T+o*C+c*k+l*Y,r[4]=a*x+o*L+c*W+l*D,r[8]=a*E+o*H+c*Z+l*B,r[12]=a*O+o*F+c*z+l*tt,r[1]=d*T+h*C+f*k+u*Y,r[5]=d*x+h*L+f*W+u*D,r[9]=d*E+h*H+f*Z+u*B,r[13]=d*O+h*F+f*z+u*tt,r[2]=p*T+_*C+g*k+m*Y,r[6]=p*x+_*L+g*W+m*D,r[10]=p*E+_*H+g*Z+m*B,r[14]=p*O+_*F+g*z+m*tt,r[3]=M*T+A*C+v*k+b*Y,r[7]=M*x+A*L+v*W+b*D,r[11]=M*E+A*H+v*Z+b*B,r[15]=M*O+A*F+v*z+b*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],h=t[6],f=t[10],u=t[14],p=t[3],_=t[7],g=t[11],m=t[15],M=c*u-l*f,A=o*u-l*h,v=o*f-c*h,b=a*u-l*d,T=a*f-c*d,x=a*h-o*d;return e*(_*M-g*A+m*v)-i*(p*M-g*b+m*T)+s*(p*A-_*b+m*x)-r*(p*v-_*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(a*d-o*l)-i*(r*d-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=t[9],f=t[10],u=t[11],p=t[12],_=t[13],g=t[14],m=t[15],M=e*o-i*a,A=e*c-s*a,v=e*l-r*a,b=i*c-s*o,T=i*l-r*o,x=s*l-r*c,E=d*_-h*p,O=d*g-f*p,C=d*m-u*p,L=h*g-f*_,H=h*m-u*_,F=f*m-u*g,k=M*F-A*H+v*L+b*C-T*O+x*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*F-c*H+l*L)*W,t[1]=(s*H-i*F-r*L)*W,t[2]=(_*x-g*T+m*b)*W,t[3]=(f*T-h*x-u*b)*W,t[4]=(c*C-a*F-l*O)*W,t[5]=(e*F-s*C+r*O)*W,t[6]=(g*v-p*x-m*A)*W,t[7]=(d*x-f*v+u*A)*W,t[8]=(a*H-o*C+l*E)*W,t[9]=(i*C-e*H-r*E)*W,t[10]=(p*T-_*v+m*M)*W,t[11]=(h*v-d*T-u*M)*W,t[12]=(o*O-a*L-c*E)*W,t[13]=(e*L-i*O+s*E)*W,t[14]=(_*A-p*b-g*M)*W,t[15]=(d*b-h*A+f*M)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,h=o+o,f=r*l,u=r*d,p=r*h,_=a*d,g=a*h,m=o*h,M=c*l,A=c*d,v=c*h,b=i.x,T=i.y,x=i.z;return s[0]=(1-(_+m))*b,s[1]=(u+v)*b,s[2]=(p-A)*b,s[3]=0,s[4]=(u-v)*T,s[5]=(1-(f+m))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(p+A)*x,s[9]=(g-M)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),c=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let l=1/a,d=1/o,h=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Bn,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Bn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ns)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn,c=!1){let l=this.elements,d=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Bn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ns)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ys=new I,qn=new we,gp=new I(0,0,0),_p=new I(1,1,1),Di=new I,ba=new I,Rn=new I,Ad=new we,Ed=new ci,wi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,bd=new I,Ms=new ci,_i=new we,Ra=new I,mr=new I,yp=new I,Mp=new ci,Rd=new I(1,0,0),Cd=new I(0,1,0),Pd=new I(0,0,1),Id={type:"added"},vp={type:"removed"},vs={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0,wn=class n extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new wi,i=new ci,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new te}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Cd,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return bd.copy(t).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Cd,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ra.copy(t):Ra.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(mr,Ra,this.up):_i.lookAt(Ra,mr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(_i),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Id),vs.child=t,this.dispatchEvent(vs),vs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Id),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),h=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=t}};wn.DEFAULT_UP=new I(0,1,0);var zn=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=d.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&f>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function _c(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ye.workingColorSpace){if(t=dp(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_c(a,r,t+1/3),this.g=_c(a,r,t),this.b=_c(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let i=Fh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return ye.workingToColorSpace(dn.copy(this),t),Math.round(he(dn.r*255,0,255))*65536+Math.round(he(dn.g*255,0,255))*256+Math.round(he(dn.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ee){ye.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(ji),Yn.s===0&&(Yn.h=ji.h),ji.s===0&&(ji.h=Yn.h);let i=lc(Yn.h,ji.h,e),s=lc(Yn.s,ji.s,e),r=lc(Yn.l,ji.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new qt;qt.NAMES=Fh;var ks=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new I,xi=new I,xc=new I,yi=new I,Ss=new I,ws=new I,Ld=new I,yc=new I,Mc=new I,vc=new I,Sc=new De,wc=new De,Tc=new De,br=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),xi.subVectors(i,e),xc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(xi),c=$n.dot(xc),l=xi.dot(xi),d=xi.dot(xc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,u=(l*c-o*d)*f,p=(a*d-o*c)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Sc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,i),Tc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(wc,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),xi.subVectors(t,e),$n.cross(xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,i),ws.subVectors(r,i),yc.subVectors(t,i);let c=Ss.dot(yc),l=ws.dot(yc);if(c<=0&&l<=0)return e.copy(i);Mc.subVectors(t,s);let d=Ss.dot(Mc),h=ws.dot(Mc);if(d>=0&&h<=d)return e.copy(s);let f=c*h-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(i).addScaledVector(Ss,a);vc.subVectors(t,r);let u=Ss.dot(vc),p=ws.dot(vc);if(p>=0&&u<=p)return e.copy(r);let _=u*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(ws,o);let g=d*p-u*h;if(g<=0&&h-d>=0&&u-p>=0)return Ld.subVectors(r,s),o=(h-d)/(h-d+(u-p)),e.copy(s).addScaledVector(Ld,o);let m=1/(g+_+f);return a=_*m,o=f*m,e.copy(i).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),Pa.subVectors(this.max,gr),Ts.subVectors(t.a,gr),As.subVectors(t.b,gr),Es.subVectors(t.c,gr),!Ac(wp,Ts,As,Es,Pa)))return!1;Ni.subVectors(As,Ts),Ui.subVectors(Es,As),Qi.subVectors(Ts,Es);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Qi.y,Qi.x,0];return Ac(e,Ts,As,Es,Pa)?(Ia.crossVectors(Ni,Ui),e=[Ia.x,Ia.y,Ia.z],Ac(e,Ts,As,Es,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new I,new I,new I,new I,new I,new I,new I,new I],Zn=new I,Ca=new Vn,Ts=new I,As=new I,Es=new I,Ni=new I,Ui=new I,Qi=new I,gr=new I,Pa=new I,Ia=new I,ts=new I,wp=[1,0,0,0,1,0,0,0,1];function Ac(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ts.fromArray(n,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),d=i.dot(ts);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Ze=new I,La=new ut,Tp=0,ke=class extends oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ih,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Ml(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fp(t,this.array)}};var Rr=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cr=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Je=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ap=new Vn,_r=new I,Ec=new I,zs=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ap.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Ec)),this.expandByPoint(_r.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ep=0,On=new we,bc=new wn,bs=new I,Cn=new Vn,xr=new Vn,ii=new I,Da=new I,Na=new I,Mn=class n extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?Cr:Rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Cn.min),Na.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Cn.min,xr.min),Na.addVectors(Cn.max,xr.max),Cn.expandByPoint(Da),Cn.expandByPoint(Na)):(Cn.expandByPoint(xr.min),Cn.expandByPoint(xr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)ii.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(t,l),ii.add(bs)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new I,c[O]=new I;let d=new I,h=new I,f=new I,u=new ut,p=new ut,_=new ut,g=new I,m=new I;function M(O,C,L){l[O]=l[C]=l[L]=1,d.fromBufferAttribute(i,O),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),u.fromBufferAttribute(r,O),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),h.sub(d),f.sub(d),p.sub(u),_.sub(u);let H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(H),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(H),o[O].add(g),o[C].add(g),o[L].add(g),c[O].add(m),c[C].add(m),c[L].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,C=A.length;O<C;++O){let L=A[O],H=L.start,F=L.count;for(let k=H,W=Math.min(t.count,H+F);k<W;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new I,b=new I,T=new I,x=new I;function E(O){T.fromBufferAttribute(s,O),x.copy(T);let C=o[O];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,C);let H=b.dot(c[O])<0?-1:1;a.setXYZW(O,v.x,v.y,v.z,H)}for(let O=0,C=i.count;O<C;++O)l[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,d=new I,h=new I;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,c){let l=o.array,d=o.itemSize,h=o.normalized,f=new l.constructor(c.length*d),u=0,p=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?u=c[_]*o.data.stride+o.offset:u=c[_]*d;for(let m=0;m<d;m++)f[p++]=l[u++]}return new ke(f,d,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let f=l[d],u=t(f,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,f=l.length;h<f;h++){let u=l[h];d.push(u.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let f=0,u=h.length;f<u;f++)d.push(h[f].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rc=new I,bp=new I,Rp=new te,Jn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Rc.subVectors(i,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cp=0,Oi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Js,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vi=new I,Cc=new I,Ua=new I,Fa=new I,Pr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cc.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),c=-Fa.dot(Ua),l=Fa.lengthSq(),d=Math.abs(1-a*a),h,f,u,p;if(d>0)if(h=a*c-o,f=a*o-c,p=r*d,h>=0)if(f>=-p)if(f<=p){let _=1/d;h*=_,f*=_,u=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cc).addScaledVector(Ua,f),u}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=i.x-a.x,M=i.y-a.y,A=i.z-a.z,v=Math.abs(c),b=Math.abs(l),T=Math.abs(d),x,E,O,C,L,H,F,k,W,Z,z,Y;if(v>=b&&v>=T?(O=c,H=h,W=p,Y=m,c>=0?(x=l,E=d,C=f,L=u,F=_,k=g,Z=M,z=A):(x=d,E=l,C=u,L=f,F=g,k=_,Z=A,z=M)):b>=T?(O=l,H=f,W=_,Y=M,l>=0?(x=d,E=c,C=u,L=h,F=g,k=p,Z=A,z=m):(x=c,E=d,C=h,L=u,F=p,k=g,Z=m,z=A)):(O=d,H=u,W=g,Y=A,d>=0?(x=c,E=l,C=h,L=f,F=p,k=_,Z=m,z=M):(x=l,E=c,C=f,L=h,F=_,k=p,Z=M,z=m)),O===0)return null;let D=x/O,B=E/O,tt=1/O,dt=C-D*H,Pt=L-B*H,J=F-D*W,gt=k-B*W,It=Z-D*Y,Gt=z-B*Y,At=It*gt-Gt*J,Yt=dt*Gt-Pt*It,Ne=J*Pt-gt*dt;if(s){if(At<0||Yt<0||Ne<0)return null}else if((At<0||Yt<0||Ne<0)&&(At>0||Yt>0||Ne>0))return null;let $t=At+Yt+Ne;if($t===0)return null;let de=tt*(At*H+Yt*W+Ne*Y);return($t>0?de<0:de>0)?null:this.at(de/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new we,es=new Pr,Oa=new zs,Nd=new I,Ba=new I,ka=new I,za=new I,Ud=new I,Fd=new I,Od=new I,Va=new ut,Ga=new ut,Ha=new ut,Pc=new De,Wa=new De,Bd=new I,Xa=new I,fn=class extends wn{constructor(t=new Mn,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Wa.setScalar(0);for(let l=0,d=a.length;l<d;l++){let h=c[l];h!==0&&(Pc.fromBufferAttribute(a[l],e),o?Wa.addScaledVector(Pc,h):Wa.addScaledVector(Pc.sub(i),h))}i.add(Wa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Oa.containsPoint(es.origin)===!1&&(es.intersectSphere(Oa,Nd)===null||es.origin.distanceToSquared(Nd)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),es.copy(t.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],M=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=M,b=A;v<b;v+=3){let T=o.getX(v),x=o.getX(v+1),E=o.getX(v+2);s=qa(this,m,t,i,l,d,h,T,x,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let M=o.getX(g),A=o.getX(g+1),v=o.getX(g+2);s=qa(this,a,t,i,l,d,h,M,A,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let g=f[p],m=a[g.materialIndex],M=Math.max(g.start,u.start),A=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let v=M,b=A;v<b;v+=3){let T=v,x=v+1,E=v+2;s=qa(this,m,t,i,l,d,h,T,x,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let M=g,A=g+1,v=g+2;s=qa(this,a,t,i,l,d,h,M,A,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Pp(n,t,e,i,s,r,a,o){let c;if(t.side===sn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Hi,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Xa);return l<e.near||l>e.far?null:{distance:l,point:Xa.clone(),object:n}}function qa(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ba),n.getVertexAttribute("position",c,ka),n.getVertexAttribute("position",l,za);let d=Pp(n,t,e,i,Ba,ka,za,Bd);if(d){let h=new I;br.getBarycoord(Bd,Ba,ka,za,h),s&&(n.getVertexAttribute("uv",o,Va),n.getVertexAttribute("uv",c,Ga),n.getVertexAttribute("uv",l,Ha),d.uv=new ut().addScaledVector(Va,h.x).addScaledVector(Ga,h.y).addScaledVector(Ha,h.z)),r&&(n.getVertexAttribute("uv1",o,Va),n.getVertexAttribute("uv1",c,Ga),n.getVertexAttribute("uv1",l,Ha),d.uv1=new ut().addScaledVector(Va,h.x).addScaledVector(Ga,h.y).addScaledVector(Ha,h.z)),a&&(n.getVertexAttribute("normal",o,Ud),n.getVertexAttribute("normal",c,Fd),n.getVertexAttribute("normal",l,Od),d.normal=new I().addScaledVector(Ud,h.x).addScaledVector(Fd,h.y).addScaledVector(Od,h.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};br.getNormal(Ba,ka,za,f.normal),d.face=f,d.barycoord=h}return d}var go=class extends an{constructor(t=null,e=1,i=1,s,r,a,o,c,l=ze,d=ze,h,f){super(null,a,o,c,l,d,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new zs,Ip=new ut(.5,.5),Ya=new I,Bi=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],f=r[6],u=r[7],p=r[8],_=r[9],g=r[10],m=r[11],M=r[12],A=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-a,u-d,m-p,b-M).normalize(),s[1].setComponents(l+a,u+d,m+p,b+M).normalize(),s[2].setComponents(l+o,u+h,m+_,b+A).normalize(),s[3].setComponents(l-o,u-h,m-_,b-A).normalize(),i)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,u-f,m-g,b-v).normalize();else if(s[4].setComponents(l-c,u-f,m-g,b-v).normalize(),e===Bn)s[5].setComponents(l+c,u+f,m+g,b+v).normalize();else if(e===Ns)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Ip.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kd=new we,_o=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bi),i[s].setFromProjectionMatrix(kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ir=class extends an{constructor(t=[],e=Ei,i,s,r,a,o,c,l,d){super(t,e,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lr=class extends an{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends an{constructor(t,e,i=Kn,s,r,a,o=ze,c=ze,l,d=ai,h=1){if(d!==ai&&d!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends Ti{constructor(t,e=Kn,i=Ei,s,r,a=ze,o=ze,c,l=ai){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Nr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},In=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],h=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(h,2));function p(_,g,m,M,A,v,b,T,x,E,O){let C=v/x,L=b/E,H=v/2,F=b/2,k=T/2,W=x+1,Z=E+1,z=0,Y=0,D=new I;for(let B=0;B<Z;B++){let tt=B*L-F;for(let dt=0;dt<W;dt++){let Pt=dt*C-H;D[_]=Pt*M,D[g]=tt*A,D[m]=k,l.push(D.x,D.y,D.z),D[_]=0,D[g]=0,D[m]=T>0?1:-1,d.push(D.x,D.y,D.z),h.push(dt/x),h.push(1-B/E),z+=1}}for(let B=0;B<E;B++)for(let tt=0;tt<x;tt++){let dt=f+tt+W*B,Pt=f+tt+W*(B+1),J=f+(tt+1)+W*(B+1),gt=f+(tt+1)+W*B;c.push(dt,Pt,gt),c.push(Pt,J,gt),Y+=6}o.addGroup(u,Y,O),u+=Y,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,u=(a-d)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],a=[],o=new I,c=new we;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Ln{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*d-u*h+this.aX,l=f*h+u*d+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xo=class extends Vs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vl(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,u=(o-a)/d-(c-a)/(d+h)+(c-o)/h;f*=d,u*=d,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var zd=new I,Vd=new I,Ic=new vl,Lc=new vl,Dc=new vl,Gs=class extends Ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Vd.subVectors(s[0],s[1]).add(s[0]),l=Vd);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),_=Math.pow(h.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ic.initNonuniformCatmullRom(l.x,h.x,f.x,d.x,p,_,g),Lc.initNonuniformCatmullRom(l.y,h.y,f.y,d.y,p,_,g),Dc.initNonuniformCatmullRom(l.z,h.z,f.z,d.z,p,_,g)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(l.x,h.x,f.x,d.x,this.tension),Lc.initCatmullRom(l.y,h.y,f.y,d.y,this.tension),Dc.initCatmullRom(l.z,h.z,f.z,d.z,this.tension));return i.set(Ic.calc(c),Lc.calc(c),Dc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function Lp(n,t){let e=1-n;return e*e*t}function Dp(n,t){return 2*(1-n)*n*t}function Np(n,t){return n*n*t}function Mr(n,t,e,i){return Lp(n,t)+Dp(n,e)+Np(n,i)}function Up(n,t){let e=1-n;return e*e*e*t}function Fp(n,t){let e=1-n;return 3*e*e*n*t}function Op(n,t){return 3*(1-n)*n*n*t}function Bp(n,t){return n*n*n*t}function vr(n,t,e,i,s){return Up(n,t)+Fp(n,e)+Op(n,i)+Bp(n,s)}var Ur=class extends Ln{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Ln{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(t,s.x,r.x,a.x,o.x),vr(t,s.y,r.y,a.y,o.y),vr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fr=class extends Ln{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Ln{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends Ln{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends Ln{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Gd(o,c.x,l.x,d.x,h.x),Gd(o,c.y,l.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},vo=Object.freeze({__proto__:null,ArcCurve:xo,CatmullRomCurve3:Gs,CubicBezierCurve:Ur,CubicBezierCurve3:yo,EllipseCurve:Vs,LineCurve:Fr,LineCurve3:Mo,QuadraticBezierCurve:Or,QuadraticBezierCurve3:Br,SplineCurve:kr}),So=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let d=c[l];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ss=class extends So{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Or(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ur(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new kr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new Vs(t,e,i,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hs=class extends ss{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ss().fromJSON(s))}return this}};function kp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Oh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Wp(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let d=o,h=c;for(let f=e;f<s;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<c&&(c=p),u>d&&(d=u),p>h&&(h=p)}l=Math.max(d-o,h-c),l=l!==0?32767/l:0}return zr(r,a,e,o,c,l,0),a}function Oh(n,t,e,i,s){let r;if(s===em(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Hd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Hd(a/i|0,n[a],n[a+1],r);return r&&Ws(r,r.next)&&(Gr(r),r=r.next),r}function rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ws(e,e.next)||Be(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Zp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Vp(n,i,s,r):zp(n)){t.push(c.i,n.i,l.i),Gr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Gp(rs(n),t),zr(n,t,e,i,s,r,2)):a===2&&Hp(n,t,e,i,s,r):zr(rs(n),t,e,i,s,r,1);break}}}function zp(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,d=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),u=Math.max(o,c,l),p=i.next;for(;p!==t;){if(p.x>=d&&p.x<=f&&p.y>=h&&p.y<=u&&yr(s,o,r,c,a,l,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Vp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Be(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,d=s.y,h=r.y,f=a.y,u=Math.min(o,c,l),p=Math.min(d,h,f),_=Math.max(o,c,l),g=Math.max(d,h,f),m=kc(u,p,t,e,i),M=kc(_,g,t,e,i),A=n.prevZ,v=n.nextZ;for(;A&&A.z>=m&&v&&v.z<=M;){if(A.x>=u&&A.x<=_&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&yr(o,d,c,h,l,f,A.x,A.y)&&Be(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=u&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&yr(o,d,c,h,l,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=m;){if(A.x>=u&&A.x<=_&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&yr(o,d,c,h,l,f,A.x,A.y)&&Be(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=M;){if(v.x>=u&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&yr(o,d,c,h,l,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Gp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ws(i,s)&&kh(i,e,e.next,s)&&Vr(i,s)&&Vr(s,i)&&(t.push(i.i,e.i,s.i),Gr(e),Gr(e.next),e=n=s),e=e.next}while(e!==n);return rs(e)}function Hp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jp(a,o)){let c=zh(a,o);a=rs(a,a.next),c=rs(c,c.next),zr(a,t,e,i,s,r,0),zr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Wp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Oh(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Kp(l))}s.sort(Xp);for(let r=0;r<s.length;r++)e=qp(s[r],e);return e}function Xp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function qp(n,t){let e=Yp(n,t);if(!e)return t;let i=zh(e,n);return rs(i,i.next),rs(e,e.next)}function Yp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ws(n,e))return e;do{if(Ws(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Bh(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Vr(e,n)&&(h<d||h===d&&(e.x>a.x||e.x===a.x&&$p(a,e)))&&(a=e,d=h)}e=e.next}while(e!==o);return a}function $p(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function Zp(n,t,e,i){let s=n;do s.z===0&&(s.z=kc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function kc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Kp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bh(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function yr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Bh(n,t,e,i,s,r,a,o)}function jp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Qp(n,t)&&(Vr(n,t)&&Vr(t,n)&&tm(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||Ws(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ws(n,t){return n.x===t.x&&n.y===t.y}function kh(n,t,e,i){let s=Za(Be(n,t,e)),r=Za(Be(n,t,i)),a=Za(Be(e,i,n)),o=Za(Be(e,i,t));return!!(s!==r&&a!==o||s===0&&$a(n,e,t)||r===0&&$a(n,i,t)||a===0&&$a(e,n,i)||o===0&&$a(e,t,i))}function $a(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Za(n){return n>0?1:n<0?-1:0}function Qp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Vr(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function tm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function zh(n,t){let e=zc(n.i,n.x,n.y),i=zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hd(n,t,e,i){let s=zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function em(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Vc=class{static triangulate(t,e,i=2){return kp(t,e,i)}},is=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wd(t),Xd(i,t);let a=t.length;e.forEach(Wd);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Xd(i,e[c]);let o=Vc.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Wd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Hr=class n extends Mn{constructor(t=new Hs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:nm,A,v=!1,b,T,x,E;if(m){A=m.getSpacedPoints(d),v=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(d,nt),T=new I,x=new I,E=new I}f||(g=0,u=0,p=0,_=0);let O=o.extractPoints(l),C=O.shape,L=O.holes;!is.isClockWise(C)&&(C=C.reverse());for(let nt=0,_t=L.length;nt<_t;nt++){let ft=L[nt];is.isClockWise(ft)&&(L[nt]=ft.reverse())}function F(nt){let ft=10000000000000001e-36,Lt=nt[0];for(let St=1;St<=nt.length;St++){let ie=St%nt.length,Vt=nt[ie],fe=Vt.x-Lt.x,_e=Vt.y-Lt.y,Se=fe*fe+_e*_e,U=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Ye=ft*U*U;if(Se<=Ye){nt.splice(ie,1),St--;continue}Lt=Vt}}F(C),L.forEach(F);let k=L.length,W=C;for(let nt=0;nt<k;nt++){let _t=L[nt];C=C.concat(_t)}function Z(nt,_t,ft){return _t||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(_t,ft)}let z=C.length;function Y(nt,_t,ft){let Lt,St,ie,Vt=nt.x-_t.x,fe=nt.y-_t.y,_e=ft.x-nt.x,Se=ft.y-nt.y,U=Vt*Vt+fe*fe,Ye=Vt*Se-fe*_e;if(Math.abs(Ye)>Number.EPSILON){let ue=Math.sqrt(U),Ce=Math.sqrt(_e*_e+Se*Se),pt=_t.x-fe/ue,Ve=_t.y+Vt/ue,Zt=ft.x-Se/Ce,ee=ft.y+_e/Ce,R=((Zt-pt)*Se-(ee-Ve)*_e)/(Vt*Se-fe*_e);Lt=pt+Vt*R-nt.x,St=Ve+fe*R-nt.y;let S=Lt*Lt+St*St;if(S<=2)return new ut(Lt,St);ie=Math.sqrt(S/2)}else{let ue=!1;Vt>Number.EPSILON?_e>Number.EPSILON&&(ue=!0):Vt<-Number.EPSILON?_e<-Number.EPSILON&&(ue=!0):Math.sign(fe)===Math.sign(Se)&&(ue=!0),ue?(Lt=-fe,St=Vt,ie=Math.sqrt(U)):(Lt=Vt,St=fe,ie=Math.sqrt(U/2))}return new ut(Lt/ie,St/ie)}let D=[];for(let nt=0,_t=W.length,ft=_t-1,Lt=nt+1;nt<_t;nt++,ft++,Lt++)ft===_t&&(ft=0),Lt===_t&&(Lt=0),D[nt]=Y(W[nt],W[ft],W[Lt]);let B=[],tt,dt=D.concat();for(let nt=0,_t=k;nt<_t;nt++){let ft=L[nt];tt=[];for(let Lt=0,St=ft.length,ie=St-1,Vt=Lt+1;Lt<St;Lt++,ie++,Vt++)ie===St&&(ie=0),Vt===St&&(Vt=0),tt[Lt]=Y(ft[Lt],ft[ie],ft[Vt]);B.push(tt),dt=dt.concat(tt)}let Pt;if(g===0)Pt=is.triangulateShape(W,L);else{let nt=[],_t=[];for(let ft=0;ft<g;ft++){let Lt=ft/g,St=u*Math.cos(Lt*Math.PI/2),ie=p*Math.sin(Lt*Math.PI/2)+_;for(let Vt=0,fe=W.length;Vt<fe;Vt++){let _e=Z(W[Vt],D[Vt],ie);Yt(_e.x,_e.y,-St),Lt===0&&nt.push(_e)}for(let Vt=0,fe=k;Vt<fe;Vt++){let _e=L[Vt];tt=B[Vt];let Se=[];for(let U=0,Ye=_e.length;U<Ye;U++){let ue=Z(_e[U],tt[U],ie);Yt(ue.x,ue.y,-St),Lt===0&&Se.push(ue)}Lt===0&&_t.push(Se)}}Pt=is.triangulateShape(nt,_t)}let J=Pt.length,gt=p+_;for(let nt=0;nt<z;nt++){let _t=f?Z(C[nt],dt[nt],gt):C[nt];v?(x.copy(b.normals[0]).multiplyScalar(_t.x),T.copy(b.binormals[0]).multiplyScalar(_t.y),E.copy(A[0]).add(x).add(T),Yt(E.x,E.y,E.z)):Yt(_t.x,_t.y,0)}for(let nt=1;nt<=d;nt++)for(let _t=0;_t<z;_t++){let ft=f?Z(C[_t],dt[_t],gt):C[_t];v?(x.copy(b.normals[nt]).multiplyScalar(ft.x),T.copy(b.binormals[nt]).multiplyScalar(ft.y),E.copy(A[nt]).add(x).add(T),Yt(E.x,E.y,E.z)):Yt(ft.x,ft.y,h/d*nt)}for(let nt=g-1;nt>=0;nt--){let _t=nt/g,ft=u*Math.cos(_t*Math.PI/2),Lt=p*Math.sin(_t*Math.PI/2)+_;for(let St=0,ie=W.length;St<ie;St++){let Vt=Z(W[St],D[St],Lt);Yt(Vt.x,Vt.y,h+ft)}for(let St=0,ie=L.length;St<ie;St++){let Vt=L[St];tt=B[St];for(let fe=0,_e=Vt.length;fe<_e;fe++){let Se=Z(Vt[fe],tt[fe],Lt);v?Yt(Se.x,Se.y+A[d-1].y,A[d-1].x+ft):Yt(Se.x,Se.y,h+ft)}}}It(),Gt();function It(){let nt=s.length/3;if(f){let _t=0,ft=z*_t;for(let Lt=0;Lt<J;Lt++){let St=Pt[Lt];Ne(St[2]+ft,St[1]+ft,St[0]+ft)}_t=d+g*2,ft=z*_t;for(let Lt=0;Lt<J;Lt++){let St=Pt[Lt];Ne(St[0]+ft,St[1]+ft,St[2]+ft)}}else{for(let _t=0;_t<J;_t++){let ft=Pt[_t];Ne(ft[2],ft[1],ft[0])}for(let _t=0;_t<J;_t++){let ft=Pt[_t];Ne(ft[0]+z*d,ft[1]+z*d,ft[2]+z*d)}}i.addGroup(nt,s.length/3-nt,0)}function Gt(){let nt=s.length/3,_t=0;At(W,_t),_t+=W.length;for(let ft=0,Lt=L.length;ft<Lt;ft++){let St=L[ft];At(St,_t),_t+=St.length}i.addGroup(nt,s.length/3-nt,1)}function At(nt,_t){let ft=nt.length;for(;--ft>=0;){let Lt=ft,St=ft-1;St<0&&(St=nt.length-1);for(let ie=0,Vt=d+g*2;ie<Vt;ie++){let fe=z*ie,_e=z*(ie+1),Se=_t+Lt+fe,U=_t+St+fe,Ye=_t+St+_e,ue=_t+Lt+_e;$t(Se,U,Ye,ue)}}}function Yt(nt,_t,ft){c.push(nt),c.push(_t),c.push(ft)}function Ne(nt,_t,ft){de(nt),de(_t),de(ft);let Lt=s.length/3,St=M.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);Me(St[0]),Me(St[1]),Me(St[2])}function $t(nt,_t,ft,Lt){de(nt),de(_t),de(Lt),de(_t),de(ft),de(Lt);let St=s.length/3,ie=M.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);Me(ie[0]),Me(ie[1]),Me(ie[3]),Me(ie[1]),Me(ie[2]),Me(ie[3])}function de(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Me(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return im(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vo[s.type]().fromJSON(s)),new n(i,t.options)}},nm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],d=t[s*3+1];return[new ut(r,a),new ut(o,c),new ut(l,d)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],d=t[i*3+1],h=t[i*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new ut(a,1-c),new ut(l,1-h),new ut(f,1-p),new ut(_,1-m)]:[new ut(o,1-c),new ut(d,1-h),new ut(u,1-p),new ut(g,1-m)]}};function im(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var li=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,h=t/o,f=e/c,u=[],p=[],_=[],g=[];for(let m=0;m<d;m++){let M=m*f-a;for(let A=0;A<l;A++){let v=A*h-r;p.push(v,-M,0),_.push(0,0,1),g.push(A/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let A=M+l*m,v=M+l*(m+1),b=M+1+l*(m+1),T=M+1+l*m;u.push(A,v,T),u.push(v,b,T)}this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ki=class n extends Mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,d=[],h=new I,f=new I,u=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let M=[],A=m/i,v=a+A*o,b=t*Math.cos(v),T=Math.sqrt(t*t-b*b),x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let O=E/e,C=s+O*r;h.x=-T*Math.cos(C),h.y=b,h.z=T*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(O+x,1-A),M.push(l++)}d.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let A=d[m][M+1],v=d[m][M],b=d[m+1][M],T=d[m+1][M+1];(m!==0||a>0)&&u.push(A,v,T),(m!==i-1||c<Math.PI)&&u.push(v,b,T)}this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(_,3)),this.setAttribute("uv",new Je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class n extends Mn{constructor(t=new Br(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ut,d=new I,h=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(u,2));function _(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),M(),m()}function g(A){d=t.getPointAt(A/e,d);let v=a.normals[A],b=a.binormals[A];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,E=Math.sin(x),O=-Math.cos(x);c.x=O*v.x+E*b.x,c.y=O*v.y+E*b.y,c.z=O*v.z+E*b.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,h.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let v=1;v<=s;v++){let b=(s+1)*(A-1)+(v-1),T=(s+1)*A+(v-1),x=(s+1)*A+v,E=(s+1)*(A-1)+v;p.push(b,T,E),p.push(T,x,E)}}function M(){for(let A=0;A<=e;A++)for(let v=0;v<=s;v++)l.x=A/e,l.y=v/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function us(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qd(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=us(n[e]);for(let s in i)t[s]=i[s]}return t}function qd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function sm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Sl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Vh={clone:us,merge:pn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wo=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},as=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=v0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xs=class extends as{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var To=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends zi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-i;break;case Bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,c=2*i-e;break;case Bc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,d=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,M=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,A=(-1-u)*g+(1.5+u)*_+.5*p,v=u*g-u*_;for(let b=0;b!==o;++b)r[b]=m*a[d+b]+M*a[l+b]+A*a[c+b]+v*a[h+b];return r}},bo=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=(i-e)/(s-e),h=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*d;return r}},Ro=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Co=class extends zi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let _=a[l+p],g=a[c+p],m=u*f+p*2,M=h[m],A=h[m+1],v=t*f+p*2,b=d[v],T=d[v+1],x=cm(i,e,M,b,s);r[p]=Gh(x,_,A,T,g)}return r}};function Gh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function om(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function cm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Gh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=om(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ja(t.settings)&&(i.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ja(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ja(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&lp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],d=t[o+1];if(l!==d&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*i,f=h-i,u=h+i;for(let p=0;p!==i;++p){let _=e[h+p];if(_!==e[f+p]||_!==e[u+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $d(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=ho;var Vi=class extends Dn{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Sr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Po.prototype.ValueTypeName="color";var Io=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Io.prototype.ValueTypeName="number";var Lo=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let d=l+o;l!==d;l+=4)ci.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xr=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Lo(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Dn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Sr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Do.prototype.ValueTypeName="vector";var No=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=l.length;h<f;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hh=new No,Uo=class{constructor(t){this.manager=t!==void 0?t:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ys=class extends qs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new we,Zd=new I,Jd=new I,qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new I,ja=new ci,si=new I,Yr=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,ja,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ka,ja,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new I,Kd=new ut,jd=new ut,hn=class extends Yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Kd,jd),e.subVectors(jd,Kd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends qr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},$r=class extends qs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends Yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hc=class extends qr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Ps=1,$s=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Cs,Ps,t,e);s.layers=this.layers,this.add(s);let r=new hn(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new hn(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new hn(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let c=new hn(Cs,Ps,t,e);c.layers=this.layers,this.add(c);let l=new hn(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fo=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wl="\\[\\]\\.:\\/",lm=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",dm="[^"+wl.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",Tl),fm=/(WCOD+)?/.source.replace("WCOD",dm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),mm=new RegExp("^"+hm+fm+um+pm+"$"),gm=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Wc=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(i)||Qa.includes(e.objectIndex)||Qa.includes(s)||Qa.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Wc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iy=new Float32Array(1);var Qd=new we,Jr=class{constructor(t,e,i=0,s=1/0){this.ray=new Pr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,i=[]){return Xc(t,this,i,e),i.sort(th),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,i,e);return i.sort(th),i}};function th(n,t){return n.distance-t.distance}function Xc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Xc(r[a],t,e,!0)}}var qc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Al(n,t,e,i){let s=_m(i);switch(e){case fl:return n*t;case pl:return n*t/s.components*s.byteLength;case Go:return n*t/s.components*s.byteLength;case Xi:return n*t*2/s.components*s.byteLength;case Ho:return n*t*2/s.components*s.byteLength;case ul:return n*t*3/s.components*s.byteLength;case jn:return n*t*4/s.components*s.byteLength;case Wo:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qo:case $o:return Math.max(n,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(n,8)*Math.max(t,8)/2;case Zo:case Jo:case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ko:case sa:case t0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case e0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case n0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case i0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case s0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case r0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case a0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case o0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case c0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case l0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case d0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case h0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case f0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case u0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case p0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case m0:case g0:case _0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case x0:case y0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ra:case M0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(n){switch(n){case Tn:case cl:return{byteLength:1,components:1};case Ks:case ll:case un:return{byteLength:2,components:1};case zo:case Vo:return{byteLength:2,components:4};case Kn:case ko:case An:return{byteLength:4,components:1};case dl:case hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ff(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ym(n){let t=new WeakMap;function e(c,l){let d=c.array,h=c.usage,f=d.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,d,h),c.onUploadCallback();let p;if(d instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=n.HALF_FLOAT;else if(d instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=n.SHORT;else if(d instanceof Uint32Array)p=n.UNSIGNED_INT;else if(d instanceof Int32Array)p=n.INT;else if(d instanceof Int8Array)p=n.BYTE;else if(d instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,d){let h=l.array,f=l.updateRanges;if(n.bindBuffer(d,c),f.length===0)n.bufferSubData(d,0,h);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let _=f[u],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];n.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Nm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,_g=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,s1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,x1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,C1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,F1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,O1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,z1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V1=`#define PHONG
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
}`,G1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,H1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,X1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,Z1=`#include <common>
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
}`,J1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,K1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Mm,alphahash_pars_fragment:vm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Am,aomap_fragment:Em,aomap_pars_fragment:bm,batching_pars_vertex:Rm,batching_vertex:Cm,begin_vertex:Pm,beginnormal_vertex:Im,bsdfs:Lm,iridescence_fragment:Dm,bumpmap_pars_fragment:Nm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Bm,color_fragment:km,color_pars_fragment:zm,color_pars_vertex:Vm,color_vertex:Gm,common:Hm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:$m,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:Km,envmap_common_pars_fragment:jm,envmap_pars_fragment:Qm,envmap_pars_vertex:tg,envmap_physical_pars_fragment:hg,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:cg,lights_lambert_pars_fragment:lg,lights_pars_begin:dg,lights_toon_fragment:fg,lights_toon_pars_fragment:ug,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:_g,lights_fragment_begin:xg,lights_fragment_maps:yg,lights_fragment_end:Mg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Ag,map_fragment:Eg,map_pars_fragment:bg,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ng,morphtarget_pars_vertex:Ug,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:kg,normal_pars_vertex:zg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:$g,premultiplied_alpha_fragment:Zg,project_vertex:Jg,dithering_fragment:Kg,dithering_pars_fragment:jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:c1,specularmap_fragment:l1,specularmap_pars_fragment:d1,tonemapping_fragment:h1,tonemapping_pars_fragment:f1,transmission_fragment:u1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:_1,worldpos_vertex:x1,background_vert:y1,background_frag:M1,backgroundCube_vert:v1,backgroundCube_frag:S1,cube_vert:w1,cube_frag:T1,depth_vert:A1,depth_frag:E1,distance_vert:b1,distance_frag:R1,equirect_vert:C1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:L1,meshbasic_vert:D1,meshbasic_frag:N1,meshlambert_vert:U1,meshlambert_frag:F1,meshmatcap_vert:O1,meshmatcap_frag:B1,meshnormal_vert:k1,meshnormal_frag:z1,meshphong_vert:V1,meshphong_frag:G1,meshphysical_vert:H1,meshphysical_frag:W1,meshtoon_vert:X1,meshtoon_frag:q1,points_vert:Y1,points_frag:$1,shadow_vert:Z1,shadow_frag:J1,sprite_vert:K1,sprite_frag:j1},ca=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ir(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:Ai});r.uniforms.tEquirect.value=e;let a=new fn(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=nn),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},A0=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new fn(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ei||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function E0(n,t,e){return new ca(n,{minFilter:hs,generateMipmaps:t,type:un,colorSpace:wr,depthBuffer:e})}function er(n,t,e){return new Gn({name:n,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:sn,blending:Ai,depthTest:!1,depthWrite:!1})}function Wh(n){return er(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xh(n){return er(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q1=256,qh=256,t2=512,Rl=class{constructor(t){this._cubeMapGenerator=new A0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(S0(6/r),16),Q1),o=Math.min(2*a,qh),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=E0(a,!1,!1),i.texture.minFilter=nn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=e2());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ei||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(S0(s),qh),t2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=E0(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function e2(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Rt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ui={basic:{uniforms:pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:pn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:pn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:pn([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:pn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:pn([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:pn([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:pn([Rt.common,Rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:pn([Rt.lights,Rt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ui.physical={uniforms:pn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var w0={r:0,b:0,g:0},n2=new we,uf=new te;uf.set(-1,0,0,0,1,0,0,0,1);function i2(n,t,e,i,s,r){let a=new qt(0),o=s===!0?0:1,c,l,d=null,h=0,f=null,u=new WeakMap,p=null;function _(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Ei||x===Wi||x===jr||x===Qr)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(b):T=t.get(T)}return T}function g(b){let T=b.background,x=u.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(b,x));let E=b.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==E){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new Rl(n)),x.renderTarget=p.fromTexture(T,E,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(b){let T=!1,x=_(b);x===null?A(a,o):x&&x.isColor&&(A(x,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,T){let x=_(T);x&&x.isCubeTexture?(l===void 0&&(l=new fn(new In(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:us(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n2.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uf),l.material.toneMapped=ye.getTransfer(x.colorSpace)!==be,(d!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new fn(new li(2,2),new Gn({name:"BackgroundMaterial",uniforms:us(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ye.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function A(b,T){b.getRGB(w0,Sl(n)),e.buffers.color.setClear(w0.r,w0.g,w0.b,T,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:m,addToRenderList:M,dispose:v}}function s2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(L,H,F,k,W){let Z=!1,z=h(L,k,F,H);r!==z&&(r=z,l(r.object)),Z=u(L,k,F,W),Z&&p(L,k,F,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(L,H,F,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function d(L){return n.deleteVertexArray(L)}function h(L,H,F,k){let W=k.wireframe===!0,Z=i[H.id];Z===void 0&&(Z={},i[H.id]=Z);let z=L.isInstancedMesh===!0?L.id:0,Y=Z[z];Y===void 0&&(Y={},Z[z]=Y);let D=Y[F.id];D===void 0&&(D={},Y[F.id]=D);let B=D[W];return B===void 0&&(B=f(c()),D[W]=B),B}function f(L){let H=[],F=[],k=[];for(let W=0;W<e;W++)H[W]=0,F[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:k,object:L,attributes:{},index:null}}function u(L,H,F,k){let W=r.attributes,Z=H.attributes,z=0,Y=F.getAttributes();for(let D in Y)if(Y[D].location>=0){let tt=W[D],dt=Z[D];if(dt===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),tt===void 0||tt.attribute!==dt||dt&&tt.data!==dt.data)return!0;z++}return r.attributesNum!==z||r.index!==k}function p(L,H,F,k){let W={},Z=H.attributes,z=0,Y=F.getAttributes();for(let D in Y)if(Y[D].location>=0){let tt=Z[D];tt===void 0&&(D==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),D==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor));let dt={};dt.attribute=tt,tt&&tt.data&&(dt.data=tt.data),W[D]=dt,z++}r.attributes=W,r.attributesNum=z,r.index=k}function _(){let L=r.newAttributes;for(let H=0,F=L.length;H<F;H++)L[H]=0}function g(L){m(L,0)}function m(L,H){let F=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;F[L]=1,k[L]===0&&(n.enableVertexAttribArray(L),k[L]=1),W[L]!==H&&(n.vertexAttribDivisor(L,H),W[L]=H)}function M(){let L=r.newAttributes,H=r.enabledAttributes;for(let F=0,k=H.length;F<k;F++)H[F]!==L[F]&&(n.disableVertexAttribArray(F),H[F]=0)}function A(L,H,F,k,W,Z,z){z===!0?n.vertexAttribIPointer(L,H,F,W,Z):n.vertexAttribPointer(L,H,F,k,W,Z)}function v(L,H,F,k){_();let W=k.attributes,Z=F.getAttributes(),z=H.defaultAttributeValues;for(let Y in Z){let D=Z[Y];if(D.location>=0){let B=W[Y];if(B===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let tt=B.normalized,dt=B.itemSize,Pt=t.get(B);if(Pt===void 0)continue;let J=Pt.buffer,gt=Pt.type,It=Pt.bytesPerElement,Gt=gt===n.INT||gt===n.UNSIGNED_INT||B.gpuType===ko;if(B.isInterleavedBufferAttribute){let At=B.data,Yt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Ne=B.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let $t=0;$t<D.locationSize;$t++)m(D.location+$t,At.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let $t=0;$t<D.locationSize;$t++)g(D.location+$t);n.bindBuffer(n.ARRAY_BUFFER,J);for(let $t=0;$t<D.locationSize;$t++)A(D.location+$t,dt/D.locationSize,gt,tt,Yt*It,(Ne+dt/D.locationSize*$t)*It,Gt)}else{if(B.isInstancedBufferAttribute){for(let At=0;At<D.locationSize;At++)m(D.location+At,B.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let At=0;At<D.locationSize;At++)g(D.location+At);n.bindBuffer(n.ARRAY_BUFFER,J);for(let At=0;At<D.locationSize;At++)A(D.location+At,dt/D.locationSize,gt,tt,dt*It,dt/D.locationSize*At*It,Gt)}}else if(z!==void 0){let tt=z[Y];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(D.location,tt);break;case 3:n.vertexAttrib3fv(D.location,tt);break;case 4:n.vertexAttrib4fv(D.location,tt);break;default:n.vertexAttrib1fv(D.location,tt)}}}}M()}function b(){O();for(let L in i){let H=i[L];for(let F in H){let k=H[F];for(let W in k){let Z=k[W];for(let z in Z)d(Z[z].object),delete Z[z];delete k[W]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let H=i[L.id];for(let F in H){let k=H[F];for(let W in k){let Z=k[W];for(let z in Z)d(Z[z].object),delete Z[z];delete k[W]}}delete i[L.id]}function x(L){for(let H in i){let F=i[H];for(let k in F){let W=F[k];if(W[L.id]===void 0)continue;let Z=W[L.id];for(let z in Z)d(Z[z].object),delete Z[z];delete W[L.id]}}}function E(L){for(let H in i){let F=i[H],k=L.isInstancedMesh===!0?L.id:0,W=F[k];if(W!==void 0){for(let Z in W){let z=W[Z];for(let Y in z)d(z[Y].object),delete z[Y];delete W[Z]}delete F[k],Object.keys(F).length===0&&delete i[H]}}}function O(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function r2(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let f=0;for(let u=0;u<d;u++)f+=l[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==jn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==An&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(jt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:v,maxSamples:b,samples:T}}function o2(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Jn,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let u=h.length!==0||f||i!==0||s;return s=f,i=h.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,u){let p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?d(null):l();else{let M=r?0:i,A=M*4,v=m.clippingState||null;c.value=v,v=d(p,f,A,u);for(let b=0;b!==A;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,f,u,p){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=u+_*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,v=u;A!==_;++A,v+=4)a.copy(h[A]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Yh=256,c2=3,l2=20,pf=256,mf=16,d2=3,h2=new I,f2=new qt,tr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new A0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=h2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,u=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(f2));let g=new $s(i,s,d);return g.position.copy(o),g.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=u,c.autoClearStencil=p,t.background=_,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yh,S0(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===Wi?this._setSize(t.image.length===0?Yh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=E0(t,!1,!1),i=Math.log2(t)-c2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=E0(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u2(),this._integrationMaterial=p2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-d2)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function u2(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p2(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m2(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function g2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===jr||u===Qr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new ca(p.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===jr||u===Qr,_=u===Ei||u===Wi;if(p||_){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new tr(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return p&&M&&M.height>0||_&&M&&c(M)?(i===null&&(i=new tr(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function o(f,u){return u===jr?f.mapping=Ei:u===Qr&&(f.mapping=Wi),f}function c(f){let u=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&u++;return u===p}function l(f){let u=f.target;u.removeEventListener("dispose",l);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(f){let u=f.target;u.removeEventListener("dispose",d);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function _2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&kn("WebGLRenderer: "+i+" extension not supported."),s}}}function x2(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function d(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function h(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=_!==null?_.count:g.count-1,A=g.count>=65535?Cr:Rr,v=new A(Math.ceil(M/3)*6,1),b=v.array;if(_!==null){let x=_.array;m=_.version;for(let E=0,O=0;E<M;E+=3){let C=x[E+0],L=x[E+1],H=x[E+2];b[O++]=C,b[O++]=L,b[O++]=L,b[O++]=H,b[O++]=H,b[O++]=C}}else{m=g.version;for(let x=0,E=0;x<M;x+=3){let O=x+0,C=x+1,L=x+2;b[E++]=O,b[E++]=C,b[E++]=C,b[E++]=L,b[E++]=L,b[E++]=O}}v.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function f(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&h(p)}else h(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:d,getWireframeAttribute:f,dispose:u}}function y2(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function l(h,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,h*a,u),e.update(f,i,u))}function d(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function M2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function v2(n,t,e){let i=new WeakMap,s=new De;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==h){let O=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;u===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let v=o.attributes.position.count*A,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*b*4*h),x=new Er(T,v,b,h);x.type=An,x.needsUpdate=!0;let E=A*4;for(let C=0;C<h;C++){let L=g[C],H=m[C],F=M[C],k=v*b*4*C;for(let W=0;W<L.count;W++){let Z=W*E;u===!0&&(s.fromBufferAttribute(L,W),T[k+Z+0]=s.x,T[k+Z+1]=s.y,T[k+Z+2]=s.z,T[k+Z+3]=0),p===!0&&(s.fromBufferAttribute(H,W),T[k+Z+4]=s.x,T[k+Z+5]=s.y,T[k+Z+6]=s.z,T[k+Z+7]=0),_===!0&&(s.fromBufferAttribute(F,W),T[k+Z+8]=s.x,T[k+Z+9]=s.y,T[k+Z+10]=s.z,T[k+Z+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new ut(v,b)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let p=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function S2(n,t,e,i,s){let r=new WeakMap;function a(l){let d=s.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return f}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var w2={[Qc]:"LINEAR_TONE_MAPPING",[tl]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function T2(n,t,e,i,s,r){let a=new yn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new Mn;d.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Je([0,2,0,0,2,0],2));let h=new wo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fn(d,h),u=new os(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,M=null,A=[],v=!1,b=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),c!==null&&c.setSize(T,x);for(let E=0;E<A.length;E++){let O=A[E];O.setSize&&O.setSize(T,x)}},this.setEffects=function(T){A=T,v=A.length>0&&A[0].isRenderPass===!0;let x=a.width,E=a.height;A.length>0&&o===null&&(o=new yn(x,E,{type:un,depthBuffer:!1,stencilBuffer:!1}),c=new yn(x,E,{type:un,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&A.some(C=>C.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&l===null&&(l=new Ti(x,E),r===!0&&(l.format=hi,l.type=fs)),a.dispose(),a.depthTexture=O?l:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let C=0;C<A.length;C++){let L=A[C];L.setSize&&L.setSize(x,E),O&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(T,x){if(g||T.toneMapping===di&&A.length===0)return!1;if(M=x,x!==null){let E=x.width,O=x.height;(a.width!==E||a.height!==O)&&this.setSize(E,O)}return v===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=di,!0},this.hasRenderPass=function(){return v},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),E=(x-b)/1e3;b=x;let O=a,C=o;for(let L=0;L<A.length;L++){let H=A[L];H.enabled!==!1&&(H.render(T,C,O,E),H.needsSwap!==!1&&(O=C,C=C===o?c:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,h.defines={},ye.getTransfer(p)===be&&(h.defines.SRGB_TRANSFER="");let L=w2[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(M),T.render(f,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var gf=new an,_f=new Ti(1,1),xf=new Dr(1),yf=new Er,Mf=new mo,vf=new Ir,$h=[],Zh=[],Jh=new Float32Array(16),Kh=new Float32Array(9),jh=new Float32Array(4);function nr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function R0(n,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function A2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function R2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function C2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;jh.set(i),n.uniformMatrix2fv(this.addr,!1,jh),Qe(e,i)}}function P2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),Qe(e,i)}}function I2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Jh.set(i),n.uniformMatrix4fv(this.addr,!1,Jh),Qe(e,i)}}function L2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function D2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function N2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function U2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function F2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function O2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function B2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function k2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function C0(n){return n.version===0&&(n.compareFunction=_l,n.needsUpdate=!0),n}function z2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=C0(_f):r=gf,e.setTexture2D(t||r,s)}function V2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mf,s)}function G2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=C0(xf):r=vf,e.setTextureCube(t||r,s)}function H2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yf,s)}function W2(n){switch(n){case 5126:return A2;case 35664:return E2;case 35665:return b2;case 35666:return R2;case 35674:return C2;case 35675:return P2;case 35676:return I2;case 5124:case 35670:return L2;case 35667:case 35671:return D2;case 35668:case 35672:return N2;case 35669:case 35673:return U2;case 5125:return F2;case 36294:return O2;case 36295:return B2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return V2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return H2}}function X2(n,t){n.uniform1fv(this.addr,t)}function q2(n,t){let e=nr(t,this.size,2);n.uniform2fv(this.addr,e)}function Y2(n,t){let e=nr(t,this.size,3);n.uniform3fv(this.addr,e)}function $2(n,t){let e=nr(t,this.size,4);n.uniform4fv(this.addr,e)}function Z2(n,t){let e=nr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function J2(n,t){let e=nr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function K2(n,t){let e=nr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function j2(n,t){n.uniform1iv(this.addr,t)}function Q2(n,t){n.uniform2iv(this.addr,t)}function t_(n,t){n.uniform3iv(this.addr,t)}function e_(n,t){n.uniform4iv(this.addr,t)}function n_(n,t){n.uniform1uiv(this.addr,t)}function i_(n,t){n.uniform2uiv(this.addr,t)}function s_(n,t){n.uniform3uiv(this.addr,t)}function r_(n,t){n.uniform4uiv(this.addr,t)}function a_(n,t,e){let i=this.cache,s=t.length,r=R0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=C0(_f):a=gf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function o_(n,t,e){let i=this.cache,s=t.length,r=R0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mf,r[a])}function c_(n,t,e){let i=this.cache,s=t.length,r=R0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=C0(xf):a=vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function l_(n,t,e){let i=this.cache,s=t.length,r=R0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yf,r[a])}function d_(n){switch(n){case 5126:return X2;case 35664:return q2;case 35665:return Y2;case 35666:return $2;case 35674:return Z2;case 35675:return J2;case 35676:return K2;case 5124:case 35670:return j2;case 35667:case 35671:return Q2;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}var Cl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=W2(e.type)}},Pl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d_(e.type)}},Il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},El=/(\w+)(\])?(\[|\.)?/g;function Qh(n,t){n.seq.push(t),n.map[t.id]=t}function h_(n,t,e){let i=n.name,s=i.length;for(El.lastIndex=0;;){let r=El.exec(i),a=El.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Qh(e,l===void 0?new Cl(o,n,t):new Pl(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Il(o),Qh(e,h)),e=h}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);h_(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function tf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var f_=37297,u_=0;function p_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ef=new te;function m_(n){ye._getMatrix(ef,ye.workingColorSpace,n);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(n)){case Tr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+p_(n.getShaderSource(t),o)}else return r}function g_(n,t){let e=m_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[Qc]:"Linear",[tl]:"Reinhard",[el]:"Cineon",[nl]:"ACESFilmic",[sl]:"AgX",[rl]:"Neutral",[il]:"Custom"};function x_(n,t){let e=__[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var T0=new I;function y_(){ye.getLuminanceCoefficients(T0);let n=T0.x.toFixed(4),t=T0.y.toFixed(4),e=T0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function v_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function S_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function oa(n){return n!==""}function sf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ll(n){return n.replace(w_,T_)}function T_(n,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ll(e)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(n){return n.replace(A_,E_)}function E_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function of(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var b_={[cs]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function R_(n){return b_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var C_={[Wi]:"ENVMAP_MODE_REFRACTION"};function P_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":C_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var I_={[jc]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[vh]:"ENVMAP_BLENDING_ADD"};function L_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":I_[n.combine]||"ENVMAP_BLENDING_NONE"}function D_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=R_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=P_(e),h=L_(e),f=M_(e),u=v_(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(oa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(oa).join(`
`),g.length>0&&(g+=`
`)):(_=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),g=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ce.tonemapping_pars_fragment:"",e.toneMapping!==di?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=Ll(a),a=sf(a,e),a=rf(a,e),o=Ll(o),o=sf(o,e),o=rf(o,e),a=af(a),o=af(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+_+a,A=m+g+o,v=tf(s,s.VERTEX_SHADER,M),b=tf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,v),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",k=L.trim(),W=H.trim(),Z=F.trim(),z=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,b);else{let D=nf(s,v,"vertex"),B=nf(s,b,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+D+`
`+B)}else k!==""?jt("WebGLProgram: Program Info Log:",k):(W===""||Z==="")&&(Y=!1);Y&&(C.diagnostics={runnable:z,programLog:k,vertexShader:{log:W,prefix:_},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(v),s.deleteShader(b),x=new Qs(s,p),E=S_(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,f_)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var N_=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Nl(t),e.set(t,i)),i}},Nl=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function U_(n){return n===Xi||n===sa||n===ra}function F_(n,t,e,i,s,r){let a=new Os,o=new Dl,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,E,O,C,L,H){let F=C.fog,k=L.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||W,Z),Y=f[x.type],D=i.precision;x.precision!==null&&(D=i.getMaxPrecision(x.precision),D!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let B=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,tt=B!==void 0?B.length:0,dt=0;k.morphAttributes.position!==void 0&&(dt=1),k.morphAttributes.normal!==void 0&&(dt=2),k.morphAttributes.color!==void 0&&(dt=3);let Pt,J,gt,It;if(Y){let bt=ui[Y];Pt=bt.vertexShader,J=bt.fragmentShader}else{Pt=x.vertexShader,J=x.fragmentShader;let bt=o.getVertexShaderStage(x),oe=o.getFragmentShaderStage(x);o.update(x,bt,oe),gt=bt.id,It=oe.id}let Gt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),Yt=L.isInstancedMesh===!0,Ne=L.isBatchedMesh===!0,$t=!!x.map,de=!!x.matcap,Me=!!z,nt=Me&&z.isPMREMTexture===!0,_t=!!x.aoMap,ft=!!x.lightMap,Lt=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,ie=!!x.displacementMap,Vt=!!x.emissiveMap,fe=!!x.metalnessMap,_e=!!x.roughnessMap,Se=x.anisotropy>0,U=x.clearcoat>0,Ye=x.diffuseRoughness>0,ue=x.dispersion>0,Ce=x.retroreflectivity>0,pt=x.iridescence>0,Ve=x.sheen>0,Zt=x.transmission>0,ee=Se&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,V=U&&!!x.clearcoatRoughnessMap,st=Ye&&!!x.diffuseRoughnessMap,et=pt&&!!x.iridescenceMap,mt=pt&&!!x.iridescenceThicknessMap,yt=Ve&&!!x.sheenColorMap,j=Ve&&!!x.sheenRoughnessMap,Q=!!x.specularMap,xt=!!x.specularColorMap,Nt=!!x.specularIntensityMap,P=Zt&&!!x.transmissionMap,K=Zt&&!!x.thicknessMap,rt=!!x.gradientMap,ht=!!x.alphaMap,wt=x.alphaTest>0,Et=!!x.alphaHash,Kt=!!x.extensions,at=di;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(at=n.toneMapping);let ae=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:J,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Ne,batchingColor:Ne&&L._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&L.instanceColor!==null,instancingMorph:Yt&&L.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$t,matcap:de,envMap:Me,envMapMode:Me&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?ae.length-1:null,envMapSize:nt?ae[0].width:null,aoMap:_t,lightMap:ft,bumpMap:Lt,normalMap:St,displacementMap:ie,emissiveMap:Vt,normalMapObjectSpace:St&&x.normalMapType===Th,normalMapTangentSpace:St&&x.normalMapType===v0,packedNormalMap:St&&x.normalMapType===v0&&U_(x.normalMap.format),metalnessMap:fe,roughnessMap:_e,anisotropy:Se,anisotropyMap:ee,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Ye,diffuseRoughnessMap:st,dispersion:ue,retroreflection:Ce,iridescence:pt,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:Ve,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:xt,specularIntensityMap:Nt,transmission:Zt,transmissionMap:P,thicknessMap:K,gradientMap:rt,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:wt,alphaHash:Et,combine:x.combine,mapUv:$t&&u(x.map.channel),aoMapUv:_t&&u(x.aoMap.channel),lightMapUv:ft&&u(x.lightMap.channel),bumpMapUv:Lt&&u(x.bumpMap.channel),normalMapUv:St&&u(x.normalMap.channel),displacementMapUv:ie&&u(x.displacementMap.channel),emissiveMapUv:Vt&&u(x.emissiveMap.channel),metalnessMapUv:fe&&u(x.metalnessMap.channel),roughnessMapUv:_e&&u(x.roughnessMap.channel),anisotropyMapUv:ee&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(x.sheenRoughnessMap.channel),specularMapUv:Q&&u(x.specularMap.channel),specularColorMapUv:xt&&u(x.specularColorMap.channel),specularIntensityMapUv:Nt&&u(x.specularIntensityMap.channel),transmissionMapUv:P&&u(x.transmissionMap.channel),thicknessMapUv:K&&u(x.thicknessMap.channel),alphaMapUv:ht&&u(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(St||Se),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&($t||ht),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:$t&&x.map.isVideoTexture===!0&&ye.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&ye.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)E.push(O),E.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(g(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let E=f[x.type],O;if(E){let C=ui[E];O=Vh.clone(C.uniforms)}else O=x.uniforms;return O}function A(x,E){let O=d.get(E);return O!==void 0?++O.usedTimes:(O=new D_(n,E,x,s),l.push(O),d.set(E,O)),O}function v(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:A,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:T}}function O_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function B_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,_,g,m){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:m},n[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=p,M.materialVariant=a(f),M.groupOrder=_,M.renderOrder=f.renderOrder,M.z=g,M.group=m),t++,M}function c(f,u,p,_,g,m,M){M.reversedDepth===!0&&(g=-g);let A=o(f,u,p,_,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function l(f,u,p,_,g,m){let M=o(f,u,p,_,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function d(f,u){e.length>1&&e.sort(f||B_),i.length>1&&i.sort(u||cf),s.length>1&&s.sort(u||cf)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function k_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new lf,n.set(i,[a])):s>=r.length?(a=new lf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new qt};break;case"SpotLight":e={position:new I,direction:new I,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function V_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var G_=0;function H_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function W_(n){let t=new z_,e=V_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new we,a=new we;function o(l){let d=0,h=0,f=0,u=0,p=0,_=0,g=0,m=0,M=0,A=0,v=0,b=0,T=0,x=0,E=0,O=0;l.sort(H_);for(let L=0,H=l.length;L<H;L++){let F=l[L],k=F.color,W=F.intensity,Z=F.distance,z=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Xi?z=F.shadow.map.texture:z=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=k.r*W,h+=k.g*W,f+=k.b*W;else if(F.isSunLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let D=F.shadow,B=e.get(F);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=B,i.sunShadowMap[p]=z;let tt=D.getViewportCount();for(let dt=0;dt<tt;dt++)i.sunShadowMatrix[_+dt]=D.getMatrix(dt),i.sunShadowCascade[_+dt]=D._cascadeData[dt];_+=tt,p++}i.sun[u]=Y,u++}else if(F.isDirectionalLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let D=F.shadow,B=e.get(F);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,i.directionalShadow[g]=B,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=F.shadow.matrix,b++}i.directional[g]=Y,g++}else if(F.isSpotLight){let Y=t.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(k).multiplyScalar(W),Y.distance=Z,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,i.spot[M]=Y;let D=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,D.updateMatrices(F),F.castShadow&&O++),i.spotLightMatrix[M]=D.matrix,F.castShadow){let B=e.get(F);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,i.spotShadow[M]=B,i.spotShadowMap[M]=z,x++}M++}else if(F.isRectAreaLight){let Y=t.get(F);Y.color.copy(k).multiplyScalar(W),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),i.rectArea[A]=Y,A++}else if(F.isPointLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let D=F.shadow,B=e.get(F);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,i.pointShadow[m]=B,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=F.shadow.matrix,T++}i.point[m]=Y,m++}else if(F.isHemisphereLight){let Y=t.get(F);Y.skyColor.copy(F.color).multiplyScalar(W),Y.groundColor.copy(F.groundColor).multiplyScalar(W),i.hemi[v]=Y,v++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==A||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==x||C.numSpotMaps!==E)&&(i.sun.length=u,i.directional.length=g,i.spot.length=M,i.rectArea.length=A,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,C.sunLength=u,C.directionalLength=g,C.pointLength=m,C.spotLength=M,C.rectAreaLength=A,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=x,C.numSpotMaps=E,i.version=G_++)}function c(l,d){let h=0,f=0,u=0,p=0,_=0,g=0,m=d.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let v=l[M];if(v.isSunLight){let b=i.sun[h];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function df(n){let t=new W_(n),e=[],i=[],s=[];function r(h){d.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function X_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new df(n),t.set(s,[o])):r>=a.length?(o=new df(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Z_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],hf=new we,aa=new I,bl=new I;function J_(n,t,e){let i=new Bi,s=new ut,r=new ut,a=new De,o=new To,c=new Ao,l={},d=e.maxTextureSize,h={[Hi]:sn,[sn]:Hi,[vn]:vn},f=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Mn;p.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fn(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let m=this.type;this.render=function(T,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===ih&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let O=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ai),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=T.length;k<W;k++){let Z=T[k],z=Z.shadow;if(z===void 0){jt("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=D,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zs){if(Z.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new yn(s.x,s.y,{format:Xi,type:un,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new Ti(s.x,s.y,An),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze}else Z.isPointLight?(z.map=new ca(s.x),z.map.depthTexture=new Dr(s.x,Kn)):(z.map=new yn(s.x,s.y),z.map.depthTexture=new Ti(s.x,s.y,Kn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=ai,this.type===cs?(z.map.depthTexture.compareFunction=D?gl:ml,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let B=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,E);let tt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let dt=0;dt<B;dt++){let Pt=z.getCamera(dt);if(Z.isPointLight){let J=z.camera,gt=z.matrix,It=Z.distance||J.far;It!==J.far&&(J.far=It,J.updateProjectionMatrix()),aa.setFromMatrixPosition(Z.matrixWorld),J.position.copy(aa),bl.copy(J.position),bl.add($_[dt]),J.up.copy(Z_[dt]),J.lookAt(bl),J.updateMatrixWorld(),gt.makeTranslation(-aa.x,-aa.y,-aa.z),hf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(hf,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(z.map),n.clear());let J=z.getViewport(dt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(a)}i=z.getFrustum(dt),v(x,E,Pt,Z,tt,this.type)}z.isPointLightShadow!==!0&&this.type===Zs&&M(z,E),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,C,L)};function M(T,x){let E=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new yn(s.x,s.y,{format:Xi,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,u,_,null)}function A(T,x,E,O){let C=null,L=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)C=L;else if(C=E.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=C.uuid,F=x.uuid,k=l[H];k===void 0&&(k={},l[H]=k);let W=k[F];W===void 0&&(W=C.clone(),k[F]=W,x.addEventListener("dispose",b)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,O===Zs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=E}return C}function v(T,x,E,O,C,L){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Zs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let k=t.update(T),W=T.material;if(Array.isArray(W)){let Z=k.groups;for(let z=0,Y=Z.length;z<Y;z++){let D=Z[z],B=W[D.materialIndex];if(B&&B.visible){let tt=A(T,B,O,L);T.onBeforeShadow(n,T,x,E,k,tt,D),n.renderBufferDirect(E,null,k,tt,T,D),T.onAfterShadow(n,T,x,E,k,tt,D)}}}else if(W.visible){let Z=A(T,W,O,L);T.onBeforeShadow(n,T,x,E,k,Z,null),n.renderBufferDirect(E,null,k,Z,T,null),T.onAfterShadow(n,T,x,E,k,Z,null)}}let F=T.children;for(let k=0,W=F.length;k<W;k++)v(F[k],x,E,O,C,L)}function b(T){T.target.removeEventListener("dispose",b);for(let E in l){let O=l[E],C=T.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function K_(n,t){function e(){let P=!1,K=new De,rt=null,ht=new De(0,0,0,0);return{setMask:function(wt){rt!==wt&&!P&&(n.colorMask(wt,wt,wt,wt),rt=wt)},setLocked:function(wt){P=wt},setClear:function(wt,Et,Kt,at,ae){ae===!0&&(wt*=at,Et*=at,Kt*=at),K.set(wt,Et,Kt,at),ht.equals(K)===!1&&(n.clearColor(wt,Et,Kt,at),ht.copy(K))},reset:function(){P=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let P=!1,K=!1,rt=null,ht=null,wt=null;return{setReversed:function(Et){if(K!==Et){let Kt=t.get("EXT_clip_control");Et?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),K=Et;let at=wt;wt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(Et){Et?At(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(Et){rt!==Et&&!P&&(n.depthMask(Et),rt=Et)},setFunc:function(Et){if(K&&(Et=Uh[Et]),ht!==Et){switch(Et){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case co:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Et}},setLocked:function(Et){P=Et},setClear:function(Et){wt!==Et&&(wt=Et,K&&(Et=1-Et),n.clearDepth(Et))},reset:function(){P=!1,rt=null,ht=null,wt=null,K=!1}}}function s(){let P=!1,K=null,rt=null,ht=null,wt=null,Et=null,Kt=null,at=null,ae=null;return{setTest:function(kt){P||(kt?At(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(kt){K!==kt&&!P&&(n.stencilMask(kt),K=kt)},setFunc:function(kt,bt,oe){(rt!==kt||ht!==bt||wt!==oe)&&(n.stencilFunc(kt,bt,oe),rt=kt,ht=bt,wt=oe)},setOp:function(kt,bt,oe){(Et!==kt||Kt!==bt||at!==oe)&&(n.stencilOp(kt,bt,oe),Et=kt,Kt=bt,at=oe)},setLocked:function(kt){P=kt},setClear:function(kt){ae!==kt&&(n.clearStencil(kt),ae=kt)},reset:function(){P=!1,K=null,rt=null,ht=null,wt=null,Et=null,Kt=null,at=null,ae=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,d={},h={},f={},u=new WeakMap,p=[],_=null,g=!1,m=null,M=null,A=null,v=null,b=null,T=null,x=null,E=new qt(0,0,0),O=0,C=!1,L=null,H=null,F=null,k=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=Y>=2);let B=null,tt={},dt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),J=new De().fromArray(dt),gt=new De().fromArray(Pt);function It(P,K,rt,ht){let wt=new Uint8Array(4),Et=n.createTexture();n.bindTexture(P,Et),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<rt;Kt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(K+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return Et}let Gt={};Gt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(n.DEPTH_TEST),a.setFunc(Ls),St(!1),ie(Yc),At(n.CULL_FACE),ft(Ai);function At(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Yt(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Ne(P,K){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[P]===K?!1:(n.bindFramebuffer(P,K),f[P]=K,!0)}function $t(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function de(P,K){let rt=p,ht=!1;if(P){rt=u.get(K),rt===void 0&&(rt=[],u.set(K,rt));let wt=P.textures;if(rt.length!==wt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Kt=wt.length;Et<Kt;Et++)rt[Et]=n.COLOR_ATTACHMENT0+Et;rt.length=wt.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function Me(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let nt={[ls]:n.FUNC_ADD,[sh]:n.FUNC_SUBTRACT,[rh]:n.FUNC_REVERSE_SUBTRACT};nt[ah]=n.MIN,nt[oh]=n.MAX;let _t={[ch]:n.ZERO,[ds]:n.ONE,[lh]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[mh]:n.SRC_ALPHA_SATURATE,[uh]:n.DST_COLOR,[hh]:n.DST_ALPHA,[dh]:n.ONE_MINUS_SRC_COLOR,[Kc]:n.ONE_MINUS_SRC_ALPHA,[ph]:n.ONE_MINUS_DST_COLOR,[fh]:n.ONE_MINUS_DST_ALPHA,[gh]:n.CONSTANT_COLOR,[_h]:n.ONE_MINUS_CONSTANT_COLOR,[xh]:n.CONSTANT_ALPHA,[yh]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(P,K,rt,ht,wt,Et,Kt,at,ae,kt){if(P===Ai){g===!0&&(Yt(n.BLEND),g=!1);return}if(g===!1&&(At(n.BLEND),g=!0),P!==Oo){if(P!==m||kt!==C){if((M!==ls||b!==ls)&&(n.blendEquation(n.FUNC_ADD),M=ls,b=ls),kt)switch(P){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Jt("WebGLState: Invalid blending: ",P);break}else switch(P){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",P);break}A=null,v=null,T=null,x=null,E.set(0,0,0),O=0,m=P,C=kt}return}wt=wt||K,Et=Et||rt,Kt=Kt||ht,(K!==M||wt!==b)&&(n.blendEquationSeparate(nt[K],nt[wt]),M=K,b=wt),(rt!==A||ht!==v||Et!==T||Kt!==x)&&(n.blendFuncSeparate(_t[rt],_t[ht],_t[Et],_t[Kt]),A=rt,v=ht,T=Et,x=Kt),(at.equals(E)===!1||ae!==O)&&(n.blendColor(at.r,at.g,at.b,ae),E.copy(at),O=ae),m=P,C=!1}function Lt(P,K){P.side===vn?Yt(n.CULL_FACE):At(n.CULL_FACE);let rt=P.side===sn;K&&(rt=!rt),St(rt),P.blending===Js&&P.transparent===!1?ft(Ai):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ht=P.stencilWrite;o.setTest(ht),ht&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),fe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function ie(P){P!==eh?(At(n.CULL_FACE),P!==H&&(P===Yc?n.cullFace(n.BACK):P===nh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),H=P}function Vt(P){P!==F&&(z&&n.lineWidth(P),F=P)}function fe(P,K,rt){P?(At(n.POLYGON_OFFSET_FILL),(k!==K||W!==rt)&&(k=K,W=rt,a.getReversed()&&(K=-K,rt=-rt),n.polygonOffset(K,rt))):Yt(n.POLYGON_OFFSET_FILL)}function _e(P){P?At(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function Se(P){P===void 0&&(P=n.TEXTURE0+Z-1),B!==P&&(n.activeTexture(P),B=P)}function U(P,K,rt){rt===void 0&&(B===null?rt=n.TEXTURE0+Z-1:rt=B);let ht=tt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},tt[rt]=ht),(ht.type!==P||ht.texture!==K)&&(B!==rt&&(n.activeTexture(rt),B=rt),n.bindTexture(P,K||Gt[P]),ht.type=P,ht.texture=K)}function Ye(){let P=tt[B];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ue(){try{n.compressedTexImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Ce(){try{n.compressedTexImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function pt(){try{n.texSubImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function S(){try{n.texStorage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function V(){try{n.texImage2D(...arguments)}catch(P){Jt("WebGLState:",P)}}function st(){try{n.texImage3D(...arguments)}catch(P){Jt("WebGLState:",P)}}function et(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function mt(P,K){h[P]!==K&&(n.pixelStorei(P,K),h[P]=K)}function yt(P){J.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function j(P){gt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function Q(P,K){let rt=l.get(K);rt===void 0&&(rt=new WeakMap,l.set(K,rt));let ht=rt.get(P);ht===void 0&&(ht=n.getUniformBlockIndex(K,P.name),n.uniformBlockBinding(K,ht,ht),rt.set(P,ht))}function xt(P,K,rt){let wt=l.get(K).get(P);c[wt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,rt),c[wt]=rt)}function Nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},B=null,tt={},f={},c={},u=new WeakMap,p=[],_=null,g=!1,m=null,M=null,A=null,v=null,b=null,T=null,x=null,E=new qt(0,0,0),O=0,C=!1,L=null,H=null,F=null,k=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Yt,bindFramebuffer:Ne,getBoundFramebuffer:$t,drawBuffers:de,useProgram:Me,setBlending:ft,setMaterial:Lt,setFlipSided:St,setCullFace:ie,setLineWidth:Vt,setPolygonOffset:fe,setScissorTest:_e,activeTexture:Se,bindTexture:U,unbindTexture:Ye,compressedTexImage2D:ue,compressedTexImage3D:Ce,texImage2D:V,texImage3D:st,pixelStorei:mt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:xt,texStorage2D:R,texStorage3D:S,texSubImage2D:pt,texSubImage3D:Ve,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ee,scissor:yt,viewport:j,reset:Nt}}function j_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,d=new WeakMap,h=new Set,f,u=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):Ar("canvas")}function M(R,S,V){let st=1,et=ee(R);if((et.width>V||et.height>V)&&(st=V/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let mt=Math.floor(st*et.width),yt=Math.floor(st*et.height);f===void 0&&(f=m(mt,yt));let j=S?m(mt,yt):f;return j.width=mt,j.height=yt,j.getContext("2d").drawImage(R,0,0,mt,yt),jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+yt+")."),j}else return"data"in R&&jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function A(R){return R.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,S,V,st,et,mt=!1){if(R!==null){if(n[R]!==void 0)return n[R];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),V===n.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),S===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),V===n.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),V===n.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),S===n.RGBA){let Q=mt?Tr:ye.getTransfer(et);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=Q===be?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),V===n.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,S){let V;return R?S===null||S===Kn||S===fs?V=n.DEPTH24_STENCIL8:S===An?V=n.DEPTH32F_STENCIL8:S===Ks&&(V=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Kn||S===fs?V=n.DEPTH_COMPONENT24:S===An?V=n.DEPTH_COMPONENT32F:S===Ks&&(V=n.DEPTH_COMPONENT16),V}function E(R,S){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==ze&&R.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function O(R){let S=new WeakRef(R);i.get(R).__ref=S,p.add(S),_.register(R,S,S)}function C(R){let S=i.get(R).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function L(R){F(R.target)}function H(R){k(R.target)}function F(R){R.removeEventListener("dispose",L),C(R),Z(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function k(R){R.removeEventListener("dispose",H),C(R),Y(R)}function W(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):F(S))}p.clear(),h.clear()}function Z(R){let S=i.get(R);if(S.__webglInit===void 0)return;let V=R.source,st=u.get(V);if(st){let et=st[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(R),Object.keys(st).length===0&&u.delete(V)}i.remove(R)}function z(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let V=R.source,st=u.get(V);delete st[S.__cacheKey],a.memory.textures--}function Y(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&F(V),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let mt=0;mt<S.__webglFramebuffer[et].length;mt++)n.deleteFramebuffer(S.__webglFramebuffer[et][mt]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=R.textures;for(let et=0,mt=st.length;et<mt;et++){let yt=i.get(st[et]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(st[et])}i.remove(R)}let D=0;function B(){D=0}function tt(){return D}function dt(R){D=R}function Pt(){let R=D;return R>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function J(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function gt(R,S){let V=i.get(R);if(R.isVideoTexture&&Ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let st=R.image;if(st===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function It(R,S){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ft(V,R,S);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function Gt(R,S){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){ft(V,R,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function At(R,S){let V=i.get(R);if(R.version>0&&V.__version!==R.version){Lt(V,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let Yt={[Ds]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[lo]:n.MIRRORED_REPEAT},Ne={[ze]:n.NEAREST,[Bo]:n.NEAREST_MIPMAP_NEAREST,[ol]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},$t={[Eh]:n.NEVER,[_l]:n.ALWAYS,[bh]:n.LESS,[ml]:n.LEQUAL,[Rh]:n.EQUAL,[gl]:n.GEQUAL,[Ch]:n.GREATER,[Ph]:n.NOTEQUAL};function de(R,S){let V=S.magFilter,st=S.minFilter;if(S.type===An&&S.format!==ai&&S.format!==hi&&t.has("OES_texture_float_linear")===!1&&((V!==ze||st!==ze&&st!==Bo)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ze,st=st!==ze&&st!==nn&&S.mipmaps.length>0?Bo:ze),n.texParameteri(R,n.TEXTURE_WRAP_S,Yt[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Yt[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Yt[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ne[V]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ne[st]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,$t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ze||S.minFilter!==ol&&S.minFilter!==hs||S.type===An&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Me(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),O(S));let st=S.source,et=u.get(st);et===void 0&&(et={},u.set(st,et));let mt=J(S);if(mt!==R.__cacheKey){et[mt]===void 0&&(et[mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[mt].usedTimes++;let yt=et[R.__cacheKey];yt!==void 0&&(et[R.__cacheKey].usedTimes--,yt.usedTimes===0&&z(S)),R.__cacheKey=mt,R.__webglTexture=et[mt].texture}return V}function nt(R,S,V){return Math.floor(Math.floor(R/V)/S)}function _t(R,S,V,st){let mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,st,S.data);else{mt.sort((Nt,P)=>Nt.start-P.start);let yt=0;for(let Nt=1;Nt<mt.length;Nt++){let P=mt[yt],K=mt[Nt],rt=P.start+P.count,ht=nt(K.start,S.width,4),wt=nt(P.start,S.width,4);K.start<=rt+1&&ht===wt&&nt(K.start+K.count-1,S.width,4)===ht?P.count=Math.max(P.count,K.start+K.count-P.start):(++yt,mt[yt]=K)}mt.length=yt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Nt=0,P=mt.length;Nt<P;Nt++){let K=mt[Nt],rt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),wt=rt%S.width,Et=Math.floor(rt/S.width),Kt=ht,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(n.TEXTURE_2D,0,wt,Et,Kt,at,V,st,S.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function ft(R,S,V){let st=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=n.TEXTURE_3D);let et=Me(R,S),mt=S.source;e.bindTexture(st,R.__webglTexture,n.TEXTURE0+V);let yt=i.get(mt);if(mt.version!==yt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=ye.getPrimaries(ye.workingColorSpace),ae=S.colorSpace===bi?null:ye.getPrimaries(S.colorSpace),kt=S.colorSpace===bi||at===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=M(S.image,!1,s.maxTextureSize);Q=Zt(S,Q);let xt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type),P=T(S.internalFormat,xt,Nt,S.normalized,S.colorSpace,S.isVideoTexture);de(st,S);let K,rt=S.mipmaps,ht=S.isVideoTexture!==!0,wt=yt.__version===void 0||et===!0,Et=mt.dataReady,Kt=E(S,Q);if(S.isDepthTexture)P=x(S.format===hi,S.type),wt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,xt,Nt,null));else if(S.isDataTexture)if(rt.length>0){ht&&wt&&e.texStorage2D(n.TEXTURE_2D,Kt,P,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)K=rt[at],ht?Et&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,xt,Nt,K.data):e.texImage2D(n.TEXTURE_2D,at,P,K.width,K.height,0,xt,Nt,K.data);S.generateMipmaps=!1}else ht?(wt&&e.texStorage2D(n.TEXTURE_2D,Kt,P,Q.width,Q.height),Et&&_t(S,Q,xt,Nt)):e.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,xt,Nt,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,P,rt[0].width,rt[0].height,Q.depth);for(let at=0,ae=rt.length;at<ae;at++)if(K=rt[at],S.format!==jn)if(xt!==null)if(ht){if(Et)if(S.layerUpdates.size>0){let kt=Al(K.width,K.height,S.format,S.type);for(let bt of S.layerUpdates){let oe=K.data.subarray(bt*kt/K.data.BYTES_PER_ELEMENT,(bt+1)*kt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,bt,K.width,K.height,1,xt,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,xt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,P,K.width,K.height,Q.depth,0,K.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,xt,Nt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,P,K.width,K.height,Q.depth,0,xt,Nt,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&wt&&e.texStorage2D(n.TEXTURE_2D,Kt,P,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)K=rt[at],S.format!==jn?xt!==null?ht?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,xt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,at,P,K.width,K.height,0,K.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Et&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,xt,Nt,K.data):e.texImage2D(n.TEXTURE_2D,at,P,K.width,K.height,0,xt,Nt,K.data)}else if(S.isDataArrayTexture)if(ht){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,P,Q.width,Q.height,Q.depth),Et)if(S.layerUpdates.size>0){let at=Al(Q.width,Q.height,S.format,S.type);for(let ae of S.layerUpdates){let kt=Q.data.subarray(ae*at/Q.data.BYTES_PER_ELEMENT,(ae+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,Q.width,Q.height,1,xt,Nt,kt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xt,Nt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,xt,Nt,Q.data);else if(S.isData3DTexture)ht?(wt&&e.texStorage3D(n.TEXTURE_3D,Kt,P,Q.width,Q.height,Q.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xt,Nt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,xt,Nt,Q.data);else if(S.isFramebufferTexture){if(wt)if(ht)e.texStorage2D(n.TEXTURE_2D,Kt,P,Q.width,Q.height);else{let at=Q.width,ae=Q.height;for(let kt=0;kt<Kt;kt++)e.texImage2D(n.TEXTURE_2D,kt,P,at,ae,0,xt,Nt,null),at>>=1,ae>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),h.add(S),at.onpaint=oe=>{let $e=oe.changedElements;for(let Wn of h)$e.includes(Wn.image)&&(Wn.needsUpdate=!0)},at.requestPaint();return}let ae;try{ae=at.getElementImageDefaultSize(Q)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;at.requestPaint();return}let kt=Math.ceil(ae.width),bt=Math.ceil(ae.height);if(kt===0||bt===0)return;(wt||R.__width!==kt||R.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=kt,R.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:kt,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&wt){let at=ee(rt[0]);e.texStorage2D(n.TEXTURE_2D,Kt,P,at.width,at.height)}for(let at=0,ae=rt.length;at<ae;at++)K=rt[at],ht?Et&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,xt,Nt,K):e.texImage2D(n.TEXTURE_2D,at,P,xt,Nt,K);S.generateMipmaps=!1}else if(ht){if(wt){let at=ee(Q);e.texStorage2D(n.TEXTURE_2D,Kt,P,at.width,at.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Nt,Q)}else e.texImage2D(n.TEXTURE_2D,0,P,xt,Nt,Q);A(S)&&S.mipmapsAutoUpdate===!0&&v(st),yt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Lt(R,S,V){if(S.image.length!==6)return;let st=Me(R,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let mt=i.get(et);if(et.version!==mt.__version||st===!0){e.activeTexture(n.TEXTURE0+V);let yt=ye.getPrimaries(ye.workingColorSpace),j=S.colorSpace===bi?null:ye.getPrimaries(S.colorSpace),Q=S.colorSpace===bi||yt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,Nt=S.image[0]&&S.image[0].isDataTexture,P=[];for(let bt=0;bt<6;bt++)!xt&&!Nt?P[bt]=M(S.image[bt],!0,s.maxCubemapSize):P[bt]=Nt?S.image[bt].image:S.image[bt],P[bt]=Zt(S,P[bt]);let K=P[0],rt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),wt=T(S.internalFormat,rt,ht,S.normalized,S.colorSpace),Et=S.isVideoTexture!==!0,Kt=mt.__version===void 0||st===!0,at=et.dataReady,ae=E(S,K);de(n.TEXTURE_CUBE_MAP,S);let kt;if(S.isDepthTexture){if(wt=x(S.format===hi,S.type),Kt)if(Et)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,wt,K.width,K.height,0,rt,ht,null)}else if(xt){Et&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,wt,K.width,K.height);for(let bt=0;bt<6;bt++){kt=P[bt].mipmaps;for(let oe=0;oe<kt.length;oe++){let $e=kt[oe];S.format!==jn?rt!==null?Et?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,0,0,$e.width,$e.height,rt,$e.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,wt,$e.width,$e.height,0,$e.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,0,0,$e.width,$e.height,rt,ht,$e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe,wt,$e.width,$e.height,0,rt,ht,$e.data)}}}else{if(kt=S.mipmaps,Et&&Kt){kt.length>0&&ae++;let bt=ee(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,wt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Nt){Et?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,P[bt].width,P[bt].height,rt,ht,P[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,wt,P[bt].width,P[bt].height,0,rt,ht,P[bt].data);for(let oe=0;oe<kt.length;oe++){let Wn=kt[oe].image[bt].image;Et?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,0,0,Wn.width,Wn.height,rt,ht,Wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,wt,Wn.width,Wn.height,0,rt,ht,Wn.data)}}else{Et?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ht,P[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,wt,rt,ht,P[bt]);for(let oe=0;oe<kt.length;oe++){let $e=kt[oe];Et?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,0,0,rt,ht,$e.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,oe+1,wt,rt,ht,$e.image[bt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),mt.__version=et.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function St(R,S,V,st,et,mt){let yt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=T(V.internalFormat,yt,j,V.normalized,V.colorSpace),xt=i.get(S),Nt=i.get(V);if(Nt.__renderTarget=S,!xt.__hasExternalTextures){let P=Math.max(1,S.width>>mt),K=Math.max(1,S.height>>mt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,Q,P,K,S.depth,0,yt,j,null):e.texImage2D(et,mt,Q,P,K,0,yt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,Nt.__webglTexture,0,Ce(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,Nt.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(R,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let st=S.depthTexture,et=st&&st.isDepthTexture?st.type:null,mt=x(S.stencilBuffer,et),yt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(S),mt,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(S),mt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,mt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,R)}else{let st=S.textures;for(let et=0;et<st.length;et++){let mt=st[et],yt=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),Q=T(mt.internalFormat,yt,j,mt.normalized,mt.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(S),Q,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(S),Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(R,S,V){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(S.depthTexture);et.__renderTarget=S;let mt=st?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),st?At(S.depthTexture,0):gt(S.depthTexture,0);let yt=et.__webglTexture,j=Ce(S),Q=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,xt=S.depthTexture.format===hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ai)pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,Q,yt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,xt,Q,yt,0);else if(S.depthTexture.format===hi)pt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,Q,yt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,xt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(R){let S=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=st}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let st=0;st<6;st++)Vt(S.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?Vt(S.__webglFramebuffer[0],R,0):Vt(S.__webglFramebuffer,R,0);else if(V){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=n.createRenderbuffer(),ie(S.__webglDepthbuffer[st],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ie(S.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(R,S,V){let st=i.get(R);S!==void 0&&St(st.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&fe(R)}function Se(R){let S=R.texture,V=i.get(R),st=i.get(S);R.addEventListener("dispose",H),O(R);let et=R.textures,mt=R.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=S.version,a.memory.textures++),mt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(yt)for(let j=0,Q=et.length;j<Q;j++){let xt=i.get(et[j]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&pt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let xt=r.convert(Q.format,Q.colorSpace),Nt=r.convert(Q.type),P=T(Q.internalFormat,xt,Nt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Ce(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),de(n.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)St(V.__webglFramebuffer[j][Q],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else St(V.__webglFramebuffer[j],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(S)?v(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=et.length;j<Q;j++){let xt=et[j],Nt=i.get(xt),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Nt.__webglTexture),de(P,xt),St(V.__webglFramebuffer,R,xt,n.COLOR_ATTACHMENT0+j,P,0),A(xt)&&v(P)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),de(j,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)St(V.__webglFramebuffer[Q],R,S,n.COLOR_ATTACHMENT0,j,Q);else St(V.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,j,0);A(S)?v(j):S.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&fe(R)}function U(R){let S=R.textures;for(let V=0,st=S.length;V<st;V++){let et=S[V];if(A(et)&&et.mipmapsAutoUpdate===!0){let mt=b(R),yt=i.get(et).__webglTexture;e.bindTexture(mt,yt),v(mt),e.unbindTexture()}}}let Ye=[];function ue(R){if(R.samples>0){if(pt(R)===!1){let S=R.textures,V=R.width,st=R.height,et=n.COLOR_BUFFER_BIT,mt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(R),j=S.length>1;if(j)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Nt=i.get(S[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Nt,0)}n.blitFramebuffer(0,0,V,st,0,0,V,st,et,n.NEAREST),c===!0&&(Ye.length=0,Ye.push(n.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ye.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Nt=i.get(S[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ce(R){return Math.min(s.maxSamples,R.samples)}function pt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(R){let S=a.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function Zt(R,S){let V=R.colorSpace,st=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==wr&&V!==bi&&(ye.getTransfer(V)===be?(st!==jn||et!==Tn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",V)),S}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Pt,this.resetTextureUnits=B,this.getTextureUnits=tt,this.setTextureUnits=dt,this.setTexture2D=gt,this.setTexture2DArray=It,this.setTexture3D=Gt,this.setTextureCube=At,this.rebindTextures=_e,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pt,this.dispose=W}function Q_(n,t){function e(i,s=bi){let r,a=ye.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cl)return n.BYTE;if(i===ll)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===ko)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===fl)return n.ALPHA;if(i===ul)return n.RGB;if(i===jn)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===hi)return n.DEPTH_STENCIL;if(i===pl)return n.RED;if(i===Go)return n.RED_INTEGER;if(i===Xi)return n.RG;if(i===Ho)return n.RG_INTEGER;if(i===Wo)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===qo||i===Yo||i===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===sa||i===t0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zo||i===Jo)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ko)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jo)return r.COMPRESSED_R11_EAC;if(i===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===t0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===e0||i===n0||i===i0||i===s0||i===r0||i===a0||i===o0||i===c0||i===l0||i===d0||i===h0||i===f0||i===u0||i===p0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===e0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===n0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===i0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===s0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===r0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===a0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===o0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===c0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===l0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===d0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===h0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===f0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===u0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===p0)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===m0||i===g0||i===_0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===m0)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===g0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===x0||i===y0||i===ra||i===M0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===x0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===y0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===M0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends oi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,f=null,u=null,p=null,_=typeof XRWebGLBinding<"u",g=new Ul,m={},M=e.getContextAttributes(),A=null,v=null,b=[],T=[],x=new ut,E=null,O=null,C=new hn;C.viewport=new De;let L=new hn;L.viewport=new De;let H=[C,L],F=new Fo,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=b[J];return gt===void 0&&(gt=new Bs,b[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=b[J];return gt===void 0&&(gt=new Bs,b[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=b[J];return gt===void 0&&(gt=new Bs,b[J]=gt),gt.getHandSpace()};function Z(J){let gt=T.indexOf(J.inputSource);if(gt===-1)return;let It=b[gt];It!==void 0&&(It.update(J.inputSource,J.frame,l||a),It.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<b.length;J++){let gt=T[J];gt!==null&&(T[J]=null,b[J].disconnect(gt))}k=null,W=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(A),u=null,f=null,h=null,s=null,v=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),O!==null){let J=O.camera;J.fov=O.fov,J.zoom=O.zoom,J.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Gt=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=M.stencil?hi:ai,Gt=M.stencil?fs:Kn);let Yt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new yn(f.textureWidth,f.textureHeight,{format:jn,type:Tn,depthTexture:new Ti(f.textureWidth,f.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new yn(u.framebufferWidth,u.framebufferHeight,{format:jn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(J){for(let gt=0;gt<J.removed.length;gt++){let It=J.removed[gt],Gt=T.indexOf(It);Gt>=0&&(T[Gt]=null,b[Gt].disconnect(It))}for(let gt=0;gt<J.added.length;gt++){let It=J.added[gt],Gt=T.indexOf(It);if(Gt===-1){for(let Yt=0;Yt<b.length;Yt++)if(Yt>=T.length){T.push(It),Gt=Yt;break}else if(T[Yt]===null){T[Yt]=It,Gt=Yt;break}if(Gt===-1)break}let At=b[Gt];At&&At.connect(It)}}function D(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let gt=J.near,It=J.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(It=g.depthFar)),F.near=L.near=C.near=gt,F.far=L.far=C.far=It,(k!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,W=F.far),F.layers.mask=J.layers.mask|6,C.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Gt=J.parent,At=F.cameras;D(F,Gt);for(let Yt=0;Yt<At.length;Yt++)D(At[Yt],Gt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&J.isPerspectiveCamera&&(O={camera:J,fov:J.fov,zoom:J.zoom}),B(J,F,Gt)};function B(J,gt,It){It===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(It.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let tt=null;function dt(J,gt){if(d=gt.getViewerPose(l||a),p=gt,d!==null){let It=d.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let Gt=!1;It.length!==F.cameras.length&&(F.cameras.length=0,Gt=!0);for(let $t=0;$t<It.length;$t++){let de=It[$t],Me=null;if(u!==null)Me=u.getViewport(de);else{let _t=h.getViewSubImage(f,de);Me=_t.viewport,$t===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let nt=H[$t];nt===void 0&&(nt=new hn,nt.layers.enable($t),nt.viewport=new De,H[$t]=nt),nt.matrix.fromArray(de.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(de.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Me.x,Me.y,Me.width,Me.height),$t===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Gt===!0&&F.cameras.push(nt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let $t=h.getDepthInformation(It[0]);$t&&$t.isValid&&$t.texture&&g.init($t,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let $t=0;$t<It.length;$t++){let de=It[$t].camera;if(de){let Me=m[de];Me||(Me=new Nr,m[de]=Me);let nt=h.getCameraImage(de);Me.sourceTexture=nt}}}}for(let It=0;It<b.length;It++){let Gt=T[It],At=b[It];Gt!==null&&At!==void 0&&At.update(Gt,gt,l||a)}tt&&tt(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),p=null}let Pt=new ff;Pt.setAnimationLoop(dt),this.setAnimationLoop=function(J){tt=J},this.dispose=function(){}}},nx=new we,Sf=new te;Sf.set(-1,0,0,0,1,0,0,0,1);function ix(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Sl(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,A,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,A):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),A=M.envMap,v=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sx(n,t,e,i){let s={},r={};function a(M,A){let v=A.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,A){let v=s[M.id];v===void 0&&(p(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",g));let b=A.program;i.updateUBOMapping(M,b);let T=t.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let A=n.createBuffer(),v=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(M){let A=s[M.id],v=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,x=v.length;T<x;T++){let E=v[T];if(Array.isArray(E))for(let O=0,C=E.length;O<C;O++)d(E[O],T,O,b);else d(E,T,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,A,v,b){if(f(M,A,v,b)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let E=0;for(let O=0;O<x.length;O++){let C=x[O],L=_(C,!0);h(C,M.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function h(M,A,v){typeof M=="number"||typeof M=="boolean"?A[v]=M:M.isMatrix3?(A[v]=M.elements[0],A[v+1]=M.elements[1],A[v+2]=M.elements[2],A[v+3]=0,A[v+4]=M.elements[3],A[v+5]=M.elements[4],A[v+6]=M.elements[5],A[v+7]=0,A[v+8]=M.elements[6],A[v+9]=M.elements[7],A[v+10]=M.elements[8],A[v+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-v),v):M.toArray(A,v)}function f(M,A,v,b){let T=M.value,x=A+"_"+v;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let E=b[x],O=!1;for(let C=0;C<T.length;C++)u(T[C],E,C)===!0&&(O=!0);return O}return u(T,b,x)}function u(M,A,v){if(A[v]===void 0)return typeof M=="number"||typeof M=="boolean"?A[v]=M:ArrayBuffer.isView(M)?A[v]=M.slice():A[v]=M.clone(),!0;{let b=A[v];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return A[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function p(M){let A=M.uniforms,v=0,b=16;for(let x=0,E=A.length;x<E;x++){let O=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,L=O.length;C<L;C++){let H=O[C],F=Array.isArray(H.value)?H.value:[H.value],k=Array.isArray(A[x])||Array.isArray(H.value),W=v;for(let z=0,Y=F.length;z<Y;z++){let D=F[z],B=_(D,k),tt=v%b,dt=tt%B.boundary,Pt=tt+dt;v+=dt,Pt!==0&&b-Pt<B.storage&&(v+=b-Pt),z===0&&(W=v),v+=B.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((v-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let T=v%b;return T>0&&(v+=b-T),M.__size=v,M.__cache={},this}function _(M,A){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){let A=M.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function ax(){return fi===null&&(fi=new go(rx,16,16,Xi,un),fi.name="DFG_LUT",fi.minFilter=nn,fi.magFilter=nn,fi.wrapS=ri,fi.wrapT=ri,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var b0=class{constructor(t={}){let{canvas:e=Lh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Tn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=u,g=new Set([Wo,Ho,Go]),m=new Set([Tn,Kn,Ks,fs,zo,Vo]),M=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,T=null,x=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,H=null,F=null,k=null,W=null;this._outputColorSpace=Ee;let Z=0,z=0,Y=null,D=-1,B=null,tt=new De,dt=new De,Pt=null,J=new qt(0),gt=0,It=e.width,Gt=e.height,At=1,Yt=null,Ne=null,$t=new De(0,0,It,Gt),de=new De(0,0,It,Gt),Me=!1,nt=new Bi,_t=new _o,ft=!1,Lt=!1,St=new we,ie=new I,Vt=new De,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Se(){return Y===null?At:1}let U=i;function Ye(w,N){return e.getContext(w,N)}let ue,Ce,pt,Ve,Zt,ee,R,S,V,st,et,mt,yt,j,Q,xt,Nt,P,K,rt,ht,wt,Et;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let N="webgl2";if(U=Ye(N,w),U===null)throw Ye(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(w){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Jt("WebGLRenderer: "+w.message),w}function Kt(){ue=new _2(U),ue.init(),ht=new Q_(U,ue),Ce=new a2(U,ue,t,ht),pt=new K_(U,ue),Ce.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),F=U.createFramebuffer(),k=U.createFramebuffer(),W=U.createFramebuffer(),Ve=new M2(U),Zt=new O_,ee=new j_(U,ue,pt,Zt,Ce,ht,Ve),R=new g2(C),S=new ym(U),wt=new s2(U,S),V=new x2(U,S,Ve,wt),st=new S2(U,V,S,wt,Ve),P=new v2(U,Ce,ee),Q=new o2(Zt),et=new F_(C,R,ue,Ce,wt,Q),mt=new ix(C,Zt),yt=new k_,j=new X_(ue),Nt=new i2(C,R,pt,st,p,c),xt=new J_(C,st,Ce),Et=new sx(U,Ve,Ce,pt),K=new r2(U,ue,Ve),rt=new y2(U,ue,Ve),Ve.programs=et.programs,C.capabilities=Ce,C.extensions=ue,C.properties=Zt,C.renderLists=yt,C.shadowMap=xt,C.state=pt,C.info=Ve}_!==Tn&&(O=new T2(_,e.width,e.height,o,s,r));let at=new Fl(C,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=ue.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ue.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(w){w===void 0||w===At||(At=w,this.setSize(It,Gt,!1))},this.getSize=function(w){return w.set(It,Gt)},this.setSize=function(w,N,q=!0){if(at.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=w,Gt=N,e.width=Math.floor(w*At),e.height=Math.floor(N*At),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(It*At,Gt*At).floor()},this.setDrawingBufferSize=function(w,N,q){It=w,Gt=N,At=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(_===Tn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy($t)},this.setViewport=function(w,N,q,G){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,N,q,G),pt.viewport(tt.copy($t).multiplyScalar(Se()).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,N,q,G){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,N,q,G),pt.scissor(dt.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(w){pt.setScissorTest(Me=w)},this.setOpaqueSort=function(w){Yt=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let G=0;if(w){let X=!1;if(Y!==null){let Mt=Y.texture.format;X=g.has(Mt)}if(X){let Mt=Y.texture.type,Ut=m.has(Mt),vt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Xt=vt.r,Qt=vt.g,xe=vt.b;Ut?(M[0]=Xt,M[1]=Qt,M[2]=xe,M[3]=Ct,U.clearBufferuiv(U.COLOR,0,M)):(A[0]=Xt,A[1]=Qt,A[2]=xe,A[3]=Ct,U.clearBufferiv(U.COLOR,0,A))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),O!==null&&O.dispose(),Nt.dispose(),yt.dispose(),j.dispose(),ee.dispose(),Zt.dispose(),R.dispose(),st.dispose(),V.dispose(),wt.dispose(),Et.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",hd),at.removeEventListener("sessionend",fd),Zi.stop()};function ae(w){w.preventDefault(),yl("WebGLRenderer: Context Lost."),L=!0}function kt(){yl("WebGLRenderer: Context Restored."),L=!1;let w=Ve.autoReset,N=xt.enabled,q=xt.autoUpdate,G=xt.needsUpdate,X=xt.type;Kt(),Ve.autoReset=w,xt.enabled=N,xt.autoUpdate=q,xt.needsUpdate=G,xt.type=X}function bt(w){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){let N=w.target;N.removeEventListener("dispose",oe),$e(N)}function $e(w){Wn(w),Zt.remove(w)}function Wn(w){let N=Zt.get(w).programs;N!==void 0&&(N.forEach(function(q){et.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,G,X,Mt){N===null&&(N=fe);let Ut=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=sp(w,N,q,G,X);pt.setMaterial(G,Ut);let Ct=q.index,Xt=1;if(G.wireframe===!0){if(Ct=V.getWireframeAttribute(q),Ct===void 0)return;Xt=2}let Qt=q.drawRange,xe=q.attributes.position,Ot=Qt.start*Xt,pe=(Qt.start+Qt.count)*Xt;Mt!==null&&(Ot=Math.max(Ot,Mt.start*Xt),pe=Math.min(pe,(Mt.start+Mt.count)*Xt)),Ct!==null?(Ot=Math.max(Ot,0),pe=Math.min(pe,Ct.count)):xe!=null&&(Ot=Math.max(Ot,0),pe=Math.min(pe,xe.count));let Ge=pe-Ot;if(Ge<0||Ge===1/0)return;wt.setup(X,G,vt,q,Ct);let Le,Pe=K;if(Ct!==null&&(Le=S.get(Ct),Pe=rt,Pe.setIndex(Le)),X.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*Se()),Pe.setMode(U.LINES)):Pe.setMode(U.TRIANGLES);else if(X.isLine){let on=G.linewidth;on===void 0&&(on=1),pt.setLineWidth(on*Se()),X.isLineSegments?Pe.setMode(U.LINES):X.isLineLoop?Pe.setMode(U.LINE_LOOP):Pe.setMode(U.LINE_STRIP)}else X.isPoints?Pe.setMode(U.POINTS):X.isSprite&&Pe.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let on=X._multiDrawStarts,Ft=X._multiDrawCounts,xn=X._multiDrawCount,Te=Ct?S.get(Ct).bytesPerElement:1,Ji=Zt.get(G).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)Ji.setValue(U,"_gl_DrawID",cn),Pe.render(on[cn]/Te,Ft[cn])}else if(X.isInstancedMesh)Pe.renderInstances(Ot,Ge,X.count);else if(q.isInstancedBufferGeometry){let on=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ft=Math.min(q.instanceCount,on);Pe.renderInstances(Ot,Ge,Ft)}else Pe.render(Ot,Ge)};function dd(w,N,q,G){H!==null&&w.isNodeMaterial&&H.setObject(G,w),ft===!0&&Q.setState(w,q,!1),w.transparent===!0&&w.side===vn&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,pr(w,N,G),w.side=Hi,w.needsUpdate=!0,pr(w,N,G),w.side=vn):pr(w,N,G)}this.compile=function(w,N,q=null){q===null&&(q=w),H!==null&&H.renderStart(w,N,q),T=j.get(q),T.init(N),E.push(T),q.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Lt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Lt),ft===!0&&Q.setGlobalState(this.clippingPlanes,N),H!==null&&xt.render(T.state.shadowsArray,q,N);let G=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){let vt=Mt[Ut];dd(vt,q,N,X),G.add(vt)}else dd(Mt,q,N,X),G.add(Mt)}),T=E.pop(),H!==null&&H.renderEnd(),G},this.compileAsync=function(w,N,q=null){let G=this.compile(w,N,q);return new Promise(X=>{function Mt(){if(G.forEach(function(Ut){let Ct=Zt.get(Ut).currentProgram;(Ct===void 0||Ct.isReady())&&G.delete(Ut)}),G.size===0){X(w);return}setTimeout(Mt,10)}ue.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ac=null;function np(w){ac&&ac(w)}function hd(){Zi.stop()}function fd(){Zi.start()}let Zi=new ff;Zi.setAnimationLoop(np),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){ac=w,at.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},at.addEventListener("sessionstart",hd),at.addEventListener("sessionend",fd),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(w,N);let q=at.enabled===!0&&at.isPresenting===!0,G=O!==null&&(Y===null||q)&&O.begin(C,Y);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,N,Y),T=j.get(w,E.length),T.init(N),T.state.textureUnits=ee.getTextureUnits(),E.push(T),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?_t.setFromArrayCamera(N):nt.setFromProjectionMatrix(St,Bn,N.reversedDepth),Lt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Lt),b=yt.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&oc(Ut,N,-1/0,C.sortObjects)}oc(w,N,0,C.sortObjects),b.finish(),H!==null&&H.updateLights(T.state.lightsArray),C.sortObjects===!0&&b.sort(Yt,Ne),_e=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,_e&&Nt.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let X=T.state.shadowsArray;if(xt.render(X,w,N),ft===!0&&Q.endShadows(),(G&&O.hasRenderPass())===!1){let Ut=b.opaque,vt=b.transmissive;if(T.setupLights(),N.isArrayCamera){let Ct=N.cameras;if(vt.length>0)for(let Xt=0,Qt=Ct.length;Xt<Qt;Xt++){let xe=Ct[Xt];pd(Ut,vt,w,xe)}_e&&Nt.render(w);for(let Xt=0,Qt=Ct.length;Xt<Qt;Xt++){let xe=Ct[Xt];ud(b,w,xe,xe.viewport)}}else vt.length>0&&pd(Ut,vt,w,N),_e&&Nt.render(w),ud(b,w,N)}Y!==null&&z===0&&(ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y)),G&&O.end(C),w.isScene===!0&&w.onAfterRender(C,w,N),wt.resetDefaultState(),D=-1,B=null,E.pop(),E.length>0?(T=E[E.length-1],ee.setTextureUnits(T.state.textureUnits),ft===!0&&Q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,H!==null&&H.renderEnd()};function oc(w,N,q,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ut=N.isArrayCamera?_t:nt;if(!w.frustumCulled||w.intersectsFrustum(Ut)){G&&Vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);let vt=st.update(w),Ct=w.material;Ct.visible&&b.push(w,vt,Ct,q,Vt.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=N.isArrayCamera?_t:nt;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let vt=st.update(w),Ct=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Vt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Vt.copy(vt.boundingSphere.center)),Vt.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){let Xt=vt.groups;for(let Qt=0,xe=Xt.length;Qt<xe;Qt++){let Ot=Xt[Qt],pe=Ct[Ot.materialIndex];pe&&pe.visible&&b.push(w,vt,pe,q,Vt.z,Ot,N)}}else Ct.visible&&b.push(w,vt,Ct,q,Vt.z,null,N)}}}let Mt=w.children;for(let Ut=0,vt=Mt.length;Ut<vt;Ut++)oc(Mt[Ut],N,q,G)}function ud(w,N,q,G){let{opaque:X,transmissive:Mt,transparent:Ut}=w;T.setupLightsView(q),ft===!0&&Q.setGlobalState(C.clippingPlanes,q),G&&pt.viewport(tt.copy(G)),X.length>0&&Aa(X,N,q),Mt.length>0&&Aa(Mt,N,q),Ut.length>0&&Aa(Ut,N,q),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function pd(w,N,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ot=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new yn(1,1,{generateMipmaps:!0,type:Ot?un:Tn,minFilter:hs,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Mt=T.state.transmissionRenderTarget[G.id],Ut=G.viewport||tt;Mt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let vt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(Mt),C.getClearColor(J),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),_e&&Nt.render(q);let Qt=C.toneMapping;C.toneMapping=di;let xe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ft===!0&&Q.setGlobalState(C.clippingPlanes,G),Aa(w,q,G),ee.updateMultisampleRenderTarget(Mt),ee.updateRenderTargetMipmap(Mt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let pe=0,Ge=N.length;pe<Ge;pe++){let Le=N[pe],{object:Pe,geometry:on,material:Ft,group:xn}=Le;if(Ft.side===vn&&Pe.layers.test(G.layers)){let Te=Ft.side;Ft.side=sn,Ft.needsUpdate=!0,md(Pe,q,G,on,Ft,xn),Ft.side=Te,Ft.needsUpdate=!0,Ot=!0}}Ot===!0&&(ee.updateMultisampleRenderTarget(Mt),ee.updateRenderTargetMipmap(Mt))}C.setRenderTarget(vt,Ct,Xt),C.setClearColor(J,gt),xe!==void 0&&(G.viewport=xe),C.toneMapping=Qt}function Aa(w,N,q){let G=N.isScene===!0?N.overrideMaterial:null;for(let X=0,Mt=w.length;X<Mt;X++){let Ut=w[X],{object:vt,geometry:Ct,group:Xt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&G!==null&&(Qt=G),vt.layers.test(q.layers)&&md(vt,N,q,Ct,Qt,Xt)}}function md(w,N,q,G,X,Mt){H!==null&&X.isNodeMaterial&&H.setObject(w,X),w.onBeforeRender(C,N,q,G,X,Mt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(C,N,q,G,w,Mt),X.transparent===!0&&X.side===vn&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,C.renderBufferDirect(q,N,G,X,w,Mt),X.side=Hi,X.needsUpdate=!0,C.renderBufferDirect(q,N,G,X,w,Mt),X.side=vn):C.renderBufferDirect(q,N,G,X,w,Mt),w.onAfterRender(C,N,q,G,X,Mt)}function gd(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function pr(w,N,q){N.isScene!==!0&&(N=fe);let G=Zt.get(w),X=T.state.lights,Mt=T.state.shadowsArray,Ut=X.state.version,vt=et.getParameters(w,X.state,Mt,N,q,T.state.lightProbeGridArray),Ct=et.getProgramCacheKey(vt),Xt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Qt),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",oe),Xt=new Map,G.programs=Xt,G.programVariants=new Map);let xe=Xt.get(Ct);if(xe!==void 0){if(G.currentProgram===xe&&G.lightsStateVersion===Ut)return xd(w,vt),xe}else vt.uniforms=et.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,q,vt),w.onBeforeCompile(vt,C),xe=et.acquireProgram(vt,Ct),Xt.set(Ct,xe),G.uniforms=vt.uniforms;let Ot=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=Q.uniform),xd(w,vt),G.needsLights=ap(w),G.lightsStateVersion=Ut,G.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.sunLights.value=X.state.sun,Ot.sunLightShadows.value=X.state.sunShadow,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.sunShadowMatrix.value=X.state.sunShadowMatrix,Ot.sunShadowCascade.value=X.state.sunShadowCascade,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=gd(T.state.lightProbeGridArray),G.currentProgram=xe,G.uniformsList=null,xe}function ip(w,N,q,G,X){let Mt=Zt.get(w),Ut=Mt.currentProgram.id+","+G+","+X,vt=Mt.programVariants.get(Ut);return vt===void 0?(vt=pr(w,N,q),Mt.programVariants.set(Ut,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=G,Mt.toneMapping=X),vt}function _d(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Qs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function xd(w,N){let q=Zt.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function sp(w,N,q,G,X){N.isScene!==!0&&(N=fe),ee.resetTextureUnits();let Mt=N.fog,Ut=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,vt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ye.workingColorSpace,Ct=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Xt=R.get(G.envMap||Ut,Ct),Qt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,xe=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ot=!!q.morphAttributes.position,pe=!!q.morphAttributes.normal,Ge=!!q.morphAttributes.color,Le=di;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,on=Pe!==void 0?Pe.length:0,Ft=Zt.get(G),xn=T.state.lights;if(ft===!0&&(Lt===!0||w!==B)){let Ue=w===B&&G.id===D;Q.setState(G,w,Ue)}let Te=!1,Ji=!1;G.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==xn.state.version||X.isBatchedMesh&&Ft.batching===!1||!X.isBatchedMesh&&Ft.batching===!0||X.isBatchedMesh&&Ft.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ft.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ft.instancing===!1||!X.isInstancedMesh&&Ft.instancing===!0||X.isSkinnedMesh&&Ft.skinning===!1||!X.isSkinnedMesh&&Ft.skinning===!0||X.isInstancedMesh&&Ft.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ft.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ft.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ft.instancingMorph===!1&&X.morphTexture!==null||Ft.envMap!==Xt||G.fog===!0&&Ft.fog!==Mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Q.numPlanes||Ft.numIntersection!==Q.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==xe||Ft.morphTargets!==Ot||Ft.morphNormals!==pe||Ft.morphColors!==Ge||Ft.morphTargetsCount!==on||Ft.numLightProbeGrids!==gd(T.state.lightProbeGridArray)?Te=!0:(Ft.outputColorSpace!==vt||Ft.toneMapping!==Le)&&(Ji=!0):(Te=!0,Ft.__version=G.version);let cn=Ft.currentProgram;(Te===!0||Ji===!0)&&(cn=Ji===!0?ip(G,N,X,vt,Le):pr(G,N,X),H&&G.isNodeMaterial&&H.onUpdateProgram(G,cn,Ft));let Ea=!1,Li=!1,Ki=!1,ve=cn.getUniforms(),en=Ft.uniforms;if(pt.useProgram(cn.program)&&(Ea=!0,Li=!0,Ki=!0),G.id!==D&&(D=G.id,Li=!0),Ea||B!==w){pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",w.projectionMatrix),ve.setValue(U,"viewMatrix",w.matrixWorldInverse);let Ke=ve.map.cameraPosition;Ke!==void 0&&Ke.setValue(U,ie.setFromMatrixPosition(w.matrixWorld)),Ce.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ve.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,Li=!0,Ki=!0)}if(Ft.needsLights&&(xn.state.sunShadowMap.length>0&&ve.setValue(U,"sunShadowMap",xn.state.sunShadowMap,ee),xn.state.directionalShadowMap.length>0&&ve.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,ee),xn.state.spotShadowMap.length>0&&ve.setValue(U,"spotShadowMap",xn.state.spotShadowMap,ee),xn.state.pointShadowMap.length>0&&ve.setValue(U,"pointShadowMap",xn.state.pointShadowMap,ee)),X.isSkinnedMesh){ve.setOptional(U,X,"bindMatrix"),ve.setOptional(U,X,"bindMatrixInverse");let Ue=X.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ve.setValue(U,"boneTexture",Ue.boneTexture,ee))}X.isBatchedMesh&&(ve.setOptional(U,X,"batchingTexture"),ve.setValue(U,"batchingTexture",X._matricesTexture,ee),ve.setOptional(U,X,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",X._indirectTexture,ee),ve.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",X._colorsTexture,ee));let Xn=q.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&P.update(X,q,cn),(Li||Ft.receiveShadow!==X.receiveShadow)&&(Ft.receiveShadow=X.receiveShadow,ve.setValue(U,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=ax()),Li){if(ve.setValue(U,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&rp(en,Ki),Mt&&G.fog===!0&&mt.refreshFogUniforms(en,Mt),mt.refreshMaterialUniforms(en,G,At,Gt,T.state.transmissionRenderTarget[w.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Ue=v,Ke=0;for(let ni of T.state.lightProbeGridArray)ni.texture!==null&&(Ue.textures[Ke]=ni.texture,Ue.min[Ke]=ni.boundingBox.min,Ue.max[Ke]=ni.boundingBox.max,Ue.resolution[Ke]=ni.resolution,Ue.intensity[Ke]=ni.intensity,Ke++);for(let ni in Ue)Ue[ni].length=Ke;en.probesSH.value=Ue.textures,en.probesMin.value=Ue.min,en.probesMax.value=Ue.max,en.probesResolution.value=Ue.resolution,en.probesIntensity.value=Ue.intensity}Qs.upload(U,_d(Ft),en,ee)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qs.upload(U,_d(Ft),en,ee),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ve.setValue(U,"center",X.center),ve.setValue(U,"modelViewMatrix",X.modelViewMatrix),ve.setValue(U,"normalMatrix",X.normalMatrix),ve.setValue(U,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Ue=G.uniformsGroups;for(let Ke=0,ni=Ue.length;Ke<ni;Ke++){let Md=Ue[Ke];Et.update(Md,cn),Et.bind(Md,cn)}}return cn}function rp(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ap(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(w,N,q){let G=Zt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Zt.get(w.texture).__webglTexture=N,Zt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=Zt.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){Y=w,Z=N,z=q;let G=null,X=!1,Mt=!1;if(w){let vt=Zt.get(w);if(vt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),tt.copy(w.viewport),dt.copy(w.scissor),Pt=w.scissorTest,pt.viewport(tt),pt.scissor(dt),pt.setScissorTest(Pt),D=-1;return}else if(vt.__webglFramebuffer===void 0)ee.setupRenderTarget(w);else if(vt.__hasExternalTextures)ee.rebindTextures(w,Zt.get(w.texture).__webglTexture,Zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Qt=w.depthTexture;if(vt.__boundDepthTexture!==Qt){if(Qt!==null&&Zt.has(Qt)&&(w.width!==Qt.image.width||w.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(w)}}let Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Mt=!0);let Xt=Zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[N])?G=Xt[N][q]:G=Xt[N],X=!0):w.samples>0&&ee.useMultisampledRTT(w)===!1?G=Zt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[q]:G=Xt,tt.copy(w.viewport),dt.copy(w.scissor),Pt=w.scissorTest}else tt.copy($t).multiplyScalar(At).round(),dt.copy(de).multiplyScalar(At).round(),Pt=Me;if(q!==0&&(G=F),pt.bindFramebuffer(U.FRAMEBUFFER,G)&&pt.drawBuffers(w,G),pt.viewport(tt),pt.scissor(dt),pt.setScissorTest(Pt),X){let vt=Zt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,q)}else if(Mt){let vt=N;for(let Ct=0;Ct<w.textures.length;Ct++){let Xt=Zt.get(w.textures[Ct]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ct,Xt.__webglTexture,q,vt)}}else if(w!==null&&q!==0){let vt=Zt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,q)}D=-1};function yd(w){let N=Zt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Ce.textureFormatReadable(w.format),N.__typeReadable=Ce.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,G,X,Mt,Ut,vt=0){if(!(w&&w.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Xt=pt.getBoundFramebuffer(U.READ_FRAMEBUFFER);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);try{let Qt=w.textures[vt],xe=Qt.format,Ot=Qt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let pe=yd(Qt);if(pe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&q>=0&&q<=w.height-X&&U.readPixels(N,q,G,X,ht.convert(xe),ht.convert(Ot),Mt)}finally{pt.bindFramebuffer(U.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,G,X,Mt,Ut,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ct=Ct[Ut]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(N>=0&&N<=w.width-G&&q>=0&&q<=w.height-X){let Xt=pt.getBoundFramebuffer(U.READ_FRAMEBUFFER);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let Qt=w.textures[vt],xe=Qt.format,Ot=Qt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let pe=yd(Qt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(N,q,G,X,ht.convert(xe),ht.convert(Ot),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(U.READ_FRAMEBUFFER,Xt);let Le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nh(U,Le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ge),U.deleteSync(Le),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let G=Math.pow(2,-q),X=Math.floor(w.image.width*G),Mt=Math.floor(w.image.height*G),Ut=N!==null?N.x:0,vt=N!==null?N.y:0;ee.setTexture2D(w,0),pt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ut,vt,X,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,G=null,X=0,Mt=0){let Ut,vt,Ct,Xt,Qt,xe,Ot,pe,Ge,Le=w.isCompressedTexture?w.mipmaps[Mt]:w.image;if(q!==null)Ut=q.max.x-q.min.x,vt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Xt=q.min.x,Qt=q.min.y,xe=q.isBox3?q.min.z:0;else{let ve=Math.pow(2,-X);Ut=Math.floor(w.width*ve),vt=Math.floor(w.height*ve),w.isDataArrayTexture?Ct=Le.depth:w.isData3DTexture?Ct=Math.floor(Le.depth*ve):Ct=1,Xt=0,Qt=0,xe=0}G!==null?(Ot=G.x,pe=G.y,Ge=G.z):(Ot=0,pe=0,Ge=0);let Pe=ht.convert(N.format),on=ht.convert(N.type),Ft;N.isData3DTexture?(ee.setTexture3D(N,0),Ft=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ee.setTexture2DArray(N,0),Ft=U.TEXTURE_2D_ARRAY):(ee.setTexture2D(N,0),Ft=U.TEXTURE_2D),pt.activeTexture(U.TEXTURE0),pt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let xn=pt.getParameter(U.UNPACK_ROW_LENGTH),Te=pt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=pt.getParameter(U.UNPACK_SKIP_PIXELS),cn=pt.getParameter(U.UNPACK_SKIP_ROWS),Ea=pt.getParameter(U.UNPACK_SKIP_IMAGES);pt.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),pt.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,xe);let Li=w.isDataArrayTexture||w.isData3DTexture,Ki=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ve=Zt.get(w),en=Zt.get(N),Xn=Zt.get(ve.__renderTarget),Ue=Zt.get(en.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,Xn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ke=0;Ke<Ct;Ke++)Li&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.get(w).__webglTexture,X,xe+Ke),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.get(N).__webglTexture,Mt,Ge+Ke)),U.blitFramebuffer(Xt,Qt,Xt+Ut,Qt+vt,Ot,pe,Ot+Ut,pe+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Zt.has(w)){let ve=Zt.get(w),en=Zt.get(N);pt.bindFramebuffer(U.READ_FRAMEBUFFER,k),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Xn=0;Xn<Ct;Xn++)Li?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,X,xe+Xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,X),Ki?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,en.__webglTexture,Mt,Ge+Xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,en.__webglTexture,Mt),X!==0?U.blitFramebuffer(Xt,Qt,Xt+Ut,Qt+vt,Ot,pe,Ot+Ut,pe+vt,U.COLOR_BUFFER_BIT,U.NEAREST):Ki?U.copyTexSubImage3D(Ft,Mt,Ot,pe,Ge+Xn,Xt,Qt,Ut,vt):U.copyTexSubImage2D(Ft,Mt,Ot,pe,Xt,Qt,Ut,vt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ki?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ft,Mt,Ot,pe,Ge,Ut,vt,Ct,Pe,on,Le.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,Mt,Ot,pe,Ge,Le.width,Le.height,Ct,Pe,Le.data):U.texSubImage3D(Ft,Mt,Ot,pe,Ge,Ut,vt,Ct,Pe,on,Le):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,Ot,pe,Ut,vt,Pe,on,Le.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,Ot,pe,Le.width,Le.height,Pe,Le.data):U.texSubImage2D(U.TEXTURE_2D,Mt,Ot,pe,Ut,vt,Pe,on,Le);pt.pixelStorei(U.UNPACK_ROW_LENGTH,xn),pt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te),pt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),pt.pixelStorei(U.UNPACK_SKIP_ROWS,cn),pt.pixelStorei(U.UNPACK_SKIP_IMAGES,Ea),Mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Ft),pt.unbindTexture()},this.initRenderTarget=function(w){Zt.get(w).__webglFramebuffer===void 0&&ee.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ee.setTextureCube(w,0):w.isData3DTexture?ee.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ee.setTexture2DArray(w,0):ee.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){Z=0,z=0,Y=null,pt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var la=new I;function Hn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;la.copy(t),la[i]=0,la.normalize();let l=.5*a/(a+o),d=1-la.angleTo(n)/c;return Math.sign(la[e])===1?d*l:o/(a+o)+l+l*(1-d)}var da=class n extends In{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,d=new I(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,_=new I,g=.5/a;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=d.x*Math.sign(c.x)+l.x*r,h[m+1]=d.y*Math.sign(c.y)+l.y*r,h[m+2]=d.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),u[M+0]=Hn(_,l,"z","y",r,i),u[M+1]=1-Hn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),u[M+0]=1-Hn(_,l,"z","y",r,i),u[M+1]=1-Hn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),u[M+0]=1-Hn(_,l,"x","z",r,t),u[M+1]=Hn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),u[M+0]=1-Hn(_,l,"x","z",r,t),u[M+1]=1-Hn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),u[M+0]=1-Hn(_,l,"x","y",r,t),u[M+1]=1-Hn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),u[M+0]=Hn(_,l,"x","y",r,t),u[M+1]=1-Hn(_,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var P0=new Map,Ri=(n,t)=>{let e=P0.get(n);return e||P0.set(n,e=t()),e},wf=()=>{for(let n of P0.values())n.dispose();P0.clear()};function me(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.in=(i,s)=>i+(s-i)*e(),e.of=i=>i[Math.floor(e()*i.length)],e}function y(n,t,e,i=.008,s=2){return i=Math.min(i,n/2.02,t/2.02,e/2.02),Ri(`b${n},${t},${e},${i},${s}`,()=>new da(n,t,e,i<.004?1:s,i).translate(0,t/2,0))}var Ol=(n,t,e)=>{let i=e/2+t*t/(8*e);return[i*Math.sin(n/i),i*(1-Math.cos(n/i)),n/i]};function ir(n,t,e,i){return Ri(`v${n},${t},${e},${i}`,()=>{let s=new In(n,t,e,28,1,1).toNonIndexed().translate(0,t/2,0),r=s.getAttribute("position");for(let a=0;a<r.count;a++){let[o,c,l]=Ol(r.getX(a),n,i);r.setX(a,o-Math.sin(l)*r.getZ(a)),r.setZ(a,c+Math.cos(l)*r.getZ(a))}return Af(s,.5)})}var Sn=(n,t,e,i,s,r=6)=>Array.from({length:r+1},(a,o)=>[n+e*Math.cos(i+(s-i)*o/r),t+e*Math.sin(i+(s-i)*o/r)]);function Ht(n,t=28,e=.7,i=Math.PI*2){return Ri(`l${n.join(";")},${t},${e},${i}`,()=>{let s=[];for(let[f,u]of n.entries())(!f||Math.hypot(u[0]-n[f-1][0],u[1]-n[f-1][1])>1e-6)&&s.push(u);let r=[];for(let f=0;f<s.length-1;f++){let[u,p]=[s[f+1][0]-s[f][0],s[f+1][1]-s[f][1]],_=Math.hypot(u,p);r.push([p/_,-u/_])}let a=[],o=[],c=[],l=[],d=(f,u)=>f&&u&&f[0]*u[0]+f[1]*u[1]>Math.cos(e),h=(f,u)=>{let p=[f[0]+u[0],f[1]+u[1]],_=Math.hypot(...p);return[p[0]/_,p[1]/_]};for(let f=0;f<s.length-1;f++){let u=r[f],p=[[s[f],d(r[f-1],u)?h(r[f-1],u):u],[s[f+1],d(u,r[f+1])?h(u,r[f+1]):u]],_=a.length/3;for(let[[g,m],M]of p)for(let A=0;A<=t;A++){let v=A/t*i,[b,T]=[Math.cos(v),Math.sin(v)];a.push(g*b,m,-g*T),o.push(M[0]*b,M[1],-M[0]*T),c.push(A/t,m)}for(let g=0;g<t;g++){let[m,M]=[_+g,_+t+1+g];s[f][0]>1e-6&&l.push(m,m+1,M+1),s[f+1][0]>1e-6&&l.push(m,M+1,M)}}return sr(a,o,c,l)})}function sr(n,t,e,i){let s=new Mn;return s.setAttribute("position",new ke(new Float32Array(n),3)),e&&s.setAttribute("uv",new ke(new Float32Array(e),2)),s.setIndex(i),t?s.setAttribute("normal",new ke(new Float32Array(t),3)):s.computeVertexNormals(),s}function $(n,t,e=n,i=.004,s=28){let r=Math.min(i,t/2.2,Math.max(n,e)/1.5),[a,o]=[Math.min(r,n),Math.min(r,e)],c=.3;return Ht([[0,0],[n-a,0],[n-a*c,a*c],[n,a],[e,t-o],[e-o*c,t-o*c],[e-o,t],[0,t]],s,.9)}var ne=(n,t,e=14)=>Ri(`r${n},${t},${e}`,()=>$(n,t,n,.002,e).clone().rotateZ(Math.PI/2).translate(t/2,0,0)),zt=(n,t=20)=>Ri(`s${n},${t}`,()=>new ki(n,t,Math.ceil(t*.7))),se=(n,t,e=40,i=10)=>Ht(Array.from({length:i+1},(s,r)=>[n+Math.sin(r/i*Math.PI*2)*t,-Math.cos(r/i*Math.PI*2)*t]),e,1.2);function Tt(n,t=.01,{soft:e=!0,seg:i=8,steps:s,closed:r=!1}={}){return Ri(`t${n.join(";")},${t},${e},${i},${s},${r}`,()=>{let a=n.map(h=>new I(...h));if(!e){let h=[a[0]];for(let f=1;f<a.length-1;f++){let[u,p,_]=[a[f-1],a[f],a[f+1]],g=Math.min(t*3.5,u.distanceTo(p)/2.2,p.distanceTo(_)/2.2),m=p.clone().add(u.clone().sub(p).setLength(g)),M=p.clone().add(_.clone().sub(p).setLength(g)),A=m.clone().add(M).multiplyScalar(.25).add(p.clone().multiplyScalar(.5));h.push(u.clone().lerp(m,.5),m,A,M)}h.push(a.at(-1)),a=h}let o=new Gs(a,r,"centripetal"),c=s??Math.min(90,Math.max(6,a.length*7)),l=new Wr(o,c,t,i,r);if(r)return l;let d=[0,1].map(h=>new ki(t,i,5).translate(...o.getPoint(h).toArray()));return cx([l,...d])})}function ot(n,t=[]){let e=Array.isArray(n)?new Hs(n.map(([i,s])=>({x:i,y:s}))):n;for(let i of t)e.holes.push(new ss(i.map(([s,r])=>({x:s,y:r}))));return e}function Dt(n,t,e,i=5,s=0,r=0){let a=[];e=Math.min(e,n/2.001,t/2.001);for(let[o,c,l]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let d=0;d<=i;d++){let h=(l+d/i)*Math.PI/2;a.push([s+o*(n/2-e)+Math.cos(h)*e,r+c*(t/2-e)+Math.sin(h)*e])}return a}var Tf=(n,t=32,e=0,i=0)=>Array.from({length:t},(s,r)=>[e+n*Math.cos(r/t*Math.PI*2),i+n*Math.sin(r/t*Math.PI*2)]);function ct(n,t,e=.004,i=2){let s=Math.min(e,t/2.1),r=new Hr(n,{depth:Math.max(1e-4,t-2*s),bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelOffset:-s,bevelSegments:i,curveSegments:14});return Af(r.translate(0,0,-t/2+s),.65)}function Af(n,t=.6){let e=n.getAttribute("position"),i=e.count,s=[],r=new Map,[a,o,c,l,d]=[new I,new I,new I,new I,new I],h=g=>`${Math.round(e.getX(g)*2e4)},${Math.round(e.getY(g)*2e4)},${Math.round(e.getZ(g)*2e4)}`,f=[];for(let g=0;g<i;g+=3){a.fromBufferAttribute(e,g),o.fromBufferAttribute(e,g+1),c.fromBufferAttribute(e,g+2);let m=l.subVectors(o,a).cross(d.subVectors(c,a)).clone();s.push(m);for(let M=0;M<3;M++){let A=h(g+M);f.push(A),r.has(A)||r.set(A,[]),r.get(A).push(g/3)}}let u=s.map(g=>g.clone().normalize()),p=Math.cos(t),_=new Float32Array(i*3);for(let g=0;g<i;g++){let m=g/3|0;a.set(0,0,0);for(let M of r.get(f[g]))u[m].dot(u[M])>p&&a.add(s[M]);a.normalize().toArray(_,g*3)}return n.setAttribute("normal",new ke(_,3)),n}function Bt(n,t,e,i=.35,s=9){return Ri(`c${n},${t},${e},${i},${s}`,()=>{let r=new da(n,t,e,s,Math.min(n,t,e)*.42),a=r.getAttribute("position");for(let o=0;o<a.count;o++){let[c,l,d]=[a.getX(o)/n*2,a.getY(o),a.getZ(o)/e*2],h=(1-c*c)*(1-d*d);a.setY(o,l*(1+i*h));let f=1-.05*Math.pow(Math.abs(c*d),2);a.setX(o,a.getX(o)*f),a.setZ(o,a.getZ(o)*f)}return ox(r).translate(0,t/2,0)})}function ox(n){let t=n.getAttribute("position"),e=new Map,i=[];for(let r=0;r<t.count;r++){let a=`${Math.round(t.getX(r)*1e4)},${Math.round(t.getY(r)*1e4)},${Math.round(t.getZ(r)*1e4)}`;e.has(a)||e.set(a,r),i.push(e.get(a))}let s=n.index?Array.from(n.index.array):Array.from({length:t.count},(r,a)=>a);return n.setIndex(s.map(r=>i[r])),n.deleteAttribute("normal"),n.computeVertexNormals(),n}function ge(n,t=12,e=12,i=1){let s=[],r=[],a=[];for(let o=0;o<=e;o++)for(let c=0;c<=t;c++)s.push(...n(c/t,o/e)),r.push(c/t*i,o/e*i);for(let o=0;o<e;o++)for(let c=0;c<t;c++){let l=o*(t+1)+c;a.push(l,l+1,l+t+2,l,l+t+2,l+t+1)}return sr(s,null,r,a)}function Bl(n,t,e=.6,i=.25,s=0){return Ri(`f${n},${t},${e},${i},${s}`,()=>ge((r,a)=>{let o=a,c=t*.5*Math.pow(Math.sin(Math.PI*Math.min(1,.06+o*.94)),.8)*(1-o*.25);s&&(c*=1-.32*Math.max(0,Math.sin(o*Math.PI*2*s))*(o>.2?1:0));let l=(r-.5)*2,d=o*e;return[l*c,Math.sin(Math.max(1e-4,d))*-n*.55*o+Math.abs(l)*c*i,n*Math.sin(d+1e-4)/(e+1e-4)]},6,s?20:10))}function cx(n){let t=0,e=0;for(let l of n)t+=l.getAttribute("position").count,e+=l.index?l.index.count:l.getAttribute("position").count;let i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e),[o,c]=[0,0];for(let l of n){let d=l.getAttribute("position");if(i.set(d.array,o*3),s.set(l.getAttribute("normal").array,o*3),l.getAttribute("uv")&&r.set(l.getAttribute("uv").array,o*2),l.index)for(let h of l.index.array)a[c++]=h+o;else for(let h=0;h<d.count;h++)a[c++]=h+o;o+=d.count}return sr(i,s,r,new ke(a,1))}var it={box(n,t,e,i,s,r,a=0){let[o,c,l]=[Math.abs(n)-i/2+a,Math.abs(t)-s/2+a,Math.abs(e)-r/2+a];return Math.hypot(Math.max(o,0),Math.max(c,0),Math.max(l,0))+Math.min(Math.max(o,c,l),0)-a},cap(n,t,e,i,s,r,a=r){let[o,c,l]=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],[d,h,f]=[n-i[0],t-i[1],e-i[2]],u=Math.min(1,Math.max(0,(d*o+h*c+f*l)/(o*o+c*c+l*l)));return Math.hypot(d-o*u,h-c*u,f-l*u)-(r+(a-r)*u)},egg(n,t,e,i,s,r){let a=Math.hypot(n/i,t/s,e/r),o=Math.hypot(n/(i*i),t/(s*s),e/(r*r));return o<1e-9?-Math.min(i,s,r):a*(a-1)/o},wheel:(n,t,e,i,s)=>Math.max(Math.hypot(t,e)-i,Math.abs(n)-s/2),or(n,t,e=.02){let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25},not(n,t,e=.01){let i=Math.max(e-Math.abs(n+t),0)/e;return Math.max(n,-t)+i*i*e*.25},and(n,t,e=.01){let i=Math.max(e-Math.abs(n-t),0)/e;return Math.max(n,t)+i*i*e*.25}};function We(n,t,e,i,s,r){return Ri(`d${n}`,()=>{let a=[0,1,2].map(A=>Math.ceil((i[A]-e[A])/s)+1),[o,c]=a,l=new Float32Array(a[0]*a[1]*a[2]),d=0;for(let A=0;A<a[2];A++)for(let v=0;v<c;v++)for(let b=0;b<o;b++)l[d++]=t(e[0]+b*s,e[1]+v*s,e[2]+A*s);let h=new Int32Array(l.length).fill(-1),f=[],u=[],p=[],_=[],g=[1,o,o*c],m=s*.35;for(let A=0;A<a[2]-1;A++)for(let v=0;v<c-1;v++)for(let b=0;b<o-1;b++){let T=b+v*o+A*o*c,x=0;for(let Y=0;Y<8;Y++)l[T+(Y&1)+(Y>>1&1)*o+(Y>>2)*o*c]<0&&(x|=1<<Y);if(x===0||x===255)continue;let[E,O,C,L]=[0,0,0,0];for(let Y=0;Y<8;Y++)for(let D=0;D<3;D++){if(Y&1<<D)continue;let B=Y|1<<D;if((x>>Y&1)===(x>>B&1))continue;let dt=l[T+(Y&1)+(Y>>1&1)*o+(Y>>2)*o*c],Pt=l[T+(B&1)+(B>>1&1)*o+(B>>2)*o*c],J=dt/(dt-Pt);E+=(Y&1)+(D===0?J:0),O+=(Y>>1&1)+(D===1?J:0),C+=(Y>>2)+(D===2?J:0),L++}let[H,F,k]=[e[0]+(b+E/L)*s,e[1]+(v+O/L)*s,e[2]+(A+C/L)*s],[W,Z,z]=[0,0,0];for(let Y=0;Y<2;Y++){W=t(H+m,F,k)-t(H-m,F,k),Z=t(H,F+m,k)-t(H,F-m,k),z=t(H,F,k+m)-t(H,F,k-m);let D=Math.hypot(W,Z,z)||1;if(W/=D,Z/=D,z/=D,Y)break;let B=Math.max(-s*.4,Math.min(s*.4,t(H,F,k)));H-=W*B,F-=Z*B,k-=z*B}h[T]=f.length/3,f.push(H,F,k),u.push(W,Z,z),r&&p.push(...r(H,F,k,W,Z,z))}for(let A=1;A<a[2]-1;A++)for(let v=1;v<c-1;v++)for(let b=1;b<o-1;b++){let T=b+v*o+A*o*c,x=l[T]<0;for(let E=0;E<3;E++){if(x===l[T+g[E]]<0)continue;let[O,C]=[g[(E+1)%3],g[(E+2)%3]],L=[h[T],h[T-O],h[T-O-C],h[T-C]];L.some(H=>H<0)||(x?_.push(L[0],L[1],L[2],L[0],L[2],L[3]):_.push(L[0],L[2],L[1],L[0],L[3],L[2]))}}let M=sr(f,u,null,_);return r&&M.setAttribute("color",new ke(new Float32Array(p),3)),M})}var kl=(n=[0,0,0],t=[0,0,0],e=1)=>{let i=new we().makeRotationY(t[1]||0);t[0]&&i.multiply(new we().makeRotationX(t[0])),t[2]&&i.multiply(new we().makeRotationZ(t[2]));let s=typeof e=="number"?[e,e,e]:e;return i.scale(new I(...s)),i.setPosition(...n)};var lx=512;function re(n,t=n){let e=document.createElement("canvas");return[e.width,e.height]=[n,t],e}function Oe(n,t){let e=me(n),i=Float32Array.from({length:t*t},()=>e()),s=r=>r*r*(3-2*r);return(r,a)=>{let[o,c]=[r*t,a*t],[l,d]=[Math.floor(o),Math.floor(c)],[h,f]=[s(o-l),s(c-d)],u=(p,_)=>i[(_%t+t)%t*t+(p%t+t)%t];return(u(l,d)*(1-h)+u(l+1,d)*h)*(1-f)+(u(l,d+1)*(1-h)+u(l+1,d+1)*h)*f}}function pi(n,t=lx,e){let i=re(t),s=i.getContext("2d"),r=s.createImageData(t,t);for(let a=0,o=0;a<t;a++)for(let c=0;c<t;c++,o+=4){let l=n(c/t,a/t);if(e){let[d,h,f]=e(l,c/t,a/t);r.data[o]=d,r.data[o+1]=h,r.data[o+2]=f}else r.data[o]=r.data[o+1]=r.data[o+2]=l*255;r.data[o+3]=255}return s.putImageData(r,0,0),i}var Ef=4,bf=n=>Ef=n;function qi(n,{srgb:t=!0,size:e=1,flat:i=!1}={}){let s=new Lr(n);return t&&(s.colorSpace=Ee),s.anisotropy=Ef,i||(s.wrapS=s.wrapT=Ds,s.repeat.set(1/e,1/e)),s}var dx={wood(){let[n,t,e]=[Oe(3,5),Oe(4,24),Oe(5,96)];return pi((i,s)=>{let r=n(i*.6,s)*.16;return .72+.16*Math.abs(Math.sin((s+r)*Math.PI*22))*(.4+.6*t(i*.25,s))+.12*e(i*.1,s)+.06*(t(i*.4,s)-.5)})},boards(){let[n,t]=[Oe(13,5),Oe(15,110)],e=me(9),i=Array.from({length:8},()=>({cuts:[e.in(.02,.45),e.in(.55,.97)],tone:[e.in(-1,1),e.in(-1,1)],off:e()}));return pi((s,r)=>{let a=Math.floor(r*8),o=i[a],c=r*8-a,l=s>o.cuts[0]&&s<o.cuts[1],d=Math.min(Math.abs(s-o.cuts[0]),Math.abs(s-o.cuts[1]))<.0022||c<.022,h=n(s*.5+o.off,r)*.13,f=Math.abs(Math.sin((r+h+o.off)*Math.PI*30));return d?.34:.74+o.tone[l?0:1]*.085+.09*f+.1*(t(s*.12,r+o.off)-.5)},1024)},bones(){let n=re(1024),t=n.getContext("2d"),e=me(5);t.fillStyle="#777",t.fillRect(0,0,1024,1024);let[i,s]=[256,64],r=(a,o,c)=>{let l=175+e()*55;for(let d of[-1024,0,1024])for(let h of[-1024,0,1024]){let[f,u]=c?[s,i]:[i,s],[p,_]=[a+d,o+h];if(p>1024||_>1024||p+f<0||_+u<0)continue;t.fillStyle=`rgb(${l},${l},${l})`,t.fillRect(p+1.5,_+1.5,f-3,u-3),t.strokeStyle="rgba(70,70,70,.17)";let g=me(a*7+o);for(let m=0;m<6;m++){t.beginPath();let M=6+g()*(s-12);c?(t.moveTo(p+M,_+4),t.lineTo(p+M+g.in(-6,6),_+u-4)):(t.moveTo(p+4,_+M),t.lineTo(p+f-4,_+M+g.in(-6,6))),t.stroke()}}};for(let a=0;a<16;a++)for(let o=0;o<2;o++){let[c,l]=[(a*s+o*i*2)%1024,a*s%1024];r(c,l,!1),r((c+i)%1024,(l-i+s+1024)%1024,!0)}return n},cloth(){let n=Oe(21,40);return pi((t,e)=>{let[i,s]=[Math.sin(t*Math.PI*2*64),Math.sin(e*Math.PI*2*64)],r=(Math.floor(t*64)+Math.floor(e*64))%2;return .8+.14*Math.abs(r?i:s)+.1*(n(t,e)-.5)})},pile(){let[n,t,e]=[Oe(31,180),Oe(32,60),Oe(33,7)];return pi((i,s)=>.62+.26*n(i,s)+.13*t(i,s)+.08*e(i,s))},plaster(){let[n,t,e]=[Oe(41,4),Oe(42,40),Oe(43,150)];return pi((i,s)=>.92+.05*(n(i,s)-.5)+.04*(t(i,s)-.5)+.04*(e(i,s)-.5))},concrete(){let[n,t,e]=[Oe(51,3),Oe(52,14),Oe(53,120)];return pi((i,s)=>.8+.17*(n(i,s)-.5)+.12*(t(i,s)-.5)+.08*(e(i,s)-.5))},leather(){let[n,t]=[Oe(61,60),Oe(62,110)];return pi((e,i)=>.93+.07*Math.min(1,2.2*Math.abs(n(e,i)-.5)+.7*Math.abs(t(e,i)-.5)))},marble(){let[n,t,e]=[Oe(71,3),Oe(72,6),Oe(73,14)];return pi((i,s)=>{let r=i*1+s*2+1.1*n(i,s)+.55*t(i,s)+.2*e(i,s);return .97-.33*Math.pow(1-Math.abs(Math.sin(r*Math.PI)),9)-.06*t(i,s)})},grass(){let[n,t,e]=[Oe(81,170),Oe(82,50),Oe(83,6)];return pi((i,s)=>.45+.36*n(i,s)+.18*t(i,s)+.16*e(i,s))},fur(){let[n,t]=[Oe(91,90),Oe(92,30)];return pi((e,i)=>.8+.16*n(e,i*.4)+.08*t(e,i))}};function hx(){let[n,t]=[1024,1024],[e,i]=[re(n,t),re(n,t)],[s,r]=[e.getContext("2d"),i.getContext("2d")];s.fillStyle="#b9a898",s.fillRect(0,0,n,t),r.fillStyle="#555",r.fillRect(0,0,n,t);let a=me(77),[o,c]=[128,64*.75];for(let l=0;l*c<t+1;l++)for(let d=-1;d<9;d++){let h=d*o+(l%2?o/2:0),f=me((d+8)%8*31+l*17+(l%2&&d===-1,0)),u=10+f()*10;s.fillStyle=`hsl(${u} ${40+f()*16}% ${36+f()*13}%)`,s.beginPath(),s.roundRect(h+3,l*c+3,o-6,c-6,4),s.fill();let p=170+f()*70;r.fillStyle=`rgb(${p},${p},${p})`,r.beginPath(),r.roundRect(h+3,l*c+3,o-6,c-6,4),r.fill();for(let _=0;_<16;_++)s.fillStyle=`rgba(${a()>.5?"255,220,190":"40,10,5"},${.04+a()*.09})`,s.fillRect(h+5+a()*(o-16),l*c+5+a()*(c-14),2+a()*12,1+a()*4)}return[e,i]}var I0=new Map,ha=(n,t)=>{let e=I0.get(n);return e||I0.set(n,e=t()),e},He=(n,t,e=!0)=>ha(`t:${n},${t},${e}`,()=>qi(ha(`c:${n}`,dx[n]),{srgb:e,size:t})),rn=n=>new as({vertexColors:!0,...n}),ps=n=>new Xs({vertexColors:!0,...n}),fx={matte:()=>rn({roughness:.82}),satin:()=>rn({roughness:.48}),gloss:()=>ps({roughness:.3,clearcoat:.6,clearcoatRoughness:.12}),paint:()=>ps({roughness:.36,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),rubber:()=>rn({roughness:.94}),metal:()=>rn({roughness:.34,metalness:.95}),chrome:()=>rn({roughness:.12,metalness:1}),gold:()=>rn({roughness:.2,metalness:1}),wood:()=>rn({roughness:.52,map:He("wood",.8),bumpMap:He("wood",.8,!1),bumpScale:.6}),boards:()=>rn({roughness:.42,map:He("boards",1.36),bumpMap:He("boards",1.36,!1),bumpScale:1.2}),bones:()=>rn({roughness:.38,map:He("bones",1.7),bumpMap:He("bones",1.7,!1),bumpScale:.8}),cloth:()=>rn({roughness:.95,map:He("cloth",.32),bumpMap:He("cloth",.32,!1),bumpScale:1.4}),pile:()=>rn({roughness:1,map:He("pile",.6),bumpMap:He("pile",.6,!1),bumpScale:5}),fur:()=>rn({roughness:1,map:He("fur",.25),bumpMap:He("fur",.25,!1),bumpScale:2}),leather:()=>ps({roughness:.46,map:He("leather",.35),bumpMap:He("leather",.35,!1),bumpScale:.7,clearcoat:.15,clearcoatRoughness:.5}),plaster:()=>rn({roughness:.93,map:He("plaster",1.6),bumpMap:He("plaster",1.6,!1),bumpScale:.8}),concrete:()=>rn({roughness:.8,map:He("concrete",1.8),bumpMap:He("concrete",1.8,!1),bumpScale:.8}),marble:()=>ps({roughness:.2,map:He("marble",1.7),clearcoat:.3,clearcoatRoughness:.1}),grass:()=>rn({roughness:1,map:He("grass",.7),bumpMap:He("grass",.7,!1),bumpScale:7}),brick:()=>{let[n,t]=ha("c:brick",hx);return rn({roughness:.9,map:qi(n,{size:1.8}),bumpMap:qi(t,{size:1.8,srgb:!1}),bumpScale:3})},leaf:()=>rn({roughness:.55,side:vn}),sheet:()=>rn({roughness:.9,side:vn,map:He("cloth",.32)}),glass:()=>ps({roughness:.05,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,clearcoat:1}),smoke:()=>ps({roughness:.08,transparent:!0,opacity:.17,envMapIntensity:.6,depthWrite:!1,clearcoat:1}),water:()=>ps({roughness:.08,clearcoat:1,clearcoatRoughness:.04,metalness:.1}),glow:()=>new Pn({vertexColors:!0,color:new qt(3.2,3.2,3.2)}),lamp:()=>new Pn({vertexColors:!0,color:new qt(1.7,1.7,1.7)}),dim:()=>new Pn({vertexColors:!0})},zl=new Set(["glow","lamp","dim"]),Vl=new Set(["glass","smoke","halo"]),Rf=n=>ha(`m:${n}`,()=>{let t=fx[n]();return t.name=n,t});function Ie(n,{lit:t=0,cut:e=!1,rough:i=.6,gloss:s=!1,wrap:r=0,add:a=!1}={}){let o=n.isTexture?n:qi(n,r?{size:r}:{flat:!0}),c=e?{alphaTest:.5,side:vn}:{},l;return a?l=new Pn({map:o,transparent:!0,depthWrite:!1,blending:Kr,color:new qt(a,a,a),side:vn}):t?l=new Pn({map:o,color:new qt(t,t,t),...c}):l=s?new Xs({map:o,roughness:.4,clearcoat:1,clearcoatRoughness:.08,...c}):new as({map:o,roughness:i,...c}),l.name=a?"halo":t?"screen":"picture",l.userData.own=!n.isTexture,l}var Cf=()=>ha("x:halo",()=>{let n=re(128),t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=8;i++)e.addColorStop(i/8,`rgba(255,255,255,${Math.pow(1-i/8,2.4)})`);return t.fillStyle=e,t.fillRect(0,0,128,128),qi(n,{flat:!0})});function Pf(){for(let n of I0.values())n.dispose?.();I0.clear()}var mn=new qt;function Wt(n,t){mn.set(n);let e={h:0,s:0,l:0};return mn.getHSL(e,Ee),mn.setHSL(e.h,e.s,Math.min(.97,Math.max(.02,e.l+t)),Ee),`#${mn.getHexString(Ee)}`}var Ae=(n,t,e)=>`#${new qt(n).lerpColors(new qt(n),new qt(t),e).getHexString(Ee)}`;function tn(n){mn.set(n);let t={h:0,s:0,l:0};return mn.getHSL(t,Ee),mn.setHSL(t.h,t.s<.12?t.s:Math.max(.75,t.s),Math.min(.72,Math.max(.56,t.l)),Ee),`#${mn.getHexString(Ee)}`}function If(n,t){mn.set(tn(n));let e={h:0,s:0,l:0};return mn.getHSL(e,Ee),mn.setHSL((e.h+t)%1,Math.max(.8,e.s),.64,Ee),`#${mn.getHexString(Ee)}`}function Qn(n,t=.42,e=.55){mn.set(n);let i={h:0,s:0,l:0};return mn.getHSL(i,Ee),mn.setHSL(i.h,Math.min(e,i.s),t,Ee),`#${mn.getHexString(Ee)}`}var mi=Math.PI*2,lt={pine:"#e2b277",oak:"#c08a52",honey:"#b8763a",walnut:"#7a4a2c",dark:"#4a2c1d",white:"#efece6",birch:"#ecd3a4"};function Re(n,t,e,i,s,r,{font:a="Arial, sans-serif",weight:o=800,align:c="center",max:l}={}){n.font=`${o} ${s}px ${a}`,n.textAlign=c,n.textBaseline="middle",n.fillStyle=r,n.fillText(t,e,i,l)}function L0(n,t=.13,e=.22,i="#e9e4da",s="satin"){return n.add(Ht([[0,0],[t*.74,0],[t*.78,.01],[t,e-.012],[t,e],[t-.014,e],[t-.022,e-.03],[0,e-.03]],30),s,i),n.add($(t-.02,.01),"matte","#4a3426",[0,e-.036,0]),e-.03}function gn(n,{h:t=.9,r:e=.13,seed:i=1,color:s="#3f8a4e",potc:r,n:a=9,big:o=.34,cuts:c=4}={}){let l=me(i),d=L0(n,e,e*1.5,r);for(let h=0;h<a;h++){let f=h*2.4+l.in(-.3,.3),u=h/(a-1),p=t*(.42+.58*u),_=(1-u*.62)*t*.34,g=[Math.cos(f)*_,d+p-e,Math.sin(f)*_];n.add(Tt([[0,d,0],[g[0]*.25,d+(g[1]-d)*.6,g[2]*.25],g],.0065,{seg:5,steps:8}),"satin",Wt(s,-.04)),n.add(Bl(o*l.in(.85,1.15),o*.78,1.15,.22,c),"leaf",Ae(s,"#8cc56a",l.in(0,.45)),g,[-.25,Math.PI/2-f,0])}}function rr(n,{h:t=.6,r:e=.1,n:i=9,seed:s=2,potc:r}={}){let a=me(s),o=L0(n,e,e*1.7,r);for(let c=0;c<i;c++){let l=c*2.4,d=a.in(.62,1)*t,h=a.in(.045,.06),f=.1+.22*(c/i),u=ge((p,_)=>{let g=h*.5*(_<.7?.75+.35*_:(1-_)*3.32);return[(p-.5)*2*g,_*d,Math.abs(p-.5)*.03+Math.sin(_*2.2)*f*.16]},4,9);n.add(u,"leaf",Ae("#3b7d4a","#a9c667",a.in(0,.4)),[Math.cos(l)*e*.35,o,Math.sin(l)*e*.35],[f*.4,-l+Math.PI/2,0])}}function D0(n,{seed:t=3,drop:e=.4,r:i=.07,potc:s="#d8d2c4"}={}){let r=me(t),a=L0(n,i,i*1.5,s);for(let o=0;o<7;o++){let c=o/7*mi+r.in(-.3,.3),l=e*r.in(.5,1),[d,h]=[Math.cos(c),Math.sin(c)],f=[[0,a,0],[d*i,a+.05,h*i],[d*i*1.7,a-l*.4,h*i*1.7],[d*i*1.8,a-l,h*i*1.8]];n.add(Tt(f,.003,{seg:4,steps:10}),"satin","#4e7d3e");for(let u=0;u<7;u++){let p=u/6,_=p<.3?[d*i*p*3.4,a+.05,h*i*p*3.4]:[d*i*1.75,a+.03-(p-.3)*1.42*l,h*i*1.75];n.add(Bl(.055,.05,.8,.2),"leaf",Ae("#4f9a50","#a7d077",r()),_,[.5,r.in(0,mi),0])}}}function N0(n,t=1){let e=L0(n,.05,.075,"#c9683f","matte"),i=[];for(let s=0;s<=10;s++)i.push([.034*Math.sin(Math.min(1,.35+s/13)*Math.PI*.94),s/10*.11]);i.push([0,.114]),n.add(Ht(i,14,1.2),"matte","#5b9a5a",[0,e,0]),n.add(zt(.014,10),"matte",t%2?"#f08aa8":"#ffd35c",[0,e+.115,0])}function fa(n,{h:t=3,seed:e=4,lean:i=.35}={}){let s=me(e),r=[[0,0,0],[i*.15,t*.35,0],[i*.5,t*.7,.04],[i,t,.05]];n.add(Tt(r,.085,{seg:9,steps:24}),"wood","#9a7650");for(let a=0;a<15;a++){let o=a/15;n.add(se(.088,.012,14,5),"matte","#7c5b3b",[i*o*o,t*o+.05,.04*o],[0,0,-i*.5*o])}for(let a=0;a<15;a++){let o=a/15*mi+s.in(-.15,.15),c=t*s.in(.4,.52),l=s.in(.15,.75),d=ge((h,f)=>{let u=(h-.5)*2,p=.55+.45*Math.abs(Math.sin(f*30)),_=.17*Math.pow(Math.sin(Math.PI*Math.min(1,.08+f*.92)),.6)*p,g=f*f*c*.75;return[u*_,f*c*l-g-Math.abs(u)*_*.6,f*c*.92]},4,34);n.add(d,"leaf",Ae("#2f8a4c","#8fc35a",s.in(0,.5)),[i,t,.05],o)}for(let a=0;a<4;a++)n.add(zt(.07,12),"matte","#8a5a34",[i+Math.cos(a*1.6)*.1,t-.08,.05+Math.sin(a*1.6)*.1])}function U0(n,{h:t=2.6,seed:e=5,color:i="#4f9a4a",trunk:s="#7d5b40"}={}){let r=me(e);n.add(Tt([[0,0,0],[.04,t*.25,.02],[-.02,t*.55,0]],t*.035,{seg:9}),"wood",s);for(let a of[-1,1])n.add(Tt([[0,t*.38,0],[a*t*.09,t*.5,.05],[a*t*.17,t*.6,.02]],t*.018,{seg:7}),"wood",s);for(let a=0;a<26;a++){let o=r.in(-.75,1),c=a*2.4,l=Math.sqrt(1-o*o)*r.in(.5,.95),d=t*r.in(.1,.16),h=new ki(d,12,9),f=h.getAttribute("position");for(let u=0;u<f.count;u++){let[p,_,g]=[f.getX(u),f.getZ(u),f.getY(u)],m=1+.09*Math.sin(p*40+a)*Math.sin(g*37)*Math.sin(_*43+1);f.setXYZ(u,p*m,g*m,_*m)}h.computeVertexNormals(),n.add(h,"grass",Ae(i,o>.2?"#a8d068":"#2f6b3a",Math.abs(o)*.45),[Math.cos(c)*l*t*.24,t*.72+o*t*.2,Math.sin(c)*l*t*.24])}}function F0(n,t=.3,e=1,i="#4c9148"){let s=me(e);for(let r=0;r<9;r++){let a=r*2.4;n.add(zt(t*s.in(.4,.58),10),"grass",Ae(i,"#a5cf6b",s.in(0,.35)),[Math.cos(a)*t*.55*(r/9+.3),t*s.in(.35,.75),Math.sin(a)*t*.55*(r/9+.3)])}}var Lf=["#c84b3c","#2f5fa8","#e0a63a","#3a7d5d","#7c4a8a","#e9e2d2","#23324d","#d97a48","#5aa0b8","#8a2f45"];function ua(n,t,e=1,{h:i=.24,d:s=.16,lean:r=!0}={}){let a=me(e),o=0;for(;o<t-.02;){let c=Math.min(t-o,a.in(.016,.042)),l=i*a.in(.68,.96),d=r&&o>t*.7&&t-o<.1;n.add(y(c,l,s*a.in(.8,1),.003,1),"matte",a.of(Lf),[o+c/2,0,0],[0,0,d?-.13:0]),a()>.5&&n.add(y(c*1.02,.012,.004,.001,1),"gold","#d8b25c",[o+c/2,l*.75,s*.46]),o+=c+.0015}}function En(n,t=3,e=1,i=.2){let s=me(e),r=0;for(let a=0;a<t;a++){let o=s.in(.018,.035),c=s.of(Lf);n.in([0,r,0],s.in(-.25,.25),()=>{n.add(y(i,o,i*.72,.003,1),"matte",c),n.add(y(i*.97,o*.72,i*.7,.001,1),"matte","#f3ecdc",[.006,o*.14,.006])}),r+=o}return r}function ar(n,t=.42,e=.32,i=.34,s=!1,r){let a="#c79a65";if(!s)n.add(y(t,e,i,.006),"matte",a),n.add(y(t*1.003,e*1.004,.05,.001,1),"satin","#e3c89a",[0,0,0]);else{for(let o of[-1,1])n.add(y(.008,e,i,.002,1),"matte",a,[o*t/2,0,0]),n.add(y(t,e,.008,.002,1),"matte",a,[0,0,o*i/2]),n.add(y(t*.5,.007,i*.98,.002,1),"matte",Wt(a,.04),[o*(t/2+t*.2),e-.06,0],[0,0,o*-.65]),n.add(y(t*.98,.007,i*.45,.002,1),"matte",Wt(a,.03),[0,e-.035,o*(i/2+i*.19)],[o*.5,0,0]);n.add(y(t*.98,e*.75,i*.98,.002,1),"matte","#6e5233",[0,.01,0])}if(r){let o=re(128,64);Re(o.getContext("2d"),r,64,34,34,"#3a2a1c",{font:"Comic Sans MS, cursive"}),n.pic(t*.6,t*.3,o,[0,e*.5,i/2+.006],0,{cut:!0})}}function Gl(n,t=.42,e="#ffffff",i,s,r="cloth"){n.add(Bt(t,t*.26,t,.5),r,e,i,s)}function Nn(n,t,e,i,{round:s=!1,fringe:r}={}){let o=re(512,Math.max(16,Math.round(512*e/t))),c=o.getContext("2d");i(c,o.width,o.height);let l=me(7);for(let h=0;h<9e3;h++)c.fillStyle=l()>.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.06)",c.fillRect(l()*o.width,l()*o.height,2,2);let d=s?ct(ot(Array.from({length:64},(h,f)=>[Math.cos(f/64*mi)*t/2,Math.sin(f/64*mi)*e/2])),.018,.007):ct(ot(Dt(t,e,.03)),.018,.007);if(n.in([0,.009,0],[-Math.PI/2,0,0],()=>{n.add(d,"pile",Ae(mx(o),"#ffffff",.1));let h=ge((u,p)=>[(u-.5)*(t-.02),(p-.5)*(e-.02),.0095],1,1),f=s?ux(t/2-.01,e/2-.01):h;n.add(f,px(o),"#ffffff",void 0,void 0,1,{keep:!0,quiet:!0})}),r)for(let h of[-1,1])for(let f=0;f<Math.floor(e/.045);f++)n.add(ne(.004,.05,5),"cloth",r,[h*(t/2+.02),.007,-e/2+.03+f*.045])}function ux(n,t){let e=ge((r,a)=>{let o=-r*mi;return[Math.cos(o)*n*a,Math.sin(o)*t*a,.0095]},48,4),[i,s]=[e.getAttribute("position"),e.getAttribute("uv")];for(let r=0;r<i.count;r++)s.setXY(r,.5+i.getX(r)/n/2,.5+i.getY(r)/t/2);return e}var px=n=>Ie(n,{rough:1});function mx(n){let e=re(1).getContext("2d");e.drawImage(n,0,0,1,1);let[i,s,r]=e.getImageData(0,0,1,1).data;return`#${[i,s,r].map(a=>a.toString(16).padStart(2,"0")).join("")}`}function O0(n,t,e,i,{folds:s=7,depth:r=.05,surface:a="sheet"}={}){n.add(ge((o,c)=>{let l=o*s*mi,d=.7+.3*c;return[(o-.5)*t,-c*e,Math.sin(l+Math.sin(c*3)*.25)*r*d+Math.sin(l*.5)*r*.25]},s*10,10),a,i)}function ms(n,{h:t=.42,shade:e="#f7e3bb",base:i="#c96f4a",on:s=1,color:r="#ffc98a"}={}){n.add(Ht([[0,0],[.06,0],[.066,.008],[.05,.02],[.075,.07],[.07,.13],[.022,.18],[.012,.2],[.012,t*.62],[0,t*.62]],26,1),"gloss",i),n.add(Ht([[.115,t*.55],[.085,t],[.082,t],[.112,t*.55]],30),"lamp",Ae(e,"#ffb765",.25)),s&&(n.halo(.75,r,.16*s,[0,t*.8,-.1]),n.light(r,1.1*s,3,[0,t*.9,.08]))}function Df(n,{h:t=1.55,color:e="#ffc98a",cloth:i="#f6e2be",metal:s="#2c2f36"}={}){n.add($(.14,.022,.13,.008),"metal",s),n.add($(.011,t-.1),"metal",s,[0,.02,0]),n.add(Ht([[.2,t-.12],[.14,t+.14],[.137,t+.14],[.197,t-.12]],34),"lamp",Ae(i,"#ffb765",.22)),n.light(e,2.2,4,[0,t-.05,.12])}function Nf(n,{w:t=1.35,h:e=1.95,color:i="#ffcf94",metal:s="#c8a257"}={}){n.add(y(.34,.07,.34,.02),"marble","#f1efec"),n.add(Tt([[0,.05,0],[0,e*.62,0],[t*.28,e*.98,0],[t*.72,e*.96,0],[t,e*.72,0]],.012,{steps:40}),"gold",s),n.in([t,e*.72,0],0,()=>{n.add(Ht([[.17,-.12],[.165,-.06],[.11,.02],[.03,.055],[0,.056]],34,1),"gold",s),n.add(Ht([[0,-.115],[.155,-.115],[.16,-.11]],30),"glow","#ffd9a0"),n.light(i,3,4.4,[0,-.25,0])})}function gs(n,t,e,{power:i=1,wash:s=.5,down:r=!0}={}){n.add(y(t,.014,.014,.003,1),"glow",tn(e),[0,0,0]),s&&n.halo([t*1.06,s],tn(e),.42*i,[0,r?-s*.22:s*.12,-.004])}function pa(n,t,e,i=.009){for(let s of t)n.add(Tt(s.pts,i,{closed:s.closed,seg:7}),"glow",tn(s.color??e))}function _n(n,t,e,i,{color:s="#2b2622",mat:r=.03,deep:a=.024,surface:o="satin",border:c=.016,glass:l=!0,o:d}={}){let h=ot(Dt(t,e,.004,1),[Dt(t-c*2,e-c*2,.002,1)]);n.add(ct(h,a,.003),o,s,[0,0,a/2]),n.add(y(t-c,e-c,.004,.001,1),"matte",r?"#f6f2ea":s,[0,-(e-c)/2,a*.3]),i&&n.pic(t-c*2-r*2,e-c*2-r*2,i,[0,0,a*.3+.0045],0,{gloss:l,...d})}function ma(n,t,{d:e=.2,t:i=.026,color:s=lt.oak,metal:r="#2a2d34",surface:a="wood",brackets:o=!0}={}){if(n.add(y(t,i,e,.005),a,s,[0,-i,e/2]),o)for(let c of[-1,1])n.add(Tt([[c*t*.36,-i-.11,.008],[c*t*.36,-i-.005,.008],[c*t*.36,-i-.005,e*.75]],.006,{soft:!1,seg:6}),"metal",r)}function B0(n,t=.14,e="#23262d"){n.add(Ht([[t,0],[t,.02],[t-.004,.026],[t-.012,.026],[t-.014,.018],[0,.018]],40),"satin",e,[0,0,0],[Math.PI/2,0,0]);let i=re(256),s=i.getContext("2d");s.fillStyle="#faf7f0",s.fillRect(0,0,256,256),s.lineCap="round";for(let r=0;r<12;r++){let a=r/12*mi;s.lineWidth=r%3?4:8,s.strokeStyle="#333",s.beginPath(),s.moveTo(128+Math.cos(a)*100,128+Math.sin(a)*100),s.lineTo(128+Math.cos(a)*114,128+Math.sin(a)*114),s.stroke()}for(let[r,a,o]of[[-.9,60,9],[.7,88,6]])s.lineWidth=o,s.beginPath(),s.moveTo(128,128),s.lineTo(128+Math.cos(r)*a,128+Math.sin(r)*a),s.stroke();n.pic((t-.014)*1.41,(t-.014)*1.41,i,[0,0,.0195])}function ga(n,t="#e8e3d8",e=[0,0,0],i=.6){n.in(e,i,()=>{n.add(Ht([[0,0],[.036,0],[.04,.006],[.04,.09],[.037,.09],[.036,.012],[0,.012]],22),"gloss",t),n.add($(.036,.002),"satin","#4a2a18",[0,.074,0]),n.add(Tt([[.038,.072,0],[.064,.066,0],[.066,.036,0],[.038,.022,0]],.0055,{seg:6}),"gloss",t)})}function k0(n,t,e){let i=Wt(t,-.02);n.add(Tt([[-.082,.02,0],[-.086,.09,0],[-.05,.15,0],[0,.168,0],[.05,.15,0],[.086,.09,0],[.082,.02,0]],.0095,{steps:34,seg:8}),"satin",i),n.add(Tt([[-.052,.136,0],[0,.156,0],[.052,.136,0]],.013,{seg:8}),"leather","#24272f");for(let s of[-1,1])n.in([s*.082,.012,0],[0,0,s*Math.PI/2],()=>{n.add($(.041,.022,.036,.008),"gloss",t,[0,-.028,0]),n.add(se(.028,.013,26,8),"leather","#1f222a",[0,.003,0]),e&&n.add(se(.024,.0022,26,6),"glow",tn(e),[0,-.0285,0])});n.add(Tt([[-.086,-.01,.02],[-.08,-.04,.06],[-.05,-.052,.085]],.0035,{seg:6}),"satin","#1f222a"),n.add(zt(.009,10),"matte","#1f222a",[-.048,-.053,.087])}function z0(n,t="#d63a3a",e=[0,0,0]){n.add(Ht([[0,0],[.024,0],[.032,.01],[.032,.105],[.027,.118],[.025,.118],[.024,.113],[0,.113]],24,.9),"metal",Ae(t,"#ffffff",.1),e)}function or(n,t=.13,e="#e6dccb",i=!0){if(n.add(Ht([[0,0],[t*.4,0],[t*.45,.01],[t*.85,t*.35],[t,t*.62],[t*.96,t*.62],[t*.8,t*.36],[0,.03]],32,1),"gloss",e),i)for(let[s,r,a]of[[-.4,.1,"#f08a24"],[.25,.35,"#d8392f"],[.3,-.3,"#8fbf3f"],[-.1,-.4,"#f2b632"]])n.add(zt(t*.32,14),"satin",a,[s*t,t*.5,r*t])}function cr(n,t,e="#22252c",i=.004){n.add(Tt(t,i,{seg:5}),"rubber",e)}function Ci(n,t=.24,e="#d9cdbb",i="#c9a35e"){n.add(Ht([[0,0],[t*.22,0],[t*.34,t*.28],[t*.3,t*.6],[t*.12,t*.86],[t*.16,t],[t*.13,t],[t*.09,t*.86],[0,t*.5]],30,1.1),"satin",e);let s=me(8);if(i)for(let r=0;r<8;r++){let a=r*2.4,o=[Math.cos(a)*t*.4,t*s.in(1.8,2.3),Math.sin(a)*t*.4];n.add(Tt([[0,t*.8,0],[o[0]*.4,t*1.4,o[2]*.4],o],.0025,{seg:4}),"matte",i),n.add(Bt(.028,.03,.09,.2,3),"fur",Ae(i,"#f3e2bd",.55),[o[0],o[1]-.02,o[2]],[1.2,Math.PI/2-a,0])}}function Pi(n,t=.1,e="#d9dee8",i){n.add(zt(t,28),"metal",e,[0,t,0]);let s=Tt(Array.from({length:24},(r,a)=>[Math.cos(a/24*mi)*t,0,Math.sin(a/24*mi)*t]),t*.045,{closed:!0,seg:6});for(let r of[[0,0,0],[Math.PI/2,0,0],[Math.PI/2,Math.PI/2,0],[.8,.8,0],[-.8,.8,0]])n.add(s,i?"lamp":"satin",i??Wt(e,-.35),[0,t,0],r)}var _a="#23262f",le="#14161c",Hl=Math.PI*2,Un="#d8a94a",xa="#ff4b43",V0=[{w:.52,y:0,h:.42},{w:.44,h:.31,y:.12,e:.02,c:"#454852"},{w:.55,h:.32,y:.14,e:.01,c:"#1d2029"},{w:.62,h:.36,y:.145,e:.007,c:"#eceef2"},{w:.72,h:.35,y:.16,e:.006,c:"#1a1d25",bow:.055},{w:.84,h:.38,y:.15,e:.006,c:"#23262f",bow:.085}];function gx(n){let t=(e,i,s)=>{let r=Math.abs(e),a=it.box(r,i-.004+s*.1,s+.004,.118,.034,.062,.015);return a=it.or(a,it.cap(r,i,s,[.054,.003,.004],[.073,-.012,.074],.0225,.0165),.03),a=it.or(a,it.egg(r-.05,i-.004,s+.012,.031,.0205,.029),.016),a=it.not(a,it.egg(r-.027,i-.028,s-.021,.0165,.014,.0165),.004),a=it.not(a,it.egg(e,i+.004,s-.062,.03,.05,.026),.02),a};return We(`pad${n}`,t,[-.105,-.04,-.045],[.105,.035,.1],n)}var _x=[{shell:"#6d717c",face:"#4d515b",stick:"#33363e",s:"matte"},{shell:"#f2f3f6",face:"#23262f",stick:"#2b2e37",s:"satin"},{shell:"#262a35",face:"#11131a",stick:"#e9ebf0",s:"satin",paddles:"#c9ced8"},{shell:"#1a1d26",face:"#0e1016",stick:"accent",s:"gloss",rings:!0,paddles:"accent"},{shell:"accent",face:"#f4f5f8",stick:"#f4f5f8",s:"paint",grips:"#1b1e27",rings:!0,paddles:"#f4f5f8"},{shell:"#d9a441",face:"#15171d",stick:"#15171d",s:"gold",grips:"#15171d",rings:!0,paddles:"#15171d",sign:!0}];function Bf(n,t,e,i=!1){let s=_x[t],r=c=>c==="accent"?e.accent:c;n.add(gx(i?.0021:.0042),s.s,r(s.shell)),n.add(ct(ot(Dt(.046,.026,.006)),.006,.002),"satin",r(s.face),[0,.0225,-.017],[-Math.PI/2+.1,0,0]),s.rings&&n.add(ct(ot(Dt(.05,.03,.007),[Dt(.0475,.0275,.0065)]),.004,5e-4,1),"glow",e.neon,[0,.0226,-.017],[-Math.PI/2+.1,0,0]);for(let c of[-1,1])if(n.in([c*.027,.0165,.021],[.06,0,c*-.05],()=>{n.add(se(.0145,.0016,26,6),s.rings?"glow":"satin",s.rings?e.neon:le,[0,.0035,0]),n.add($(.0055,.014),"satin",le);let l=t===0&&c>0;n.add(Ht([[0,.012],[.0085,.012],[.0112,.0155],[.0112,.019],[.0098,.0215],[.006,.0195],[0,.019]],24,.9),l?"matte":"rubber",l?"#a5a8ae":r(s.stick))}),n.add(y(.034,.011,.016,.005),"satin",r(s.face),[c*.05,.004,-.043],[.25,c*-.12,0]),n.add(Bt(.03,.014,.024,.2,4),t===5?"gold":"satin",t===5?"#e3b04e":r(s.face),[c*.05,-.015,-.044],[.5,c*-.12,0]),s.grips&&n.add(We(`grip${i}`,(l,d,h)=>it.and(it.cap(l,d,h,[.0545,.003,.004],[.073,-.012,.074],.0238,.0178),it.box(l-.071,d,h-.062,.09,.1,.066,.006),.003),[.03,-.045,.018],[.105,.035,.1],i?.0022:.0044),"rubber",s.grips,void 0,void 0,[c,1,1]),s.paddles)for(let l of[0,1])n.add(y(.011,.005,.042,.0024),r(s.paddles).startsWith("#c")?"metal":"satin",r(s.paddles),[c*(.0845+l*.001),.004-l*.015,.03+l*.006],[.2,c*.24,0]);let a=.0262;for(let c of[0,Math.PI/2])n.add(y(.0215,.0055,.007,.0018),"satin",le,[-.0505,a-.0015,-.013],c);let o=t===5?Array(4).fill("#e8b75a"):["#f2c53d","#e8504a","#4bbf73","#4a90f0"];for(let[c,[l,d]]of[[0,-1],[1,0],[0,1],[-1,0]].entries())n.add($(.0042,.005,.0038,.0014,14),"gloss",o[c],[.0505+l*.0088,a-.001,-.013+d*.0088]);for(let c of[-1,1])n.add(y(.007,.003,.003,.001,1),"satin",le,[c*.0295,.0218,-.024]);if(t===0){n.add(We(`tape${i}`,(l,d,h)=>it.and(it.cap(l,d,h,[.0545,.003,.004],[.073,-.012,.074],.0236,.0178),it.box(l-.068,d,h-.05,.09,.1,.026,.002),.002),[.03,-.045,.02],[.105,.035,.08],i?.0022:.0044),"cloth","#e8e2d2",void 0,void 0,[1,1,1]);let c=me(3);for(let l=0;l<9;l++)n.add(ne(4e-4,c.in(.006,.016),4),"matte","#a3a7b0",[c.in(-.05,.05),.0218,c.in(-.03,.004)],c.in(-.6,.6));cr(n,[[0,.002,-.03],[.004,-.008,-.07],[-.03,-.014,-.1],[-.08,-.014,-.09]],le,.0022)}s.sign&&n.add(Tt([[-.017,.0275,-.012],[-.012,.0278,-.024],[-.007,.0275,-.012],[-.001,.0278,-.02],[.004,.0275,-.013],[.009,.0278,-.021],[.018,.0276,-.014]],7e-4,{seg:5,steps:40}),"gold","#ffd983")}function xx(n,t,e,i){let s=t===5;n.add($(.062,.014,.056,.004),s?"wood":"satin",s?lt.dark:_a),t>=3&&n.add(se(.058,.0018,40,6),"glow",s?"#ffcf70":e.neon,[0,.013,0]),n.add(ct(ot([[-.028,0],[.028,0],[.018,.075],[-.018,.075]]),.01,.003),s?"wood":"gloss",s?lt.dark:_a,[0,.01,-.014],[-.28,0,0]),n.add(y(.06,.012,.04,.004),s?"wood":"gloss",s?lt.dark:_a,[0,.026,.012],[.25,0,0]),s&&e.img.emblem&&n.pic(.036,.036,e.img.emblem,[0,.021,.0605],[-.5,0,0],{cut:!0}),n.in([0,.092,.024],[1.13,0,0],()=>Bf(n,t,e,i))}function Uf(n,t,e,i,s,r=1){if(i.img.screen){let a=i.img.screenAt(t/e);n.pic(t,e,Ie(a,{lit:1.05*r}),s)}else n.add(y(t,e,.002,5e-4,1),"dim","#1f4f7a",[s[0],s[1]-e/2,s[2]])}function ql(n,t,e,{light:i=!0}={}){if(t===0){let u="#3d3a3f";n.add(y(.52,.42,.2,.03,4),"satin",u,[0,.03,.05]),n.add(ct(ot(Dt(.4,.32,.04)),.24,.05,4),"satin",Wt(u,-.05),[0,.24,-.13]),n.add(ct(ot(Dt(.4,.33,.03),[Dt(.34,.27,.035)]),.03,.008,3),"satin",le,[-.045,.245,.15]),n.add(ge((p,_)=>{let[g,m]=[(p-.5)*2,(_-.5)*2];return[g*.171,m*.136,.018*(1-g*g*.5-m*m*.5)]},10,8),e.img.screen?Ie(e.img.screenAt(1.26),{lit:.8}):"dim","#ffffff",[-.045,.245,.146],void 0,1,{keep:!0});for(let[p,_]of[[.36,.019],[.3,.019]])n.add($(_,.016,_*.8,.003,18),"satin","#cfc8bb",[.2,p,.148],[Math.PI/2,0,0]);for(let p=0;p<6;p++)n.add(y(.05,.004,.006,.001,1),"matte",le,[.2,.13+p*.016,.151]);n.add(zt(.004,8),"glow","#ff5a4a",[.2,.25,.152]);for(let p of[-1,1])n.add(Tt([[p*.02,.45,.02],[p*.16,.7,0]],.0025,{seg:6}),"chrome","#d5d8de"),n.add(zt(.006,8),"chrome","#d5d8de",[p*.16,.7,0]),n.add(y(.05,.03,.12,.006),"matte",le,[p*.17,0,.04]);return n.add(Ht([[0,.45],[.05,.45],[.035,.47],[0,.476]],20),"satin",le,[0,0,.02]),.52}let s=V0[t],{w:r,h:a,y:o,e:c,c:l,bow:d}=s,h=o+a/2,f=o+a;if(t===1){n.add(y(r,a,.032,.008,3),"satin",l,[0,o,.004]),n.add(Bt(r*.8,.09,a*.78,.15),"satin",Wt(l,-.03),[0,h,-.008],[-Math.PI/2,0,0]),n.add(y(r-c*1.3,a-.058,.002,.001,1),"gloss",le,[0,o+.041,.0202]),Uf(n,r-c*2,a-.07,e,[0,o+.047+(a-.07)/2,.0217],.86),n.add(zt(.0032,8),"glow","#59ff9c",[r*.42,o+.02,.0205]);for(let u=0;u<4;u++)n.add(y(.012,.005,.004,.001,1),"matte",le,[r*.2+u*.02,o+.018,.02]);n.add(y(.045,.045,.001,4e-4,1),"matte","#ffe169",[-r*.4,o+.004,.0225],[0,0,.09]),n.add(y(.07,o+.06,.03,.01),"satin",l,[0,.008,-.04]),n.add($(.105,.016,.095,.006),"satin",l,[0,0,-.015])}else{if(d){n.add(ir(r,a,.016,d),t===5?"metal":"satin",l,[0,o,-.008]),t===5&&n.add(ir(r+.008,a+.008,.007,d),"gold",Un,[0,o-.004,-.006]),n.add(ir(r-.004,a-.004,.002,d),"gloss",le,[0,o+.002,8e-4]),n.add(ir(r*.5,a*.55,.03,d*.25),"satin",Wt(l,.02),[0,o+a*.22,-.026]);let[u,p]=[r-c*2,a-c*2],_=(g,m)=>{let[M,A]=Ol((g-.5)*u,r,d);return[M,m*p,A]};e.img.screen?n.add(ge(_,30,1),Ie(e.img.screenAt(u/p),{lit:1.08}),"#ffffff",[0,o+c,.0032],void 0,1,{keep:!0,quiet:!0}):n.add(ge(_,30,1),"dim","#1f4f7a",[0,o+c,.0032])}else n.add(y(r,a,.018,.005),"satin",l,[0,o,-.009]),n.add(ct(ot(Dt(r*.55,a*.5,.03)),.03,.01),"satin",l,[0,h,-.026]),n.add(y(r-c,a-c,.002,.001,1),"gloss",le,[0,o+c/2,3e-4]),Uf(n,r-c*2,a-c*2-.008,e,[0,h+.004,.0022]);if(t===2){n.add(ct(ot([[-.03,0],[.03,0],[.02,h],[-.02,h]]),.02,.005),"satin",l,[0,.008,-.05]);for(let u of[-1,1])n.add(ct(ot([[0,-.018],[.2,.1],[.215,.082],[.03,-.035]]),.014,.004),"satin","#2a2e39",[0,.008,-.035],[Math.PI/2,0,0],[u,1,1]),n.add(ct(ot([[0,0],[.075,0],[.066,.006],[0,.006]]),.004,.001),"glow",xa,[u*r*.5,o-.001,.002],void 0,[-u,1,1]);n.add(y(.008,h*.6,.004,.001,1),"glow",xa,[0,.05,-.0385]),n.halo([r*1.3,a*1.2],xa,.2,[0,h,-.06])}else if(t===3)n.add(y(.05,h,.024,.01),"satin",l,[0,.01,-.05]),n.add(ct(ot(Dt(.27,.19,.05)),.012,.005,3),"satin",l,[0,.006,-.02],[-Math.PI/2,0,0]),n.add(se(.036,.0045,30,7),"glow",e.neon,[0,h*.52,-.045],[Math.PI/2,0,0]),n.add(y(r*.98,.004,.005,.001,1),"glow",e.neon,[0,o-.0025,0]),n.halo([r*1.5,a*1.5],e.neon,.26,[0,h,-.08]);else if(t===4){n.add($(.036,.024),"metal","#50545f",[0,0,-.13]),n.add(Tt([[0,.02,-.13],[0,h-.03,-.13],[0,h,-.1],[0,h,-.04]],.015,{soft:!1,seg:10}),"metal","#6b7180");for(let u of[-1,1])n.add(ct(ot([[0,0],[r*.3,-.035],[r*.3,-.028],[0,.012]]),.004,.001),"glow",e.neon,[0,h,-.044],void 0,[u,1,1]);n.halo([r*1.8,a*2.2],e.neon,.55,[0,h,-.16])}else{n.add(ct(ot(Dt(.34,.2,.05,8)),.024,.008,3),"wood",lt.walnut,[0,.012,-.05],[-Math.PI/2,0,0],1,{along:0}),n.add(ct(ot(Dt(.346,.206,.053,8)),.006,.002),"gold",Un,[0,.004,-.05],[-Math.PI/2,0,0]);for(let _ of[-1,1])n.add(Tt([[_*.05,.02,-.06],[_*.03,h*.6,-.075],[_*.012,h,-.05]],.0085,{seg:9}),"gold",Un);for(let _ of[-1,1])n.add(ir(r*.4,.004,.004,d*.16),"glow",e.neon,[_*r*.28,o-.006,.01],_*-.16);let u=re(192,64),p=u.getContext("2d");p.fillStyle="#07090e",p.fillRect(0,0,192,64),Re(p,"540",66,35,46,e.neon),Re(p,"Hz",144,38,30,"#ffd983"),n.add(y(.098,.036,.012,.004),"gold",Un,[0,o-.044,.004]),n.pic(.09,.03,u,[0,o-.026,.0104],0,{lit:1.4}),n.halo([r*1.8,a*2.3],e.neon,.6,[0,h,-.12])}if(t>3){let u=t===5?["gold",Un]:["metal","#3a3e48"];n.add(ne(.011,r*.62,14),...u,[0,f+.022,.03]),n.add(y(r*.58,.004,.01,.001,1),"glow","#ffe6c4",[0,f+.0095,.033]),n.add(y(.034,.034,.045,.008),...u,[0,f-.004,0])}}return i&&n.light("#9fc4ff",.55,1.6,[0,h,.35]),r}function Yi(n,t,e,i,s,r=!0){n.in(i,s,()=>{n.add(ct(ot(Dt(.056*2.1,.056*2.1,.056*.25),[Tf(.056*.93,30)]),.02,.003),"satin",le),n.add(se(.056*.88,.056*.055,34,6),r?"glow":"satin",r?tn(e):"#3a3e48",[0,0,.006],[Math.PI/2,0,0]),n.add($(.056*.28,.014,.056*.26,.003,18),"satin","#2a2e38",[0,0,0],[Math.PI/2,0,0]);for(let o=0;o<7;o++){let c=ge((l,d)=>[(l-.5)*.056*(.3+.3*d),.056*(.24+.58*d),(l-.5)*.014+.004],2,2);n.add(c,"leaf",r?Ae("#2b2f3a",tn(e),.4):"#2b2f3a",void 0,[0,0,o/7*Math.PI*2])}},t/.056)}function yx(n,t,e,i,s,r,a){let o=t/2-.02,c=tn(a),l=s===3,d=l?"#eef0f4":s===1?"#3a3f4b":"#343a49",h=(v,b,T)=>n.in(v,[0,-Math.PI/2,b??0],T),[f,u,p,_]=[e*.6,i*.6,e*.28,-i*.13];n.add(y(.005,f,u,.002,1),"satin",l?"#dfe3ea":s===1?"#1d5a3c":"#10151f",[o,p,_]),n.add(y(.03,f*.3,.032,.005),"metal",d,[o-.016,p+f*.6,_-u*.37]),n.add(y(.026,.026,u*.36,.005),"metal",d,[o-.014,p+f*.9,_-u*.05]);for(let v=0;v<6;v++)n.add(y(.032,f*.3,.002,5e-4,1),"metal",Wt(d,.08),[o-.017,p+f*.6,_-u*.37-.013+v*.0052]);h([o-.004,p+f*.18,_+u*.28],0,()=>{n.add(ct(ot(Dt(.062,.062,.008)),.012,.003),"metal",d),s>1&&n.add(ct(ot([[-.02,-.02],[-.012,-.02],[.02,.02],[.012,.02]]),.002,0),"glow",c,[0,0,.0075])});for(let v=0;v<3;v++)n.add(y(.006,.008,.05,.001,1),"satin",s===1?"#e8e2d0":"#2b303c",[o-.005,p+f*(.08+v*.13),_-u*.2]);let g=s===1?2:4;for(let v=0;v<g;v++){let b=_+u*.26+v*.0125;n.add(y(.032,f*.36,.007,.0015,1),"satin",s===1?"#24703f":d,[o-.018,p+f*.52,b]),s>1&&n.add(y(.007,f*.35,.0078,.002,1),"glow",c,[o-.036,p+f*.525,b])}let m=[o-.006,p+f*.7,_+u*.02];if(s===1)h([m[0]-.014,m[1],m[2]],0,()=>Yi(n,.036,"#888",[0,0,.008],0,!1));else if(s===2){for(let v=0;v<11;v++)n.add(y(.0022,.098,.05,5e-4,1),"metal","#aeb5c2",[m[0]-.02-v*.0085,m[1]-.05,m[2]-.012]);for(let v of[-.03,0,.03])n.add(ne(.004,.12,8),"metal","#c98052",[m[0]-.12,m[1]+v,m[2]-.012]);n.add(y(.008,.102,.056,.002),"satin",le,[m[0]-.116,m[1]-.051,m[2]-.012]),n.add(y(.004,.05,.005,.001,1),"glow",c,[m[0]-.121,m[1]-.025,m[2]-.012]),n.in([m[0]-.066,m[1],m[2]+.026],0,()=>Yi(n,.044,a,[0,0,0],0))}else h([m[0]-.012,m[1],m[2]],0,()=>{n.add($(.036,.034,.034,.004,36),"gloss",d,[0,0,-.014],[Math.PI/2,0,0]),n.add(se(.03,.0026,36,7),"glow",c,[0,0,.021],[Math.PI/2,0,0]),n.add($(.026,.002,.026,5e-4,30),"dim",Ae(c,"#05070c",.72),[0,0,.0195],[Math.PI/2,0,0]),n.add(zt(.007,12),"glow",c,[0,0,.02])});if(s>=3){n.add(y(t*.5,.026,i*.72,.004),"satin",d,[0,e*.94,0]);for(let v=0;v<3;v++)n.add(y(.004,.006,i*.2,.001,1),"glow",c,[-t*.25,e*.932,(v-1)*i*.235])}if(s===3)for(let v of[-.012,.012])n.add(Tt([[m[0]-.03,m[1],m[2]+v+.02],[m[0]-.075,m[1]+.02,m[2]+.05+v],[m[0]-.075,e*.88,m[2]+.075+v*1.6],[m[0]-.06,e*.94,m[2]+.08+v*1.6]],.0062,{seg:9}),"rubber","#eef0f4");let M=i*[,.44,.58,.62][s];{let v=[,"#c2412d","#2b303d","#f4f5f8"][s],[b,T,x]=[t*.5,e*.37,_+u/2-M/2+(s>1?i*.05:0)];n.add(y(b,.034,M,.006),"satin",v,[o-b/2,T,x]),n.add(y(b*1.02,.004,M*1.01,.001,1),"metal",s===3?"#c9ced8":"#4a505e",[o-b/2,T+.034,x]);let E=o-b-.001;s===1?(n.add(y(.002,.02,M*.4,5e-4,1),"satin","#f3ead2",[E,T+.007,x]),n.add(y(.002,.04,.03,5e-4,1),"matte","#ffd34d",[E-.003,T-.032,x+M*.3],[.12,0,0])):(n.add(y(.003,.006,M*.62,.001,1),"glow",c,[E,T+.018,x-M*.12]),n.add(y(.004,.026,M*.16,.001,1),"gloss",le,[E,T+.004,x+M*.36]));for(let O=0;O<3;O++)n.add(Tt([[E+.006,T+.03,x+M*.1+O*.009],[E-.004,T+.05,x+M*.14+O*.009],[E+.03,T+.02,x+M*.5+.02+O*.006],[E+.05,e*.14,x+M*.5+.026+O*.006]],.0032,{seg:6}),"rubber",s===1?["#e8c23c","#1b1d23","#c9402f"][O]:s===3?"#ffffff":O===1?xa:"#15171d")}s>1&&n.light(Ae(c,"#ffffff",.35),.35,.8,[-t*.2,e*.72,i*.2]);let A=-t/2+.009;for(let v=0;v<7;v++)n.add(y(.002,e*.06,.006,5e-4,1),"matte",l?"#b9bfca":"#0c0e13",[A,e*.055,-i*.36+v*.013])}var Xl={4:{w:.31,h:.52,d:.47},5:{w:.35,h:.63,d:.5}};function Mx(n,t,e,i){let{w:s,h:r,d:a}=Xl[t],o=t===5,[c,l]=[tn(e.accent),o?"#ffcf70":If(e.accent,.16)],[d,h,f]=[o?"#191b22":"#14161d",o?Un:"#6b7180",o?"gold":"metal"],u=s/2-.014,p=(g,m)=>n.in(g,[0,-Math.PI/2,0],m),_=o?.05:.03;for(let[g,m]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add($(.014,_,.018,.003,20),f,h,[g*(s/2-.035),0,m*(a/2-.04)]);n.add(y(s*.86,.004,a*.88,.001,1),"glow",c,[0,_-.003,0]),n.in([0,_,0],0,()=>{let[g,m]=o?["wood",lt.walnut]:["satin",d];n.add(y(s+.012,.03,a+.012,.008,3),g,m,void 0,void 0,1,{along:2}),n.add(y(s+.012,.03,a+.012,.008,3),g,m,[0,r-.03,0],void 0,1,{along:2});for(let B of[.03,r-.034])n.add(y(s+.006,.004,a+.006,.001,1),o?"gold":"glow",o?Un:c,[0,B,0]);n.add(y(.014,r-.05,a,.003),"satin",d,[s/2-.007,.025,0]),n.add(y(s,r-.05,.014,.003),"satin",d,[0,.025,-a/2+.007]);for(let B=0;B<3;B++)Yi(n,.066,B%2?l:c,[-.012,.045,(B-1)*a*.302],[-Math.PI/2,0,0]);let M=o?4:3;for(let B=0;B<M;B++)p([u-.012,.115+B*.136,a/2-.08],()=>Yi(n,.062,B%2?l:c,[0,0,0],0));for(let B=0;B<(o?2:1);B++)Yi(n,.06,B?c:l,[-.03,r-.115-B*.135,-a/2+.026],0);let[A,v]=[-.07,r-.17];n.add(y(.006,r*.66,a*.62,.002,1),"satin","#0c0f16",[u-.002,r*.27,A]),n.add(y(.034,.12,.04,.006),"metal","#8d96a8",[u-.018,v-.06,A-.105]),n.add(y(.03,.034,.13,.006),"metal","#8d96a8",[u-.016,r-.075,A-.01]),n.add(y(.005,.1,.006,.001,1),"glow",l,[u-.036,v-.05,A-.105]);for(let B=0;B<4;B++)n.add(y(.036,.125,.0085,.002),"satin",o?"#e9ebf0":"#2a2f3b",[u-.02,v-.062,A+.074+B*.0145]),n.add(y(.011,.123,.0092,.003,1),"glow",B%2?l:c,[u-.041,v-.061,A+.074+B*.0145]);let b=[u-.03,v,A+.005];p(b,()=>{n.add(ct(ot(Dt(.09,.09,.02)),.036,.006,3),o?"gold":"metal",o?Un:"#8d96a8"),n.add(ct(ot(Dt(.074,.074,.014)),.004,.001),"gloss",le,[0,0,.0185]),n.add(se(.029,.0032,40,8),"glow",c,[0,0,.022],[Math.PI/2,0,0]),n.add(zt(.011,14),"glow",l,[0,0,.02],void 0,[1,1,.5])});let[T,x]=[.33,.135],E=u-.115;(o?[.145,.298]:[.165]).forEach((B,tt)=>p([E,B,-.055],()=>{n.add(ct(ot([[-T/2,-x/2],[T/2-.025,-x/2],[T/2,-x/2+.025],[T/2,x/2],[-T/2+.025,x/2],[-T/2,x/2-.025]]),.05,.008,3),"satin",o?"#efece4":"#2b303d");for(let dt=0;dt<3;dt++)Yi(n,.05,(dt+tt)%2?l:c,[(dt-1)*.105,-.004,.021],0);n.add(y(T*.86,.006,.006,.002,1),"glow",tt?l:c,[.006,x/2-.007,.024]),n.add(y(T*.96,.006,.052,.002,1),o?"gold":"metal",o?Un:"#8d96a8",[.004,x/2-.001,0])}));let C=-s/2+.075,L=a/2-.07,H=(B,tt)=>n.add(Tt(B,.0095,{soft:!1,seg:12}),"lamp",tt),F=(B,tt)=>n.add($(.0145,.018,.0145,.003,20),o?"gold":"chrome",o?Un:"#dfe3ea",B,tt),k=o?[[C,c],[C+.085,l]]:[[C+.03,c]],[W,Z]=[.06,o?.36:.3];for(let[B,tt]of k){n.add($(.032,Z-W,.032,.004,32),"lamp",Ae(tt,"#ffffff",.08),[B,W,L]);for(let dt of[W-.012,Z-.006])n.add($(.037,.026,.037,.005,32),o?"gold":"chrome",o?Un:"#aab2c0",[B,dt,L]);n.halo(.3,tt,.5,[B,(W+Z)/2,L+.035])}let z=b[0]-.075,[Y,D]=[k[0],k.at(-1)];H([[b[0]-.015,v+.026,b[2]+.02],[z,v+.026,b[2]+.02],[z,v+.026,L],[D[0],v+.026,L],[D[0],Z,L]],D[1]),H([[b[0]-.015,v-.026,b[2]-.02],[z-.03,v-.026,b[2]-.02],[z-.03,r-.035,b[2]-.02]],c),H([[z-.03,r-.035,.05],[z-.03,r-.075,.05],[Y[0],r-.075,.05],[Y[0],r-.075,L],[Y[0],Z,L]],Y[1]);for(let B of[.026,-.026])F([b[0]-.02,v+B,b[2]+(B>0?.02:-.02)],[0,0,Math.PI/2]);for(let[B]of k)F([B,Z+.012,L]);for(let B of[-.5,0,.5])n.add(y(s*.7,.006,.014,.002,1),"glow",B?c:l,[-.01,r-.042,B*a*.7]);n.light(Ae(c,"#ffffff",.5),o?1.1:.9,1.1,[-s*.25,r*.62,a*.18]),n.halo([a*.9,r*.9],c,.22,[u-.008,r*.55,0],[0,-Math.PI/2,0]),n.add(y(.003,r-.06,a-.008,.001,1),"smoke","#10141f",[-s/2+.002,.03,0],void 0,1,{quiet:!0}),n.add(y(s-.008,r-.06,.003,.001,1),"smoke","#10141f",[0,.03,a/2-.002],void 0,1,{quiet:!0});for(let[B,tt]of o?[[-1,1],[1,1],[-1,-1]]:[[1,1],[-1,-1]])n.add(y(.012,r-.05,.012,.003),f,h,[B*(s/2-.006),.025,tt*(a/2-.006)]);if(o){let B=re(384,96),tt=B.getContext("2d");tt.fillStyle="#06080d",tt.fillRect(0,0,384,96),Re(tt,"999",78,52,62,c),Re(tt,"FPS",182,60,32,"#ffd983");for(let dt=0;dt<11;dt++)tt.fillStyle=dt>7?"#ffcf70":c,tt.fillRect(232+dt*13,78-(18+dt*29%42),8,18+dt*29%42);n.add(y(.226,.064,.014,.004),"gold",Un,[0,.032,a/2-.002]),n.in([0,.064,a/2+.0055],0,()=>n.pic(.214,.0535,B,void 0,0,{lit:1.5}),i?[-1,1,1]:1),n.add(Tt([[-.08,r-.004,0],[-.08,r+.04,0],[.08,r+.04,0],[.08,r-.004,0]],.01,{soft:!1,seg:10}),"gold",Un)}n.halo(r*1.7,c,o?.2:.16,[0,r*.5,-a/2-.03])})}function G0(n,t,e,i=!1){if(i)return n.in([0,0,0],0,()=>G0(n,t,e,null),[-1,1,1]);if(t>3)return Mx(n,t,e,i===null);if(t===0){let h="#d8cfba",[f,u,p]=[.19,.4,.4];n.add(y(f,u,p,.008),"satin",h,[0,.008,0]),n.add(y(f*.98,u*.98,.02,.008),"satin",Wt(h,.04),[0,.012,p/2]);for(let[_,g]of[[.34,.04],[.292,.04]])n.add(y(f*.82,g,.012,.003),"satin",Wt(h,-.06),[0,_,p/2+.007]),n.add(y(f*.7,.003,.004,.001,1),"matte","#5b5444",[0,_+g*.5,p/2+.013]);n.add(y(.07,.022,.01,.002),"matte","#2b2822",[.02,.252,p/2+.008]),n.add($(.014,.01,.012,.002,18),"satin","#efe8d8",[.05,.2,p/2+.008],[Math.PI/2,0,0]),n.add(zt(.004,8),"glow","#6dff8b",[.02,.2,p/2+.012]),n.add(zt(.004,8),"lamp","#ffb13d",[.005,.2,p/2+.012]);for(let _=0;_<8;_++)n.add(y(f*.66,.004,.004,.001,1),"matte","#8d8571",[0,.05+_*.013,p/2+.009]);n.add($(.02,.002,.02,5e-4,20),"satin","#e8584a",[-.055,.21,p/2+.01],[Math.PI/2,0,0]),n.add(y(.034,.024,.003,.001,1),"satin","#4aa3df",[-.055,.15,p/2+.01],[0,0,.2]);return}let s=[,{w:.19,h:.39,d:.39,c:"#4a4d57",glow:"#8a8f9a",fans:1,small:!0},{w:.21,h:.43,d:.42,c:"#1b1e27",glow:"#ff4b43",fans:3},{w:.22,h:.45,d:.43,c:"#f0f1f4",glow:"accent",fans:3,read:"240"}][t],{w:r,h:a,d:o}=s,c=s.glow==="accent"?e.accent:s.glow,l=.012,d=.018;for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add($(.013,d,.012,.002,12),"rubber",le,[h*(r/2-.03),0,f*(o/2-.04)]);n.in([0,d,0],0,()=>{n.add(y(r,l,o,.004),"satin",s.c),n.add(y(r,l,o,.004),"satin",s.c,[0,a-l,0]),n.add(y(l,a-l,o,.004),"satin",s.c,[r/2-l/2,l/2,0]),n.add(y(r,a-l,l,.004),"satin",s.c,[0,l/2,-o/2+l/2]),n.add(y(r-l,a*.13,o-l,.004),"satin",Wt(s.c,s.c>"#8"?-.05:.03),[0,l*.8,0]),yx(n,r,a,o,t,e,c),n.add(y(r,a-l,.02,.006),"satin",s.c,[0,l/2,o/2-.01]);let h=s.small?.055:.058;for(let f=0;f<s.fans;f++)Yi(n,h,c,[0,a*(s.fans===1?.29:.19+f*.275),o/2+.006],0,!s.small);if(s.small){for(let f of[.8,.68])n.add(y(r*.82,.04,.01,.003),"satin",Wt(s.c,.05),[0,a*f,o/2+.003]),n.add(y(r*.6,.003,.003,5e-4,1),"matte",le,[0,a*f+.02,o/2+.0085]);n.add($(.011,.008,.01,.002,18),"satin","#cfd4de",[r*.28,a*.57,o/2+.002],[Math.PI/2,0,0]),n.add(zt(.0035,8),"glow","#59ff9c",[r*.12,a*.57,o/2+.002]),n.add(y(.034,.022,.003,.001,1),"satin","#4aa3df",[-r*.26,a*.55,o/2+.002],[0,0,.1])}if(t===2)for(let f of[-1,1])n.add(ct(ot([[0,0],[.012,.02],[.012,a*.86],[0,a*.9]]),.01,.003),"glow",xa,[f*r*.485,a*.04,o/2+.002],void 0,[-f*.55,1,1]);if(s.small||n.add(y(.004,a*.84,o*.94,.001,1),"smoke",t===3?"#cfe0f5":"#4a5468",[-r/2+.002,a*.13,0],void 0,1,{quiet:!0}),n.add(y(.006,a*.13,o,.002,1),"satin",s.c,[-r/2+.003,0,0]),s.read){let f=re(128,64),u=f.getContext("2d");u.fillStyle="#06080d",u.fillRect(0,0,128,64),Re(u,s.read,64,35,48,tn(c));let p=[0,a*.93,o/2+.0015];n.in(p,0,()=>n.pic(.085,.0425,f,void 0,0,{lit:1.4}),i===null?[-1,1,1]:1)}s.small||n.halo(a*1.5,tn(c),.16,[-r*.1,a*.55,o/2+.03])})}function Yl(n,t,e){if(t===0){let c="#e9e4d6";n.add(y(.2,.034,.14,.01,3),"satin",c,[0,.004,0]),n.in([.075,.02,-.06],[-.1,0,-.18],()=>{n.add($(.008,.03),"satin",Wt(c,-.1)),n.add($(.0065,.16,.005,.002,12),"satin",Wt(c,-.04),[0,.025,0])});for(let h=0;h<4;h++)n.add(zt(.0035,8),h===1?"lamp":"glow",h===1?"#ffa53a":"#58e27d",[-.07+h*.018,.021,.0705]);for(let h=0;h<7;h++)n.add(y(.05,.002,.004,5e-4,1),"matte","#aaa391",[.045,.0375,-.035+h*.011]);let l=re(128),d=l.getContext("2d");d.fillStyle="#ffe169",d.fillRect(0,0,128,128),Re(d,"Wi-Fi",64,38,34,"#5a4a12",{font:"Comic Sans MS, cursive"}),Re(d,"goal123",64,82,26,"#5a4a12",{font:"Comic Sans MS, cursive"}),n.pic(.055,.055,l,[-.03,.039,.005],[-Math.PI/2,.2,0]);return}if(t===1){n.add(y(.22,.03,.14,.006),"satin","#22262f",[0,.006,0]),n.add(y(.16,.003,.1,.001,1),"gloss","#0f1218",[0,.0355,0]);for(let l of[-1,1])n.add(y(.014,.15,.006,.003),"satin","#22262f",[l*.098,.028,-.06],[-.12,0,l*-.12]);for(let l=0;l<6;l++)n.add(y(.008,.003,.003,.001,1),"glow","#58b9ff",[-.06+l*.016,.02,.0705]);let c="#f4c531";n.add(y(.014,.011,.02,.002),"satin","#d9dce2",[.07,.013,.078]),cr(n,[[.07,.018,.085],[.09,.008,.12],[.15,.006,.11],[.17,.006,.05]],c,.0045);for(let l=0;l<3;l++)n.add(se(.045+l*.002,.0045,30,6),"rubber",Wt(c,l*.02),[.17,.006+l*.008,.005],[.02*l,0,.03*l]);return}if(t===2){n.add(Ht([[0,0],[.058,0],[.062,.005],[.06,.012],[.05,.014],[.053,.03],[.05,.165],...Sn(.026,.165,.024,0,Math.PI/2,7),[0,.189]],36,.9),"satin","#f3f4f6"),n.add(se(.052,.0022,40,6),"glow","#7fe0ff",[0,.022,0]),n.halo(.2,"#7fe0ff",.4,[0,.02,.056]),n.add(y(.11,.085,.024,.006),"satin","#e8eaee",[.14,.002,-.02]);for(let c=0;c<4;c++)n.add(zt(.003,8),"glow","#5df08f",[.105+c*.014,.068,-.0075]);cr(n,[[.14,.01,-.008],[.15,.006,.05],[.08,.005,.085],[0,.006,.06]],"#3fd0b0",.0028);return}let[i,s,r]=[.42,.52,.36];n.add(y(i,.02,r,.005),"satin",le,[0,.02,0]),n.add(y(i,.02,r,.005),"satin",le,[0,s,0]);for(let c of[-1,1]){n.add(y(.014,s-.03,r,.003),"satin","#1b1e27",[c*(i/2-.007),.03,0]);for(let l of[-1,1])n.add($(.02,.022,.018,.003,12),"rubber","#0c0d11",[c*(i/2-.04),0,l*(r/2-.05)])}n.add(y(i,s-.03,.012,.003),"satin","#1b1e27",[0,.03,-r/2+.006]);let a=me(4);[["#2a2f3b",24],["#e6e8ec",12],["#2a2f3b",24],["#363c4a",0],["#2a2f3b",8]].forEach(([c,l],d)=>{let h=.07+d*.086;n.add(y(i-.05,.066,r*.8,.004),"metal",c,[0,h,.01]);for(let f=0;f<l;f++){let u=-i/2+.05+f%(l/(l>12?2:1))*((i-.12)/(l>12?l/2:l));n.add(y(.012,.012,.004,.001,1),"matte","#0b0d12",[u,h+(f>=12?.012:.036),r*.4+.011]),n.add(zt(.0028,6),"glow",a()>.25?"#5df08f":"#ffb03a",[u,h+(f>=12?.029:.053),r*.4+.013])}if(!l)for(let f=0;f<4;f++)Yi(n,.027,e.accent,[-.12+f*.08,h+.033,r*.4+.008],0)});for(let c=0;c<6;c++){let l=-.15+c*.045;n.add(Tt([[l,.09,r*.4+.015],[l+.01,.12,r*.4+.05],[l+.005,.19,r*.4+.05],[l,.2,r*.4+.015]],.004,{seg:6}),"rubber",c%2?e.accent:"#f4c531")}n.add(y(i*.9,.006,.008,.002,1),"glow",e.neon,[0,s+.006,r/2])}var Ff=new WeakMap;function Wl(n,t){let e=Ff.get(t)??new Map;if(Ff.set(t,e),e.has(n))return e.get(n);let i=n==="list",s=re(i?256:512,i?512:300),r=s.getContext("2d"),[a,o]=[s.width,s.height];if(r.fillStyle="#0b1220",r.fillRect(0,0,a,o),i){r.fillStyle=t.accent,r.fillRect(0,0,a,44),Re(r,"REPLAYS",20,24,24,"#fff",{align:"left"});for(let l=0;l<11;l++)r.fillStyle=l===2?"#1d3566":l%2?"#101a2d":"#0d1626",r.fillRect(0,50+l*42,a,40),r.fillStyle=l%3?"#58d68d":"#ef6351",r.fillRect(12,62+l*42,8,16),r.fillStyle="#c9d6ee",r.fillRect(32,62+l*42,90+l*37%50,7),r.fillStyle="#5f7397",r.fillRect(32,76+l*42,60+l*53%70,5),r.fillStyle="#c9d6ee",r.fillRect(210,64+l*42,30,12)}else{r.strokeStyle="#3f6fb5",r.lineWidth=4,r.strokeRect(24,24,330,190),r.beginPath(),r.moveTo(189,24),r.lineTo(189,214),r.stroke(),r.beginPath(),r.arc(189,119,34,0,7),r.stroke(),r.strokeRect(24,84,26,70),r.strokeRect(328,84,26,70);for(let[l,d,h]of[[80,70,0],[120,160,0],[150,100,0],[230,80,1],[270,150,1],[310,110,1]])r.fillStyle=h?"#ff8a3c":"#4aa3ff",r.beginPath(),r.arc(l,d,10,0,7),r.fill();r.setLineDash([10,8]),r.strokeStyle="#ffd34d",r.beginPath(),r.moveTo(120,160),r.bezierCurveTo(170,210,230,190,338,118),r.stroke(),r.setLineDash([]);for(let l=0;l<7;l++)r.fillStyle=l%2?"#ff8a3c":"#4aa3ff",r.fillRect(374+l*18,210-(40+l*47%120),11,40+l*47%120);r.fillStyle="#1b2a45",r.fillRect(24,240,464,14),r.fillStyle="#fff",r.fillRect(24,240,210,14),r.fillStyle="#ffd34d";for(let l of[80,170,300,402])r.fillRect(24+l,234,4,26)}let c=Ie(s,{lit:1.05});return e.set(n,c),c}function Of(n,t,e){if(t===1){n.add(y(.36,.3,.05,.01),"satin","#8d9099",[0,.1,0]),n.add(y(.26,.2,.06,.02),"satin","#7d808a",[0,.15,-.04]),n.pic(.315,.245,Wl("play",e),[0,.257,.0262]),n.add(y(.06,.11,.03,.006),"satin","#7d808a",[0,.01,-.03]),n.add(y(.2,.016,.16,.007),"satin","#8d9099",[0,0,-.01]);for(let i=0;i<4;i++)n.add(zt(.004,6),"satin","#55585f",[.08+i*.018,.114,.026]);return}n.add($(.034,.02),"metal","#50545f"),n.add($(.013,.86),"metal","#50545f",[0,.01,0]),n.in([-.02,.09,.055],.16,()=>{n.add(y(.25,.44,.014,.005),"satin",le,[0,0,0]),n.pic(.238,.428,Wl("list",e),[0,.22,.0076]),n.add(ne(.008,.05),"metal","#50545f",[0,.22,-.025],Math.PI/2)}),n.in([.16,.65,.05],.06,()=>{n.add(y(.66,.27,.016,.005),"satin",le),n.pic(.645,.255,Wl("play",e),[0,.135,.0086]),n.add(Tt([[-.16,.14,-.055],[-.05,.14,-.05],[0,.14,-.01]],.009,{seg:7}),"metal","#50545f"),n.add(y(.6,.005,.006,.001,1),"glow",e.neon,[0,-.004,0])})}var ya=[{w:1.15,d:.6,h:.73},{w:1.35,d:.64,h:.74},{w:1.5,d:.7,h:.74},{w:1.6,d:.74,h:.8},{w:1.86,d:.78,h:.76}];function kf(n,t,e){let{w:i,d:s,h:r}=ya[t];n.in([0,0,s/2],0,()=>{if(t===0){n.add(y(i,.026,s,.006),"wood",lt.pine,[0,r-.026,0]),n.add(y(i-.12,.07,.018,.003),"wood",Wt(lt.pine,-.05),[0,r-.096,s/2-.05]),n.add(y(i-.12,.07,.018,.003),"wood",Wt(lt.pine,-.05),[0,r-.096,-s/2+.05]);for(let a of[-1,1])for(let o of[-1,1])n.add($(.017,r-.026,.027,.003,14),"wood",lt.pine,[a*(i/2-.06),0,o*(s/2-.05)],[o*.03,0,a*-.03]);n.add(y(.12,.012,.09,.003),"matte","#c9a26d",[-i/2+.06,0,-s/2+.05])}else if(t===1){let a="#f1efea";n.add(y(i,.028,s,.005),"satin",a,[0,r-.028,0]),n.add(y(.36,r-.03,s*.9,.005),"wood",lt.birch,[i/2-.2,0,0]);for(let o=0;o<3;o++)n.add(y(.335,.215,.018,.005),"satin",a,[i/2-.2,.022+o*.226,s*.45+.004]),n.add(y(.1,.012,.016,.004),"metal","#8a8f9a",[i/2-.2,.155+o*.226,s*.45+.02]);for(let o of[-1,1])n.add(y(.04,r-.028,.04,.004),"wood",lt.birch,[-i/2+.05,0,o*(s/2-.05)]);n.add(y(i-.45,.3,.014,.003),"satin",Wt(a,-.05),[-.16,r-.34,-s/2+.04])}else if(t===2){n.add(ct(ot(Dt(i,s,.05)),.03,.006),"satin","#20232c",[0,r-.015,0],[-Math.PI/2,0,0]),n.add(y(i*.62,.003,.36,.001,1),"cloth","#171a22",[0,r,.12]);for(let a of[-1,1])n.add(ct(ot([[-.27,0],[-.2,0],[.13,r-.03],[.05,r-.03]]),.05,.006),"satin","#2a2e39",[a*(i/2-.17),0,.03],[0,-Math.PI/2,0]),n.add(y(.06,.035,s*.94,.012),"satin","#2a2e39",[a*(i/2-.17),0,0]);n.add(y(i-.4,.06,.03,.006),"satin","#2a2e39",[0,r-.12,-s/2+.12]),n.add(y(i*.9,.007,.006,.002,1),"glow",e.neon,[0,r-.02,s/2+.001])}else if(t===3){n.add(ct(ot(Dt(i,s,.045)),.03,.006),"wood","#d29a5c",[0,r-.015,0],[-Math.PI/2,0,0],1,{along:0});for(let a of[-1,1])n.add(y(.075,.03,s*.96,.012),"satin","#f1f2f4",[a*(i/2-.22),0,0]),n.add(y(.085,r*.55,.06,.008),"satin","#f1f2f4",[a*(i/2-.22),.02,-.02]),n.add(y(.066,r*.45,.044,.006),"metal","#c9ced8",[a*(i/2-.22),r*.52,-.02]);n.add(y(i-.4,.05,.08,.008),"satin","#f1f2f4",[0,r-.085,-.02]),n.add(y(.12,.022,.03,.006),"satin",le,[i/2-.2,r-.053,s/2-.018]),n.add(y(.03,.01,.002,.001,1),"glow",e.neon,[i/2-.23,r-.047,s/2-.002]),n.add(y(i*.8,.09,.14,.01),"satin","#d9dce2",[0,r-.19,-s/2+.12])}else{let a=ot([[-i/2,-s/2],[i/2,-s/2],[i/2,s/2-.02],[i*.36,s/2],[i*.2,s/2-.1],[-i*.2,s/2-.1],[-i*.36,s/2],[-i/2,s/2-.02]]);n.add(ct(a,.045,.01,3),"wood",lt.walnut,[0,r-.0225,0],[Math.PI/2,0,0],1,{along:0}),n.add(ct(ot(Dt(i*.52,.34,.03)),.004,.001),"leather","#1e222c",[0,r+.001,.02],[-Math.PI/2,0,0]),n.add(ct(ot(Dt(i*.53,.35,.033),[Dt(i*.52,.34,.03)]),.004,.001),"gold","#d8a94a",[0,r+.001,.02],[-Math.PI/2,0,0]);for(let o of[-1,1]){n.add(y(.4,r-.11,s*.84,.012),"wood",Wt(lt.walnut,-.04),[o*(i/2-.23),.065,-.02]);for(let c=0;c<3;c++)n.add(y(.37,.185,.016,.005),"wood",lt.walnut,[o*(i/2-.23),.08+c*.196,s*.42-.018]),n.add(y(.15,.008,.014,.003),"gold","#d8a94a",[o*(i/2-.23),.236+c*.196,s*.42-.006]);n.add(y(.36,.065,s*.76,.004),"satin",le,[o*(i/2-.23),0,-.02])}n.add(y(i*.98,.006,.01,.002,1),"glow",e.neon,[0,r-.052,-s/2+.05]),n.add(y(i*.5,.006,.006,.002,1),"glow",e.neon,[0,r-.05,s/2-.115]),n.halo([i*.75,.7],e.neon,.42,[0,r*.55,-s/2+.03])}})}function H0(n,t,e){if(t===0){let a=lt.honey;n.add(ct(ot(Dt(.4,.4,.05)),.026,.008),"wood",a,[0,.445,0],[-Math.PI/2,0,0]),n.add(Bt(.37,.05,.37,.5),"cloth","#c9493c",[0,.452,.005]);for(let o of[-1,1])n.add($(.013,.44,.018,.002,12),"wood",a,[o*.17,0,.17],[.03,0,o*-.03]),n.add(Tt([[o*.175,0,-.2],[o*.17,.45,-.17],[o*.165,.7,-.19],[o*.16,.92,-.24]],.0155,{seg:9}),"wood",a),n.add(ne(.009,.34,8),"wood",a,[o*.17,.2,-.01],Math.PI/2);n.add(ne(.009,.33,8),"wood",a,[0,.2,0]);for(let[o,c]of[[.62,-.18],[.75,-.2],[.87,-.225]])n.add(y(.33,.055,.016,.007),"wood",a,[0,o,c],[-.16,0,0]);return}let i=e.accent,s=t===4?"#dfe3ea":t===3?"#cfd4de":"#2b2f3a";for(let a=0;a<5;a++)n.in([0,0,0],a/5*Math.PI*2+.3,()=>{n.add(Tt([[.03,.1,0],[.17,.085,0],[.29,.068,0]],.0155,{seg:8}),t>2?"chrome":"satin",s);for(let o of[-1,1])n.add($(.028,.02,.028,.005,18),"rubber",le,[.292,.028,o*.013-.01],[Math.PI/2,0,0]);n.add(y(.03,.03,.04,.01),"satin",le,[.292,.04,0])});n.add($(.032,.17,.03,.004,20),"satin",le,[0,.08,0]),n.add($(.017,.2,.017,.002,16),"chrome","#dfe3ea",[0,.22,0]),n.add(y(.2,.05,.24,.014),"satin",le,[0,.385,0]);let r=(a,o=.66,c=.275,l=le)=>{for(let d of[-1,1])n.add(Tt([[d*.13,.41,0],[d*c,.43,0],[d*c,o,-.01]],.0145,{soft:!1,seg:8}),"satin",a),n.add(y(.075,.03,.25,.013,3),"rubber",l,[d*c,o-.005,.02])};if(t===1){let a="#4a5f86";n.add(Bt(.48,.09,.46,.35),"cloth",a,[0,.43,.01]),n.add(Bt(.42,.085,.4,.35),"cloth",a,[0,.89,-.2],[Math.PI/2-.12,0,0]),n.add(Tt([[0,.4,-.1],[0,.42,-.25],[0,.62,-.275],[0,.85,-.265]],.02,{seg:8}),"satin",le),r(le,.645)}else if(t===2)n.add(We("race1",(a,o,c)=>{let l=it.box(a,o-.475,c-.02,.4,.085,.46,.04);return l=it.or(l,it.cap(Math.abs(a),o,c,[.215,.505,-.12],[.225,.5,.2],.045),.03),l},[-.32,.38,-.28],[.32,.62,.32],.016),"leather","#1c1f28"),n.add(We("race2",(a,o,c)=>{let l=c+.215+(o-.5)*.16,d=o>.98?.4-(o-.98)*.35:.44-Math.abs(o-.75)*.1,h=it.box(a,o-.88,l,d,.84,.085,.045);h=it.or(h,it.cap(Math.abs(a),o,l,[.21,.56,.03],[.215,.88,.035],.042,.036),.035),h=it.or(h,it.cap(Math.abs(a),o,l,[.17,1.14,.015],[.2,.98,.02],.035,.03),.03);for(let f of[.085])h=it.not(h,it.box(Math.abs(a)-f,o-1.09,l,.07,.035,.3,.016),.01);return h},[-.3,.42,-.48],[.3,1.36,.02],.017),"leather","#1c1f28"),n.add(y(.2,.42,.02,.008),"leather",i,[0,.58,-.163],[-.16,0,0]),n.add(y(.3,.012,.36,.005),"leather",i,[0,.512,.03]),n.add(Bt(.24,.07,.13,.3),"leather",i,[0,1.16,-.265],[Math.PI/2-.16,0,0]),n.add(Bt(.28,.08,.17,.3),"leather","#262a35",[0,.66,-.15],[Math.PI/2-.16,0,0]),r("#2b2f3a",.67);else if(t===3){n.add(Bt(.5,.075,.47,.3),"cloth","#363c4b",[0,.44,.02]);let a=Dt(.44,.54,.12,8);n.in([0,.86,-.235],[-.13,0,0],()=>{n.add(ct(ot(a,[Dt(.395,.495,.1,8)]),.026,.01,3),"satin","#e9ebf0"),n.add(ct(ot(Dt(.4,.5,.1,8)),.006,.002),"cloth","#4b5468",[0,0,0]),n.add(y(.3,.075,.022,.01),"satin","#e9ebf0",[0,-.21,.012]),n.add(Bt(.28,.055,.14,.3),"cloth","#363c4b",[0,.34,0],[Math.PI/2-.1,0,0]),n.add($(.012,.12),"metal","#cfd4de",[0,.24,-.02])}),n.add(Tt([[0,.4,-.1],[0,.42,-.27],[0,.62,-.3],[0,.82,-.27]],.024,{seg:9}),"satin","#e9ebf0"),r("#e9ebf0",.67,.29,"#2a2e38")}else n.add(Bt(.54,.11,.5,.35),"leather",i,[0,.44,.02]),n.in([0,.52,-.23],[-.14,0,0],()=>{n.add(ct(ot([[-.24,0],[.24,0],[.27,.42],[.2,.82],[.08,.88],[-.08,.88],[-.2,.82],[-.27,.42]]),.022,.008,3),"wood",lt.walnut,[0,0,-.045],void 0,1,{along:1});for(let a=0;a<4;a++)n.add(Bt(.46-Math.abs(a-1.2)*.02,.085,.17,.28),"leather",i,[0,.1+a*.158,-.012],[Math.PI/2,0,0]);n.add(Bt(.32,.085,.17,.35),"leather","#f1ede4",[0,.76,0],[Math.PI/2,0,0]);for(let a of[-1,1])n.add(Bt(.075,.1,.62,.2),"leather",Wt(i,-.07),[a*.232,.38,.03],[Math.PI/2,0,0])}),r("#dfe3ea",.68,.3,"#f1ede4")}function vx(n,t,e){let i=e>=4?"#f0f1f4":e?"#20232c":"#d6cfbf";n.add(y(.36,.016,.125,.005),"satin",i,void 0,[.05,0,0]),e>=2&&n.add(y(.35,.004,.115,.001,1),"glow",Ae(t.neon,"#000000",.35),[0,.0145,0],[.05,0,0]);let s=e>=4?"#ffffff":e?"#363b48":"#efe9dc";for(let r=0;r<5;r++)for(let a=0;a<15;a++){if(r===4&&a>3&&a<9)continue;let o=e>=1&&(r===1&&a===2||r===2&&a>0&&a<4)?t.accent:s;n.add(y(.0195,.009,.019,.002,1),"satin",o,[-.161+a*.023,.0165+(2-r)*-.0011,-.046+r*.023])}n.add(y(.11,.009,.019,.002,1),"satin",s,[-.023,.0143,.046])}function Sx(n,t,e){n.add(We("mouse",(i,s,r)=>it.or(it.egg(i,s-.006,r-.008,.031,.031,.052),it.egg(i,s-.002,r+.02,.03,.022,.044),.02)>it.box(i,s-.03,r,.2,.06,.3)?it.or(it.egg(i,s-.006,r-.008,.031,.031,.052),it.egg(i,s-.002,r+.02,.03,.022,.044),.02):it.box(i,s-.03,r,.2,.06,.3),[-.045,-.006,-.08],[.045,.05,.08],.0065),"satin",e>=4?"#f3f4f6":e?"#20232c":"#ddd6c6"),n.add($(.006,.007,.006,.002,12),"rubber",e?t.accent:"#8b8472",[-.0035,.03,-.03],[0,0,-Math.PI/2])}function $l(n){let t=ya[n.chair],e=n.monitor?1.12:.95,i=t.w/2-(n.pc>3?Xl[n.pc].w*.48+.02:.13),s=V0[n.monitor].w*e/2,r=Math.min(n.screen2?.13:n.pc?-.08:-.1,i-(n.pc>3?Xl[n.pc].w*.48:.11)-s);return{k:e,px:i,half:s,mx:r,top:(V0[n.monitor].y+V0[n.monitor].h)*e+(n.monitor>3?.035:0)}}function zf(n,t,e){let i=ya[t.chair],{k:s,px:r,half:a,mx:o}=$l(t);n.tag("monitor",()=>n.in([o,0,.23],0,()=>ql(n,t.monitor,e),s)),n.tag("pc",()=>n.in([r,0,.27],.06,()=>G0(n,t.pc,e,!0),.96)),t.screen2===1&&n.tag("screen2",()=>n.in([o-a-.19,0,.25],.42,()=>Of(n,1,e))),t.screen2===2&&n.tag("screen2",()=>n.in([o-a-.14,0,.16],.12,()=>Of(n,2,e)));let c=i.d-.17;(t.pc>1||t.monitor>1)&&n.add(ct(ot(Dt(.72,.29,.015)),.004,.0015),"cloth",Ae("#161922",e.accent,.16),[o+.07,.002,c+.005],[-Math.PI/2,0,0]),n.in([o-.03,.004,c],0,()=>vx(n,e,t.pc)),n.in([o+.25,.003,c+.01],.1,()=>Sx(n,e,t.pc),1.1);let l=-i.w/2+(t.controller>=3?.13:.15);n.tag("controller",()=>{t.controller>=3?n.in([l,0,c-.04],.35,()=>xx(n,t.controller,e,!1),1.25):n.in([l,.032,c],.4,()=>Bf(n,t.controller,e,!1),1.25)}),ga(n,t.pc>2?e.accent:"#e6b04a",[r-.2,0,c-.03],.4),cr(n,[[o,.02,.12],[o+.05,.004,.04],[o+.08,-.12,-.01],[o+.16,-.5,0],[o+.3,-i.h+.01,.03]],le,.0045),cr(n,[[r,.03,.04],[r-.04,-.1,-.012],[r-.09,-.55,.005],[r-.2,-i.h+.01,.05]],"#2c303b",.0045),t.pc>=2&&n.in([-i.w/2+.1,0,.14],.5,()=>{t.screen2!==2&&(n.add($(.06,.012,.055,.004),"satin",_a),n.add($(.008,.25),"metal","#5a5f6b",[0,.01,0]),n.add(ne(.012,.07),"satin",_a,[0,.262,0],Math.PI/2),n.in([0,.105,0],0,()=>k0(n,t.pc>3?e.accent:"#2a2e39",t.pc>2?e.accent:null)))}),t.pc===0&&n.in([-i.w/2+.14,0,.12],.3,()=>En(n,3,4,.2)),t.pc===1&&z0(n,"#d63a3a",[-.42,0,.2])}function wx(n,t,e="#2a2e38"){n.add(Ht([[0,0],[.024,0],[.026,.006],[.026,.09],[.027,.1],[.027,.15],[.02,.172],[0,.18]],24,.9),"satin",e),n.add(Ht([[.0275,.1],[.0285,.15],...Sn(0,.152,.0285,0,Math.PI/2,8)],26,1.2),"metal","#aab0bd"),n.add(se(.0275,.003,26,6),"gold","#d8a94a",[0,.097,0]),n.add(zt(.004,8),"glow",t.neon,[0,.05,.026])}function Vf(n,t){n.add(y(.1,.034,.034,.016,4),"satin","#22252e"),n.add($(.013,.012,.012,.003,20),"gloss","#0a0c12",[0,.017,.013],[Math.PI/2,0,0]),n.add(se(.0125,.0016,22,6),"glow",t.neon,[0,.017,.0245],[Math.PI/2,0,0]),n.add(zt(.003,6),"glow","#6dff8b",[.034,.018,.017])}function W0(n,t=1.25,e="#1f222b"){for(let i=0;i<3;i++){let s=i/3*Math.PI*2+.5;n.add(Tt([[0,t*.72,0],[Math.cos(s)*t*.13,t*.36,Math.sin(s)*t*.13],[Math.cos(s)*t*.27,.01,Math.sin(s)*t*.27]],.011,{seg:7}),"satin",e),n.add(zt(.017,8),"rubber",le,[Math.cos(s)*t*.27,.012,Math.sin(s)*t*.27])}n.add($(.013,t*.42),"metal","#5a5f6b",[0,t*.6,0]),n.add($(.035,.04,.03,.006),"satin",e,[0,t*.7,0])}function Gf(n,t,e=!1){n.add(y(.15,.1,.075,.014,3),"satin","#262a34"),n.add(y(.152,.052,.077,.012,3),"rubber","#15171d",[0,.018,0]),n.add(y(.152,.018,.078,.006),"metal","#aab0bd",[0,.078,0]),n.add(ct(ot([[-.034,0],[.034,0],[.024,.032],[-.024,.032]]),.062,.006),"satin","#262a34",[.006,.096,0]),n.add(y(.026,.005,.03,.001),"metal","#aab0bd",[.006,.128,0]),n.add(Bt(.042,.098,.1,.12,5),"rubber","#15171d",[-.062,0,.018]),n.add($(.011,.008,.01,.002,20),"metal","#c9ced8",[-.062,.097,.04]);for(let[i,s]of[[-.05,.011],[.057,.013]])n.add($(s,.013,s,.002,24),"satin",le,[i,.097,-.012]),n.add($(s*.8,.002,s*.8,6e-4,20),"metal","#aab0bd",[i,.11,-.012]);n.in([.012,.05,.045],[Math.PI/2,0,0],()=>{n.add(Ht([[0,0],[.038,0],[.04,.01],[.04,.05],[.044,.054],[.044,e?.15:.1],[.036,e?.15:.1],[.032,.085],[0,.08]],30),"satin","#15171d");let i=e?.15:.1;for(let s=0;s<34;s++)n.add(y(.003,e?.03:.018,.003,6e-4,1),"rubber","#2b2f3a",[Math.cos(s/34*Hl)*.0445,i-(e?.06:.034),Math.sin(s/34*Hl)*.0445],[0,-(s/34)*Hl,0]);n.add(se(.04,.0028,40,8),"metal","#8e95a3",[0,i,0]),n.add(zt(.034,28),"gloss","#10142e",[0,i-.016,0],void 0,[1,.3,1]),n.add(se(.024,.0016,36,6),"gloss","#7a4bd6",[0,i-.0085,0]),n.add(se(.014,.0016,30,6),"gloss","#2f8fd6",[0,i-.0068,0]),n.add(zt(.005,12),"lamp","#ffffff",[-.013,i-.008,-.014],void 0,[1.4,.3,.9]),n.add(se(.0425,.002,34,6),"satin",t.accent,[0,.06,0])}),n.add(zt(.006,8),"glow","#ff4b43",[.03,.09,.041]),e&&(n.add(Tt([[0,.14,.05],[0,.18,.04],[0,.18,-.03],[0,.14,-.04]],.009,{soft:!1,seg:7}),"metal","#50545f"),n.add(y(.13,.085,.012,.004),"satin",le,[-.13,.1,0],[0,.5,0]),n.pic(.12,.072,t.img.screen?Ie(t.img.screenAt(1.66),{lit:1}):re(4),[-.127,.142,.0062],[0,.5,0]))}function Hf(n,t=1.75,e=.6){W0(n,t*.9),n.in([0,t,.02],[.32,0,0],()=>{let i=ge((s,r)=>{let a=s*Math.PI*2,[o,c]=[Math.cos(a),Math.sin(a)],l=Math.max(Math.abs(o),Math.abs(c)),d=.05+(e/2-.05)*r;return[o/l*d,c/l*d,r*.26]},48,2);n.add(i,"leaf","#14161c"),n.add(ct(ot(Dt(e*1.02,e*1.02,.02),[Dt(e*.92,e*.92,.012)]),.05,.006),"satin",le,[0,0,.262]),n.add(ge((s,r)=>[(s-.5)*e*.94,(r-.5)*e*.94,.03*Math.sin(s*Math.PI)*Math.sin(r*Math.PI)],12,12),"dim","#fff1dc",[0,0,.232]),n.halo(e*.8,"#ffffff",.35,[0,0,.268]);for(let s of[-.17,.17])for(let r of[0,Math.PI/2])n.add(y(e*.94,.008,.012,.002,1),"satin",le,r?[s*e+.004,0,.27]:[0,s*e-.004,.27],[0,0,r]);n.add(y(.09,.11,.12,.012),"satin","#262a34",[0,-.055,-.05]),n.light("#ffeeda",1.6,3.4,[0,0,.5])})}function Wf(n,t=1.45){W0(n,t*.75),n.add($(.01,t*.35),"metal","#5a5f6b",[0,t*.66,0]),n.in([0,t,.02],[Math.PI/2,0,0],()=>{n.add(se(.2,.026,46,10),"satin","#1f222b",[0,-.012,0]),n.add(se(.2,.024,46,10),"glow","#ffe9cf")}),n.light("#ffeeda",1.2,2.8,[0,t,.4])}function Xf(n,t,e,i,s=.3){for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=(r+a)%2?Ae(i.accent,"#10131b",.25):"#20242e";n.in([(r-(t-1)/2)*s,(a-(e-1)/2)*s,0],[0,0,(r+a)%2?Math.PI/2:0],()=>{n.add(y(s*.98,s*.98,.02,.003,1),"matte",o,[0,-s*.49,.01]);for(let c=0;c<4;c++)n.add(ct(ot([[-.034,0],[.034,0],[0,.034]]),s*.96,0),"matte",o,[-s*.375+c*s*.25,0,.018],[Math.PI/2,0,0])})}}function qf(n){let t=re(256,100),e=t.getContext("2d");e.fillStyle="#d9251d",e.fillRect(0,0,256,100),Re(e,"ON AIR",128,54,58,"#fff"),n.add(y(.36,.15,.05,.01),"satin",le,[0,-.075,.025]),n.pic(.335,.128,t,[0,0,.0515],0,{lit:1.5}),n.halo([.75,.55],"#ff3a2e",.4,[0,0,.005])}function Yf(n,t){n.add($(.022,.05),"metal","#3b404b"),n.add(Tt([[0,.04,0],[-.02,.4,.02],[.24,.43,.13]],.008,{soft:!1,seg:8}),"metal","#3b404b"),n.add(zt(.016,10),"satin",le,[-.018,.395,.02]),n.in([.25,.43,.135],[Math.PI-.25,0,.1],()=>wx(n,t))}var Jl=[null,{w:2.5,d:2.3,h:2.1},{w:3.7,d:2.8,h:2.25},{w:4.6,d:3.3,h:2.4}];function Tx(n,t,e){n.add(y(1.1,.035,.62,.008),"satin","#20242e",[0,.7,.33]);for(let i of[-1,1])n.add(y(.04,.7,.56,.008),"satin","#2a2e39",[i*.51,0,.33]);n.add(y(1.04,.01,.008,.002,1),"glow",e.neon,[0,.7,.645]),n.in([-.1,.735,.2],0,()=>ql(n,t+1,e,{light:!1})),n.in([.41,.735,.27],0,()=>G0(n,t===3?4:2,e,!0),t===3?.7:.8),n.add(y(.36,.018,.13,.005),"satin","#3a3f4c",[-.12,.735,.5]),n.in([-.1,0,1],Math.PI-.25,()=>H0(n,2,e),.92)}function Zl(n,t,e){let i=re(512,Math.round(512*e/t)),s=i.getContext("2d");s.fillStyle="#fbfbf9",s.fillRect(0,0,512,i.height),s.strokeStyle="#2f6bff",s.lineWidth=6,s.strokeRect(36,40,270,i.height-84),s.beginPath(),s.arc(171,i.height/2,38,0,7),s.moveTo(171,40),s.lineTo(171,i.height-44),s.stroke(),s.strokeStyle="#e4483f",s.beginPath(),s.moveTo(70,i.height-70),s.bezierCurveTo(120,90,200,220,280,76),s.stroke(),s.fillStyle="#3b4150";for(let r=0;r<6;r++)s.fillRect(336,56+r*34,90+r*53%60,9);n.add(y(t+.05,e+.05,.025,.006),"metal","#aab0bd",[0,-e/2-.025,.012]),n.pic(t,e,i,[0,0,.027])}function Ax(n,t,e){n.add(y(t*.4+.03,1.72,.36,.01),"satin","#161a26",[t*.4/2,0,.18]);for(let s=0;s<t;s++){n.add(y(.4-.025,1.62,.02,.006),"satin",s%2?"#39415a":e.accent,[(s+.5)*.4,.06,.366]);for(let r=0;r<4;r++)n.add(y(.16,.01,.006,.002,1),"satin","#10131c",[(s+.5)*.4,1.46+r*.032,.377]);n.add(y(.014,.12,.02,.004),"metal","#c9ced8",[(s+.5)*.4+.13,.84,.384]),n.add($(.05,.008,.05,.002,24),"satin","#ffffff",[(s+.5)*.4,1.22,.374],[Math.PI/2,0,0])}n.in([.4*.9,1.72,.19],.1,()=>{n.add(Bt(.5,.24,.26,.3),"cloth","#23283a");for(let s of[-.12,.12])n.add(y(.035,.25,.27,.01),"cloth",e.accent,[s,0,0])})}function $f(n,t,e){for(let i of[-1,1])n.add(y(.05,.36,.36,.01),"satin","#20242e",[i*(t/2-.14),0,0]);n.add(y(t,.04,.42,.01),"wood",lt.honey,[0,.34,0],void 0,1,{along:0}),n.add(Bt(t-.04,.09,.4,.16),"leather",e.accent,[0,.375,0])}function Zf(n,t,e){let{w:i,d:s,h:r}=Jl[t],a=.12,o=t===3?"#1b2030":t===2?"#2a3148":"#e6e2d8";n.add(y(i+.16,.18,s+.16,.012),"satin","#2a2e39",[i/2-.06,-.2,s/2-.06]),n.add(y(i+.13,.022,s+.13,.002,1),t===1?"pile":"rubber",t===1?Qn(e.accent,.35,.4):"#3a4052",[i/2-.06,-.022,s/2-.06]),n.add(y(i+a,r,a,.004),"plaster",o,[i/2-a/2,0,-a/2]),n.add(y(a,r,s,.004),"plaster",Wt(o,-.03),[-a/2,0,s/2]),n.add(y(i+a+.02,.03,a+.02,.005),"satin","#ffffff",[i/2-a/2,r,-a/2]),n.add(y(a+.02,.03,s,.005),"satin","#ffffff",[-a/2,r,s/2]),n.add(y(i,.32,.012,.002),"satin",e.accent,[i/2,.86,.006]),n.in([i/2,r-.1,.02],0,()=>gs(n,i-.15,e.accent,{wash:.9})),n.in([.02,r-.1,s/2],Math.PI/2,()=>gs(n,s-.15,e.accent,{wash:.7}));let c=t;for(let h=0;h<c;h++)n.in([t===1?1.5:t===2?1.05+h*1.5:.95+h*1.32,0,.06],0,()=>Tx(n,t,e));if(n.light("#e9f0ff",1.6+t*.5,4,[i/2,r*.8,s*.5]),t===1){n.in([.03,1.5,1.3],Math.PI/2,()=>Zl(n,1,.62)),n.in([.4,0,2.02],0,()=>gn(n,{h:.8,r:.12,seed:4,big:.25})),n.in([1.4,0,1.35],0,()=>Nn(n,1.5,1.5,(h,f)=>{let u=f/2;for(let[p,_]of[[1,"#f1ece0"],[.9,e.accent],[.62,"#f1ece0"],[.54,"#1c2030"]])h.fillStyle=_,h.beginPath(),h.arc(u,u,u*p,0,7),h.fill()},{round:!0})),n.in([.02,0,.55],Math.PI/2,()=>{n.add(y(.72,.62,.34,.012),"satin","#2a2e39",[0,0,.18]),n.add(y(.62,.5,.012,.004),"lamp","#bfe3ff",[0,.06,.346]);for(let h=0;h<2;h++){for(let f=0;f<7;f++)n.in([-.25+f*.083,.07+h*.25,.375],0,()=>z0(n,["#e4483f",e.accent,"#ffb52e"][(f+h)%3]),1.1);n.add(y(.62,.012,.07,.002,1),"metal","#c9ced8",[0,.058+h*.25,.37])}for(let h of[-1,1])n.add(y(.05,.6,.1,.008),"satin","#2a2e39",[h*.335,.01,.37]);n.add(y(.72,.05,.1,.008),"satin","#2a2e39",[0,.57,.37]),n.add(y(.72,.05,.1,.008),"satin","#2a2e39",[0,0,.37]),n.in([-.16,.62,.17],.4,()=>k0(n,e.accent,e.accent)),n.in([.19,.62,.17],0,()=>Pi(n,.09,"#eef2f8"))}),n.in([.75,1.62,.02],0,()=>{n.add(y(.72,.03,.2,.006),"wood",lt.honey,[0,0,.1],void 0,1,{along:0}),n.in([-.3,.03,.03],0,()=>ua(n,.36,8)),n.in([.2,.03,.1],0,()=>Pi(n,.07,e.accent))}),e.img.crest&&n.pic(.5,.5,e.img.crest,[1.75,1.62,.016],0,{cut:!0});return}let l=re(1024,200),d=l.getContext("2d");if(Re(d,t===3?"ELITE CENTER":"TRAINING CENTER",512,106,118,"#ffffff",{max:1e3}),n.pic(i*.62,i*.62*(200/1024),Ie(l,{cut:!0,lit:1.5}),[i*.55,r-.38,.02]),e.img.crest&&n.pic(.42,.42,e.img.crest,[i*.55-i*.31-.28,r-.38,.02],0,{cut:!0}),t===3?n.in([.03,1.5,s-.75],Math.PI/2,()=>Zl(n,1.05,.66)):n.in([.03,1.45,2.08],Math.PI/2,()=>Zl(n,1.05,.66)),t===2){n.in([.02,0,1.42],Math.PI/2,()=>Ax(n,3,e)),n.in([1.35,0,2.05],0,()=>$f(n,1.3,e));for(let[h,f,u,p]of[[2,1.5,0,3.1],[2,2.62,0,3.1]])n.add(y(p,.003,.03,.001,1),"glow",e.neon,[h,0,f],u);n.in([3.35,0,2.4],0,()=>gn(n,{h:.9,r:.14,seed:6,big:.28}));return}n.in([.03,1.55,.95],Math.PI/2,()=>{n.add(y(1.5,.9,.05,.01),"satin","#0e1018",[0,-.45,.025]),e.img.screen&&n.pic(1.44,.84,Ie(e.img.screenAt(1.71),{lit:1.15}),[0,0,.053]),n.halo([2.2,1.6],e.neon,.35,[0,0,.004])}),n.in([2.75,0,2.45],0,()=>{n.add(ct(ot(Dt(1.5,.95,.3,10)),.07,.015,3),"satin","#9aa1b2",[0,.66,0],[-Math.PI/2,0,0]),n.add($(.3,.64,.22,.01),"satin","#20242e"),n.add(ct(ot(Dt(1.2,.68,.18,10)),.02,.005),"matte","#3f9a4f",[0,.705,0],[-Math.PI/2,0,0]),n.add(y(.012,.004,.66,.001,1),"matte","#ffffff",[0,.715,0]);for(let h of[-1,1])n.add(y(.03,.12,.26,.006),"glow",h>0?"#ff9a3d":tn(e.accent),[h*.58,.715,0]);n.in([.1,.77,.05],0,()=>Pi(n,.05,"#eef2f8"))}),n.in([.32,0,2.5],Math.PI/2,()=>$f(n,1.25,e)),n.add(ne(.012,i-.1,8),"glow",e.neon,[.02,.012,.03]),n.in([.03,.012,.02],-Math.PI/2,()=>n.add(ne(.012,s-.1,8),"glow",e.neon)),n.in([4.25,0,2.9],0,()=>gn(n,{h:1,r:.15,seed:6,big:.3}))}var Jf=new Map;function Kl(n){if(!n)return Promise.resolve(null);let t=Jf.get(n);return t||(t=new Promise(e=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=()=>e(null),i.src=n}),Jf.set(n,t)),t}function Kf(n){if(!n)return null;let t=re(256),[e,i]=[n.naturalWidth||256,n.naturalHeight||256],s=246/Math.max(e,i);return t.getContext("2d").drawImage(n,128-e*s/2,128-i*s/2,e*s,i*s),t}async function jf(n){let[t,e,i]=await Promise.all([Kl(n.screen),Kl(n.crest),Kl(n.emblem)]),s=new Map;return{accent:n.color,ink:n.ink,neon:tn(n.color),img:{screen:t,crest:Kf(e),emblem:Kf(i),screenAt(r){let a=r.toFixed(2);if(s.has(a))return s.get(a);let o=new an(t);o.colorSpace=Ee,o.anisotropy=8;let c=t.naturalWidth/t.naturalHeight;return c>r?(o.repeat.set(r/c,1),o.offset.set((1-r/c)/2,0)):(o.repeat.set(1,c/r),o.offset.set(0,(1-c/r)/2)),o.needsUpdate=!0,s.set(a,o),o}},drop(){for(let r of s.values())r.dispose();s.clear()}}}var gi=(n,t,e)=>{let i=re(n,t);return e(i.getContext("2d"),n,t),i},eu="#f8f3e6",Ex=n=>gi(300,390,(t,e,i)=>{t.fillStyle=eu,t.fillRect(0,0,e,i),t.lineCap=t.lineJoin="round",t.strokeStyle=n.accent,t.lineWidth=9,t.beginPath(),t.moveTo(40,220),t.lineTo(56,176),t.lineTo(104,168),t.lineTo(136,124),t.lineTo(206,126),t.lineTo(228,172),t.lineTo(262,188),t.lineTo(262,222),t.closePath(),t.stroke(),t.strokeStyle="#ff8a2a";for(let s of[180,200,218])t.beginPath(),t.moveTo(30,s),t.lineTo(6,s+8),t.stroke();t.strokeStyle="#2a2e39";for(let s of[92,214])t.beginPath(),t.arc(s,224,25,0,7),t.stroke();t.strokeStyle="#f1b72f",t.beginPath(),t.arc(236,70,32,0,7),t.stroke(),t.save(),t.translate(150,326),t.rotate(-.05),Re(t,"PRO ONE DAY!",0,0,40,"#e4483f",{max:260}),t.restore()}),X0=(n,t,e,i=3,s=!1)=>gi(t,e,r=>{let a=r.createLinearGradient(0,0,0,e);a.addColorStop(0,s?"#2a2145":"#33507e"),a.addColorStop(1,s?"#8a4a2f":"#8fb0d6"),r.fillStyle=a,r.fillRect(0,0,t,e);for(let o=0;o<40;o++)r.fillStyle=["#ffd34d","#ffffff",n.accent,"#ff8a4a"][o%4],s&&r.fillRect(o*97%t,o*53%(e*.7),5,8);for(let o=0;o<i;o++){let c=t*((o+.5)/i)*.86+t*.07,l=e*.115;r.fillStyle=o===i>>1?n.accent:Wt(n.accent,-.1),r.beginPath(),r.moveTo(c-l*1.7,e),r.quadraticCurveTo(c-l*1.8,e*.55,c,e*.53),r.quadraticCurveTo(c+l*1.8,e*.55,c+l*1.7,e),r.fill(),r.fillStyle=["#c98d64","#e6b590","#8a5a3c"][o%3],r.beginPath(),r.arc(c,e*.4,l,0,7),r.fill(),r.fillStyle=["#2a1a12","#5a3a22","#17110d"][o%3],r.beginPath(),r.arc(c,e*.37,l*1.03,Math.PI,0),r.fill()}s&&(r.fillStyle="#ffd34d",r.beginPath(),r.arc(t/2,e*.17,e*.085,0,7),r.fill(),r.fillRect(t/2-e*.02,e*.2,e*.04,e*.12))}),Qf=(n,t,e=300,i=380)=>gi(e,i,s=>{s.fillStyle="#f3eddd",s.fillRect(0,0,e,i),Re(s,t,e/2,44,50,"#1c1e25",{max:e-40}),s.fillStyle="#1c1e25",s.fillRect(20,74,e-40,4),s.drawImage(X0(n,260,150,1),20,90),s.fillStyle="#8a8578";for(let r=0;r<2;r++)for(let a=0;a<9;a++)s.fillRect(20+r*136,258+a*12,a===8?70:122,5)}),bx=n=>gi(480,330,(t,e,i)=>{t.fillStyle="#c79660",t.fillRect(0,0,e,i);for(let s=0;s<900;s++)t.fillStyle=s%2?"rgba(90,55,25,.25)":"rgba(255,230,190,.25)",t.fillRect(s*131%e,s*71%i,3,3);t.fillStyle=eu,t.fillRect(26,34,250,210),t.strokeStyle="#2a2e39",t.lineWidth=5;for(let s=0;s<4;s++)t.strokeRect(42,54+s*45,62,22);for(let s=0;s<2;s++)t.strokeRect(132,76+s*90,62,22);t.strokeStyle="#e4483f",t.strokeRect(214,121,48,24),t.fillStyle="#ffe07a",t.fillRect(306,40,80,78),t.fillStyle=Ae(n.accent,"#ffffff",.55),t.fillRect(396,66,66,66),t.fillStyle="#ffffff",t.fillRect(310,156,140,132),t.fillStyle=n.accent,t.fillRect(310,156,140,26),t.fillStyle="#9aa0ad";for(let s=0;s<20;s++)t.fillRect(320+s%5*26,194+Math.floor(s/5)*23,14,12);t.strokeStyle="#e4483f",t.beginPath(),t.arc(379,223,15,0,7),t.stroke()}),Rx=n=>gi(260,340,(t,e,i)=>{t.fillStyle="#ffffff",t.fillRect(0,0,e,i),t.fillStyle=n.accent,t.fillRect(0,0,e,14),Re(t,"CONTRACT",e/2,56,36,"#1c1e25"),t.fillStyle="#b7bbc4";for(let s=0;s<10;s++)t.fillRect(32,92+s*16,s%4===3?120:196,5);t.strokeStyle="#26428a",t.lineWidth=5,t.beginPath(),t.moveTo(40,300),t.bezierCurveTo(70,240,80,330,110,285),t.bezierCurveTo(130,262,130,320,190,282),t.stroke()}),Cx=()=>gi(640,320,(n,t,e)=>{n.fillStyle="#1f3352",n.fillRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.1)",n.lineWidth=2;for(let s=1;s<8;s++)n.strokeRect(t/8*s,-5,.1,e+10),n.strokeRect(-5,e/5*(s%5),t+10,.1);n.fillStyle="#e6cf9f";let i=[[[52,66],[104,40],[176,40],[206,72],[170,104],[148,142],[120,138],[96,112],[64,98]],[[150,150],[196,160],[216,192],[192,236],[174,286],[160,270],[156,214],[142,176]],[[292,60],[330,42],[372,52],[366,86],[330,104],[296,98]],[[286,118],[346,112],[388,142],[376,190],[350,244],[330,246],[318,190],[284,156]],[[378,48],[470,34],[572,52],[586,84],[540,112],[520,150],[488,132],[456,160],[430,126],[386,106]],[[506,208],[558,200],[586,228],[560,256],[510,246]],[[224,22],[262,20],[254,50],[232,52]]];for(let s of i)n.beginPath(),s.forEach(([r,a],o)=>{let[c,l]=s[(o+1)%s.length];o||n.moveTo((r+c)/2,(a+l)/2);let[d,h]=s[(o+2)%s.length];n.quadraticCurveTo(c,l,(c+d)/2,(l+h)/2)}),n.fill()});function Px(n,t,e){let[i,s]=[.56,.68];_n(n,i,s,null,{color:e?"#d8a94a":"#1c1f27",surface:e?"gold":"satin",deep:.05,border:.024,mat:.03});let r=[[-.115,.2],[-.05,.225],[0,.2],[.05,.225],[.115,.2],[.215,.105],[.155,.045],[.12,.08],[.12,-.24],[-.12,-.24],[-.12,.08],[-.155,.045],[-.215,.105]];n.add(ct(ot(r),.014,.006,3),"cloth",t.accent,[0,0,.026]);let a=gi(128,256,o=>{t.img.crest&&o.drawImage(t.img.crest,32,4,64,64),Re(o,e?"1":"10",64,150,120,t.ink)});n.pic(.2,.4,Ie(a,{cut:!0}),[0,-.03,.0345]);for(let o of[-1,1])n.add(ct(ot([[o*.215,.105],[o*.155,.045],[o*.165,.038],[o*.225,.095]]),.017,.002),"cloth",t.ink,[0,0,.026])}function tu(n,t,e){n.add(y(e,.045,.025,.006),"wood",lt.walnut,[0,0,.013]);for(let i=0;i<t;i++){let s=(i-(t-1)/2)*(e/t),r=["#e4483f","#3f86d8","#4bb36b","#f1b72f"][i%4],a=.2+i%2*.05;for(let o of[-1,1])n.add(ge((c,l)=>[s+o*.02*(1-l)+(c-.5)*.02,-l*a,.034+o*.001],2,2),"leaf",r);n.add($(.034,.008,.034,.002,26),"gold",["#f1c04e","#d5dae4","#d08a52"][i%3],[s,-a-.028,.03],[Math.PI/2,0,0])}}function Ix(n){n.add(y(.05,.14,.02,.006),"gold","#d1a65a",[0,-.07,.01]),n.add($(.045,.14,.062,.003,26),"lamp","#ffe3b4",[0,0,.075]),n.halo([.65,.95],"#ffcf8a",.5,[0,.16,.004])}function Lx(n,t,e){n.add(ne(.01,t,8),"satin","#1c1f27",[0,0,.3]);for(let i of[-1,1])n.add(ne(.007,.3,6),"satin","#1c1f27",[i*t*.42,0,.15],Math.PI/2);for(let i=0;i<e;i++)n.in([(i-(e-1)/2)*(t/e),-.05,.3],[.65,0,0],()=>{n.add($(.032,.09,.026,.004,20),"satin","#1c1f27",[0,-.045,0]),n.add($(.026,.004,.026,.001,20),"glow","#ffe6bd",[0,-.05,0])});n.halo([t*1.3,1.5],"#ffd9a0",.34,[0,-.6,.0035])}function Dx(n,t,e,i){n.add(ct(ot([[-.17,-.14],[.17,-.14],[.17,.1],...Sn(0,.1,.17,0,Math.PI,14).slice(1)]),.026,.008,3),"wood",lt.dark,[0,0,.014]),n.add(ct(ot([[-.145,-.118],[.145,-.118],[.145,.1],...Sn(0,.1,.145,0,Math.PI,14).slice(1)]),.012,.003),"gold","#eebb4a",[0,0,.028]);let s=gi(256,256,r=>{Re(r,e,128,150,48,"#4a2f0a",{max:230}),Re(r,i,128,200,34,"#4a2f0a",{max:230}),r.fillStyle="#4a2f0a",r.beginPath();for(let a=0;a<10;a++){let o=a/5*Math.PI,c=a%2?19:46;r.lineTo(128+Math.sin(o)*c,74-Math.cos(o)*c)}r.fill()});n.pic(.28,.28,Ie(s,{cut:!0}),[0,.03,.036])}function Nx(n,t,e){for(let i of[-1,1])n.add(y(.075,.026,.0015,4e-4,1),"satin","#ffe9a8",[i*(t/2-.015),e/2-.018,.005],[0,0,i*.7])}function Ux(n,t){for(let[e,i,s,r]of t)n.pic(.075,.075,gi(64,64,a=>(a.fillStyle=s,a.fillRect(0,0,64,64),a.fillStyle="rgba(40,40,60,.6)",[16,28,40].forEach((o,c)=>a.fillRect(10,o,42-c*8,4)))),[e,i,.005],[0,0,r])}function nu(n,t,e,i,{free:s,index:r}){let[a,o]=t.slots.deco,[c,l]=[(a+o)/2,o-a],d=t.h-(r===4?.3:.1),h=1+(d-1)/2;if(n.in([c,0,.004],0,()=>{if(e<=2&&(n.in([e===1?0:-.08,h-(e===2?.16:0),0],[0,0,-.03],()=>(n.pic(.5,.65,Ex(i),[0,0,.003]),Nx(n,.5,.65))),Ux(n,[[.36,h+.05,"#ffe07a",.1],[.38,h-.08,"#ffb0c4",-.12]])),e===2||e===3){let f=d-.12;n.add(Tt([[-l/2+.02,f+.03,.012],[0,f-.03,.02],[l/2-.02,f+.03,.012]],.002,{seg:4}),"matte","#e6dccb");for(let u=0;u<4;u++){let p=(u-1.5)*(l/4.4);n.in([p,f-.1,.02],[0,0,(u%2?1:-1)*.06],()=>{n.pic(.14,.17,gi(140,170,_=>(_.fillStyle="#fff",_.fillRect(0,0,140,170),_.drawImage(X0(i,116,112,1+u%3),12,12))),[0,0,.002]),n.add(y(.012,.03,.01,.002),"wood",lt.pine,[0,.075,.006])})}}if(e===3&&(n.in([-.1,h-.02,0],0,()=>_n(n,.62,.44,bx(i),{color:lt.pine,surface:"wood",mat:0,glass:!1})),n.in([0,h-.36,0],0,()=>tu(n,3,.42),.9)),e>=4){let f=l>1.15,u=f?-l/2+.36:-l/2+.3,p=f?l/2-.3:l/2-.16,_=e>=6?h-.2:h+.02;if(n.in([u,_,0],0,()=>Px(n,i,e>=8),f?1.05:.96),e===4?(n.in([p,_+.17,0],0,()=>_n(n,.27,.34,Rx(i),{color:lt.honey,surface:"wood",mat:.014})),n.in([p,_-.1,0],0,()=>tu(n,3,.27),.95)):e<=6?(n.in([p,_+.17,0],0,()=>_n(n,.29,.36,Qf(i,"RISING STAR"),{mat:.012})),n.in([p,_-.19,0],0,()=>_n(n,.29,.3,X0(i,260,270,3),{color:lt.honey,surface:"wood",mat:.012}))):(n.in([p,_+.13,0],0,()=>Dx(n,i,e>=8?"LEGEND":"WORLD",e>=8?"HALL OF FAME":"CHAMPION"),.95),n.in([p,_-.2,0],0,()=>_n(n,.29,.28,Qf(i,e>=8?"THE GREAT":"CHAMPIONS",300,290),{mat:.01}))),e>=6){let g=Math.min(l*.98,1.2),m=d-g*.24-.03;e>=7?n.in([0,m,0],0,()=>_n(n,g,g*.46,X0(i,640,290,5,!0),{color:"#d8a94a",surface:"gold",mat:0})):n.in([0,m,0],0,()=>{_n(n,g,g*.48,Cx(),{color:lt.dark,surface:"wood",mat:0,glass:!1});for(let[M,A,v]of[[-.3,.12,"#e4483f"],[-.2,-.12,"#ffd34d"],[.03,.12,"#e4483f"],[.18,.08,"#ffd34d"],[.32,.06,"#e4483f"],[.34,-.14,"#4bd0c0"]])n.add(Ht([[0,-.016],[.012,0],[0,.012]],12,1),"gloss",v,[M*g,A*g,.024])})}e>=7&&n.in([0,d+.02,0],0,()=>Lx(n,l*.9,3))}}),e>=6)for(let f of[-1,1])n.in([c+f*(l/2+.07),1.55,.004],0,()=>Ix(n),.8);if(e>=2&&i.img.emblem&&n.in([.62,t.h-.62,.012],0,()=>{n.add(ne(.009,.46,8),"wood",lt.walnut,[0,.31,.02]),n.add(ct(ot([[-.2,.3],[.2,.3],[.2,-.2],[0,-.32],[-.2,-.2]]),.006,.002),"cloth",Wt(i.accent,-.08),[0,0,.018]),n.pic(.32,.32,i.img.emblem,[0,.06,.0225],0,{cut:!0})}),e>=3&&r<2&&n.in([t.slots.desk+.78,t.h-.42,.004],0,()=>B0(n,.13)),e===1){let[f,u]=[t.w-.42,s];n.in([f,0,u],.12,()=>ar(n,.52,.36,.42,!1,"GAMES")),n.in([f-.02,.37,u],-.15,()=>ar(n,.42,.28,.34,!1,"STUFF")),n.in([f-.55,0,u+.18],.4,()=>ar(n,.4,.28,.34,!0))}e>=5&&n.in([t.w-.36,0,s],0,()=>gn(n,{h:1.15+(e-5)*.12,r:.16,seed:21,n:11,big:.32,potc:e>=7?"#d1a65a":"#e9e4da"})),e>=8&&n.in([t.w-.42,0,s+.62],0,()=>{n.add(y(.34,.8,.34,.01),"wood",lt.dark),n.add(y(.2,.06,.006,.002),"gold","#eebb4a",[0,.5,.172]),n.in([0,.93,0],0,()=>Pi(n,.1,"#f3f5f9",i.neon)),n.add(se(.07,.01,30,8),"gold","#eebb4a",[0,.815,0]),n.add(y(.3,.3,.3,.004),"glass","#dff0ff",[0,.8,0],void 0,1,{quiet:!0})})}function lr(n,t,e,i){let s=n.createLinearGradient(0,0,0,e);i.forEach(([r,a])=>s.addColorStop(r,a)),n.fillStyle=s,n.fillRect(0,0,t,e)}function iu(n,t,e,i,s,r){let a=n.createRadialGradient(t,e,i*.4,t,e,i*7);a.addColorStop(0,r),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(t-i*7,e-i*7,i*14,i*14),n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,7),n.fill()}function dr(n,t,e,i,s,r,a){for(let o=0;o<r;o++){let[c,l,d]=[t()*e,t.in(i,s),t.in(.6,1.5)];for(let h=0;h<9;h++){let f=t.in(10,30)*d,u=n.createRadialGradient(0,0,0,0,0,f);u.addColorStop(0,a),u.addColorStop(1,a.replace(/[\d.]+\)$/,"0)")),n.save(),n.translate(c+(h-4)*17*d,l+t.in(-7,7)*d),n.scale(1.5,.75),n.fillStyle=u,n.beginPath(),n.arc(0,0,f,0,7),n.fill(),n.restore()}}}function q0(n,t,e,i,s,r,a){n.fillStyle=a,n.beginPath(),n.moveTo(0,i);let[o,c]=[t.in(0,6),t.in(0,6)];for(let l=0;l<=e;l+=8)n.lineTo(l,s-Math.sin(l/130+o)*r-Math.sin(l/47+c)*r*.35);n.lineTo(e,i),n.fill()}function Y0(n,t,e,i,s,r,a){for(let o=0;o<a;o++){let[c,l]=[t()*e,t.in(.7,1.35)*s];n.fillStyle="#5b4635",n.fillRect(c-l*.05,i-l*.4,l*.1,l*.5);for(let d=0;d<14;d++)n.fillStyle=t.of(r),n.beginPath(),n.arc(c+t.in(-.32,.32)*l,i-l*.62+t.in(-.32,.26)*l,l*t.in(.13,.22),0,7),n.fill()}}function su(n,t,e,i,s,r){let a=-30;for(;a<e;){let[o,c]=[t.in(110,170),t.in(80,115)],l=t.of(s);n.fillStyle=l[0],n.fillRect(a,i-c,o,c+40),n.fillStyle=l[1],n.beginPath(),n.moveTo(a-12,i-c),n.lineTo(a+o/2,i-c-t.in(48,70)),n.lineTo(a+o+12,i-c),n.fill();for(let d of[.2,.62])n.fillStyle="#fff",n.fillRect(a+o*d-3,i-c+21,30,34),n.fillStyle=t()<r?"#ffd987":"#7fa6c9",n.fillRect(a+o*d,i-c+24,24,28);a+=o+t.in(14,50)}}function $0(n,t,e,i,s,r,a,o,c){let l=-10;for(;l<e;){let[d,h]=[t.in(34,80),t.in(.35,1)*r],f=s-h;n.fillStyle=t.of(a),n.fillRect(l,f,d,i-f),t()>.6&&n.fillRect(l+d*.4,f-24,3,24);for(let u=f+9;u<i;u+=12)for(let p=l+6;p<l+d-8;p+=11)t()>o||(n.fillStyle=t.of(c),n.globalAlpha=t.in(.45,1),n.fillRect(p,u,6,7),n.globalAlpha=1);l+=d+t.in(-4,12)}}var Fx={street(n,t,e,i){lr(n,t,e,[[0,"#6fb7f2"],[.6,"#c5e6fb"],[1,"#eaf6fb"]]),dr(n,i,t,50,e*.4,6,"rgba(255,255,255,0.5)"),q0(n,i,t,e,e*.66,16,"#9cc6a2"),su(n,i,t,e*.86,[["#efe3cd","#a8573f"],["#dfe7ee","#5b6c84"],["#f3d9b3","#7d4a3a"]],.05),Y0(n,i,t,e*.93,120,["#5da35a","#79bd66","#4b8c50"],6),n.fillStyle="#86bb6a",n.fillRect(0,e*.92,t,e)},evening(n,t,e,i){lr(n,t,e,[[0,"#5b7ec4"],[.45,"#f3a977"],[.75,"#ffd59a"],[1,"#ffe3b5"]]),iu(n,t*.66,e*.52,30,"#fff1cc","rgba(255,214,140,.85)"),dr(n,i,t,60,e*.42,5,"rgba(255,196,160,0.42)"),q0(n,i,t,e,e*.7,20,"#a97b7c"),su(n,i,t,e*.9,[["#b98a78","#6d3f3f"],["#a08591","#4d4a66"],["#c79a75","#6b4138"]],.6),Y0(n,i,t,e*.97,130,["#6c7a4b","#8d9253","#54633f"],5)},roofs(n,t,e,i){lr(n,t,e,[[0,"#8fb4d8"],[.7,"#dbe5ea"],[1,"#efe9dd"]]),dr(n,i,t,30,e*.5,11,"rgba(255,255,255,0.5)"),$0(n,i,t,e,e*.72,240,["#a9b8c8","#b7c3cf","#9cadc0"],.25,["#d7e3ee","#8fa3b8"]);for(let[s,r]of[[.78,["#b06a4e","#a55c44","#9a6350"]],[.92,["#8c4e3b","#7d4737","#965a42"]]]){let a=-40;for(;a<t;){let[o,c]=[i.in(120,210),i.in(30,64)];n.fillStyle="#d9c6ad",n.fillRect(a,e*s-8,o,e),n.fillStyle=i.of(r),n.beginPath(),n.moveTo(a-10,e*s),n.lineTo(a+24,e*s-c),n.lineTo(a+o-24,e*s-c),n.lineTo(a+o+10,e*s),n.fill(),n.fillStyle="#8a5442",n.fillRect(a+o*.62,e*s-c-26,20,40),n.fillStyle="#7e97ad",n.fillRect(a+o*.2,e*s+14,20,26),n.fillRect(a+o*.55,e*s+14,20,26),a+=o+i.in(-14,10)}}},city(n,t,e,i){lr(n,t,e,[[0,"#1c2b63"],[.4,"#4d4f9b"],[.62,"#c0708f"],[.76,"#ffb27a"],[1,"#ffc98f"]]),dr(n,i,t,e*.3,e*.55,6,"rgba(255,170,160,0.3)"),$0(n,i,t,e,e*.8,230,["#5c5a8f","#6a5f92","#57568a"],.25,["#ffdca4"]),$0(n,i,t,e,e*.92,330,["#2f3565","#343a6e","#2a3059"],.42,["#ffd48a","#ffe9c0","#9fc4ff"]),$0(n,i,t,e,e*1.04,280,["#171d40","#1c2247","#141a39"],.5,["#ffcf80","#fff0cf","#ff9d6b","#8fb8ff"])},garden(n,t,e,i){lr(n,t,e,[[0,"#5fb0f0"],[.6,"#c0e4fb"],[1,"#e9f7f7"]]),dr(n,i,t,40,e*.34,6,"rgba(255,255,255,0.55)"),q0(n,i,t,e,e*.55,26,"#9ac9b0"),q0(n,i,t,e,e*.65,18,"#7dba84"),Y0(n,i,t,e*.8,150,["#5aa455","#79bf62","#468c4c"],9),n.fillStyle="#8cc765",n.fillRect(0,e*.78,t,e),Y0(n,i,t,e*.92,210,["#4f9a4d","#6cb558","#3d8046"],5),n.fillStyle="#f4f1ea";for(let s=0;s<t;s+=26)n.fillRect(s,e*.86,15,70);n.fillRect(0,e*.885,t,9)},sea(n,t,e,i){lr(n,t,e,[[0,"#3f6fc0"],[.3,"#8a86c8"],[.48,"#ff9f86"],[.6,"#ffd08a"],[.62,"#ffe0a6"],[1,"#ffe0a6"]]),iu(n,t*.52,e*.5,40,"#fff6d8","rgba(255,226,150,.9)"),dr(n,i,t,e*.14,e*.4,8,"rgba(255,190,170,0.42)");let s=n.createLinearGradient(0,e*.62,0,e);s.addColorStop(0,"#f2b089"),s.addColorStop(.25,"#6e8fbd"),s.addColorStop(1,"#1f5f94"),n.fillStyle=s,n.fillRect(0,e*.62,t,e);for(let r=0;r<260;r++){let a=e*.625+Math.pow(i(),1.5)*e*.37,o=(a-e*.62)/(e*.38),c=t*.52+i.in(-1,1)*(30+o*160);n.fillStyle=`rgba(255,236,190,${i.in(.25,.8)})`,n.fillRect(c,a,14+o*40*i(),1.5+o*3)}n.fillStyle="#4a4f7a",n.beginPath(),n.moveTo(0,e*.62),n.quadraticCurveTo(t*.08,e*.53,t*.2,e*.575),n.quadraticCurveTo(t*.28,e*.6,t*.33,e*.62),n.fill()}};function ru(n,t){let i=Math.min(2048,Math.round(640*t)),s=re(i,640);return Fx[n](s.getContext("2d"),i,640,me(n.length*31+7)),s}var ti=Math.PI*2,qe="#14161c",Xe=(n,t,e,i)=>n.in([0,e,t],Math.PI/2,i);function bn(n,t,e,i,{surface:s="plaster",color:r="#fff",cap:a,lay:o}={}){let l=ot([[0,0],[t,0],[t,e],[0,e]],i.map(([d,h,f,u])=>[[d-f/2,h],[d-f/2,h+u],[d+f/2,h+u],[d+f/2,h]]));n.add(ct(l,.14,0),s,r,[0,0,-.14/2],void 0,1,{lay:o}),n.add(y(t+.02,.035,.14+.03,.006),"satin",a??"#f3efe7",[t/2,e,-.14/2])}function Ii(n,t,e="#f4f1ea",i=.09,s=[]){let r=0;for(let[a,o]of[...s,[t,t]])a-r>.02&&n.add(y(a-r,i,.018,.005),"satin",e,[(a+r)/2,0,.009]),r=o}function _s(n,t,e,i,s,{edge:r="#8a5a36",along:a=0,t:o=.16}={}){let[c,l]=[t+.14,e+.14],[d,h]=[t/2-.07,e/2-.07];n.add(ge((u,p)=>[(u-.5)*c,0,(.5-p)*l],Math.ceil(c*1.5),Math.ceil(l*1.5)),i,s,[d,0,h],void 0,1,{along:a});let f=-.02-o;for(let u of[-1,1])n.add(y(c+.03,o+.017,.2,.012),"wood",r,[d,f,h+u*(l/2-.085)]),n.add(y(.2,o+.017,l+.03,.012),"wood",r,[d+u*(c/2-.085),f,h],void 0,1,{along:2})}function hr(n,t,e,i,{frameColor:s="#f7f5ef",bars:r=[2,2],sill:a=!0,t:o=.05,surface:c="satin",bright:l=1.25}={}){n.pic(t+.12*2,e+.12*2,Ie(ru(i,(t+.12*2)/(e+.12*2)),{lit:l}),[0,0,-.14-.05]);let f=ct(ot(Dt(t,e,.004,1),[Dt(t-o*2,e-o*2,.004,1)]),.14*.75,.006);n.add(f,c,s,[0,0,-.14/2]);for(let u=1;u<r[0];u++)n.add(y(o*.62,e-o,.04,.005),c,s,[-t/2+t*u/r[0],-e/2+o/2,-.14/2]);for(let u=1;u<r[1];u++)n.add(y(t-o,o*.55,.035,.005),c,s,[0,-e/2+e*u/r[1]-o*.27,-.14/2]);n.add(y(t-o,e-o,.006,.001,1),"glass","#eaf5ff",[0,-e/2+o/2,-.14/2+.01],void 0,1,{quiet:!0}),a&&n.add(y(t+.16,.035,.2,.008),"satin",s,[0,-e/2-.035,.03])}function au(n,t,e,i,{side:s=.3,rail:r="#8a6a45",folds:a=5,drop:o=e+.2}={}){n.add(ne(.012,t+s*1.6+.12,10),"metal",r,[0,e/2+.13,.09]);for(let c of[-1,1])n.add(zt(.024,12),"metal",r,[c*(t/2+s*.8+.06),e/2+.13,.09]),n.in([c*(t/2+s*.22),e/2+.12,.09],0,()=>O0(n,s,o,i,{folds:a}))}function Ox(n,t=.9){let e=Math.round(t/.075);for(let i=0;i<e;i++)n.add(y(.058,.5,.07,.022,3),"satin","#f6f4ee",[(i-(e-1)/2)*.075,.1,.07]);n.add(ne(.012,t+.08,8),"satin","#f6f4ee",[0,.15,.07])}function ou(n,t,e){let i=re(t);e(i.getContext("2d"),t);let s=Ie(qi(i,{size:n}),{rough:.95});return s.userData.own=!0,s}function Bx(n){let[t,e]=[.98,2.02],i=lt.pine;for(let s of[.04,t-.04])for(let r of[.04,e-.04])n.add(y(.072,1.72,.072,.012),"wood",i,[s,0,r],void 0,1,{along:1});for(let[s,r,a]of[[.34,"#d5503f","#f6f1e6"],[1.22,"#2f73c9","#f6f1e6"]]){for(let o of[.04,t-.04])n.add(y(.03,.16,e-.1,.006),"wood",i,[o,s-.13,e/2]);for(let o of[.04,e-.04])n.add(y(t-.1,.16,.03,.006),"wood",i,[t/2,s-.13,o]);n.add(Bt(t-.11,.15,e-.12,.08),"cloth",a,[t/2,s-.07,e/2]),n.in([t/2,s+.085,e/2+.24],0,()=>xu(n,t-.1,e-.62,r,s>1?"stars":"check")),n.add(Bt(.56,.13,.36,.5),"cloth",s>1?"#ffe08a":"#ffffff",[t/2,s+.06,.27],.05),n.add(y(t-.12,.26,.024,.008),"wood",i,[t/2,s+.1,.045])}for(let s of[1.42,1.56])n.add(y(.026,.05,e*.62,.008),"wood",i,[t-.04,s,e*.36]);for(let s of[.48,1,1.34])n.add(y(.024,.32,.05,.006),"wood",i,[t-.04,1.28,s],void 0,1,{along:1});n.in([t+.015,0,e-.36],[0,0,.055],()=>{for(let s of[-.18,.18])n.add(y(.034,1.62,.05,.008),"wood",lt.honey,[0,0,s],void 0,1,{along:1});for(let s=0;s<5;s++)n.add(ne(.016,.36,10),"wood",lt.honey,[0,.27+s*.27,0],Math.PI/2)})}var va=new Map;function kx(n,t){let e=n+t;if(!va.has(e)){let i=re(256),s=i.getContext("2d");if(s.fillStyle=t,s.fillRect(0,0,256,256),n==="stars")for(let[r,a,o]of[[50,50,20],[178,114,17],[92,190,14],[220,220,15],[220,26,11]]){s.fillStyle="#ffe08a",s.beginPath();for(let c=0;c<10;c++){let l=c/5*Math.PI;s.lineTo(r+Math.sin(l)*(c%2?o*.45:o),a-Math.cos(l)*(c%2?o*.45:o))}s.fill()}else if(n==="check"){s.fillStyle="rgba(255,255,255,.35)";for(let r=0;r<4;r++)s.fillRect(r*64,0,30,256),s.fillRect(0,r*64,256,30)}else if(n==="stripe"){s.fillStyle="rgba(255,255,255,.85)";for(let r=0;r<4;r++)s.fillRect(0,r*64,256,12)}va.set(e,Ie(qi(i,{size:.55}),{rough:1}))}return va.get(e)}var _u=()=>{for(let n of va.values())n.map.dispose(),n.dispose();va.clear()};function xu(n,t,e,i,s){n.add(ge((a,o)=>{let c=(.5-a)*2,[l,d]=[Math.max(0,Math.abs(c)-.82)/.18,(o-.5)*e],h=Math.max(0,o-.93)/.07,f=.012*Math.sin(a*9+o*5)+.008*Math.sin(o*17+a*3)+.006*Math.sin(a*23-o*9),u=.02+.075*(1-c*c)*Math.sin(Math.PI*Math.min(1,.12+o*.8))+.055*(1-Math.pow(Math.abs(c),6))*(1-h*.7)-.13*l*l-h*h*.1+f;return[c*(t/2+.012+.012*l),u,d]},34,34),kx(s,i),"#fff",void 0,void 0,1,{lay:!0}),n.add(Bt(t*.98,.05,.2,.3),"cloth","#ffffff",[0,.02,-e/2+.05])}function jl(n,t,e,{wood:i=lt.oak,quilt:s="#26457e",kind:r="stripe",head:a=.95,throwColor:o}={}){n.in([t/2,0,0],0,()=>{n.add(ct(ot(Dt(t+.06,a,.04)),.05,.014,3),"wood",i,[0,a/2,.025]),n.add(y(t,.2,e,.015),"wood",i,[0,.12,e/2+.02]);for(let l of[-1,1])n.add(y(.06,.13,.06,.008),"wood",Wt(i,-.08),[l*(t/2-.06),0,e-.06]);n.add(Bt(t-.03,.2,e-.05,.05),"cloth","#f7f3ea",[0,.27,e/2+.03]),n.in([0,.46,e/2+.27],0,()=>xu(n,t-.01,e-.6,s,r));let c=t>1.3?2:1;for(let l=0;l<c;l++)n.add(Bt(.6,.15,.4,.5),"cloth","#ffffff",[c>1?(l-.5)*.68:0,.44,.32],[-.25,.03-l*.08,0]);o&&n.add(Bt(t+.03,.035,.42,.1),"pile",o,[0,.5,e-.42])})}function Ql(n,t=lt.oak){n.add(y(.42,.42,.36,.01),"wood",t,[0,.08,.19]);for(let e of[-1,1])for(let i of[.05,.33])n.add($(.012,.08),"metal","#2a2d34",[e*.18,0,i]);for(let e of[.1,.3])n.add(y(.39,.18,.014,.005),"wood",Wt(t,.04),[0,e,.372]),n.add(zt(.012,10),"gold","#d8a94a",[0,e+.09,.386]);return .5}function td(n,t=.9,e=.8,{body:i="#f4f1ea",front:s=lt.birch,rows:r=3,cols:a=2,knob:o="#7a4a2c"}={}){n.add(y(t,e-.08,.42,.01),"satin",i,[0,.08,.21]),n.add(y(t+.03,.028,.45,.008),"wood",s,[0,e-.014,.22]);for(let d of[-1,1])for(let h of[.05,.37])n.add($(.014,.08,.02),"wood",s,[d*(t/2-.05),0,h]);let[c,l]=[(t-.05)/a,(e-.13)/r];for(let d=0;d<a;d++)for(let h=0;h<r;h++){let f=-t/2+.025+c*(d+.5);n.add(y(c-.02,l-.02,.016,.006),"wood",s,[f,.105+h*l,.424],void 0,1,{shift:d+h*.3}),n.add(zt(.014,10),"wood",o,[f,.105+(h+.5)*l,.44])}return e+.014}function Ma(n,t,e,i,{wood:s=lt.oak,d:r=.3,back:a,seed:o=1,things:c=!0}={}){for(let h of[-1,1])n.add(y(.026,e,r,.004),"wood",s,[h*(t/2-.013),0,r/2],void 0,1,{along:1});n.add(y(t-.04,e,.012,.002),"wood",a??Wt(s,-.1),[0,0,.008],void 0,1,{along:1});let l=(e-.09)/i,d=me(o);for(let h=0;h<=i;h++)n.add(y(t-.03,.026,r,.004),"wood",s,[0,.05+h*l,r/2]);if(n.add(y(t-.03,.05,.02,.003),"wood",s,[0,0,r-.03]),!!c)for(let h=0;h<i;h++){let f=.076+h*l,u=(h+o)%4,p=t-.07,_=(g,m)=>n.in([g,f,.13],0,()=>ua(n,m,o*7+h,{h:l*.82,d:.17}));u===0?_(-p/2,p*.92):u===1?(_(-p/2,p*.45),n.in([p*.28,f,.16],0,()=>o%2?Ci(n,Math.min(.2,l*.7),"#c96f4a",null):Pi(n,Math.min(.075,l*.3),"#dfe5ee"))):u===2?(n.in([-p*.26,f,.16],0,()=>En(n,4,o+h,Math.min(.22,p*.4))),_(p*.08,p*.4)):(n.in([-p*.24,f,.15],0,()=>D0(n,{seed:o+h,drop:l*.8,r:.055})),n.add(y(p*.4,l*.6,.2,.012),"cloth",d.of(["#c9b28c","#8b9db5","#b5745a"]),[p*.24,f,.16]))}}function zx(n,t,e,{color:i="#f4f1ea",wood:s=lt.birch}={}){n.add(y(t,e-.06,.52,.01),"satin",i,[0,.06,.27]),n.add(y(t-.06,.07,.46,.004),"wood",s,[0,0,.26]),n.add(y(t+.03,.03,.55,.008),"wood",s,[0,e-.015,.275]);for(let r of[-1,1])n.add(y(t/2-.022,e-.15,.018,.006),"wood",s,[r*t/4,.09,.535],void 0,1,{along:1,shift:r}),n.add(y(.014,.16,.024,.006),"metal","#3a3e48",[r*.035,e*.46,.556]);return e+.015}var cu=(n,t,e,i)=>{n.in(i,0,()=>{n.add(Ht([[0,0],[t*.88,0],[t,t*.25],[t*1.02,t*.5],[t*.94,t*.85],[t*.7,t],[0,t*1.04]],36,1.3),"pile",e)})};function lu(n,t,e,i){n.in(e,i,()=>n.add(We("bean",(s,r,a)=>{let o=it.egg(s,r-.2,a,.44,.235,.42),c=it.egg(s,r-.38,a+.17,.33,.33,.21),l=it.or(o,c,.16);return l=it.not(l,it.egg(s,r-.56,a-.12,.25,.22,.27),.12),Math.max(l,-r)+.005*Math.sin(s*22+r*9)*Math.sin(a*19)},[-.5,-.02,-.48],[.5,.78,.48],.036),"cloth",t))}function ed(n,t="#e8483c"){for(let e of[-1,1])n.in([e*.065,0,e*.02],e*.14,()=>{n.add(ct(ot([[-.034,-.12],[.034,-.12],[.036,0],[.044,.09],[.026,.145],[-.02,.145],[-.042,.09],[-.03,0]]),.026,.01,3),"satin","#ffffff",[0,.013,0],[-Math.PI/2,0,0],[1,-1,1]),n.add(We("shoe",(i,s,r)=>{let a=it.cap(i,s,r,[0,.036,.095],[0,.052,-.02],.034,.038);return a=it.or(a,it.cap(i,s,r,[0,.05,-.07],[0,.1,-.08],.036,.034),.03),a=it.not(a,it.cap(i,s,r,[0,.08,-.06],[0,.16,-.085],.024,.03),.006),Math.max(a,.018-s)},[-.06,.01,-.13],[.06,.15,.15],.0105),"cloth",t);for(let i=0;i<3;i++)n.add(ne(.0035,.045,6),"satin","#fff",[0,.09-i*.004,-.018+i*.022])})}function Vx(n,t){n.add(y(.3,.4,.17,.07,5),"cloth",t),n.add(y(.24,.17,.07,.035,4),"cloth",Wt(t,-.06),[0,.05,.09]),n.add(Tt([[-.11,.22,.115],[0,.235,.128],[.11,.22,.115]],.004,{seg:5}),"metal","#d8dce4"),n.add(Tt([[-.13,.28,.07],[0,.4,.09],[.13,.28,.07]],.005,{seg:5}),"metal","#d8dce4"),n.add(Tt([[-.04,.39,-.03],[0,.44,-.03],[.04,.39,-.03]],.009,{seg:6}),"cloth",Wt(t,-.12))}function Gx(n,t){n.add(ct(ot(Dt(.2,.78,.1,8)),.014,.004),"wood",lt.birch),n.add(ct(ot(Dt(.19,.77,.095,8)),.003,.001),"satin",t,[0,0,.0085]),n.add(ct(ot(Dt(.045,.5,.02)),.004,.001),"satin","#ffffff",[0,0,.0095]);for(let e of[-.25,.25]){n.add(ne(.012,.15,8),"metal","#aab0bd",[0,e,.04]);for(let i of[-1,1])n.add($(.026,.034,.026,.006,18),"gloss","#ffd34d",[i*.078+.017,e,.045],[0,0,Math.PI/2])}}function Hx(n,t){let e=[];for(let i=0;i<40;i++){let s=i/40*ti,r=Math.sin(s)*.23;e.push([Math.cos(s)*(.165-.035*Math.cos(r*12+.6)-(r>0?r*.16:0)),r])}n.add(ct(ot(e),.085,.012,3),"gloss",t,[0,.25,0]),n.add($(.045,.002,.045,5e-4),"matte","#2a1a12",[0,.31,.0435],[Math.PI/2,0,0]),n.add(y(.1,.02,.012,.003),"wood",lt.dark,[0,.14,.045]),n.add(y(.046,.5,.026,.006),"wood",lt.walnut,[0,.42,.04],void 0,1,{along:1}),n.add(y(.07,.14,.018,.006),"wood",lt.dark,[0,.91,.032]);for(let i=0;i<6;i++)n.add($(7e-4,.78,7e-4,1e-4,4),"chrome","#eef1f6",[-.0165+i*.0066,.15,.056]),n.add(zt(.0075,8),"chrome","#eef1f6",[(i<3?-1:1)*.042,.935+i%3*.04,.032])}function Wx(n,t){let e=s=>{n.add(se(.31,.016,50,8),"rubber",qe,[s,.33,0],[Math.PI/2,0,0]),n.add(se(.29,.007,50,6),"chrome","#d8dce4",[s,.33,0],[Math.PI/2,0,0]);for(let r=0;r<10;r++)n.add(ne(.0014,.58,4),"chrome","#c3c9d4",[s,.33,0],[0,0,r/10*Math.PI]);n.add($(.022,.06),"metal","#5a5f6b",[s,.33,-.03],[Math.PI/2,0,0])};e(-.5),e(.5);let i=(s,r=.015,a=t)=>n.add(Tt(s,r,{soft:!1,seg:8}),"paint",a);i([[-.5,.33,0],[-.06,.31,0],[-.2,.78,0],[-.5,.33,0]]),i([[-.06,.31,0],[.34,.74,0]],.019),i([[-.18,.72,0],[.32,.79,0]]),i([[.3,.9,0],[.38,.62,0],[.5,.33,0]],.014),n.add(Tt([[.3,.9,0],[.32,.94,0],[.38,.95,.2],[.34,.9,.24]],.011,{seg:7}),"satin",qe),n.add(Tt([[.3,.9,0],[.32,.94,0],[.38,.95,-.2],[.34,.9,-.24]],.011,{seg:7}),"satin",qe),n.add($(.012,.12),"chrome","#d8dce4",[-.215,.77,0],[0,0,.28]),n.add(Bt(.24,.055,.12,.3,5),"leather","#6b3f24",[-.24,.88,0]),n.add(se(.085,.009,30,6),"metal","#5a5f6b",[-.06,.31,.03],[Math.PI/2,0,0]);for(let s of[-1,1])n.add(y(.016,.16,.012,.004),"metal","#aab0bd",[-.06+s*.05,s>0?.18:.3,s*.055],[0,0,s*.6])}function Z0(n,t,e="#e8dcc2"){n.add(ct(ot(Dt(.44,.42,.12,8)),.03,.01,3),"wood",t,[0,.45,0],[-Math.PI/2,0,0]),n.add(Bt(.38,.045,.36,.3),"cloth",e,[0,.46,0]);for(let i of[-1,1])for(let s of[-1,1])n.add($(.012,.45,.018,.002,12),"wood",t,[i*.2,0,s*.18],[s*.09,0,i*-.09]);n.add(Tt([[-.2,.46,-.1],[-.22,.72,-.17],[-.12,.82,-.23],[0,.835,-.245],[.12,.82,-.23],[.22,.72,-.17],[.2,.46,-.1]],.015,{seg:9}),"wood",t);for(let i of[-.1,0,.1])n.add(Tt([[i,.46,-.16],[i,.815,-.235]],.008,{seg:6}),"wood",t)}function du(n,t,e,i,s="wood"){if(n.add($(t,.032,t,.01,48),"wood",i,[0,e-.032,0]),s==="wood")for(let r=0;r<4;r++){let a=r*(Math.PI/2)+.78;n.add(Tt([[Math.cos(a)*t*.42,e-.04,Math.sin(a)*t*.42],[Math.cos(a)*t*.72,0,Math.sin(a)*t*.72]],.018,{seg:8}),"wood",Wt(i,-.05))}else n.add(Ht([[0,0],[t*.5,0],[t*.5,.012],[.05,.05],[.035,.1],[.035,e-.04],[0,e-.04]],34,1),"satin",s)}function Xx(n,t,{door:e="#2f5a55",top:i="#f1ede4",topS:s="marble",knob:r="#d8a94a",sink:a=.28,hob:o=.72}={}){let[c,l]=[.9,.6];n.add(y(t,c-.13,l-.04,.006),"satin",e,[0,.09,l/2-.02]),n.add(y(t-.04,.09,l-.12,.004),"satin",qe,[0,0,l/2-.06]),n.add(y(t+.02,.04,l+.02,.008),s,i,[0,c-.04,l/2]);let d=Math.round(t/.45);for(let h=0;h<d;h++){let f=-t/2+t/d*(h+.5),u=t/d-.014;n.add(y(u,.13,.018,.005),"satin",e,[f,c-.19,l-.034]),n.add(y(u,c-.31,.018,.005),"satin",e,[f,.1,l-.034]),n.add(y(.12,.01,.02,.004),"gold",r,[f,c-.125,l-.018]),n.add(y(.12,.01,.02,.004),"gold",r,[f,c-.26,l-.018])}if(a){let h=-t/2+t*a;n.add(ct(ot(Dt(.42,.34,.05),[Dt(.4,.32,.045)]),.012,.003),"metal","#cfd4de",[h,c+.002,l/2+.02],[-Math.PI/2,0,0]),n.add(ct(ot(Dt(.4,.32,.045)),.004,.001),"metal","#6d7480",[h,c+.001,l/2+.02],[-Math.PI/2,0,0]),n.add(Tt([[h,c,.09],[h,c+.24,.09],[h,c+.3,.14],[h,c+.26,.21],[h,c+.2,.21]],.011,{seg:8}),"gold",r)}if(o){let h=-t/2+t*o;n.add(y(.52,.008,.42,.003),"gloss","#14161c",[h,c,l/2+.02]);for(let[f,u,p]of[[-.13,-.09,.07],[.13,-.09,.055],[-.13,.1,.055],[.13,.1,.07]])n.add(se(p,.0025,30,6),"satin","#5a5f6b",[h+f,c+.009,l/2+.02+u]);n.in([h-.13,c+.009,l/2-.07],0,()=>{n.add(Ht([[0,0],[.085,0],[.092,.008],[.092,.11],[.098,.115],[.06,.135],[0,.142]],30,.8),"gloss","#d5503f"),n.add(zt(.013,10),"satin",qe,[0,.153,0]);for(let f of[-1,1])n.add(Tt([[f*.09,.09,-.025],[f*.125,.09,0],[f*.09,.09,.025]],.007,{seg:6}),"satin",qe)})}return c}function qx(n,t,e=1.62){n.add(y(.62,e,.6,.05,5),"gloss",t,[0,.02,.32]),n.add(y(.626,.008,.6,.003),"satin",Wt(t,-.25),[0,e*.7,.324]);for(let[i,s]of[[e*.74,.22],[e*.42,.34]])n.add(Tt([[-.24,i,.62],[-.24,i,.66],[-.24,i+s,.66],[-.24,i+s,.62]],.009,{soft:!1,seg:8}),"chrome","#e3e7ee");for(let[i,s,r]of[[.1,e*.52,"#ffd34d"],[.19,e*.58,"#e8584a"],[.02,e*.6,"#4aa3df"]])n.add(y(.045,.045,.006,.002),"satin",r,[i,s,.622],[0,0,i])}var J0=(n,t,e,i="#ffd09a",s=3.4)=>n.light(i,e,s,[0,t,0]),j0=(n,t,e)=>{let i=re(Math.round(n),Math.round(t));return e(i.getContext("2d"),i.width,i.height),i},K0={shapes:n=>j0(420,560,(t,e,i)=>{t.fillStyle=n[0],t.fillRect(0,0,e,i);let s=(r,a,o,c,l,d)=>{t.fillStyle=r,t.beginPath(),t.ellipse(a,o,c,l,d,0,7),t.fill()};s(n[1],e*.36,i*.36,e*.26,i*.24,.5),s(n[2],e*.64,i*.62,e*.28,i*.17,-.4),s(n[3],e*.55,i*.3,e*.1,e*.1,0),t.strokeStyle=n[4],t.lineWidth=5,t.beginPath(),t.moveTo(e*.14,i*.86),t.bezierCurveTo(e*.3,i*.4,e*.62,i*.96,e*.86,i*.3),t.stroke()}),land:()=>j0(720,420,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#f2c08a"),i.addColorStop(.5,"#f5dcb6"),i.addColorStop(1,"#d99a76"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="#fff4da",n.beginPath(),n.arc(t*.68,e*.34,44,0,7),n.fill();for(let[s,r,a]of[[.52,"#b7786a",40],[.66,"#7d5667",34],[.8,"#3f3a5c",28]]){n.fillStyle=r,n.beginPath(),n.moveTo(0,e);for(let o=0;o<=t;o+=10)n.lineTo(o,e*s-Math.sin(o/90+s*20)*a-Math.sin(o/37+s*9)*a*.3);n.lineTo(t,e),n.fill()}})};function Yx(n,t,e,i,{gap:s=.075,back:r="#2a1f18"}={}){n.add(y(t,e,.012,.002),"matte",r,[0,0,.006]);let a=Math.floor(t/s);for(let o=0;o<a;o++)n.add(y(s*.58,e,.034,.006),"wood",Ae(i,"#000000",o*7%5*.02),[-t/2+s*(o+.5)+(t-a*s)/2,0,.027],void 0,1,{along:1,shift:o*.21})}function hu(n){n.add(We("bbq",(t,e,i)=>it.egg(t,(e-.86)*1.12,i,.27,.27,.27),[-.32,.55,-.32],[.32,1.16,.32],.028),"gloss","#d8392f"),n.add(se(.272,.009,44,7),"satin",qe,[0,.86,0]),n.add($(.03,.022),"satin",qe,[0,1.095,0]);for(let t=0;t<3;t++){let e=t/3*ti+.4;n.add(Tt([[Math.cos(e)*.16,.66,Math.sin(e)*.16],[Math.cos(e)*.32,.02,Math.sin(e)*.32]],.013,{seg:7}),"satin",qe)}n.add(y(.36,.02,.26,.006),"wood",lt.honey,[.46,.82,0])}function fu(n,t){for(let e of[-1,1])n.add(y(.05,.05,1.9,.012),"wood",lt.honey,[e*.32,.24,0]);for(let e of[-1,1])for(let i of[-.6,.75])n.add(y(.05,.26,.05,.01),"wood",lt.honey,[e*.32,0,i]);n.add(Bt(.62,.09,1.2,.1),"cloth",t,[0,.28,.32]),n.in([0,.3,-.26],[.72,0,0],()=>n.add(Bt(.62,.09,.76,.1),"cloth",t,[0,0,-.36])),n.add(Bt(.42,.1,.24,.5),"cloth","#ffffff",[0,.79,-.72],[.72,0,0])}function $x(n,t,e,i=1.05,s=2.2){n.add($(.2,.07,.18,.02),"concrete","#c9c5bc"),n.add($(.022,s),"wood",lt.honey,[0,.05,0]);let r=8;for(let a=0;a<r;a++){let[o,c]=[a/r*ti,(a+1)/r*ti];n.add(ge((l,d)=>{let h=o+(c-o)*l,f=d*i,u=Math.sin(l*Math.PI)*.035*d;return[Math.cos(h)*f*(1-u),s+.12-d*d*.36-u,Math.sin(h)*f*(1-u)]},6,6),"leaf",a%2?t:e)}n.add(zt(.035,12),"wood",lt.honey,[0,s+.15,0])}function uu(n,t,{x0:e,x1:i,d:s,h:r,color:a,cap:o,surface:c,floorS:l,floorC:d,side:h,sideC:f,edge:u},p){let _=i-e,g=t.h+.16;n.add(y(t.w,t.h+.02,s-.02,.01),h,f,[t.w/2,0,-.14-s/2],void 0,1,{along:2}),n.add(y(t.w+.04,.2,s,.01),"concrete","#cfc7b8",[t.w/2,-.19,-.13-s/2]),n.in([t.w+.004,1.5,-.14-s/2],Math.PI/2,()=>{n.add(ct(ot(Dt(1.1,1.3,.01,1),[Dt(.98,1.18,.01,1)]),.06,.008),"satin",o,[0,0,.02]),n.add(y(.98,1.18,.02,.002,1),"lamp","#ffd9a0",[0,-.59,0]);for(let m of[0,1])n.add(y(m?.98:.035,m?.035:1.18,.03,.004),"satin",o,[0,m?-.02:-.59,.022]);n.add(y(1.24,.05,.16,.01),"satin",o,[0,-.7,.06])}),n.in([e,g,-.12-s],0,()=>{n.add(y(_+.16,.16,s+.16,.012),"satin",u??o,[_/2,-.165,s/2]),_s(n,_-.02,s-.02,l,d,{edge:u??o,t:.1}),bn(n,_,r,[],{color:a,cap:o,surface:c}),Xe(n,s,0,()=>bn(n,s,r,[],{color:a,cap:o,surface:c})),Ii(n,_,"#ffffff",.1),Xe(n,s,0,()=>Ii(n,s,"#ffffff",.1)),p(_,s,r)})}function nd(n,t,e="#dfe3ea",i="chrome"){let s=Math.max(1,Math.round(t/1.2));for(let r=0;r<s;r++)n.add(y(t/s-.05,.62,.012,.003,1),"glass","#dff0ff",[(r+.5)*(t/s),.05,0],void 0,1,{quiet:!0});for(let r=0;r<=s;r++)n.add(y(.03,.7,.03,.006),i,e,[r*(t/s),0,0]);n.add(ne(.02,t+.05,12),i,e,[-.025+t/2,.71,0])}function Zx(n,t,e,i,s){let r=Math.hypot(e,i),a=Math.atan2(i,e);n.in([0,0,0],[a,0,0],()=>{n.add(y(t,.06,r,.01),"wood","#6e4a2f",[t/2,-.05,-r/2]);let o=me(31),[c,l]=[Math.round(t/.19),Math.round(r/.27)],d=$(.098,r/l+.05,.086,.01,12);for(let h=0;h<l;h++)for(let f=0;f<c;f++)n.add(d,"matte",Wt(s,o.in(-.055,.045)),[(f+.5)*(t/c),0+h*.0015,-h*(r/l)+.03],[-Math.PI/2,0,0]);n.add(ne(.075,t+.04,14),"matte",Wt(s,-.05),[-.02+t/2,.06,-r])}),n.add(y(t+.06,.07,.09,.02),"satin","#fbf6ea",[t/2,-.09,.07])}function yu(n,t,e){let i=t.d+t.front+.09,s=-(t.over??0)-.75,[r,a]=[e.cars?-.95-e.cars*2.35:-.75,t.w+.75],o=-.15,c=(_,g,m,M,A=0)=>{n.add(y(g-_,.12,M-m,.012),"grass",t.lawn,[(_+g)/2,o-.12-A,(m+M)/2]),n.add(y(g-_,.2,M-m,.012),"matte",t.soil,[(_+g)/2,o-.31-A,(m+M)/2])};t.palms?(c(-.75,a,s,t.d),c(-.75,0,t.d,i),c(t.w,a,t.d,i)):c(-.75,a,s,i);let l=t.d+3.3;e.cars&&c(r,-.75,s+1.2,l);let d=e.center?t.w+1.55+e.center+.45:t.w+5.9;(e.center||e.jet)&&c(a,e.jet?Math.max(d,t.w+5.9):d,e.center?-2:3.1,e.jet?9.85:3.1);let h=me(17);if(e.center)for(let _=0;_<4;_++)n.add(y(.36,.03,.8,.012),"concrete","#d9d1c1",[t.w+.36+_*.44,o-.005,1.7]);if(e.cars)for(let[_,g]of[[r+.4,s+1.7],[r+1.3,s+1.6]])n.in([_,o,g],0,()=>F0(n,.42,3+_));t.palms?(n.in([a-.2,o,s+.5],.4,()=>fa(n,{h:3.3,seed:12,lean:.4})),e.center&&n.in([d-.3,o,-1.4],2.2,()=>fa(n,{h:2.1,seed:15,lean:.25}))):(n.in([a-.05,o,s+.55],.4,()=>U0(n,{h:2.3,seed:8})),e.center&&n.in([d-.5,o,2.7],0,()=>U0(n,{h:1.5,seed:9})));for(let _=0;_<4;_++)n.in([a-.32,o,2.5+_*.62],_,()=>F0(n,.24,_+4,t.palms?"#3f8a4e":"#4c9148"));for(let _=0;_<16;_++)n.add(Bt(.05,.022,.05,.3,3),"matte",h.of(["#ff8fb0","#ffffff","#ffd34d"]),[a-.6+h.in(0,.2),o+.02,.4+h.in(0,4.6)],h.in(0,3));if(!t.palms)return;let[f,u]=[-.75,a],p=e.yacht?3.5:1.25;n.add(ge((_,g)=>[f+(u-f)*_,o-.02-.3*g*g,i+g*.75+.06*Math.sin(_*14)*g],40,8),"pile","#ecd6a6",void 0,void 0,1,{lay:!0}),n.add(y(u-f,.22,.75,.01),"matte","#cdb07c",[(f+u)/2,o-.52,i+.37]),n.add(y(u-f,.28,p,.03,3),"water","#1c86b8",[(f+u)/2,o-.52,i+.5+p/2]),n.add(ge((_,g)=>[f+.03+(u-f-.06)*_,o-.236,i+.5+.16*g+.05*Math.sin(_*23)],60,1),"leaf","#f4fdff",void 0,void 0,1,{quiet:!0}),n.add(ge((_,g)=>[f+.03+(u-f-.06)*_,o-.238,i+.62+.34*g+.07*Math.sin(_*17+1)],60,1),"leaf","#63c9dc",void 0,void 0,1,{quiet:!0})}function Jx(n){let t="#14151b",i=[[-.72,.72],[.72,.72],[.72,.3],[.66,.02],[.44,-.2],[.3,-.42],[.2,-.72],[0,-.92],[-.3,-.98],[-.6,-.9],[-.72,-.7]].map(([s,r])=>[s,-r]);n.add(ct(ot(i),.27,.012,3),"gloss",t,[0,.78,0],[-Math.PI/2,0,0]),n.add(ct(ot(i.map(([s,r])=>[s*.93,r*.93+.05])),.01,.002),"gold","#c99a45",[0,.914,0],[-Math.PI/2,0,0]);for(let s=0;s<18;s++)n.add(y(.004,.004,1+.3*(1-s/18),.001,1),"metal","#e8ddc4",[-.6+s*.05,.924,-.12-.12*(1-s/18)]);n.in([-.72,.93,0],[0,0,.72],()=>n.add(ct(ot(i.filter(([,s])=>s>-.45).concat([[-.72,-.3],[.72,-.3]].reverse()).map(([s,r])=>[s+.72,r])),.022,.006),"gloss",t,void 0,[-Math.PI/2,0,0])),n.add(ne(.01,.62,8),"gold","#d1a65a",[.02,1.2,-.35],[0,0,Math.PI/2+.12]),n.add(y(1.36,.02,.2,.004),"satin","#fbfaf5",[0,.8,.8]),n.add(y(1.44,.1,.24,.012),"gloss",t,[0,.7,.8]);for(let s of[-1,1])n.add(y(.05,.16,.24,.012),"gloss",t,[s*.7,.7,.8]);for(let s=0;s<26;s++)[2,6].includes(s%7)||n.add(y(.024,.02,.12,.003,1),"gloss","#0c0d11",[-.64+s*.0515,.816,.765]);n.add(y(.6,.24,.016,.006),"gloss",t,[0,.93,.5],[-.25,0,0]),n.pic(.36,.2,j0(180,100,s=>(s.fillStyle="#fbf8ee",s.fillRect(0,0,180,100),s.fillStyle="#6b6f7a",[18,24,30,36,60,66,72,78].forEach(r=>s.fillRect(12,r,156,1.6)))),[0,1.05,.485],[-.25,0,0]);for(let[s,r]of[[-.58,.55],[.58,.55],[-.28,-.7]])n.add($(.035,.6,.055,.008,20),"gloss",t,[s,.05,r]),n.add($(.032,.045,.028,.008,16),"gold","#d1a65a",[s,0,r]);n.in([0,0,1.3],0,()=>{n.add(Bt(.7,.09,.34,.2),"leather","#1e2029",[0,.44,0]);for(let s of[-1,1])for(let r of[-1,1])n.add($(.014,.45,.02,.003,12),"gloss",t,[s*.3,0,r*.12])})}var pu={sky:{color:"#cfe0ff",power:1.25},key:{from:[.55,1,.9],color:"#fff3e2",power:.95},bounce:{floor:"#e8c49c",top:"#eaf0ff",power:.42},env:.5,bloom:.45},Mu=[{w:5.7,d:4.5,h:2.75,mood:{...pu,sun:{from:[-1,.72,.34],color:"#ffe9c4",power:4.6,size:.02},exposure:.86},lampPower:.5,slots:{desk:2.1,deco:[3.12,4.05],cabinet:4.55,arcade:5.3,sofa:{at:[.5,0,3.12],turn:Math.PI/2,w:1.5},dog:[1.75,0,3.85],gym:{at:[4.55,0,3.55],turn:0},posters:[4.02,1.7,.8],strip:[],rug:[2.6,0,2.55]},shell(n){let t=ou(.9,512,(i,s)=>{i.fillStyle="#8fbfe0",i.fillRect(0,0,s,s);let r=me(6);for(let[a,o]of[[80,90],[330,60],[210,250],[440,330],[90,400],[330,460]]){i.fillStyle=r()>.5?"#dff0fb":"#ffe9a8",i.beginPath();for(let c=0;c<10;c++){let l=c/5*Math.PI+a,d=c%2?9:21;i.lineTo(a+Math.sin(l)*d,o-Math.cos(l)*d)}i.fill()}});_s(n,this.w,this.d,"boards","#e6b67c",{edge:"#b98452"}),bn(n,this.w,this.h,[],{surface:t,lay:!0}),Xe(n,this.d,0,()=>bn(n,this.d,this.h,[[1.78,.95,1.25,1.2]],{surface:t,lay:!0}));let e=(i,s=[])=>{let r=0;for(let[a,o]of[...s,[i,i]])a>r&&n.add(y(a-r,.86,.016,.002),"satin","#f8f6f0",[(a+r)/2,0,.008]),r=o;for(let a=0;a*.12<i;a++)n.add(y(.004,.84,.004,.001,1),"matte","#d5d0c4",[a*.12,0,.017]);n.add(y(i,.035,.034,.01),"satin","#ffffff",[i/2,.86,.017]),Ii(n,i,"#ffffff",.1)};n.in([0,0,0],0,()=>e(this.w)),Xe(n,this.d,0,()=>e(this.d)),Xe(n,this.d-1.78,1.55,()=>{hr(n,1.25,1.2,"street"),au(n,1.25,1.2,"#ffc94d",{side:.34})})},dress(n,t,e){n.in([.06,0,.06],0,()=>Bx(n)),n.in([.52,1.36,.85],.7,()=>vu(n)),n.in(this.slots.rug,0,()=>Nn(n,1.9,1.9,(i,s)=>{["#e8584a","#fdf3e0","#3f86d8","#fdf3e0","#ffc94d"].forEach((r,a)=>{i.fillStyle=r,i.beginPath(),i.arc(s/2,s/2,s/2*(1-a*.19),0,7),i.fill()})},{round:!0})),n.in([2,2.72,.75],0,()=>Kx(n)),n.in([1.13,.9,.012],0,()=>n.pic(.17,1.35,j0(68,540,(i,s,r)=>{i.fillStyle="#fff3d6",i.fillRect(0,0,s,r),i.fillStyle="#e8584a";for(let a=0;a<27;a++)i.fillRect(0,a*20,a%5?14:28,3);[["#3f86d8",150],["#4bbf73",230],["#3f86d8",300]].forEach(([a,o])=>(i.fillStyle=a,i.fillRect(30,o,34,6)))}),[0,.68,.006])),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=td(n,.92,.82);n.in([-.24,i,.2],0,()=>jx(n)),n.in([.33,i,.2],0,()=>N0(n,1),1.4)}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>{zx(n,.88,1.92),n.in([-.14,1.94,.26],.2,()=>ar(n,.42,.24,.32)),n.in([.25,1.94,.26],0,()=>Pi(n,.11,"#f2f4f8"))}),e("arcade")||n.in([this.slots.arcade,0,.02],0,()=>ty(n)),e("sofa")||(n.in([.42,0,2.75],Math.PI/2,()=>ey(n)),lu(n,"#4bb39a",[.65,0,3.72],1.9)),e("gym")||(n.in([4.35,0,3.3],.3,()=>iy(n)),n.in([3.4,0,3.95],.4,()=>ny(n)),n.in([4.95,0,1.55],-.5,()=>sy(n))),e("dog")||n.in([1.6,0,3.7],.9,()=>ed(n)),n.in([2.98,0,1.35],0,()=>(n.add(zt(.115,24),"satin","#f7f7f5",[0,.115,0]),mu(n,.115)))}},{w:6,d:4.7,h:2.8,mood:{sun:{from:[-1,.44,.24],color:"#ffb870",power:5.4,size:.02},sky:{color:"#c4cdf5",power:1.05},key:{from:[.55,1,.9],color:"#ffe9d2",power:.95},bounce:{floor:"#d79a72",top:"#cfd5ff",power:.42},env:.45,exposure:.94,bloom:.55},lampPower:.8,slots:{desk:2.62,deco:[3.7,4.55],cabinet:5.02,arcade:5.62,sofa:{at:[.52,0,3.2],turn:Math.PI/2,w:1.55},dog:[1.8,0,4],gym:{at:[4.8,0,3.7],turn:0},posters:[4.15,1.75,.82],rug:[2.7,0,2.55]},shell(n,t){let e=Qn(t.accent,.29,.42);_s(n,this.w,this.d,"boards","#c98d56",{edge:"#8a5a36"}),bn(n,this.w,this.h,[],{color:e}),Xe(n,this.d,0,()=>bn(n,this.d,this.h,[[1.74,.95,1.4,1.25]],{color:"#ece6da"})),n.add(ct(ot([[1.5,0],[2,0],[3.35,this.h],[2.85,this.h]]),.002,0),"plaster",Qn(t.accent,.42,.55),[0,0,.0025]),n.add(ct(ot([[2.12,0],[2.24,0],[3.59,this.h],[3.47,this.h]]),.002,0),"plaster","#f2ede2",[0,0,.0025]),Ii(n,this.w,"#f4f1ea"),Xe(n,this.d,0,()=>Ii(n,this.d,"#f4f1ea")),Xe(n,this.d-1.74,1.575,()=>{hr(n,1.4,1.25,"evening",{bars:[2,1]}),n.add(y(1.36,.06,.06,.012),"satin","#f7f3ea",[0,.6,.03]);for(let i=0;i<9;i++)n.add(y(1.32,.005,.045,.002),"satin","#fbf7ee",[0,.565-i*.034,.03],[.5,0,0]);n.add(y(1.32,.018,.03,.006),"satin","#f7f3ea",[0,.25,.03])})},dress(n,t,e){n.in([.06,0,.05],0,()=>jl(n,1.05,2.05,{quilt:Qn(t.accent,.33,.55),kind:"stripe",throwColor:"#f1c34f"})),n.add(Bt(.34,.13,.34,.6),"cloth",t.accent,[.62,.62,.5],[Math.PI/2-.75,.2,.3]),n.in([1.4,0,.03],0,()=>{let i=Ql(n);n.in([-.06,i,.2],0,()=>ms(n,{h:.4,base:"#e9e4da"})),n.in([.13,i,.26],.4,()=>En(n,2,3,.14))}),n.in(this.slots.rug,0,()=>Nn(n,2.1,1.5,(i,s,r)=>{i.fillStyle="#efe7d6",i.fillRect(0,0,s,r);let a=Qn(t.accent,.38,.55);for(let[o,c,l]of[[.12,.1,a],[.27,.03,"#e0a63a"],[.7,.03,"#e0a63a"],[.78,.1,a]])i.fillStyle=l,i.fillRect(s*o,0,s*c,r)},{fringe:"#efe7d6"})),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=td(n,.86,.78,{body:"#e9dcc4",front:lt.oak,cols:1});n.in([-.26,i,.2],0,()=>gn(n,{h:.34,r:.07,n:7,big:.15,cuts:0,seed:9})),n.in([.27,i,.2],.3,()=>En(n,3,5,.19))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>Ma(n,.78,1.78,5,{seed:2})),e("arcade")||n.in([this.slots.arcade,0,.03],0,()=>{n.in([-.05,.03,.14],[-.16,0,.05],()=>Hx(n,"#c9702f")),n.in([.24,.4,.09],[-.12,0,-.06],()=>Gx(n,t.accent))}),e("sofa")||(Xe(n,3.1,0,()=>Ox(n,1.05)),lu(n,Qn(t.accent,.4,.5),[.75,0,3.85],1.8),n.in([.5,0,2.55],.9,()=>Vx(n,"#d5503f"))),e("gym")||(n.in([5.35,0,1.9],-.2,()=>ry(n)),n.in([4.9,0,3.55],.5,()=>{Nn(n,1.3,1.3,(i,s)=>{i.fillStyle="#33466f",i.fillRect(0,0,s,s),i.strokeStyle="#f2ede2",i.lineWidth=12,i.beginPath(),i.arc(s/2,s/2,s*.3,0,7),i.moveTo(s/2,0),i.lineTo(s/2,s),i.stroke()},{round:!0}),n.in([.1,.018,.1],.3,()=>ay(n))}),cu(n,.24,"#e0a63a",[4.2,0,4.1])),e("dog")||n.in([1.7,0,3.75],.7,()=>ed(n,"#f4f5f7"))}},{w:6.8,d:5,h:2.95,mood:{sun:{from:[-1,.62,.3],color:"#ffe2bd",power:3.6,size:.03},sky:{color:"#d6e2f7",power:1.35},key:{from:[.55,1,.9],color:"#fff0dd",power:.95},bounce:{floor:"#dba87c",top:"#eef2fb",power:.4},env:.5,exposure:.88,bloom:.5},lampPower:.7,slots:{desk:3.35,deco:[4.42,5.35],cabinet:5.82,arcade:6.45,sofa:{at:[.55,0,3.15],turn:Math.PI/2,w:1.75},dog:[1.9,0,4.3],gym:{at:[5.5,0,3.95],turn:0},posters:[4.4,1.8,.84],rug:[2.35,0,2.95]},shell(n){_s(n,this.w,this.d,"boards","#b7793f",{edge:"#6e4326"}),bn(n,this.w,this.h,[],{surface:"brick",cap:"#2c2f36"}),Xe(n,this.d,0,()=>bn(n,this.d,this.h,[[2.2,.85,2.3,1.55]],{color:"#ebe6dc",cap:"#2c2f36"})),Ii(n,this.w,"#33302e",.08),Xe(n,this.d,0,()=>Ii(n,this.d,"#33302e",.08)),Xe(n,this.d-2.2,1.625,()=>hr(n,2.3,1.55,"roofs",{frameColor:"#262a31",bars:[4,3],t:.045})),n.add(Tt([[0,2.72,.07],[4.1,2.72,.07],[4.1,2.95,.07]],.024,{soft:!1,seg:10}),"metal","#b0683a");for(let t of[.6,2.2,3.7])n.add(y(.05,.075,.09,.008),"metal","#5a5f6b",[t,2.68,.045])},dress(n,t,e){n.in([.36,0,.02],0,()=>qx(n,"#e9b44c")),n.in([1.5,0,.02],0,()=>{let i=Xx(n,1.6);n.in([-.02,i,.16],.2,()=>oy(n)),n.in([.66,i,.18],0,()=>or(n,.11)),n.add(y(.26,.018,.17,.006),"wood",lt.honey,[.05,i,.42],.3)}),n.in([1.5,1.62,.02],0,()=>{ma(n,1.6,{d:.24,color:lt.walnut});for(let i=0;i<4;i++)n.add(Ht([[0,0],[.045,0],[.048,.006],[.048,.11],[.04,.12],[.04,.14],[0,.14]],22,.7),"gloss",["#f4efe4","#c96f4a","#f4efe4","#8fae9d"][i],[-.66+i*.13,0,.12]);for(let i=0;i<4;i++)n.add($(.11,.012,.115,.004),"gloss","#f7f3ea",[0,i*.013,.12]);n.in([.6,0,.12],0,()=>D0(n,{drop:.42,seed:5}));for(let i=0;i<3;i++)n.in([.18+i*.09,0,.12],.3,()=>ga(n,["#d5503f","#3f86d8","#f1c34f"][i]));n.add(ne(.007,1.4,8),"metal","#d8a94a",[0,-.16,.05]),[[-.55,.085],[-.3,.07],[-.08,.06]].forEach(([i,s])=>{n.add($(s,.03,s*.95,.006),"metal","#b8703c",[i,-.35,.06],[Math.PI/2,0,0]),n.add(y(.016,.13,.008,.003),"metal","#b8703c",[i,-.29,.065])})}),n.in(this.slots.rug,0,()=>Nn(n,2,1.75,(i,s,r)=>{i.fillStyle="#f3ebda",i.fillRect(0,0,s,r),i.strokeStyle="#3d4a5c",i.lineWidth=5;for(let a=-6;a<12;a++)i.beginPath(),i.moveTo(a*64,0),i.lineTo(a*64+r,r),i.moveTo(a*64+r,0),i.lineTo(a*64,r),i.stroke()},{fringe:"#f3ebda"})),n.in([2.3,.018,2.95],0,()=>{du(n,.4,.4,lt.walnut),n.in([-.1,.4,.05],.4,()=>En(n,2,8,.22)),ga(n,"#f1c34f",[.17,.4,.12])}),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=td(n,.94,.74,{body:"#3b4654",front:"#46525f",rows:2,knob:"#d8a94a"});n.in([-.3,i,.2],0,()=>ms(n,{h:.36,base:"#d8a94a",on:.8})),n.in([.32,i,.2],0,()=>Ci(n,.17,"#efe6d6"))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>Ma(n,.8,1.98,5,{wood:lt.walnut,seed:5})),e("arcade")||n.in([this.slots.arcade-.05,0,.12],0,()=>{n.in([0,0,0],0,()=>gn(n,{h:1.25,r:.17,seed:3,n:11,big:.36,potc:"#c96f4a"}))}),e("sofa")||n.in([.55,0,2.95],Math.PI/2,()=>{for(let i of[-.5,.5])for(let s=0;s<5;s++)n.add(y(.96,.02,.13,.003,1),"wood","#caa06a",[i,.12,-.36+s*.18]);for(let i of[-.36,0,.36])n.add(y(1.96,.1,.08,.004),"wood","#b88d58",[0,.02,i]);n.add(Bt(1.95,.17,.86,.1),"cloth","#8795a8",[0,.14,0]);for(let[i,s]of[[-.7,"#f1c34f"],[-.25,"#efe6d6"],[.25,"#c96f4a"],[.7,"#efe6d6"]])Gl(n,.42,s,[i,.36,-.3],[Math.PI/2-.45,0,.05])}),e("gym")||n.in([5.35,0,3.55],0,()=>{Nn(n,2,2,(i,s)=>{i.fillStyle="#c26a48",i.fillRect(0,0,s,s),i.strokeStyle="#f3e2c6",i.lineWidth=12;for(let r of[.46,.34])i.beginPath(),i.arc(s/2,s/2,s*r,0,7),i.stroke()},{round:!0}),du(n,.5,.74,lt.oak),n.in([.05,.74,0],0,()=>or(n,.14,"#8fae9d"));for(let[i,s]of[[.5,"#d5503f"],[2.7,"#3b6c8c"],[4.5,"#efe6d6"]])n.in([Math.sin(i)*.68,.018,Math.cos(i)*.68],i+Math.PI,()=>Z0(n,lt.honey,s));J0(n,1.8,1.6)}),Xe(n,1.95,.85,()=>(n.in([0,0,.06],0,()=>N0(n,1),1.3),n.in([-.35,0,.06],0,()=>N0(n,2),1.1))),n.in([.32,0,4.62],0,()=>rr(n,{h:.75,r:.13,potc:"#efe6d6"})),e("dog")||n.in([1.85,0,4.35],.05,()=>Wx(n,t.accent))}},{w:7.6,d:5.4,h:3.05,mood:{sun:{from:[-1,.34,.2],color:"#ff9d6a",power:3.4,size:.03},sky:{color:"#b3bdf2",power:1},key:{from:[.55,1,.9],color:"#ffe2c4",power:1.05},bounce:{floor:"#b9774f",top:"#bfc6f5",power:.42},env:.5,exposure:1,bloom:.7,air:"#6b6f92"},lampPower:1.2,slots:{proud:.046,desk:3.1,deco:[4.45,5.7],cabinet:6.28,arcade:7.16,sofa:{at:[.75,0,3],turn:Math.PI/2,w:2.3},dog:[2.3,0,4.72],gym:{at:[6.2,0,4.2],turn:0},posters:[4.92,1.75,.8],rug:[2.15,0,3]},shell(n){_s(n,this.w,this.d,"bones","#a86a3c",{edge:"#4e2f1d"});let t="#2f4f47";bn(n,this.w,this.h,[],{color:t,cap:"#d1a65a"}),Xe(n,this.d,0,()=>bn(n,this.d,this.h,[[3.05,.12,3.8,2.66]],{color:t,cap:"#d1a65a"})),Ii(n,this.w,Wt(t,-.05),.12),Xe(n,this.d-3.05,1.45,()=>{hr(n,3.8,2.66,"city",{frameColor:"#1b1d23",bars:[4,1],sill:!1,t:.05,bright:1.35}),n.add(ne(.012,4.2,8),"gold","#d1a65a",[0,1.42,.1]);for(let e of[-1,1])n.in([e*1.83,1.41,.1],0,()=>O0(n,.44,2.78,"#e9dfcd",{folds:6}))}),n.in([3.1,0,0],0,()=>Yx(n,2.35,this.h-.01,"#a5683a"))},dress(n,t,e){n.in(this.slots.rug,0,()=>Nn(n,2.8,2.5,(i,s,r)=>{i.fillStyle="#e6dccb",i.fillRect(0,0,s,r),i.strokeStyle="#c9b99e",i.lineWidth=7;for(let a=0;a<5;a++)i.beginPath(),i.ellipse(s*.42,r*.55,40+a*52,30+a*44,.4,0,7),i.stroke()})),n.in([2.3,.018,3],0,()=>{n.add(ct(ot(Dt(.75,1.15,.37,12)),.045,.014,3),"marble","#f6f3ee",[0,.34,0],[-Math.PI/2,0,0]);for(let i of[-.3,.3])n.add($(.13,.32,.13,.01,34),"wood",lt.walnut,[0,0,i]);n.in([0,.362,.22],.4,()=>En(n,3,12,.26)),n.in([-.05,.362,-.24],0,()=>or(n,.12,"#23262f"))}),e("sofa")||(n.in([.9,0,2.6],1.2,()=>$i(n,"#c9733f")),cu(n,.27,"#e6dccb",[1.5,0,4.05])),n.in([.62,0,.62],0,()=>gn(n,{h:1.9,r:.24,seed:7,n:13,big:.5,potc:"#23262f"})),n.in([1.6,0,1.45],.55,()=>Nf(n,{w:1,h:1.95})),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=id(n,1.3,lt.walnut);n.in([.34,i,.21],0,()=>cy(n)),n.in([-.48,i,.2],0,()=>ms(n,{h:.42,base:"#23262f",on:1}))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>Ma(n,.92,2.1,5,{wood:lt.walnut,seed:11})),e("arcade")||n.in([this.slots.arcade,0,.05],0,()=>gu(n)),e("gym")||n.in([6.05,0,3.75],0,()=>{n.add(ct(ot(Dt(1.7,.86,.43,14)),.045,.014,3),"wood",lt.walnut,[0,.735,0],[-Math.PI/2,0,0]);for(let i of[-.45,.45])n.add(Ht([[0,0],[.2,0],[.2,.012],[.05,.05],[.04,.3],[.07,.72],[0,.72]],34,1),"satin","#23262f",[i,0,0]);n.in([0,.757,0],0,()=>Ci(n,.22,"#e6dccb"));for(let[i,s,r]of[[-.42,.62,Math.PI],[.42,.62,Math.PI],[-.42,-.62,0],[.42,-.62,0]])n.in([i,0,s],r,()=>Z0(n,lt.dark,"#d9a26b"));J0(n,1.8,2.4)}),n.in([7.28,0,1.85],0,()=>rr(n,{h:.85,r:.15,potc:"#e9e4da"}))}},{w:8,d:5.6,h:3.15,front:3,over:2.7,lawn:"#79b84f",soil:"#7a5236",mood:{...pu,sun:{from:[-.86,.95,.5],color:"#fff0d2",power:4.4,size:.02},exposure:.84},lampPower:.8,slots:{desk:2.6,deco:[5.05,6.05],cabinet:6.6,arcade:7.5,sofa:{at:[.85,0,3.55],turn:Math.PI/2,w:2.35},dog:[2.55,0,4.9],gym:{at:[6.6,0,4.4],turn:0},posters:[5.12,1.8,.8],rug:[2.4,0,3.5],spa:[6.7,-.12,7.25]},shell(n){_s(n,this.w,this.d,"boards","#d8a468",{edge:"#8f6440"}),bn(n,this.w,this.h,[],{color:"#f1e8d8"}),Xe(n,this.d,0,()=>bn(n,this.d,this.h,[[2.85,.02,3.3,2.5]],{color:"#f1e8d8"})),Ii(n,this.w,"#ffffff",.14),Xe(n,this.d-2.85,1.27,()=>{hr(n,3.3,2.5,"garden",{bars:[4,1],sill:!1,t:.075});for(let e of[-.09,.09])n.add(y(.014,.16,.03,.005),"metal","#3a3e48",[e,-.18,-.02]);n.add(y(3.24,.035,.04,.005),"satin","#f7f5ef",[0,.62,-.07]),au(n,3.3,2.5,"#7fa08c",{side:.42,drop:2.66,rail:"#3a3e48"})});for(let e=0;e<8;e++)n.add(ct(ot(Dt(.84,.62,.01,1),[Dt(.78,.56,.01,1)]),.02,.006),"satin","#fbf6ea",[.5+e*1,.55,.01]);n.add(y(this.w,.05,.04,.01),"satin","#fbf6ea",[this.w/2,.94,.02]),n.add(y(this.w,.16,.13,.02),"wood","#9a6a42",[this.w/2,this.h-.17,.065]),this.garden(n);let t=3.5;uu(n,this,{x0:t,x1:this.w,d:2.7,h:2.15,color:"#a9bfae",cap:"#fbf6ea",floorS:"boards",floorC:"#c9935a",side:"brick",sideC:"#ffffff",edge:"#f1e8d8"},(e,i,s)=>{n.in([1.05,0,.03],0,()=>jl(n,1.6,2.02,{wood:lt.honey,quilt:"#f3e6cd",kind:"plain",head:1.1,throwColor:"#c65b46"}));for(let[r,a]of[[.72,1],[2.98,3]])n.in([r,0,.03],0,()=>{let o=Ql(n,lt.honey);n.in([0,o,.2],0,()=>ms(n,{h:.38,base:"#7fa08c",on:.7})),a>1&&n.in([.13,o,.3],.4,()=>En(n,2,a,.14))});n.in([1.85,1.62,0],0,()=>_n(n,1.05,.6,K0.shapes(["#f3e6cd","#c65b46","#33506e","#e0a63a","#23262f"]),{color:lt.honey,surface:"wood"})),n.in([e-.62,0,.02],0,()=>Ma(n,.86,1.5,4,{wood:"#f7f3ea",back:"#8fae9d",seed:23})),n.in([1.85,0,1.95],0,()=>Nn(n,2.7,1.1,(r,a,o)=>(r.fillStyle="#f3e6cd",r.fillRect(0,0,a,o),r.strokeStyle="#7fa08c",r.lineWidth=12,r.strokeRect(26,26,a-52,o-52)),{fringe:"#f3e6cd"})),n.in([e-.55,0,1.75],-.5,()=>$i(n,"#c65b46"),.85),n.in([.32,0,1.55],0,()=>gn(n,{h:1,r:.15,seed:13,n:9,big:.3,potc:"#c96f4a"}));for(let r=0;r<=38;r++)n.add($(.011,.56,.011,.002,8),"satin","#fbf6ea",[.03+r*((e-.06)/38),0,i-.03]);n.add(y(e,.05,.07,.014),"wood",lt.honey,[e/2,.56,i-.03],void 0,1,{along:0}),n.add(y(e+.3,.09,.32,.014),"wood","#9a6a42",[e/2,s+.03,.02],void 0,1,{along:0}),n.light("#ffd9a8",1.6,4,[e/2,s-.3,1.2])}),n.in([-.1,this.h+.1,0],0,()=>Zx(n,t-.02,2.75,1.5,"#b9573a")),n.in([1.4,this.h+.35,-1.75],0,()=>{n.add(y(.62,1.55,.5,.01),"brick","#ffffff"),n.add(y(.74,.09,.62,.014),"concrete","#d6ccb8",[0,1.55,0]);for(let e of[-.15,.15])n.add($(.085,.2,.075,.012,20),"matte","#b9573a",[e,1.64,0])})},garden(n){let[t,e,i]=[this.w,this.d+.09,this.front],s=-.12;n.add(y(t+.17,.12,i,.012),"grass","#79b84f",[t/2-.07,s-.12,e+i/2]),n.add(y(t+.17,.16,i,.012),"matte","#7a5236",[t/2-.07,s-.26,e+i/2]),n.add(y(t+.1,.05,.75,.01),"concrete","#e3dac8",[t/2-.07,s-.01,e+.38]);let r=me(8);for(let a=0;a<6;a++)n.add(ct(ot(Array.from({length:9},(o,c)=>[Math.cos(c/9*ti)*r.in(.21,.28),Math.sin(c/9*ti)*r.in(.17,.23)])),.05,.014,3),"concrete","#d6ccb8",[3.6+Math.sin(a*.9)*.22,s+.008,e+.98+a*.38],[-Math.PI/2,0,a]);for(let a=0;a<Math.floor(t/.17);a++){let o=.05+a*.17;o>3&&o<4.2||n.add(ct(ot([[-.045,0],[.045,0],[.045,.42],[0,.49],[-.045,.42]]),.022,.005),"satin","#fbf9f3",[o,s,e+i-.08])}for(let[a,o]of[[0,3],[4.2,t]])for(let c of[.12,.3])n.add(y(o-a,.045,.02,.005),"satin","#fbf9f3",[(a+o)/2,s+c,e+i-.105]);for(let a=0;a<6;a++)n.in([.18,s,e+.95+a*.34],a,()=>F0(n,.33,a+2))},dress(n,t,e){let i=this.d+.09;n.in([1.35,-.12,i+1.55],.4,()=>U0(n,{h:2.5}));let s=me(12);for(let r=0;r<46;r++){let[a,o]=[s.in(.6,3),i+s.in(2.35,2.82)];n.add($(.003,.1,.002,5e-4,5),"matte","#4e8a3a",[a,-.12,o]),n.add(Bt(.045,.02,.045,.3,3),"matte",s.of(["#ff8fb0","#ffffff","#ffd34d","#b48cf0","#ff6a5a"]),[a,-.03+s.in(-.02,.03),o],s.in(0,3))}e("spa")?n.in([4.75,-.12,i+1.9],.3,()=>hu(n)):(n.in([5.35,-.12,i+1.55],.3,()=>hu(n)),n.in([6.9,-.12,i+1.65],0,()=>hy(n))),n.in([4.95,-.12,i+2.25],0,()=>(n.add(zt(.12,24),"satin","#f7f7f5",[0,.12,0]),mu(n,.12))),n.in(this.slots.rug,0,()=>Nn(n,3.1,2.6,(r,a,o)=>{r.fillStyle="#c65b46",r.fillRect(0,0,a,o),r.fillStyle="#f3e6cd",r.fillRect(26,26,a-52,o-52),r.fillStyle="#33506e",r.fillRect(40,40,a-80,o-80),r.fillStyle="#c65b46",r.fillRect(74,74,a-148,o-148),r.fillStyle="#f3e6cd";for(let c=0;c<5;c++)for(let l=0;l<4;l++)r.save(),r.translate(110+c*(a-220)/4,106+l*(o-212)/3),r.rotate(Math.PI/4),r.fillRect(-15,-15,30,30),r.fillStyle="#33506e",r.fillRect(-7,-7,14,14),r.fillStyle="#f3e6cd",r.restore()},{fringe:"#f3e6cd"})),n.in([2.5,.018,3.5],0,()=>{n.add(y(.75,.045,1.2,.012),"wood",lt.honey,[0,.38,0]),n.add(y(.66,.025,1.08,.008),"wood",lt.honey,[0,.13,0]);for(let r of[-1,1])for(let a of[-1,1])n.add(y(.06,.38,.06,.008),"wood",lt.honey,[r*.33,0,a*.55],void 0,1,{along:1});n.in([0,.425,-.25],0,()=>Ci(n,.17,"#ffffff")),n.in([.04,.425,.28],.3,()=>En(n,3,6,.26)),n.in([-.02,.155,.1],.1,()=>En(n,4,16,.3))}),e("sofa")||(n.in([.95,0,2.95],1.25,()=>$i(n,"#7fa08c")),n.in([.95,0,4.25],1.85,()=>$i(n,"#7fa08c"))),n.in([.5,0,.55],0,()=>gn(n,{h:1.7,r:.22,seed:7,n:12,big:.46,potc:"#c96f4a"})),n.in([1.15,0,.5],0,()=>Df(n,{h:1.6})),n.in([4.42,0,0],0,()=>ly(n)),n.in([(this.slots.deco[0]+this.slots.deco[1])/2+.08,0,.02],0,()=>{let r=id(n,.95,lt.honey);n.in([-.28,r,.2],0,()=>gn(n,{h:.34,r:.07,n:7,big:.16,cuts:0,seed:4})),n.in([.26,r,.2],0,()=>En(n,3,5,.2))}),e("trophies")||n.in([this.slots.cabinet+.02,0,.02],0,()=>Ma(n,.92,2.2,6,{wood:"#f7f3ea",back:"#8fae9d",seed:14})),e("arcade")||n.in([this.slots.arcade,0,.05],0,()=>{n.in([0,0,.35],-.35,()=>$i(n,"#c65b46"),.92),n.in([.02,1.95,0],0,()=>_n(n,.62,.82,K0.shapes(["#f3e6cd","#c65b46","#33506e","#e0a63a","#23262f"]),{color:lt.honey,surface:"wood"}))}),e("gym")||n.in([6.5,0,4.15],0,()=>{n.add(y(1.85,.05,.92,.014),"wood",lt.honey,[0,.7,0]);for(let r of[-1,1])for(let a of[-1,1])n.add($(.028,.7,.04,.004),"wood","#f7f3ea",[r*.8,0,a*.36]);n.in([0,.75,0],0,()=>Ci(n,.24,"#7fa08c")),n.in([-.5,.75,.1],0,()=>or(n,.15));for(let[r,a,o]of[[-.48,.68,Math.PI],[.48,.68,Math.PI],[-.48,-.68,0],[.48,-.68,0]])n.in([r,0,a],o,()=>Z0(n,"#f7f3ea","#c65b46"));J0(n,1.85,1.6)}),n.in([7.72,0,2.2],0,()=>rr(n,{h:.9,r:.16,potc:"#ffffff"}))}},{w:8.8,d:5.9,h:3.3,front:3.6,over:3.1,lawn:"#5f9f52",soil:"#cbb890",palms:!0,mood:{sun:{from:[-1,.4,.3],color:"#ffb27a",power:5,size:.025},sky:{color:"#cfcdf5",power:1.2},key:{from:[.55,1,.9],color:"#fff0df",power:1.05},bounce:{floor:"#e8bf9c",top:"#dcdcff",power:.42},env:.55,exposure:.76,bloom:.6,warm:"#ffd2a0"},lampPower:1,slots:{proud:.04,desk:3.5,deco:[5.1,6.45],cabinet:7.12,arcade:8.2,sofa:{at:[1,0,3.35],turn:Math.PI/2,w:2.5},dog:[2.9,0,5.2],gym:{at:[7.3,0,4.6],turn:0},posters:[5.42,1.75,.76],rug:[2.7,0,3.4],spa:[7.55,-.14,7.85]},shell(n){_s(n,this.w,this.d,"marble","#cdbb9f",{edge:"#b59c78"});for(let e=1;e*1.1<this.w;e++)n.add(y(.008,.002,this.d,5e-4,1),"matte","#a89474",[e*1.1,-5e-4,this.d/2],void 0,1,{quiet:!0});for(let e=1;e*1.1<this.d;e++)n.add(y(this.w,.002,.008,5e-4,1),"matte","#a89474",[this.w/2,-5e-4,e*1.1],void 0,1,{quiet:!0});bn(n,this.w,this.h,[],{color:"#d9cbb4",cap:"#ffffff"}),Xe(n,this.d,0,()=>bn(n,this.d,this.h,[[3.25,.03,4.3,2.95]],{color:"#d9cbb4",cap:"#ffffff"})),Xe(n,this.d-3.25,1.505,()=>{hr(n,4.3,2.95,"sea",{frameColor:"#e9e2d4",bars:[4,1],sill:!1,t:.05,bright:1.4,surface:"metal"});for(let e of[-1,1])n.in([e*2.1,1.55,.12],0,()=>O0(n,.5,3,"#ffffff",{folds:6}))}),n.in([3.5,0,0],0,()=>{for(let e=0;e<4;e++)n.add(y(.635,this.h-.01,.035,.008),"wood",Ae(lt.walnut,"#a5683a",e%2*.25),[-.96+e*.64,0,.018],void 0,1,{along:1,shift:e*.7});for(let e=0;e<3;e++)n.add(y(.008,this.h-.01,.04,.002),"gold","#d1a65a",[-.64+e*.64,0,.02]);for(let e of[-1,1])n.add(y(.012,this.h-.02,.012,.003,1),"glow","#ffd9a6",[e*1.29,0,.012]),n.halo([.8,this.h],"#ffcf98",.3,[e*1.36,this.h/2,.006])}),this.terrace(n);let t=3.7;uu(n,this,{x0:t,x1:this.w,d:3.1,h:2.5,color:"#e6dac5",cap:"#ffffff",floorS:"bones",floorC:"#a5683a",side:"plaster",sideC:"#f1ebe0",edge:"#ffffff"},(e,i,s)=>{for(let r=0;r<5;r++)n.add(y(.575,s-.02,.035,.008),"wood",Ae(lt.walnut,"#a5683a",r%2*.25),[.86+r*.58,0,.018],void 0,1,{along:1,shift:r*.7});for(let r of[.56,3.48])n.add(y(.014,s-.03,.02,.003,1),"glow","#ffd9a6",[r,0,.016]);n.in([1.02,0,.04],0,()=>jl(n,2,2.1,{wood:"#d9cbb4",quilt:"#fbf8f1",kind:"plain",head:1.15,throwColor:"#c98f62"}));for(let r of[.76,3.3])n.in([r,0,.04],0,()=>{let a=Ql(n,lt.walnut);n.in([0,a,.2],0,()=>ms(n,{h:.44,base:"#d1a65a",on:.8}))});n.in([2.02,1.78,.037],0,()=>_n(n,1.5,.62,K0.shapes(["#efe6d8","#c98f62","#23262f","#d1a65a","#7a4a2c"]),{color:"#d1a65a",surface:"gold",mat:0})),n.in([e-.82,0,.02],0,()=>{n.add(y(1.3,2.05,.08,.01),"wood",lt.walnut,[0,0,.04],void 0,1,{along:1});for(let a of[-.64,0,.64])n.add(y(.03,2.05,.46,.006),"wood",lt.walnut,[a,0,.25],void 0,1,{along:1});for(let a of[0,.42,2.02])n.add(y(1.3,.03,.46,.006),"wood",lt.walnut,[0,a,.25]);let r=me(41);for(let a of[-.32,.32]){n.add(ne(.01,.6,8),"gold","#d1a65a",[a,1.86,.26]),n.add(y(.58,.012,.02,.003,1),"glow","#ffe1b5",[a,2,.42]);for(let o=0;o<9;o++)n.add(Bt(.045,.78,.34,.05,4),"cloth",r.of(["#23262f","#f4f1ea","#33506e","#c98f62","#7a8794","#2f5fa8"]),[a-.24+o*.06,1.04,.25],r.in(-.05,.05))}for(let a=0;a<4;a++)n.in([-.48+a*.32,.03,.3],0,()=>ed(n,["#e8483c","#f4f5f7","#2f5fa8","#d1a65a"][a]),.9)}),n.in([2.02,0,2.2],0,()=>Nn(n,3.2,1.25,(r,a,o)=>(r.fillStyle="#efe6d8",r.fillRect(0,0,a,o),r.fillStyle="#e0cfb4",r.beginPath(),r.ellipse(a*.4,o*.5,a*.3,o*.3,.2,0,7),r.fill()))),n.in([e-.62,0,2.15],-.6,()=>$i(n,"#c98f62"),.9),n.in([.35,0,1.2],0,()=>gn(n,{h:1.3,r:.18,seed:17,n:10,big:.36,potc:"#ffffff"})),n.in([.03,0,i-.04],0,()=>nd(n,e-.06,"#d1a65a","gold")),n.add(y(e+.5,.14,.5,.012),"satin","#ffffff",[e/2,s+.03,.06]),n.add(y(e+.44,.012,.02,.003,1),"glow","#ffdca8",[e/2,s+.03,.3]),n.light("#ffd9a8",2.2,4.5,[e/2,s-.3,1.4])}),n.in([0,this.h+.05,-3.2],0,()=>{let e=t-.2;n.add(y(e+.1,.1,3.2,.012),"boards","#c98f5e",[e/2,0,1.55],void 0,1,{along:0}),n.in([.05,.1,3.08],0,()=>nd(n,e-.05,"#d1a65a","gold")),n.in([.03,.1,3.08],Math.PI/2,()=>nd(n,2.95,"#d1a65a","gold")),n.in([1.75,.1,1.7],0,()=>{n.add($(.36,.3,.42,.02,40),"concrete","#8d8a86"),n.add($(.34,.02,.34,.004,36),"matte","#2a211c",[0,.295,0]);let s=me(6);for(let r=0;r<9;r++)n.add($(.05,s.in(.12,.3),.004,.002,10),"glow",s.of(["#ff8a2e","#ffb347","#ffd98a"]),[s.in(-.17,.17),.3,s.in(-.17,.17)]);n.halo(1.1,"#ff9a4a",.5,[0,.45,.2]),n.light("#ff9a4a",1.4,3,[0,.7,0])});let i=s=>{n.add(y(s,.16,.7,.02),"wood",lt.walnut,[0,.03,0]),n.add(Bt(s-.04,.17,.66,.08),"cloth","#fbf8f1",[0,.18,.02]),n.add(Bt(s-.04,.34,.16,.06),"cloth","#fbf8f1",[0,.3,-.28]);for(let r of[-.32,.34])Gl(n,.34,r<0?"#c98f62":"#33506e",[r*s,.46,-.12],[Math.PI/2-.4,0,0])};n.in([1.75,.1,.5],0,()=>i(1.9)),n.in([.5,.1,1.75],Math.PI/2,()=>i(1.4)),n.in([3.05,.1,.4],0,()=>gn(n,{h:1.2,r:.18,seed:19,n:11,big:.36,potc:"#ffffff"})),n.in([.42,.1,.42],0,()=>rr(n,{h:.9,r:.17,potc:"#ffffff"}))})},terrace(n){let[t,e,i]=[this.w,this.d+.09,this.front],s=-.14,[r,a,o,c]=[2.9,e+2,4.3,1.9],l=(p,_,g,m)=>n.add(y(_-p,.1,m-g,.006),"boards","#d9a873",[(p+_)/2,s-.1,(g+m)/2],void 0,1,{along:0});l(-.15,t+.02,e,a-c/2),l(-.15,t+.02,a+c/2,e+i),l(-.15,r-o/2,a-c/2,a+c/2),l(r+o/2,t+.02,a-c/2,a+c/2),n.add(y(t+.17,.3,i,.012),"concrete","#e8dfcf",[t/2-.07,s-.4,e+i/2]),n.add(ct(ot(Dt(o+.16,c+.16,.06),[Dt(o,c,.04)]),.06,.012),"marble","#ffffff",[r,s-.012,a],[-Math.PI/2,0,0]);let d=ou(.5,256,(p,_)=>{p.fillStyle="#35b9cf",p.fillRect(0,0,_,_);let g=me(3);for(let m=0;m<8;m++)for(let M=0;M<8;M++)p.fillStyle=`hsl(${187+g()*9} 62% ${50+g()*14}%)`,p.fillRect(m*32+1,M*32+1,30,30)});n.add(y(o,.01,c,.001,1),d,"#fff",[r,s-.09,a],void 0,1,{lay:!0});let h=re(512,256),f=h.getContext("2d");f.strokeStyle="#ffffff";let u=me(9);for(let p=0;p<70;p++){f.lineWidth=u.in(1.5,4),f.globalAlpha=u.in(.25,.8),f.beginPath();let[_,g]=[u()*512,u()*256];f.moveTo(_,g),f.bezierCurveTo(_+u.in(-40,40),g+u.in(-24,24),_+u.in(-60,60),g+u.in(-34,34),_+u.in(-80,80),g+u.in(-44,44)),f.stroke()}n.pic(o,c,Ie(h,{add:.42}),[r,s-.083,a],[-Math.PI/2,0,0]),n.add(y(o-.01,.004,c-.01,.001,1),"smoke","#8ff0ff",[r,s-.035,a],void 0,1,{quiet:!0});for(let p of[-1.4,0,1.4])n.halo(.9,"#7ff5ff",.4,[r+p,s-.03,a-c/2+.3],[-Math.PI/2,0,0]);for(let p of[-1,1])n.add(Tt([[r+o/2-.12,s-.1,a+p*.2],[r+o/2-.12,s+.42,a+p*.2],[r+o/2+.25,s+.42,a+p*.2],[r+o/2+.25,s-.02,a+p*.2]],.017,{soft:!1,seg:8}),"chrome","#e3e7ee");for(let p=0;p<9;p++)n.add($(.035,.006,.035,.002,18),"glow","#ffdca8",[.4+p*1,s,e+i-.16])},dress(n,t,e){let i=this.d+.09,s=-.14;if(n.in([.35,s,i+.55],.3,()=>fa(n,{h:3,seed:4,lean:.35})),n.in([.3,s,i+3.2],2.4,()=>fa(n,{h:2.2,seed:9,lean:.3})),e("spa"))n.in([5.75,s,i+1.75],0,()=>fu(n,"#fbf8f1"));else for(let[r,a]of[[6.1,0],[7,0]])n.in([r,s,i+1.75],a,()=>fu(n,"#fbf8f1"));e("spa")||n.in([8.05,s,i+1.4],0,()=>$x(n,"#fbf8f1",t.accent)),n.in([3.6,s-.03,i+2.25],0,()=>{n.add(se(.3,.095,46,12),"gloss","#ff7a5a",[0,.05,0]);for(let r=0;r<4;r++)n.add(Ht(Array.from({length:13},(a,o)=>[.3+Math.sin(o/12*ti)*.0975,-Math.cos(o/12*ti)*.0975]),8,1.2,.5),"gloss","#ffffff",[0,.05,0],r*(Math.PI/2))}),n.in(this.slots.rug,0,()=>Nn(n,3.3,3,(r,a,o)=>{r.fillStyle="#efe6d8",r.fillRect(0,0,a,o),r.fillStyle="#e0cfb4",r.beginPath(),r.ellipse(a*.35,o*.4,a*.3,o*.26,.5,0,7),r.fill(),r.fillStyle="#cfa57c",r.beginPath(),r.ellipse(a*.68,o*.66,a*.22,o*.2,-.4,0,7),r.fill()})),n.in([2.75,.018,3.35],0,()=>{n.add(ct(ot(Dt(.95,1.3,.3,12)),.07,.02,3),"marble","#ffffff",[0,.36,0],[-Math.PI/2,0,0]),n.add(ct(ot(Dt(.6,.95,.2,10)),.32,.012,3),"marble","#efe6d8",[0,.165,0],[-Math.PI/2,0,0]),n.in([.1,.395,.3],.3,()=>En(n,3,9,.28)),n.in([-.05,.395,-.3],0,()=>Ci(n,.2,"#c98f62","#e6cf9f"))}),e("sofa")||(n.in([1.05,0,2.6],1.2,()=>$i(n,"#f6f1e8")),n.in([1.05,0,4.15],1.9,()=>$i(n,"#f6f1e8"))),n.in([.75,0,.75],0,()=>gn(n,{h:2.2,r:.28,seed:7,n:14,big:.56,potc:"#ffffff"})),n.in([2.75,0,3.35],0,()=>J0(n,2.15,2.6,"#ffdcae",4.6)),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let r=id(n,1.4,"#f6f1e8",!0);n.in([-.52,r,.21],0,()=>ms(n,{h:.44,base:"#d1a65a",on:.8})),n.in([.5,r,.21],0,()=>Ci(n,.2,"#c98f62"))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>{n.add(y(.46,1,.4,.01),"marble","#ffffff",[0,0,.22]),n.in([0,1,.22],.5,()=>fy(n)),n.halo([.9,1.6],"#ffdcae",.3,[0,1.6,.004])}),n.in([5.7,0,2.75],-.55,()=>Jx(n)),e("arcade")||n.in([this.slots.arcade,0,.05],0,()=>gu(n)),e("gym")||n.in([7.1,0,4.2],0,()=>{n.add(ct(ot(Dt(2,.95,.47,14)),.06,.02,3),"marble","#ffffff",[0,.72,0],[-Math.PI/2,0,0]);for(let r of[-.5,.5])n.add($(.2,.69,.14,.012,34),"gold","#d1a65a",[r,0,0]);n.in([0,.75,0],0,()=>Ci(n,.26,"#ffffff","#e6cf9f"));for(let[r,a,o]of[[-.5,.72,Math.PI],[.5,.72,Math.PI],[-.5,-.72,0],[.5,-.72,0]])n.in([r,0,a],o,()=>Z0(n,"#d9b48a","#ffffff"))}),n.in([8.45,0,2.3],0,()=>rr(n,{h:1,r:.18,potc:"#d1a65a"}))}}];function vu(n){let t=(e,i,s)=>{let r=Math.abs(e),a=it.egg(r,i-.09,s,.075,.09,.066);return a=it.or(a,it.egg(r,i-.215,s-.012,.066,.06,.06),.018),a=it.or(a,it.egg(r,i-.198,s-.062,.03,.024,.024),.012),a=it.or(a,it.egg(r-.048,i-.268,s-.005,.024,.024,.014),.008),a=it.or(a,it.cap(r,i,s,[.055,.14,.012],[.1,.075,.045],.026,.024),.012),it.or(a,it.cap(r,i,s,[.045,.03,.03],[.066,.026,.1],.03,.029),.012)};n.add(We("teddy",t,[-.14,-.01,-.08],[.14,.3,.14],.0125),"fur","#b9804a");for(let e of[-1,1])n.add(zt(.0075,10),"gloss",qe,[e*.024,.228,.068]);n.add(zt(.009,10),"gloss",qe,[0,.206,.086]),n.add(se(.055,.009,26,6),"cloth","#d5503f",[0,.163,.006])}function Kx(n){n.add(ne(.005,.7,6),"wood",lt.pine,[0,-.2,0]),n.add(ne(.005,.7,6),"wood",lt.pine,[0,-.2,0],Math.PI/2),n.add($(.002,.2),"matte","#fff",[0,-.2,0]);let t=(e,i,s,r,a,o)=>{n.add($(.0014,s,.0014,2e-4,4),"matte","#ffffff",[e,-.2-s,i]),n.add(zt(r,20),"matte",a,[e,-.2-s-r,i]),o&&n.add(se(r*1.5,r*.13,34,6),"matte",o,[e,-.2-s-r,i],[.35,0,.25],[1,.3,1])};t(.33,0,.16,.055,"#e8b04a","#f6dba0"),t(-.33,0,.24,.045,"#d5603f"),t(0,.33,.12,.042,"#4a90d8"),t(0,-.33,.2,.034,"#8fce8a"),t(0,0,.3,.07,"#ffd34d")}function jx(n){n.add(y(.36,.02,.22,.004),"satin",qe),n.add(y(.35,.03,.21,.003),"pile","#e9c98a",[0,.02,0]),n.add(y(.345,.17,.205,.002,1),"smoke","#6fd3f0",[0,.03,0],void 0,1,{quiet:!0}),n.add(y(.36,.23,.22,.002,1),"glass","#dff4ff",[0,.02,0],void 0,1,{quiet:!0}),n.add(y(.36,.024,.22,.005),"satin",qe,[0,.245,0]),n.add(y(.3,.004,.14,.001,1),"glow","#dff4ff",[0,.242,0]);for(let[t,e,i,s,r]of[[-.08,.13,.03,"#ff8a3c",1],[.06,.1,.05,"#ffc13d",-1],[.1,.16,-.02,"#ff8a3c",-1]])n.add(zt(.02,12),"satin",s,[t,e,i],void 0,[1.4,.9,.55]),n.add(ct(ot([[0,0],[.024,.018],[.024,-.018]]),.004,.001),"satin",s,[t-r*.022,e,i],void 0,[-r,1,1]);for(let t of[-.13,-.11,0,.13])n.add(Qx(.1),"leaf","#4fae5f",[t,.045,-.05],[-1.35,t*9,0])}var Qx=n=>ge((t,e)=>[(t-.5)*.02*Math.sin(Math.PI*Math.min(1,e+.1)),Math.sin(e*5)*.006,e*n],2,8);function ty(n){let e="#f8f6f0";for(let i of[-1,0,1])n.add(y(.022,1.08,.32,.004),"satin",e,[i*(.68/2-.011),0,.17]);for(let i=0;i<4;i++)n.add(y(.68,.022,.32,.004),"satin",e,[0,.03+i*.345,.17]);n.add(y(.68,1.08,.01,.002),"satin","#dfeaf2",[0,0,.012]),["#ffc94d","#e8584a",null,"#4bb39a","#3f86d8",null].forEach((i,s)=>{let[r,a]=[s%2?.165:-.165,.052+Math.floor(s/2)*.345];i?(n.add(y(.29,.25,.27,.014),"cloth",i,[r,a,.185]),n.add(y(.09,.02,.008,.003),"leather","#8a5a34",[r,a+.17,.322])):s===2?n.in([r-.12,a,.15],0,()=>ua(n,.24,9,{h:.27,d:.18})):n.in([r,a,.19],.4,()=>Q0(n,"#e8584a"),1.5)}),n.in([-.17,1.087,.17],.3,()=>Su(n)),n.in([.17,1.087,.17],-.4,()=>Q0(n,"#3f86d8"),1.5)}function Q0(n,t){n.add(y(.07,.026,.13,.011,3),"gloss",t,[0,.012,0]),n.add(y(.058,.026,.06,.012,3),"gloss","#23324d",[0,.034,-.008]),n.add(y(.05,.006,.045,.002),"gloss",t,[0,.057,-.008]);for(let e of[-1,1])for(let i of[-.04,.042])n.add($(.017,.014,.017,.004,16),"rubber",qe,[e*.034+.007,.017,i],[0,0,Math.PI/2])}function Su(n){n.add(y(.12,.12,.08,.012),"satin","#4aa3df",[0,.06,0]),n.add(y(.1,.08,.08,.014),"satin","#dfe5ee",[0,.19,0]);for(let t of[-1,1])n.add($(.012,.006),"glow","#ffd34d",[t*.024,.234,.04],[Math.PI/2,0,0]),n.add(y(.03,.06,.05,.008),"satin","#33506e",[t*.034,0,0]),n.add(y(.026,.09,.03,.01),"satin","#dfe5ee",[t*.077,.085,0]);n.add($(.003,.05),"metal","#aab0bd",[0,.27,0]),n.add(zt(.01,10),"gloss","#e8584a",[0,.325,0])}function ey(n){n.add(y(.8,.36,.42,.014),"wood",lt.birch,[0,.03,0]),n.add(y(.83,.03,.45,.01),"satin","#e8584a",[0,.38,-.2],[-1.05,0,0]),["#ffc94d","#3f86d8","#4bb39a"].forEach((t,e)=>n.add($(.07,.006,.07,.002),"satin",t,[-.22+e*.22,.21,.212],[Math.PI/2,0,0])),n.in([-.2,.36,.02],.5,()=>vu(n),.8),n.add(zt(.11,20),"satin","#ff8a3c",[.1,.42,0]),n.in([.28,.33,0],.4,()=>Su(n),.9)}function ny(n){[["#e8584a",0,0,0],["#ffc94d",.11,0,.02],["#3f86d8",.05,.1,.01],["#4bb39a",-.16,0,.13],["#ffc94d",.02,0,.2]].forEach(([e,i,s,r],a)=>n.add(y(.1,.1,.1,.01),"wood",e,[i,s,r],a*.4))}function iy(n){let t=Array.from({length:30},(i,s)=>{let r=s/30*ti;return[Math.cos(r)*.62*(1+.16*Math.sin(r*2)),Math.sin(r)*.42*(1+.22*Math.cos(r*3))]}),e=i=>t.map(([s,r],a)=>{let[o,c]=[t[(a+29)%30],t[(a+1)%30]],[l,d]=[c[0]-o[0],c[1]-o[1]],h=Math.hypot(l,d);return[s+d/h*i,r-l/h*i]});n.add(ct(ot(e(.095),[e(-.095).reverse()]),.016,.004),"satin","#3a4152",[0,.008,0],[-Math.PI/2,0,0]);for(let i of[.085,-.085])n.add(Tt(e(i).map(([s,r])=>[s,.018,-r]),.006,{closed:!0,seg:5,steps:80}),"satin",i>0?"#e8584a":"#ffffff");n.in([.55,.016,.24],2.6,()=>Q0(n,"#ff8a3c"),1.15),n.in([-.5,.016,-.2],.5,()=>Q0(n,"#3f86d8"),1.15),n.in([.02,0,0],.4,()=>n.add(y(.2,.1,.14,.01),"wood","#ffc94d"))}function sy(n){n.add(y(.11,.022,.5,.01),"satin","#e8584a",[0,.075,0]);for(let t of[-.29,.31])n.add($(.06,.03,.06,.01,24),"rubber","#23262f",[.015,.06,t],[0,0,Math.PI/2]);n.add(Tt([[0,.08,.27],[0,.16,.3],[0,.78,.24]],.014,{seg:8}),"metal","#cfd4de"),n.add(ne(.012,.36,8),"metal","#cfd4de",[0,.78,.24]);for(let t of[-1,1])n.add(ne(.018,.09,10),"rubber","#3f86d8",[t*.16,.78,.24])}function mu(n,t){for(let[e,i]of[[.6,.5],[1.9,.2],[-.6,.1],[.7,-.5],[2.2,1],[-.7,1.05]])n.add(zt(t*.36,12),"satin",qe,[Math.sin(e)*Math.cos(i)*t*.72,t+Math.sin(i)*t*.72,Math.cos(e)*Math.cos(i)*t*.72],void 0,.98)}function ry(n){n.add($(.17,.05,.15,.015),"satin",qe),n.add($(.018,1.5),"satin",qe,[0,.04,0]),n.add(y(.58,.4,.02,.008),"satin","#f7f7f5",[0,1.42,.03]),n.add(ct(ot(Dt(.2,.15,.004,1),[Dt(.18,.13,.004,1)]),.004,.001),"satin","#e8584a",[0,1.56,.043]),n.add(se(.12,.008,34,7),"satin","#ff7a3a",[0,1.48,.17]);for(let t=0;t<12;t++){let e=t/12*ti;n.add(Tt([[Math.cos(e)*.12,1.48,.17+Math.sin(e)*.12],[Math.cos(e+.4)*.085,1.36,.17+Math.sin(e+.4)*.085],[Math.cos(e)*.07,1.27,.17+Math.sin(e)*.07]],.0022,{seg:4}),"matte","#ffffff")}n.add(zt(.115,22),"matte","#e07a35",[.3,.115,.22])}function ay(n){let t=re(128),e=t.getContext("2d");for(let s=0;s<8;s++)for(let r=0;r<8;r++)e.fillStyle=(s+r)%2?"#7a4a2c":"#f0dcb6",e.fillRect(s*16,r*16,16,16);n.add(y(.42,.025,.42,.005),"wood",lt.dark),n.pic(.38,.38,t,[0,.0265,0],[-Math.PI/2,0,0]);let i=me(4);for(let s=0;s<12;s++)n.add(Ht([[0,0],[.014,0],[.007,.015],[.006,.03],[0,.03]],12,1),"satin",s%2?"#f7f1e2":"#2a1a12",[i.in(-3.5,3.5)*.0475,.027,i.in(-3.5,3.5)*.0475])}function oy(n){n.add(Ht([[0,0],[.085,0],[.09,.01],[.075,.12],[.05,.15],[0,.155]],30,1),"chrome","#dfe3ea"),n.add(zt(.013,10),"satin",qe,[0,.165,0]),n.add(Tt([[.07,.05,0],[.12,.09,0],[.135,.125,0]],.012,{seg:7}),"chrome","#dfe3ea"),n.add(Tt([[-.06,.14,0],[-.05,.22,0],[.04,.23,0],[.055,.145,0]],.009,{seg:7}),"satin",qe)}function $i(n,t){for(let e of[-1,1])for(let i of[-1,1])n.add($(.016,.17,.024,.003,14),"wood",lt.walnut,[e*.27,0,i*.25],[i*.14,0,e*-.14]);n.add(We("armch",(e,i,s)=>{let r=Math.abs(e),a=it.box(r,i-.27,s,.7,.2,.68,.07),o=Math.max(Math.abs(Math.hypot(r,s*.96)-.36)-.055,s-.2,i-.62-Math.max(0,-s)*.62,.2-i);return a=it.or(a,o,.05),a},[-.46,.14,-.46],[.46,.92,.4],.024),"cloth",t),n.add(Bt(.56,.14,.56,.3),"cloth",Wt(t,.03),[0,.35,.05]),n.add(Bt(.38,.13,.36,.5),"cloth","#fbf4e6",[0,.48,-.17],[Math.PI/2-.35,0,.1])}function id(n,t,e,i=!1){let r=i?"gloss":"wood";n.add(y(t,.72-.17,.42,.014),r,e,[0,.16,.21]);let a=3;for(let o=0;o<a;o++)n.add(y(t/a-.02,.72-.22,.016,.005),r,Wt(e,i?-.02:.03),[(o-1)*(t/a)*.985,.185,.424],void 0,1,{shift:o*.4}),n.add(y(.09,.009,.014,.004),"gold","#d1a65a",[(o-1)*(t/a),.72-.085,.438]);for(let o of[-1,1])for(let c of[.06,.36])n.add($(.011,.165,.016),"gold","#d1a65a",[o*(t/2-.1),0,c],[0,0,o*-.06]);return .72-.01}function cy(n){n.add(y(.42,.09,.32,.01),"wood",lt.honey),n.add($(.135,.012,.135,.003,44),"gloss","#17181d",[-.05,.09,0]);for(let t of[.06,.085,.11])n.add(se(t,.001,44,5),"satin","#3a3e48",[-.05,.1025,0]);n.add($(.042,.002),"satin","#e8584a",[-.05,.102,0]),n.add(Tt([[.15,.13,-.1],[.14,.125,.02],[.06,.112,.06]],.005,{seg:6}),"chrome","#dfe3ea"),n.add($(.022,.04),"chrome","#dfe3ea",[.15,.09,-.1]);for(let t of[.06,.11])n.add($(.012,.012),"gold","#d1a65a",[.17,.09,t])}function gu(n){let t="#d1a65a";for(let i of[.24,.76])n.add(y(.6,.012,.36,.004),i>.5?"marble":"wood",i>.5?"#ffffff":lt.walnut,[0,i,.22]),n.add(Tt([[-.31,i+.05,.03],[.31,i+.05,.03],[.31,i+.05,.41],[-.31,i+.05,.41],[-.31,i+.05,.03]],.006,{soft:!1,seg:6}),"gold",t);for(let i of[-1,1])for(let s of[.03,.41])n.add($(.009,.84),"gold",t,[i*.31,.05,s]),n.add($(.032,.018,.032,.005,18),"rubber",qe,[i*.31+.009,.032,s],[0,0,Math.PI/2]);let e=(i,s,r,a,o=.24)=>{n.add(Ht([[0,0],[.033,0],[.036,.006],[.036,o*.58],...Sn(.016,o*.62,.02,0,Math.PI/2,4),[.012,o*.75],[.012,o],[0,o]],22,.9),"gloss",a,[i,r,s]),n.add($(.014,.022),"gold",t,[i,r+o-.004,s]),n.add($(.0368,o*.26,.0368,.001),"matte","#f5ecd8",[i,r+o*.18,s])};e(-.2,.14,.772,"#2f6b4a",.28),e(-.1,.12,.772,"#b8642f"),e(.02,.15,.772,"#d8dfe8",.26);for(let i=0;i<3;i++)n.add(Ht([[0,0],[.028,0],[.032,.075],[.029,.075],[.026,.008],[0,.008]],20,.8),"gloss","#e9f3fa",[.12+i%2*.08,.772,.24+Math.floor(i/2)*.08]);e(-.15,.22,.252,"#7a2f3c"),e(-.05,.22,.252,"#2a3a6b"),n.in([.16,.252,.22],.2,()=>En(n,3,21,.18))}function ly(n){n.add(y(1.1,1.12,.34,.008),"brick","#fff",[0,0,.17]),n.add(y(.72,3,.24,.008),"brick","#fff",[0,.02,.12]),n.add(y(1.1+.24,.1,.44,.014),"wood",lt.dark,[0,1.12,.22]),n.add(y(1.1+.12,.07,.62,.014),"concrete","#8f8a84",[0,0,.31]),n.add(ct(ot([[-.31,0],[.31,0],[.31,.42],...Sn(0,.42,.31,0,Math.PI,12).slice(1)]),.012,0),"matte","#17110e",[0,.07,.342]);for(let[i,s,r]of[[-.05,.37,.12],[.08,.4,-.18]])n.add(ne(.035,.4,12),"wood","#6e4326",[i,.12,s],[0,r,0]);n.add(ne(.032,.34,12),"wood","#5b3420",[0,.18,.375],[0,.4,0]);let e=(i,s,r,a,o)=>n.add(ge((c,l)=>[i+(c-.5)*r*Math.sin(Math.PI*Math.min(1,.18+l*.82))*(1-l*.35)+Math.sin(l*5+i*20)*.02*l,.16+l*s,o],6,12),"glow",a,void 0,void 0,1,{quiet:!0});e(0,.34,.26,"#ff6a1f",.356),e(-.1,.22,.16,"#ff8a2a",.36),e(.11,.24,.16,"#ff8a2a",.36),e(0,.2,.13,"#ffd36a",.366),n.halo([1.3,1.1],"#ff8a3a",.42,[0,.36,.4]),n.light("#ff9a4a",3.2,3.2,[0,.42,.75]),n.in([-.42,1.22,.2],0,()=>D0(n,{drop:.3,seed:6})),n.in([.42,1.22,.2],0,()=>dy(n));for(let i of[.12,.2])n.add($(.018,.16+i*.3),"matte","#fbf4e6",[i,1.22,.2]),n.add(zt(.009,8),"glow","#ffd36a",[i,1.395+i*.3,.2],void 0,[.8,1.7,.8]);n.in([0,1.83,.24],0,()=>_n(n,.6,.6,K0.land(),{color:lt.dark,surface:"wood",mat:0})),n.in([.86,0,.3],0,()=>{n.add(Ht([[0,0],[.16,0],[.19,.24],[.178,.24],[.15,.02],[0,.02]],30,.9),"cloth","#b98a52");for(let[i,s,r]of[[-.06,0,.1],[.06,.03,-.12],[0,-.07,.05]])n.add($(.045,.36,.043,.004,14),"wood","#8a5c38",[i,.04,s],[r,0,r])})}function dy(n){n.add(ct(ot([[-.1,0],[.1,0],[.1,.13],...Sn(0,.13,.1,0,Math.PI,12).slice(1)]),.08,.008),"wood",lt.walnut),n.in([0,.125,.041],0,()=>B0(n,.072,"#d1a65a"))}function hy(n){n.add(y(1.5,.05,.78,.01),"boards","#c89058",[0,.68,0]);for(let t of[-1,1])n.add(y(1.5,.045,.28,.01),"boards","#c89058",[0,.4,t*.62]);for(let t of[-1,1]){for(let e of[-1,1])n.add(y(.07,.78,.07,.008),"wood","#a9743f",[t*.55,0,e*.46],[e*-.5,0,0],1,{along:1});n.add(y(.07,.06,1.4,.008),"wood","#a9743f",[t*.55,.35,0])}n.in([.25,.73,0],0,()=>or(n,.13,"#ffffff")),n.add(Ht([[0,0],[.06,0],[.07,.12],[.05,.2],[.055,.23],[0,.23]],24,1),"gloss","#ffd34d",[-.15,.73,.05]);for(let[t,e]of[[-.45,.2],[-.4,-.2],[.55,.18]])n.add($(.09,.01,.1,.004),"gloss","#ffffff",[t,.73,e])}function fy(n){let t=Array.from({length:40},(e,i)=>{let s=i/40*ti;return[Math.cos(s)*(.13+.05*Math.cos(3*s)),.27+Math.sin(2*s)*.13,Math.sin(s)*(.13+.05*Math.cos(3*s))]});n.add(y(.2,.05,.2,.01),"satin",qe),n.add($(.012,.12),"gold","#d1a65a",[0,.04,0]),n.add(Tt(t,.034,{closed:!0,seg:12,steps:120}),"gold","#e3b45c")}var[sd,wu,tc]=[new I,new te,new qt];function Tu(n,t){let[e,i]=[n.getAttribute("position"),n.getAttribute("normal")];n.computeBoundingBox();let s=n.boundingBox.getSize(sd).toArray(),r=t??s.indexOf(Math.max(...s)),a=new Float32Array(e.count*2);for(let o=0;o<e.count;o++){let c=[Math.abs(i.getX(o)),Math.abs(i.getY(o)),Math.abs(i.getZ(o))],l=c[0]>c[1]&&c[0]>c[2]?0:c[1]>=c[2]?1:2,d=[0,1,2].filter(p=>p!==l),h=[e.getX(o),e.getY(o),e.getZ(o)],f=d.includes(r)?r:d[0],u=d.find(p=>p!==f);a[o*2]=h[f]+h[l]*.37,a[o*2+1]=h[u]}return a}var ec=class{constructor(){this.stack=[new we],this.piles=new Map,this.lights=[],this.id=""}tag(t,e){let i=this.id;return this.id=t,e(this),this.id=i,this}get top(){return this.stack.at(-1)}in(t,e,i,s=1){return this.stack.push(this.top.clone().multiply(kl(t,typeof e=="number"?[0,e,0]:e??void 0,s))),i(this),this.stack.pop(),this}add(t,e,i="#ffffff",s,r,a,o={}){let c=typeof e=="string"?Rf(e):e,l=s||r||a?this.top.clone().multiply(kl(s,typeof r=="number"?[0,r,0]:r,a)):this.top,d=this.id+"|"+c.uuid+(o.quiet?"q":"")+(o.sky?"s":""),h=this.piles.get(d);h||this.piles.set(d,h={id:this.id,mat:c,list:[],quiet:o.quiet,sky:o.sky});let f=o.lay?Tu(t,o.along):o.keep||c.name==="picture"||c.name==="screen"||c.name==="halo"?null:Tu(t,o.along);return h.list.push({shape:t,m:l.clone(),color:i,uv:f,shift:o.shift??0}),this}pic(t,e,i,s,r,a={}){return this.add(new li(t,e),i.isMaterial?i:Ie(i,a),"#ffffff",s,r,1,{keep:!0,quiet:!0})}halo(t,e,i,s,r){let[a,o]=Array.isArray(t)?t:[t,t],c=new li(a,o);return this.add(c,uy(),new qt(e).multiplyScalar(i),s,r,1,{keep:!0,quiet:!0})}light(t,e,i,s){let r=new I(...s).applyMatrix4(this.top);return this.lights.push({id:this.id,color:t,power:e,reach:i,p:r}),this}done(){let t=new zn,e=new Map,i=s=>{if(!e.has(s)){let r=new zn;r.name=s,e.set(s,r),t.add(r)}return e.get(s)};for(let{id:s,mat:r,list:a,quiet:o,sky:c}of this.piles.values()){let l=new fn(py(a),r),d=zl.has(r.name)||Vl.has(r.name)||r.name==="screen"||r.name==="picture";l.castShadow=!d&&!o,l.receiveShadow=!zl.has(r.name)&&!Vl.has(r.name)&&r.name!=="screen",r.name==="halo"&&(l.renderOrder=3),(r.name==="glass"||r.name==="smoke")&&(l.renderOrder=2),c&&(l.userData.sky=!0),i(s).add(l)}for(let s of this.lights){let r=new $r(s.color,s.power,s.reach,1.7);r.position.copy(s.p),i(s.id).add(r)}return t}},fr=null;function uy(){return fr||(fr=Ie(Cf(),{add:1}),fr.vertexColors=!0),fr}var Au=()=>{fr?.dispose(),fr=null};function py(n){let[t,e]=[0,0];for(let{shape:h}of n){let f=h.getAttribute("position").count;t+=f,e+=h.index?h.index.count:f}let[i,s,r,a]=[new Float32Array(t*3),new Float32Array(t*3),new Float32Array(t*2),new Float32Array(t*3)],o=t>65535?new Uint32Array(e):new Uint16Array(e),[c,l]=[0,0];for(let{shape:h,m:f,color:u,uv:p,shift:_}of n){let[g,m,M,A]=["position","normal","uv","color"].map(T=>h.getAttribute(T));wu.getNormalMatrix(f),tc.set(u);for(let T=0;T<g.count;T++){sd.fromBufferAttribute(g,T).applyMatrix4(f).toArray(i,(c+T)*3),sd.fromBufferAttribute(m,T).applyMatrix3(wu).normalize().toArray(s,(c+T)*3);let x=(c+T)*2;p?(r[x]=p[T*2]+_,r[x+1]=p[T*2+1]+_*.7):M&&(r[x]=M.getX(T),r[x+1]=M.getY(T));let E=(c+T)*3;a[E]=tc.r*(A?A.getX(T):1),a[E+1]=tc.g*(A?A.getY(T):1),a[E+2]=tc.b*(A?A.getZ(T):1)}let v=f.determinant()<0,b=h.index?h.index.count:g.count;for(let T=0;T<b;T+=3){let[x,E,O]=h.index?[h.index.getX(T),h.index.getX(T+1),h.index.getX(T+2)]:[T,T+1,T+2];o[l++]=x+c,o[l++]=(v?O:E)+c,o[l++]=(v?E:O)+c}c+=g.count}let d=new Mn;return d.setAttribute("position",new ke(i,3)),d.setAttribute("normal",new ke(s,3)),d.setAttribute("uv",new ke(r,2)),d.setAttribute("color",new ke(a,3)),d.setIndex(new ke(o,1)),d}var Eu="#14161c",Fn=Math.PI*2;function my(n,t){let e=re(256,360),i=e.getContext("2d"),s=(r,a)=>{let o=i.createLinearGradient(0,0,0,360);o.addColorStop(0,r),o.addColorStop(1,a),i.fillStyle=o,i.fillRect(0,0,256,360)};if(n===0){s(Wt(t.accent,.06),Wt(t.accent,-.2)),i.strokeStyle="rgba(255,255,255,.16)",i.lineWidth=16;for(let r=0;r<9;r++)i.beginPath(),i.moveTo(-60+r*60,380),i.lineTo(60+r*60,-20),i.stroke();t.img.crest?i.drawImage(t.img.crest,38,70,180,180):Sa(i,128,160,78,"#ffffff"),Re(i,"ALL IN",128,306,46,"#fff")}else if(n===1){s("#ffb45a","#e4483f"),i.fillStyle="#ffe9b0",i.beginPath(),i.arc(128,150,74,0,7),i.fill(),i.fillStyle="#2b1b36",i.save(),i.translate(128,158),i.rotate(-.42),i.beginPath(),i.moveTo(-74,14),i.lineTo(-66,-12),i.lineTo(-34,-16),i.lineTo(-14,-38),i.lineTo(26,-38),i.lineTo(46,-14),i.lineTo(74,-6),i.lineTo(76,16),i.fill();for(let r of[-44,44])i.beginPath(),i.arc(r,18,16,0,7),i.fill();i.restore(),i.beginPath(),i.moveTo(0,360),i.lineTo(0,290),i.lineTo(70,262),i.lineTo(150,300),i.lineTo(256,250),i.lineTo(256,360),i.fill(),Re(i,"FLY",128,330,44,"#ffb45a")}else if(n===2){s("#f3ecdd","#e6dcc7"),i.strokeStyle="#26324f",i.lineWidth=6;for(let r=0;r<5;r++)i.beginPath(),i.ellipse(128,176,104-r*20,62-r*12,0,0,7),i.stroke();Sa(i,128,82,30,"#e4583f"),Re(i,"WORLDS",128,294,40,"#26324f"),i.fillStyle="#e4583f",i.fillRect(48,322,160,8)}else{s("#1c2a4e","#101a33");for(let r=0;r<6;r++)i.fillStyle=["#ff6a3a","#ffa63d","#ffd75c","#5ad1c8","#3f8fe8","#8b6cf0"][r],i.fillRect(28,70+r*24,200,13);Sa(i,178,142,46,"#ffffff"),Re(i,"BOOST",128,288,48,"#fff")}return e}function Sa(n,t,e,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(3,i*.1),n.beginPath(),n.arc(t,e,i,0,7),n.stroke(),n.beginPath();for(let r=0;r<6;r++){let a=r/6*Fn+.5,[o,c]=[t+Math.cos(a)*i*.42,e+Math.sin(a)*i*.42];n[r?"lineTo":"moveTo"](o,c)}n.closePath();for(let r=0;r<6;r++){let a=r/6*Fn+.5;n.moveTo(t+Math.cos(a)*i*.42,e+Math.sin(a)*i*.42),n.lineTo(t+Math.cos(a)*i,e+Math.sin(a)*i)}n.stroke(),n.restore()}function Ru(n,t){let e=[[-.27,.13,.5,.7],[.26,.23,.4,.56],[.24,-.31,.32,.45],[-.3,-.42,.42,.3]],i=["#1c1f27","#f2ede2","#1c1f27","#c79a4e"];e.forEach(([s,r,a,o],c)=>{n.in([s,r,0],0,()=>{let l=my(c,t);if(c===3){let d=re(420,300),h=d.getContext("2d");h.fillStyle="#1c2a4e",h.fillRect(0,0,420,300);for(let f=0;f<6;f++)h.fillStyle=["#ff6a3a","#ffa63d","#ffd75c","#5ad1c8","#3f8fe8","#8b6cf0"][f],h.fillRect(40,48+f*24,340,13);Sa(h,290,118,62,"#fff"),Re(h,"BOOST",150,244,56,"#fff"),l=d}_n(n,a,o,l,{color:i[c],mat:c===1?.03:0,border:.018})})})}function Cu(n,t,e=1){let i=(s,r=30,a=0)=>Array.from({length:r},(o,c)=>[a+Math.cos(c/r*Fn)*s,Math.sin(c/r*Fn)*s,.03]);n.in([0,0,0],0,()=>{pa(n,[{pts:i(.17),closed:!0}],t.accent);let s=Array.from({length:6},(r,a)=>[Math.cos(a/6*Fn+.5)*.075,Math.sin(a/6*Fn+.5)*.075,.03]);pa(n,[{pts:[...s,s[0]].map(r=>r)}],t.accent,.006);for(let r of s)pa(n,[{pts:[r,[r[0]*2.15,r[1]*2.15,.03]]}],t.accent,.006);for(let[r,a]of[[.11,.34],[0,.5],[-.11,.3]])pa(n,[{pts:[[-.24,r,.03],[-.24-a*.5,r+.015,.03],[-.24-a,r-.01,.03]]}],"#ff8a4a");for(let[r,a]of[[-.12,.13],[.13,-.12],[-.5,0]])n.add(ne(.004,.03,6),"satin","#cfd4de",[r,a,.014],Math.PI/2);n.halo([1.5,1.05],tn(t.accent),.55,[.02,0,.004]),n.halo([1.05,.6],"#ff8a4a",.3,[-.46,0,.005])},e)}function Pu(n,t=1.7,e,{color:i,level:s=0}={}){let r=i??Qn(e.accent,.44,.5),a=s>2?"leather":"cloth",o=.88;for(let h of[-1,1])for(let f of[-1,1])n.add($(.022,.12,.028,.003,14),"wood",lt.walnut,[h*(t/2-.12),0,f*(o/2-.1)],[f*.08,0,h*-.08]);n.add(y(t-.06,.16,o-.06,.03,3),a,Wt(r,-.05),[0,.11,0]);let c=t>2?3:2,l=(t-.34)/c;for(let h=0;h<c;h++){let f=-t/2+.17+l*(h+.5);n.add(Bt(l-.008,.19,o-.24,.24),a,r,[f,.245,.09]),n.add(Bt(l-.012,.19,.46,.38),a,Wt(r,.02),[f,.61,-.25],[Math.PI/2-.22,0,0]),n.add(ne(.006,l-.09,6),a,Wt(r,-.1),[f,.35,.405])}n.add(y(t-.1,.62,.16,.06,5),a,Wt(r,-.02),[0,.17,-o/2+.09],[-.06,0,0]);for(let h of[-1,1])n.add(y(.18,.46,o-.02,.07,5),a,Wt(r,-.01),[h*(t/2-.09),.13,0]);n.add(Bt(.4,.15,.4,.6),"cloth","#f1c34f",[-t/2+.38,.47,-.05],[Math.PI/2-.4,.3,.2]),n.add(Bt(.36,.14,.36,.6),"cloth","#f4eee2",[t/2-.36,.45,-.02],[Math.PI/2-.45,-.25,-.15]);let d=t/2-.09;n.add(ge((h,f)=>{let u=f*2-1,[p,_]=Math.abs(u)<.32?[u*.32,.607]:[Math.sign(u)*(.104+.004*Math.sin(h*20)),.6-(Math.abs(u)-.32)*.5];return[d+p,_+.003*Math.sin(h*30),(h-.5)*.44+.08+.01*Math.sin(f*9)]},18,24),"sheet",Ae("#f3ead8",e.accent,.12))}var rd=n=>{let t=parseInt(n.slice(1),16);return[t>>16,t>>8&255,t&255].map(e=>Math.pow(e/255,2.2))};function gy(n){let t=(o,c,l)=>{let d=Math.abs(o),h=it.cap(d,c,l,[0,.13,-.075],[0,.29,.02],.1,.084);h=it.or(h,it.egg(d-.068,c-.1,l+.045,.062,.092,.1),.03),h=it.or(h,it.egg(d,c-.24,l-.045,.072,.095,.07),.04),h=it.or(h,it.cap(d,c,l,[0,.3,.03],[0,.4,.06],.07,.066),.03);let f=it.egg(d,c-.44,l-.068,.087,.079,.082);return f=it.or(f,it.egg(d-.045,c-.415,l-.085,.048,.044,.05),.03),f=it.or(f,it.cap(d,c,l,[0,.412,.13],[0,.406,.176],.038,.027),.028),f=it.or(f,it.cap(d,c,l,[.049,.494,.055],[.066,.568,.05],.031,.007),.012),h=it.or(h,f,.025),h=it.or(h,it.cap(d,c,l,[.047,.22,.06],[.05,.035,.092],.035,.0255),.022),h=it.or(h,it.egg(d-.051,c-.02,l-.108,.031,.022,.04),.012),h=it.or(h,it.cap(d,c,l,[.1,.028,-.02],[.105,.022,.065],.03,.026),.014),h=it.or(h,it.cap(o,c,l,[0,.1,-.16],[.01,.2,-.222],.034,.042),.02),h=it.or(h,it.cap(o,c,l,[.01,.2,-.222],[.02,.285,-.19],.042,.043),.02),h=it.or(h,it.cap(o,c,l,[.02,.285,-.19],[.025,.285,-.13],.043,.03),.02),h},[e,i,s]=[rd("#e39a4c"),rd("#fff3df"),rd("#c57a35")],r=(o,c,l)=>{let d=Math.min(1,Math.max(0,(l-o)/(c-o)));return d*d*(3-2*d)},a=(o,c,l,d,h,f)=>{let u=Math.abs(o),p=0;p=Math.max(p,r(.03,.055,l-.02)*r(.075,.035,u)*r(.36,.31,c)*r(.1,.16,c)*r(-.1,.4,f)),p=Math.max(p,r(.115,.15,l)*r(.455,.43,c)*r(.36,.37,c)),p=Math.max(p,r(.445,.41,c)*r(.365,.385,c)*r(.05,.1,l)),p=Math.max(p,r(.05,.03,c)),p=Math.max(p,Math.max(0,1-Math.hypot((u-.034)/.014,(c-.482)/.011,(l-.13)/.03))>.1?1:0),p=Math.max(p,r(-.2,-.7,h)*.8*r(.06,.1,c)),p=Math.max(p,r(-.17,-.13,l)*r(.24,.27,c)*r(0,-.05,l));let _=r(.5,.53,c)*r(.2,.7,f);return e.map((m,M)=>m+(s[M]-m)*(r(.36,.25,c)*r(.02,-.12,l)*.7+.1)).map((m,M)=>(m+(i[M]-m)*p)*(1-_*.35))};return We(`dog${n}`,t,[-.15,-.01,-.28],[.15,.6,.22],n,a)}function Iu(n,t,{cell:e=.0085,bed:i=!0}={}){if(i){let s=Qn(t.accent,.4,.55);n.add(se(.36,.085,46,12),"pile",s,[0,.085,0],void 0,[1,1,.86]),n.add(Bt(.66,.1,.56,.4),"pile","#efe6d6",[0,.01,0])}n.in([0,i?.105:0,i?-.02:0],0,()=>{n.add(gy(e),"fur");for(let s of[-1,1])n.add(zt(.0115,14),"gloss","#17110d",[s*.0365,.452,.1385]),n.add(zt(.0032,8),"dim","#ffffff",[s*.0365+.004,.4565,.1485]);n.add(zt(.0135,12),"gloss","#1a1412",[0,.417,.2],void 0,[1.15,.85,.8]),n.add(Tt([[-.018,.394,.186],[-.008,.389,.198],[0,.394,.203],[.008,.389,.198],[.018,.394,.186]],.0022,{seg:5}),"matte","#4a2a1c"),n.add(Bt(.02,.008,.028,.2,3),"gloss","#f0788a",[0,.376,.192],[.9,0,0]),n.add(se(.079,.0095,34,8),"leather",t.accent,[0,.338,.042],[.42,0,0],[1,1,.98]),n.add($(.014,.004,.014,.001,18),"gold","#e3b04e",[0,.29,.122],[Math.PI/2+.2,0,0])})}function Lu(n,t){n.add(Ht([[0,0],[.1,0],[.085,.055],[.078,.055],[.07,.03],[0,.026]],30),"gloss",t.accent),n.add($(.07,.014,.05),"matte","#8a5a34",[0,.026,0]),n.in([.2,.02,.05],.5,()=>{n.add(ne(.011,.1,10),"matte","#f3ead8");for(let e of[-1,1])for(let i of[-1,1])n.add(zt(.0165,10),"matte","#f3ead8",[e*.052,0,i*.011])})}function Du(n,t){let i=[[-.36,0],[.33,0],[.33,.88],[.42,.96],[.4,1.02],[.15,1.1],[.05,1.5],[.24,1.56],[.24,1.78],[.18,1.82],[-.36,1.82]],s=re(256,512),r=s.getContext("2d");r.fillStyle=t.accent,r.fillRect(0,0,256,512),r.fillStyle="#ffd34d",r.beginPath(),r.moveTo(256,512),r.lineTo(256,250),r.lineTo(0,470),r.lineTo(0,512),r.fill(),r.fillStyle="#ff6a3a",r.beginPath(),r.moveTo(256,250),r.lineTo(256,200),r.lineTo(0,420),r.lineTo(0,470),r.fill(),Sa(r,118,150,62,"#fff");let a=Ie(s,{gloss:!0});for(let f of[-1,1]){n.add(ct(ot(i),.028,.008),"satin",Wt(t.accent,-.16),[f*(.68/2-.014),0,0],[0,-Math.PI/2,0]);let u=ct(ot(i.map(([m,M])=>[m*.965,.03+M*.968])),.002,0),p=u.getAttribute("position"),_=new Float32Array(p.count*2);for(let m=0;m<p.count;m++)_[m*2]=(p.getX(m)+.38)/.8,_[m*2+1]=p.getY(m)/1.84;let g=sr(Array.from(p.array),Array.from(u.getAttribute("normal").array),Array.from(_),Array.from({length:p.count},(m,M)=>M));n.add(g,a,"#fff",[f*(.68/2+.0012),0,0],[0,-Math.PI/2,0],1,{keep:!0})}let o=.68-.056,c=(f,u,p,_,g,m="satin")=>{let M=Math.hypot(p-f,_-u);n.add(y(o,.02,M,.003),m,g,[0,(f+p)/2-.01,(u+_)/2],[Math.atan2(-(p-f),_-u),0,0])};n.add(y(o,1.8,.36,.004),"satin","#171a22",[0,.01,-.17]),n.add(y(o,.86,.6,.004),"satin","#171a22",[0,.01,-.02]),n.add(y(o,.86,.02,.004),"satin","#1d212b",[0,.02,.3]),n.add(y(.3,.36,.014,.006),"metal","#5a5f6b",[0,.22,.312]);for(let f of[-1,1])n.add(y(.075,.1,.014,.004),"satin",Eu,[f*.065,.42,.32]),n.add(y(.03,.045,.006,.002,1),"glow","#ff5a3a",[f*.065,.445,.329]);c(.9,.34,1,.41,Wt(t.accent,-.1)),n.in([0,1.045,.275],[.31,0,0],()=>{n.add(y(o,.03,.27,.004),"gloss","#262b38",[0,-.03,0]);for(let[f,u]of[[-.2,"#ff4b43"],[.09,"#ffd34d"]]){n.add($(.024,.006,.02,.002,20),"satin",Eu,[f,0,.01]),n.add($(.006,.075),"chrome","#dfe3ea",[f,0,.01],[.1,0,.1]),n.add(zt(.021,16),"gloss",u,[f-.008,.088,.02]);for(let p=0;p<4;p++)n.add($(.0135,.012,.0125,.004,18),"gloss",p%2?"#4bbf73":t.neon,[f+.07+p%2*.042,0,-.018+Math.floor(p/2)*.046])}}),n.in([0,1.3,.095],[-.245,0,0],()=>{n.add(y(o,.44,.02,.003),"gloss","#0c0e14",[0,-.21,-.012]),n.pic(.47,.35,t.img.screen?Ie(t.img.screenAt(1.34),{lit:1.05}):re(4),[0,.005,0]),n.add(ct(ot(Dt(.51,.39,.02),[Dt(.468,.348,.012)]),.012,.003),"satin","#23283a",[0,.005,.002])});let l=re(512,160),d=l.getContext("2d"),h=d.createLinearGradient(0,0,512,0);h.addColorStop(0,"#ff5a3a"),h.addColorStop(.5,"#ffc13d"),h.addColorStop(1,"#ff5a3a"),d.fillStyle=h,d.fillRect(0,0,512,160),Re(d,"TURBO GOAL",256,86,74,"#1a1030",{max:480}),n.pic(o-.02,.19,l,[0,1.67,.243],0,{lit:1.35}),n.add(y(o,.02,.24,.003),"satin","#171a22",[0,1.79,.11]),n.add(y(o,.02,.2,.003),"satin","#171a22",[0,1.535,.14]),n.add(y(o*.8,.006,.02,.002,1),"glow","#ffe2b0",[0,1.53,.16]),n.halo([1.1,.5],"#ffb54a",.28,[0,1.68,.26]),n.light("#7fc0ff",.45,1.4,[0,1.25,.5])}function Nu(n,t){n.add(y(1.8,.022,1.5,.01),"rubber","#23262f"),n.add(y(1.7,.003,.03,.001,1),"satin",t.accent,[0,.022,.68]),n.add(y(1.7,.003,.03,.001,1),"satin",t.accent,[0,.022,-.68]);let e=(s,r,a)=>{n.add(Ht([[.026,-r/2],[s-.008,-r/2],[s,-r/2+.008],[s,r/2-.008],[s-.008,r/2],[s*.8,r/2],[s*.77,r/2-.007],[s*.4,r/2-.007],[s*.36,r/2],[.026,r/2]],34),"rubber",a,void 0,[0,0,-Math.PI/2])},i=.022;for(let s of[-1,1]){n.add(y(.06,1.2,.06,.006),"satin","#2c313d",[s*.52,i,-.42]),n.add(y(.06,.05,.62,.008),"satin","#2c313d",[s*.52,i,-.36]);for(let r=0;r<9;r++)n.add($(.007,.003,.007,5e-4,10),"matte","#0c0d11",[s*.52,i+.35+r*.09,-.389],[Math.PI/2,0,0]);n.add(Tt([[s*.52,i+1,-.39],[s*.52,i+.98,-.33],[s*.52,i+1.03,-.3]],.013,{seg:7}),"metal",t.accent)}n.add(y(1.04,.05,.05,.008),"satin","#2c313d",[0,i+.16,-.44]),n.in([0,i+1.025,-.34],0,()=>{n.add(ne(.0145,1.72,14),"chrome","#d8dce4");for(let s of[-1,1])n.in([s*.66,0,0],0,()=>e(.225,.045,"#d8392f")),n.in([s*.705,0,0],0,()=>e(.19,.035,"#2f6fd8")),n.in([s*.74,0,0],0,()=>e(.14,.03,"#f0b732")),n.add($(.026,.03,.026,.004,18),"chrome","#d8dce4",[s*.765,0,0],[0,0,Math.PI/2])}),n.add(Bt(.3,.085,1,.1),"leather",t.accent,[0,i+.4,.1]),n.add(y(.07,.05,1,.008),"satin","#2c313d",[0,i+.36,.1]);for(let s of[-.3,.5])n.add(y(.06,.36,.06,.006),"satin","#2c313d",[0,i,s]),n.add(y(.44,.045,.06,.008),"satin","#2c313d",[0,i,s]);for(let[s,r,a,o]of[[.66,.3,.085,"#f0b732"],[.68,.55,.07,"#d8392f"]])n.add(Ht([[0,0],[a*.6,0],[a,a*.8],[a*.7,a*1.55],[0,a*1.75]],26,1.3),"satin",o,[s,i,r]),n.add(Tt([[s-a*.62,i+a*1.35,r],[s-a*.62,i+a*2.25,r],[s+a*.62,i+a*2.25,r],[s+a*.62,i+a*1.35,r]],.012,{soft:!1,seg:8}),"metal","#40454f");n.in([-.62,i,.3],1.2,()=>{for(let s of[0,1])n.in([0,.052,s*.17],0,()=>{n.add(ne(.013,.2,10),"chrome","#d8dce4");for(let r of[-1,1])n.add($(.052,.07,.052,.01,6),"rubber","#2b2f3a",[r*.1-.035,0,0],[0,0,-Math.PI/2])})}),n.add(Ht([[0,0],[.036,0],[.038,.01],[.038,.15],[.02,.18],[.02,.2],[0,.2]],20,.9),"gloss",t.neon,[-.72,i,-.1])}function Uu(n,t,e,i=!1){let s=i?56:22;if(t==="others"){n.add(y(.13,.03,.085,.006),"wood",lt.dark),n.add(y(.105,.012,.012,.002),"gold","#d8a94a",[0,.009,.0425]),n.add(ct(ot([[-.045,0],[.045,0],[.056,.13],[.018,.21],[-.035,.16]]),.026,.006),"chrome","#cd8f5e",[0,.03,0]),n.add(ct(ot([[-.03,.03],[.03,.03],[.038,.115],[.012,.165],[-.022,.132]]),.03,.003),"gold","#f0b98a",[0,.032,0]);return}if(t==="regionals"){n.add($(.06,.045,.054,.006,s),"satin","#1a1d26"),n.add($(.05,.012,.045,.004,s),"metal","#d5dae4",[0,.045,0]),n.add(Ht([[0,.055],[.014,.055],[.011,.085],[.02,.1],[.011,.112],[.03,.135],[.062,.17],[.075,.215],[.08,.255],[.084,.262],[.078,.262],[.072,.215],[.04,.155],[0,.14]],s,.9),"chrome","#e4e8f0");for(let a of[-1,1])n.add(Tt([[a*.076,.245,0],[a*.112,.25,0],[a*.12,.2,0],[a*.09,.165,0],[a*.056,.165,0]],.0065,{seg:8}),"chrome","#e4e8f0");n.add(ct(ot(_y(.022,.01)),.006,.002),"gold","#f1c04e",[0,.205,.0745],[-.18,0,0]);return}if(t==="majors"){n.add($(.062,.04,.056,.006,s),"satin","#12141b"),n.add($(.048,.014,.04,.004,s),"chrome",e.accent,[0,.04,0]);for(let a=0;a<3;a++)n.in([0,.052,0],a/3*Fn+.5,()=>{n.add(bu([[.028,0],[.018,.06],[.05,.13],[.074,.19],[.05,.285]],[.02,.022,.036,.034,.003],.01),"chrome",Ae(e.accent,"#dfe8ff",.45))});n.add(zt(.045,i?30:16),"gold","#f3c04c",[0,.2,0]),n.add(se(.046,.003,s,6),"chrome","#fff1c8",[0,.2,0],[.4,0,.3]);return}n.add($(.07,.022,.066,.005,s),"satin","#12141b"),n.add($(.058,.03,.05,.005,s),"satin","#1c2030",[0,.022,0]),n.add(se(.054,.004,s,6),"gold","#ffd36a",[0,.052,0]),n.add(Ht([[0,.052],[.032,.052],[.018,.075],[.014,.1],[0,.1]],s,1),"gold","#f5bf45");for(let a=0;a<4;a++)n.in([0,.07,0],a/4*Fn+.4,()=>n.add(bu([[.012,0],[.032,.05],[.074,.12],[.086,.19],[.06,.262]],[.018,.018,.026,.028,.01],.011),"gold",a%2?"#ffd062":"#eeae33"));n.add(zt(.066,i?36:18),"gold","#ffe0a0",[0,.265,0]);let r=Tt(Array.from({length:24},(a,o)=>[Math.cos(o/24*Fn)*.0665,0,Math.sin(o/24*Fn)*.0665]),.0028,{closed:!0,seg:6});for(let a of[[0,0,0],[1.05,0,0],[-1.05,0,0],[0,0,Math.PI/2]])n.add(r,"gold","#a8741c",[0,.265,0],a)}function _y(n,t,e=5){return Array.from({length:e*2},(i,s)=>[Math.sin(s/e*Math.PI)*(s%2?t:n),Math.cos(s/e*Math.PI)*(s%2?t:n)])}function bu(n,t,e){let s=(r,a)=>{let o=a*(r.length-1),c=Math.min(r.length-2,Math.floor(o)),l=o-c,d=f=>r[Math.min(r.length-1,Math.max(0,f))],h=(f,u,p,_)=>.5*(2*u+(p-f)*l+(2*f-5*u+4*p-_)*l*l+(3*u-f-3*p+_)*l*l*l);return typeof r[0]=="number"?h(d(c-1),d(c),d(c+1),d(c+2)):[0,1].map(f=>h(d(c-1)[f],d(c)[f],d(c+1)[f],d(c+2)[f]))};return ge((r,a)=>{let[o,c]=s(n,a),l=Math.max(.001,s(t,a)),d=r*Fn,h=e*(1-a*.55);return[o+Math.cos(d)*h*.5,c,Math.sin(d)*l*.5]},14,16)}var Fu=(n,t)=>{let e=[];for(let i of["worlds","majors","regionals","others"])for(let s=0;s<(n[i]??0)&&e.length<t;s++)e.push(i);return e};function Ou(n,t,e){let[i,s,r]=[.95,2.02,.38],a=lt.dark;n.in([0,0,r/2],0,()=>{n.add(y(i,.46,r,.008),"wood",a);for(let h of[-1,1])n.add(y(i/2-.02,.38,.016,.006),"wood",Wt(a,.04),[h*(i/4),.05,r/2+.002]),n.add(y(.012,.12,.016,.004),"gold","#d8a94a",[h*.035,.2,r/2+.018]),n.add(y(.03,s-.5,r,.004),"wood",a,[h*(i/2-.015),.46,0]);n.add(y(i+.03,.05,r+.03,.01),"wood",a,[0,s-.05,0]),n.add(y(i-.04,s-.5,.012,.002),"satin","#1a2036",[0,.46,-r/2+.008]),n.halo([i*.95,1.5],"#ffcf8a",.4,[0,1.25,-r/2+.018]),n.add(y(i-.07,.008,.012,.002,1),"glow","#ffdfae",[0,s-.062,r/2-.04]);let o=Fu(e,11),c=[[.47,3],[.985,4],[1.47,4]],l=[1,2,0],d=0;for(let h of l){let[f,u]=c[h];h&&n.add(y(i-.06,.01,r-.06,.002,1),"glass","#dff0ff",[0,f-.011,0]),h&&n.add(y(i-.06,.005,.005,.001,1),"glow","#ffdfae",[0,f-.018,r/2-.05]);let p=o.slice(d,d+u);d+=u;let _=p[0]==="worlds"?1.45:p[0]==="majors"?1.4:1.25;if(p.forEach((g,m)=>n.in([(m-(p.length-1)/2)*((i-.12)/Math.max(p.length,3)),f,.02],0,()=>Uu(n,g,t),Math.min(_,p.length>3?1.1:1.45))),!p.length)for(let g of[-.22,.22])n.add($(.07,.03,.065,.004),"satin","#2a3252",[g,f,0])}n.add(y(i-.06,s-.53,.006,.001,1),"glass","#dff0ff",[0,.47,r/2-.004],void 0,1,{quiet:!0}),n.add(y(.012,s-.53,.012,.002),"gold","#d8a94a",[0,.47,r/2-.002]),n.light("#ffd9a0",1.1,2,[0,1.3,.4])})}function Bu(n,t,e,i,s=5){let r=Fu(i,s);return r.forEach((a,o)=>n.in([(o-(r.length-1)/2)*Math.min(.24,t/r.length),0,0],0,()=>Uu(n,a,e),a==="worlds"?1.25:1.1)),r.length}function ku(n,t){let[e,i]=[.88,.78];for(let r=0;r<40;r++){let a=r/40*Fn;n.add(y(.128,i-.06,.03,.006),"wood",Ae(lt.honey,lt.walnut,r*7%5/8),[Math.sin(a)*e,.02,Math.cos(a)*e],a,1,{along:1,shift:r*.13})}for(let r of[.16,.56])n.add(se(e+.02,.011,60,7),"metal","#40454f",[0,r,0]);n.add(Ht([[e+.05,i-.03],...Sn(e-.03,i-.01,.085,0,Math.PI,9),[e-.12,i-.02],[e-.13,i-.14]],64,1),"gloss","#f3f4f6"),n.add(Ht([[0,.2],[e-.2,.2],[e-.12,i-.08]],50,1),"satin","#dfe9ee"),n.add($(e-.12,.01,e-.12,.001,60),"water","#39c5cf",[0,i-.12,0]),n.add($(e-.13,.002,e-.13,5e-4,60),"dim","#1f9aa8",[0,i-.109,0],void 0,1,{quiet:!0});let s=me(5);for(let r=0;r<90;r++){let a=s.in(0,Fn),o=Math.sqrt(s())*(e-.18),c=s.in(.008,.026);n.add(zt(c,8),"satin","#f4feff",[Math.cos(a)*o,i-.107,Math.sin(a)*o],void 0,[1,.55,1])}for(let r=0;r<6;r++)n.halo(.3,t.neon,.7,[Math.cos(r)*.5,i-.1,Math.sin(r)*.5],[-Math.PI/2,0,0]);n.in([.25,0,e+.27],0,()=>{n.add(y(.7,.2,.42,.012),"wood",lt.honey),n.add(y(.7,.4,.21,.012),"wood",lt.honey,[0,0,-.105]);for(let r=0;r<3;r++)n.add(Bt(.3,.055,.17,.1),"pile",r===1?t.accent:"#fbfaf6",[-.12,.4+r*.05,-.1])});for(let r of[-.08,.05])n.add(Ht([[0,0],[.026,0],[.024,.004],[.004,.008],[.004,.06],[.026,.09],[.03,.13],[.028,.13],[.022,.09],[0,.07]],20,1),"gloss","#f2d9a0",[r-.55,i+.05,.64])}var zu=21,xy="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",yy={blending:Oo,blendSrc:ds,blendDst:ds,blendSrcAlpha:ds,blendDstAlpha:ds},nc=(n,t,e={blending:Ai})=>new Gn({vertexShader:xy,fragmentShader:`varying vec2 v;
${n}`,uniforms:t,depthTest:!1,depthWrite:!1,transparent:!0,...e}),ur=(n,t)=>{let[e,i]=[1,0];for(let s=n;s>0;s=Math.floor(s/t))i+=(e/=t)*(s%t);return i};function My(n,t){let e=new ks,i=(a,o,c,l,d,h)=>{let f=new fn(new In(a,o,c),new Pn({color:new qt(d).multiplyScalar(h),side:sn}));h!==void 0&&l&&f.position.set(...l),f.material.side=l?0:sn,e.add(f)};i(20,12,20,null,t.air??"#8b8f9c",.55),i(9,.2,5,[2,5.8,1],"#ffffff",5),i(.2,5,5,[9.8,1,3],t.warm??"#ffe2bd",5),i(6,4,.2,[-3,1.5,9.8],"#dfe8ff",3.6),i(1.4,7,.2,[4.5,.5,9.8],"#ffffff",4.5),i(8,.5,.2,[0,-2.4,9.8],"#ffffff",1.6),i(.2,4,7,[-9.8,1,0],t.cool??"#a9c4ff",4),i(20,.2,20,[0,-5.9,0],t.floor??"#6b5a4c",.6);let s=new tr(n),r=s.fromScene(e,.03);return s.dispose(),e.traverse(a=>(a.geometry?.dispose(),a.material?.dispose())),r}var ic=class{constructor(t,{lite:e=!1,samples:i,keep:s=!1}={}){this.lite=e,this.renderer=new b0({canvas:t,alpha:!0,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:s,powerPreference:"high-performance"});let r=this.renderer;r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=cs,r.shadowMap.autoUpdate=!0,r.autoClear=!1,bf(Math.min(e?4:8,r.capabilities.getMaxAnisotropy())),this.samples=i??(e?20:48),this.scene=new ks,this.camera=new hn(zu,1,1,90);let a=e?1024:2048;[this.sun,this.sky]=[0,1].map(()=>{let d=new Zr("#fff",1);return d.castShadow=!0,d.shadow.mapSize.set(a,a),d.shadow.bias=-6e-4,d.shadow.normalBias=.016,this.scene.add(d,d.target),d}),this.fill=new Ys("#fff","#fff",0),this.scene.add(this.fill),this.bounce=new Ys("#fff","#fff",0),this.scene.add(this.bounce),this.roof=new fn(new In(1,.1,1),new Pn({colorWrite:!1,depthWrite:!1})),this.roof.castShadow=!0,this.roof.visible=!1;let o=this.roof.geometry.index.count;this.roof.onBeforeShadow=(d,h,f,u,p)=>p.setDrawRange(0,u===this.sun.shadow.camera?o:0),this.scene.add(this.roof);let c=r.extensions.has("EXT_color_buffer_float")&&r.extensions.has("EXT_float_blend")&&r.extensions.has("OES_texture_float_linear"),l=(d,h,f)=>new yn(4,4,{type:d,samples:h,depthBuffer:f,minFilter:nn,magFilter:nn,generateMipmaps:!1});this.shot=l(un,0,!0),this.live=l(un,e?2:4,!0),this.sum=l(c?An:un,0,!1),this.blur=[0,1,2,3].map(()=>l(un,0,!1)),this.quad=new fn(new li(2,2)),this.quad.frustumCulled=!1,this.flat=new os(-1,1,1,-1,0,1),this.passes={add:nc(`uniform sampler2D t; uniform vec2 px; float top(vec4 c){ return max(c.r, max(c.g, c.b)); } bool bad(vec4 c){ return isnan(c.r + c.g + c.b) || isinf(c.r + c.g + c.b); }
        void main(){ vec4 c = texture2D(t, v); vec4 s = vec4(0.); float m = 0.; float n = 0.;
          for (int i = 0; i < 4; i++) { vec2 d = i < 2 ? vec2(float(i) * 2. - 1., 0.) : vec2(0., float(i) * 2. - 5.); vec4 q = texture2D(t, v + d * px); if (bad(q)) continue; s += q; n += 1.; m = max(m, top(q)); }
          if (bad(c) || top(c) > m * 3. + .25) c = s / max(n, 1.);
          gl_FragColor = vec4(min(c.rgb, vec3(14.)), min(c.a, 1.)); }`,{t:{value:null},px:{value:new ut}},yy),bright:nc("uniform sampler2D t; uniform sampler2D o; uniform float n; uniform float k; uniform vec2 px; void main(){ vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.) * px; vec3 c = mix(texture2D(o, v + d).rgb, texture2D(t, v + d).rgb / n, k); float l = max(c.r, max(c.g, c.b)); s += min(c, vec3(6.)) * smoothstep(1.1, 2.4, l); } gl_FragColor = vec4(s / 4., 1.); }",{t:{value:null},o:{value:null},n:{value:1},k:{value:1},px:{value:new ut}}),blur:nc("uniform sampler2D t; uniform vec2 d; void main(){ vec3 s = texture2D(t, v).rgb * .227; s += (texture2D(t, v + d * 1.385).rgb + texture2D(t, v - d * 1.385).rgb) * .316; s += (texture2D(t, v + d * 3.231).rgb + texture2D(t, v - d * 3.231).rgb) * .0703; gl_FragColor = vec4(s, 1.); }",{t:{value:null},d:{value:new ut}}),out:nc(`uniform sampler2D t; uniform sampler2D o; uniform sampler2D b0; uniform sampler2D b1; uniform float n; uniform float k; uniform float e; uniform float g;
        vec3 tone(vec3 c){ // Khronos PBR neutral, with a softer shoulder
          float x = min(c.r, min(c.g, c.b)); float off = x < .08 ? x - 6.25 * x * x : .04; c -= off;
          float p = max(c.r, max(c.g, c.b)); const float s = .72; if (p < s) return c;
          float d = 1. - s; float q = 1. - d * d / (p + d - s); c *= q / p; return mix(c, vec3(q), 1. - 1. / (.18 * (p - q) + 1.)); }
        vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
        void main(){ vec4 c = mix(texture2D(o, v), texture2D(t, v) / n, k); float a = clamp(c.a, 0., 1.);
          vec3 glow = (texture2D(b0, v).rgb * .55 + texture2D(b1, v).rgb * .75) * g;
          vec3 h = c.rgb / max(a, 1e-3) * e + glow; h = tone(h);
          float l = dot(h, vec3(.2126, .7152, .0722)); h = max(vec3(0.), mix(vec3(l), h, 1.1));
          float ga = clamp(max(glow.r, max(glow.g, glow.b)) * .9, 0., .6); float oa = max(a, ga * (1. - a) + a);
          gl_FragColor = vec4(srgb(h) * oa, oa); }`,{t:{value:null},o:{value:null},b0:{value:null},b1:{value:null},n:{value:1},k:{value:1},e:{value:1},g:{value:1}})},this.n=0,this.bounds={c:new I,r:5}}setMood(t){this.mood=t,this.env?.dispose(),this.env=My(this.renderer,t),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env??.5,this.sun.color.set(t.sun.color),this.bounce.color.set(t.bounce?.top??"#ffffff"),this.bounce.groundColor.set(t.bounce?.floor??"#d8b48f"),this.bounce.intensity=t.bounce?.power??.35,this.n=0}setBounds(t){t.getCenter(this.bounds.c),this.bounds.r=t.getSize(new I).length()/2+.3,this.n=0}setRoof(t,e,i){this.roof.visible=t>0,t>0&&(this.roof.scale.set(t+.6,1,e+.2),this.roof.position.set(t/2-.3,i+.06,e/2-.3))}size(t,e,i){this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);let[s,r]=[Math.max(2,Math.floor(t*i)),Math.max(2,Math.floor(e*i))];this.px=[s,r];for(let a of[this.shot,this.live,this.sum])a.setSize(s,r);this.blur.forEach((a,o)=>a.setSize(Math.max(2,s>>(o<2?2:4)),Math.max(2,r>>(o<2?2:4)))),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.n=0}aim(t,e,i){let{c:s,r}=this.bounds;t.position.copy(s).addScaledVector(e,r*2),t.target.position.copy(s),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.intensity=i;let a=t.shadow.camera;a.right!==r&&(Object.assign(a,{left:-r,right:r,top:r,bottom:-r,near:r*.5,far:r*3.4}),a.updateProjectionMatrix())}spread(t,e,i,s){let r=Math.abs(t.y)>.9?new I(1,0,0):new I(0,1,0),a=new I().crossVectors(t,r).normalize(),o=new I().crossVectors(t,a),[c,l]=[Math.sqrt(i)*Math.tan(e),s*Math.PI*2];return t.clone().addScaledVector(a,c*Math.cos(l)).addScaledVector(o,c*Math.sin(l)).normalize()}draw(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}move(){let t=this.mood,e=new I(...t.key.from).normalize();this.aim(this.sun,new I(...t.sun.from).normalize(),t.sun.power),this.sky.color.set(t.key.color),this.aim(this.sky,e,t.key.power);for(let i of[this.sun,this.sky])i.shadow.radius=4;this.fill.color.set(t.sky.color),this.fill.groundColor.set(t.bounce?.floor??"#d8b48f"),this.fill.intensity=t.sky.power*.62,this.camera.clearViewOffset(),this.renderer.setRenderTarget(this.live),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.n=0,this.show()}look(){if(this.n>=this.samples)return!1;let t=this.mood,e=this.n+1;this.n===0&&(this.renderer.setRenderTarget(this.sum),this.renderer.clear()),this.aim(this.sun,this.spread(new I(...t.sun.from).normalize(),t.sun.size??.035,ur(e,2),ur(e,3)),t.sun.power);let[i,s]=[ur(e,5),ur(e,7)];if(e%3===0)this.sky.color.set(t.key.color),this.aim(this.sky,this.spread(new I(...t.key.from).normalize(),.42,i,s),t.key.power*3);else{let r=.06+.94*i,a=Math.sqrt(1-r*r);this.sky.color.set(t.sky.color),this.aim(this.sky,new I(a*Math.cos(s*6.2832),r,a*Math.sin(s*6.2832)),t.sky.power*1.5)}for(let r of[this.sun,this.sky])r.shadow.radius=1.2;return this.fill.intensity=0,this.camera.setViewOffset(this.px[0],this.px[1],ur(e,11)-.5,ur(e,13)-.5,this.px[0],this.px[1]),this.renderer.setRenderTarget(this.shot),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.camera.clearViewOffset(),this.passes.add.uniforms.t.value=this.shot.texture,this.passes.add.uniforms.px.value.set(1/this.px[0],1/this.px[1]),this.draw(this.passes.add,this.sum),this.n=e,e<this.samples}show(){let t=Math.min(1,this.n/Math.min(18,this.samples)),e=this.n?t*t*(3-2*t):0,i=Math.max(1,this.n),{bright:s,blur:r,out:a}=this.passes,[o,c]=this.px;Object.assign(s.uniforms,{t:{value:this.sum.texture},o:{value:this.live.texture},n:{value:i},k:{value:e}}),s.uniforms.px.value.set(1/o,1/c),this.draw(s,this.blur[0]);let l=(p,_,g,m)=>{r.uniforms.t.value=p.texture,r.uniforms.d.value.set(g,m),this.draw(r,_)},[d,h,f,u]=this.blur;l(d,h,1/d.width,0),l(h,d,0,1/d.height),l(d,u,1.2/d.width,0),l(u,f,0,1.2/f.height),l(f,u,1.6/f.width,0),l(u,f,0,1.6/f.height),Object.assign(a.uniforms,{t:{value:this.sum.texture},o:{value:this.live.texture},b0:{value:d.texture},b1:{value:f.texture},n:{value:i},k:{value:e},e:{value:this.mood.exposure??1},g:{value:this.mood.bloom??.5}}),this.draw(a,null)}fit(t,e,i,s=.92,r=[0,0]){let a=this.camera.clone();a.clearViewOffset();let o=new I;for(let d of t)o.addScaledVector(d,1/t.length);let c={at:o,dist:20,az:e,el:i},l=new I;for(let d=0;d<14;d++){Vu(a,c);let[h,f,u,p]=[9,-9,9,-9];for(let M of t)l.copy(M).project(a),[h,f,u,p]=[Math.min(h,l.x),Math.max(f,l.x),Math.min(u,l.y),Math.max(p,l.y)];let _=Math.tan(zu*Math.PI/360)*c.dist,[g,m]=[new I().setFromMatrixColumn(a.matrixWorld,0),new I().setFromMatrixColumn(a.matrixWorld,1)];o.addScaledVector(g,((h+f)/2-r[0])*_*a.aspect).addScaledVector(m,((u+p)/2-r[1])*_),c.dist=Math.max(.6,c.dist*Math.max((f-h)/2,(p-u)/2)/s)}return c}setView(t){Vu(this.camera,t),this.camera.near=Math.max(.1,t.dist-this.bounds.r*2.4),this.camera.far=t.dist+this.bounds.r*2.6,this.camera.updateProjectionMatrix()}dispose(){for(let t of[this.shot,this.live,this.sum,...this.blur,this.env])t?.dispose();for(let t of Object.values(this.passes))t.dispose();this.sun.shadow.dispose(),this.sky.shadow.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};function Vu(n,{at:t,dist:e,az:i,el:s}){n.position.set(t.x+e*Math.cos(s)*Math.sin(i),t.y+e*Math.sin(s),t.z+e*Math.cos(s)*Math.cos(i)),n.lookAt(t),n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert()}var ad=[];for(let n of[-1,0,1])for(let t of[-1,0,1])for(let e of[-1,0,1])(n||t||e)&&ad.push(new I(n,t,e).normalize());function Gu(n){let t=ad.map(()=>({d:-1/0,p:new I})),e=new I;return n.updateMatrixWorld(!0),n.traverse(i=>{if(!i.isMesh||i.material.name==="halo")return;let s=i.geometry.getAttribute("position"),r=Math.max(1,Math.floor(s.count/6e4));for(let a=0;a<s.count;a+=r)e.fromBufferAttribute(s,a).applyMatrix4(i.matrixWorld),ad.forEach((o,c)=>{let l=e.dot(o);l>t[c].d&&(t[c].d=l,t[c].p.copy(e))})}),t.filter(i=>i.d>-1/0).map(i=>i.p)}var od=n=>{let t=new Vn;for(let e of n)t.expandByObject(e);return t};var ei="#14161c",sc=Math.PI*2;function Wu(n,t,e,{rim:i="#d6dae2",spokes:s=5,gold:r=!1}={}){n.in([0,0,0],[0,0,-Math.PI/2],()=>{n.add(Ht([[t*.66,-e/2],[t*.9,-e/2],...Sn(t-.03,-e/2+.03,.03,-Math.PI/2,0,4),...Sn(t-.03,e/2-.03,.03,0,Math.PI/2,4),[t*.68,e/2],[t*.66,e/2-.015]],40,.8),"rubber","#1b1d23"),n.add(Ht([[0,e*.1],[t*.6,e*.1],[t*.64,e/2-.02],[t*.68,e/2+.002],[t*.7,e/2-.004]],40,.6),"metal",Wt(i,-.28));for(let a=0;a<s;a++)n.in([0,0,0],a/s*sc,()=>{n.add(ct(ot([[.02,-t*.1],[t*.65,-t*.055],[t*.65,t*.055],[.02,t*.1]]),.024,.006),r?"gold":"metal",i,[0,e*.36,0],[Math.PI/2,0,0])});n.add($(t*.16,.03,t*.13,.006,20),"metal",i,[0,e*.34,0]),n.add(se(t*.67,.008,44,6),r?"gold":"metal",i,[0,e/2-.002,0])})}var Xu=(n,t,e)=>{let i=(c,l)=>1/Math.hypot(c,l),s=(e-.86+(t-.86)*1.05)*i(1,1.05),r=(-e-1.66+(t-.86)*.42)*i(1,.42),a=(Math.abs(n)-.765+(t-.86)*.3)*i(1,.3),o=it.and(s,r,.1);return o=it.and(o,a,.14),o=it.and(o,t-1.47+e*e*.028+n*n*.06,.16),Math.max(o,.6-t)},vy=(n,t,e)=>{let i=Math.abs(n),s=1+.05*Math.pow(Math.max(0,Math.abs(e)-.9),2),r=it.box(i*s,t-.6-(e>.8?-(e-.8)*.06:0),e,1.6,.66,3.56,.2);r=it.or(r,Xu(i,t,e),.09);for(let a of[1.12,-1.13])r=it.or(r,Math.max(Math.hypot(t-.33,e-a)-.43,Math.abs(i-.73)-.1),.05);for(let a of[1.12,-1.13])r=it.not(r,Math.max(Math.hypot(t-.33,e-a)-.36,.52-i),.02);return it.not(r,t-.2,.02)};function qu(n,t,e=.032){let i="#f2b632";n.add(We(`car${e}`,vy,[-.92,.12,-1.88],[.92,1.56,1.88],e),"paint",i);let s=(r,a,o)=>{let c=Math.abs(r),l=it.box(0,a-1.155,0,1,.42,1,.03),d=(o-.62+(a-.95)*1.05)/1.45,h=Math.max(l,d,-o-1.32+(a-.95)*.3,-Math.abs(o+.42)+.035,.5-c,Math.abs(o+1.06)<0?1:-1),f=Math.max(it.box(0,a-1.16,0,1,.46,1,.05),c-.585+(a-.95)*.27,.1-o),u=Math.max(it.box(0,a-1.18,0,1,.36,1,.05),c-.56+(a-.95)*.27,o+1.25);return Math.max(Xu(c,a,o)-.007,Math.min(h,f,u))};n.add(We(`carg${e}`,s,[-.86,.9,-1.8],[.86,1.46,.95],e*.62),"gloss","#1b2532");for(let r of[-1,1]){for(let a of[1.12,-1.13])n.in([r*.7,.33,a],r<0?Math.PI:0,()=>Wu(n,.33,.19,{rim:"#e6e8ec",spokes:8}));n.in([r*.56,.66,1.735],[Math.PI/2-.05,0,0],()=>{n.add($(.13,.05,.12,.012,34),"chrome","#e6e8ec",[0,-.01,0]),n.add($(.108,.012,.1,.005,32),"lamp","#fff4d6",[0,.036,0])}),n.add($(.045,.03,.04,.008,20),"lamp","#ffa53a",[r*.62,.46,1.75],[Math.PI/2,0,0]),n.add(y(.13,.26,.05,.02,3),"gloss","#c9281f",[r*.64,.6,-1.76]),n.add(y(.12,.07,.03,.01),"lamp","#ff6a5a",[r*.64,.72,-1.782]),n.add(y(.05,.12,.17,.03,4),"paint",i,[r*.9,.93,.52]),n.add(ne(.012,.14,8),"satin",ei,[r*.83,.97,.52]),n.add(y(.022,.024,.15,.008),"chrome","#e6e8ec",[r*.806,.79,-.22]);for(let a of[.6,-.42])n.add(y(.008,.56,.01,.002,1),"matte",Wt(i,-.28),[r*.799,.33,a]);n.add(y(.03,.05,1.5,.012),"satin","#23262f",[r*.788,.31,0]),n.add(y(.012,.03,2.4,.004),"chrome","#e6e8ec",[r*.795,.86,-.3])}for(let[r,a]of[[1.8,1],[-1.8,-1]]){n.add(y(1.5,.15,.13,.055,4),"satin","#2a2d36",[0,.28,r-a*.02]);let o=re(256,80),c=o.getContext("2d");c.fillStyle="#f3f3f0",c.fillRect(0,0,256,80),Re(c,"1ST CAR",128,43,50,"#26324f"),n.pic(.4,.125,o,[0,.36,r+a*.048],a<0?Math.PI:0)}n.add(ct(ot(Dt(.72,.13,.06)),.03,.01),"satin","#23262f",[0,.63,1.775]);for(let r=0;r<3;r++)n.add(y(.66,.008,.02,.003),"chrome","#e6e8ec",[0,.59+r*.035,1.785]);for(let r of[-1,1])n.add(Tt([[r*.3,.98,.76],[r*.05,1,.76]],.007,{seg:5}),"satin",ei);for(let r of[-.2,-1])n.add(ne(.015,1.06,8),"chrome","#e6e8ec",[0,1.52,r]);for(let r of[-1,1])n.add(Tt([[r*.5,1.45,0],[r*.5,1.53,-.05],[r*.5,1.53,-1.15],[r*.5,1.43,-1.2]],.014,{seg:7}),"chrome","#e6e8ec");n.add(y(.72,.2,.46,.03,3),"leather","#8a5230",[-.05,1.535,-.45]);for(let r of[-.27,.17])n.add(y(.045,.206,.468,.03,3),"leather","#5b3420",[r,1.533,-.45]);n.add(Bt(.8,.2,.24,.1),"cloth",t.accent,[.02,1.53,-.86])}var rc=n=>t=>{if(t>=n[0][0])return n[0][1];if(t<=n.at(-1)[0])return n.at(-1)[1];let e=0;for(;t<n[e+1][0];)e++;let[i,s,r,a]=[n[e-1]??n[e],n[e],n[e+1],n[e+2]??n[e+1]],o=(t-s[0])/(r[0]-s[0]),c=r[0]-s[0],[l,d]=[(r[1]-i[1])/(r[0]-i[0])*c,(a[1]-s[1])/(a[0]-s[0])*c],[h,f]=[o*o,o*o*o];return(2*f-3*h+1)*s[1]+(f-2*h+o)*l+(3*h-2*f)*r[1]+(f-h)*d},wa=rc([[2.26,.4],[1.95,.53],[1.45,.65],[.9,.71],[.2,.74],[-.6,.79],[-1.33,.86],[-1.9,.87],[-2.2,.84]]),Sy=rc([[2.26,.62],[2,.82],[1.4,.94],[.7,.9],[0,.88],[-.6,.92],[-1.33,.985],[-1.9,.95],[-2.2,.88]]),cd=rc([[1.12,.6],[.7,.82],[.2,1.03],[-.25,1.12],[-.8,1.09],[-1.4,.97],[-2,.82]]),Yu=rc([[1.12,.5],[.6,.68],[0,.735],[-.6,.7],[-1.3,.55],[-2,.34]]),wy=(n,t,e)=>{let i=Math.abs(n),s=(i-Yu(e)+Math.max(0,t-.7)*.62)*.85;return Math.max(it.and((t-cd(e)+i*i*.12)*.9,s,.17),.5-t,e-1.1,-e-1.95)},Ty=(n,t,e)=>{let i=Math.abs(n),s=.11*Math.max(0,.42-t)+.5*Math.pow(Math.max(0,t-.52),2),r=it.and((t-wa(e)+i*i*.05)*.96,(i-Sy(e)+s)*.96,.17);r=it.and(r,e-2.24,.12),r=it.and(r,-e-2.18,.08),r=it.or(r,it.egg(i-.72,t-.5,e-1.36,.22,.29,.66),.16),r=it.or(r,it.egg(i-.74,t-.56,e+1.3,.25,.385,.86),.2),r=it.not(r,it.egg(i-1.02,t-.52,e+.42,.17,.15,.56),.07),r=it.not(r,it.box(i-.5,t-.29,e-2.24,.5,.13,.32,.05),.03),r=it.not(r,it.egg(i-.33,t-wa(e)-.012,e-1.42,.09,.035,.26),.02);for(let[a,o]of[[1.36,.385],[-1.33,.4]])r=it.not(r,Math.max(Math.hypot(t-.35,e-a)-o,.55-i),.012);return Math.max(r,.15-t)};function $u(n,t,e=.034){let i=t.accent,s=Math.min(e,.027);n.add(We(`sports${s}`,Ty,[-1.08,.1,-2.28],[1.08,1.06,2.34],s),"paint",i),n.add(We(`sportsg${s}`,wy,[-.8,.5,-2],[.8,1.18,1.16],s),"gloss","#0e131d");let r=(a,o,c=0)=>[a,(o<.86?cd(o)-a*a*.12:wa(o)-a*a*.05)+c,o];for(let a of[-1,1]){for(let[c,l]of[[1.36,.35],[-1.33,.365]])n.in([a*.81,l,c],a<0?Math.PI:0,()=>{Wu(n,l,.28,{rim:"#e0b04e",spokes:10,gold:!0}),n.add($(l*.52,.02,l*.52,.004,34),"metal","#8a92a3",[.03,0,0],[0,0,-Math.PI/2]),n.add(y(.03,.15,.09,.012),"satin","#e8483c",[.06,.02,-l*.42])});n.add(Tt(Array.from({length:13},(c,l)=>{let d=.84-l*.215,h=cd(d)-.085;return[a*(Yu(d)-Math.max(0,h-.7)*.62-.012),h,d]}),.03,{seg:8,steps:40}),"paint",i);let o=[[.42,2.1],[.6,1.98],[.76,1.8],[.83,1.62]];n.add(Tt(o.map(([c,l])=>[a*c,wa(l)-.035-c*c*.03,l+.045]),.036,{seg:8}),"gloss",ei),n.add(Tt(o.map(([c,l])=>[a*c,wa(l)-.012-c*c*.03,l+.07]),.0125,{seg:7}),"glow","#eaf3ff"),n.in([a*.93,.86,.5],[0,a*.12,0],()=>{n.add(Bt(.19,.085,.11,.1,5),"paint",i),n.add(y(.2,.018,.045,.006),"satin",ei,[a*-.14,0,0],[0,0,a*.12])}),n.add(y(.06,.045,1.75,.014),"satin",ei,[a*.9,.12,0]),n.add(y(.012,.012,.12,.004),"satin",ei,[a*.895,.66,-.12]),n.add(Ht([[.03,0],[.058,0],[.062,.1],[.054,.1],[.046,.02]],26,.8),"chrome","#cfd4de",[a*.13,.44,-2.14],[-Math.PI/2,0,0]),n.add(ct(ot([[0,0],[.13,0],[.2,.25],[.11,.25]]),.02,.005),"satin",ei,[a*.5,.83,-1.82],[0,Math.PI/2,0]),n.add(ct(ot([[0,0],[.34,0],[.38,.15],[.03,.15]]),.016,.005),"satin",ei,[a*.9,1,-1.79],[0,Math.PI/2,0]);for(let[c,l]of[[2.12,.98],[.72,-1.7]])n.add(ge((d,h)=>r(a*.12+(d-.5)*.11,c+(l-c)*h,.006),2,40),"leaf","#f4f5f8")}n.add(ge((a,o)=>{let c=o*sc;return[(a-.5)*1.8,1.09+Math.sin(c)*.017+Math.cos(c)*-.012+.02*Math.cos((a-.5)*3),-1.99+Math.cos(c)*.16]},14,18),"leaf","#1b1e27"),n.add(y(1.5,.03,.03,.01),"gloss",ei,[0,.715,-2.185]),n.add(y(1.46,.014,.03,.005),"glow","#ff3a30",[0,.723,-2.192]),n.add(y(1.3,.17,.12,.03),"satin",ei,[0,.15,-2.16]);for(let a=-3;a<4;a++)n.add(y(.014,.14,.24,.003),"satin","#2a2e39",[a*.17,.12,-2.16]);n.add(ct(ot([[-.88,-.12],[.88,-.12],[.7,.16],[.35,.22],[-.35,.22],[-.7,.16]]),.024,.008),"satin",ei,[0,.14,2.1],[Math.PI/2,0,0])}function Hu(n,t,e,i,s,r=0){return ge((a,o)=>{let c=n+(t-n)*o,l=a*sc,d=Math.cos(l)*.5,h=Math.sin(l)*s*(1-o*.6)*(.55+.45*Math.max(-1,d*2+.2));return[o*e,h+r*o*o,d*c-i*o]},22,6)}function Zu(n,t){let e="#f6f7f9",i=t.accent,s=.52;n.in([0,1.12,0],0,()=>{let r=[[0,-3.7],[.07,-3.64],[.18,-3.2],[.34,-2.4],[.47,-1.6],[s,-.8],[s,1.5],[.5,2.1],[.43,2.65],[.31,3.1],[.17,3.42],[.08,3.54],[0,3.58]];n.add(Ht(r,44,1.2),"gloss",e,void 0,[Math.PI/2,0,0]),n.add(Ht(r.map(([a,o])=>[a*1.004,o*1.0005]),30,1.2,Math.PI*.62),"paint",i,void 0,[Math.PI/2,-0,0].map((a,o)=>o===2?0:a),1);for(let a of[-1,1]){n.add(Tt([[a*(s+.002),.02,-1.6+.4],[a*(s+.003),.02,1.4],[a*.505,.03,2.05],[a*.42,.05,2.62]],.012,{seg:6}),"gold","#d8a94a");for(let o=0;o<7;o++)n.add(ct(ot(Dt(.17,.23,.07)),.02,.005),"gloss","#1b2a44",[a*(s-.017),.19,-.95+o*.36],[0,a*Math.PI/2,0],[1,1,1]);n.add(Hu(1.5,.62,2.75,.95,.075,.12),"gloss",e,[a*.32,-.3,-.25],void 0,[a,1,1]),n.add(ct(ot([[0,0],[.62,0],[.3,.52],[.06,.52]]),.035,.012),"paint",i,[a*3.08,-.2,-.9],[0,Math.PI/2,0]),n.add(y(1.7,.014,.018,.003,1),"satin","#b7bdc8",[a*1.75,-.2,-1.28],[0,a*.18,0]),n.in([a*.82,.26,-1.75],0,()=>{n.add(Ht([[.17,-.62],[.24,-.3],[.27,.2],[.255,.5],[.225,.56],[.2,.5],[.19,.1]],34,1.1),"gloss",e,void 0,[Math.PI/2,0,0]),n.add(se(.238,.024,36,8),"chrome","#dfe3ea",[0,0,.52],[Math.PI/2,0,0]),n.add($(.2,.02,.2,.004,30),"satin","#23262f",[0,0,.36],[Math.PI/2,0,0]);for(let o=0;o<12;o++)n.add(y(.03,.17,.012,.002,1),"metal","#8a92a3",[0,.02,.39],[0,0,o/12*sc]);n.add(zt(.05,14),"metal","#cfd4de",[0,0,.4]),n.add(Ht([[.17,-.6],[.1,-.78],[0,-.86]],26,1),"metal","#6b7180",void 0,[Math.PI/2,0,0]),n.add(y(.36,.07,.62,.03),"gloss",e,[a*-.28,-.03,-.02]),n.add(se(.262,.008,36,6),"paint",i,[0,0,0],[Math.PI/2,0,0],[1.03,1,1.03])}),n.add(Hu(.72,.38,1.15,.36,.035),"gloss",e,[0,1.52,-3.72],void 0,[a,1,1]),n.add(Tt([[a*.22,-.3,-.4],[a*.55,-.72,-.42],[a*.55,-.94,-.42]],.032,{seg:8}),"metal","#aab0bd");for(let o of[-.055,.055])n.add($(.15,.075,.15,.02,26),"rubber","#1b1d23",[a*.55+o+.037,-.97,-.42],[0,0,Math.PI/2])}if(n.add(ct(ot([[0,0],[1.25,0],[.95,.3],[.42,1.22],[-.28,1.22],[-.05,.6]]),.09,.035,4),"paint",i,[0,.28,-3.72],[0,-Math.PI/2,0]),t.img.crest)for(let a of[-1,1])n.pic(.52,.52,t.img.crest,[a*.048,.95,-3.32],a*Math.PI/2,{cut:!0});n.add(We("jetglass",(a,o,c)=>{let l=c<2.1?s:.5-Math.pow((c-2.05)/1.53,2.1)*.5,d=Math.hypot(a,o)-l-.006;return Math.max(d,.13-o+(c-2.5)*-.12,o-.36+(c-2.5)*.18,2.28-c,-Math.abs(a)+.014,c-3.02,-Math.abs(c-2.5-Math.abs(a)*.1)+.014)},[-.55,.05,2.2],[.55,.45,3.1],.017),"gloss","#141c2c"),n.add($(.035,.5),"metal","#aab0bd",[0,-.98,2.35]);for(let a of[-.05,.05])n.add($(.12,.06,.12,.018,24),"rubber","#1b1d23",[a+.03,-1,2.35],[0,0,Math.PI/2]);n.add(ct(ot(Dt(.42,.72,.1)),.03,.006),"satin","#23262f",[s-.018,.02,1.62],[0,Math.PI/2,0]),n.add(zt(.03,8),"glow","#ff4b43",[0,.53,.2])});for(let r=0;r<5;r++)n.add(y(.3,.035,.44,.01),"satin","#e9ebf0",[.68+r*.17,.72-r*.165,1.62]);for(let r of[1.38,1.86])n.add(Tt([[.55,.72,r],[1.45,-.02+.02,r]],.018,{seg:7}),"metal","#cfd4de"),n.add(Tt([[.58,1.25,r],[1.42,.62,r],[1.42,.02,r]],.012,{soft:!1,seg:7}),"chrome","#dfe3ea")}function Ju(n,t){let e="#f8f8f6",s=d=>.98*Math.pow(1-Math.pow(Math.max(0,d-.32)/.68,2.3),.72)*(.92+.08*Math.min(1,d*5)),r=d=>.62+.28*d*d,a=d=>(d-.5)*7.2;for(let d of[-1,1]){let h=(u,p)=>ge((_,g)=>{let m=u+(p-u)*g,M=.72+.28*Math.pow(m,.7),A=_*_*_*(m-1)*.75;return[a(_)+A,-.16+(r(_)+.16)*m,d*Math.max(.004,s(_)*M)]},48,8);n.add(h(0,.2),"leaf",t.accent),n.add(h(.2,.235),"leaf","#d8a94a"),n.add(h(.235,1),"leaf",e);let f=Array.from({length:26},(u,p)=>{let _=p/25;return[a(_),r(_),d*Math.max(0,s(_))]});n.add(Tt(f,.032,{seg:8,steps:90}),"gloss",e),n.add(Tt(f.slice(9).map(([u,p,_])=>[u-.03,p+.24,_*.965]),.011,{seg:6,steps:70}),"chrome","#dfe3ea");for(let u=9;u<26;u+=2)n.add($(.008,.24,.008,.001,8),"chrome","#dfe3ea",[f[u][0]-.02,f[u][1],f[u][2]*.97]);for(let u=0;u<6;u++){let p=.3+u*.075;n.add(ct(ot(Dt(.26,.1,.045)),.02,.004),"gloss","#16233a",[a(p),.36,d*(s(p)*.93+.004)],[d*-.22,d>0?0:Math.PI,0])}}n.add(ge((d,h)=>[-7.2/2,-.16+h*(r(0)+.16),(d-.5)*2*s(0)*(.72+.28*h)],4,4),"leaf",e);let o=[];for(let d=0;d<=30;d++)o.push([a(d/30),s(d/30)]);for(let d=30;d>=0;d--)o.push([a(d/30),-s(d/30)]);n.add(ge((d,h)=>[a(d),r(d)-.02,(h-.5)*2*s(d)],40,6),"leaf","#ffffff"),n.add(ge((d,h)=>[a(d),r(d)-.012,(.5-h)*2*s(d)*.96],40,6),"boards","#d9a566",void 0,void 0,1,{along:0}),n.add(y(.5,.1,1.6,.03),"boards","#d9a566",[-7.2/2-.22,.06,0]);let c=(d,h,f,u,p,_,g)=>{let m=(M,A,v,b=0)=>[[M+b,-A],[v-.95-b,-A],[v-.32-b,-A*.72],[v-b,-A*.26],[v-b,A*.26],[v-.32-b,A*.72],[v-.95-b,A],[M+b,A]];n.add(ct(ot(m(d,p,h)),.16,.03,3),"gloss",e,[0,f+.08,0],[-Math.PI/2,0,0]),n.add(ct(ot(m(d,p-.04,h-.1)),u-.2,.01),"gloss","#14203a",[0,f+.1+(u-.16)/2,0],[-Math.PI/2,0,0]);for(let M of[-1,1])for(let A=d+.5;A<h-1;A+=.62)n.add(y(.05,u-.18,.03,.006),"gloss",e,[A,f+.12,M*(p-.035)],[0,0,.12]);n.add(ct(ot(m(_,p+.1,g)),.1,.035,3),"gloss",e,[0,f+u,0],[-Math.PI/2,0,0])};c(-2.1,1.75,.62,.72,.74,-2.75,1.6),c(-1.35,.75,1.36,.6,.56,-1.9,.6),n.add(ct(ot([[-.2,0],[.22,0],[.02,.5],[-.16,.5]]),.09,.03),"gloss",e,[-.9,1.99,0]),n.add(ne(.02,.62,8),"gloss",e,[-1,2.36,0],Math.PI/2),n.add(zt(.13,20),"gloss",e,[-1.35,2.09,.24]),n.add($(.006,.5,.004,.001,8),"chrome","#dfe3ea",[-1,2.45,0]);for(let d of[-1,1])n.add(y(3.4,.012,.012,.003,1),"glow",t.neon,[-.5,1.262,d*.835]);n.add(Bt(.3,.16,1.3,.1),"cloth",e,[-3.2,.6,0]),n.add(Bt(.12,.3,1.3,.05),"cloth",e,[-3.38,.6,0]);for(let d of[-.45,.1,.5])n.add(Bt(.1,.2,.2,.3,4),"cloth",t.accent,[-3.27,.72,d],[0,0,.25]);n.add($(.2,.025,.2,.008,26),"wood",lt.honey,[-2.75,.86,0]),n.add($(.02,.26),"chrome","#dfe3ea",[-2.75,.6,0]),n.add(Bt(.95,.1,.95,.1),"cloth","#f3eee3",[2.15,.76,0]);for(let d of[-.24,.24])n.add(Bt(.22,.09,.38,.4,5),"cloth",t.accent,[1.8,.84,d]);n.add($(.006,.55),"chrome","#dfe3ea",[-3.5,.62,0],[0,0,.2]),n.add(ge((d,h)=>[-3.62-d*.42,.98+h*.24,Math.sin(d*5)*.04],10,3),"leaf",t.accent);let l=re(512,96);Re(l.getContext("2d"),"GOLDEN GOAL",256,50,62,"#26324f"),n.pic(1.05,.2,Ie(l,{cut:!0}),[-1.95,.42,.955],[-.22,0,0])}var tp=["chair","monitor","pc","controller","net","screen2","studio"],Ay=["poster","lights","sofa","dog","arcade","gym","car","trophies","sports","spa","jet","yacht"],ep=new Set([...tp,"center",...Ay]),Ey=[2.35,2.75,2.55,2.75,3.1,3.15],Ku={az:Math.PI/4,el:.56},Ta=(n,t,e)=>Math.min(e,Math.max(t,n)),by=n=>{let t={controller:0,monitor:0,pc:0,net:0,screen2:0,chair:0,studio:0,center:0,home:0,...n.gear},e={controller:5,monitor:5,pc:5,net:3,screen2:2,chair:4,studio:3,center:3,home:5};for(let i in e)t[i]=Ta(Math.round(t[i])||0,0,e[i]);return{...n,gear:t,lux:[...n.lux??[]],titles:{worlds:0,majors:0,regionals:0,others:0,...n.titles},chapter:Ta(Math.round(n.chapter)||1,1,8)}};function Ry(n){let t=by(n),{gear:e,lux:i,titles:s,chapter:r}=t,a=Mu[e.home],o=m=>i.includes(m),c=`${t.color}${t.ink}${t.crest}${t.emblem}`,l=a.slots,d={},h=(m,M,A)=>d[m]={key:`${e.home}|${c}|${M}`,fn:A},f=({at:m,turn:M=0},A,v,b=1)=>A.in(m,M,v,b);if(h("shell","",(m,M)=>a.shell(m,M)),a.over){let m={cars:["car","sports"].filter(o).length,center:e.center&&Jl[e.center].w,jet:o("jet"),yacht:a.palms&&o("yacht")};h("plot",Object.values(m).join(),M=>yu(M,a,m))}h("dress",i.join(),(m,M)=>a.dress(m,M,o)),h("decor",String(r),(m,M)=>nu(m,a,r,M,{free:Ey[e.home],index:e.home}));let u=Object.values(s).join();o("trophies")?h("trophies",u,(m,M)=>m.tag("trophies",()=>m.in([l.cabinet,0,.02],0,()=>Ou(m,M,s)))):Object.values(s).some(Boolean)&&h("shelf",u,(m,M)=>m.in([l.arcade-.02,e.home===4?2.5:2.02,.004],0,()=>(ma(m,.74,{d:.2}),m.in([0,0,.11],0,()=>Bu(m,.68,M,s,4))))),h("setup",["controller","monitor","pc","net","screen2","chair","studio"].map(m=>e[m]).join()+t.screen+o("lights"),(m,M)=>Cy(m,e,l.desk,a,M,o("lights"))),e.center&&h("center",String(e.center),(m,M)=>m.tag("center",()=>m.in([a.w+1.55,0,-1.25],0,()=>Zf(m,e.center,M),e.home<3?.86:1)));let p=(m,M,A="")=>o(m)&&h(m,A,(v,b)=>v.tag(m,()=>M(v,b)));p("poster",(m,M)=>Xe(m,l.posters[0],l.posters[1],()=>m.in([0,0,.004],0,()=>Ru(m,M),l.posters[2]))),p("lights",(m,M)=>{m.in([l.desk+.08,a.h-.42,.045+(l.proud??0)],0,()=>Cu(m,M,.82)),m.in([a.w/2,a.h-.035,.03],0,()=>gs(m,a.w-.1,M.accent,{wash:.8,power:.9})),m.in([.03,a.h-.035,a.d/2],Math.PI/2,()=>gs(m,a.d-.1,M.accent,{wash:.5,power:.7})),m.in([l.desk,.05,.03],0,()=>gs(m,1.7,M.accent,{wash:.6,down:!1})),m.light(M.neon,1.6,3.4,[l.desk,a.h-.7,.7])}),p("sofa",(m,M)=>f(l.sofa,m,()=>Pu(m,l.sofa.w,M,{level:e.home}))),p("dog",(m,M)=>m.in(l.dog,.75,()=>(Iu(m,M),m.in([.5,0,.12],0,()=>Lu(m,M))))),p("arcade",(m,M)=>m.in([l.arcade,0,.42],0,()=>Du(m,M))),p("gym",(m,M)=>f(l.gym,m,()=>Nu(m,M),.94)),p("spa",(m,M)=>l.spa&&m.in(l.spa,.5,()=>ku(m,M),.9));let _=a.d+(a.front??0),g=o("car")&&o("sports");return(o("car")||o("sports"))&&h("drive",`${g}`,m=>{let M=g?4.5:2.4;m.add(y(M,.14,4,.03),"concrete","#b9b4ab",[-.35-M/2,-.19,a.d+1]);for(let A=0;A<(g?2:1);A++)for(let v of[-.46,-2.52])m.add(y(.05,.004,3.5,.001,1),"matte","#ffffff",[v-A*2.1,-.051,a.d+1])}),p("car",(m,M)=>m.in([-1.5,-.05,a.d+1],.04,()=>qu(m,M),.92)),p("sports",(m,M)=>m.in([g?-3.65:-1.5,-.05,a.d+1],.04,()=>$u(m,M),.85),`${g}`),p("jet",(m,M)=>{if(e.home<4)return;let A=a.w+3.1,v=6.5;m.add(y(4.9,.14,6,.03),"concrete","#6f7480",[A,-.21,v]);for(let b=0;b<5;b++)m.add(y(.12,.004,.62,.001,1),"matte","#ffffff",[A,-.07,v-2.4+b*1.2]);for(let b of[-1,1])for(let T=0;T<5;T++)m.add($(.05,.04,.04,.008,16),"glow","#ffd98a",[A+b*2.3,-.07,v-2.6+T*1.3]);m.in([A,-.07,v+.05],.1,()=>Zu(m,M),.72)}),p("yacht",(m,M)=>{if(!(e.home<5)){m.add(y(.75,.06,1.7,.01),"boards","#d9a873",[1.5,-.2,_+.86]);for(let A of[1.18,1.82])m.add($(.05,.62),"wood","#8a5c38",[A,-.62,_+1.6]);m.in([4.5,-.385,_+2.45],0,()=>Ju(m,M),.98)}}),{parts:d,home:a,state:t}}function Cy(n,t,e,i,s,r){let a=ya[t.chair],o=$l(t),c=(i.slots.proud??0)-.046;n.in([e,0,.05],0,()=>{n.tag("chair",()=>{kf(n,t.chair,s),n.in([0,a.h,0],0,()=>zf(n,t,s)),n.in([-.12,0,a.d+.36],Math.PI-.35,()=>H0(n,t.chair,s))}),n.tag("net",()=>{t.net===3?n.in([-a.w/2-0+(t.chair===4?.62:.3),0,.24],0,()=>Yl(n,3,s),.62):n.in([-.62,1.52,c],0,()=>{ma(n,.34,{d:.2,t:.018}),n.in([0,0,.11],0,()=>Yl(n,t.net,s),.72)})}),t.studio&&n.tag("studio",()=>{let l=t.studio;n.in([a.w/2-.42,a.h,.06],.25,()=>Yf(n,s),1.05),n.in([o.mx,a.h+o.top,.24],0,()=>Vf(n,s),1.2),l>=2&&n.in([-a.w/2-.12,0,a.d+.62],1.9,()=>Hf(n,1.5,.46),.95),l===2&&n.in([a.w/2+.05,0,a.d+.62],-2.2,()=>Wf(n,1.3),.95),l>=3&&(n.in([.12,r?1.72:1.85,c+.004],0,()=>Xf(n,5,2,s,.27)),n.in([.12,r?2.08:2.24,c+.002],0,()=>qf(n)),n.in([a.w/2+.12,0,a.d+.72],-2.35,()=>(W0(n,1.2),n.in([0,.88,0],0,()=>Gf(n,s,!0),1.25))))})})}var ju=n=>n.traverse(t=>{t.geometry?.dispose(),t.material?.userData?.own&&(t.material.map?.dispose(),t.material.dispose())}),ld=class{constructor(t){this.stage=t,this.made=new Map,this.seat=0}async set(t,{lamps:e=6}={}){let i=++this.seat,s=await jf(t);if(i!==this.seat)return s.drop(),null;let{parts:r,home:a}=Ry(t),o=[];for(let[d,h]of this.made)r[d]?.key!==h.key&&(this.stage.scene.remove(h.g),ju(h.g),this.made.delete(d));for(let[d,h]of Object.entries(r)){if(this.made.has(d))continue;let f=new ec;h.fn(f,s);let u=f.done();this.made.set(d,{key:h.key,g:u}),this.stage.scene.add(u),o.push(d)}this.crops?.push(s)??(this.crops=[s]);let c=[];for(let{g:d}of this.made.values())d.traverse(h=>{h.isPointLight&&(h.userData.base??=h.intensity,c.push(h))});c.sort((d,h)=>h.userData.base-d.userData.base).forEach((d,h)=>(d.visible=h<e,d.intensity=d.userData.base*(a.lampPower??1)*.8)),this.home!==a&&(this.home=a,this.stage.setMood(a.mood),this.stage.setRoof(a.w,a.d,a.h));let l=this.groups();return this.stage.setBounds(od(l)),this.points=Gu(new zn().add(...l.map(d=>d.clone()))),o}groups(){return[...this.made.values()].map(t=>t.g)}things(){let t=[];for(let e of this.groups())for(let i of e.children)ep.has(i.name)&&t.push(i);return t}view(t,e=0,i=0){let s=this.stage,r=!t||t==="home"?null:t==="desk"?tp:[t],a=r&&this.things().filter(u=>r.includes(u.name));if(!a?.length)return s.fit(this.points,Ku.az+e,Ku.el+i,.955);let o=od(a),[c,l]=[o.getCenter(new I),o.getSize(new I)],d=Math.max(1,.9/Math.max(l.x,l.y,l.z)),h=[];for(let u of[-1,1])for(let p of[-1,1])for(let _ of[-1,1])h.push(new I(c.x+u*l.x*d/2,c.y+p*l.y*d/2,c.z+_*l.z*d/2));let f=["car","sports","jet","yacht","center","spa"].includes(t);return s.fit(h,(f?.78:.5)+e,.4+i,t==="desk"?.9:.74)}dispose(){this.seat++;for(let{g:t}of this.made.values())ju(t);this.crops?.forEach(t=>t.drop()),this.made.clear()}},Qu=0;function Py(n,{state:t,quality:e="full",reducedMotion:i=!1,interactive:s=!0,onPick:r,onReady:a}){let o=e==="lite",c=document.createElement("canvas");Object.assign(c.style,{display:"block",width:"100%",height:"100%",touchAction:"pan-y"}),n.append(c);let l=new ic(c,{lite:o}),d=new ld(l);Qu++;let[h,f,u,p,_]=[!1,!0,!1,0,null],g=null,m=null,M={az:0,el:0,x:0,y:0,tx:0,ty:0},A=[],v=!0,b=0,T=()=>{let[D,B]=[n.clientWidth,n.clientHeight];return!D||!B?!1:(l.size(D,B,Math.min(window.devicePixelRatio||1,o?1.75:2)),d.points&&(g=d.view(_),m=null),v=!0,!0)},x=()=>{!p&&!h&&f&&d.points&&(p=requestAnimationFrame(C))},E=D=>D<.5?4*D*D*D:1-Math.pow(-2*D+2,3)/2,O=(D,B,tt)=>({at:D.at.clone().lerp(B.at,tt),dist:D.dist*Math.pow(B.dist/D.dist,tt),az:D.az+(B.az-D.az)*tt,el:D.el+(B.el-D.el)*tt});function C(D){if(p=0,h||!f||!l.px)return;let B=v;if(v=!1,m){m.t0??=D;let Pt=Ta((D-m.t0)/850,0,1);g=O(m.from,m.to,E(Pt)),Pt===1&&(m=null),B=!0}let[tt,dt]=[M.tx-M.az,M.ty-M.el];if(Math.abs(tt)+Math.abs(dt)>6e-4){let Pt=i?1:.22;M.az+=tt*Pt,M.el+=dt*Pt,B=!0}if(A=A.filter(Pt=>{Pt.t0??=D;let J=Ta((D-Pt.t0)/520,0,1),gt=J===1?1:1+2.4*Math.pow(J-1,3)+1.4*Math.pow(J-1,2);return Pt.g.scale.setScalar(Math.max(.001,gt)),Pt.g.position.copy(Pt.at).multiplyScalar(1-gt),B=!0,J<1}),B)l.setView({...g,az:g.az+M.az,el:Ta(g.el+M.el,.08,1.2)}),l.move(),b=0,p=requestAnimationFrame(C);else{let Pt=l.look();(++b%(o?3:2)===0||!Pt)&&l.show(),Pt&&(p=requestAnimationFrame(C))}u||(u=!0,a?.())}async function L(D,B=!1){let tt=d.home,dt=await d.set(D,{lamps:o?3:6});if(h||!dt||!l.px&&!T())return;let Pt=d.view(_);if(B||i||!g||tt!==d.home?g=Pt:m={from:g,to:Pt},!B&&!i&&tt===d.home)for(let J of dt){if(["shell","dress","decor","shelf","setup"].includes(J))continue;let gt=d.made.get(J).g,It=new Vn().setFromObject(gt),Gt=It.getCenter(new I);Gt.y=It.min.y,A.push({g:gt,at:Gt})}v=!0,x()}let H=new Jr,F=D=>{let B=c.getBoundingClientRect();H.setFromCamera(new ut((D.clientX-B.left)/B.width*2-1,1-(D.clientY-B.top)/B.height*2),l.camera);let dt=H.intersectObjects(d.groups(),!0).find(Pt=>Pt.object.material.name!=="halo"&&Pt.object.material.name!=="glass"&&Pt.object.material.name!=="smoke")?.object.parent?.name;return ep.has(dt)?dt:null},k=null,W=0,Z={pointerdown(D){D.button||(k={x:D.clientX,y:D.clientY,az:M.tx,el:M.ty,id:D.pointerId,far:!1})},pointermove(D){if(k){let[B,tt]=[D.clientX-k.x,D.clientY-k.y];if(!k.far&&Math.hypot(B,tt)<5)return;k.far||(k.far=!0,c.setPointerCapture?.(k.id)),M.tx=.5*Math.tanh((k.az-B/n.clientWidth*1.6)/.5),M.ty=.2*Math.tanh((k.el+tt/n.clientHeight*.7)/.2),x()}else s&&r&&D.pointerType==="mouse"&&D.timeStamp-W>70&&!m&&(W=D.timeStamp,c.style.cursor=F(D)?"pointer":"grab")},pointerup(D){let B=k;if(k=null,!B||B.far||!s||!r)return;let tt=F(D);tt&&r(tt)},pointercancel(){k=null}};for(let D in Z)c.addEventListener(D,Z[D]);let z=new ResizeObserver(()=>{!h&&T()&&x()});z.observe(n);let Y=new IntersectionObserver(([D])=>{f=D.isIntersecting,f?x():p&&(cancelAnimationFrame(p),p=0)});return Y.observe(n),L(t,!0),{setState:D=>L(D),focus(D){let B=!D||D==="home"?null:D;if(B===_||(_=B,!d.points||!l.px))return;let tt=d.view(_);M.tx=M.ty=0,i||!g?g=tt:m={from:g,to:tt},v=!0,x()},dispose(){if(!h){h=!0,cancelAnimationFrame(p),z.disconnect(),Y.disconnect();for(let D in Z)c.removeEventListener(D,Z[D]);d.dispose(),l.dispose(),--Qu===0&&(wf(),Pf(),Au(),_u()),c.remove()}}}}export{Py as createRoom};
