var Ld=0,Pl=1,Dd=2;var is=1,Nd=2,Ws=3,ki=0,sn=1,xn=2,wi=0,Xs=1,qr=2,Il=3,Ll=4,Ro=5;var ss=100,Ud=101,Fd=102,Od=103,Bd=104,kd=200,rs=201,zd=202,Vd=203,Dl=204,Nl=205,Gd=206,Hd=207,Wd=208,Xd=209,qd=210,Yd=211,$d=212,Zd=213,Jd=214,Ya=0,$a=1,Za=2,bs=3,Ja=4,Ka=5,ja=6,Qa=7,Ul=0,Kd=1,jd=2,li=0,Fl=1,Ol=2,Bl=3,kl=4,zl=5,Vl=6,Gl=7;var Hl=300,Ti=301,zi=302,Yr=303,$r=304,Rs=1e3,ii=1001,to=1002,ze=1003,Co=1004;var Wl=1005;var nn=1006,Qd=1007;var as=1008;var Mn=1009,Xl=1010,ql=1011,qs=1012,Po=1013,Zn=1014,Sn=1015,un=1016,Io=1017,Lo=1018,os=1020,Yl=35902,$l=35899,Zl=1021,Jl=1022,Jn=1023,si=1026,ci=1027,Kl=1028,Do=1029,Vi=1030,No=1031;var Uo=1033,Zr=33776,Jr=33777,Kr=33778,jr=33779,Fo=35840,Oo=35841,Bo=35842,ko=35843,zo=36196,Vo=37492,Go=37496,Ho=37488,Wo=37489,Qr=37490,Xo=37491,qo=37808,Yo=37809,$o=37810,Zo=37811,Jo=37812,Ko=37813,jo=37814,Qo=37815,t0=37816,e0=37817,n0=37818,i0=37819,s0=37820,r0=37821,a0=36492,o0=36494,l0=36495,c0=36283,d0=36284,ta=36285,h0=36286;var _r=2300,eo=2301,Xa=2302,xl=2303,yl=2400,vl=2401,Ml=2402;var th=3200;var f0=0,eh=1,Ai="",Re="srgb",xr="srgb-linear",yr="linear",Te="srgb";var qa=7680;var nh=519,ih=512,sh=513,rh=514,jl=515,ah=516,oh=517,Ql=518,tc=519,lh=35044;var ec="300 es",Dn=2e3,Cs=2001;function zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Vu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vu.Float16Array=Float16Array);function Gu(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ch(){let n=vr("canvas");return n.style.display="block",n}var jc={},Ps=null;function nc(...n){let t="THREE."+n.shift();Ps?Ps("log",t,...n):console.log(t,...n)}function dh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=dh(n);let t="THREE."+n.shift();if(Ps)Ps("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=dh(n);let t="THREE."+n.shift();if(Ps)Ps("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Nn(...n){let t=n.join(" ");t in jc||(jc[t]=!0,Kt(...n))}function hh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var fh={[Ya]:Ya,[Za]:ja,[Ja]:Ja,[bs]:Ka,[$a]:$a,[ja]:Za,[Qa]:Qa,[Ka]:bs},ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var X0=Math.PI/180,no=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function Hu(n,t){return(n%t+t)%t}function q0(n,t,e){return(1-e)*n+e*t}function u0(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ic(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Xu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],h=i[s+3],f=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==u||d!==p){let g=l*f+c*u+d*p+h*x;g<0&&(f=-f,u=-u,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);m=Math.sin(m*y)/A,o=Math.sin(o*y)/A,l=l*m+f*o,c=c*m+u*o,d=d*m+p*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+u*o,d=d*m+p*o,h=h*m+x*o;let y=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=y,c*=y,d*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],h=r[a],f=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+d*h+l*u-c*f,t[e+1]=l*p+d*f+c*h-o*u,t[e+2]=c*p+d*u+o*f-l*h,t[e+3]=d*p-o*h-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),h=o(r/2),f=l(i/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*d*h+c*u*p,this._y=c*u*h-f*d*p,this._z=c*d*p+f*u*h,this._w=c*d*h-f*u*p;break;case"YXZ":this._x=f*d*h+c*u*p,this._y=c*u*h-f*d*p,this._z=c*d*p-f*u*h,this._w=c*d*h+f*u*p;break;case"ZXY":this._x=f*d*h-c*u*p,this._y=c*u*h+f*d*p,this._z=c*d*p+f*u*h,this._w=c*d*h-f*u*p;break;case"ZYX":this._x=f*d*h-c*u*p,this._y=c*u*h+f*d*p,this._z=c*d*p-f*u*h,this._w=c*d*h+f*u*p;break;case"YZX":this._x=f*d*h+c*u*p,this._y=c*u*h+f*d*p,this._z=c*d*p-f*u*h,this._w=c*d*h-f*u*p;break;case"XZY":this._x=f*d*h-c*u*p,this._y=c*u*h-f*d*p,this._z=c*d*p+f*u*h,this._w=c*d*h+f*u*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=i+o+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*d,this.y=i+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Y0.copy(this).projectOnVector(t),this.sub(Y0)}reflect(t){return this.sub(Y0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Y0=new I,Qc=new ai,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],A=s[4],w=s[7],R=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*g+o*A+l*T,r[6]=a*m+o*w+l*_,r[1]=c*x+d*y+h*R,r[4]=c*g+d*A+h*T,r[7]=c*m+d*w+h*_,r[2]=f*x+u*y+p*R,r[5]=f*g+u*A+p*T,r[8]=f*m+u*w+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*a-o*c,f=o*l-d*r,u=c*r-a*l,p=e*h+i*f+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-d*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($0.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($0.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$0=new te,td=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ed=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){let n={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xr]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:td,fromXYZ:ed,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:td,fromXYZ:ed,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),n}var ge=qu();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=vr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yu=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Z0(s[a].image)):r.push(Z0(s[a]))}else r=Z0(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Z0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var $u=0,J0=new I,an=class n extends ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,r=nn,a=as,o=Jn,l=Mn,c=n.DEFAULT_ANISOTROPY,d=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ys(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(J0).x}get height(){return this.source.getSize(J0).y}get depth(){return this.source.getSize(J0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Hl;an.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(u+1)/2,R=(m+1)/2,T=(d+f)/4,_=(h+x)/4,E=(p+g)/4;return A>w&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=T/i,r=_/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(f-d)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends ri{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends so{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mr=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,d,h,f,u,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,h,f,u,p,x,g)}set(t,e,i,s,r,a,o,l,c,d,h,f,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=f,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*d,u=a*h,p=o*d,x=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=u+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,u=l*h,p=c*d,x=c*h;e[0]=f+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*h,e[5]=a*d,e[9]=-o,e[2]=u*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,u=l*h,p=c*d,x=c*h;e[0]=f-x*o,e[4]=-a*h,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*d,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,u=a*h,p=o*d,x=o*h;e[0]=l*d,e[4]=p*c-u,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*d,e[4]=x-f*h,e[8]=p*h+u,e[1]=h,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*h+p,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+x,e[5]=a*d,e[9]=u*h-p,e[2]=p*h-u,e[6]=o*d,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zu,t,Ju)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ci.crossVectors(i,Tn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ci.crossVectors(i,Tn)),Ci.normalize(),xa.crossVectors(Tn,Ci),s[0]=Ci.x,s[4]=xa.x,s[8]=Tn.x,s[1]=Ci.y,s[5]=xa.y,s[9]=Tn.y,s[2]=Ci.z,s[6]=xa.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],A=i[7],w=i[11],R=i[15],T=s[0],_=s[4],E=s[8],O=s[12],C=s[1],U=s[5],H=s[9],F=s[13],B=s[2],W=s[6],Z=s[10],k=s[14],Y=s[3],N=s[7],X=s[11],it=s[15];return r[0]=a*T+o*C+l*B+c*Y,r[4]=a*_+o*U+l*W+c*N,r[8]=a*E+o*H+l*Z+c*X,r[12]=a*O+o*F+l*k+c*it,r[1]=d*T+h*C+f*B+u*Y,r[5]=d*_+h*U+f*W+u*N,r[9]=d*E+h*H+f*Z+u*X,r[13]=d*O+h*F+f*k+u*it,r[2]=p*T+x*C+g*B+m*Y,r[6]=p*_+x*U+g*W+m*N,r[10]=p*E+x*H+g*Z+m*X,r[14]=p*O+x*F+g*k+m*it,r[3]=y*T+A*C+w*B+R*Y,r[7]=y*_+A*U+w*W+R*N,r[11]=y*E+A*H+w*Z+R*X,r[15]=y*O+A*F+w*k+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*u-c*f,A=o*u-c*h,w=o*f-l*h,R=a*u-c*d,T=a*f-l*d,_=a*h-o*d;return e*(x*y-g*A+m*w)-i*(p*y-g*R+m*T)+s*(p*A-x*R+m*_)-r*(p*w-x*T+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*o-i*a,A=e*l-s*a,w=e*c-r*a,R=i*l-s*o,T=i*c-r*o,_=s*c-r*l,E=d*x-h*p,O=d*g-f*p,C=d*m-u*p,U=h*g-f*x,H=h*m-u*x,F=f*m-u*g,B=y*F-A*H+w*U+R*C-T*O+_*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(o*F-l*H+c*U)*W,t[1]=(s*H-i*F-r*U)*W,t[2]=(x*_-g*T+m*R)*W,t[3]=(f*T-h*_-u*R)*W,t[4]=(l*C-a*F-c*O)*W,t[5]=(e*F-s*C+r*O)*W,t[6]=(g*w-p*_-m*A)*W,t[7]=(d*_-f*w+u*A)*W,t[8]=(a*H-o*C+c*E)*W,t[9]=(i*C-e*H-r*E)*W,t[10]=(p*T-x*w+m*y)*W,t[11]=(h*w-d*T-u*y)*W,t[12]=(o*O-a*U-l*E)*W,t[13]=(e*U-i*O+s*E)*W,t[14]=(x*A-p*R-g*y)*W,t[15]=(d*R-h*A+f*y)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,h=o+o,f=r*c,u=r*d,p=r*h,x=a*d,g=a*h,m=o*h,y=l*c,A=l*d,w=l*h,R=i.x,T=i.y,_=i.z;return s[0]=(1-(x+m))*R,s[1]=(u+w)*R,s[2]=(p-A)*R,s[3]=0,s[4]=(u-w)*T,s[5]=(1-(f+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+A)*_,s[9]=(g-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,d=1/o,h=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=d,Hn.elements[5]*=d,Hn.elements[6]*=d,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,e.setFromRotationMatrix(Hn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Dn,l=!1){let c=this.elements,d=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Dn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Dn,l=!1){let c=this.elements,d=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Dn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ps=new I,Hn=new Me,Zu=new I(0,0,0),Ju=new I(1,1,1),Ci=new I,xa=new I,Tn=new I,nd=new Me,id=new ai,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return id.setFromEuler(this),this.setFromQuaternion(id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ku=0,sd=new I,ms=new ai,mi=new Me,ya=new I,dr=new I,ju=new I,Qu=new ai,rd=new I(1,0,0),ad=new I(0,1,0),od=new I(0,0,1),ld={type:"added"},tp={type:"removed"},gs={type:"childadded",child:null},K0={type:"childremoved",child:null},j0=!0,Q0=!0,vn=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new Mi,i=new ai,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new te}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=j0,this.matrixWorldAutoUpdate=Q0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(rd,t)}rotateY(t){return this.rotateOnAxis(ad,t)}rotateZ(t){return this.rotateOnAxis(od,t)}translateOnAxis(t,e){return sd.copy(t).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rd,t)}translateY(t){return this.translateOnAxis(ad,t)}translateZ(t){return this.translateOnAxis(od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(dr,ya,this.up):mi.lookAt(ya,dr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(mi),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ld),gs.child=t,this.dispatchEvent(gs),gs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tp),K0.child=t,this.dispatchEvent(K0),K0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ld),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,ju),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Qu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),h=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),j0}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),j0=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Q0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Q0=t}};vn.DEFAULT_UP=new I(0,1,0);var Un=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ep={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ep)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function tl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ge.workingColorSpace){if(t=Hu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=tl(a,r,t+1/3),this.g=tl(a,r,t),this.b=tl(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function i(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let i=uh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ge.workingToColorSpace(dn.copy(this),t),Math.round(ce(dn.r*255,0,255))*65536+Math.round(ce(dn.g*255,0,255))*256+Math.round(ce(dn.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Re){ge.workingToColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Yi),Wn.s===0&&(Wn.h=Yi.h),Yi.s===0&&(Yi.h=Wn.h);let i=q0(Wn.h,Yi.h,e),s=q0(Wn.s,Yi.s,e),r=q0(Wn.l,Yi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Gt;Gt.NAMES=uh;var Ns=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new I,gi=new I,el=new I,_i=new I,_s=new I,xs=new I,cd=new I,nl=new I,il=new I,sl=new I,rl=new Ie,al=new Ie,ol=new Ie,Sr=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),gi.subVectors(i,e),el.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(gi),l=Xn.dot(el),c=gi.dot(gi),d=gi.dot(el),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,u=(c*l-o*d)*f,p=(a*d-o*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(t,e),al.fromBufferAttribute(t,i),ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rl,r.x),a.addScaledVector(al,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),gi.subVectors(t,e),Xn.cross(gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Xn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,i),xs.subVectors(r,i),nl.subVectors(t,i);let l=_s.dot(nl),c=xs.dot(nl);if(l<=0&&c<=0)return e.copy(i);il.subVectors(t,s);let d=_s.dot(il),h=xs.dot(il);if(d>=0&&h<=d)return e.copy(s);let f=l*h-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(_s,a);sl.subVectors(t,r);let u=_s.dot(sl),p=xs.dot(sl);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(xs,o);let g=d*p-u*h;if(g<=0&&h-d>=0&&u-p>=0)return cd.subVectors(r,s),o=(h-d)/(h-d+(u-p)),e.copy(s).addScaledVector(cd,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(_s,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),Ma.subVectors(this.max,hr),ys.subVectors(t.a,hr),vs.subVectors(t.b,hr),Ms.subVectors(t.c,hr),!ll(np,ys,vs,Ms,Ma)))return!1;Pi.subVectors(vs,ys),Ii.subVectors(Ms,vs),$i.subVectors(ys,Ms);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return ll(e,ys,vs,Ms,Ma)?(Sa.crossVectors(Pi,Ii),e=[Sa.x,Sa.y,Sa.z],ll(e,ys,vs,Ms,Ma)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,va=new Fn,ys=new I,vs=new I,Ms=new I,Pi=new I,Ii=new I,$i=new I,hr=new I,Ma=new I,Sa=new I,Zi=new I,np=[1,0,0,0,1,0,0,0,1];function ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zi.fromArray(n,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ze=new I,wa=new ct,ip=0,ke=class extends ri{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lh,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xu(t,this.array)}};var wr=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Tr=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Je=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},sp=new Fn,fr=new I,cl=new I,Us=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(cl)),this.expandByPoint(fr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rp=0,Ln=new Me,dl=new vn,Ss=new I,An=new Fn,ur=new Fn,ei=new I,Ta=new I,Aa=new I,_n=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Tr:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,An.min),Aa.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Ta.addVectors(An.min,ur.min),Aa.addVectors(An.max,ur.max),An.expandByPoint(Ta),An.expandByPoint(Aa)):(An.expandByPoint(ur.min),An.expandByPoint(ur.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ei.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),ei.add(Ss)),s=Math.max(s,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new I,l[O]=new I;let d=new I,h=new I,f=new I,u=new ct,p=new ct,x=new ct,g=new I,m=new I;function y(O,C,U){c[O]=c[C]=c[U]=1,d.fromBufferAttribute(i,O),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),u.fromBufferAttribute(r,O),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,U),h.sub(d),f.sub(d),p.sub(u),x.sub(u);let H=1/(p.x*x.y-x.x*p.y);isFinite(H)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(H),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(H),o[O].add(g),o[C].add(g),o[U].add(g),l[O].add(m),l[C].add(m),l[U].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,C=A.length;O<C;++O){let U=A[O],H=U.start,F=U.count;for(let B=H,W=Math.min(t.count,H+F);B<W;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new I,R=new I,T=new I,_=new I;function E(O){T.fromBufferAttribute(s,O),_.copy(T);let C=o[O];w.copy(C),w.sub(T.multiplyScalar(T.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),R.crossVectors(_,C);let H=R.dot(l[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,H)}for(let O=0,C=i.count;O<C;++O)c[O]&&E(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,d=new I,h=new I;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,h=o.normalized,f=new c.constructor(l.length*d),u=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*d;for(let m=0;m<d;m++)f[p++]=c[u++]}return new ke(f,d,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let f=c[d],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){let u=c[h];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],h=r[c];for(let f=0,u=h.length;f<u;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hl=new I,ap=new I,op=new te,Yn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hl.subVectors(i,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||op.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lp=0,Di=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Xs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Nl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new I,fl=new I,Ea=new I,ba=new I,Ar=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fl.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),o=ba.dot(this.direction),l=-ba.dot(Ea),c=ba.lengthSq(),d=Math.abs(1-a*a),h,f,u,p;if(d>0)if(h=a*l-o,f=a*o-l,p=r*d,h>=0)if(f>=-p)if(f<=p){let x=1/d;h*=x,f*=x,u=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),u=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fl).addScaledVector(Ea,f),u}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,y=i.y-a.y,A=i.z-a.z,w=Math.abs(l),R=Math.abs(c),T=Math.abs(d),_,E,O,C,U,H,F,B,W,Z,k,Y;if(w>=R&&w>=T?(O=l,H=h,W=p,Y=m,l>=0?(_=c,E=d,C=f,U=u,F=x,B=g,Z=y,k=A):(_=d,E=c,C=u,U=f,F=g,B=x,Z=A,k=y)):R>=T?(O=c,H=f,W=x,Y=y,c>=0?(_=d,E=l,C=u,U=h,F=g,B=p,Z=A,k=m):(_=l,E=d,C=h,U=u,F=p,B=g,Z=m,k=A)):(O=d,H=u,W=g,Y=A,d>=0?(_=l,E=c,C=h,U=f,F=p,B=x,Z=m,k=y):(_=c,E=l,C=f,U=h,F=x,B=p,Z=y,k=m)),O===0)return null;let N=_/O,X=E/O,it=1/O,xt=C-N*H,Pt=U-X*H,$=F-N*W,ut=B-X*W,It=Z-N*Y,kt=k-X*Y,Tt=It*ut-kt*$,Xt=xt*kt-Pt*It,Ne=$*Pt-ut*xt;if(s){if(Tt<0||Xt<0||Ne<0)return null}else if((Tt<0||Xt<0||Ne<0)&&(Tt>0||Xt>0||Ne>0))return null;let Yt=Tt+Xt+Ne;if(Yt===0)return null;let le=it*(Tt*H+Xt*W+Ne*Y);return(Yt>0?le<0:le>0)?null:this.at(le/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dd=new Me,Ji=new Ar,Ra=new Us,hd=new I,Ca=new I,Pa=new I,Ia=new I,fd=new I,ud=new I,pd=new I,La=new ct,Da=new ct,Na=new ct,ul=new Ie,Ua=new Ie,md=new I,Fa=new I,fn=class extends vn{constructor(t=new _n,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ua.setScalar(0);for(let c=0,d=a.length;c<d;c++){let h=l[c];h!==0&&(ul.fromBufferAttribute(a[c],e),o?Ua.addScaledVector(ul,h):Ua.addScaledVector(ul.sub(i),h))}i.add(Ua)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Ra.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ra,hd)===null||Ji.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(dd.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(dd),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,u.start),A=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let w=y,R=A;w<R;w+=3){let T=o.getX(w),_=o.getX(w+1),E=o.getX(w+2);s=Oa(this,m,t,i,c,d,h,T,_,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),A=o.getX(g+1),w=o.getX(g+2);s=Oa(this,a,t,i,c,d,h,y,A,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,u.start),A=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let w=y,R=A;w<R;w+=3){let T=w,_=w+1,E=w+2;s=Oa(this,m,t,i,c,d,h,T,_,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let y=g,A=g+1,w=g+2;s=Oa(this,a,t,i,c,d,h,y,A,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function cp(n,t,e,i,s,r,a,o){let l;if(t.side===sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fa);return c<e.near||c>e.far?null:{distance:c,point:Fa.clone(),object:n}}function Oa(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ca),n.getVertexAttribute("position",l,Pa),n.getVertexAttribute("position",c,Ia);let d=cp(n,t,e,i,Ca,Pa,Ia,md);if(d){let h=new I;Sr.getBarycoord(md,Ca,Pa,Ia,h),s&&(n.getVertexAttribute("uv",o,La),n.getVertexAttribute("uv",l,Da),n.getVertexAttribute("uv",c,Na),d.uv=new ct().addScaledVector(La,h.x).addScaledVector(Da,h.y).addScaledVector(Na,h.z)),r&&(n.getVertexAttribute("uv1",o,La),n.getVertexAttribute("uv1",l,Da),n.getVertexAttribute("uv1",c,Na),d.uv1=new ct().addScaledVector(La,h.x).addScaledVector(Da,h.y).addScaledVector(Na,h.z)),a&&(n.getVertexAttribute("normal",o,fd),n.getVertexAttribute("normal",l,ud),n.getVertexAttribute("normal",c,pd),d.normal=new I().addScaledVector(fd,h.x).addScaledVector(ud,h.y).addScaledVector(pd,h.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Sr.getNormal(Ca,Pa,Ia,f.normal),d.face=f,d.barycoord=h}return d}var ao=class extends an{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ze,d=ze,h,f){super(null,a,o,l,c,d,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new Us,dp=new ct(.5,.5),Ba=new I,Ni=class{constructor(t=new Yn,e=new Yn,i=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],f=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],A=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,u-d,m-p,R-y).normalize(),s[1].setComponents(c+a,u+d,m+p,R+y).normalize(),s[2].setComponents(c+o,u+h,m+x,R+A).normalize(),s[3].setComponents(c-o,u-h,m-x,R-A).normalize(),i)s[4].setComponents(l,f,g,w).normalize(),s[5].setComponents(c-l,u-f,m-g,R-w).normalize();else if(s[4].setComponents(c-l,u-f,m-g,R-w).normalize(),e===Dn)s[5].setComponents(c+l,u+f,m+g,R+w).normalize();else if(e===Cs)s[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=dp.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new Me,oo=class n{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ni),i[s].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Er=class extends an{constructor(t=[],e=Ti,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends an{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends an{constructor(t,e,i=Zn,s,r,a,o=ze,l=ze,c,d=si,h=1){if(d!==si&&d!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Si{constructor(t,e=Zn,i=Ti,s,r,a=ze,o=ze,l,c=si){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class n extends _n{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(h,2));function p(x,g,m,y,A,w,R,T,_,E,O){let C=w/_,U=R/E,H=w/2,F=R/2,B=T/2,W=_+1,Z=E+1,k=0,Y=0,N=new I;for(let X=0;X<Z;X++){let it=X*U-F;for(let xt=0;xt<W;xt++){let Pt=xt*C-H;N[x]=Pt*y,N[g]=it*A,N[m]=B,c.push(N.x,N.y,N.z),N[x]=0,N[g]=0,N[m]=T>0?1:-1,d.push(N.x,N.y,N.z),h.push(xt/_),h.push(1-X/E),k+=1}}for(let X=0;X<E;X++)for(let it=0;it<_;it++){let xt=f+it+W*X,Pt=f+it+W*(X+1),$=f+(it+1)+W*(X+1),ut=f+(it+1)+W*X;l.push(xt,Pt,ut),l.push(Pt,$,ut),Y+=6}o.addGroup(u,Y,O),u+=Y,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,u=(a-d)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new Me;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fs=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*d-u*h+this.aX,c=f*h+u*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lo=class extends Fs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,u=(o-a)/d-(l-a)/(d+h)+(l-o)/h;f*=d,u*=d,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var _d=new I,xd=new I,pl=new sc,ml=new sc,gl=new sc,Os=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(xd.subVectors(s[0],s[1]).add(s[0]),c=xd);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(_d.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=_d),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),pl.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,p,x,g),ml.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,p,x,g),gl.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,p,x,g)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),ml.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),gl.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return i.set(pl.calc(l),ml.calc(l),gl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function hp(n,t){let e=1-n;return e*e*t}function fp(n,t){return 2*(1-n)*n*t}function up(n,t){return n*n*t}function mr(n,t,e,i){return hp(n,t)+fp(n,e)+up(n,i)}function pp(n,t){let e=1-n;return e*e*e*t}function mp(n,t){let e=1-n;return 3*e*e*n*t}function gp(n,t){return 3*(1-n)*n*n*t}function _p(n,t){return n*n*n*t}function gr(n,t,e,i,s){return pp(n,t)+mp(n,e)+gp(n,i)+_p(n,s)}var Pr=class extends bn{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends bn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ir=class extends bn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends bn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends bn{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends bn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(yd(o,l.x,c.x,d.x,h.x),yd(o,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:Os,CubicBezierCurve:Pr,CubicBezierCurve3:co,EllipseCurve:Fs,LineCurve:Ir,LineCurve3:ho,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:Dr,SplineCurve:Nr}),uo=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qi=class extends uo{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ir(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Lr(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Pr(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Nr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Fs(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bs=class extends Qi{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Qi().fromJSON(s))}return this}};function xp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ph(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=wp(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let d=o,h=l;for(let f=e;f<s;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>d&&(d=u),p>h&&(h=p)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Ur(r,a,e,o,l,c,0),a}function ph(n,t,e,i,s){let r;if(s===Np(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=vd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=vd(a/i|0,n[a],n[a+1],r);return r&&ks(r,r.next)&&(Or(r),r=r.next),r}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||Be(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ur(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Rp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?vp(n,i,s,r):yp(n)){t.push(l.i,n.i,c.i),Or(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Mp(ts(n),t),Ur(n,t,e,i,s,r,2)):a===2&&Sp(n,t,e,i,s,r):Ur(ts(n),t,e,i,s,r,1);break}}}function yp(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,d=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=d&&p.x<=f&&p.y>=h&&p.y<=u&&pr(s,o,r,l,a,c,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vp(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,h=r.y,f=a.y,u=Math.min(o,l,c),p=Math.min(d,h,f),x=Math.max(o,l,c),g=Math.max(d,h,f),m=Sl(u,p,t,e,i),y=Sl(x,g,t,e,i),A=n.prevZ,w=n.nextZ;for(;A&&A.z>=m&&w&&w.z<=y;){if(A.x>=u&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&pr(o,d,l,h,c,f,A.x,A.y)&&Be(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=u&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&pr(o,d,l,h,c,f,w.x,w.y)&&Be(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=m;){if(A.x>=u&&A.x<=x&&A.y>=p&&A.y<=g&&A!==s&&A!==a&&pr(o,d,l,h,c,f,A.x,A.y)&&Be(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&pr(o,d,l,h,c,f,w.x,w.y)&&Be(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Mp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ks(i,s)&&gh(i,e,e.next,s)&&Fr(i,s)&&Fr(s,i)&&(t.push(i.i,e.i,s.i),Or(e),Or(e.next),e=n=s),e=e.next}while(e!==n);return ts(e)}function Sp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ip(a,o)){let l=_h(a,o);a=ts(a,a.next),l=ts(l,l.next),Ur(a,t,e,i,s,r,0),Ur(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wp(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ph(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Pp(c))}s.sort(Tp);for(let r=0;r<s.length;r++)e=Ap(s[r],e);return e}function Tp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ap(n,t){let e=Ep(n,t);if(!e)return t;let i=_h(e,n);return ts(i,i.next),ts(e,e.next)}function Ep(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&mh(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Fr(e,n)&&(h<d||h===d&&(e.x>a.x||e.x===a.x&&bp(a,e)))&&(a=e,d=h)}e=e.next}while(e!==o);return a}function bp(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function Rp(n,t,e,i){let s=n;do s.z===0&&(s.z=Sl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Sl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Pp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function mh(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function pr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&mh(n,t,e,i,s,r,a,o)}function Ip(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Lp(n,t)&&(Fr(n,t)&&Fr(t,n)&&Dp(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||ks(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function gh(n,t,e,i){let s=za(Be(n,t,e)),r=za(Be(n,t,i)),a=za(Be(e,i,n)),o=za(Be(e,i,t));return!!(s!==r&&a!==o||s===0&&ka(n,e,t)||r===0&&ka(n,i,t)||a===0&&ka(e,n,i)||o===0&&ka(e,t,i))}function ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function Lp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Fr(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function Dp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _h(n,t){let e=wl(n.i,n.x,n.y),i=wl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function vd(n,t,e,i){let s=wl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Or(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Np(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Tl=class{static triangulate(t,e,i=2){return xp(t,e,i)}},ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Md(t),Sd(i,t);let a=t.length;e.forEach(Md);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Sd(i,e[l]);let o=Tl.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Md(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Sd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Br=class n extends _n{constructor(t=new Bs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Up,A,w=!1,R,T,_,E;if(m){A=m.getSpacedPoints(d),w=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(d,nt),T=new I,_=new I,E=new I}f||(g=0,u=0,p=0,x=0);let O=o.extractPoints(c),C=O.shape,U=O.holes;!ji.isClockWise(C)&&(C=C.reverse());for(let nt=0,pt=U.length;nt<pt;nt++){let lt=U[nt];ji.isClockWise(lt)&&(U[nt]=lt.reverse())}function F(nt){let lt=10000000000000001e-36,Lt=nt[0];for(let St=1;St<=nt.length;St++){let ne=St%nt.length,Bt=nt[ne],de=Bt.x-Lt.x,pe=Bt.y-Lt.y,ve=de*de+pe*pe,D=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Lt.x),Math.abs(Lt.y)),Ye=lt*D*D;if(ve<=Ye){nt.splice(ne,1),St--;continue}Lt=Bt}}F(C),U.forEach(F);let B=U.length,W=C;for(let nt=0;nt<B;nt++){let pt=U[nt];C=C.concat(pt)}function Z(nt,pt,lt){return pt||Zt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,lt)}let k=C.length;function Y(nt,pt,lt){let Lt,St,ne,Bt=nt.x-pt.x,de=nt.y-pt.y,pe=lt.x-nt.x,ve=lt.y-nt.y,D=Bt*Bt+de*de,Ye=Bt*ve-de*pe;if(Math.abs(Ye)>Number.EPSILON){let he=Math.sqrt(D),Ee=Math.sqrt(pe*pe+ve*ve),ht=pt.x-de/he,Ve=pt.y+Bt/he,$t=lt.x-ve/Ee,ee=lt.y+pe/Ee,b=(($t-ht)*ve-(ee-Ve)*pe)/(Bt*ve-de*pe);Lt=ht+Bt*b-nt.x,St=Ve+de*b-nt.y;let v=Lt*Lt+St*St;if(v<=2)return new ct(Lt,St);ne=Math.sqrt(v/2)}else{let he=!1;Bt>Number.EPSILON?pe>Number.EPSILON&&(he=!0):Bt<-Number.EPSILON?pe<-Number.EPSILON&&(he=!0):Math.sign(de)===Math.sign(ve)&&(he=!0),he?(Lt=-de,St=Bt,ne=Math.sqrt(D)):(Lt=Bt,St=de,ne=Math.sqrt(D/2))}return new ct(Lt/ne,St/ne)}let N=[];for(let nt=0,pt=W.length,lt=pt-1,Lt=nt+1;nt<pt;nt++,lt++,Lt++)lt===pt&&(lt=0),Lt===pt&&(Lt=0),N[nt]=Y(W[nt],W[lt],W[Lt]);let X=[],it,xt=N.concat();for(let nt=0,pt=B;nt<pt;nt++){let lt=U[nt];it=[];for(let Lt=0,St=lt.length,ne=St-1,Bt=Lt+1;Lt<St;Lt++,ne++,Bt++)ne===St&&(ne=0),Bt===St&&(Bt=0),it[Lt]=Y(lt[Lt],lt[ne],lt[Bt]);X.push(it),xt=xt.concat(it)}let Pt;if(g===0)Pt=ji.triangulateShape(W,U);else{let nt=[],pt=[];for(let lt=0;lt<g;lt++){let Lt=lt/g,St=u*Math.cos(Lt*Math.PI/2),ne=p*Math.sin(Lt*Math.PI/2)+x;for(let Bt=0,de=W.length;Bt<de;Bt++){let pe=Z(W[Bt],N[Bt],ne);Xt(pe.x,pe.y,-St),Lt===0&&nt.push(pe)}for(let Bt=0,de=B;Bt<de;Bt++){let pe=U[Bt];it=X[Bt];let ve=[];for(let D=0,Ye=pe.length;D<Ye;D++){let he=Z(pe[D],it[D],ne);Xt(he.x,he.y,-St),Lt===0&&ve.push(he)}Lt===0&&pt.push(ve)}}Pt=ji.triangulateShape(nt,pt)}let $=Pt.length,ut=p+x;for(let nt=0;nt<k;nt++){let pt=f?Z(C[nt],xt[nt],ut):C[nt];w?(_.copy(R.normals[0]).multiplyScalar(pt.x),T.copy(R.binormals[0]).multiplyScalar(pt.y),E.copy(A[0]).add(_).add(T),Xt(E.x,E.y,E.z)):Xt(pt.x,pt.y,0)}for(let nt=1;nt<=d;nt++)for(let pt=0;pt<k;pt++){let lt=f?Z(C[pt],xt[pt],ut):C[pt];w?(_.copy(R.normals[nt]).multiplyScalar(lt.x),T.copy(R.binormals[nt]).multiplyScalar(lt.y),E.copy(A[nt]).add(_).add(T),Xt(E.x,E.y,E.z)):Xt(lt.x,lt.y,h/d*nt)}for(let nt=g-1;nt>=0;nt--){let pt=nt/g,lt=u*Math.cos(pt*Math.PI/2),Lt=p*Math.sin(pt*Math.PI/2)+x;for(let St=0,ne=W.length;St<ne;St++){let Bt=Z(W[St],N[St],Lt);Xt(Bt.x,Bt.y,h+lt)}for(let St=0,ne=U.length;St<ne;St++){let Bt=U[St];it=X[St];for(let de=0,pe=Bt.length;de<pe;de++){let ve=Z(Bt[de],it[de],Lt);w?Xt(ve.x,ve.y+A[d-1].y,A[d-1].x+lt):Xt(ve.x,ve.y,h+lt)}}}It(),kt();function It(){let nt=s.length/3;if(f){let pt=0,lt=k*pt;for(let Lt=0;Lt<$;Lt++){let St=Pt[Lt];Ne(St[2]+lt,St[1]+lt,St[0]+lt)}pt=d+g*2,lt=k*pt;for(let Lt=0;Lt<$;Lt++){let St=Pt[Lt];Ne(St[0]+lt,St[1]+lt,St[2]+lt)}}else{for(let pt=0;pt<$;pt++){let lt=Pt[pt];Ne(lt[2],lt[1],lt[0])}for(let pt=0;pt<$;pt++){let lt=Pt[pt];Ne(lt[0]+k*d,lt[1]+k*d,lt[2]+k*d)}}i.addGroup(nt,s.length/3-nt,0)}function kt(){let nt=s.length/3,pt=0;Tt(W,pt),pt+=W.length;for(let lt=0,Lt=U.length;lt<Lt;lt++){let St=U[lt];Tt(St,pt),pt+=St.length}i.addGroup(nt,s.length/3-nt,1)}function Tt(nt,pt){let lt=nt.length;for(;--lt>=0;){let Lt=lt,St=lt-1;St<0&&(St=nt.length-1);for(let ne=0,Bt=d+g*2;ne<Bt;ne++){let de=k*ne,pe=k*(ne+1),ve=pt+Lt+de,D=pt+St+de,Ye=pt+St+pe,he=pt+Lt+pe;Yt(ve,D,Ye,he)}}}function Xt(nt,pt,lt){l.push(nt),l.push(pt),l.push(lt)}function Ne(nt,pt,lt){le(nt),le(pt),le(lt);let Lt=s.length/3,St=y.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);_e(St[0]),_e(St[1]),_e(St[2])}function Yt(nt,pt,lt,Lt){le(nt),le(pt),le(Lt),le(pt),le(lt),le(Lt);let St=s.length/3,ne=y.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);_e(ne[0]),_e(ne[1]),_e(ne[3]),_e(ne[1]),_e(ne[2]),_e(ne[3])}function le(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function _e(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Fp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fo[s.type]().fromJSON(s)),new n(i,t.options)}},Up={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,d)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],h=t[i*3+2],f=t[s*3],u=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-h),new ct(f,1-p),new ct(x,1-m)]:[new ct(o,1-l),new ct(d,1-h),new ct(u,1-p),new ct(g,1-m)]}};function Fp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var oi=class n extends _n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,h=t/o,f=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<d;m++){let y=m*f-a;for(let A=0;A<c;A++){let w=A*h-r;p.push(w,-y,0),x.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let A=y+c*m,w=y+c*(m+1),R=y+1+c*(m+1),T=y+1+c*m;u.push(A,w,T),u.push(w,R,T)}this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class n extends _n{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new I,f=new I,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],A=m/i,w=a+A*o,R=t*Math.cos(w),T=Math.sqrt(t*t-R*R),_=0;m===0&&a===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let O=E/e,C=s+O*r;h.x=-T*Math.cos(C),h.y=R,h.z=T*Math.sin(C),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(O+_,1-A),y.push(c++)}d.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let A=d[m][y+1],w=d[m][y],R=d[m+1][y],T=d[m+1][y+1];(m!==0||a>0)&&u.push(A,w,T),(m!==i-1||l<Math.PI)&&u.push(w,R,T)}this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class n extends _n{constructor(t=new Dr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ct,d=new I,h=[],f=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(u,2));function x(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),y(),m()}function g(A){d=t.getPointAt(A/e,d);let w=a.normals[A],R=a.binormals[A];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,E=Math.sin(_),O=-Math.cos(_);l.x=O*w.x+E*R.x,l.y=O*w.y+E*R.y,l.z=O*w.z+E*R.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let w=1;w<=s;w++){let R=(s+1)*(A-1)+(w-1),T=(s+1)*A+(w-1),_=(s+1)*A+w,E=(s+1)*(A-1)+w;p.push(R,T,E),p.push(T,_,E)}}function y(){for(let A=0;A<=e;A++)for(let w=0;w<=s;w++)c.x=A/e,c.y=w/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(wd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let s in i)t[s]=i[s]}return t}function wd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Op(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var xh={clone:ls,merge:pn},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends On{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},es=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=f0,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zs=class extends es{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var mo=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Va(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Fi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vl:r=t,o=2*e-i;break;case Ml:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vl:a=t,l=2*i-e;break;case Ml:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,A=(-1-u)*g+(1.5+u)*x+.5*p,w=u*g-u*x;for(let R=0;R!==o;++R)r[R]=m*a[d+R]+y*a[c+R]+A*a[l+R]+w*a[h+R];return r}},xo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),h=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*d;return r}},yo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends Fi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=u*f+p*2,y=h[m],A=h[m+1],w=t*f+p*2,R=d[w],T=d[w+1],_=Vp(i,e,y,R,s);r[p]=yh(_,x,A,T,g)}return r}};function yh(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function zp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Vp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=yh(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=zp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Va(t.settings)&&(i.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Va(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Va(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,f=h-i,u=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[f+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ad(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=eo;var Oi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=_r;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Mo.prototype.ValueTypeName="color";var So=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="number";var wo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new wo(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=_r;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=c.length;h<f;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vh=new Ao,Eo=class{constructor(t){this.manager=t!==void 0?t:vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gs=class extends Vs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_l=new Me,Ed=new I,bd=new I,Vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ed),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_l,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ga=new I,Ha=new ai,ni=new I,Gr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Ha,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ga,Ha,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new I,Rd=new ct,Cd=new ct,hn=class extends Gr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(X0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(X0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Rd,Cd),e.subVectors(Cd,Rd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(X0*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Al=class extends Vr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Hr=class extends Vs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ns=class extends Gr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},El=class extends Vr{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new El}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,As=1,Hs=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ts,As,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ts,As,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ts,As,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ts,As,t,e);o.layers=this.layers,this.add(o);let l=new hn(Ts,As,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},bo=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ac="\\[\\]\\.:\\/",Gp=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",Hp="[^"+ac.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",oc),Xp=/(WCOD+)?/.source.replace("WCOD",Hp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),$p=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Zp=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],bl=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(i)||Wa.includes(e.objectIndex)||Wa.includes(s)||Wa.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=bl;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var Pd=new Me,Xr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ar(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(t,e=!0,i=[]){return Rl(t,this,i,e),i.sort(Id),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rl(t[s],this,i,e);return i.sort(Id),i}};function Id(n,t){return n.distance-t.distance}function Rl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Rl(r[a],t,e,!0)}}var Cl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function lc(n,t,e,i){let s=Jp(i);switch(e){case Zl:return n*t;case Kl:return n*t/s.components*s.byteLength;case Do:return n*t/s.components*s.byteLength;case Vi:return n*t*2/s.components*s.byteLength;case No:return n*t*2/s.components*s.byteLength;case Jl:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Uo:return n*t*4/s.components*s.byteLength;case Zr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oo:case ko:return Math.max(n,16)*Math.max(t,8)/4;case Fo:case Bo:return Math.max(n,8)*Math.max(t,8)/2;case zo:case Vo:case Ho:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Qr:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case t0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case e0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case n0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case i0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case s0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case r0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case a0:case o0:case l0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case c0:case d0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ta:case h0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jp(n){switch(n){case Mn:case Xl:return{byteLength:1,components:1};case qs:case ql:case un:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case Zn:case Po:case Sn:return{byteLength:4,components:1};case Yl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gh(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jp(n){let t=new WeakMap;function e(l,c){let d=l.array,h=l.usage,f=d.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,d,h),l.onUploadCallback();let p;if(d instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=n.HALF_FLOAT;else if(d instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=n.SHORT;else if(d instanceof Uint32Array)p=n.UNSIGNED_INT;else if(d instanceof Int32Array)p=n.INT;else if(d instanceof Int8Array)p=n.BYTE;else if(d instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,d){let h=c.array,f=c.updateRanges;if(n.bindBuffer(d,l),f.length===0)n.bufferSubData(d,0,h);else{f.sort(s);let u=0;for(let p=1;p<f.length;p++){let x=f[u],g=f[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let g=f[p];n.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rm=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ANISOTROPY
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zm=`PhysicalMaterial material;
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
#endif`,Jm=`uniform sampler2D dfgLUT;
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
}`,Km=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform float backgroundBlurriness;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,y1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,S1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,A1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Qp,alphahash_pars_fragment:tm,alphamap_fragment:em,alphamap_pars_fragment:nm,alphatest_fragment:im,alphatest_pars_fragment:sm,aomap_fragment:rm,aomap_pars_fragment:am,batching_pars_vertex:om,batching_vertex:lm,begin_vertex:cm,beginnormal_vertex:dm,bsdfs:hm,iridescence_fragment:fm,bumpmap_pars_fragment:um,clipping_planes_fragment:pm,clipping_planes_pars_fragment:mm,clipping_planes_pars_vertex:gm,clipping_planes_vertex:_m,color_fragment:xm,color_pars_fragment:ym,color_pars_vertex:vm,color_vertex:Mm,common:Sm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Em,emissivemap_pars_fragment:bm,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:Fm,fog_fragment:Om,fog_pars_fragment:Bm,gradientmap_pars_fragment:km,lightmap_pars_fragment:zm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Hm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:$m,lights_physical_fragment:Zm,lights_physical_pars_fragment:Jm,lights_fragment_begin:Km,lights_fragment_maps:jm,lights_fragment_end:Qm,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:dg,morphinstance_vertex:hg,morphcolor_vertex:fg,morphnormal_vertex:ug,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:_g,normal_pars_fragment:xg,normal_pars_vertex:yg,normal_vertex:vg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:Eg,packing:bg,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:kg,skinning_vertex:zg,skinnormal_vertex:Vg,specularmap_fragment:Gg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:t1,backgroundCube_frag:e1,cube_vert:n1,cube_frag:i1,depth_vert:s1,depth_frag:r1,distance_vert:a1,distance_frag:o1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:d1,linedashed_frag:h1,meshbasic_vert:f1,meshbasic_frag:u1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:_1,meshnormal_vert:x1,meshnormal_frag:y1,meshphong_vert:v1,meshphong_frag:M1,meshphysical_vert:S1,meshphysical_frag:w1,meshtoon_vert:T1,meshtoon_frag:A1,points_vert:E1,points_frag:b1,shadow_vert:R1,shadow_frag:C1,sprite_vert:P1,sprite_frag:I1},ia=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:wi});r.uniforms.tEquirect.value=e;let a=new fn(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=nn),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},g0=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new fn(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ti||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _0(n,t,e){return new ia(n,{minFilter:as,generateMipmaps:t,type:un,colorSpace:xr,depthBuffer:e})}function Js(n,t,e){return new On({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:sn,blending:wi,depthTest:!1,depthWrite:!1})}function Mh(n){return Js(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sh(n){return Js(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L1=256,wh=256,D1=512,hc=class{constructor(t){this._cubeMapGenerator=new g0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(u0(6/r),16),L1),o=Math.min(2*a,wh),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=_0(a,!1,!1),i.texture.minFilter=nn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(u0(s),wh),D1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_0(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function N1(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},hi={basic:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:pn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:pn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:pn([bt.points,bt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:pn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:pn([bt.common,bt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:pn([bt.sprite,bt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:pn([bt.common,bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:pn([bt.lights,bt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};hi.physical={uniforms:pn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var p0={r:0,b:0,g:0},U1=new Me,Hh=new te;Hh.set(-1,0,0,0,1,0,0,0,1);function F1(n,t,e,i,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,d=null,h=0,f=null,u=new WeakMap,p=null;function x(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Ti||_===zi||_===Yr||_===$r)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=t.get(T)}return T}function g(R){let T=R.background,_=u.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(R,_));let E=R.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==E){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;p===null&&(p=new hc(n)),_.renderTarget=p.fromTexture(T,E,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function m(R){let T=!1,_=x(R);_===null?A(a,o):_&&_.isColor&&(A(_,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(R,T){let _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new fn(new $n(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:ls(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hh),c.material.toneMapped=ge.getTransfer(_.colorSpace)!==Te,(d!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new fn(new oi(2,2),new On({name:"BackgroundMaterial",uniforms:ls(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ge.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB(p0,rc(n)),e.buffers.color.setClear(p0.r,p0.g,p0.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:m,addToRenderList:y,dispose:w}}function O1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(U,H,F,B,W){let Z=!1,k=h(U,B,F,H);r!==k&&(r=k,c(r.object)),Z=u(U,B,F,W),Z&&p(U,B,F,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(U,H,F,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function d(U){return n.deleteVertexArray(U)}function h(U,H,F,B){let W=B.wireframe===!0,Z=i[H.id];Z===void 0&&(Z={},i[H.id]=Z);let k=U.isInstancedMesh===!0?U.id:0,Y=Z[k];Y===void 0&&(Y={},Z[k]=Y);let N=Y[F.id];N===void 0&&(N={},Y[F.id]=N);let X=N[W];return X===void 0&&(X=f(l()),N[W]=X),X}function f(U){let H=[],F=[],B=[];for(let W=0;W<e;W++)H[W]=0,F[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:B,object:U,attributes:{},index:null}}function u(U,H,F,B){let W=r.attributes,Z=H.attributes,k=0,Y=F.getAttributes();for(let N in Y)if(Y[N].location>=0){let it=W[N],xt=Z[N];if(xt===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor)),it===void 0||it.attribute!==xt||xt&&it.data!==xt.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function p(U,H,F,B){let W={},Z=H.attributes,k=0,Y=F.getAttributes();for(let N in Y)if(Y[N].location>=0){let it=Z[N];it===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(it=U.instanceColor));let xt={};xt.attribute=it,it&&it.data&&(xt.data=it.data),W[N]=xt,k++}r.attributes=W,r.attributesNum=k,r.index=B}function x(){let U=r.newAttributes;for(let H=0,F=U.length;H<F;H++)U[H]=0}function g(U){m(U,0)}function m(U,H){let F=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;F[U]=1,B[U]===0&&(n.enableVertexAttribArray(U),B[U]=1),W[U]!==H&&(n.vertexAttribDivisor(U,H),W[U]=H)}function y(){let U=r.newAttributes,H=r.enabledAttributes;for(let F=0,B=H.length;F<B;F++)H[F]!==U[F]&&(n.disableVertexAttribArray(F),H[F]=0)}function A(U,H,F,B,W,Z,k){k===!0?n.vertexAttribIPointer(U,H,F,W,Z):n.vertexAttribPointer(U,H,F,B,W,Z)}function w(U,H,F,B){x();let W=B.attributes,Z=F.getAttributes(),k=H.defaultAttributeValues;for(let Y in Z){let N=Z[Y];if(N.location>=0){let X=W[Y];if(X===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){let it=X.normalized,xt=X.itemSize,Pt=t.get(X);if(Pt===void 0)continue;let $=Pt.buffer,ut=Pt.type,It=Pt.bytesPerElement,kt=ut===n.INT||ut===n.UNSIGNED_INT||X.gpuType===Po;if(X.isInterleavedBufferAttribute){let Tt=X.data,Xt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ne=X.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Yt=0;Yt<N.locationSize;Yt++)m(N.location+Yt,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Yt=0;Yt<N.locationSize;Yt++)g(N.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Yt=0;Yt<N.locationSize;Yt++)A(N.location+Yt,xt/N.locationSize,ut,it,Xt*It,(Ne+xt/N.locationSize*Yt)*It,kt)}else{if(X.isInstancedBufferAttribute){for(let Tt=0;Tt<N.locationSize;Tt++)m(N.location+Tt,X.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Tt=0;Tt<N.locationSize;Tt++)g(N.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Tt=0;Tt<N.locationSize;Tt++)A(N.location+Tt,xt/N.locationSize,ut,it,xt*It,xt/N.locationSize*Tt*It,kt)}}else if(k!==void 0){let it=k[Y];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(N.location,it);break;case 3:n.vertexAttrib3fv(N.location,it);break;case 4:n.vertexAttrib4fv(N.location,it);break;default:n.vertexAttrib1fv(N.location,it)}}}}y()}function R(){O();for(let U in i){let H=i[U];for(let F in H){let B=H[F];for(let W in B){let Z=B[W];for(let k in Z)d(Z[k].object),delete Z[k];delete B[W]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let H=i[U.id];for(let F in H){let B=H[F];for(let W in B){let Z=B[W];for(let k in Z)d(Z[k].object),delete Z[k];delete B[W]}}delete i[U.id]}function _(U){for(let H in i){let F=i[H];for(let B in F){let W=F[B];if(W[U.id]===void 0)continue;let Z=W[U.id];for(let k in Z)d(Z[k].object),delete Z[k];delete W[U.id]}}}function E(U){for(let H in i){let F=i[H],B=U.isInstancedMesh===!0?U.id:0,W=F[B];if(W!==void 0){for(let Z in W){let k=W[Z];for(let Y in k)d(k[Y].object),delete k[Y];delete W[Z]}delete F[B],Object.keys(F).length===0&&delete i[H]}}}function O(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function B1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let u=0;u<d;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function k1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Jn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Sn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Kt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:T}}function z1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Yn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let u=h.length!==0||f||i!==0||s;return s=f,i=h.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,u){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?d(null):c();else{let y=r?0:i,A=y*4,w=m.clippingState||null;l.value=w,w=d(p,f,A,u);for(let R=0;R!==A;++R)w[R]=e[R];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,f,u,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,w=u;A!==x;++A,w+=4)a.copy(h[A]).applyMatrix4(y,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Th=256,V1=3,G1=20,Wh=256,Xh=16,H1=3,W1=new I,X1=new Gt,Zs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new g0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=W1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(X1));let g=new Hs(i,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Th,u0(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===zi?this._setSize(t.image.length===0?Th:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_0(t,!1,!1),i=Math.log2(t)-V1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_0(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=Y1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xh);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-H1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function q1(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wh}u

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
	`)}function Y1(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xh}},`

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
	`)}function $1(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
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
	`)}function Z1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Yr||u===$r)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ia(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Yr||u===$r,x=u===Ti||u===zi;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Zs(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Zs(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function o(f,u){return u===Yr?f.mapping=Ti:u===$r&&(f.mapping=zi),f}function l(f){let u=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(f){let u=f.target;u.removeEventListener("dispose",d);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function J1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Nn("WebGLRenderer: "+i+" extension not supported."),s}}}function K1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function d(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,A=g.count>=65535?Tr:wr,w=new A(Math.ceil(y/3)*6,1),R=w.array;if(x!==null){let _=x.array;m=x.version;for(let E=0,O=0;E<y;E+=3){let C=_[E+0],U=_[E+1],H=_[E+2];R[O++]=C,R[O++]=U,R[O++]=U,R[O++]=H,R[O++]=H,R[O++]=C}}else{m=g.version;for(let _=0,E=0;_<y;_+=3){let O=_+0,C=_+1,U=_+2;R[E++]=O,R[E++]=C,R[E++]=C,R[E++]=U,R[E++]=U,R[E++]=O}}w.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,w)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:f,dispose:u}}function j1(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,h*a,u),e.update(f,i,u))}function d(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function t2(n,t,e){let i=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==h){let O=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;u===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let w=o.attributes.position.count*A,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*R*4*h),_=new Mr(T,w,R,h);_.type=Sn,_.needsUpdate=!0;let E=A*4;for(let C=0;C<h;C++){let U=g[C],H=m[C],F=y[C],B=w*R*4*C;for(let W=0;W<U.count;W++){let Z=W*E;u===!0&&(s.fromBufferAttribute(U,W),T[B+Z+0]=s.x,T[B+Z+1]=s.y,T[B+Z+2]=s.z,T[B+Z+3]=0),p===!0&&(s.fromBufferAttribute(H,W),T[B+Z+4]=s.x,T[B+Z+5]=s.y,T[B+Z+6]=s.z,T[B+Z+7]=0),x===!0&&(s.fromBufferAttribute(F,W),T[B+Z+8]=s.x,T[B+Z+9]=s.y,T[B+Z+10]=s.z,T[B+Z+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new ct(w,R)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function e2(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var n2={[Fl]:"LINEAR_TONE_MAPPING",[Ol]:"REINHARD_TONE_MAPPING",[Bl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function i2(n,t,e,i,s,r){let a=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new _n;d.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Je([0,2,0,0,2,0],2));let h=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fn(d,h),u=new ns(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,A=[],w=!1,R=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let E=0;E<A.length;E++){let O=A[E];O.setSize&&O.setSize(T,_)}},this.setEffects=function(T){A=T,w=A.length>0&&A[0].isRenderPass===!0;let _=a.width,E=a.height;A.length>0&&o===null&&(o=new gn(_,E,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(_,E,{type:un,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&A.some(C=>C.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Si(_,E),r===!0&&(c.format=ci,c.type=os)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let C=0;C<A.length;C++){let U=A[C];U.setSize&&U.setSize(_,E),O&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,_){if(g||T.toneMapping===li&&A.length===0)return!1;if(y=_,_!==null){let E=_.width,O=_.height;(a.width!==E||a.height!==O)&&this.setSize(E,O)}return w===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=li,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=m,g=!0;let _=performance.now(),E=(_-R)/1e3;R=_;let O=a,C=o;for(let U=0;U<A.length;U++){let H=A[U];H.enabled!==!1&&(H.render(T,C,O,E),H.needsSwap!==!1&&(O=C,C=C===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,h.defines={},ge.getTransfer(p)===Te&&(h.defines.SRGB_TRANSFER="");let U=n2[x];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(y),T.render(f,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var qh=new an,Yh=new Si(1,1),$h=new Rr(1),Zh=new Mr,Jh=new ro,Kh=new Er,Ah=[],Eh=[],bh=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function y0(n,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function a2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function o2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function l2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Ch.set(i),n.uniformMatrix2fv(this.addr,!1,Ch),Qe(e,i)}}function c2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Rh.set(i),n.uniformMatrix3fv(this.addr,!1,Rh),Qe(e,i)}}function d2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;bh.set(i),n.uniformMatrix4fv(this.addr,!1,bh),Qe(e,i)}}function h2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function f2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function u2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function p2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function m2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function _2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function v0(n){return n.version===0&&(n.compareFunction=tc,n.needsUpdate=!0),n}function y2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=v0(Yh):r=qh,e.setTexture2D(t||r,s)}function v2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jh,s)}function M2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=v0($h):r=Kh,e.setTextureCube(t||r,s)}function S2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zh,s)}function w2(n){switch(n){case 5126:return s2;case 35664:return r2;case 35665:return a2;case 35666:return o2;case 35674:return l2;case 35675:return c2;case 35676:return d2;case 5124:case 35670:return h2;case 35667:case 35671:return f2;case 35668:case 35672:return u2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return _2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}function T2(n,t){n.uniform1fv(this.addr,t)}function A2(n,t){let e=Ks(t,this.size,2);n.uniform2fv(this.addr,e)}function E2(n,t){let e=Ks(t,this.size,3);n.uniform3fv(this.addr,e)}function b2(n,t){let e=Ks(t,this.size,4);n.uniform4fv(this.addr,e)}function R2(n,t){let e=Ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function C2(n,t){let e=Ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P2(n,t){let e=Ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I2(n,t){n.uniform1iv(this.addr,t)}function L2(n,t){n.uniform2iv(this.addr,t)}function D2(n,t){n.uniform3iv(this.addr,t)}function N2(n,t){n.uniform4iv(this.addr,t)}function U2(n,t){n.uniform1uiv(this.addr,t)}function F2(n,t){n.uniform2uiv(this.addr,t)}function O2(n,t){n.uniform3uiv(this.addr,t)}function B2(n,t){n.uniform4uiv(this.addr,t)}function k2(n,t,e){let i=this.cache,s=t.length,r=y0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=v0(Yh):a=qh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function z2(n,t,e){let i=this.cache,s=t.length,r=y0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jh,r[a])}function V2(n,t,e){let i=this.cache,s=t.length,r=y0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=v0($h):a=Kh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function G2(n,t,e){let i=this.cache,s=t.length,r=y0(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zh,r[a])}function H2(n){switch(n){case 5126:return T2;case 35664:return A2;case 35665:return E2;case 35666:return b2;case 35674:return R2;case 35675:return C2;case 35676:return P2;case 5124:case 35670:return I2;case 35667:case 35671:return L2;case 35668:case 35672:return D2;case 35669:case 35673:return N2;case 5125:return U2;case 36294:return F2;case 36295:return O2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return k2;case 35679:case 36299:case 36307:return z2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return G2}}var fc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w2(e.type)}},uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H2(e.type)}},pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},cc=/(\w+)(\])?(\[|\.)?/g;function Ph(n,t){n.seq.push(t),n.map[t.id]=t}function W2(n,t,e){let i=n.name,s=i.length;for(cc.lastIndex=0;;){let r=cc.exec(i),a=cc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ph(e,c===void 0?new fc(o,n,t):new uc(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new pc(o),Ph(e,h)),e=h}}}var $s=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);W2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ih(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var X2=37297,q2=0;function Y2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Lh=new te;function $2(n){ge._getMatrix(Lh,ge.workingColorSpace,n);let t=`mat3( ${Lh.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(n)){case yr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Dh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y2(n.getShaderSource(t),o)}else return r}function Z2(n,t){let e=$2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J2={[Fl]:"Linear",[Ol]:"Reinhard",[Bl]:"Cineon",[kl]:"ACESFilmic",[Vl]:"AgX",[Gl]:"Neutral",[zl]:"Custom"};function K2(n,t){let e=J2[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var m0=new I;function j2(){ge.getLuminanceCoefficients(m0);let n=m0.x.toFixed(4),t=m0.y.toFixed(4),e=m0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function t_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function na(n){return n!==""}function Nh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(n){return n.replace(n_,i_)}function i_(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mc(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(n){return n.replace(s_,r_)}function r_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var a_={[is]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function o_(n){return a_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var l_={[zi]:"ENVMAP_MODE_REFRACTION"};function c_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d_={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function h_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":d_[n.combine]||"ENVMAP_BLENDING_NONE"}function f_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=o_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=c_(e),h=h_(e),f=Q2(e),u=t_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(na).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(na).join(`
`),g.length>0&&(g+=`
`)):(x=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?ae.tonemapping_pars_fragment:"",e.toneMapping!==li?K2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Z2("linearToOutputTexel",e.outputColorSpace),j2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=mc(a),a=Nh(a,e),a=Uh(a,e),o=mc(o),o=Nh(o,e),o=Uh(o,e),a=Fh(a),o=Fh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,A=m+g+o,w=Ih(s,s.VERTEX_SHADER,y),R=Ih(s,s.FRAGMENT_SHADER,A);s.attachShader(p,w),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(R)||"",B=U.trim(),W=H.trim(),Z=F.trim(),k=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,R);else{let N=Dh(s,w,"vertex"),X=Dh(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+N+`
`+X)}else B!==""?Kt("WebGLProgram: Program Info Log:",B):(W===""||Z==="")&&(Y=!1);Y&&(C.diagnostics={runnable:k,programLog:B,vertexShader:{log:W,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(w),s.deleteShader(R),_=new $s(s,p),E=e_(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(p,X2)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=R,this}var u_=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _c(t),e.set(t,i)),i}},_c=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};function p_(n){return n===Vi||n===Qr||n===ta}function m_(n,t,e,i,s,r){let a=new Ls,o=new gc,l=new Set,c=[],d=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,O,C,U,H){let F=C.fog,B=U.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||W,Z),Y=f[_.type],N=i.precision;_.precision!==null&&(N=i.getMaxPrecision(_.precision),N!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,it=X!==void 0?X.length:0,xt=0;B.morphAttributes.position!==void 0&&(xt=1),B.morphAttributes.normal!==void 0&&(xt=2),B.morphAttributes.color!==void 0&&(xt=3);let Pt,$,ut,It;if(Y){let Et=hi[Y];Pt=Et.vertexShader,$=Et.fragmentShader}else{Pt=_.vertexShader,$=_.fragmentShader;let Et=o.getVertexShaderStage(_),re=o.getFragmentShaderStage(_);o.update(_,Et,re),ut=Et.id,It=re.id}let kt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Xt=U.isInstancedMesh===!0,Ne=U.isBatchedMesh===!0,Yt=!!_.map,le=!!_.matcap,_e=!!k,nt=_e&&k.isPMREMTexture===!0,pt=!!_.aoMap,lt=!!_.lightMap,Lt=!!_.bumpMap&&_.wireframe===!1,St=!!_.normalMap,ne=!!_.displacementMap,Bt=!!_.emissiveMap,de=!!_.metalnessMap,pe=!!_.roughnessMap,ve=_.anisotropy>0,D=_.clearcoat>0,Ye=_.diffuseRoughness>0,he=_.dispersion>0,Ee=_.retroreflectivity>0,ht=_.iridescence>0,Ve=_.sheen>0,$t=_.transmission>0,ee=ve&&!!_.anisotropyMap,b=D&&!!_.clearcoatMap,v=D&&!!_.clearcoatNormalMap,z=D&&!!_.clearcoatRoughnessMap,st=Ye&&!!_.diffuseRoughnessMap,tt=ht&&!!_.iridescenceMap,ft=ht&&!!_.iridescenceThicknessMap,yt=Ve&&!!_.sheenColorMap,j=Ve&&!!_.sheenRoughnessMap,Q=!!_.specularMap,mt=!!_.specularColorMap,Dt=!!_.specularIntensityMap,P=$t&&!!_.transmissionMap,J=$t&&!!_.thicknessMap,rt=!!_.gradientMap,ot=!!_.alphaMap,wt=_.alphaTest>0,At=!!_.alphaHash,Jt=!!_.extensions,at=li;_.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(at=n.toneMapping);let ie=nt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ot={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:$,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:It,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:Ne,batchingColor:Ne&&U._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&U.instanceColor!==null,instancingMorph:Xt&&U.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Yt,matcap:le,envMap:_e,envMapMode:_e&&k.mapping,envMapPMREM:nt,envMapMaxLod:nt?ie.length-1:null,envMapSize:nt?ie[0].width:null,aoMap:pt,lightMap:lt,bumpMap:Lt,normalMap:St,displacementMap:ne,emissiveMap:Bt,normalMapObjectSpace:St&&_.normalMapType===eh,normalMapTangentSpace:St&&_.normalMapType===f0,packedNormalMap:St&&_.normalMapType===f0&&p_(_.normalMap.format),metalnessMap:de,roughnessMap:pe,anisotropy:ve,anisotropyMap:ee,clearcoat:D,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Ye,diffuseRoughnessMap:st,dispersion:he,retroreflection:Ee,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:Ve,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:mt,specularIntensityMap:Dt,transmission:$t,transmissionMap:P,thicknessMap:J,gradientMap:rt,opaque:_.transparent===!1&&_.blending===Xs&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:At,combine:_.combine,mapUv:Yt&&u(_.map.channel),aoMapUv:pt&&u(_.aoMap.channel),lightMapUv:lt&&u(_.lightMap.channel),bumpMapUv:Lt&&u(_.bumpMap.channel),normalMapUv:St&&u(_.normalMap.channel),displacementMapUv:ne&&u(_.displacementMap.channel),emissiveMapUv:Bt&&u(_.emissiveMap.channel),metalnessMapUv:de&&u(_.metalnessMap.channel),roughnessMapUv:pe&&u(_.roughnessMap.channel),anisotropyMapUv:ee&&u(_.anisotropyMap.channel),clearcoatMapUv:b&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&u(_.sheenRoughnessMap.channel),specularMapUv:Q&&u(_.specularMap.channel),specularColorMapUv:mt&&u(_.specularColorMap.channel),specularIntensityMapUv:Dt&&u(_.specularIntensityMap.channel),transmissionMapUv:P&&u(_.transmissionMap.channel),thicknessMapUv:J&&u(_.thicknessMap.channel),alphaMapUv:ot&&u(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(St||ve),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(Yt||ot),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&St===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:xt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Yt&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xn,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let O in _.defines)E.push(O),E.push(_.defines[O]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let E=f[_.type],O;if(E){let C=hi[E];O=xh.clone(C.uniforms)}else O=_.uniforms;return O}function A(_,E){let O=d.get(E);return O!==void 0?++O.usedTimes:(O=new f_(n,E,_,s),c.push(O),d.set(E,O)),O}function w(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),d.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:T}}function g_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,x,g,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function l(f,u,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let A=o(f,u,p,x,g,m);p.transmission>0?i.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(f,u,p,x,g,m){let y=o(f,u,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function d(f,u){e.length>1&&e.sort(f||__),i.length>1&&i.sort(u||Bh),s.length>1&&s.sort(u||Bh)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function x_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new kh,n.set(i,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function v_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var M_=0;function S_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w_(n){let t=new y_,e=v_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Me,a=new Me;function o(c){let d=0,h=0,f=0,u=0,p=0,x=0,g=0,m=0,y=0,A=0,w=0,R=0,T=0,_=0,E=0,O=0;c.sort(S_);for(let U=0,H=c.length;U<H;U++){let F=c[U],B=F.color,W=F.intensity,Z=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Vi?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=B.r*W,h+=B.g*W,f+=B.b*W;else if(F.isSunLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let N=F.shadow,X=e.get(F);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=k;let it=N.getViewportCount();for(let xt=0;xt<it;xt++)i.sunShadowMatrix[x+xt]=N.getMatrix(xt),i.sunShadowCascade[x+xt]=N._cascadeData[xt];x+=it,p++}i.sun[u]=Y,u++}else if(F.isDirectionalLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let N=F.shadow,X=e.get(F);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=F.shadow.matrix,R++}i.directional[g]=Y,g++}else if(F.isSpotLight){let Y=t.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(B).multiplyScalar(W),Y.distance=Z,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,i.spot[y]=Y;let N=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,N.updateMatrices(F),F.castShadow&&O++),i.spotLightMatrix[y]=N.matrix,F.castShadow){let X=e.get(F);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=k,_++}y++}else if(F.isRectAreaLight){let Y=t.get(F);Y.color.copy(B).multiplyScalar(W),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),i.rectArea[A]=Y,A++}else if(F.isPointLight){let Y=t.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let N=F.shadow,X=e.get(F);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,X.shadowCameraNear=N.camera.near,X.shadowCameraFar=N.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=F.shadow.matrix,T++}i.point[m]=Y,m++}else if(F.isHemisphereLight){let Y=t.get(F);Y.skyColor.copy(F.color).multiplyScalar(W),Y.groundColor.copy(F.groundColor).multiplyScalar(W),i.hemi[w]=Y,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==w||C.numSunShadows!==p||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==_||C.numSpotMaps!==E)&&(i.sun.length=u,i.directional.length=g,i.spot.length=y,i.rectArea.length=A,i.point.length=m,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-O,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=O,C.sunLength=u,C.directionalLength=g,C.pointLength=m,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=w,C.numSunShadows=p,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=_,C.numSpotMaps=E,i.version=M_++)}function l(c,d){let h=0,f=0,u=0,p=0,x=0,g=0,m=d.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let w=c[y];if(w.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),h++}else if(w.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),f++}else if(w.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let R=i.point[u];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){let R=i.hemi[g];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function zh(n){let t=new w_(n),e=[],i=[],s=[];function r(h){d.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function T_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zh(n),t.set(s,[o])):r>=a.length?(o=new zh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,b_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],R_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Vh=new Me,ea=new I,dc=new I;function C_(n,t,e){let i=new Ni,s=new ct,r=new ct,a=new Ie,o=new mo,l=new go,c={},d=e.maxTextureSize,h={[ki]:sn,[sn]:ki,[xn]:xn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:A_,fragmentShader:E_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new _n;p.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fn(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let m=this.type;this.render=function(T,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Nd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let O=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),H=n.state;H.setBlending(wi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=m!==this.type;F&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=T.length;B<W;B++){let Z=T[B],k=Z.shadow;if(k===void 0){Kt("WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Y=k.getFrameExtents();s.multiply(Y),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,k.mapSize.y=r.y));let N=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ws){if(Z.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new gn(s.x,s.y,{format:Vi,type:un,minFilter:nn,magFilter:nn,generateMipmaps:!1}),k.map.texture.name=Z.name+".shadowMap",k.map.depthTexture=new Si(s.x,s.y,Sn),k.map.depthTexture.name=Z.name+".shadowMapDepth",k.map.depthTexture.format=si,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze}else Z.isPointLight?(k.map=new ia(s.x),k.map.depthTexture=new Rr(s.x,Zn)):(k.map=new gn(s.x,s.y),k.map.depthTexture=new Si(s.x,s.y,Zn)),k.map.depthTexture.name=Z.name+".shadowMap",k.map.depthTexture.format=si,this.type===is?(k.map.depthTexture.compareFunction=N?Ql:jl,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ze,k.map.depthTexture.magFilter=ze);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Z.isPointLight!==!0&&k.updateMatrices(Z,E);let it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let xt=0;xt<X;xt++){let Pt=k.getCamera(xt);if(Z.isPointLight){let $=k.camera,ut=k.matrix,It=Z.distance||$.far;It!==$.far&&($.far=It,$.updateProjectionMatrix()),ea.setFromMatrixPosition(Z.matrixWorld),$.position.copy(ea),dc.copy($.position),dc.add(b_[xt]),$.up.copy(R_[xt]),$.lookAt(dc),$.updateMatrixWorld(),ut.makeTranslation(-ea.x,-ea.y,-ea.z),Vh.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vh,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,xt),n.clear();else{xt===0&&(n.setRenderTarget(k.map),n.clear());let $=k.getViewport(xt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),H.viewport(a)}i=k.getFrustum(xt),w(_,E,Pt,Z,it,this.type)}k.isPointLightShadow!==!0&&this.type===Ws&&y(k,E),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(O,C,U)};function y(T,_){let E=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(s.x,s.y,{format:Vi,type:un}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,E,f,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,E,u,x,null)}function A(T,_,E,O){let C=null,U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=C.uuid,F=_.uuid,B=c[H];B===void 0&&(B={},c[H]=B);let W=B[F];W===void 0&&(W=C.clone(),B[F]=W,_.addEventListener("dispose",R)),C=W}if(C.visible=_.visible,C.wireframe=_.wireframe,O===Ws?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:h[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=E}return C}function w(T,_,E,O,C,U){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Ws)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let B=t.update(T),W=T.material;if(Array.isArray(W)){let Z=B.groups;for(let k=0,Y=Z.length;k<Y;k++){let N=Z[k],X=W[N.materialIndex];if(X&&X.visible){let it=A(T,X,O,U);T.onBeforeShadow(n,T,_,E,B,it,N),n.renderBufferDirect(E,null,B,it,T,N),T.onAfterShadow(n,T,_,E,B,it,N)}}}else if(W.visible){let Z=A(T,W,O,U);T.onBeforeShadow(n,T,_,E,B,Z,null),n.renderBufferDirect(E,null,B,Z,T,null),T.onAfterShadow(n,T,_,E,B,Z,null)}}let F=T.children;for(let B=0,W=F.length;B<W;B++)w(F[B],_,E,O,C,U)}function R(T){T.target.removeEventListener("dispose",R);for(let E in c){let O=c[E],C=T.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function P_(n,t){function e(){let P=!1,J=new Ie,rt=null,ot=new Ie(0,0,0,0);return{setMask:function(wt){rt!==wt&&!P&&(n.colorMask(wt,wt,wt,wt),rt=wt)},setLocked:function(wt){P=wt},setClear:function(wt,At,Jt,at,ie){ie===!0&&(wt*=at,At*=at,Jt*=at),J.set(wt,At,Jt,at),ot.equals(J)===!1&&(n.clearColor(wt,At,Jt,at),ot.copy(J))},reset:function(){P=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,rt=null,ot=null,wt=null;return{setReversed:function(At){if(J!==At){let Jt=t.get("EXT_clip_control");At?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),J=At;let at=wt;wt=null,this.setClear(at)}},getReversed:function(){return J},setTest:function(At){At?Tt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(At){rt!==At&&!P&&(n.depthMask(At),rt=At)},setFunc:function(At){if(J&&(At=fh[At]),ot!==At){switch(At){case Ya:n.depthFunc(n.NEVER);break;case $a:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case ja:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=At}},setLocked:function(At){P=At},setClear:function(At){wt!==At&&(wt=At,J&&(At=1-At),n.clearDepth(At))},reset:function(){P=!1,rt=null,ot=null,wt=null,J=!1}}}function s(){let P=!1,J=null,rt=null,ot=null,wt=null,At=null,Jt=null,at=null,ie=null;return{setTest:function(Ot){P||(Ot?Tt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Ot){J!==Ot&&!P&&(n.stencilMask(Ot),J=Ot)},setFunc:function(Ot,Et,re){(rt!==Ot||ot!==Et||wt!==re)&&(n.stencilFunc(Ot,Et,re),rt=Ot,ot=Et,wt=re)},setOp:function(Ot,Et,re){(At!==Ot||Jt!==Et||at!==re)&&(n.stencilOp(Ot,Et,re),At=Ot,Jt=Et,at=re)},setLocked:function(Ot){P=Ot},setClear:function(Ot){ie!==Ot&&(n.clearStencil(Ot),ie=Ot)},reset:function(){P=!1,J=null,rt=null,ot=null,wt=null,At=null,Jt=null,at=null,ie=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},h={},f={},u=new WeakMap,p=[],x=null,g=!1,m=null,y=null,A=null,w=null,R=null,T=null,_=null,E=new Gt(0,0,0),O=0,C=!1,U=null,H=null,F=null,B=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Y=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=Y>=1):N.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=Y>=2);let X=null,it={},xt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),$=new Ie().fromArray(xt),ut=new Ie().fromArray(Pt);function It(P,J,rt,ot){let wt=new Uint8Array(4),At=n.createTexture();n.bindTexture(P,At),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<rt;Jt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(J+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return At}let kt={};kt[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(n.DEPTH_TEST),a.setFunc(bs),St(!1),ne(Pl),Tt(n.CULL_FACE),lt(wi);function Tt(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function Xt(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function Ne(P,J){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===J&&f[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),f[n.DRAW_FRAMEBUFFER]=J,f[n.READ_FRAMEBUFFER]=J,!0):f[P]===J?!1:(n.bindFramebuffer(P,J),f[P]=J,!0)}function Yt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function le(P,J){let rt=p,ot=!1;if(P){rt=u.get(J),rt===void 0&&(rt=[],u.set(J,rt));let wt=P.textures;if(rt.length!==wt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Jt=wt.length;At<Jt;At++)rt[At]=n.COLOR_ATTACHMENT0+At;rt.length=wt.length,ot=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ot=!0);ot&&n.drawBuffers(rt)}function _e(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let nt={[ss]:n.FUNC_ADD,[Ud]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};nt[Od]=n.MIN,nt[Bd]=n.MAX;let pt={[kd]:n.ZERO,[rs]:n.ONE,[zd]:n.SRC_COLOR,[Dl]:n.SRC_ALPHA,[qd]:n.SRC_ALPHA_SATURATE,[Wd]:n.DST_COLOR,[Gd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[Xd]:n.ONE_MINUS_DST_COLOR,[Hd]:n.ONE_MINUS_DST_ALPHA,[Yd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[Zd]:n.CONSTANT_ALPHA,[Jd]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(P,J,rt,ot,wt,At,Jt,at,ie,Ot){if(P===wi){g===!0&&(Xt(n.BLEND),g=!1);return}if(g===!1&&(Tt(n.BLEND),g=!0),P!==Ro){if(P!==m||Ot!==C){if((y!==ss||R!==ss)&&(n.blendEquation(n.FUNC_ADD),y=ss,R=ss),Ot)switch(P){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFunc(n.ONE,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",P);break}else switch(P){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Il:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",P);break}A=null,w=null,T=null,_=null,E.set(0,0,0),O=0,m=P,C=Ot}return}wt=wt||J,At=At||rt,Jt=Jt||ot,(J!==y||wt!==R)&&(n.blendEquationSeparate(nt[J],nt[wt]),y=J,R=wt),(rt!==A||ot!==w||At!==T||Jt!==_)&&(n.blendFuncSeparate(pt[rt],pt[ot],pt[At],pt[Jt]),A=rt,w=ot,T=At,_=Jt),(at.equals(E)===!1||ie!==O)&&(n.blendColor(at.r,at.g,at.b,ie),E.copy(at),O=ie),m=P,C=!1}function Lt(P,J){P.side===xn?Xt(n.CULL_FACE):Tt(n.CULL_FACE);let rt=P.side===sn;J&&(rt=!rt),St(rt),P.blending===Xs&&P.transparent===!1?lt(wi):lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ot=P.stencilWrite;o.setTest(ot),ot&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),de(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function ne(P){P!==Ld?(Tt(n.CULL_FACE),P!==H&&(P===Pl?n.cullFace(n.BACK):P===Dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),H=P}function Bt(P){P!==F&&(k&&n.lineWidth(P),F=P)}function de(P,J,rt){P?(Tt(n.POLYGON_OFFSET_FILL),(B!==J||W!==rt)&&(B=J,W=rt,a.getReversed()&&(J=-J,rt=-rt),n.polygonOffset(J,rt))):Xt(n.POLYGON_OFFSET_FILL)}function pe(P){P?Tt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function ve(P){P===void 0&&(P=n.TEXTURE0+Z-1),X!==P&&(n.activeTexture(P),X=P)}function D(P,J,rt){rt===void 0&&(X===null?rt=n.TEXTURE0+Z-1:rt=X);let ot=it[rt];ot===void 0&&(ot={type:void 0,texture:void 0},it[rt]=ot),(ot.type!==P||ot.texture!==J)&&(X!==rt&&(n.activeTexture(rt),X=rt),n.bindTexture(P,J||kt[P]),ot.type=P,ot.texture=J)}function Ye(){let P=it[X];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ht(){try{n.texSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function Ve(){try{n.texSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function b(){try{n.texStorage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function v(){try{n.texStorage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function z(){try{n.texImage2D(...arguments)}catch(P){Zt("WebGLState:",P)}}function st(){try{n.texImage3D(...arguments)}catch(P){Zt("WebGLState:",P)}}function tt(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function ft(P,J){h[P]!==J&&(n.pixelStorei(P,J),h[P]=J)}function yt(P){$.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function j(P){ut.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ut.copy(P))}function Q(P,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let ot=rt.get(P);ot===void 0&&(ot=n.getUniformBlockIndex(J,P.name),n.uniformBlockBinding(J,ot,ot),rt.set(P,ot))}function mt(P,J,rt){let wt=c.get(J).get(P);l[wt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,rt),l[wt]=rt)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},X=null,it={},f={},l={},u=new WeakMap,p=[],x=null,g=!1,m=null,y=null,A=null,w=null,R=null,T=null,_=null,E=new Gt(0,0,0),O=0,C=!1,U=null,H=null,F=null,B=null,W=null,$.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Xt,bindFramebuffer:Ne,getBoundFramebuffer:Yt,drawBuffers:le,useProgram:_e,setBlending:lt,setMaterial:Lt,setFlipSided:St,setCullFace:ne,setLineWidth:Bt,setPolygonOffset:de,setScissorTest:pe,activeTexture:ve,bindTexture:D,unbindTexture:Ye,compressedTexImage2D:he,compressedTexImage3D:Ee,texImage2D:z,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:mt,texStorage2D:b,texStorage3D:v,texSubImage2D:ht,texSubImage3D:Ve,compressedTexSubImage2D:$t,compressedTexSubImage3D:ee,scissor:yt,viewport:j,reset:Dt}}function I_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,d=new WeakMap,h=new Set,f,u=new WeakMap,p=new Set,x=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,v){return g?new OffscreenCanvas(b,v):vr("canvas")}function y(b,v,z){let st=1,tt=ee(b);if((tt.width>z||tt.height>z)&&(st=z/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ft=Math.floor(st*tt.width),yt=Math.floor(st*tt.height);f===void 0&&(f=m(ft,yt));let j=v?m(ft,yt):f;return j.width=ft,j.height=yt,j.getContext("2d").drawImage(b,0,0,ft,yt),Kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+yt+")."),j}else return"data"in b&&Kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),b;return b}function A(b){return b.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function w(b){n.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,v,z,st,tt,ft=!1){if(b!==null){if(n[b]!==void 0)return n[b];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===n.RED&&(z===n.FLOAT&&(j=n.R32F),z===n.HALF_FLOAT&&(j=n.R16F),z===n.UNSIGNED_BYTE&&(j=n.R8),z===n.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),z===n.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.R8UI),z===n.UNSIGNED_SHORT&&(j=n.R16UI),z===n.UNSIGNED_INT&&(j=n.R32UI),z===n.BYTE&&(j=n.R8I),z===n.SHORT&&(j=n.R16I),z===n.INT&&(j=n.R32I)),v===n.RG&&(z===n.FLOAT&&(j=n.RG32F),z===n.HALF_FLOAT&&(j=n.RG16F),z===n.UNSIGNED_BYTE&&(j=n.RG8),z===n.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),z===n.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RG8UI),z===n.UNSIGNED_SHORT&&(j=n.RG16UI),z===n.UNSIGNED_INT&&(j=n.RG32UI),z===n.BYTE&&(j=n.RG8I),z===n.SHORT&&(j=n.RG16I),z===n.INT&&(j=n.RG32I)),v===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGB8UI),z===n.UNSIGNED_SHORT&&(j=n.RGB16UI),z===n.UNSIGNED_INT&&(j=n.RGB32UI),z===n.BYTE&&(j=n.RGB8I),z===n.SHORT&&(j=n.RGB16I),z===n.INT&&(j=n.RGB32I)),v===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),z===n.UNSIGNED_INT&&(j=n.RGBA32UI),z===n.BYTE&&(j=n.RGBA8I),z===n.SHORT&&(j=n.RGBA16I),z===n.INT&&(j=n.RGBA32I)),v===n.RGB&&(z===n.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),z===n.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),v===n.RGBA){let Q=ft?yr:ge.getTransfer(tt);z===n.FLOAT&&(j=n.RGBA32F),z===n.HALF_FLOAT&&(j=n.RGBA16F),z===n.UNSIGNED_BYTE&&(j=Q===Te?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),z===n.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(b,v){let z;return b?v===null||v===Zn||v===os?z=n.DEPTH24_STENCIL8:v===Sn?z=n.DEPTH32F_STENCIL8:v===qs&&(z=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zn||v===os?z=n.DEPTH_COMPONENT24:v===Sn?z=n.DEPTH_COMPONENT32F:v===qs&&(z=n.DEPTH_COMPONENT16),z}function E(b,v){return A(b)===!0||b.isFramebufferTexture&&b.minFilter!==ze&&b.minFilter!==nn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function O(b){let v=new WeakRef(b);i.get(b).__ref=v,p.add(v),x.register(b,v,v)}function C(b){let v=i.get(b).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function U(b){F(b.target)}function H(b){B(b.target)}function F(b){b.removeEventListener("dispose",U),C(b),Z(b),b.isVideoTexture&&d.delete(b),b.isHTMLTexture&&h.delete(b)}function B(b){b.removeEventListener("dispose",H),C(b),Y(b)}function W(){for(let b of p){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):F(v))}p.clear(),h.clear()}function Z(b){let v=i.get(b);if(v.__webglInit===void 0)return;let z=b.source,st=u.get(z);if(st){let tt=st[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&k(b),Object.keys(st).length===0&&u.delete(z)}i.remove(b)}function k(b){let v=i.get(b);n.deleteTexture(v.__webglTexture);let z=b.source,st=u.get(z);delete st[v.__cacheKey],a.memory.textures--}function Y(b){let v=i.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=b.depthTexture;if(z&&z.renderTarget===b&&F(z),b.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let ft=0;ft<v.__webglFramebuffer[tt].length;ft++)n.deleteFramebuffer(v.__webglFramebuffer[tt][ft]);else n.deleteFramebuffer(v.__webglFramebuffer[tt]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)n.deleteFramebuffer(v.__webglFramebuffer[tt]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)v.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[tt]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let st=b.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let yt=i.get(st[tt]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(b)}let N=0;function X(){N=0}function it(){return N}function xt(b){N=b}function Pt(){let b=N;return b>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,b}function $(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function ut(b,v){let z=i.get(b);if(b.isVideoTexture&&Ve(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&z.__version!==b.version){let st=b.image;if(st===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(z,b,v);return}}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+v)}function It(b,v){let z=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){lt(z,b,v);return}else b.isExternalTexture&&(z.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+v)}function kt(b,v){let z=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&z.__version!==b.version){lt(z,b,v);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+v)}function Tt(b,v){let z=i.get(b);if(b.version>0&&z.__version!==b.version){Lt(z,b,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+v)}let Xt={[Rs]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},Ne={[ze]:n.NEAREST,[Co]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[nn]:n.LINEAR,[Qd]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Yt={[ih]:n.NEVER,[tc]:n.ALWAYS,[sh]:n.LESS,[jl]:n.LEQUAL,[rh]:n.EQUAL,[Ql]:n.GEQUAL,[ah]:n.GREATER,[oh]:n.NOTEQUAL};function le(b,v){let z=v.magFilter,st=v.minFilter;if(v.type===Sn&&v.format!==si&&v.format!==ci&&t.has("OES_texture_float_linear")===!1&&((z!==ze||st!==ze&&st!==Co)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ze,st=st!==ze&&st!==nn&&v.mipmaps.length>0?Co:ze),n.texParameteri(b,n.TEXTURE_WRAP_S,Xt[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Xt[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Xt[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Ne[z]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Ne[st]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Yt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ze||v.minFilter!==Wl&&v.minFilter!==as||v.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(b,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function _e(b,v){let z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",U),O(v));let st=v.source,tt=u.get(st);tt===void 0&&(tt={},u.set(st,tt));let ft=$(v);if(ft!==b.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[ft].usedTimes++;let yt=tt[b.__cacheKey];yt!==void 0&&(tt[b.__cacheKey].usedTimes--,yt.usedTimes===0&&k(v)),b.__cacheKey=ft,b.__webglTexture=tt[ft].texture}return z}function nt(b,v,z){return Math.floor(Math.floor(b/z)/v)}function pt(b,v,z,st){let ft=b.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,z,st,v.data);else{ft.sort((Dt,P)=>Dt.start-P.start);let yt=0;for(let Dt=1;Dt<ft.length;Dt++){let P=ft[yt],J=ft[Dt],rt=P.start+P.count,ot=nt(J.start,v.width,4),wt=nt(P.start,v.width,4);J.start<=rt+1&&ot===wt&&nt(J.start+J.count-1,v.width,4)===ot?P.count=Math.max(P.count,J.start+J.count-P.start):(++yt,ft[yt]=J)}ft.length=yt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Dt=0,P=ft.length;Dt<P;Dt++){let J=ft[Dt],rt=Math.floor(J.start/4),ot=Math.ceil(J.count/4),wt=rt%v.width,At=Math.floor(rt/v.width),Jt=ot,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At),e.texSubImage2D(n.TEXTURE_2D,0,wt,At,Jt,at,z,st,v.data)}b.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function lt(b,v,z){let st=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(st=n.TEXTURE_3D);let tt=_e(b,v),ft=v.source;e.bindTexture(st,b.__webglTexture,n.TEXTURE0+z);let yt=i.get(ft);if(ft.version!==yt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let at=ge.getPrimaries(ge.workingColorSpace),ie=v.colorSpace===Ai?null:ge.getPrimaries(v.colorSpace),Ot=v.colorSpace===Ai||at===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let Q=y(v.image,!1,s.maxTextureSize);Q=$t(v,Q);let mt=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),P=T(v.internalFormat,mt,Dt,v.normalized,v.colorSpace,v.isVideoTexture);le(st,v);let J,rt=v.mipmaps,ot=v.isVideoTexture!==!0,wt=yt.__version===void 0||tt===!0,At=ft.dataReady,Jt=E(v,Q);if(v.isDepthTexture)P=_(v.format===ci,v.type),wt&&(ot?e.texStorage2D(n.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,mt,Dt,null));else if(v.isDataTexture)if(rt.length>0){ot&&wt&&e.texStorage2D(n.TEXTURE_2D,Jt,P,rt[0].width,rt[0].height);for(let at=0,ie=rt.length;at<ie;at++)J=rt[at],ot?At&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,mt,Dt,J.data):e.texImage2D(n.TEXTURE_2D,at,P,J.width,J.height,0,mt,Dt,J.data);v.generateMipmaps=!1}else ot?(wt&&e.texStorage2D(n.TEXTURE_2D,Jt,P,Q.width,Q.height),At&&pt(v,Q,mt,Dt)):e.texImage2D(n.TEXTURE_2D,0,P,Q.width,Q.height,0,mt,Dt,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ot&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,P,rt[0].width,rt[0].height,Q.depth);for(let at=0,ie=rt.length;at<ie;at++)if(J=rt[at],v.format!==Jn)if(mt!==null)if(ot){if(At)if(v.layerUpdates.size>0){let Ot=lc(J.width,J.height,v.format,v.type);for(let Et of v.layerUpdates){let re=J.data.subarray(Et*Ot/J.data.BYTES_PER_ELEMENT,(Et+1)*Ot/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Et,J.width,J.height,1,mt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,mt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,P,J.width,J.height,Q.depth,0,J.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,Q.depth,mt,Dt,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,P,J.width,J.height,Q.depth,0,mt,Dt,J.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ot&&wt&&e.texStorage2D(n.TEXTURE_2D,Jt,P,rt[0].width,rt[0].height);for(let at=0,ie=rt.length;at<ie;at++)J=rt[at],v.format!==Jn?mt!==null?ot?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,mt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,at,P,J.width,J.height,0,J.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?At&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,J.width,J.height,mt,Dt,J.data):e.texImage2D(n.TEXTURE_2D,at,P,J.width,J.height,0,mt,Dt,J.data)}else if(v.isDataArrayTexture)if(ot){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,P,Q.width,Q.height,Q.depth),At)if(v.layerUpdates.size>0){let at=lc(Q.width,Q.height,v.format,v.type);for(let ie of v.layerUpdates){let Ot=Q.data.subarray(ie*at/Q.data.BYTES_PER_ELEMENT,(ie+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,Q.width,Q.height,1,mt,Dt,Ot)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,mt,Dt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,mt,Dt,Q.data);else if(v.isData3DTexture)ot?(wt&&e.texStorage3D(n.TEXTURE_3D,Jt,P,Q.width,Q.height,Q.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,mt,Dt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,mt,Dt,Q.data);else if(v.isFramebufferTexture){if(wt)if(ot)e.texStorage2D(n.TEXTURE_2D,Jt,P,Q.width,Q.height);else{let at=Q.width,ie=Q.height;for(let Ot=0;Ot<Jt;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,P,at,ie,0,mt,Dt,null),at>>=1,ie>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),h.add(v),at.onpaint=re=>{let $e=re.changedElements;for(let Vn of h)$e.includes(Vn.image)&&(Vn.needsUpdate=!0)},at.requestPaint();return}let ie;try{ie=at.getElementImageDefaultSize(Q)}catch(re){if(re.name!=="InvalidStateError")throw re;at.requestPaint();return}let Ot=Math.ceil(ie.width),Et=Math.ceil(ie.height);if(Ot===0||Et===0)return;(wt||b.__width!==Ot||b.__height!==Et)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,Et,0,n.RGBA,n.UNSIGNED_BYTE,null),b.__width=Ot,b.__height=Et),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ot,height:Et}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&wt){let at=ee(rt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,P,at.width,at.height)}for(let at=0,ie=rt.length;at<ie;at++)J=rt[at],ot?At&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,mt,Dt,J):e.texImage2D(n.TEXTURE_2D,at,P,mt,Dt,J);v.generateMipmaps=!1}else if(ot){if(wt){let at=ee(Q);e.texStorage2D(n.TEXTURE_2D,Jt,P,at.width,at.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Dt,Q)}else e.texImage2D(n.TEXTURE_2D,0,P,mt,Dt,Q);A(v)&&v.mipmapsAutoUpdate===!0&&w(st),yt.__version=ft.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Lt(b,v,z){if(v.image.length!==6)return;let st=_e(b,v),tt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+z);let ft=i.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(n.TEXTURE0+z);let yt=ge.getPrimaries(ge.workingColorSpace),j=v.colorSpace===Ai?null:ge.getPrimaries(v.colorSpace),Q=v.colorSpace===Ai||yt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let mt=v.isCompressedTexture||v.image[0].isCompressedTexture,Dt=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Et=0;Et<6;Et++)!mt&&!Dt?P[Et]=y(v.image[Et],!0,s.maxCubemapSize):P[Et]=Dt?v.image[Et].image:v.image[Et],P[Et]=$t(v,P[Et]);let J=P[0],rt=r.convert(v.format,v.colorSpace),ot=r.convert(v.type),wt=T(v.internalFormat,rt,ot,v.normalized,v.colorSpace),At=v.isVideoTexture!==!0,Jt=ft.__version===void 0||st===!0,at=tt.dataReady,ie=E(v,J);le(n.TEXTURE_CUBE_MAP,v);let Ot;if(v.isDepthTexture){if(wt=_(v.format===ci,v.type),Jt)if(At)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,J.width,J.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,J.width,J.height,0,rt,ot,null)}else if(mt){At&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,wt,J.width,J.height);for(let Et=0;Et<6;Et++){Ot=P[Et].mipmaps;for(let re=0;re<Ot.length;re++){let $e=Ot[re];v.format!==Jn?rt!==null?At?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,0,0,$e.width,$e.height,rt,$e.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,wt,$e.width,$e.height,0,$e.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,0,0,$e.width,$e.height,rt,ot,$e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re,wt,$e.width,$e.height,0,rt,ot,$e.data)}}}else{if(Ot=v.mipmaps,At&&Jt){Ot.length>0&&ie++;let Et=ee(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,P[Et].width,P[Et].height,rt,ot,P[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,P[Et].width,P[Et].height,0,rt,ot,P[Et].data);for(let re=0;re<Ot.length;re++){let Vn=Ot[re].image[Et].image;At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,0,0,Vn.width,Vn.height,rt,ot,Vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,wt,Vn.width,Vn.height,0,rt,ot,Vn.data)}}else{At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,rt,ot,P[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,rt,ot,P[Et]);for(let re=0;re<Ot.length;re++){let $e=Ot[re];At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,0,0,rt,ot,$e.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,re+1,wt,rt,ot,$e.image[Et])}}}A(v)&&v.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),ft.__version=tt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function St(b,v,z,st,tt,ft){let yt=r.convert(z.format,z.colorSpace),j=r.convert(z.type),Q=T(z.internalFormat,yt,j,z.normalized,z.colorSpace),mt=i.get(v),Dt=i.get(z);if(Dt.__renderTarget=v,!mt.__hasExternalTextures){let P=Math.max(1,v.width>>ft),J=Math.max(1,v.height>>ft);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,Q,P,J,v.depth,0,yt,j,null):e.texImage2D(tt,ft,Q,P,J,0,yt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,b),ht(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,Dt.__webglTexture,0,Ee(v)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,Dt.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(b,v,z){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){let st=v.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=_(v.stencilBuffer,tt),yt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ht(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(v),ft,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(v),ft,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ft,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,b)}else{let st=v.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],yt=r.convert(ft.format,ft.colorSpace),j=r.convert(ft.type),Q=T(ft.internalFormat,yt,j,ft.normalized,ft.colorSpace);ht(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(v),Q,v.width,v.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(v),Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(b,v,z){let st=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(v.depthTexture);tt.__renderTarget=v;let ft=st?v.depthTexture.image[0]:v.depthTexture.image;(!tt.__webglTexture||ft.width!==v.width||ft.height!==v.height)&&(ft.width=v.width,ft.height=v.height,v.depthTexture.needsUpdate=!0),st?Tt(v.depthTexture,0):ut(v.depthTexture,0);let yt=tt.__webglTexture,j=Ee(v),Q=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,mt=v.depthTexture.format===ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)ht(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Q,yt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,mt,Q,yt,0);else if(v.depthTexture.format===ci)ht(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,Q,yt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,mt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(b){let v=i.get(b),z=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let st=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),st){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=st}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let st=0;st<6;st++)Bt(v.__webglFramebuffer[st],b,st);else b.texture.mipmaps.length>0?Bt(v.__webglFramebuffer[0],b,0):Bt(v.__webglFramebuffer,b,0);else if(z){v.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[st]),v.__webglDepthbuffer[st]===void 0)v.__webglDepthbuffer[st]=n.createRenderbuffer(),ne(v.__webglDepthbuffer[st],b,!1);else{let tt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=v.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ft)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ne(v.__webglDepthbuffer,b,!1);else{let tt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(b,v,z){let st=i.get(b);v!==void 0&&St(st.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&de(b)}function ve(b){let v=b.texture,z=i.get(b),st=i.get(v);b.addEventListener("dispose",H),O(b);let tt=b.textures,ft=b.isWebGLCubeRenderTarget===!0,yt=tt.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=v.version,a.memory.textures++),ft){z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){z.__webglFramebuffer[j]=[];for(let Q=0;Q<v.mipmaps.length;Q++)z.__webglFramebuffer[j][Q]=n.createFramebuffer()}else z.__webglFramebuffer[j]=n.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)z.__webglFramebuffer[j]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(yt)for(let j=0,Q=tt.length;j<Q;j++){let mt=i.get(tt[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&ht(b)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];z.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[j]);let mt=r.convert(Q.format,Q.colorSpace),Dt=r.convert(Q.type),P=T(Q.internalFormat,mt,Dt,Q.normalized,Q.colorSpace,b.isXRRenderTarget===!0),J=Ee(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,P,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,z.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(z.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),le(n.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)St(z.__webglFramebuffer[j][Q],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else St(z.__webglFramebuffer[j],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(v)?w(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=tt.length;j<Q;j++){let mt=tt[j],Dt=i.get(mt),P=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Dt.__webglTexture),le(P,mt),St(z.__webglFramebuffer,b,mt,n.COLOR_ATTACHMENT0+j,P,0),A(mt)&&w(P)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(j=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),le(j,v),v.mipmaps.length>0)for(let Q=0;Q<v.mipmaps.length;Q++)St(z.__webglFramebuffer[Q],b,v,n.COLOR_ATTACHMENT0,j,Q);else St(z.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,j,0);A(v)?w(j):v.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&de(b)}function D(b){let v=b.textures;for(let z=0,st=v.length;z<st;z++){let tt=v[z];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let ft=R(b),yt=i.get(tt).__webglTexture;e.bindTexture(ft,yt),w(ft),e.unbindTexture()}}}let Ye=[];function he(b){if(b.samples>0){if(ht(b)===!1){let v=b.textures,z=b.width,st=b.height,tt=n.COLOR_BUFFER_BIT,ft=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(b),j=v.length>1;if(j)for(let mt=0;mt<v.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<v.length;mt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let Dt=i.get(v[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,z,st,0,0,z,st,tt,n.NEAREST),l===!0&&(Ye.length=0,Ye.push(n.COLOR_ATTACHMENT0+mt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ye.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<v.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let Dt=i.get(v[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Ee(b){return Math.min(s.maxSamples,b.samples)}function ht(b){let v=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ve(b){let v=a.render.frame;d.get(b)!==v&&(d.set(b,v),b.update())}function $t(b,v){let z=b.colorSpace,st=b.format,tt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||z!==xr&&z!==Ai&&(ge.getTransfer(z)===Te?(st!==Jn||tt!==Mn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",z)),v}function ee(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=X,this.getTextureUnits=it,this.setTextureUnits=xt,this.setTexture2D=ut,this.setTexture2DArray=It,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=pe,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ht,this.dispose=W}function L_(n,t){function e(i,s=Ai){let r,a=ge.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Io)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$l)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return n.BYTE;if(i===ql)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Po)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===Zl)return n.ALPHA;if(i===Jl)return n.RGB;if(i===Jn)return n.RGBA;if(i===si)return n.DEPTH_COMPONENT;if(i===ci)return n.DEPTH_STENCIL;if(i===Kl)return n.RED;if(i===Do)return n.RED_INTEGER;if(i===Vi)return n.RG;if(i===No)return n.RG_INTEGER;if(i===Uo)return n.RGBA_INTEGER;if(i===Zr||i===Jr||i===Kr||i===jr)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===Oo||i===Bo||i===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Vo||i===Go||i===Ho||i===Wo||i===Qr||i===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zo||i===Vo)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Go)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ho)return r.COMPRESSED_R11_EAC;if(i===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qo||i===Yo||i===$o||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===t0||i===e0||i===n0||i===i0||i===s0||i===r0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===t0)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===e0)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===n0)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===i0)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===s0)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===r0)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===a0||i===o0||i===l0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===a0)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===o0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===l0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===c0||i===d0||i===ta||i===h0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===c0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===d0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===h0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new On({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,f=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new xc,m={},y=e.getContextAttributes(),A=null,w=null,R=[],T=[],_=new ct,E=null,O=null,C=new hn;C.viewport=new Ie;let U=new hn;U.viewport=new Ie;let H=[C,U],F=new bo,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ut=R[$];return ut===void 0&&(ut=new Ds,R[$]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function($){let ut=R[$];return ut===void 0&&(ut=new Ds,R[$]=ut),ut.getGripSpace()},this.getHand=function($){let ut=R[$];return ut===void 0&&(ut=new Ds,R[$]=ut),ut.getHandSpace()};function Z($){let ut=T.indexOf($.inputSource);if(ut===-1)return;let It=R[ut];It!==void 0&&(It.update($.inputSource,$.frame,c||a),It.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<R.length;$++){let ut=T[$];ut!==null&&(T[$]=null,R[$].disconnect(ut))}B=null,W=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(A),u=null,f=null,h=null,s=null,w=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),O!==null){let $=O.camera;$.fov=O.fov,$.zoom=O.zoom,$.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,kt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=y.stencil?ci:si,kt=y.stencil?os:Zn);let Xt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new gn(f.textureWidth,f.textureHeight,{format:Jn,type:Mn,depthTexture:new Si(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new gn(u.framebufferWidth,u.framebufferHeight,{format:Jn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y($){for(let ut=0;ut<$.removed.length;ut++){let It=$.removed[ut],kt=T.indexOf(It);kt>=0&&(T[kt]=null,R[kt].disconnect(It))}for(let ut=0;ut<$.added.length;ut++){let It=$.added[ut],kt=T.indexOf(It);if(kt===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=T.length){T.push(It),kt=Xt;break}else if(T[Xt]===null){T[Xt]=It,kt=Xt;break}if(kt===-1)break}let Tt=R[kt];Tt&&Tt.connect(It)}}function N($,ut){ut===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ut.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ut=$.near,It=$.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(It=g.depthFar)),F.near=U.near=C.near=ut,F.far=U.far=C.far=It,(B!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,W=F.far),F.layers.mask=$.layers.mask|6,C.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let kt=$.parent,Tt=F.cameras;N(F,kt);for(let Xt=0;Xt<Tt.length;Xt++)N(Tt[Xt],kt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&$.isPerspectiveCamera&&(O={camera:$,fov:$.fov,zoom:$.zoom}),X($,F,kt)};function X($,ut,It){It===null?$.matrix.copy(ut.matrixWorld):($.matrix.copy(It.matrixWorld),$.matrix.invert(),$.matrix.multiply(ut.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ut.projectionMatrix),$.projectionMatrixInverse.copy(ut.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=no*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return m[$]};let it=null;function xt($,ut){if(d=ut.getViewerPose(c||a),p=ut,d!==null){let It=d.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let kt=!1;It.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let Yt=0;Yt<It.length;Yt++){let le=It[Yt],_e=null;if(u!==null)_e=u.getViewport(le);else{let pt=h.getViewSubImage(f,le);_e=pt.viewport,Yt===0&&(t.setRenderTargetTextures(w,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(w))}let nt=H[Yt];nt===void 0&&(nt=new hn,nt.layers.enable(Yt),nt.viewport=new Ie,H[Yt]=nt),nt.matrix.fromArray(le.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(le.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(_e.x,_e.y,_e.width,_e.height),Yt===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(nt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Yt=h.getDepthInformation(It[0]);Yt&&Yt.isValid&&Yt.texture&&g.init(Yt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Yt=0;Yt<It.length;Yt++){let le=It[Yt].camera;if(le){let _e=m[le];_e||(_e=new Cr,m[le]=_e);let nt=h.getCameraImage(le);_e.sourceTexture=nt}}}}for(let It=0;It<R.length;It++){let kt=T[It],Tt=R[It];kt!==null&&Tt!==void 0&&Tt.update(kt,ut,c||a)}it&&it($,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Pt=new Gh;Pt.setAnimationLoop(xt),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},U_=new Me,jh=new te;jh.set(-1,0,0,0,1,0,0,0,1);function F_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,rc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,A,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),A=y.envMap,w=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(jh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O_(n,t,e,i){let s={},r={};function a(y,A){let w=A.program;i.uniformBlockBinding(y,w,s[y.id])}function o(y,A){let w=s[y.id];w===void 0&&(p(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",g));let R=A.program;i.updateUBOMapping(y,R);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let A=n.createBuffer(),w=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],w=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let T=0,_=w.length;T<_;T++){let E=w[T];if(Array.isArray(E))for(let O=0,C=E.length;O<C;O++)d(E[O],T,O,R);else d(E,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,A,w,R){if(f(y,A,w,R)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let E=0;for(let O=0;O<_.length;O++){let C=_[O],U=x(C,!0);h(C,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function h(y,A,w){typeof y=="number"||typeof y=="boolean"?A[w]=y:y.isMatrix3?(A[w]=y.elements[0],A[w+1]=y.elements[1],A[w+2]=y.elements[2],A[w+3]=0,A[w+4]=y.elements[3],A[w+5]=y.elements[4],A[w+6]=y.elements[5],A[w+7]=0,A[w+8]=y.elements[6],A[w+9]=y.elements[7],A[w+10]=y.elements[8],A[w+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-w),w):y.toArray(A,w)}function f(y,A,w,R){let T=y.value,_=A+"_"+w;if(Array.isArray(T)){R[_]===void 0&&(R[_]=[]);let E=R[_],O=!1;for(let C=0;C<T.length;C++)u(T[C],E,C)===!0&&(O=!0);return O}return u(T,R,_)}function u(y,A,w){if(A[w]===void 0)return typeof y=="number"||typeof y=="boolean"?A[w]=y:ArrayBuffer.isView(y)?A[w]=y.slice():A[w]=y.clone(),!0;{let R=A[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return A[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let A=y.uniforms,w=0,R=16;for(let _=0,E=A.length;_<E;_++){let O=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,U=O.length;C<U;C++){let H=O[C],F=Array.isArray(H.value)?H.value:[H.value],B=Array.isArray(A[_])||Array.isArray(H.value),W=w;for(let k=0,Y=F.length;k<Y;k++){let N=F[k],X=x(N,B),it=w%R,xt=it%X.boundary,Pt=it+xt;w+=xt,Pt!==0&&R-Pt<X.storage&&(w+=R-Pt),k===0&&(W=w),w+=X.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((w-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let T=w%R;return T>0&&(w+=R-T),y.__size=w,y.__cache={},this}function x(y,A){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(y){let A=y.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function k_(){return di===null&&(di=new ao(B_,16,16,Vi,un),di.name="DFG_LUT",di.minFilter=nn,di.magFilter=nn,di.wrapS=ii,di.wrapT=ii,di.generateMipmaps=!1,di.needsUpdate=!0),di}var x0=class{constructor(t={}){let{canvas:e=ch(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Mn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=u,g=new Set([Uo,No,Do]),m=new Set([Mn,Zn,qs,os,Io,Lo]),y=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,_=[],E=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,H=null,F=null,B=null,W=null;this._outputColorSpace=Re;let Z=0,k=0,Y=null,N=-1,X=null,it=new Ie,xt=new Ie,Pt=null,$=new Gt(0),ut=0,It=e.width,kt=e.height,Tt=1,Xt=null,Ne=null,Yt=new Ie(0,0,It,kt),le=new Ie(0,0,It,kt),_e=!1,nt=new Ni,pt=new oo,lt=!1,Lt=!1,St=new Me,ne=new I,Bt=new Ie,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ve(){return Y===null?Tt:1}let D=i;function Ye(M,L){return e.getContext(M,L)}let he,Ee,ht,Ve,$t,ee,b,v,z,st,tt,ft,yt,j,Q,mt,Dt,P,J,rt,ot,wt,At;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){let L="webgl2";if(D=Ye(L,M),D===null)throw Ye(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(M){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Zt("WebGLRenderer: "+M.message),M}function Jt(){he=new J1(D),he.init(),ot=new L_(D,he),Ee=new k1(D,he,t,ot),ht=new P_(D,he),Ee.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),F=D.createFramebuffer(),B=D.createFramebuffer(),W=D.createFramebuffer(),Ve=new Q1(D),$t=new g_,ee=new I_(D,he,ht,$t,Ee,ot,Ve),b=new Z1(C),v=new jp(D),wt=new O1(D,v),z=new K1(D,v,Ve,wt),st=new e2(D,z,v,wt,Ve),P=new t2(D,Ee,ee),Q=new z1($t),tt=new m_(C,b,he,Ee,wt,Q),ft=new F_(C,$t),yt=new x_,j=new T_(he),Dt=new F1(C,b,ht,st,p,l),mt=new C_(C,st,Ee),At=new O_(D,Ve,Ee,ht),J=new B1(D,he,Ve),rt=new j1(D,he,Ve),Ve.programs=tt.programs,C.capabilities=Ee,C.extensions=he,C.properties=$t,C.renderLists=yt,C.shadowMap=mt,C.state=ht,C.info=Ve}x!==Mn&&(O=new i2(x,e.width,e.height,o,s,r));let at=new yc(C,D);this.xr=at,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=he.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=he.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(M){M===void 0||M===Tt||(Tt=M,this.setSize(It,kt,!1))},this.getSize=function(M){return M.set(It,kt)},this.setSize=function(M,L,q=!0){if(at.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=M,kt=L,e.width=Math.floor(M*Tt),e.height=Math.floor(L*Tt),q===!0&&(e.style.width=M+"px",e.style.height=L+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(It*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(M,L,q){It=M,kt=L,Tt=q,e.width=Math.floor(M*q),e.height=Math.floor(L*q),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(x===Mn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(it)},this.getViewport=function(M){return M.copy(Yt)},this.setViewport=function(M,L,q,V){M.isVector4?Yt.set(M.x,M.y,M.z,M.w):Yt.set(M,L,q,V),ht.viewport(it.copy(Yt).multiplyScalar(ve()).round())},this.getScissor=function(M){return M.copy(le)},this.setScissor=function(M,L,q,V){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,L,q,V),ht.scissor(xt.copy(le).multiplyScalar(ve()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(M){ht.setScissorTest(_e=M)},this.setOpaqueSort=function(M){Xt=M},this.setTransparentSort=function(M){Ne=M},this.getClearColor=function(M){return M.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,q=!0){let V=0;if(M){let G=!1;if(Y!==null){let vt=Y.texture.format;G=g.has(vt)}if(G){let vt=Y.texture.type,Nt=m.has(vt),Mt=Dt.getClearColor(),Ct=Dt.getClearAlpha(),Vt=Mt.r,Qt=Mt.g,me=Mt.b;Nt?(y[0]=Vt,y[1]=Qt,y[2]=me,y[3]=Ct,D.clearBufferuiv(D.COLOR,0,y)):(A[0]=Vt,A[1]=Qt,A[2]=me,A[3]=Ct,D.clearBufferiv(D.COLOR,0,A))}else V|=D.COLOR_BUFFER_BIT}L&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),O!==null&&O.dispose(),Dt.dispose(),yt.dispose(),j.dispose(),ee.dispose(),$t.dispose(),b.dispose(),st.dispose(),z.dispose(),wt.dispose(),At.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Gc),at.removeEventListener("sessionend",Hc),Wi.stop()};function ie(M){M.preventDefault(),nc("WebGLRenderer: Context Lost."),U=!0}function Ot(){nc("WebGLRenderer: Context Restored."),U=!1;let M=Ve.autoReset,L=mt.enabled,q=mt.autoUpdate,V=mt.needsUpdate,G=mt.type;Jt(),Ve.autoReset=M,mt.enabled=L,mt.autoUpdate=q,mt.needsUpdate=V,mt.type=G}function Et(M){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function re(M){let L=M.target;L.removeEventListener("dispose",re),$e(L)}function $e(M){Vn(M),$t.remove(M)}function Vn(M){let L=$t.get(M).programs;L!==void 0&&(L.forEach(function(q){tt.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,q,V,G,vt){L===null&&(L=de);let Nt=G.isMesh&&G.matrixWorld.determinantAffine()<0,Mt=Ou(M,L,q,V,G);ht.setMaterial(V,Nt);let Ct=q.index,Vt=1;if(V.wireframe===!0){if(Ct=z.getWireframeAttribute(q),Ct===void 0)return;Vt=2}let Qt=q.drawRange,me=q.attributes.position,Ft=Qt.start*Vt,fe=(Qt.start+Qt.count)*Vt;vt!==null&&(Ft=Math.max(Ft,vt.start*Vt),fe=Math.min(fe,(vt.start+vt.count)*Vt)),Ct!==null?(Ft=Math.max(Ft,0),fe=Math.min(fe,Ct.count)):me!=null&&(Ft=Math.max(Ft,0),fe=Math.min(fe,me.count));let Ge=fe-Ft;if(Ge<0||Ge===1/0)return;wt.setup(G,V,Mt,q,Ct);let Pe,be=J;if(Ct!==null&&(Pe=v.get(Ct),be=rt,be.setIndex(Pe)),G.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*ve()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(G.isLine){let on=V.linewidth;on===void 0&&(on=1),ht.setLineWidth(on*ve()),G.isLineSegments?be.setMode(D.LINES):G.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else G.isPoints?be.setMode(D.POINTS):G.isSprite&&be.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(he.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let on=G._multiDrawStarts,Ut=G._multiDrawCounts,mn=G._multiDrawCount,Se=Ct?v.get(Ct).bytesPerElement:1,Xi=$t.get(V).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)Xi.setValue(D,"_gl_DrawID",ln),be.render(on[ln]/Se,Ut[ln])}else if(G.isInstancedMesh)be.renderInstances(Ft,Ge,G.count);else if(q.isInstancedBufferGeometry){let on=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ut=Math.min(q.instanceCount,on);be.renderInstances(Ft,Ge,Ut)}else be.render(Ft,Ge)};function Vc(M,L,q,V){H!==null&&M.isNodeMaterial&&H.setObject(V,M),lt===!0&&Q.setState(M,q,!1),M.transparent===!0&&M.side===xn&&M.forceSinglePass===!1?(M.side=sn,M.needsUpdate=!0,cr(M,L,V),M.side=ki,M.needsUpdate=!0,cr(M,L,V),M.side=xn):cr(M,L,V)}this.compile=function(M,L,q=null){q===null&&(q=M),H!==null&&H.renderStart(M,L,q),T=j.get(q),T.init(L),E.push(T),q.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),M!==q&&M.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),H!==null&&H.updateLights(T.state.lightsArray),Lt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,Lt),lt===!0&&Q.setGlobalState(this.clippingPlanes,L),H!==null&&mt.render(T.state.shadowsArray,q,L);let V=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let Mt=vt[Nt];Vc(Mt,q,L,G),V.add(Mt)}else Vc(vt,q,L,G),V.add(vt)}),T=E.pop(),H!==null&&H.renderEnd(),V},this.compileAsync=function(M,L,q=null){let V=this.compile(M,L,q);return new Promise(G=>{function vt(){if(V.forEach(function(Nt){let Ct=$t.get(Nt).currentProgram;(Ct===void 0||Ct.isReady())&&V.delete(Nt)}),V.size===0){G(M);return}setTimeout(vt,10)}he.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let H0=null;function Uu(M){H0&&H0(M)}function Gc(){Wi.stop()}function Hc(){Wi.start()}let Wi=new Gh;Wi.setAnimationLoop(Uu),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(M){H0=M,at.setAnimationLoop(M),M===null?Wi.stop():Wi.start()},at.addEventListener("sessionstart",Gc),at.addEventListener("sessionend",Hc),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(M,L);let q=at.enabled===!0&&at.isPresenting===!0,V=O!==null&&(Y===null||q)&&O.begin(C,Y);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(L),L=at.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,L,Y),T=j.get(M,E.length),T.init(L),T.state.textureUnits=ee.getTextureUnits(),E.push(T),St.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?pt.setFromArrayCamera(L):nt.setFromProjectionMatrix(St,Dn,L.reversedDepth),Lt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,Lt),R=yt.get(M,_.length),R.init(),_.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&W0(Nt,L,-1/0,C.sortObjects)}W0(M,L,0,C.sortObjects),R.finish(),H!==null&&H.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Xt,Ne),pe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,pe&&Dt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Q.beginShadows();let G=T.state.shadowsArray;if(mt.render(G,M,L),lt===!0&&Q.endShadows(),(V&&O.hasRenderPass())===!1){let Nt=R.opaque,Mt=R.transmissive;if(T.setupLights(),L.isArrayCamera){let Ct=L.cameras;if(Mt.length>0)for(let Vt=0,Qt=Ct.length;Vt<Qt;Vt++){let me=Ct[Vt];Xc(Nt,Mt,M,me)}pe&&Dt.render(M);for(let Vt=0,Qt=Ct.length;Vt<Qt;Vt++){let me=Ct[Vt];Wc(R,M,me,me.viewport)}}else Mt.length>0&&Xc(Nt,Mt,M,L),pe&&Dt.render(M),Wc(R,M,L)}Y!==null&&k===0&&(ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y)),V&&O.end(C),M.isScene===!0&&M.onAfterRender(C,M,L),wt.resetDefaultState(),N=-1,X=null,E.pop(),E.length>0?(T=E[E.length-1],ee.setTextureUnits(T.state.textureUnits),lt===!0&&Q.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,H!==null&&H.renderEnd()};function W0(M,L,q,V){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let Nt=L.isArrayCamera?pt:nt;if(!M.frustumCulled||M.intersectsFrustum(Nt)){V&&Bt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);let Mt=st.update(M),Ct=M.material;Ct.visible&&R.push(M,Mt,Ct,q,Bt.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Nt=L.isArrayCamera?pt:nt;if(!M.frustumCulled||M.intersectsFrustum(Nt)){let Mt=st.update(M),Ct=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Bt.copy(M.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Bt.copy(Mt.boundingSphere.center)),Bt.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(Ct)){let Vt=Mt.groups;for(let Qt=0,me=Vt.length;Qt<me;Qt++){let Ft=Vt[Qt],fe=Ct[Ft.materialIndex];fe&&fe.visible&&R.push(M,Mt,fe,q,Bt.z,Ft,L)}}else Ct.visible&&R.push(M,Mt,Ct,q,Bt.z,null,L)}}}let vt=M.children;for(let Nt=0,Mt=vt.length;Nt<Mt;Nt++)W0(vt[Nt],L,q,V)}function Wc(M,L,q,V){let{opaque:G,transmissive:vt,transparent:Nt}=M;T.setupLightsView(q),lt===!0&&Q.setGlobalState(C.clippingPlanes,q),V&&ht.viewport(it.copy(V)),G.length>0&&ga(G,L,q),vt.length>0&&ga(vt,L,q),Nt.length>0&&ga(Nt,L,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Xc(M,L,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let Ft=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:Ft?un:Mn,minFilter:as,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let vt=T.state.transmissionRenderTarget[V.id],Nt=V.viewport||it;vt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let Mt=C.getRenderTarget(),Ct=C.getActiveCubeFace(),Vt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor($),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),pe&&Dt.render(q);let Qt=C.toneMapping;C.toneMapping=li;let me=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),lt===!0&&Q.setGlobalState(C.clippingPlanes,V),ga(M,q,V),ee.updateMultisampleRenderTarget(vt),ee.updateRenderTargetMipmap(vt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let fe=0,Ge=L.length;fe<Ge;fe++){let Pe=L[fe],{object:be,geometry:on,material:Ut,group:mn}=Pe;if(Ut.side===xn&&be.layers.test(V.layers)){let Se=Ut.side;Ut.side=sn,Ut.needsUpdate=!0,qc(be,q,V,on,Ut,mn),Ut.side=Se,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(ee.updateMultisampleRenderTarget(vt),ee.updateRenderTargetMipmap(vt))}C.setRenderTarget(Mt,Ct,Vt),C.setClearColor($,ut),me!==void 0&&(V.viewport=me),C.toneMapping=Qt}function ga(M,L,q){let V=L.isScene===!0?L.overrideMaterial:null;for(let G=0,vt=M.length;G<vt;G++){let Nt=M[G],{object:Mt,geometry:Ct,group:Vt}=Nt,Qt=Nt.material;Qt.allowOverride===!0&&V!==null&&(Qt=V),Mt.layers.test(q.layers)&&qc(Mt,L,q,Ct,Qt,Vt)}}function qc(M,L,q,V,G,vt){H!==null&&G.isNodeMaterial&&H.setObject(M,G),M.onBeforeRender(C,L,q,V,G,vt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(C,L,q,V,M,vt),G.transparent===!0&&G.side===xn&&G.forceSinglePass===!1?(G.side=sn,G.needsUpdate=!0,C.renderBufferDirect(q,L,V,G,M,vt),G.side=ki,G.needsUpdate=!0,C.renderBufferDirect(q,L,V,G,M,vt),G.side=xn):C.renderBufferDirect(q,L,V,G,M,vt),M.onAfterRender(C,L,q,V,G,vt)}function Yc(M){let L=0;for(let q of M)q.texture!==null&&L++;return L}function cr(M,L,q){L.isScene!==!0&&(L=de);let V=$t.get(M),G=T.state.lights,vt=T.state.shadowsArray,Nt=G.state.version,Mt=tt.getParameters(M,G.state,vt,L,q,T.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(Mt),Vt=V.programs;V.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let Qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;V.envMap=b.get(M.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Vt===void 0&&(M.addEventListener("dispose",re),Vt=new Map,V.programs=Vt,V.programVariants=new Map);let me=Vt.get(Ct);if(me!==void 0){if(V.currentProgram===me&&V.lightsStateVersion===Nt)return Zc(M,Mt),me}else Mt.uniforms=tt.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,q,Mt),M.onBeforeCompile(Mt,C),me=tt.acquireProgram(Mt,Ct),Vt.set(Ct,me),V.uniforms=Mt.uniforms;let Ft=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ft.clippingPlanes=Q.uniform),Zc(M,Mt),V.needsLights=ku(M),V.lightsStateVersion=Nt,V.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.sunLights.value=G.state.sun,Ft.sunLightShadows.value=G.state.sunShadow,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.sunShadowMatrix.value=G.state.sunShadowMatrix,Ft.sunShadowCascade.value=G.state.sunShadowCascade,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Yc(T.state.lightProbeGridArray),V.currentProgram=me,V.uniformsList=null,me}function Fu(M,L,q,V,G){let vt=$t.get(M),Nt=vt.currentProgram.id+","+V+","+G,Mt=vt.programVariants.get(Nt);return Mt===void 0?(Mt=cr(M,L,q),vt.programVariants.set(Nt,Mt)):(vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=G),Mt}function $c(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=$s.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Zc(M,L){let q=$t.get(M);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Ou(M,L,q,V,G){L.isScene!==!0&&(L=de),ee.resetTextureUnits();let vt=L.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,Mt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ge.workingColorSpace,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Vt=b.get(V.envMap||Nt,Ct),Qt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,me=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!q.morphAttributes.position,fe=!!q.morphAttributes.normal,Ge=!!q.morphAttributes.color,Pe=li;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,on=be!==void 0?be.length:0,Ut=$t.get(V),mn=T.state.lights;if(lt===!0&&(Lt===!0||M!==X)){let Ue=M===X&&V.id===N;Q.setState(V,M,Ue)}let Se=!1,Xi=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==mn.state.version||G.isBatchedMesh&&Ut.batching===!1||!G.isBatchedMesh&&Ut.batching===!0||G.isBatchedMesh&&Ut.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ut.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ut.instancing===!1||!G.isInstancedMesh&&Ut.instancing===!0||G.isSkinnedMesh&&Ut.skinning===!1||!G.isSkinnedMesh&&Ut.skinning===!0||G.isInstancedMesh&&Ut.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ut.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ut.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ut.instancingMorph===!1&&G.morphTexture!==null||Ut.envMap!==Vt||V.fog===!0&&Ut.fog!==vt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==Qt||Ut.vertexTangents!==me||Ut.morphTargets!==Ft||Ut.morphNormals!==fe||Ut.morphColors!==Ge||Ut.morphTargetsCount!==on||Ut.numLightProbeGrids!==Yc(T.state.lightProbeGridArray)?Se=!0:(Ut.outputColorSpace!==Mt||Ut.toneMapping!==Pe)&&(Xi=!0):(Se=!0,Ut.__version=V.version);let ln=Ut.currentProgram;(Se===!0||Xi===!0)&&(ln=Xi===!0?Fu(V,L,G,Mt,Pe):cr(V,L,G),H&&V.isNodeMaterial&&H.onUpdateProgram(V,ln,Ut));let _a=!1,Ri=!1,qi=!1,xe=ln.getUniforms(),en=Ut.uniforms;if(ht.useProgram(ln.program)&&(_a=!0,Ri=!0,qi=!0),V.id!==N&&(N=V.id,Ri=!0),_a||X!==M){ht.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),xe.setValue(D,"projectionMatrix",M.projectionMatrix),xe.setValue(D,"viewMatrix",M.matrixWorldInverse);let Ke=xe.map.cameraPosition;Ke!==void 0&&Ke.setValue(D,ne.setFromMatrixPosition(M.matrixWorld)),Ee.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,Ri=!0,qi=!0)}if(Ut.needsLights&&(mn.state.sunShadowMap.length>0&&xe.setValue(D,"sunShadowMap",mn.state.sunShadowMap,ee),mn.state.directionalShadowMap.length>0&&xe.setValue(D,"directionalShadowMap",mn.state.directionalShadowMap,ee),mn.state.spotShadowMap.length>0&&xe.setValue(D,"spotShadowMap",mn.state.spotShadowMap,ee),mn.state.pointShadowMap.length>0&&xe.setValue(D,"pointShadowMap",mn.state.pointShadowMap,ee)),G.isSkinnedMesh){xe.setOptional(D,G,"bindMatrix"),xe.setOptional(D,G,"bindMatrixInverse");let Ue=G.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),xe.setValue(D,"boneTexture",Ue.boneTexture,ee))}G.isBatchedMesh&&(xe.setOptional(D,G,"batchingTexture"),xe.setValue(D,"batchingTexture",G._matricesTexture,ee),xe.setOptional(D,G,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",G._indirectTexture,ee),xe.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",G._colorsTexture,ee));let Gn=q.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&P.update(G,q,ln),(Ri||Ut.receiveShadow!==G.receiveShadow)&&(Ut.receiveShadow=G.receiveShadow,xe.setValue(D,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(en.envMapIntensity.value=L.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=k_()),Ri){if(xe.setValue(D,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&Bu(en,qi),vt&&V.fog===!0&&ft.refreshFogUniforms(en,vt),ft.refreshMaterialUniforms(en,V,Tt,kt,T.state.transmissionRenderTarget[M.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ue=w,Ke=0;for(let ti of T.state.lightProbeGridArray)ti.texture!==null&&(Ue.textures[Ke]=ti.texture,Ue.min[Ke]=ti.boundingBox.min,Ue.max[Ke]=ti.boundingBox.max,Ue.resolution[Ke]=ti.resolution,Ue.intensity[Ke]=ti.intensity,Ke++);for(let ti in Ue)Ue[ti].length=Ke;en.probesSH.value=Ue.textures,en.probesMin.value=Ue.min,en.probesMax.value=Ue.max,en.probesResolution.value=Ue.resolution,en.probesIntensity.value=Ue.intensity}$s.upload(D,$c(Ut),en,ee)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($s.upload(D,$c(Ut),en,ee),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(D,"center",G.center),xe.setValue(D,"modelViewMatrix",G.modelViewMatrix),xe.setValue(D,"normalMatrix",G.normalMatrix),xe.setValue(D,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Ue=V.uniformsGroups;for(let Ke=0,ti=Ue.length;Ke<ti;Ke++){let Kc=Ue[Ke];At.update(Kc,ln),At.bind(Kc,ln)}}return ln}function Bu(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function ku(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(M,L,q){let V=$t.get(M);V.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$t.get(M.texture).__webglTexture=L,$t.get(M.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let q=$t.get(M);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,q=0){Y=M,Z=L,k=q;let V=null,G=!1,vt=!1;if(M){let Mt=$t.get(M);if(Mt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(D.FRAMEBUFFER,Mt.__webglFramebuffer),it.copy(M.viewport),xt.copy(M.scissor),Pt=M.scissorTest,ht.viewport(it),ht.scissor(xt),ht.setScissorTest(Pt),N=-1;return}else if(Mt.__webglFramebuffer===void 0)ee.setupRenderTarget(M);else if(Mt.__hasExternalTextures)ee.rebindTextures(M,$t.get(M.texture).__webglTexture,$t.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qt=M.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&$t.has(Qt)&&(M.width!==Qt.image.width||M.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(M)}}let Ct=M.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(vt=!0);let Vt=$t.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Vt[L])?V=Vt[L][q]:V=Vt[L],G=!0):M.samples>0&&ee.useMultisampledRTT(M)===!1?V=$t.get(M).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[q]:V=Vt,it.copy(M.viewport),xt.copy(M.scissor),Pt=M.scissorTest}else it.copy(Yt).multiplyScalar(Tt).round(),xt.copy(le).multiplyScalar(Tt).round(),Pt=_e;if(q!==0&&(V=F),ht.bindFramebuffer(D.FRAMEBUFFER,V)&&ht.drawBuffers(M,V),ht.viewport(it),ht.scissor(xt),ht.setScissorTest(Pt),G){let Mt=$t.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,Mt.__webglTexture,q)}else if(vt){let Mt=L;for(let Ct=0;Ct<M.textures.length;Ct++){let Vt=$t.get(M.textures[Ct]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ct,Vt.__webglTexture,q,Mt)}}else if(M!==null&&q!==0){let Mt=$t.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,q)}N=-1};function Jc(M){let L=$t.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Ee.textureFormatReadable(M.format),L.__typeReadable=Ee.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,q,V,G,vt,Nt,Mt=0){if(!(M&&M.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=$t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Vt=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Ct);try{let Qt=M.textures[Mt],me=Qt.format,Ft=Qt.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);let fe=Jc(Qt);if(fe.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-V&&q>=0&&q<=M.height-G&&D.readPixels(L,q,V,G,ot.convert(me),ot.convert(Ft),vt)}finally{ht.bindFramebuffer(D.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(M,L,q,V,G,vt,Nt,Mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=$t.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ct=Ct[Nt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(L>=0&&L<=M.width-V&&q>=0&&q<=M.height-G){let Vt=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Ct);let Qt=M.textures[Mt],me=Qt.format,Ft=Qt.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Mt);let fe=Jc(Qt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),D.readPixels(L,q,V,G,ot.convert(me),ot.convert(Ft),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(D.READ_FRAMEBUFFER,Vt);let Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await hh(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ge),D.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,q=0){let V=Math.pow(2,-q),G=Math.floor(M.image.width*V),vt=Math.floor(M.image.height*V),Nt=L!==null?L.x:0,Mt=L!==null?L.y:0;ee.setTexture2D(M,0),ht.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,Nt,Mt,G,vt),ht.unbindTexture()},this.copyTextureToTexture=function(M,L,q=null,V=null,G=0,vt=0){let Nt,Mt,Ct,Vt,Qt,me,Ft,fe,Ge,Pe=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(q!==null)Nt=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Ct=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,Qt=q.min.y,me=q.isBox3?q.min.z:0;else{let xe=Math.pow(2,-G);Nt=Math.floor(M.width*xe),Mt=Math.floor(M.height*xe),M.isDataArrayTexture?Ct=Pe.depth:M.isData3DTexture?Ct=Math.floor(Pe.depth*xe):Ct=1,Vt=0,Qt=0,me=0}V!==null?(Ft=V.x,fe=V.y,Ge=V.z):(Ft=0,fe=0,Ge=0);let be=ot.convert(L.format),on=ot.convert(L.type),Ut;L.isData3DTexture?(ee.setTexture3D(L,0),Ut=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ee.setTexture2DArray(L,0),Ut=D.TEXTURE_2D_ARRAY):(ee.setTexture2D(L,0),Ut=D.TEXTURE_2D),ht.activeTexture(D.TEXTURE0),ht.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),ht.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ht.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let mn=ht.getParameter(D.UNPACK_ROW_LENGTH),Se=ht.getParameter(D.UNPACK_IMAGE_HEIGHT),Xi=ht.getParameter(D.UNPACK_SKIP_PIXELS),ln=ht.getParameter(D.UNPACK_SKIP_ROWS),_a=ht.getParameter(D.UNPACK_SKIP_IMAGES);ht.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,Vt),ht.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,me);let Ri=M.isDataArrayTexture||M.isData3DTexture,qi=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let xe=$t.get(M),en=$t.get(L),Gn=$t.get(xe.__renderTarget),Ue=$t.get(en.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ke=0;Ke<Ct;Ke++)Ri&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.get(M).__webglTexture,G,me+Ke),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.get(L).__webglTexture,vt,Ge+Ke)),D.blitFramebuffer(Vt,Qt,Vt+Nt,Qt+Mt,Ft,fe,Ft+Nt,fe+Mt,D.DEPTH_BUFFER_BIT,D.NEAREST);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||$t.has(M)){let xe=$t.get(M),en=$t.get(L);ht.bindFramebuffer(D.READ_FRAMEBUFFER,B),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,W);for(let Gn=0;Gn<Ct;Gn++)Ri?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.__webglTexture,G,me+Gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xe.__webglTexture,G),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,vt,Ge+Gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,vt),G!==0?D.blitFramebuffer(Vt,Qt,Vt+Nt,Qt+Mt,Ft,fe,Ft+Nt,fe+Mt,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(Ut,vt,Ft,fe,Ge+Gn,Vt,Qt,Nt,Mt):D.copyTexSubImage2D(Ut,vt,Ft,fe,Vt,Qt,Nt,Mt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Ut,vt,Ft,fe,Ge,Nt,Mt,Ct,be,on,Pe.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Ut,vt,Ft,fe,Ge,Pe.width,Pe.height,Ct,be,Pe.data):D.texSubImage3D(Ut,vt,Ft,fe,Ge,Nt,Mt,Ct,be,on,Pe):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,vt,Ft,fe,Nt,Mt,be,on,Pe.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,vt,Ft,fe,Pe.width,Pe.height,be,Pe.data):D.texSubImage2D(D.TEXTURE_2D,vt,Ft,fe,Nt,Mt,be,on,Pe);ht.pixelStorei(D.UNPACK_ROW_LENGTH,mn),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Se),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,Xi),ht.pixelStorei(D.UNPACK_SKIP_ROWS,ln),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,_a),vt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(Ut),ht.unbindTexture()},this.initRenderTarget=function(M){$t.get(M).__webglFramebuffer===void 0&&ee.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?ee.setTextureCube(M,0):M.isData3DTexture?ee.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?ee.setTexture2DArray(M,0):ee.setTexture2D(M,0),ht.unbindTexture()},this.resetState=function(){Z=0,k=0,Y=null,ht.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var sa=new I;function Bn(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;sa.copy(t),sa[i]=0,sa.normalize();let c=.5*a/(a+o),d=1-sa.angleTo(n)/l;return Math.sign(sa[e])===1?d*c:o/(a+o)+c+c*(1-d)}var ra=class n extends $n{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,d=new I(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,x=new I,g=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=d.x*Math.sign(l.x)+c.x*r,h[m+1]=d.y*Math.sign(l.y)+c.y*r,h[m+2]=d.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),u[y+0]=Bn(x,c,"z","y",r,i),u[y+1]=1-Bn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[y+0]=1-Bn(x,c,"z","y",r,i),u[y+1]=1-Bn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[y+0]=1-Bn(x,c,"x","z",r,t),u[y+1]=Bn(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[y+0]=1-Bn(x,c,"x","z",r,t),u[y+1]=1-Bn(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[y+0]=1-Bn(x,c,"x","y",r,t),u[y+1]=1-Bn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[y+0]=Bn(x,c,"x","y",r,t),u[y+1]=1-Bn(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var M0=new Map,Gi=(n,t)=>{let e=M0.get(n);return e||M0.set(n,e=t()),e},Qh=()=>{for(let n of M0.values())n.dispose();M0.clear()};function ye(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.in=(i,s)=>i+(s-i)*e(),e.of=i=>i[Math.floor(e()*i.length)],e}function S(n,t,e,i=.008,s=2){return i=Math.min(i,n/2.02,t/2.02,e/2.02),Gi(`b${n},${t},${e},${i},${s}`,()=>new ra(n,t,e,i<.004?1:s,i).translate(0,t/2,0))}var yn=(n,t,e,i,s,r=6)=>Array.from({length:r+1},(a,o)=>[n+e*Math.cos(i+(s-i)*o/r),t+e*Math.sin(i+(s-i)*o/r)]);function Ht(n,t=28,e=.7,i=Math.PI*2){return Gi(`l${n.join(";")},${t},${e},${i}`,()=>{let s=[];for(let[f,u]of n.entries())(!f||Math.hypot(u[0]-n[f-1][0],u[1]-n[f-1][1])>1e-6)&&s.push(u);let r=[];for(let f=0;f<s.length-1;f++){let[u,p]=[s[f+1][0]-s[f][0],s[f+1][1]-s[f][1]],x=Math.hypot(u,p);r.push([p/x,-u/x])}let a=[],o=[],l=[],c=[],d=(f,u)=>f&&u&&f[0]*u[0]+f[1]*u[1]>Math.cos(e),h=(f,u)=>{let p=[f[0]+u[0],f[1]+u[1]],x=Math.hypot(...p);return[p[0]/x,p[1]/x]};for(let f=0;f<s.length-1;f++){let u=r[f],p=[[s[f],d(r[f-1],u)?h(r[f-1],u):u],[s[f+1],d(u,r[f+1])?h(u,r[f+1]):u]],x=a.length/3;for(let[[g,m],y]of p)for(let A=0;A<=t;A++){let w=A/t*i,[R,T]=[Math.cos(w),Math.sin(w)];a.push(g*R,m,-g*T),o.push(y[0]*R,y[1],-y[0]*T),l.push(A/t,m)}for(let g=0;g<t;g++){let[m,y]=[x+g,x+t+1+g];s[f][0]>1e-6&&c.push(m,m+1,y+1),s[f+1][0]>1e-6&&c.push(m,y+1,y)}}return js(a,o,l,c)})}function js(n,t,e,i){let s=new _n;return s.setAttribute("position",new ke(new Float32Array(n),3)),e&&s.setAttribute("uv",new ke(new Float32Array(e),2)),s.setIndex(i),t?s.setAttribute("normal",new ke(new Float32Array(t),3)):s.computeVertexNormals(),s}function K(n,t,e=n,i=.004,s=28){let r=Math.min(i,t/2.2,Math.max(n,e)/1.5),[a,o]=[Math.min(r,n),Math.min(r,e)],l=.3;return Ht([[0,0],[n-a,0],[n-a*l,a*l],[n,a],[e,t-o],[e-o*l,t-o*l],[e-o,t],[0,t]],s,.9)}var ue=(n,t,e=14)=>Gi(`r${n},${t},${e}`,()=>K(n,t,n,.002,e).clone().rotateZ(Math.PI/2).translate(t/2,0,0)),Wt=(n,t=20)=>Gi(`s${n},${t}`,()=>new Ui(n,t,Math.ceil(t*.7))),oe=(n,t,e=40,i=10)=>Ht(Array.from({length:i+1},(s,r)=>[n+Math.sin(r/i*Math.PI*2)*t,-Math.cos(r/i*Math.PI*2)*t]),e,1.2);function Rt(n,t=.01,{soft:e=!0,seg:i=8,steps:s,closed:r=!1}={}){return Gi(`t${n.join(";")},${t},${e},${i},${s},${r}`,()=>{let a=n.map(h=>new I(...h));if(!e){let h=[a[0]];for(let f=1;f<a.length-1;f++){let[u,p,x]=[a[f-1],a[f],a[f+1]],g=Math.min(t*3.5,u.distanceTo(p)/2.2,p.distanceTo(x)/2.2),m=p.clone().add(u.clone().sub(p).setLength(g)),y=p.clone().add(x.clone().sub(p).setLength(g)),A=m.clone().add(y).multiplyScalar(.25).add(p.clone().multiplyScalar(.5));h.push(u.clone().lerp(m,.5),m,A,y)}h.push(a.at(-1)),a=h}let o=new Os(a,r,"centripetal"),l=s??Math.min(90,Math.max(6,a.length*7)),c=new kr(o,l,t,i,r);if(r)return c;let d=[0,1].map(h=>new Ui(t,i,5).translate(...o.getPoint(h).toArray()));return G_([c,...d])})}function gt(n,t=[]){let e=Array.isArray(n)?new Bs(n.map(([i,s])=>({x:i,y:s}))):n;for(let i of t)e.holes.push(new Qi(i.map(([s,r])=>({x:s,y:r}))));return e}function zt(n,t,e,i=5,s=0,r=0){let a=[];e=Math.min(e,n/2.001,t/2.001);for(let[o,l,c]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let d=0;d<=i;d++){let h=(c+d/i)*Math.PI/2;a.push([s+o*(n/2-e)+Math.cos(h)*e,r+l*(t/2-e)+Math.sin(h)*e])}return a}var tf=(n,t=32,e=0,i=0)=>Array.from({length:t},(s,r)=>[e+n*Math.cos(r/t*Math.PI*2),i+n*Math.sin(r/t*Math.PI*2)]);function _t(n,t,e=.004,i=2){let s=Math.min(e,t/2.1),r=new Br(n,{depth:Math.max(1e-4,t-2*s),bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelOffset:-s,bevelSegments:i,curveSegments:14});return z_(r.translate(0,0,-t/2+s),.65)}function z_(n,t=.6){let e=n.getAttribute("position"),i=e.count,s=[],r=new Map,[a,o,l,c,d]=[new I,new I,new I,new I,new I],h=g=>`${Math.round(e.getX(g)*2e4)},${Math.round(e.getY(g)*2e4)},${Math.round(e.getZ(g)*2e4)}`,f=[];for(let g=0;g<i;g+=3){a.fromBufferAttribute(e,g),o.fromBufferAttribute(e,g+1),l.fromBufferAttribute(e,g+2);let m=c.subVectors(o,a).cross(d.subVectors(l,a)).clone();s.push(m);for(let y=0;y<3;y++){let A=h(g+y);f.push(A),r.has(A)||r.set(A,[]),r.get(A).push(g/3)}}let u=s.map(g=>g.clone().normalize()),p=Math.cos(t),x=new Float32Array(i*3);for(let g=0;g<i;g++){let m=g/3|0;a.set(0,0,0);for(let y of r.get(f[g]))u[m].dot(u[y])>p&&a.add(s[y]);a.normalize().toArray(x,g*3)}return n.setAttribute("normal",new ke(x,3)),n}function qt(n,t,e,i=.35,s=9){return Gi(`c${n},${t},${e},${i},${s}`,()=>{let r=new ra(n,t,e,s,Math.min(n,t,e)*.42),a=r.getAttribute("position");for(let o=0;o<a.count;o++){let[l,c,d]=[a.getX(o)/n*2,a.getY(o),a.getZ(o)/e*2],h=(1-l*l)*(1-d*d);a.setY(o,c*(1+i*h));let f=1-.05*Math.pow(Math.abs(l*d),2);a.setX(o,a.getX(o)*f),a.setZ(o,a.getZ(o)*f)}return V_(r).translate(0,t/2,0)})}function V_(n){let t=n.getAttribute("position"),e=new Map,i=[];for(let r=0;r<t.count;r++){let a=`${Math.round(t.getX(r)*1e4)},${Math.round(t.getY(r)*1e4)},${Math.round(t.getZ(r)*1e4)}`;e.has(a)||e.set(a,r),i.push(e.get(a))}let s=n.index?Array.from(n.index.array):Array.from({length:t.count},(r,a)=>a);return n.setIndex(s.map(r=>i[r])),n.deleteAttribute("normal"),n.computeVertexNormals(),n}function Ae(n,t=12,e=12,i=1){let s=[],r=[],a=[];for(let o=0;o<=e;o++)for(let l=0;l<=t;l++)s.push(...n(l/t,o/e)),r.push(l/t*i,o/e*i);for(let o=0;o<e;o++)for(let l=0;l<t;l++){let c=o*(t+1)+l;a.push(c,c+1,c+t+2,c,c+t+2,c+t+1)}return js(s,null,r,a)}function vc(n,t,e=.6,i=.25,s=0){return Gi(`f${n},${t},${e},${i},${s}`,()=>Ae((r,a)=>{let o=a,l=t*.5*Math.pow(Math.sin(Math.PI*Math.min(1,.06+o*.94)),.8)*(1-o*.25);s&&(l*=1-.32*Math.max(0,Math.sin(o*Math.PI*2*s))*(o>.2?1:0));let c=(r-.5)*2,d=o*e;return[c*l,Math.sin(Math.max(1e-4,d))*-n*.55*o+Math.abs(c)*l*i,n*Math.sin(d+1e-4)/(e+1e-4)]},6,s?20:10))}function G_(n){let t=0,e=0;for(let c of n)t+=c.getAttribute("position").count,e+=c.index?c.index.count:c.getAttribute("position").count;let i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e),[o,l]=[0,0];for(let c of n){let d=c.getAttribute("position");if(i.set(d.array,o*3),s.set(c.getAttribute("normal").array,o*3),c.getAttribute("uv")&&r.set(c.getAttribute("uv").array,o*2),c.index)for(let h of c.index.array)a[l++]=h+o;else for(let h=0;h<d.count;h++)a[l++]=h+o;o+=d.count}return js(i,s,r,new ke(a,1))}var et={box(n,t,e,i,s,r,a=0){let[o,l,c]=[Math.abs(n)-i/2+a,Math.abs(t)-s/2+a,Math.abs(e)-r/2+a];return Math.hypot(Math.max(o,0),Math.max(l,0),Math.max(c,0))+Math.min(Math.max(o,l,c),0)-a},cap(n,t,e,i,s,r,a=r){let[o,l,c]=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],[d,h,f]=[n-i[0],t-i[1],e-i[2]],u=Math.min(1,Math.max(0,(d*o+h*l+f*c)/(o*o+l*l+c*c)));return Math.hypot(d-o*u,h-l*u,f-c*u)-(r+(a-r)*u)},egg(n,t,e,i,s,r){let a=Math.hypot(n/i,t/s,e/r),o=Math.hypot(n/(i*i),t/(s*s),e/(r*r));return o<1e-9?-Math.min(i,s,r):a*(a-1)/o},wheel:(n,t,e,i,s)=>Math.max(Math.hypot(t,e)-i,Math.abs(n)-s/2),or(n,t,e=.02){let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25},not(n,t,e=.01){let i=Math.max(e-Math.abs(n+t),0)/e;return Math.max(n,-t)+i*i*e*.25},and(n,t,e=.01){let i=Math.max(e-Math.abs(n-t),0)/e;return Math.max(n,t)+i*i*e*.25}};function Xe(n,t,e,i,s,r){return Gi(`d${n}`,()=>{let a=[0,1,2].map(A=>Math.ceil((i[A]-e[A])/s)+1),[o,l]=a,c=new Float32Array(a[0]*a[1]*a[2]),d=0;for(let A=0;A<a[2];A++)for(let w=0;w<l;w++)for(let R=0;R<o;R++)c[d++]=t(e[0]+R*s,e[1]+w*s,e[2]+A*s);let h=new Int32Array(c.length).fill(-1),f=[],u=[],p=[],x=[],g=[1,o,o*l],m=s*.35;for(let A=0;A<a[2]-1;A++)for(let w=0;w<l-1;w++)for(let R=0;R<o-1;R++){let T=R+w*o+A*o*l,_=0;for(let Y=0;Y<8;Y++)c[T+(Y&1)+(Y>>1&1)*o+(Y>>2)*o*l]<0&&(_|=1<<Y);if(_===0||_===255)continue;let[E,O,C,U]=[0,0,0,0];for(let Y=0;Y<8;Y++)for(let N=0;N<3;N++){if(Y&1<<N)continue;let X=Y|1<<N;if((_>>Y&1)===(_>>X&1))continue;let xt=c[T+(Y&1)+(Y>>1&1)*o+(Y>>2)*o*l],Pt=c[T+(X&1)+(X>>1&1)*o+(X>>2)*o*l],$=xt/(xt-Pt);E+=(Y&1)+(N===0?$:0),O+=(Y>>1&1)+(N===1?$:0),C+=(Y>>2)+(N===2?$:0),U++}let[H,F,B]=[e[0]+(R+E/U)*s,e[1]+(w+O/U)*s,e[2]+(A+C/U)*s],[W,Z,k]=[0,0,0];for(let Y=0;Y<2;Y++){W=t(H+m,F,B)-t(H-m,F,B),Z=t(H,F+m,B)-t(H,F-m,B),k=t(H,F,B+m)-t(H,F,B-m);let N=Math.hypot(W,Z,k)||1;if(W/=N,Z/=N,k/=N,Y)break;let X=Math.max(-s*.4,Math.min(s*.4,t(H,F,B)));H-=W*X,F-=Z*X,B-=k*X}h[T]=f.length/3,f.push(H,F,B),u.push(W,Z,k),r&&p.push(...r(H,F,B,W,Z,k))}for(let A=1;A<a[2]-1;A++)for(let w=1;w<l-1;w++)for(let R=1;R<o-1;R++){let T=R+w*o+A*o*l,_=c[T]<0;for(let E=0;E<3;E++){if(_===c[T+g[E]]<0)continue;let[O,C]=[g[(E+1)%3],g[(E+2)%3]],U=[h[T],h[T-O],h[T-O-C],h[T-C]];U.some(H=>H<0)||(_?x.push(U[0],U[1],U[2],U[0],U[2],U[3]):x.push(U[0],U[2],U[1],U[0],U[3],U[2]))}}let y=js(f,u,null,x);return r&&y.setAttribute("color",new ke(new Float32Array(p),3)),y})}var Mc=(n=[0,0,0],t=[0,0,0],e=1)=>{let i=new Me().makeRotationY(t[1]||0);t[0]&&i.multiply(new Me().makeRotationX(t[0])),t[2]&&i.multiply(new Me().makeRotationZ(t[2]));let s=typeof e=="number"?[e,e,e]:e;return i.scale(new I(...s)),i.setPosition(...n)};var H_=512;function se(n,t=n){let e=document.createElement("canvas");return[e.width,e.height]=[n,t],e}function Oe(n,t){let e=ye(n),i=Float32Array.from({length:t*t},()=>e()),s=r=>r*r*(3-2*r);return(r,a)=>{let[o,l]=[r*t,a*t],[c,d]=[Math.floor(o),Math.floor(l)],[h,f]=[s(o-c),s(l-d)],u=(p,x)=>i[(x%t+t)%t*t+(p%t+t)%t];return(u(c,d)*(1-h)+u(c+1,d)*h)*(1-f)+(u(c,d+1)*(1-h)+u(c+1,d+1)*h)*f}}function fi(n,t=H_,e){let i=se(t),s=i.getContext("2d"),r=s.createImageData(t,t);for(let a=0,o=0;a<t;a++)for(let l=0;l<t;l++,o+=4){let c=n(l/t,a/t);if(e){let[d,h,f]=e(c,l/t,a/t);r.data[o]=d,r.data[o+1]=h,r.data[o+2]=f}else r.data[o]=r.data[o+1]=r.data[o+2]=c*255;r.data[o+3]=255}return s.putImageData(r,0,0),i}var ef=4,nf=n=>ef=n;function Hi(n,{srgb:t=!0,size:e=1,flat:i=!1}={}){let s=new br(n);return t&&(s.colorSpace=Re),s.anisotropy=ef,i||(s.wrapS=s.wrapT=Rs,s.repeat.set(1/e,1/e)),s}var W_={wood(){let[n,t,e]=[Oe(3,5),Oe(4,24),Oe(5,96)];return fi((i,s)=>{let r=n(i*.6,s)*.16;return .72+.16*Math.abs(Math.sin((s+r)*Math.PI*22))*(.4+.6*t(i*.25,s))+.12*e(i*.1,s)+.06*(t(i*.4,s)-.5)})},boards(){let[n,t]=[Oe(13,5),Oe(15,110)],e=ye(9),i=Array.from({length:8},()=>({cuts:[e.in(.02,.45),e.in(.55,.97)],tone:[e.in(-1,1),e.in(-1,1)],off:e()}));return fi((s,r)=>{let a=Math.floor(r*8),o=i[a],l=r*8-a,c=s>o.cuts[0]&&s<o.cuts[1],d=Math.min(Math.abs(s-o.cuts[0]),Math.abs(s-o.cuts[1]))<.0022||l<.022,h=n(s*.5+o.off,r)*.13,f=Math.abs(Math.sin((r+h+o.off)*Math.PI*30));return d?.34:.74+o.tone[c?0:1]*.085+.09*f+.1*(t(s*.12,r+o.off)-.5)},1024)},bones(){let n=se(1024),t=n.getContext("2d"),e=ye(5);t.fillStyle="#777",t.fillRect(0,0,1024,1024);let[i,s]=[256,64],r=(a,o,l)=>{let c=175+e()*55;for(let d of[-1024,0,1024])for(let h of[-1024,0,1024]){let[f,u]=l?[s,i]:[i,s],[p,x]=[a+d,o+h];if(p>1024||x>1024||p+f<0||x+u<0)continue;t.fillStyle=`rgb(${c},${c},${c})`,t.fillRect(p+1.5,x+1.5,f-3,u-3),t.strokeStyle="rgba(70,70,70,.17)";let g=ye(a*7+o);for(let m=0;m<6;m++){t.beginPath();let y=6+g()*(s-12);l?(t.moveTo(p+y,x+4),t.lineTo(p+y+g.in(-6,6),x+u-4)):(t.moveTo(p+4,x+y),t.lineTo(p+f-4,x+y+g.in(-6,6))),t.stroke()}}};for(let a=0;a<16;a++)for(let o=0;o<2;o++){let[l,c]=[(a*s+o*i*2)%1024,a*s%1024];r(l,c,!1),r((l+i)%1024,(c-i+s+1024)%1024,!0)}return n},cloth(){let n=Oe(21,40);return fi((t,e)=>{let[i,s]=[Math.sin(t*Math.PI*2*64),Math.sin(e*Math.PI*2*64)],r=(Math.floor(t*64)+Math.floor(e*64))%2;return .8+.14*Math.abs(r?i:s)+.1*(n(t,e)-.5)})},pile(){let[n,t,e]=[Oe(31,180),Oe(32,60),Oe(33,7)];return fi((i,s)=>.62+.26*n(i,s)+.13*t(i,s)+.08*e(i,s))},plaster(){let[n,t,e]=[Oe(41,4),Oe(42,40),Oe(43,150)];return fi((i,s)=>.92+.05*(n(i,s)-.5)+.04*(t(i,s)-.5)+.04*(e(i,s)-.5))},concrete(){let[n,t,e]=[Oe(51,3),Oe(52,14),Oe(53,120)];return fi((i,s)=>.8+.17*(n(i,s)-.5)+.12*(t(i,s)-.5)+.08*(e(i,s)-.5))},leather(){let[n,t]=[Oe(61,60),Oe(62,110)];return fi((e,i)=>.93+.07*Math.min(1,2.2*Math.abs(n(e,i)-.5)+.7*Math.abs(t(e,i)-.5)))},marble(){let[n,t,e]=[Oe(71,3),Oe(72,6),Oe(73,14)];return fi((i,s)=>{let r=i*1+s*2+1.1*n(i,s)+.55*t(i,s)+.2*e(i,s);return .97-.33*Math.pow(1-Math.abs(Math.sin(r*Math.PI)),9)-.06*t(i,s)})},grass(){let[n,t,e]=[Oe(81,170),Oe(82,50),Oe(83,6)];return fi((i,s)=>.45+.36*n(i,s)+.18*t(i,s)+.16*e(i,s))},fur(){let[n,t]=[Oe(91,90),Oe(92,30)];return fi((e,i)=>.8+.16*n(e,i*.4)+.08*t(e,i))}};function X_(){let[n,t]=[1024,1024],[e,i]=[se(n,t),se(n,t)],[s,r]=[e.getContext("2d"),i.getContext("2d")];s.fillStyle="#b9a898",s.fillRect(0,0,n,t),r.fillStyle="#555",r.fillRect(0,0,n,t);let a=ye(77),[o,l]=[128,64*.75];for(let c=0;c*l<t+1;c++)for(let d=-1;d<9;d++){let h=d*o+(c%2?o/2:0),f=ye((d+8)%8*31+c*17+(c%2&&d===-1,0)),u=10+f()*10;s.fillStyle=`hsl(${u} ${40+f()*16}% ${36+f()*13}%)`,s.beginPath(),s.roundRect(h+3,c*l+3,o-6,l-6,4),s.fill();let p=170+f()*70;r.fillStyle=`rgb(${p},${p},${p})`,r.beginPath(),r.roundRect(h+3,c*l+3,o-6,l-6,4),r.fill();for(let x=0;x<16;x++)s.fillStyle=`rgba(${a()>.5?"255,220,190":"40,10,5"},${.04+a()*.09})`,s.fillRect(h+5+a()*(o-16),c*l+5+a()*(l-14),2+a()*12,1+a()*4)}return[e,i]}var S0=new Map,aa=(n,t)=>{let e=S0.get(n);return e||S0.set(n,e=t()),e},He=(n,t,e=!0)=>aa(`t:${n},${t},${e}`,()=>Hi(aa(`c:${n}`,W_[n]),{srgb:e,size:t})),rn=n=>new es({vertexColors:!0,...n}),cs=n=>new zs({vertexColors:!0,...n}),q_={matte:()=>rn({roughness:.82}),satin:()=>rn({roughness:.48}),gloss:()=>cs({roughness:.3,clearcoat:.6,clearcoatRoughness:.12}),paint:()=>cs({roughness:.36,metalness:.25,clearcoat:1,clearcoatRoughness:.05}),rubber:()=>rn({roughness:.94}),metal:()=>rn({roughness:.34,metalness:.95}),chrome:()=>rn({roughness:.12,metalness:1}),gold:()=>rn({roughness:.2,metalness:1}),wood:()=>rn({roughness:.52,map:He("wood",.8),bumpMap:He("wood",.8,!1),bumpScale:.6}),boards:()=>rn({roughness:.42,map:He("boards",1.36),bumpMap:He("boards",1.36,!1),bumpScale:1.2}),bones:()=>rn({roughness:.38,map:He("bones",1.7),bumpMap:He("bones",1.7,!1),bumpScale:.8}),cloth:()=>rn({roughness:.95,map:He("cloth",.32),bumpMap:He("cloth",.32,!1),bumpScale:1.4}),pile:()=>rn({roughness:1,map:He("pile",.6),bumpMap:He("pile",.6,!1),bumpScale:5}),fur:()=>rn({roughness:1,map:He("fur",.25),bumpMap:He("fur",.25,!1),bumpScale:2}),leather:()=>cs({roughness:.46,map:He("leather",.35),bumpMap:He("leather",.35,!1),bumpScale:.7,clearcoat:.15,clearcoatRoughness:.5}),plaster:()=>rn({roughness:.93,map:He("plaster",1.6),bumpMap:He("plaster",1.6,!1),bumpScale:.8}),concrete:()=>rn({roughness:.8,map:He("concrete",1.8),bumpMap:He("concrete",1.8,!1),bumpScale:.8}),marble:()=>cs({roughness:.2,map:He("marble",1.7),clearcoat:.3,clearcoatRoughness:.1}),grass:()=>rn({roughness:1,map:He("grass",.7),bumpMap:He("grass",.7,!1),bumpScale:7}),brick:()=>{let[n,t]=aa("c:brick",X_);return rn({roughness:.9,map:Hi(n,{size:1.8}),bumpMap:Hi(t,{size:1.8,srgb:!1}),bumpScale:3})},leaf:()=>rn({roughness:.55,side:xn}),sheet:()=>rn({roughness:.9,side:xn,map:He("cloth",.32)}),glass:()=>cs({roughness:.05,metalness:0,transparent:!0,opacity:.16,depthWrite:!1,clearcoat:1}),smoke:()=>cs({roughness:.08,transparent:!0,opacity:.17,envMapIntensity:.6,depthWrite:!1,clearcoat:1}),water:()=>cs({roughness:.08,clearcoat:1,clearcoatRoughness:.04,metalness:.1}),glow:()=>new En({vertexColors:!0,color:new Gt(3.2,3.2,3.2)}),lamp:()=>new En({vertexColors:!0,color:new Gt(1.7,1.7,1.7)}),dim:()=>new En({vertexColors:!0})},Sc=new Set(["glow","lamp","dim"]),wc=new Set(["glass","smoke","halo"]),sf=n=>aa(`m:${n}`,()=>{let t=q_[n]();return t.name=n,t});function Le(n,{lit:t=0,cut:e=!1,rough:i=.6,gloss:s=!1,wrap:r=0,add:a=!1}={}){let o=n.isTexture?n:Hi(n,r?{size:r}:{flat:!0}),l=e?{alphaTest:.5,side:xn}:{},c;return a?c=new En({map:o,transparent:!0,depthWrite:!1,blending:qr,color:new Gt(a,a,a),side:xn}):t?c=new En({map:o,color:new Gt(t,t,t),...l}):c=s?new zs({map:o,roughness:.4,clearcoat:1,clearcoatRoughness:.08,...l}):new es({map:o,roughness:i,...l}),c.name=a?"halo":t?"screen":"picture",c.userData.own=!n.isTexture,c}var rf=()=>aa("x:halo",()=>{let n=se(128),t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let i=0;i<=8;i++)e.addColorStop(i/8,`rgba(255,255,255,${Math.pow(1-i/8,2.4)})`);return t.fillStyle=e,t.fillRect(0,0,128,128),Hi(n,{flat:!0})});function af(){for(let n of S0.values())n.dispose?.();S0.clear()}var kn=new Gt;function jt(n,t){kn.set(n);let e={h:0,s:0,l:0};return kn.getHSL(e,Re),kn.setHSL(e.h,e.s,Math.min(.97,Math.max(.02,e.l+t)),Re),`#${kn.getHexString(Re)}`}var De=(n,t,e)=>`#${new Gt(n).lerpColors(new Gt(n),new Gt(t),e).getHexString(Re)}`;function We(n){kn.set(n);let t={h:0,s:0,l:0};return kn.getHSL(t,Re),kn.setHSL(t.h,t.s<.12?t.s:Math.max(.75,t.s),Math.min(.72,Math.max(.56,t.l)),Re),`#${kn.getHexString(Re)}`}function Kn(n,t=.42,e=.55){kn.set(n);let i={h:0,s:0,l:0};return kn.getHSL(i,Re),kn.setHSL(i.h,Math.min(e,i.s),t,Re),`#${kn.getHexString(Re)}`}var ui=Math.PI*2,dt={pine:"#e2b277",oak:"#c08a52",honey:"#b8763a",walnut:"#7a4a2c",dark:"#4a2c1d",white:"#efece6",birch:"#ecd3a4"};function Ce(n,t,e,i,s,r,{font:a="Arial, sans-serif",weight:o=800,align:l="center",max:c}={}){n.font=`${o} ${s}px ${a}`,n.textAlign=l,n.textBaseline="middle",n.fillStyle=r,n.fillText(t,e,i,c)}function w0(n,t=.13,e=.22,i="#e9e4da",s="satin"){return n.add(Ht([[0,0],[t*.74,0],[t*.78,.01],[t,e-.012],[t,e],[t-.014,e],[t-.022,e-.03],[0,e-.03]],30),s,i),n.add(K(t-.02,.01),"matte","#4a3426",[0,e-.036,0]),e-.03}function Cn(n,{h:t=.9,r:e=.13,seed:i=1,color:s="#3f8a4e",potc:r,n:a=9,big:o=.34,cuts:l=4}={}){let c=ye(i),d=w0(n,e,e*1.5,r);for(let h=0;h<a;h++){let f=h*2.4+c.in(-.3,.3),u=h/(a-1),p=t*(.42+.58*u),x=(1-u*.62)*t*.34,g=[Math.cos(f)*x,d+p-e,Math.sin(f)*x];n.add(Rt([[0,d,0],[g[0]*.25,d+(g[1]-d)*.6,g[2]*.25],g],.0065,{seg:5,steps:8}),"satin",jt(s,-.04)),n.add(vc(o*c.in(.85,1.15),o*.78,1.15,.22,l),"leaf",De(s,"#8cc56a",c.in(0,.45)),g,[-.25,Math.PI/2-f,0])}}function oa(n,{h:t=.6,r:e=.1,n:i=9,seed:s=2,potc:r}={}){let a=ye(s),o=w0(n,e,e*1.7,r);for(let l=0;l<i;l++){let c=l*2.4,d=a.in(.62,1)*t,h=a.in(.045,.06),f=.1+.22*(l/i),u=Ae((p,x)=>{let g=h*.5*(x<.7?.75+.35*x:(1-x)*3.32);return[(p-.5)*2*g,x*d,Math.abs(p-.5)*.03+Math.sin(x*2.2)*f*.16]},4,9);n.add(u,"leaf",De("#3b7d4a","#a9c667",a.in(0,.4)),[Math.cos(c)*e*.35,o,Math.sin(c)*e*.35],[f*.4,-c+Math.PI/2,0])}}function T0(n,{seed:t=3,drop:e=.4,r:i=.07,potc:s="#d8d2c4"}={}){let r=ye(t),a=w0(n,i,i*1.5,s);for(let o=0;o<7;o++){let l=o/7*ui+r.in(-.3,.3),c=e*r.in(.5,1),[d,h]=[Math.cos(l),Math.sin(l)],f=[[0,a,0],[d*i,a+.05,h*i],[d*i*1.7,a-c*.4,h*i*1.7],[d*i*1.8,a-c,h*i*1.8]];n.add(Rt(f,.003,{seg:4,steps:10}),"satin","#4e7d3e");for(let u=0;u<7;u++){let p=u/6,x=p<.3?[d*i*p*3.4,a+.05,h*i*p*3.4]:[d*i*1.75,a+.03-(p-.3)*1.42*c,h*i*1.75];n.add(vc(.055,.05,.8,.2),"leaf",De("#4f9a50","#a7d077",r()),x,[.5,r.in(0,ui),0])}}}function A0(n,t=1){let e=w0(n,.05,.075,"#c9683f","matte"),i=[];for(let s=0;s<=10;s++)i.push([.034*Math.sin(Math.min(1,.35+s/13)*Math.PI*.94),s/10*.11]);i.push([0,.114]),n.add(Ht(i,14,1.2),"matte","#5b9a5a",[0,e,0]),n.add(Wt(.014,10),"matte",t%2?"#f08aa8":"#ffd35c",[0,e+.115,0])}function Tc(n,{h:t=3,seed:e=4,lean:i=.35}={}){let s=ye(e),r=[[0,0,0],[i*.15,t*.35,0],[i*.5,t*.7,.04],[i,t,.05]];n.add(Rt(r,.085,{seg:9,steps:24}),"wood","#9a7650");for(let a=0;a<15;a++){let o=a/15;n.add(oe(.088,.012,14,5),"matte","#7c5b3b",[i*o*o,t*o+.05,.04*o],[0,0,-i*.5*o])}for(let a=0;a<15;a++){let o=a/15*ui+s.in(-.15,.15),l=t*s.in(.4,.52),c=s.in(.15,.75),d=Ae((h,f)=>{let u=(h-.5)*2,p=.55+.45*Math.abs(Math.sin(f*30)),x=.17*Math.pow(Math.sin(Math.PI*Math.min(1,.08+f*.92)),.6)*p,g=f*f*l*.75;return[u*x,f*l*c-g-Math.abs(u)*x*.6,f*l*.92]},4,34);n.add(d,"leaf",De("#2f8a4c","#8fc35a",s.in(0,.5)),[i,t,.05],o)}for(let a=0;a<4;a++)n.add(Wt(.07,12),"matte","#8a5a34",[i+Math.cos(a*1.6)*.1,t-.08,.05+Math.sin(a*1.6)*.1])}function of(n,{h:t=2.6,seed:e=5,color:i="#4f9a4a",trunk:s="#7d5b40"}={}){let r=ye(e);n.add(Rt([[0,0,0],[.04,t*.25,.02],[-.02,t*.55,0]],t*.035,{seg:9}),"wood",s);for(let a of[-1,1])n.add(Rt([[0,t*.38,0],[a*t*.09,t*.5,.05],[a*t*.17,t*.6,.02]],t*.018,{seg:7}),"wood",s);for(let a=0;a<26;a++){let o=r.in(-.75,1),l=a*2.4,c=Math.sqrt(1-o*o)*r.in(.5,.95),d=t*r.in(.1,.16),h=new Ui(d,12,9),f=h.getAttribute("position");for(let u=0;u<f.count;u++){let[p,x,g]=[f.getX(u),f.getZ(u),f.getY(u)],m=1+.09*Math.sin(p*40+a)*Math.sin(g*37)*Math.sin(x*43+1);f.setXYZ(u,p*m,g*m,x*m)}h.computeVertexNormals(),n.add(h,"grass",De(i,o>.2?"#a8d068":"#2f6b3a",Math.abs(o)*.45),[Math.cos(l)*c*t*.24,t*.72+o*t*.2,Math.sin(l)*c*t*.24])}}function lf(n,t=.3,e=1,i="#4c9148"){let s=ye(e);for(let r=0;r<9;r++){let a=r*2.4;n.add(Wt(t*s.in(.4,.58),10),"grass",De(i,"#a5cf6b",s.in(0,.35)),[Math.cos(a)*t*.55*(r/9+.3),t*s.in(.35,.75),Math.sin(a)*t*.55*(r/9+.3)])}}var cf=["#c84b3c","#2f5fa8","#e0a63a","#3a7d5d","#7c4a8a","#e9e2d2","#23324d","#d97a48","#5aa0b8","#8a2f45"];function Ac(n,t,e=1,{h:i=.24,d:s=.16,lean:r=!0}={}){let a=ye(e),o=0;for(;o<t-.02;){let l=Math.min(t-o,a.in(.016,.042)),c=i*a.in(.68,.96),d=r&&o>t*.7&&t-o<.1;n.add(S(l,c,s*a.in(.8,1),.003,1),"matte",a.of(cf),[o+l/2,0,0],[0,0,d?-.13:0]),a()>.5&&n.add(S(l*1.02,.012,.004,.001,1),"gold","#d8b25c",[o+l/2,c*.75,s*.46]),o+=l+.0015}}function Pn(n,t=3,e=1,i=.2){let s=ye(e),r=0;for(let a=0;a<t;a++){let o=s.in(.018,.035),l=s.of(cf);n.in([0,r,0],s.in(-.25,.25),()=>{n.add(S(i,o,i*.72,.003,1),"matte",l),n.add(S(i*.97,o*.72,i*.7,.001,1),"matte","#f3ecdc",[.006,o*.14,.006])}),r+=o}return r}function Qs(n,t=.42,e=.32,i=.34,s=!1,r){let a="#c79a65";if(!s)n.add(S(t,e,i,.006),"matte",a),n.add(S(t*1.003,e*1.004,.05,.001,1),"satin","#e3c89a",[0,0,0]);else{for(let o of[-1,1])n.add(S(.008,e,i,.002,1),"matte",a,[o*t/2,0,0]),n.add(S(t,e,.008,.002,1),"matte",a,[0,0,o*i/2]),n.add(S(t*.5,.007,i*.98,.002,1),"matte",jt(a,.04),[o*(t/2+t*.2),e-.06,0],[0,0,o*-.65]),n.add(S(t*.98,.007,i*.45,.002,1),"matte",jt(a,.03),[0,e-.035,o*(i/2+i*.19)],[o*.5,0,0]);n.add(S(t*.98,e*.75,i*.98,.002,1),"matte","#6e5233",[0,.01,0])}if(r){let o=se(128,64);Ce(o.getContext("2d"),r,64,34,34,"#3a2a1c",{font:"Comic Sans MS, cursive"}),n.pic(t*.6,t*.3,o,[0,e*.5,i/2+.006],0,{cut:!0})}}function df(n,t=.42,e="#ffffff",i,s,r="cloth"){n.add(qt(t,t*.26,t,.5),r,e,i,s)}function Ei(n,t,e,i,{round:s=!1,fringe:r}={}){let o=se(512,Math.max(16,Math.round(512*e/t))),l=o.getContext("2d");i(l,o.width,o.height);let c=ye(7);for(let h=0;h<9e3;h++)l.fillStyle=c()>.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.06)",l.fillRect(c()*o.width,c()*o.height,2,2);let d=s?_t(gt(Array.from({length:64},(h,f)=>[Math.cos(f/64*ui)*t/2,Math.sin(f/64*ui)*e/2])),.018,.007):_t(gt(zt(t,e,.03)),.018,.007);if(n.in([0,.009,0],[-Math.PI/2,0,0],()=>{n.add(d,"pile",De(Z_(o),"#ffffff",.1));let h=Ae((u,p)=>[(u-.5)*(t-.02),(p-.5)*(e-.02),.0095],1,1),f=s?Y_(t/2-.01,e/2-.01):h;n.add(f,$_(o),"#ffffff",void 0,void 0,1,{keep:!0,quiet:!0})}),r)for(let h of[-1,1])for(let f=0;f<Math.floor(e/.045);f++)n.add(ue(.004,.05,5),"cloth",r,[h*(t/2+.02),.007,-e/2+.03+f*.045])}function Y_(n,t){let e=Ae((r,a)=>{let o=-r*ui;return[Math.cos(o)*n*a,Math.sin(o)*t*a,.0095]},48,4),[i,s]=[e.getAttribute("position"),e.getAttribute("uv")];for(let r=0;r<i.count;r++)s.setXY(r,.5+i.getX(r)/n/2,.5+i.getY(r)/t/2);return e}var $_=n=>Le(n,{rough:1});function Z_(n){let e=se(1).getContext("2d");e.drawImage(n,0,0,1,1);let[i,s,r]=e.getImageData(0,0,1,1).data;return`#${[i,s,r].map(a=>a.toString(16).padStart(2,"0")).join("")}`}function E0(n,t,e,i,{folds:s=7,depth:r=.05,surface:a="sheet"}={}){n.add(Ae((o,l)=>{let c=o*s*ui,d=.7+.3*l;return[(o-.5)*t,-l*e,Math.sin(c+Math.sin(l*3)*.25)*r*d+Math.sin(c*.5)*r*.25]},s*10,10),a,i)}function la(n,{h:t=.42,shade:e="#f7e3bb",base:i="#c96f4a",on:s=1,color:r="#ffc98a"}={}){n.add(Ht([[0,0],[.06,0],[.066,.008],[.05,.02],[.075,.07],[.07,.13],[.022,.18],[.012,.2],[.012,t*.62],[0,t*.62]],26,1),"gloss",i),n.add(Ht([[.115,t*.55],[.085,t],[.082,t],[.112,t*.55]],30),"lamp",De(e,"#ffb765",.25)),s&&(n.halo(.75,r,.16*s,[0,t*.8,-.1]),n.light(r,1.1*s,3,[0,t*.9,.08]))}function hf(n,{h:t=1.55,color:e="#ffc98a",cloth:i="#f6e2be",metal:s="#2c2f36"}={}){n.add(K(.14,.022,.13,.008),"metal",s),n.add(K(.011,t-.1),"metal",s,[0,.02,0]),n.add(Ht([[.2,t-.12],[.14,t+.14],[.137,t+.14],[.197,t-.12]],34),"lamp",De(i,"#ffb765",.22)),n.light(e,2.2,4,[0,t-.05,.12])}function ff(n,{w:t=1.35,h:e=1.95,color:i="#ffcf94",metal:s="#c8a257"}={}){n.add(S(.34,.07,.34,.02),"marble","#f1efec"),n.add(Rt([[0,.05,0],[0,e*.62,0],[t*.28,e*.98,0],[t*.72,e*.96,0],[t,e*.72,0]],.012,{steps:40}),"gold",s),n.in([t,e*.72,0],0,()=>{n.add(Ht([[.17,-.12],[.165,-.06],[.11,.02],[.03,.055],[0,.056]],34,1),"gold",s),n.add(Ht([[0,-.115],[.155,-.115],[.16,-.11]],30),"glow","#ffd9a0"),n.light(i,3,4.4,[0,-.25,0])})}function ds(n,t,e,{power:i=1,wash:s=.5,down:r=!0}={}){n.add(S(t,.014,.014,.003,1),"glow",We(e),[0,0,0]),s&&n.halo([t*1.06,s],We(e),.42*i,[0,r?-s*.22:s*.12,-.004])}function ca(n,t,e,i=.009){for(let s of t)n.add(Rt(s.pts,i,{closed:s.closed,seg:7}),"glow",We(s.color??e))}function wn(n,t,e,i,{color:s="#2b2622",mat:r=.03,deep:a=.024,surface:o="satin",border:l=.016,glass:c=!0,o:d}={}){let h=gt(zt(t,e,.004,1),[zt(t-l*2,e-l*2,.002,1)]);n.add(_t(h,a,.003),o,s,[0,0,a/2]),n.add(S(t-l,e-l,.004,.001,1),"matte",r?"#f6f2ea":s,[0,-(e-l)/2,a*.3]),i&&n.pic(t-l*2-r*2,e-l*2-r*2,i,[0,0,a*.3+.0045],0,{gloss:c,...d})}function da(n,t,{d:e=.2,t:i=.026,color:s=dt.oak,metal:r="#2a2d34",surface:a="wood",brackets:o=!0}={}){if(n.add(S(t,i,e,.005),a,s,[0,-i,e/2]),o)for(let l of[-1,1])n.add(Rt([[l*t*.36,-i-.11,.008],[l*t*.36,-i-.005,.008],[l*t*.36,-i-.005,e*.75]],.006,{soft:!1,seg:6}),"metal",r)}function b0(n,t=.14,e="#23262d"){n.add(Ht([[t,0],[t,.02],[t-.004,.026],[t-.012,.026],[t-.014,.018],[0,.018]],40),"satin",e,[0,0,0],[Math.PI/2,0,0]);let i=se(256),s=i.getContext("2d");s.fillStyle="#faf7f0",s.fillRect(0,0,256,256),s.lineCap="round";for(let r=0;r<12;r++){let a=r/12*ui;s.lineWidth=r%3?4:8,s.strokeStyle="#333",s.beginPath(),s.moveTo(128+Math.cos(a)*100,128+Math.sin(a)*100),s.lineTo(128+Math.cos(a)*114,128+Math.sin(a)*114),s.stroke()}for(let[r,a,o]of[[-.9,60,9],[.7,88,6]])s.lineWidth=o,s.beginPath(),s.moveTo(128,128),s.lineTo(128+Math.cos(r)*a,128+Math.sin(r)*a),s.stroke();n.pic((t-.014)*1.41,(t-.014)*1.41,i,[0,0,.0195])}function ha(n,t="#e8e3d8",e=[0,0,0],i=.6){n.in(e,i,()=>{n.add(Ht([[0,0],[.036,0],[.04,.006],[.04,.09],[.037,.09],[.036,.012],[0,.012]],22),"gloss",t),n.add(K(.036,.002),"satin","#4a2a18",[0,.074,0]),n.add(Rt([[.038,.072,0],[.064,.066,0],[.066,.036,0],[.038,.022,0]],.0055,{seg:6}),"gloss",t)})}function uf(n,t,e){let i=jt(t,-.02);n.add(Rt([[-.082,.02,0],[-.086,.09,0],[-.05,.15,0],[0,.168,0],[.05,.15,0],[.086,.09,0],[.082,.02,0]],.0095,{steps:34,seg:8}),"satin",i),n.add(Rt([[-.052,.136,0],[0,.156,0],[.052,.136,0]],.013,{seg:8}),"leather","#24272f");for(let s of[-1,1])n.in([s*.082,.012,0],[0,0,s*Math.PI/2],()=>{n.add(K(.041,.022,.036,.008),"gloss",t,[0,-.028,0]),n.add(oe(.028,.013,26,8),"leather","#1f222a",[0,.003,0]),e&&n.add(oe(.024,.0022,26,6),"glow",We(e),[0,-.0285,0])});n.add(Rt([[-.086,-.01,.02],[-.08,-.04,.06],[-.05,-.052,.085]],.0035,{seg:6}),"satin","#1f222a"),n.add(Wt(.009,10),"matte","#1f222a",[-.048,-.053,.087])}function pf(n,t="#d63a3a",e=[0,0,0]){n.add(Ht([[0,0],[.024,0],[.032,.01],[.032,.105],[.027,.118],[.025,.118],[.024,.113],[0,.113]],24,.9),"metal",De(t,"#ffffff",.1),e)}function tr(n,t=.13,e="#e6dccb",i=!0){if(n.add(Ht([[0,0],[t*.4,0],[t*.45,.01],[t*.85,t*.35],[t,t*.62],[t*.96,t*.62],[t*.8,t*.36],[0,.03]],32,1),"gloss",e),i)for(let[s,r,a]of[[-.4,.1,"#f08a24"],[.25,.35,"#d8392f"],[.3,-.3,"#8fbf3f"],[-.1,-.4,"#f2b632"]])n.add(Wt(t*.32,14),"satin",a,[s*t,t*.5,r*t])}function er(n,t,e="#22252c",i=.004){n.add(Rt(t,i,{seg:5}),"rubber",e)}function bi(n,t=.24,e="#d9cdbb",i="#c9a35e"){n.add(Ht([[0,0],[t*.22,0],[t*.34,t*.28],[t*.3,t*.6],[t*.12,t*.86],[t*.16,t],[t*.13,t],[t*.09,t*.86],[0,t*.5]],30,1.1),"satin",e);let s=ye(8);if(i)for(let r=0;r<8;r++){let a=r*2.4,o=[Math.cos(a)*t*.4,t*s.in(1.8,2.3),Math.sin(a)*t*.4];n.add(Rt([[0,t*.8,0],[o[0]*.4,t*1.4,o[2]*.4],o],.0025,{seg:4}),"matte",i),n.add(qt(.028,.03,.09,.2,3),"fur",De(i,"#f3e2bd",.55),[o[0],o[1]-.02,o[2]],[1.2,Math.PI/2-a,0])}}function hs(n,t=.1,e="#d9dee8",i){n.add(Wt(t,28),"metal",e,[0,t,0]);let s=Rt(Array.from({length:24},(r,a)=>[Math.cos(a/24*ui)*t,0,Math.sin(a/24*ui)*t]),t*.045,{closed:!0,seg:6});for(let r of[[0,0,0],[Math.PI/2,0,0],[Math.PI/2,Math.PI/2,0],[.8,.8,0],[-.8,.8,0]])n.add(s,i?"lamp":"satin",i??jt(e,-.35),[0,t,0],r)}var fa="#23262f",we="#14161c";function J_(n){let t=(e,i,s)=>{let r=Math.abs(e),a=et.box(r,i-.004+s*.1,s+.004,.118,.034,.062,.015);return a=et.or(a,et.cap(r,i,s,[.054,.003,.004],[.073,-.012,.074],.0225,.0165),.03),a=et.or(a,et.egg(r-.05,i-.004,s+.012,.031,.0205,.029),.016),a=et.not(a,et.egg(r-.027,i-.028,s-.021,.0165,.014,.0165),.004),a=et.not(a,et.egg(e,i+.004,s-.062,.03,.05,.026),.02),a};return Xe(`pad${n}`,t,[-.105,-.04,-.045],[.105,.035,.1],n)}var K_=[{shell:"#6d717c",face:"#4d515b",stick:"#33363e",s:"matte"},{shell:"#f2f3f6",face:"#23262f",stick:"#2b2e37",s:"satin"},{shell:"#262a35",face:"#11131a",stick:"#e9ebf0",s:"satin",paddles:"#c9ced8"},{shell:"#1a1d26",face:"#0e1016",stick:"accent",s:"gloss",rings:!0,paddles:"accent"},{shell:"accent",face:"#f4f5f8",stick:"#f4f5f8",s:"paint",grips:"#1b1e27",rings:!0,paddles:"#f4f5f8"},{shell:"#d9a441",face:"#15171d",stick:"#15171d",s:"gold",grips:"#15171d",rings:!0,paddles:"#15171d",sign:!0}];function _f(n,t,e,i=!1){let s=K_[t],r=l=>l==="accent"?e.accent:l;n.add(J_(i?.0021:.0042),s.s,r(s.shell)),n.add(_t(gt(zt(.046,.026,.006)),.006,.002),"satin",r(s.face),[0,.0225,-.017],[-Math.PI/2+.1,0,0]),s.rings&&n.add(_t(gt(zt(.05,.03,.007),[zt(.0475,.0275,.0065)]),.004,5e-4,1),"glow",e.neon,[0,.0226,-.017],[-Math.PI/2+.1,0,0]);for(let l of[-1,1])if(n.in([l*.027,.0165,.021],[.06,0,l*-.05],()=>{n.add(oe(.0145,.0016,26,6),s.rings?"glow":"satin",s.rings?e.neon:we,[0,.0035,0]),n.add(K(.0055,.014),"satin",we);let c=t===0&&l>0;n.add(Ht([[0,.012],[.0085,.012],[.0112,.0155],[.0112,.019],[.0098,.0215],[.006,.0195],[0,.019]],24,.9),c?"matte":"rubber",c?"#a5a8ae":r(s.stick))}),n.add(S(.034,.011,.016,.005),"satin",r(s.face),[l*.05,.004,-.043],[.25,l*-.12,0]),n.add(qt(.03,.014,.024,.2,4),t===5?"gold":"satin",t===5?"#e3b04e":r(s.face),[l*.05,-.015,-.044],[.5,l*-.12,0]),s.grips&&n.add(Xe(`grip${i}`,(c,d,h)=>et.and(et.cap(c,d,h,[.0545,.003,.004],[.073,-.012,.074],.0238,.0178),et.box(c-.071,d,h-.062,.09,.1,.066,.006),.003),[.03,-.045,.018],[.105,.035,.1],i?.0022:.0044),"rubber",s.grips,void 0,void 0,[l,1,1]),s.paddles)for(let c of[0,1])n.add(S(.011,.005,.042,.0024),r(s.paddles).startsWith("#c")?"metal":"satin",r(s.paddles),[l*(.0845+c*.001),.004-c*.015,.03+c*.006],[.2,l*.24,0]);let a=.0262;for(let l of[0,Math.PI/2])n.add(S(.0215,.0055,.007,.0018),"satin",we,[-.0505,a-.0015,-.013],l);let o=t===5?Array(4).fill("#e8b75a"):["#f2c53d","#e8504a","#4bbf73","#4a90f0"];for(let[l,[c,d]]of[[0,-1],[1,0],[0,1],[-1,0]].entries())n.add(K(.0042,.005,.0038,.0014,14),"gloss",o[l],[.0505+c*.0088,a-.001,-.013+d*.0088]);for(let l of[-1,1])n.add(S(.007,.003,.003,.001,1),"satin",we,[l*.0295,.0218,-.024]);if(t===0){n.add(Xe(`tape${i}`,(c,d,h)=>et.and(et.cap(c,d,h,[.0545,.003,.004],[.073,-.012,.074],.0236,.0178),et.box(c-.068,d,h-.05,.09,.1,.026,.002),.002),[.03,-.045,.02],[.105,.035,.08],i?.0022:.0044),"cloth","#e8e2d2",void 0,void 0,[1,1,1]);let l=ye(3);for(let c=0;c<9;c++)n.add(ue(4e-4,l.in(.006,.016),4),"matte","#a3a7b0",[l.in(-.05,.05),.0218,l.in(-.03,.004)],l.in(-.6,.6));er(n,[[0,.002,-.03],[.004,-.008,-.07],[-.03,-.014,-.1],[-.08,-.014,-.09]],we,.0022)}s.sign&&n.add(Rt([[-.017,.0275,-.012],[-.012,.0278,-.024],[-.007,.0275,-.012],[-.001,.0278,-.02],[.004,.0275,-.013],[.009,.0278,-.021],[.018,.0276,-.014]],7e-4,{seg:5,steps:40}),"gold","#ffd983")}function j_(n,t,e,i){let s=t===5;n.add(K(.062,.014,.056,.004),s?"wood":"satin",s?dt.dark:fa),t>=3&&n.add(oe(.058,.0018,40,6),"glow",s?"#ffcf70":e.neon,[0,.013,0]),n.add(_t(gt([[-.028,0],[.028,0],[.018,.075],[-.018,.075]]),.01,.003),s?"wood":"gloss",s?dt.dark:fa,[0,.01,-.014],[-.28,0,0]),n.add(S(.06,.012,.04,.004),s?"wood":"gloss",s?dt.dark:fa,[0,.026,.012],[.25,0,0]),s&&e.img.emblem&&n.pic(.036,.036,e.img.emblem,[0,.021,.0605],[-.5,0,0],{cut:!0}),n.in([0,.092,.024],[1.13,0,0],()=>_f(n,t,e,i))}function Q_(n,t,e,i,s,r=1){if(i.img.screen){let a=i.img.screenAt(t/e);n.pic(t,e,Le(a,{lit:1.05*r}),s)}else n.add(S(t,e,.002,5e-4,1),"dim","#1f4f7a",[s[0],s[1]-e/2,s[2]])}function Rc(n,t,e,{light:i=!0}={}){if(t===0){let h="#3d3a3f";n.add(S(.52,.42,.2,.03,4),"satin",h,[0,.03,.05]),n.add(_t(gt(zt(.4,.32,.04)),.24,.05,4),"satin",jt(h,-.05),[0,.24,-.13]),n.add(_t(gt(zt(.4,.33,.03),[zt(.34,.27,.035)]),.03,.008,3),"satin",we,[-.045,.245,.15]),n.add(Ae((f,u)=>{let[p,x]=[(f-.5)*2,(u-.5)*2];return[p*.171,x*.136,.018*(1-p*p*.5-x*x*.5)]},10,8),e.img.screen?Le(e.img.screenAt(1.26),{lit:.8}):"dim","#ffffff",[-.045,.245,.146],void 0,1,{keep:!0});for(let[f,u]of[[.36,.019],[.3,.019]])n.add(K(u,.016,u*.8,.003,18),"satin","#cfc8bb",[.2,f,.148],[Math.PI/2,0,0]);for(let f=0;f<6;f++)n.add(S(.05,.004,.006,.001,1),"matte",we,[.2,.13+f*.016,.151]);n.add(Wt(.004,8),"glow","#ff5a4a",[.2,.25,.152]);for(let f of[-1,1])n.add(Rt([[f*.02,.45,.02],[f*.16,.7,0]],.0025,{seg:6}),"chrome","#d5d8de"),n.add(Wt(.006,8),"chrome","#d5d8de",[f*.16,.7,0]),n.add(S(.05,.03,.12,.006),"matte",we,[f*.17,0,.04]);return n.add(Ht([[0,.45],[.05,.45],[.035,.47],[0,.476]],20),"satin",we,[0,0,.02]),.52}let s=[,{w:.5,h:.3,y:.13,e:.02,c:"#2c2f38"},{w:.56,h:.325,y:.14,e:.01,c:"#1d2029"},{w:.6,h:.345,y:.15,e:.007,c:"#eceef2"},{w:.64,h:.365,y:.17,e:.006,c:"#1a1d25"},{w:.68,h:.39,y:.17,e:.005,c:"#15171d"}][t],[r,a,o]=[s.w,s.h,s.e],l=s.y+a/2,c=t===1?.045:.018;n.in([0,0,.02],[0,0,0],()=>{n.add(S(r,a,c,t===1?.008:.005),"satin",s.c,[0,s.y,-c/2]),t>1&&n.add(_t(gt(zt(r*.55,a*.5,.03)),.03,.01),"satin",s.c,[0,l,-c-.008]),n.add(S(r-o*1.2,a-o*1.2,.002,.001,1),"gloss",we,[0,s.y+o*.6,3e-4]),Q_(n,r-o*2,a-o*2-(t===1?.012:.004),e,[0,l+(t===1?.006:.002),.0022],1),t===1&&n.add(Wt(.003,6),"glow","#59ff9c",[r*.44,s.y+.011,.002])});let d=[0,l-.02,-.02];if(t===1)n.add(K(.022,s.y+.05),"satin",s.c,[0,0,-.03]),n.add(K(.11,.014,.1,.005),"satin",s.c,[0,0,-.01]);else if(t===2||t===3){n.add(S(.045,l-.02,.022,.008),"satin",s.c,[0,.01,-.045]);for(let h of[-1,1])n.add(Rt([[0,.012,-.045],[h*.1,.01,.03],[h*.17,.007,.1]],.009,{seg:7}),t===3?"satin":"metal",t===3?s.c:"#3a3e4a");n.add(oe(.03,.004,26,6),"glow",t===3?e.neon:"#ff4b43",[0,l*.62,-.032],[Math.PI/2,0,0])}else n.add(K(.03,.03),"metal","#50545f",[0,0,-.16]),n.add(Rt([[0,.02,-.16],[0,l-.03,-.16],[0,l-.02,-.12],d],.014,{soft:!1,seg:9}),"metal","#50545f"),n.add(S(r*.7,.016,.03,.007),"metal","#3a3e48",[0,s.y+a+.012,.03]),n.add(S(r*.66,.003,.012,.001,1),"glow","#ffe6c4",[0,s.y+a+.0095,.036]),n.add(S(.03,.03,.03,.008),"metal","#3a3e48",[0,s.y+a-.004,0]),i&&n.halo([r*1.8,a*2.1],e.neon,.5,[0,l,-.19]);if(t===5){for(let u of[-1,1])n.add(_t(gt([[0,0],[.17,.02],[.17,a*.92],[0,a]]),.005,.002),"satin",we,[u*(r/2+.002),s.y,.02],[0,-Math.PI/2+u*.12,0]);n.add(S(r,.006,.01,.002,1),"glow",e.neon,[0,s.y-.006,.02]);let h=se(128,48),f=h.getContext("2d");f.fillStyle="#07090e",f.fillRect(0,0,128,48),Ce(f,"540",64,26,38,e.neon),n.pic(.075,.028,h,[r*.36,s.y+a+.018,.022],0,{lit:1.3})}return i&&n.light("#9fc4ff",.55,1.6,[0,l,.35]),r}function bc(n,t,e,i,s,r=!0){n.in(i,s,()=>{n.add(_t(gt(zt(t*2.1,t*2.1,t*.25),[tf(t*.93,30)]),.02,.003),"satin",we),n.add(oe(t*.88,t*.055,34,6),r?"glow":"satin",r?We(e):"#3a3e48",[0,0,.006],[Math.PI/2,0,0]),n.add(K(t*.28,.014,t*.26,.003,18),"satin","#2a2e38",[0,0,0],[Math.PI/2,0,0]);for(let a=0;a<7;a++){let o=Ae((l,c)=>[(l-.5)*t*(.3+.3*c),t*(.24+.58*c),(l-.5)*.014+.004],2,2);n.add(o,"leaf",r?De("#2b2f3a",We(e),.4):"#2b2f3a",void 0,[0,0,a/7*Math.PI*2])}})}function tx(n,t,e,i,s,r,{color:a,loop:o,gpu:l="#d8dce4",big:c=!1}){let d=t/2-.022;n.add(S(.006,e*.72,i*.62,.002,1),"satin","#10151f",[d,s+e*.12,-i*.1]);for(let h=0;h<4;h++)n.add(S(.03,e*.24,.006,.001,1),"satin","#1c212d",[d-.018,s+e*.5,i*.075+h*.012]),n.add(S(.008,e*.23,.007,.001,1),"glow",We(a),[d-.035,s+e*.505,i*.075+h*.012]);if(n.add(K(.034,.03,.032,.004,24),"gloss","#1a1e28",[d-.006,s+e*.62,-i*.08],[0,0,Math.PI/2]),n.add(oe(.024,.003,26,6),"glow",We(a),[d-.037,s+e*.62,-i*.08],[0,0,Math.PI/2]),n.add(S(t*.55,c?.06:.044,i*.6,.006),"satin",l,[d-t*.28,s+e*.3,-i*.06]),n.add(S(.003,.008,i*.42,.001,1),"glow",We(a),[d-t*.56,s+e*.32,-i*.06]),o){let h=We(a);n.add(Rt([[d-.04,s+e*.64,-i*.06],[d-.07,s+e*.8,-i*.06],[d-.07,s+e*.86,i*.2],[d-.07,s+e*.6,i*.3]],.007,{soft:!1,seg:8}),"lamp",h),n.add(Rt([[d-.04,s+e*.6,-i*.1],[d-.08,s+e*.52,-i*.1],[d-.08,s+e*.4,-i*.1]],.007,{soft:!1,seg:8}),"lamp",h),n.add(K(.024,e*.34,.024,.004,22),"lamp",h,[d-.07,s+e*.3,i*.3]);for(let f of[.27,.64])n.add(K(.028,.02,.028,.004,22),"metal","#c8ccd6",[d-.07,s+e*f,i*.3])}}function Cc(n,t,e){if(t===0){let d="#d8cfba",[h,f,u]=[.19,.4,.4];n.add(S(h,f,u,.008),"satin",d,[0,.008,0]),n.add(S(h*.98,f*.98,.02,.008),"satin",jt(d,.04),[0,.012,u/2]);for(let[p,x]of[[.34,.04],[.292,.04]])n.add(S(h*.82,x,.012,.003),"satin",jt(d,-.06),[0,p,u/2+.007]),n.add(S(h*.7,.003,.004,.001,1),"matte","#5b5444",[0,p+x*.5,u/2+.013]);n.add(S(.07,.022,.01,.002),"matte","#2b2822",[.02,.252,u/2+.008]),n.add(K(.014,.01,.012,.002,18),"satin","#efe8d8",[.05,.2,u/2+.008],[Math.PI/2,0,0]),n.add(Wt(.004,8),"glow","#6dff8b",[.02,.2,u/2+.012]),n.add(Wt(.004,8),"lamp","#ffb13d",[.005,.2,u/2+.012]);for(let p=0;p<8;p++)n.add(S(h*.66,.004,.004,.001,1),"matte","#8d8571",[0,.05+p*.013,u/2+.009]);n.add(K(.02,.002,.02,5e-4,20),"satin","#e8584a",[-.055,.21,u/2+.01],[Math.PI/2,0,0]),n.add(S(.034,.024,.003,.001,1),"satin","#4aa3df",[-.055,.15,u/2+.01],[0,0,.2]);return}let i=[,{w:.2,h:.4,d:.4,c:"#1d2028",glow:"#ff4b43",fans:1,small:!0},{w:.21,h:.43,d:.42,c:"#1b1e27",glow:"#ff4b43",fans:3},{w:.22,h:.45,d:.43,c:"#f0f1f4",glow:"accent",fans:3,read:"240"},{w:.26,h:.46,d:.44,c:"#171a22",glow:"accent",fans:3,open:!0,loop:!0},{w:.29,h:.52,d:.47,c:"#f2f0ea",glow:"accent",fans:3,open:!0,loop:!0,trim:!0,read:"RD"}][t],{w:s,h:r,d:a}=i,o=i.glow==="accent"?e.accent:i.glow,l=.012,c=.018;for(let[d,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.add(K(.013,c,.012,.002,12),"rubber",we,[d*(s/2-.03),0,h*(a/2-.04)]);n.in([0,c,0],0,()=>{if(n.add(S(s,l,a,.004),"satin",i.c),n.add(S(s,l,a,.004),"satin",i.c,[0,r-l,0]),n.add(S(l,r-l,a,.004),"satin",i.c,[s/2-l/2,l/2,0]),n.add(S(s,r-l,l,.004),"satin",i.c,[0,l/2,-a/2+l/2]),n.add(S(s-l,r*.13,a-l,.004),"satin",jt(i.c,i.c>"#8"?-.05:.03),[0,l*.8,0]),tx(n,s,r,a,0,e,{color:o,loop:i.loop,gpu:t===1?"#b5462f":t>2?"#e9ebf0":"#333846",big:t>2}),i.open){n.add(S(.004,r-l,a-.01,.001,1),"smoke","#a9bdd8",[-s/2+.002,l/2,0],void 0,1,{quiet:!0}),n.add(S(s-.01,r-l,.004,.001,1),"smoke","#a9bdd8",[0,l/2,a/2-.002],void 0,1,{quiet:!0});for(let d of[-1,1])n.add(S(.009,r,.009,.002,1),i.trim?"gold":"metal",i.trim?"#d8a94a":"#6b7180",[d*(s-.009)/2,0,a/2-.0045]);for(let d=0;d<3;d++)bc(n,.056,o,[-.005+.02,r*.2+d*.13,a/2-.05],[0,-0,0])}else{n.add(S(s,r-l,.02,.006),"satin",i.c,[0,l/2,a/2-.01]);let d=i.small?.055:.058;for(let h=0;h<i.fans;h++)bc(n,d,o,[0,r*(i.fans===1?.32:.2+h*.29),a/2+.006],0);i.small&&(n.add(S(s*.8,.07,.008,.003),"gloss","#0e1016",[0,r*.72,a/2+.002]),n.add(S(.004,r*.8,.004,.001,1),"glow",We(o),[-s*.43,r*.1,a/2+.002]),n.add(S(.05,.03,.003,.001,1),"satin","#e9c23c",[.05,r*.6,a/2+.002],[0,0,-.12])),n.add(S(.004,r*.84,a*.94,.001,1),"smoke",t===3?"#cfe0f5":"#4a5468",[-s/2+.002,r*.13,0],void 0,1,{quiet:!0}),n.add(S(.006,r*.13,a,.002,1),"satin",i.c,[-s/2+.003,0,0])}if(t>=4&&n.add(S(s*.92,.006,.01,.002,1),"glow",We(o),[0,.004,a/2+.002]),i.trim&&(n.add(S(s+.01,.03,a+.01,.006),"wood",dt.walnut,[0,r-.004,0]),n.add(Rt([[-.07,r+.02,0],[-.07,r+.06,0],[.07,r+.06,0],[.07,r+.02,0]],.009,{soft:!1,seg:8}),"gold","#d8a94a"),n.add(S(s+.01,.024,a+.01,.006),"wood",dt.walnut,[0,-.012,0])),i.read){let d=se(128,64),h=d.getContext("2d");h.fillStyle="#06080d",h.fillRect(0,0,128,64),Ce(h,i.read,64,35,48,We(o));let f=i.open?[0,r*.075,a/2+.001]:[0,r*.93,a/2+.0015];n.pic(.085,.0425,d,f,0,{lit:1.4})}n.halo(r*1.5,We(o),i.open?.07:.16,[-s*.1,r*.55,a/2+.03])})}function Pc(n,t,e){if(t===0){let l="#e9e4d6";n.add(S(.2,.034,.14,.01,3),"satin",l,[0,.004,0]),n.in([.075,.02,-.06],[-.1,0,-.18],()=>{n.add(K(.008,.03),"satin",jt(l,-.1)),n.add(K(.0065,.16,.005,.002,12),"satin",jt(l,-.04),[0,.025,0])});for(let h=0;h<4;h++)n.add(Wt(.0035,8),h===1?"lamp":"glow",h===1?"#ffa53a":"#58e27d",[-.07+h*.018,.021,.0705]);for(let h=0;h<7;h++)n.add(S(.05,.002,.004,5e-4,1),"matte","#aaa391",[.045,.0375,-.035+h*.011]);let c=se(128),d=c.getContext("2d");d.fillStyle="#ffe169",d.fillRect(0,0,128,128),Ce(d,"Wi-Fi",64,38,34,"#5a4a12",{font:"Comic Sans MS, cursive"}),Ce(d,"goal123",64,82,26,"#5a4a12",{font:"Comic Sans MS, cursive"}),n.pic(.055,.055,c,[-.03,.039,.005],[-Math.PI/2,.2,0]);return}if(t===1){n.add(S(.22,.03,.14,.006),"satin","#22262f",[0,.006,0]),n.add(S(.16,.003,.1,.001,1),"gloss","#0f1218",[0,.0355,0]);for(let c of[-1,1])n.add(S(.014,.15,.006,.003),"satin","#22262f",[c*.098,.028,-.06],[-.12,0,c*-.12]);for(let c=0;c<6;c++)n.add(S(.008,.003,.003,.001,1),"glow","#58b9ff",[-.06+c*.016,.02,.0705]);let l="#f4c531";n.add(S(.014,.011,.02,.002),"satin","#d9dce2",[.07,.013,.078]),er(n,[[.07,.018,.085],[.09,.008,.12],[.15,.006,.11],[.17,.006,.05]],l,.0045);for(let c=0;c<3;c++)n.add(oe(.045+c*.002,.0045,30,6),"rubber",jt(l,c*.02),[.17,.006+c*.008,.005],[.02*c,0,.03*c]);return}if(t===2){n.add(Ht([[0,0],[.058,0],[.062,.005],[.06,.012],[.05,.014],[.053,.03],[.05,.165],...yn(.026,.165,.024,0,Math.PI/2,7),[0,.189]],36,.9),"satin","#f3f4f6"),n.add(oe(.052,.0022,40,6),"glow","#7fe0ff",[0,.022,0]),n.halo(.2,"#7fe0ff",.4,[0,.02,.056]),n.add(S(.11,.085,.024,.006),"satin","#e8eaee",[.14,.002,-.02]);for(let l=0;l<4;l++)n.add(Wt(.003,8),"glow","#5df08f",[.105+l*.014,.068,-.0075]);er(n,[[.14,.01,-.008],[.15,.006,.05],[.08,.005,.085],[0,.006,.06]],"#3fd0b0",.0028);return}let[i,s,r]=[.42,.52,.36];n.add(S(i,.02,r,.005),"satin",we,[0,.02,0]),n.add(S(i,.02,r,.005),"satin",we,[0,s,0]);for(let l of[-1,1]){n.add(S(.014,s-.03,r,.003),"satin","#1b1e27",[l*(i/2-.007),.03,0]);for(let c of[-1,1])n.add(K(.02,.022,.018,.003,12),"rubber","#0c0d11",[l*(i/2-.04),0,c*(r/2-.05)])}n.add(S(i,s-.03,.012,.003),"satin","#1b1e27",[0,.03,-r/2+.006]);let a=ye(4);[["#2a2f3b",24],["#e6e8ec",12],["#2a2f3b",24],["#363c4a",0],["#2a2f3b",8]].forEach(([l,c],d)=>{let h=.07+d*.086;n.add(S(i-.05,.066,r*.8,.004),"metal",l,[0,h,.01]);for(let f=0;f<c;f++){let u=-i/2+.05+f%(c/(c>12?2:1))*((i-.12)/(c>12?c/2:c));n.add(S(.012,.012,.004,.001,1),"matte","#0b0d12",[u,h+(f>=12?.012:.036),r*.4+.011]),n.add(Wt(.0028,6),"glow",a()>.25?"#5df08f":"#ffb03a",[u,h+(f>=12?.029:.053),r*.4+.013])}if(!c)for(let f=0;f<4;f++)bc(n,.027,e.accent,[-.12+f*.08,h+.033,r*.4+.008],0)});for(let l=0;l<6;l++){let c=-.15+l*.045;n.add(Rt([[c,.09,r*.4+.015],[c+.01,.12,r*.4+.05],[c+.005,.19,r*.4+.05],[c,.2,r*.4+.015]],.004,{seg:6}),"rubber",l%2?e.accent:"#f4c531")}n.add(S(i*.9,.006,.008,.002,1),"glow",e.neon,[0,s+.006,r/2])}var mf=new WeakMap;function Ec(n,t){let e=mf.get(t)??new Map;if(mf.set(t,e),e.has(n))return e.get(n);let i=n==="list",s=se(i?256:512,i?512:300),r=s.getContext("2d"),[a,o]=[s.width,s.height];if(r.fillStyle="#0b1220",r.fillRect(0,0,a,o),i){r.fillStyle=t.accent,r.fillRect(0,0,a,44),Ce(r,"REPLAYS",20,24,24,"#fff",{align:"left"});for(let c=0;c<11;c++)r.fillStyle=c===2?"#1d3566":c%2?"#101a2d":"#0d1626",r.fillRect(0,50+c*42,a,40),r.fillStyle=c%3?"#58d68d":"#ef6351",r.fillRect(12,62+c*42,8,16),r.fillStyle="#c9d6ee",r.fillRect(32,62+c*42,90+c*37%50,7),r.fillStyle="#5f7397",r.fillRect(32,76+c*42,60+c*53%70,5),r.fillStyle="#c9d6ee",r.fillRect(210,64+c*42,30,12)}else{r.strokeStyle="#3f6fb5",r.lineWidth=4,r.strokeRect(24,24,330,190),r.beginPath(),r.moveTo(189,24),r.lineTo(189,214),r.stroke(),r.beginPath(),r.arc(189,119,34,0,7),r.stroke(),r.strokeRect(24,84,26,70),r.strokeRect(328,84,26,70);for(let[c,d,h]of[[80,70,0],[120,160,0],[150,100,0],[230,80,1],[270,150,1],[310,110,1]])r.fillStyle=h?"#ff8a3c":"#4aa3ff",r.beginPath(),r.arc(c,d,10,0,7),r.fill();r.setLineDash([10,8]),r.strokeStyle="#ffd34d",r.beginPath(),r.moveTo(120,160),r.bezierCurveTo(170,210,230,190,338,118),r.stroke(),r.setLineDash([]);for(let c=0;c<7;c++)r.fillStyle=c%2?"#ff8a3c":"#4aa3ff",r.fillRect(374+c*18,210-(40+c*47%120),11,40+c*47%120);r.fillStyle="#1b2a45",r.fillRect(24,240,464,14),r.fillStyle="#fff",r.fillRect(24,240,210,14),r.fillStyle="#ffd34d";for(let c of[80,170,300,402])r.fillRect(24+c,234,4,26)}let l=Le(s,{lit:1.05});return e.set(n,l),l}function gf(n,t,e){if(t===1){n.add(S(.36,.3,.05,.01),"satin","#8d9099",[0,.1,0]),n.add(S(.26,.2,.06,.02),"satin","#7d808a",[0,.15,-.04]),n.pic(.315,.245,Ec("play",e),[0,.257,.0262]),n.add(S(.06,.11,.03,.006),"satin","#7d808a",[0,.01,-.03]),n.add(S(.2,.016,.16,.007),"satin","#8d9099",[0,0,-.01]);for(let i=0;i<4;i++)n.add(Wt(.004,6),"satin","#55585f",[.08+i*.018,.114,.026]);return}n.add(K(.034,.02),"metal","#50545f"),n.add(K(.013,.78),"metal","#50545f",[0,.01,0]),n.in([-.02,.09,.055],.16,()=>{n.add(S(.25,.44,.014,.005),"satin",we,[0,0,0]),n.pic(.238,.428,Ec("list",e),[0,.22,.0076]),n.add(ue(.008,.05),"metal","#50545f",[0,.22,-.025],Math.PI/2)}),n.in([.16,.57,.05],.06,()=>{n.add(S(.66,.27,.016,.005),"satin",we),n.pic(.645,.255,Ec("play",e),[0,.135,.0086]),n.add(Rt([[-.16,.14,-.055],[-.05,.14,-.05],[0,.14,-.01]],.009,{seg:7}),"metal","#50545f"),n.add(S(.6,.005,.006,.001,1),"glow",e.neon,[0,-.004,0])})}var R0=[{w:1.15,d:.6,h:.73},{w:1.35,d:.64,h:.74},{w:1.5,d:.7,h:.74},{w:1.6,d:.74,h:.8},{w:1.86,d:.78,h:.76}];function xf(n,t,e){let{w:i,d:s,h:r}=R0[t];n.in([0,0,s/2],0,()=>{if(t===0){n.add(S(i,.026,s,.006),"wood",dt.pine,[0,r-.026,0]),n.add(S(i-.12,.07,.018,.003),"wood",jt(dt.pine,-.05),[0,r-.096,s/2-.05]),n.add(S(i-.12,.07,.018,.003),"wood",jt(dt.pine,-.05),[0,r-.096,-s/2+.05]);for(let a of[-1,1])for(let o of[-1,1])n.add(K(.017,r-.026,.027,.003,14),"wood",dt.pine,[a*(i/2-.06),0,o*(s/2-.05)],[o*.03,0,a*-.03]);n.add(S(.12,.012,.09,.003),"matte","#c9a26d",[-i/2+.06,0,-s/2+.05])}else if(t===1){let a="#f1efea";n.add(S(i,.028,s,.005),"satin",a,[0,r-.028,0]),n.add(S(.36,r-.03,s*.9,.005),"wood",dt.birch,[i/2-.2,0,0]);for(let o=0;o<3;o++)n.add(S(.335,.215,.018,.005),"satin",a,[i/2-.2,.022+o*.226,s*.45+.004]),n.add(S(.1,.012,.016,.004),"metal","#8a8f9a",[i/2-.2,.155+o*.226,s*.45+.02]);for(let o of[-1,1])n.add(S(.04,r-.028,.04,.004),"wood",dt.birch,[-i/2+.05,0,o*(s/2-.05)]);n.add(S(i-.45,.3,.014,.003),"satin",jt(a,-.05),[-.16,r-.34,-s/2+.04])}else if(t===2){n.add(_t(gt(zt(i,s,.05)),.03,.006),"satin","#20232c",[0,r-.015,0],[-Math.PI/2,0,0]),n.add(S(i*.62,.003,.36,.001,1),"cloth","#171a22",[0,r,.12]);for(let a of[-1,1])n.add(_t(gt([[-.27,0],[-.2,0],[.13,r-.03],[.05,r-.03]]),.05,.006),"satin","#2a2e39",[a*(i/2-.17),0,.03],[0,-Math.PI/2,0]),n.add(S(.06,.035,s*.94,.012),"satin","#2a2e39",[a*(i/2-.17),0,0]);n.add(S(i-.4,.06,.03,.006),"satin","#2a2e39",[0,r-.12,-s/2+.12]),n.add(S(i*.9,.007,.006,.002,1),"glow",e.neon,[0,r-.02,s/2+.001])}else if(t===3){n.add(_t(gt(zt(i,s,.045)),.03,.006),"wood","#d29a5c",[0,r-.015,0],[-Math.PI/2,0,0],1,{along:0});for(let a of[-1,1])n.add(S(.075,.03,s*.96,.012),"satin","#f1f2f4",[a*(i/2-.22),0,0]),n.add(S(.085,r*.55,.06,.008),"satin","#f1f2f4",[a*(i/2-.22),.02,-.02]),n.add(S(.066,r*.45,.044,.006),"metal","#c9ced8",[a*(i/2-.22),r*.52,-.02]);n.add(S(i-.4,.05,.08,.008),"satin","#f1f2f4",[0,r-.085,-.02]),n.add(S(.12,.022,.03,.006),"satin",we,[i/2-.2,r-.053,s/2-.018]),n.add(S(.03,.01,.002,.001,1),"glow",e.neon,[i/2-.23,r-.047,s/2-.002]),n.add(S(i*.8,.09,.14,.01),"satin","#d9dce2",[0,r-.19,-s/2+.12])}else{let a=gt([[-i/2,-s/2],[i/2,-s/2],[i/2,s/2-.02],[i*.36,s/2],[i*.2,s/2-.1],[-i*.2,s/2-.1],[-i*.36,s/2],[-i/2,s/2-.02]]);n.add(_t(a,.045,.01,3),"wood",dt.walnut,[0,r-.0225,0],[Math.PI/2,0,0],1,{along:0}),n.add(_t(gt(zt(i*.52,.34,.03)),.004,.001),"leather","#1e222c",[0,r+.001,.02],[-Math.PI/2,0,0]),n.add(_t(gt(zt(i*.53,.35,.033),[zt(i*.52,.34,.03)]),.004,.001),"gold","#d8a94a",[0,r+.001,.02],[-Math.PI/2,0,0]);for(let o of[-1,1]){n.add(S(.4,r-.11,s*.84,.012),"wood",jt(dt.walnut,-.04),[o*(i/2-.23),.065,-.02]);for(let l=0;l<3;l++)n.add(S(.37,.185,.016,.005),"wood",dt.walnut,[o*(i/2-.23),.08+l*.196,s*.42-.018]),n.add(S(.15,.008,.014,.003),"gold","#d8a94a",[o*(i/2-.23),.236+l*.196,s*.42-.006]);n.add(S(.36,.065,s*.76,.004),"satin",we,[o*(i/2-.23),0,-.02])}n.add(S(i*.98,.006,.01,.002,1),"glow",e.neon,[0,r-.052,-s/2+.05]),n.add(S(i*.5,.006,.006,.002,1),"glow",e.neon,[0,r-.05,s/2-.115]),n.halo([i*.75,.7],e.neon,.42,[0,r*.55,-s/2+.03])}})}function C0(n,t,e){if(t===0){let a=dt.honey;n.add(_t(gt(zt(.4,.4,.05)),.026,.008),"wood",a,[0,.445,0],[-Math.PI/2,0,0]),n.add(qt(.37,.05,.37,.5),"cloth","#c9493c",[0,.452,.005]);for(let o of[-1,1])n.add(K(.013,.44,.018,.002,12),"wood",a,[o*.17,0,.17],[.03,0,o*-.03]),n.add(Rt([[o*.175,0,-.2],[o*.17,.45,-.17],[o*.165,.7,-.19],[o*.16,.92,-.24]],.0155,{seg:9}),"wood",a),n.add(ue(.009,.34,8),"wood",a,[o*.17,.2,-.01],Math.PI/2);n.add(ue(.009,.33,8),"wood",a,[0,.2,0]);for(let[o,l]of[[.62,-.18],[.75,-.2],[.87,-.225]])n.add(S(.33,.055,.016,.007),"wood",a,[0,o,l],[-.16,0,0]);return}let i=e.accent,s=t===4?"#dfe3ea":t===3?"#cfd4de":"#2b2f3a";for(let a=0;a<5;a++)n.in([0,0,0],a/5*Math.PI*2+.3,()=>{n.add(Rt([[.03,.1,0],[.17,.085,0],[.29,.068,0]],.0155,{seg:8}),t>2?"chrome":"satin",s);for(let o of[-1,1])n.add(K(.028,.02,.028,.005,18),"rubber",we,[.292,.028,o*.013-.01],[Math.PI/2,0,0]);n.add(S(.03,.03,.04,.01),"satin",we,[.292,.04,0])});n.add(K(.032,.17,.03,.004,20),"satin",we,[0,.08,0]),n.add(K(.017,.2,.017,.002,16),"chrome","#dfe3ea",[0,.22,0]),n.add(S(.2,.05,.24,.014),"satin",we,[0,.385,0]);let r=(a,o=.66,l=.275,c=we)=>{for(let d of[-1,1])n.add(Rt([[d*.13,.41,0],[d*l,.43,0],[d*l,o,-.01]],.0145,{soft:!1,seg:8}),"satin",a),n.add(S(.075,.03,.25,.013,3),"rubber",c,[d*l,o-.005,.02])};if(t===1){let a="#4a5f86";n.add(qt(.48,.09,.46,.35),"cloth",a,[0,.43,.01]),n.add(qt(.42,.085,.4,.35),"cloth",a,[0,.89,-.2],[Math.PI/2-.12,0,0]),n.add(Rt([[0,.4,-.1],[0,.42,-.25],[0,.62,-.275],[0,.85,-.265]],.02,{seg:8}),"satin",we),r(we,.645)}else if(t===2)n.add(Xe("race1",(a,o,l)=>{let c=et.box(a,o-.475,l-.02,.4,.085,.46,.04);return c=et.or(c,et.cap(Math.abs(a),o,l,[.215,.505,-.12],[.225,.5,.2],.045),.03),c},[-.32,.38,-.28],[.32,.62,.32],.016),"leather","#1c1f28"),n.add(Xe("race2",(a,o,l)=>{let c=l+.215+(o-.5)*.16,d=o>.98?.4-(o-.98)*.35:.44-Math.abs(o-.75)*.1,h=et.box(a,o-.88,c,d,.84,.085,.045);h=et.or(h,et.cap(Math.abs(a),o,c,[.21,.56,.03],[.215,.88,.035],.042,.036),.035),h=et.or(h,et.cap(Math.abs(a),o,c,[.17,1.14,.015],[.2,.98,.02],.035,.03),.03);for(let f of[.085])h=et.not(h,et.box(Math.abs(a)-f,o-1.09,c,.07,.035,.3,.016),.01);return h},[-.3,.42,-.48],[.3,1.36,.02],.017),"leather","#1c1f28"),n.add(S(.2,.42,.02,.008),"leather",i,[0,.58,-.163],[-.16,0,0]),n.add(S(.3,.012,.36,.005),"leather",i,[0,.512,.03]),n.add(qt(.24,.07,.13,.3),"leather",i,[0,1.16,-.265],[Math.PI/2-.16,0,0]),n.add(qt(.28,.08,.17,.3),"leather","#262a35",[0,.66,-.15],[Math.PI/2-.16,0,0]),r("#2b2f3a",.67);else if(t===3){n.add(qt(.5,.075,.47,.3),"cloth","#363c4b",[0,.44,.02]);let a=zt(.44,.54,.12,8);n.in([0,.86,-.235],[-.13,0,0],()=>{n.add(_t(gt(a,[zt(.395,.495,.1,8)]),.026,.01,3),"satin","#e9ebf0"),n.add(_t(gt(zt(.4,.5,.1,8)),.006,.002),"cloth","#4b5468",[0,0,0]),n.add(S(.3,.075,.022,.01),"satin","#e9ebf0",[0,-.21,.012]),n.add(qt(.28,.055,.14,.3),"cloth","#363c4b",[0,.34,0],[Math.PI/2-.1,0,0]),n.add(K(.012,.12),"metal","#cfd4de",[0,.24,-.02])}),n.add(Rt([[0,.4,-.1],[0,.42,-.27],[0,.62,-.3],[0,.82,-.27]],.024,{seg:9}),"satin","#e9ebf0"),r("#e9ebf0",.67,.29,"#2a2e38")}else n.add(qt(.54,.11,.5,.35),"leather",i,[0,.44,.02]),n.in([0,.52,-.23],[-.14,0,0],()=>{n.add(_t(gt([[-.24,0],[.24,0],[.27,.42],[.2,.82],[.08,.88],[-.08,.88],[-.2,.82],[-.27,.42]]),.022,.008,3),"wood",dt.walnut,[0,0,-.045],void 0,1,{along:1});for(let a=0;a<4;a++)n.add(qt(.46-Math.abs(a-1.2)*.02,.085,.17,.28),"leather",i,[0,.1+a*.158,-.012],[Math.PI/2,0,0]);n.add(qt(.32,.085,.17,.35),"leather","#f1ede4",[0,.76,0],[Math.PI/2,0,0]);for(let a of[-1,1])n.add(qt(.075,.1,.62,.2),"leather",jt(i,-.07),[a*.232,.38,.03],[Math.PI/2,0,0])}),r("#dfe3ea",.68,.3,"#f1ede4")}function ex(n,t,e){let i=e>=4?"#f0f1f4":e?"#20232c":"#d6cfbf";n.add(S(.36,.016,.125,.005),"satin",i,void 0,[.05,0,0]),e>=2&&n.add(S(.35,.004,.115,.001,1),"glow",De(t.neon,"#000000",.35),[0,.0145,0],[.05,0,0]);let s=e>=4?"#ffffff":e?"#363b48":"#efe9dc";for(let r=0;r<5;r++)for(let a=0;a<15;a++){if(r===4&&a>3&&a<9)continue;let o=e>=1&&(r===1&&a===2||r===2&&a>0&&a<4)?t.accent:s;n.add(S(.0195,.009,.019,.002,1),"satin",o,[-.161+a*.023,.0165+(2-r)*-.0011,-.046+r*.023])}n.add(S(.11,.009,.019,.002,1),"satin",s,[-.023,.0143,.046])}function nx(n,t,e){n.add(Xe("mouse",(i,s,r)=>et.or(et.egg(i,s-.006,r-.008,.031,.031,.052),et.egg(i,s-.002,r+.02,.03,.022,.044),.02)>et.box(i,s-.03,r,.2,.06,.3)?et.or(et.egg(i,s-.006,r-.008,.031,.031,.052),et.egg(i,s-.002,r+.02,.03,.022,.044),.02):et.box(i,s-.03,r,.2,.06,.3),[-.045,-.006,-.08],[.045,.05,.08],.0065),"satin",e>=4?"#f3f4f6":e?"#20232c":"#ddd6c6"),n.add(K(.006,.007,.006,.002,12),"rubber",e?t.accent:"#8b8472",[-.0035,.03,-.03],[0,0,-Math.PI/2])}function yf(n,t,e){let i=R0[t.chair],s=1.12,r=t.screen2?.13:t.pc?-.08:-.1,a=i.w/2-(t.pc===5?.17:.13);n.tag("monitor",()=>n.in([r,0,.23],0,()=>Rc(n,t.monitor,e),t.monitor?s:.95)),n.tag("pc",()=>n.in([a,0,.27],-.2,()=>Cc(n,t.pc,e),t.pc===5?.92:.96)),t.screen2===1&&n.tag("screen2",()=>n.in([r-.56,0,.23],.42,()=>gf(n,1,e))),t.screen2===2&&n.tag("screen2",()=>n.in([r-.58,0,.16],.12,()=>gf(n,2,e)));let o=i.d-.17;(t.pc>1||t.monitor>1)&&n.add(_t(gt(zt(.72,.29,.015)),.004,.0015),"cloth",De("#161922",e.accent,.16),[r+.07,.002,o+.005],[-Math.PI/2,0,0]),n.in([r-.03,.004,o],0,()=>ex(n,e,t.pc)),n.in([r+.25,.003,o+.01],.1,()=>nx(n,e,t.pc),1.1);let l=-i.w/2+(t.controller>=3?.13:.15);n.tag("controller",()=>{t.controller>=3?n.in([l,0,o-.04],.35,()=>j_(n,t.controller,e,!1),1.25):n.in([l,.032,o],.4,()=>_f(n,t.controller,e,!1),1.25)}),ha(n,t.pc>2?e.accent:"#e6b04a",[a-.2,0,o-.03],.4),er(n,[[r,.02,.12],[r+.05,.004,.04],[r+.08,-.12,-.01],[r+.16,-.5,0],[r+.3,-i.h+.01,.03]],we,.0045),er(n,[[a,.03,.04],[a-.04,-.1,-.012],[a-.09,-.55,.005],[a-.2,-i.h+.01,.05]],"#2c303b",.0045),t.pc>=2&&n.in([-i.w/2+.1,0,.14],.5,()=>{t.screen2!==2&&(n.add(K(.06,.012,.055,.004),"satin",fa),n.add(K(.008,.25),"metal","#5a5f6b",[0,.01,0]),n.add(ue(.012,.07),"satin",fa,[0,.262,0],Math.PI/2),n.in([0,.105,0],0,()=>uf(n,t.pc>3?e.accent:"#2a2e39",t.pc>2?e.accent:null)))}),t.pc===0&&n.in([-i.w/2+.14,0,.12],.3,()=>Pn(n,3,4,.2)),t.pc===1&&pf(n,"#d63a3a",[-.42,0,.2])}function ix(n,t,e="#2a2e38"){n.add(Ht([[0,0],[.024,0],[.026,.006],[.026,.09],[.027,.1],[.027,.15],[.02,.172],[0,.18]],24,.9),"satin",e),n.add(Ht([[.0275,.1],[.0285,.15],...yn(0,.152,.0285,0,Math.PI/2,8)],26,1.2),"metal","#aab0bd"),n.add(oe(.0275,.003,26,6),"gold","#d8a94a",[0,.097,0]),n.add(Wt(.004,8),"glow",t.neon,[0,.05,.026])}function vf(n,t){n.add(S(.1,.034,.034,.016,4),"satin","#22252e"),n.add(K(.013,.012,.012,.003,20),"gloss","#0a0c12",[0,.017,.013],[Math.PI/2,0,0]),n.add(oe(.0125,.0016,22,6),"glow",t.neon,[0,.017,.0245],[Math.PI/2,0,0]),n.add(Wt(.003,6),"glow","#6dff8b",[.034,.018,.017])}function P0(n,t=1.25,e="#1f222b"){for(let i=0;i<3;i++){let s=i/3*Math.PI*2+.5;n.add(Rt([[0,t*.72,0],[Math.cos(s)*t*.13,t*.36,Math.sin(s)*t*.13],[Math.cos(s)*t*.27,.01,Math.sin(s)*t*.27]],.011,{seg:7}),"satin",e),n.add(Wt(.017,8),"rubber",we,[Math.cos(s)*t*.27,.012,Math.sin(s)*t*.27])}n.add(K(.013,t*.42),"metal","#5a5f6b",[0,t*.6,0]),n.add(K(.035,.04,.03,.006),"satin",e,[0,t*.7,0])}function Mf(n,t,e=!1){n.add(S(.15,.1,.09,.014,3),"satin","#1f222b"),n.add(S(.07,.03,.06,.01),"satin","#2a2e39",[0,.095,0]),n.add(qt(.05,.1,.08,.1,4),"rubber","#15171d",[-.06,0,.012]),n.in([.012,.05,.045],[Math.PI/2,0,0],()=>{n.add(Ht([[0,0],[.038,0],[.04,.01],[.04,.05],[.044,.054],[.044,e?.15:.1],[.036,e?.15:.1],[.032,.085],[0,.08]],30),"satin","#15171d"),n.add(K(.032,.004),"gloss","#3a5a9a",[0,e?.13:.088,0]),n.add(oe(.0425,.002,34,6),"satin",t.accent,[0,.06,0])}),n.add(Wt(.006,8),"glow","#ff4b43",[.055,.105,.03]),e&&(n.add(Rt([[0,.14,.05],[0,.18,.04],[0,.18,-.03],[0,.14,-.04]],.009,{soft:!1,seg:7}),"metal","#50545f"),n.add(S(.13,.085,.012,.004),"satin",we,[-.13,.1,0],[0,.5,0]),n.pic(.12,.072,t.img.screen?Le(t.img.screenAt(1.66),{lit:1}):se(4),[-.127,.142,.0062],[0,.5,0]))}function Sf(n,t=1.75,e=.6){P0(n,t*.9),n.in([0,t,.02],[.32,0,0],()=>{let i=Ae((s,r)=>{let a=s*Math.PI*2,[o,l]=[Math.cos(a),Math.sin(a)],c=Math.max(Math.abs(o),Math.abs(l)),d=.05+(e/2-.05)*r;return[o/c*d,l/c*d,r*.26]},48,2);n.add(i,"leaf","#14161c"),n.add(S(e*.97,e*.97,.004,.001,1),"lamp","#fff2e0",[0,-e*.485,.25]),n.add(S(.09,.11,.12,.012),"satin","#262a34",[0,-.055,-.05]),n.light("#ffeeda",1.6,3.4,[0,0,.5])})}function wf(n,t=1.45){P0(n,t*.75),n.add(K(.01,t*.35),"metal","#5a5f6b",[0,t*.66,0]),n.in([0,t,.02],[Math.PI/2,0,0],()=>{n.add(oe(.2,.026,46,10),"satin","#1f222b",[0,-.012,0]),n.add(oe(.2,.024,46,10),"glow","#ffe9cf")}),n.light("#ffeeda",1.2,2.8,[0,t,.4])}function Tf(n,t,e,i,s=.3){for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=(r+a)%2?De(i.accent,"#10131b",.25):"#20242e";n.in([(r-(t-1)/2)*s,(a-(e-1)/2)*s,0],[0,0,(r+a)%2?Math.PI/2:0],()=>{n.add(S(s*.98,s*.98,.02,.003,1),"matte",o,[0,-s*.49,.01]);for(let l=0;l<4;l++)n.add(_t(gt([[-.034,0],[.034,0],[0,.034]]),s*.96,0),"matte",o,[-s*.375+l*s*.25,0,.018],[Math.PI/2,0,0])})}}function Af(n){let t=se(256,100),e=t.getContext("2d");e.fillStyle="#d9251d",e.fillRect(0,0,256,100),Ce(e,"ON AIR",128,54,58,"#fff"),n.add(S(.36,.15,.05,.01),"satin",we,[0,-.075,.025]),n.pic(.335,.128,t,[0,0,.0515],0,{lit:1.5}),n.halo([.75,.55],"#ff3a2e",.4,[0,0,.005])}function Ef(n,t){n.add(K(.022,.05),"metal","#3b404b"),n.add(Rt([[0,.04,0],[-.02,.4,.02],[.24,.43,.13]],.008,{soft:!1,seg:8}),"metal","#3b404b"),n.add(Wt(.016,10),"satin",we,[-.018,.395,.02]),n.in([.25,.43,.135],[Math.PI-.25,0,.1],()=>ix(n,t))}var sx=[null,{w:2.5,d:2.3,h:2.1},{w:3.7,d:2.8,h:2.25},{w:4.6,d:3.3,h:2.4}];function rx(n,t,e){n.add(S(1.1,.035,.62,.008),"satin","#20242e",[0,.7,.33]);for(let i of[-1,1])n.add(S(.04,.7,.56,.008),"satin","#2a2e39",[i*.51,0,.33]);n.add(S(1.04,.01,.008,.002,1),"glow",e.neon,[0,.7,.645]),n.in([-.1,.735,.2],0,()=>Rc(n,t+1,e,{light:!1})),n.in([.4,.735,.27],-.15,()=>Cc(n,t===3?4:2,e),.8),n.add(S(.36,.018,.13,.005),"satin","#3a3f4c",[-.12,.735,.5]),n.in([-.1,0,1],Math.PI-.25,()=>C0(n,2,e),.92)}function bf(n,t,e){let i=se(512,Math.round(512*e/t)),s=i.getContext("2d");s.fillStyle="#fbfbf9",s.fillRect(0,0,512,i.height),s.strokeStyle="#2f6bff",s.lineWidth=6,s.strokeRect(36,40,270,i.height-84),s.beginPath(),s.arc(171,i.height/2,38,0,7),s.moveTo(171,40),s.lineTo(171,i.height-44),s.stroke(),s.strokeStyle="#e4483f",s.beginPath(),s.moveTo(70,i.height-70),s.bezierCurveTo(120,90,200,220,280,76),s.stroke(),s.fillStyle="#3b4150";for(let r=0;r<6;r++)s.fillRect(336,56+r*34,90+r*53%60,9);n.add(S(t+.05,e+.05,.025,.006),"metal","#aab0bd",[0,-e/2-.025,.012]),n.pic(t,e,i,[0,0,.027])}function Rf(n,t,e){let{w:i,d:s,h:r}=sx[t],a=.12,o=t===3?"#1b2030":t===2?"#2a3148":"#e6e2d8";n.add(S(i+.16,.18,s+.16,.012),"satin","#2a2e39",[i/2-.06,-.2,s/2-.06]),n.add(S(i+.13,.022,s+.13,.002,1),t===1?"pile":"rubber",t===1?Kn(e.accent,.35,.4):"#3a4052",[i/2-.06,-.022,s/2-.06]),n.add(S(i+a,r,a,.004),"plaster",o,[i/2-a/2,0,-a/2]),n.add(S(a,r,s,.004),"plaster",jt(o,-.03),[-a/2,0,s/2]),n.add(S(i+a+.02,.03,a+.02,.005),"satin","#ffffff",[i/2-a/2,r,-a/2]),n.add(S(a+.02,.03,s,.005),"satin","#ffffff",[-a/2,r,s/2]),n.add(S(i,.32,.012,.002),"satin",e.accent,[i/2,.86,.006]),n.in([i/2,r-.1,.02],0,()=>ds(n,i-.15,e.accent,{wash:.9})),n.in([.02,r-.1,s/2],Math.PI/2,()=>ds(n,s-.15,e.accent,{wash:.7}));let l=t;for(let h=0;h<l;h++)n.in([t===1?1.5:t===2?1.05+h*1.5:.95+h*1.32,0,.06],0,()=>rx(n,t,e));if(n.light("#e9f0ff",1.6+t*.5,4,[i/2,r*.8,s*.5]),t===1){n.in([.03,1.5,1.3],Math.PI/2,()=>bf(n,1,.62)),n.in([.4,0,2],0,()=>Cn(n,{h:.8,r:.12,seed:4,big:.25}));return}let c=se(1024,200),d=c.getContext("2d");if(Ce(d,t===3?"ELITE CENTER":"TRAINING CENTER",512,106,118,"#ffffff",{max:1e3}),n.pic(i*.62,i*.62*(200/1024),Le(c,{cut:!0,lit:1.5}),[i*.55,r-.38,.02]),e.img.crest&&n.pic(.42,.42,e.img.crest,[i*.55-i*.31-.28,r-.38,.02],0,{cut:!0}),n.in([.03,1.5,s-.75],Math.PI/2,()=>bf(n,1.05,.66)),t===2){n.in([.42,0,2.3],Math.PI/2,()=>n.add(qt(.9,.32,.5,.15),"cloth",e.accent,[0,.05,0])),n.in([3.35,0,2.4],0,()=>Cn(n,{h:.9,r:.14,seed:6,big:.28}));return}n.in([.03,1.55,.95],Math.PI/2,()=>{n.add(S(1.5,.9,.05,.01),"satin","#0e1018",[0,-.45,.025]),e.img.screen&&n.pic(1.44,.84,Le(e.img.screenAt(1.71),{lit:1.15}),[0,0,.053]),n.halo([2.2,1.6],e.neon,.35,[0,0,.004])}),n.in([2.75,0,2.45],0,()=>{n.add(_t(gt(zt(1.5,.95,.3,10)),.07,.015,3),"satin","#f1f2f5",[0,.66,0],[-Math.PI/2,0,0]),n.add(K(.3,.64,.22,.01),"satin","#20242e"),n.add(_t(gt(zt(1.2,.68,.18,10)),.02,.005),"matte","#3f9a4f",[0,.705,0],[-Math.PI/2,0,0]),n.add(S(.012,.004,.66,.001,1),"matte","#ffffff",[0,.715,0]);for(let h of[-1,1])n.add(S(.03,.12,.26,.006),"glow",h>0?"#ff9a3d":We(e.accent),[h*.58,.715,0]);n.in([.1,.77,.05],0,()=>hs(n,.05,"#eef2f8"))}),n.in([4.25,0,2.9],0,()=>Cn(n,{h:1,r:.15,seed:6,big:.3}))}var Cf=new Map;function Ic(n){if(!n)return Promise.resolve(null);let t=Cf.get(n);return t||(t=new Promise(e=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=()=>e(null),i.src=n}),Cf.set(n,t)),t}function Pf(n){if(!n)return null;let t=se(256),[e,i]=[n.naturalWidth||256,n.naturalHeight||256],s=246/Math.max(e,i);return t.getContext("2d").drawImage(n,128-e*s/2,128-i*s/2,e*s,i*s),t}async function If(n){let[t,e,i]=await Promise.all([Ic(n.screen),Ic(n.crest),Ic(n.emblem)]),s=new Map;return{accent:n.color,ink:n.ink,neon:We(n.color),img:{screen:t,crest:Pf(e),emblem:Pf(i),screenAt(r){let a=r.toFixed(2);if(s.has(a))return s.get(a);let o=new an(t);o.colorSpace=Re,o.anisotropy=8;let l=t.naturalWidth/t.naturalHeight;return l>r?(o.repeat.set(r/l,1),o.offset.set((1-r/l)/2,0)):(o.repeat.set(1,l/r),o.offset.set(0,(1-l/r)/2)),o.needsUpdate=!0,s.set(a,o),o}},drop(){for(let r of s.values())r.dispose();s.clear()}}}var pi=(n,t,e)=>{let i=se(n,t);return e(i.getContext("2d"),n,t),i},Nf="#f8f3e6",ax=n=>pi(300,390,(t,e,i)=>{t.fillStyle=Nf,t.fillRect(0,0,e,i),t.lineCap=t.lineJoin="round",t.strokeStyle=n.accent,t.lineWidth=9,t.beginPath(),t.moveTo(40,220),t.lineTo(56,176),t.lineTo(104,168),t.lineTo(136,124),t.lineTo(206,126),t.lineTo(228,172),t.lineTo(262,188),t.lineTo(262,222),t.closePath(),t.stroke(),t.strokeStyle="#ff8a2a";for(let s of[180,200,218])t.beginPath(),t.moveTo(30,s),t.lineTo(6,s+8),t.stroke();t.strokeStyle="#2a2e39";for(let s of[92,214])t.beginPath(),t.arc(s,224,25,0,7),t.stroke();t.strokeStyle="#f1b72f",t.beginPath(),t.arc(236,70,32,0,7),t.stroke(),t.save(),t.translate(150,326),t.rotate(-.05),Ce(t,"PRO ONE DAY!",0,0,40,"#e4483f",{max:260}),t.restore()}),I0=(n,t,e,i=3,s=!1)=>pi(t,e,r=>{let a=r.createLinearGradient(0,0,0,e);a.addColorStop(0,s?"#2a2145":"#33507e"),a.addColorStop(1,s?"#8a4a2f":"#8fb0d6"),r.fillStyle=a,r.fillRect(0,0,t,e);for(let o=0;o<40;o++)r.fillStyle=["#ffd34d","#ffffff",n.accent,"#ff8a4a"][o%4],s&&r.fillRect(o*97%t,o*53%(e*.7),5,8);for(let o=0;o<i;o++){let l=t*((o+.5)/i)*.86+t*.07,c=e*.115;r.fillStyle=o===i>>1?n.accent:jt(n.accent,-.1),r.beginPath(),r.moveTo(l-c*1.7,e),r.quadraticCurveTo(l-c*1.8,e*.55,l,e*.53),r.quadraticCurveTo(l+c*1.8,e*.55,l+c*1.7,e),r.fill(),r.fillStyle=["#c98d64","#e6b590","#8a5a3c"][o%3],r.beginPath(),r.arc(l,e*.4,c,0,7),r.fill(),r.fillStyle=["#2a1a12","#5a3a22","#17110d"][o%3],r.beginPath(),r.arc(l,e*.37,c*1.03,Math.PI,0),r.fill()}s&&(r.fillStyle="#ffd34d",r.beginPath(),r.arc(t/2,e*.17,e*.085,0,7),r.fill(),r.fillRect(t/2-e*.02,e*.2,e*.04,e*.12))}),Lf=(n,t,e=300,i=380)=>pi(e,i,s=>{s.fillStyle="#f3eddd",s.fillRect(0,0,e,i),Ce(s,t,e/2,44,50,"#1c1e25",{max:e-40}),s.fillStyle="#1c1e25",s.fillRect(20,74,e-40,4),s.drawImage(I0(n,260,150,1),20,90),s.fillStyle="#8a8578";for(let r=0;r<2;r++)for(let a=0;a<9;a++)s.fillRect(20+r*136,258+a*12,a===8?70:122,5)}),ox=n=>pi(480,330,(t,e,i)=>{t.fillStyle="#c79660",t.fillRect(0,0,e,i);for(let s=0;s<900;s++)t.fillStyle=s%2?"rgba(90,55,25,.25)":"rgba(255,230,190,.25)",t.fillRect(s*131%e,s*71%i,3,3);t.fillStyle=Nf,t.fillRect(26,34,250,210),t.strokeStyle="#2a2e39",t.lineWidth=5;for(let s=0;s<4;s++)t.strokeRect(42,54+s*45,62,22);for(let s=0;s<2;s++)t.strokeRect(132,76+s*90,62,22);t.strokeStyle="#e4483f",t.strokeRect(214,121,48,24),t.fillStyle="#ffe07a",t.fillRect(306,40,80,78),t.fillStyle=De(n.accent,"#ffffff",.55),t.fillRect(396,66,66,66),t.fillStyle="#ffffff",t.fillRect(310,156,140,132),t.fillStyle=n.accent,t.fillRect(310,156,140,26),t.fillStyle="#9aa0ad";for(let s=0;s<20;s++)t.fillRect(320+s%5*26,194+Math.floor(s/5)*23,14,12);t.strokeStyle="#e4483f",t.beginPath(),t.arc(379,223,15,0,7),t.stroke()}),lx=n=>pi(260,340,(t,e,i)=>{t.fillStyle="#ffffff",t.fillRect(0,0,e,i),t.fillStyle=n.accent,t.fillRect(0,0,e,14),Ce(t,"CONTRACT",e/2,56,36,"#1c1e25"),t.fillStyle="#b7bbc4";for(let s=0;s<10;s++)t.fillRect(32,92+s*16,s%4===3?120:196,5);t.strokeStyle="#26428a",t.lineWidth=5,t.beginPath(),t.moveTo(40,300),t.bezierCurveTo(70,240,80,330,110,285),t.bezierCurveTo(130,262,130,320,190,282),t.stroke()}),cx=()=>pi(640,320,(n,t,e)=>{n.fillStyle="#1f3352",n.fillRect(0,0,t,e),n.strokeStyle="rgba(255,255,255,.1)",n.lineWidth=2;for(let s=1;s<8;s++)n.strokeRect(t/8*s,-5,.1,e+10),n.strokeRect(-5,e/5*(s%5),t+10,.1);n.fillStyle="#e6cf9f";let i=[[[52,66],[104,40],[176,40],[206,72],[170,104],[148,142],[120,138],[96,112],[64,98]],[[150,150],[196,160],[216,192],[192,236],[174,286],[160,270],[156,214],[142,176]],[[292,60],[330,42],[372,52],[366,86],[330,104],[296,98]],[[286,118],[346,112],[388,142],[376,190],[350,244],[330,246],[318,190],[284,156]],[[378,48],[470,34],[572,52],[586,84],[540,112],[520,150],[488,132],[456,160],[430,126],[386,106]],[[506,208],[558,200],[586,228],[560,256],[510,246]],[[224,22],[262,20],[254,50],[232,52]]];for(let s of i)n.beginPath(),s.forEach(([r,a],o)=>{let[l,c]=s[(o+1)%s.length];o||n.moveTo((r+l)/2,(a+c)/2);let[d,h]=s[(o+2)%s.length];n.quadraticCurveTo(l,c,(l+d)/2,(c+h)/2)}),n.fill()});function dx(n,t,e){let[i,s]=[.56,.68];wn(n,i,s,null,{color:e?"#d8a94a":"#1c1f27",surface:e?"gold":"satin",deep:.05,border:.024,mat:.03});let r=[[-.115,.2],[-.05,.225],[0,.2],[.05,.225],[.115,.2],[.215,.105],[.155,.045],[.12,.08],[.12,-.24],[-.12,-.24],[-.12,.08],[-.155,.045],[-.215,.105]];n.add(_t(gt(r),.014,.006,3),"cloth",t.accent,[0,0,.026]);let a=pi(128,256,o=>{t.img.crest&&o.drawImage(t.img.crest,32,4,64,64),Ce(o,e?"1":"10",64,150,120,t.ink)});n.pic(.2,.4,Le(a,{cut:!0}),[0,-.03,.0345]);for(let o of[-1,1])n.add(_t(gt([[o*.215,.105],[o*.155,.045],[o*.165,.038],[o*.225,.095]]),.017,.002),"cloth",t.ink,[0,0,.026])}function Df(n,t,e){n.add(S(e,.045,.025,.006),"wood",dt.walnut,[0,0,.013]);for(let i=0;i<t;i++){let s=(i-(t-1)/2)*(e/t),r=["#e4483f","#3f86d8","#4bb36b","#f1b72f"][i%4],a=.2+i%2*.05;for(let o of[-1,1])n.add(Ae((l,c)=>[s+o*.02*(1-c)+(l-.5)*.02,-c*a,.034+o*.001],2,2),"leaf",r);n.add(K(.034,.008,.034,.002,26),"gold",["#f1c04e","#d5dae4","#d08a52"][i%3],[s,-a-.028,.03],[Math.PI/2,0,0])}}function hx(n){n.add(S(.05,.14,.02,.006),"gold","#d1a65a",[0,-.07,.01]),n.add(K(.045,.14,.062,.003,26),"lamp","#ffe3b4",[0,0,.075]),n.halo([.65,.95],"#ffcf8a",.5,[0,.16,.004])}function fx(n,t,e){n.add(ue(.01,t,8),"satin","#1c1f27",[0,0,.3]);for(let i of[-1,1])n.add(ue(.007,.3,6),"satin","#1c1f27",[i*t*.42,0,.15],Math.PI/2);for(let i=0;i<e;i++)n.in([(i-(e-1)/2)*(t/e),-.05,.3],[.65,0,0],()=>{n.add(K(.032,.09,.026,.004,20),"satin","#1c1f27",[0,-.045,0]),n.add(K(.026,.004,.026,.001,20),"glow","#ffe6bd",[0,-.05,0])});n.halo([t*1.3,1.5],"#ffd9a0",.34,[0,-.6,.0035])}function ux(n,t,e,i){n.add(_t(gt([[-.17,-.14],[.17,-.14],[.17,.1],...yn(0,.1,.17,0,Math.PI,14).slice(1)]),.026,.008,3),"wood",dt.dark,[0,0,.014]),n.add(_t(gt([[-.145,-.118],[.145,-.118],[.145,.1],...yn(0,.1,.145,0,Math.PI,14).slice(1)]),.012,.003),"gold","#eebb4a",[0,0,.028]);let s=pi(256,256,r=>{Ce(r,e,128,150,48,"#4a2f0a",{max:230}),Ce(r,i,128,200,34,"#4a2f0a",{max:230}),r.fillStyle="#4a2f0a",r.beginPath();for(let a=0;a<10;a++){let o=a/5*Math.PI,l=a%2?19:46;r.lineTo(128+Math.sin(o)*l,74-Math.cos(o)*l)}r.fill()});n.pic(.28,.28,Le(s,{cut:!0}),[0,.03,.036])}function px(n,t,e){for(let i of[-1,1])n.add(S(.075,.026,.0015,4e-4,1),"satin","#ffe9a8",[i*(t/2-.015),e/2-.018,.005],[0,0,i*.7])}function mx(n,t){for(let[e,i,s,r]of t)n.pic(.075,.075,pi(64,64,a=>(a.fillStyle=s,a.fillRect(0,0,64,64),a.fillStyle="rgba(40,40,60,.6)",[16,28,40].forEach((o,l)=>a.fillRect(10,o,42-l*8,4)))),[e,i,.005],[0,0,r])}function Uf(n,t,e,i,{free:s,index:r}){let[a,o]=t.slots.deco,[l,c]=[(a+o)/2,o-a],d=t.h-(r===4?.3:.1),h=1+(d-1)/2;if(n.in([l,0,.004],0,()=>{if(e<=2&&(n.in([e===1?0:-.08,h-(e===2?.16:0),0],[0,0,-.03],()=>(n.pic(.5,.65,ax(i),[0,0,.003]),px(n,.5,.65))),mx(n,[[.36,h+.05,"#ffe07a",.1],[.38,h-.08,"#ffb0c4",-.12]])),e===2||e===3){let f=d-.12;n.add(Rt([[-c/2+.02,f+.03,.012],[0,f-.03,.02],[c/2-.02,f+.03,.012]],.002,{seg:4}),"matte","#e6dccb");for(let u=0;u<4;u++){let p=(u-1.5)*(c/4.4);n.in([p,f-.1,.02],[0,0,(u%2?1:-1)*.06],()=>{n.pic(.14,.17,pi(140,170,x=>(x.fillStyle="#fff",x.fillRect(0,0,140,170),x.drawImage(I0(i,116,112,1+u%3),12,12))),[0,0,.002]),n.add(S(.012,.03,.01,.002),"wood",dt.pine,[0,.075,.006])})}}if(e===3&&(n.in([-.1,h-.02,0],0,()=>wn(n,.62,.44,ox(i),{color:dt.pine,surface:"wood",mat:0,glass:!1})),n.in([0,h-.36,0],0,()=>Df(n,3,.42),.9)),e>=4){let f=c>1.15,u=f?-c/2+.36:-c/2+.3,p=f?c/2-.3:c/2-.16,x=e>=6?h-.2:h+.02;if(n.in([u,x,0],0,()=>dx(n,i,e>=8),f?1.05:.96),e===4?(n.in([p,x+.17,0],0,()=>wn(n,.27,.34,lx(i),{color:dt.honey,surface:"wood",mat:.014})),n.in([p,x-.1,0],0,()=>Df(n,3,.27),.95)):e<=6?(n.in([p,x+.17,0],0,()=>wn(n,.29,.36,Lf(i,"RISING STAR"),{mat:.012})),n.in([p,x-.19,0],0,()=>wn(n,.29,.3,I0(i,260,270,3),{color:dt.honey,surface:"wood",mat:.012}))):(n.in([p,x+.13,0],0,()=>ux(n,i,e>=8?"LEGEND":"WORLD",e>=8?"HALL OF FAME":"CHAMPION"),.95),n.in([p,x-.2,0],0,()=>wn(n,.29,.28,Lf(i,e>=8?"THE GREAT":"CHAMPIONS",300,290),{mat:.01}))),e>=6){let g=Math.min(c*.98,1.2),m=d-g*.24-.03;e>=7?n.in([0,m,0],0,()=>wn(n,g,g*.46,I0(i,640,290,5,!0),{color:"#d8a94a",surface:"gold",mat:0})):n.in([0,m,0],0,()=>{wn(n,g,g*.48,cx(),{color:dt.dark,surface:"wood",mat:0,glass:!1});for(let[y,A,w]of[[-.3,.12,"#e4483f"],[-.2,-.12,"#ffd34d"],[.03,.12,"#e4483f"],[.18,.08,"#ffd34d"],[.32,.06,"#e4483f"],[.34,-.14,"#4bd0c0"]])n.add(Ht([[0,-.016],[.012,0],[0,.012]],12,1),"gloss",w,[y*g,A*g,.024])})}e>=7&&n.in([0,d+.02,0],0,()=>fx(n,c*.9,3))}}),e>=6)for(let f of[-1,1])n.in([l+f*(c/2+.07),1.55,.004],0,()=>hx(n),.8);if(e>=2&&i.img.emblem&&n.in([.62,t.h-.62,.012],0,()=>{n.add(ue(.009,.46,8),"wood",dt.walnut,[0,.31,.02]),n.add(_t(gt([[-.2,.3],[.2,.3],[.2,-.2],[0,-.32],[-.2,-.2]]),.006,.002),"cloth",jt(i.accent,-.08),[0,0,.018]),n.pic(.32,.32,i.img.emblem,[0,.06,.0225],0,{cut:!0})}),e>=3&&r<2&&n.in([t.slots.desk+.78,t.h-.42,.004],0,()=>b0(n,.13)),e===1){let[f,u]=[t.w-.42,s];n.in([f,0,u],.12,()=>Qs(n,.52,.36,.42,!1,"GAMES")),n.in([f-.02,.37,u],-.15,()=>Qs(n,.42,.28,.34,!1,"STUFF")),n.in([f-.55,0,u+.18],.4,()=>Qs(n,.4,.28,.34,!0))}e>=5&&n.in([t.w-.36,0,s],0,()=>Cn(n,{h:1.15+(e-5)*.12,r:.16,seed:21,n:11,big:.32,potc:e>=7?"#d1a65a":"#e9e4da"})),e>=8&&n.in([t.w-.42,0,s+.62],0,()=>{n.add(S(.34,.8,.34,.01),"wood",dt.dark),n.add(S(.2,.06,.006,.002),"gold","#eebb4a",[0,.5,.172]),n.in([0,.93,0],0,()=>hs(n,.1,"#f3f5f9",i.neon)),n.add(oe(.07,.01,30,8),"gold","#eebb4a",[0,.815,0]),n.add(S(.3,.3,.3,.004),"glass","#dff0ff",[0,.8,0],void 0,1,{quiet:!0})})}function nr(n,t,e,i){let s=n.createLinearGradient(0,0,0,e);i.forEach(([r,a])=>s.addColorStop(r,a)),n.fillStyle=s,n.fillRect(0,0,t,e)}function Ff(n,t,e,i,s,r){let a=n.createRadialGradient(t,e,i*.4,t,e,i*7);a.addColorStop(0,r),a.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(t-i*7,e-i*7,i*14,i*14),n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,7),n.fill()}function ir(n,t,e,i,s,r,a){for(let o=0;o<r;o++){let[l,c,d]=[t()*e,t.in(i,s),t.in(.6,1.5)];for(let h=0;h<9;h++){let f=t.in(10,30)*d,u=n.createRadialGradient(0,0,0,0,0,f);u.addColorStop(0,a),u.addColorStop(1,a.replace(/[\d.]+\)$/,"0)")),n.save(),n.translate(l+(h-4)*17*d,c+t.in(-7,7)*d),n.scale(1.5,.75),n.fillStyle=u,n.beginPath(),n.arc(0,0,f,0,7),n.fill(),n.restore()}}}function L0(n,t,e,i,s,r,a){n.fillStyle=a,n.beginPath(),n.moveTo(0,i);let[o,l]=[t.in(0,6),t.in(0,6)];for(let c=0;c<=e;c+=8)n.lineTo(c,s-Math.sin(c/130+o)*r-Math.sin(c/47+l)*r*.35);n.lineTo(e,i),n.fill()}function D0(n,t,e,i,s,r,a){for(let o=0;o<a;o++){let[l,c]=[t()*e,t.in(.7,1.35)*s];n.fillStyle="#5b4635",n.fillRect(l-c*.05,i-c*.4,c*.1,c*.5);for(let d=0;d<14;d++)n.fillStyle=t.of(r),n.beginPath(),n.arc(l+t.in(-.32,.32)*c,i-c*.62+t.in(-.32,.26)*c,c*t.in(.13,.22),0,7),n.fill()}}function Of(n,t,e,i,s,r){let a=-30;for(;a<e;){let[o,l]=[t.in(110,170),t.in(80,115)],c=t.of(s);n.fillStyle=c[0],n.fillRect(a,i-l,o,l+40),n.fillStyle=c[1],n.beginPath(),n.moveTo(a-12,i-l),n.lineTo(a+o/2,i-l-t.in(48,70)),n.lineTo(a+o+12,i-l),n.fill();for(let d of[.2,.62])n.fillStyle="#fff",n.fillRect(a+o*d-3,i-l+21,30,34),n.fillStyle=t()<r?"#ffd987":"#7fa6c9",n.fillRect(a+o*d,i-l+24,24,28);a+=o+t.in(14,50)}}function N0(n,t,e,i,s,r,a,o,l){let c=-10;for(;c<e;){let[d,h]=[t.in(34,80),t.in(.35,1)*r],f=s-h;n.fillStyle=t.of(a),n.fillRect(c,f,d,i-f),t()>.6&&n.fillRect(c+d*.4,f-24,3,24);for(let u=f+9;u<i;u+=12)for(let p=c+6;p<c+d-8;p+=11)t()>o||(n.fillStyle=t.of(l),n.globalAlpha=t.in(.45,1),n.fillRect(p,u,6,7),n.globalAlpha=1);c+=d+t.in(-4,12)}}var gx={street(n,t,e,i){nr(n,t,e,[[0,"#6fb7f2"],[.6,"#c5e6fb"],[1,"#eaf6fb"]]),ir(n,i,t,50,e*.4,6,"rgba(255,255,255,0.5)"),L0(n,i,t,e,e*.66,16,"#9cc6a2"),Of(n,i,t,e*.86,[["#efe3cd","#a8573f"],["#dfe7ee","#5b6c84"],["#f3d9b3","#7d4a3a"]],.05),D0(n,i,t,e*.93,120,["#5da35a","#79bd66","#4b8c50"],6),n.fillStyle="#86bb6a",n.fillRect(0,e*.92,t,e)},evening(n,t,e,i){nr(n,t,e,[[0,"#5b7ec4"],[.45,"#f3a977"],[.75,"#ffd59a"],[1,"#ffe3b5"]]),Ff(n,t*.66,e*.52,30,"#fff1cc","rgba(255,214,140,.85)"),ir(n,i,t,60,e*.42,5,"rgba(255,196,160,0.42)"),L0(n,i,t,e,e*.7,20,"#a97b7c"),Of(n,i,t,e*.9,[["#b98a78","#6d3f3f"],["#a08591","#4d4a66"],["#c79a75","#6b4138"]],.6),D0(n,i,t,e*.97,130,["#6c7a4b","#8d9253","#54633f"],5)},roofs(n,t,e,i){nr(n,t,e,[[0,"#8fb4d8"],[.7,"#dbe5ea"],[1,"#efe9dd"]]),ir(n,i,t,30,e*.5,11,"rgba(255,255,255,0.5)"),N0(n,i,t,e,e*.72,240,["#a9b8c8","#b7c3cf","#9cadc0"],.25,["#d7e3ee","#8fa3b8"]);for(let[s,r]of[[.78,["#b06a4e","#a55c44","#9a6350"]],[.92,["#8c4e3b","#7d4737","#965a42"]]]){let a=-40;for(;a<t;){let[o,l]=[i.in(120,210),i.in(30,64)];n.fillStyle="#d9c6ad",n.fillRect(a,e*s-8,o,e),n.fillStyle=i.of(r),n.beginPath(),n.moveTo(a-10,e*s),n.lineTo(a+24,e*s-l),n.lineTo(a+o-24,e*s-l),n.lineTo(a+o+10,e*s),n.fill(),n.fillStyle="#8a5442",n.fillRect(a+o*.62,e*s-l-26,20,40),n.fillStyle="#7e97ad",n.fillRect(a+o*.2,e*s+14,20,26),n.fillRect(a+o*.55,e*s+14,20,26),a+=o+i.in(-14,10)}}},city(n,t,e,i){nr(n,t,e,[[0,"#1c2b63"],[.4,"#4d4f9b"],[.62,"#c0708f"],[.76,"#ffb27a"],[1,"#ffc98f"]]),ir(n,i,t,e*.3,e*.55,6,"rgba(255,170,160,0.3)"),N0(n,i,t,e,e*.8,230,["#5c5a8f","#6a5f92","#57568a"],.25,["#ffdca4"]),N0(n,i,t,e,e*.92,330,["#2f3565","#343a6e","#2a3059"],.42,["#ffd48a","#ffe9c0","#9fc4ff"]),N0(n,i,t,e,e*1.04,280,["#171d40","#1c2247","#141a39"],.5,["#ffcf80","#fff0cf","#ff9d6b","#8fb8ff"])},garden(n,t,e,i){nr(n,t,e,[[0,"#5fb0f0"],[.6,"#c0e4fb"],[1,"#e9f7f7"]]),ir(n,i,t,40,e*.34,6,"rgba(255,255,255,0.55)"),L0(n,i,t,e,e*.55,26,"#9ac9b0"),L0(n,i,t,e,e*.65,18,"#7dba84"),D0(n,i,t,e*.8,150,["#5aa455","#79bf62","#468c4c"],9),n.fillStyle="#8cc765",n.fillRect(0,e*.78,t,e),D0(n,i,t,e*.92,210,["#4f9a4d","#6cb558","#3d8046"],5),n.fillStyle="#f4f1ea";for(let s=0;s<t;s+=26)n.fillRect(s,e*.86,15,70);n.fillRect(0,e*.885,t,9)},sea(n,t,e,i){nr(n,t,e,[[0,"#3f6fc0"],[.3,"#8a86c8"],[.48,"#ff9f86"],[.6,"#ffd08a"],[.62,"#ffe0a6"],[1,"#ffe0a6"]]),Ff(n,t*.52,e*.5,40,"#fff6d8","rgba(255,226,150,.9)"),ir(n,i,t,e*.14,e*.4,8,"rgba(255,190,170,0.42)");let s=n.createLinearGradient(0,e*.62,0,e);s.addColorStop(0,"#f2b089"),s.addColorStop(.25,"#6e8fbd"),s.addColorStop(1,"#1f5f94"),n.fillStyle=s,n.fillRect(0,e*.62,t,e);for(let r=0;r<260;r++){let a=e*.625+Math.pow(i(),1.5)*e*.37,o=(a-e*.62)/(e*.38),l=t*.52+i.in(-1,1)*(30+o*160);n.fillStyle=`rgba(255,236,190,${i.in(.25,.8)})`,n.fillRect(l,a,14+o*40*i(),1.5+o*3)}n.fillStyle="#4a4f7a",n.beginPath(),n.moveTo(0,e*.62),n.quadraticCurveTo(t*.08,e*.53,t*.2,e*.575),n.quadraticCurveTo(t*.28,e*.6,t*.33,e*.62),n.fill()}};function Bf(n,t){let i=Math.min(2048,Math.round(640*t)),s=se(i,640);return gx[n](s.getContext("2d"),i,640,ye(n.length*31+7)),s}var jn=Math.PI*2,qe="#14161c",tn=(n,t,e,i)=>n.in([0,e,t],Math.PI/2,i);function zn(n,t,e,i,{surface:s="plaster",color:r="#fff",cap:a,lay:o}={}){let c=gt([[0,0],[t,0],[t,e],[0,e]],i.map(([d,h,f,u])=>[[d-f/2,h],[d-f/2,h+u],[d+f/2,h+u],[d+f/2,h]]));n.add(_t(c,.14,0),s,r,[0,0,-.14/2],void 0,1,{lay:o}),n.add(S(t+.02,.035,.14+.03,.006),"satin",a??"#f3efe7",[t/2,e,-.14/2])}function fs(n,t,e="#f4f1ea",i=.09,s=[]){let r=0;for(let[a,o]of[...s,[t,t]])a-r>.02&&n.add(S(a-r,i,.018,.005),"satin",e,[(a+r)/2,0,.009]),r=o}function sr(n,t,e,i,s,{edge:r="#8a5a36",along:a=0,t:o=.16}={}){let[l,c]=[t+.14,e+.14],[d,h]=[t/2-.07,e/2-.07];n.add(Ae((u,p)=>[(u-.5)*l,0,(.5-p)*c],Math.ceil(l*1.5),Math.ceil(c*1.5)),i,s,[d,0,h],void 0,1,{along:a});let f=-.02-o;for(let u of[-1,1])n.add(S(l+.03,o+.017,.2,.012),"wood",r,[d,f,h+u*(c/2-.085)]),n.add(S(.2,o+.017,c+.03,.012),"wood",r,[d+u*(l/2-.085),f,h],void 0,1,{along:2})}function rr(n,t,e,i,{frameColor:s="#f7f5ef",bars:r=[2,2],sill:a=!0,t:o=.05,surface:l="satin",bright:c=1.25}={}){n.pic(t+.12*2,e+.12*2,Le(Bf(i,(t+.12*2)/(e+.12*2)),{lit:c}),[0,0,-.14-.05]);let f=_t(gt(zt(t,e,.004,1),[zt(t-o*2,e-o*2,.004,1)]),.14*.75,.006);n.add(f,l,s,[0,0,-.14/2]);for(let u=1;u<r[0];u++)n.add(S(o*.62,e-o,.04,.005),l,s,[-t/2+t*u/r[0],-e/2+o/2,-.14/2]);for(let u=1;u<r[1];u++)n.add(S(t-o,o*.55,.035,.005),l,s,[0,-e/2+e*u/r[1]-o*.27,-.14/2]);n.add(S(t-o,e-o,.006,.001,1),"glass","#eaf5ff",[0,-e/2+o/2,-.14/2+.01],void 0,1,{quiet:!0}),a&&n.add(S(t+.16,.035,.2,.008),"satin",s,[0,-e/2-.035,.03])}function kf(n,t,e,i,{side:s=.3,rail:r="#8a6a45",folds:a=5,drop:o=e+.2}={}){n.add(ue(.012,t+s*1.6+.12,10),"metal",r,[0,e/2+.13,.09]);for(let l of[-1,1])n.add(Wt(.024,12),"metal",r,[l*(t/2+s*.8+.06),e/2+.13,.09]),n.in([l*(t/2+s*.22),e/2+.12,.09],0,()=>E0(n,s,o,i,{folds:a}))}function _x(n,t=.9){let e=Math.round(t/.075);for(let i=0;i<e;i++)n.add(S(.058,.5,.07,.022,3),"satin","#f6f4ee",[(i-(e-1)/2)*.075,.1,.07]);n.add(ue(.012,t+.08,8),"satin","#f6f4ee",[0,.15,.07])}function zf(n,t,e){let i=se(t);e(i.getContext("2d"),t);let s=Le(Hi(i,{size:n}),{rough:.95});return s.userData.own=!0,s}function xx(n){let[t,e]=[.98,2.02],i=dt.pine;for(let s of[.04,t-.04])for(let r of[.04,e-.04])n.add(S(.072,1.72,.072,.012),"wood",i,[s,0,r],void 0,1,{along:1});for(let[s,r,a]of[[.34,"#d5503f","#f6f1e6"],[1.22,"#2f73c9","#f6f1e6"]]){for(let o of[.04,t-.04])n.add(S(.03,.16,e-.1,.006),"wood",i,[o,s-.13,e/2]);for(let o of[.04,e-.04])n.add(S(t-.1,.16,.03,.006),"wood",i,[t/2,s-.13,o]);n.add(qt(t-.11,.15,e-.12,.08),"cloth",a,[t/2,s-.07,e/2]),n.in([t/2,s+.085,e/2+.24],0,()=>Kf(n,t-.1,e-.62,r,s>1?"stars":"check")),n.add(qt(.56,.13,.36,.5),"cloth",s>1?"#ffe08a":"#ffffff",[t/2,s+.06,.27],.05),n.add(S(t-.12,.26,.024,.008),"wood",i,[t/2,s+.1,.045])}for(let s of[1.42,1.56])n.add(S(.026,.05,e*.62,.008),"wood",i,[t-.04,s,e*.36]);for(let s of[.48,1,1.34])n.add(S(.024,.32,.05,.006),"wood",i,[t-.04,1.28,s],void 0,1,{along:1});n.in([t+.015,0,e-.36],[0,0,.055],()=>{for(let s of[-.18,.18])n.add(S(.034,1.62,.05,.008),"wood",dt.honey,[0,0,s],void 0,1,{along:1});for(let s=0;s<5;s++)n.add(ue(.016,.36,10),"wood",dt.honey,[0,.27+s*.27,0],Math.PI/2)})}var ua=new Map;function yx(n,t){let e=n+t;if(!ua.has(e)){let i=se(256),s=i.getContext("2d");if(s.fillStyle=t,s.fillRect(0,0,256,256),n==="stars")for(let[r,a,o]of[[50,50,20],[178,114,17],[92,190,14],[220,220,15],[220,26,11]]){s.fillStyle="#ffe08a",s.beginPath();for(let l=0;l<10;l++){let c=l/5*Math.PI;s.lineTo(r+Math.sin(c)*(l%2?o*.45:o),a-Math.cos(c)*(l%2?o*.45:o))}s.fill()}else if(n==="check"){s.fillStyle="rgba(255,255,255,.35)";for(let r=0;r<4;r++)s.fillRect(r*64,0,30,256),s.fillRect(0,r*64,256,30)}else if(n==="stripe"){s.fillStyle="rgba(255,255,255,.85)";for(let r=0;r<4;r++)s.fillRect(0,r*64,256,12)}ua.set(e,Le(Hi(i,{size:.55}),{rough:1}))}return ua.get(e)}var Jf=()=>{for(let n of ua.values())n.map.dispose(),n.dispose();ua.clear()};function Kf(n,t,e,i,s){n.add(Ae((a,o)=>{let l=(.5-a)*2,[c,d]=[Math.max(0,Math.abs(l)-.82)/.18,(o-.5)*e],h=Math.max(0,o-.93)/.07,f=.012*Math.sin(a*9+o*5)+.008*Math.sin(o*17+a*3)+.006*Math.sin(a*23-o*9),u=.02+.075*(1-l*l)*Math.sin(Math.PI*Math.min(1,.12+o*.8))+.055*(1-Math.pow(Math.abs(l),6))*(1-h*.7)-.13*c*c-h*h*.1+f;return[l*(t/2+.012+.012*c),u,d]},34,34),yx(s,i),"#fff",void 0,void 0,1,{lay:!0}),n.add(qt(t*.98,.05,.2,.3),"cloth","#ffffff",[0,.02,-e/2+.05])}function vx(n,t,e,{wood:i=dt.oak,quilt:s="#26457e",kind:r="stripe",head:a=.95,throwColor:o}={}){n.in([t/2,0,0],0,()=>{n.add(_t(gt(zt(t+.06,a,.04)),.05,.014,3),"wood",i,[0,a/2,.025]),n.add(S(t,.2,e,.015),"wood",i,[0,.12,e/2+.02]);for(let c of[-1,1])n.add(S(.06,.13,.06,.008),"wood",jt(i,-.08),[c*(t/2-.06),0,e-.06]);n.add(qt(t-.03,.2,e-.05,.05),"cloth","#f7f3ea",[0,.27,e/2+.03]),n.in([0,.46,e/2+.27],0,()=>Kf(n,t-.01,e-.6,s,r));let l=t>1.3?2:1;for(let c=0;c<l;c++)n.add(qt(.6,.15,.4,.5),"cloth","#ffffff",[l>1?(c-.5)*.68:0,.44,.32],[-.25,.03-c*.08,0]);o&&n.add(qt(t+.03,.035,.42,.1),"pile",o,[0,.5,e-.42])})}function Mx(n,t=dt.oak){n.add(S(.42,.42,.36,.01),"wood",t,[0,.08,.19]);for(let e of[-1,1])for(let i of[.05,.33])n.add(K(.012,.08),"metal","#2a2d34",[e*.18,0,i]);for(let e of[.1,.3])n.add(S(.39,.18,.014,.005),"wood",jt(t,.04),[0,e,.372]),n.add(Wt(.012,10),"gold","#d8a94a",[0,e+.09,.386]);return .5}function Lc(n,t=.9,e=.8,{body:i="#f4f1ea",front:s=dt.birch,rows:r=3,cols:a=2,knob:o="#7a4a2c"}={}){n.add(S(t,e-.08,.42,.01),"satin",i,[0,.08,.21]),n.add(S(t+.03,.028,.45,.008),"wood",s,[0,e-.014,.22]);for(let d of[-1,1])for(let h of[.05,.37])n.add(K(.014,.08,.02),"wood",s,[d*(t/2-.05),0,h]);let[l,c]=[(t-.05)/a,(e-.13)/r];for(let d=0;d<a;d++)for(let h=0;h<r;h++){let f=-t/2+.025+l*(d+.5);n.add(S(l-.02,c-.02,.016,.006),"wood",s,[f,.105+h*c,.424],void 0,1,{shift:d+h*.3}),n.add(Wt(.014,10),"wood",o,[f,.105+(h+.5)*c,.44])}return e+.014}function U0(n,t,e,i,{wood:s=dt.oak,d:r=.3,back:a,seed:o=1,things:l=!0}={}){for(let h of[-1,1])n.add(S(.026,e,r,.004),"wood",s,[h*(t/2-.013),0,r/2],void 0,1,{along:1});n.add(S(t-.04,e,.012,.002),"wood",a??jt(s,-.1),[0,0,.008],void 0,1,{along:1});let c=(e-.09)/i,d=ye(o);for(let h=0;h<=i;h++)n.add(S(t-.03,.026,r,.004),"wood",s,[0,.05+h*c,r/2]);if(n.add(S(t-.03,.05,.02,.003),"wood",s,[0,0,r-.03]),!!l)for(let h=0;h<i;h++){let f=.076+h*c,u=(h+o)%4,p=t-.07,x=(g,m)=>n.in([g,f,.13],0,()=>Ac(n,m,o*7+h,{h:c*.82,d:.17}));u===0?x(-p/2,p*.92):u===1?(x(-p/2,p*.45),n.in([p*.28,f,.16],0,()=>o%2?bi(n,Math.min(.2,c*.7),"#c96f4a",null):hs(n,Math.min(.075,c*.3),"#dfe5ee"))):u===2?(n.in([-p*.26,f,.16],0,()=>Pn(n,4,o+h,Math.min(.22,p*.4))),x(p*.08,p*.4)):(n.in([-p*.24,f,.15],0,()=>T0(n,{seed:o+h,drop:c*.8,r:.055})),n.add(S(p*.4,c*.6,.2,.012),"cloth",d.of(["#c9b28c","#8b9db5","#b5745a"]),[p*.24,f,.16]))}}function Sx(n,t,e,{color:i="#f4f1ea",wood:s=dt.birch}={}){n.add(S(t,e-.06,.52,.01),"satin",i,[0,.06,.27]),n.add(S(t-.06,.07,.46,.004),"wood",s,[0,0,.26]),n.add(S(t+.03,.03,.55,.008),"wood",s,[0,e-.015,.275]);for(let r of[-1,1])n.add(S(t/2-.022,e-.15,.018,.006),"wood",s,[r*t/4,.09,.535],void 0,1,{along:1,shift:r}),n.add(S(.014,.16,.024,.006),"metal","#3a3e48",[r*.035,e*.46,.556]);return e+.015}var Vf=(n,t,e,i)=>{n.in(i,0,()=>{n.add(Ht([[0,0],[t*.88,0],[t,t*.25],[t*1.02,t*.5],[t*.94,t*.85],[t*.7,t],[0,t*1.04]],36,1.3),"pile",e)})};function Gf(n,t,e,i){n.in(e,i,()=>n.add(Xe("bean",(s,r,a)=>{let o=et.egg(s,r-.2,a,.44,.235,.42),l=et.egg(s,r-.38,a+.17,.33,.33,.21),c=et.or(o,l,.16);return c=et.not(c,et.egg(s,r-.56,a-.12,.25,.22,.27),.12),Math.max(c,-r)+.005*Math.sin(s*22+r*9)*Math.sin(a*19)},[-.5,-.02,-.48],[.5,.78,.48],.036),"cloth",t))}function Hf(n,t="#e8483c"){for(let e of[-1,1])n.in([e*.065,0,e*.02],e*.14,()=>{n.add(_t(gt([[-.034,-.12],[.034,-.12],[.036,0],[.044,.09],[.026,.145],[-.02,.145],[-.042,.09],[-.03,0]]),.026,.01,3),"satin","#ffffff",[0,.013,0],[-Math.PI/2,0,0],[1,-1,1]),n.add(Xe("shoe",(i,s,r)=>{let a=et.cap(i,s,r,[0,.036,.095],[0,.052,-.02],.034,.038);return a=et.or(a,et.cap(i,s,r,[0,.05,-.07],[0,.1,-.08],.036,.034),.03),a=et.not(a,et.cap(i,s,r,[0,.08,-.06],[0,.16,-.085],.024,.03),.006),Math.max(a,.018-s)},[-.06,.01,-.13],[.06,.15,.15],.0105),"cloth",t);for(let i=0;i<3;i++)n.add(ue(.0035,.045,6),"satin","#fff",[0,.09-i*.004,-.018+i*.022])})}function wx(n,t){n.add(S(.3,.4,.17,.07,5),"cloth",t),n.add(S(.24,.17,.07,.035,4),"cloth",jt(t,-.06),[0,.05,.09]),n.add(Rt([[-.11,.22,.115],[0,.235,.128],[.11,.22,.115]],.004,{seg:5}),"metal","#d8dce4"),n.add(Rt([[-.13,.28,.07],[0,.4,.09],[.13,.28,.07]],.005,{seg:5}),"metal","#d8dce4"),n.add(Rt([[-.04,.39,-.03],[0,.44,-.03],[.04,.39,-.03]],.009,{seg:6}),"cloth",jt(t,-.12))}function Tx(n,t){n.add(_t(gt(zt(.2,.78,.1,8)),.014,.004),"wood",dt.birch),n.add(_t(gt(zt(.19,.77,.095,8)),.003,.001),"satin",t,[0,0,.0085]),n.add(_t(gt(zt(.045,.5,.02)),.004,.001),"satin","#ffffff",[0,0,.0095]);for(let e of[-.25,.25]){n.add(ue(.012,.15,8),"metal","#aab0bd",[0,e,.04]);for(let i of[-1,1])n.add(K(.026,.034,.026,.006,18),"gloss","#ffd34d",[i*.078+.017,e,.045],[0,0,Math.PI/2])}}function Ax(n,t){let e=[];for(let i=0;i<40;i++){let s=i/40*jn,r=Math.sin(s)*.23;e.push([Math.cos(s)*(.165-.035*Math.cos(r*12+.6)-(r>0?r*.16:0)),r])}n.add(_t(gt(e),.085,.012,3),"gloss",t,[0,.25,0]),n.add(K(.045,.002,.045,5e-4),"matte","#2a1a12",[0,.31,.0435],[Math.PI/2,0,0]),n.add(S(.1,.02,.012,.003),"wood",dt.dark,[0,.14,.045]),n.add(S(.046,.5,.026,.006),"wood",dt.walnut,[0,.42,.04],void 0,1,{along:1}),n.add(S(.07,.14,.018,.006),"wood",dt.dark,[0,.91,.032]);for(let i=0;i<6;i++)n.add(K(7e-4,.78,7e-4,1e-4,4),"chrome","#eef1f6",[-.0165+i*.0066,.15,.056]),n.add(Wt(.0075,8),"chrome","#eef1f6",[(i<3?-1:1)*.042,.935+i%3*.04,.032])}function Ex(n,t){let e=s=>{n.add(oe(.31,.016,50,8),"rubber",qe,[s,.33,0],[Math.PI/2,0,0]),n.add(oe(.29,.007,50,6),"chrome","#d8dce4",[s,.33,0],[Math.PI/2,0,0]);for(let r=0;r<10;r++)n.add(ue(.0014,.58,4),"chrome","#c3c9d4",[s,.33,0],[0,0,r/10*Math.PI]);n.add(K(.022,.06),"metal","#5a5f6b",[s,.33,-.03],[Math.PI/2,0,0])};e(-.5),e(.5);let i=(s,r=.015,a=t)=>n.add(Rt(s,r,{soft:!1,seg:8}),"paint",a);i([[-.5,.33,0],[-.06,.31,0],[-.2,.78,0],[-.5,.33,0]]),i([[-.06,.31,0],[.34,.74,0]],.019),i([[-.18,.72,0],[.32,.79,0]]),i([[.3,.9,0],[.38,.62,0],[.5,.33,0]],.014),n.add(Rt([[.3,.9,0],[.32,.94,0],[.38,.95,.2],[.34,.9,.24]],.011,{seg:7}),"satin",qe),n.add(Rt([[.3,.9,0],[.32,.94,0],[.38,.95,-.2],[.34,.9,-.24]],.011,{seg:7}),"satin",qe),n.add(K(.012,.12),"chrome","#d8dce4",[-.215,.77,0],[0,0,.28]),n.add(qt(.24,.055,.12,.3,5),"leather","#6b3f24",[-.24,.88,0]),n.add(oe(.085,.009,30,6),"metal","#5a5f6b",[-.06,.31,.03],[Math.PI/2,0,0]);for(let s of[-1,1])n.add(S(.016,.16,.012,.004),"metal","#aab0bd",[-.06+s*.05,s>0?.18:.3,s*.055],[0,0,s*.6])}function F0(n,t,e="#e8dcc2"){n.add(_t(gt(zt(.44,.42,.12,8)),.03,.01,3),"wood",t,[0,.45,0],[-Math.PI/2,0,0]),n.add(qt(.38,.045,.36,.3),"cloth",e,[0,.46,0]);for(let i of[-1,1])for(let s of[-1,1])n.add(K(.012,.45,.018,.002,12),"wood",t,[i*.2,0,s*.18],[s*.09,0,i*-.09]);n.add(Rt([[-.2,.46,-.1],[-.22,.72,-.17],[-.12,.82,-.23],[0,.835,-.245],[.12,.82,-.23],[.22,.72,-.17],[.2,.46,-.1]],.015,{seg:9}),"wood",t);for(let i of[-.1,0,.1])n.add(Rt([[i,.46,-.16],[i,.815,-.235]],.008,{seg:6}),"wood",t)}function Wf(n,t,e,i,s="wood"){if(n.add(K(t,.032,t,.01,48),"wood",i,[0,e-.032,0]),s==="wood")for(let r=0;r<4;r++){let a=r*(Math.PI/2)+.78;n.add(Rt([[Math.cos(a)*t*.42,e-.04,Math.sin(a)*t*.42],[Math.cos(a)*t*.72,0,Math.sin(a)*t*.72]],.018,{seg:8}),"wood",jt(i,-.05))}else n.add(Ht([[0,0],[t*.5,0],[t*.5,.012],[.05,.05],[.035,.1],[.035,e-.04],[0,e-.04]],34,1),"satin",s)}function bx(n,t,{door:e="#2f5a55",top:i="#f1ede4",topS:s="marble",knob:r="#d8a94a",sink:a=.28,hob:o=.72}={}){let[l,c]=[.9,.6];n.add(S(t,l-.13,c-.04,.006),"satin",e,[0,.09,c/2-.02]),n.add(S(t-.04,.09,c-.12,.004),"satin",qe,[0,0,c/2-.06]),n.add(S(t+.02,.04,c+.02,.008),s,i,[0,l-.04,c/2]);let d=Math.round(t/.45);for(let h=0;h<d;h++){let f=-t/2+t/d*(h+.5),u=t/d-.014;n.add(S(u,.13,.018,.005),"satin",e,[f,l-.19,c-.034]),n.add(S(u,l-.31,.018,.005),"satin",e,[f,.1,c-.034]),n.add(S(.12,.01,.02,.004),"gold",r,[f,l-.125,c-.018]),n.add(S(.12,.01,.02,.004),"gold",r,[f,l-.26,c-.018])}if(a){let h=-t/2+t*a;n.add(_t(gt(zt(.42,.34,.05),[zt(.4,.32,.045)]),.012,.003),"metal","#cfd4de",[h,l+.002,c/2+.02],[-Math.PI/2,0,0]),n.add(_t(gt(zt(.4,.32,.045)),.004,.001),"metal","#6d7480",[h,l+.001,c/2+.02],[-Math.PI/2,0,0]),n.add(Rt([[h,l,.09],[h,l+.24,.09],[h,l+.3,.14],[h,l+.26,.21],[h,l+.2,.21]],.011,{seg:8}),"gold",r)}if(o){let h=-t/2+t*o;n.add(S(.52,.008,.42,.003),"gloss","#14161c",[h,l,c/2+.02]);for(let[f,u,p]of[[-.13,-.09,.07],[.13,-.09,.055],[-.13,.1,.055],[.13,.1,.07]])n.add(oe(p,.0025,30,6),"satin","#5a5f6b",[h+f,l+.009,c/2+.02+u]);n.in([h-.13,l+.009,c/2-.07],0,()=>{n.add(Ht([[0,0],[.085,0],[.092,.008],[.092,.11],[.098,.115],[.06,.135],[0,.142]],30,.8),"gloss","#d5503f"),n.add(Wt(.013,10),"satin",qe,[0,.153,0]);for(let f of[-1,1])n.add(Rt([[f*.09,.09,-.025],[f*.125,.09,0],[f*.09,.09,.025]],.007,{seg:6}),"satin",qe)})}return l}function Rx(n,t,e=1.62){n.add(S(.62,e,.6,.05,5),"gloss",t,[0,.02,.32]),n.add(S(.626,.008,.6,.003),"satin",jt(t,-.25),[0,e*.7,.324]);for(let[i,s]of[[e*.74,.22],[e*.42,.34]])n.add(Rt([[-.24,i,.62],[-.24,i,.66],[-.24,i+s,.66],[-.24,i+s,.62]],.009,{soft:!1,seg:8}),"chrome","#e3e7ee");for(let[i,s,r]of[[.1,e*.52,"#ffd34d"],[.19,e*.58,"#e8584a"],[.02,e*.6,"#4aa3df"]])n.add(S(.045,.045,.006,.002),"satin",r,[i,s,.622],[0,0,i])}var O0=(n,t,e,i="#ffd09a",s=3.4)=>n.light(i,e,s,[0,t,0]),Nc=(n,t,e)=>{let i=se(Math.round(n),Math.round(t));return e(i.getContext("2d"),i.width,i.height),i},jf={shapes:n=>Nc(420,560,(t,e,i)=>{t.fillStyle=n[0],t.fillRect(0,0,e,i);let s=(r,a,o,l,c,d)=>{t.fillStyle=r,t.beginPath(),t.ellipse(a,o,l,c,d,0,7),t.fill()};s(n[1],e*.36,i*.36,e*.26,i*.24,.5),s(n[2],e*.64,i*.62,e*.28,i*.17,-.4),s(n[3],e*.55,i*.3,e*.1,e*.1,0),t.strokeStyle=n[4],t.lineWidth=5,t.beginPath(),t.moveTo(e*.14,i*.86),t.bezierCurveTo(e*.3,i*.4,e*.62,i*.96,e*.86,i*.3),t.stroke()}),land:()=>Nc(720,420,(n,t,e)=>{let i=n.createLinearGradient(0,0,0,e);i.addColorStop(0,"#f2c08a"),i.addColorStop(.5,"#f5dcb6"),i.addColorStop(1,"#d99a76"),n.fillStyle=i,n.fillRect(0,0,t,e),n.fillStyle="#fff4da",n.beginPath(),n.arc(t*.68,e*.34,44,0,7),n.fill();for(let[s,r,a]of[[.52,"#b7786a",40],[.66,"#7d5667",34],[.8,"#3f3a5c",28]]){n.fillStyle=r,n.beginPath(),n.moveTo(0,e);for(let o=0;o<=t;o+=10)n.lineTo(o,e*s-Math.sin(o/90+s*20)*a-Math.sin(o/37+s*9)*a*.3);n.lineTo(t,e),n.fill()}})};function Cx(n,t,e,i,{gap:s=.075,back:r="#2a1f18"}={}){n.add(S(t,e,.012,.002),"matte",r,[0,0,.006]);let a=Math.floor(t/s);for(let o=0;o<a;o++)n.add(S(s*.58,e,.034,.006),"wood",De(i,"#000000",o*7%5*.02),[-t/2+s*(o+.5)+(t-a*s)/2,0,.027],void 0,1,{along:1,shift:o*.21})}function Xf(n){n.add(Xe("bbq",(t,e,i)=>et.egg(t,(e-.86)*1.12,i,.27,.27,.27),[-.32,.55,-.32],[.32,1.16,.32],.028),"gloss","#d8392f"),n.add(oe(.272,.009,44,7),"satin",qe,[0,.86,0]),n.add(K(.03,.022),"satin",qe,[0,1.095,0]);for(let t=0;t<3;t++){let e=t/3*jn+.4;n.add(Rt([[Math.cos(e)*.16,.66,Math.sin(e)*.16],[Math.cos(e)*.32,.02,Math.sin(e)*.32]],.013,{seg:7}),"satin",qe)}n.add(S(.36,.02,.26,.006),"wood",dt.honey,[.46,.82,0])}function qf(n,t){for(let e of[-1,1])n.add(S(.05,.05,1.9,.012),"wood",dt.honey,[e*.32,.24,0]);for(let e of[-1,1])for(let i of[-.6,.75])n.add(S(.05,.26,.05,.01),"wood",dt.honey,[e*.32,0,i]);n.add(qt(.62,.09,1.2,.1),"cloth",t,[0,.28,.32]),n.in([0,.3,-.26],[.72,0,0],()=>n.add(qt(.62,.09,.76,.1),"cloth",t,[0,0,-.36])),n.add(qt(.42,.1,.24,.5),"cloth","#ffffff",[0,.79,-.72],[.72,0,0])}function Px(n,t,e,i=1.05,s=2.2){n.add(K(.2,.07,.18,.02),"concrete","#c9c5bc"),n.add(K(.022,s),"wood",dt.honey,[0,.05,0]);let r=8;for(let a=0;a<r;a++){let[o,l]=[a/r*jn,(a+1)/r*jn];n.add(Ae((c,d)=>{let h=o+(l-o)*c,f=d*i,u=Math.sin(c*Math.PI)*.035*d;return[Math.cos(h)*f*(1-u),s+.12-d*d*.36-u,Math.sin(h)*f*(1-u)]},6,6),"leaf",a%2?t:e)}n.add(Wt(.035,12),"wood",dt.honey,[0,s+.15,0])}var Yf={sky:{color:"#cfe0ff",power:1.25},key:{from:[.55,1,.9],color:"#fff3e2",power:.95},bounce:{floor:"#e8c49c",top:"#eaf0ff",power:.42},env:.5,bloom:.45},Qf=[{w:5.7,d:4.5,h:2.75,mood:{...Yf,sun:{from:[-1,.72,.34],color:"#ffe9c4",power:4.6,size:.02},exposure:.86},lampPower:.5,slots:{desk:2.1,deco:[3.12,4.05],cabinet:4.55,arcade:5.3,sofa:{at:[.5,0,3.12],turn:Math.PI/2,w:1.5},dog:[1.75,0,3.85],gym:{at:[4.55,0,3.55],turn:0},posters:[4.02,1.7,.8],strip:[],rug:[2.6,0,2.55]},shell(n){let t=zf(.9,512,(i,s)=>{i.fillStyle="#8fbfe0",i.fillRect(0,0,s,s);let r=ye(6);for(let[a,o]of[[80,90],[330,60],[210,250],[440,330],[90,400],[330,460]]){i.fillStyle=r()>.5?"#dff0fb":"#ffe9a8",i.beginPath();for(let l=0;l<10;l++){let c=l/5*Math.PI+a,d=l%2?9:21;i.lineTo(a+Math.sin(c)*d,o-Math.cos(c)*d)}i.fill()}});sr(n,this.w,this.d,"boards","#e6b67c",{edge:"#b98452"}),zn(n,this.w,this.h,[],{surface:t,lay:!0}),tn(n,this.d,0,()=>zn(n,this.d,this.h,[[1.78,.95,1.25,1.2]],{surface:t,lay:!0}));let e=(i,s=[])=>{let r=0;for(let[a,o]of[...s,[i,i]])a>r&&n.add(S(a-r,.86,.016,.002),"satin","#f8f6f0",[(a+r)/2,0,.008]),r=o;for(let a=0;a*.12<i;a++)n.add(S(.004,.84,.004,.001,1),"matte","#d5d0c4",[a*.12,0,.017]);n.add(S(i,.035,.034,.01),"satin","#ffffff",[i/2,.86,.017]),fs(n,i,"#ffffff",.1)};n.in([0,0,0],0,()=>e(this.w)),tn(n,this.d,0,()=>e(this.d)),tn(n,this.d-1.78,1.55,()=>{rr(n,1.25,1.2,"street"),kf(n,1.25,1.2,"#ffc94d",{side:.34})})},dress(n,t,e){n.in([.06,0,.06],0,()=>xx(n)),n.in([.52,1.36,.85],.7,()=>tu(n)),n.in(this.slots.rug,0,()=>Ei(n,1.9,1.9,(i,s)=>{["#e8584a","#fdf3e0","#3f86d8","#fdf3e0","#ffc94d"].forEach((r,a)=>{i.fillStyle=r,i.beginPath(),i.arc(s/2,s/2,s/2*(1-a*.19),0,7),i.fill()})},{round:!0})),n.in([2,2.72,.75],0,()=>Ix(n)),n.in([1.13,.9,.012],0,()=>n.pic(.17,1.35,Nc(68,540,(i,s,r)=>{i.fillStyle="#fff3d6",i.fillRect(0,0,s,r),i.fillStyle="#e8584a";for(let a=0;a<27;a++)i.fillRect(0,a*20,a%5?14:28,3);[["#3f86d8",150],["#4bbf73",230],["#3f86d8",300]].forEach(([a,o])=>(i.fillStyle=a,i.fillRect(30,o,34,6)))}),[0,.68,.006])),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=Lc(n,.92,.82);n.in([-.24,i,.2],0,()=>Lx(n)),n.in([.33,i,.2],0,()=>A0(n,1),1.4)}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>{Sx(n,.88,1.92),n.in([-.14,1.94,.26],.2,()=>Qs(n,.42,.24,.32)),n.in([.25,1.94,.26],0,()=>hs(n,.11,"#f2f4f8"))}),e("arcade")||n.in([this.slots.arcade,0,.02],0,()=>Nx(n)),e("sofa")||(n.in([.42,0,2.75],Math.PI/2,()=>Ux(n)),Gf(n,"#4bb39a",[.65,0,3.72],1.9)),e("gym")||(n.in([4.35,0,3.3],.3,()=>Ox(n)),n.in([3.4,0,3.95],.4,()=>Fx(n)),n.in([4.95,0,1.55],-.5,()=>Bx(n))),e("dog")||n.in([1.6,0,3.7],.9,()=>Hf(n)),n.in([2.98,0,1.35],0,()=>(n.add(Wt(.115,24),"satin","#f7f7f5",[0,.115,0]),$f(n,.115)))}},{w:6,d:4.7,h:2.8,mood:{sun:{from:[-1,.44,.24],color:"#ffb870",power:5.4,size:.02},sky:{color:"#c4cdf5",power:1.05},key:{from:[.55,1,.9],color:"#ffe9d2",power:.95},bounce:{floor:"#d79a72",top:"#cfd5ff",power:.42},env:.45,exposure:.94,bloom:.55},lampPower:.8,slots:{desk:2.62,deco:[3.7,4.55],cabinet:5.02,arcade:5.62,sofa:{at:[.52,0,3.2],turn:Math.PI/2,w:1.55},dog:[1.8,0,4],gym:{at:[4.8,0,3.7],turn:0},posters:[4.15,1.75,.82],rug:[2.7,0,2.55]},shell(n,t){let e=Kn(t.accent,.29,.42);sr(n,this.w,this.d,"boards","#c98d56",{edge:"#8a5a36"}),zn(n,this.w,this.h,[],{color:e}),tn(n,this.d,0,()=>zn(n,this.d,this.h,[[1.74,.95,1.4,1.25]],{color:"#ece6da"})),n.add(_t(gt([[1.5,0],[2,0],[3.35,this.h],[2.85,this.h]]),.002,0),"plaster",Kn(t.accent,.42,.55),[0,0,.0025]),n.add(_t(gt([[2.12,0],[2.24,0],[3.59,this.h],[3.47,this.h]]),.002,0),"plaster","#f2ede2",[0,0,.0025]),fs(n,this.w,"#f4f1ea"),tn(n,this.d,0,()=>fs(n,this.d,"#f4f1ea")),tn(n,this.d-1.74,1.575,()=>{rr(n,1.4,1.25,"evening",{bars:[2,1]}),n.add(S(1.36,.06,.06,.012),"satin","#f7f3ea",[0,.6,.03]);for(let i=0;i<9;i++)n.add(S(1.32,.005,.045,.002),"satin","#fbf7ee",[0,.565-i*.034,.03],[.5,0,0]);n.add(S(1.32,.018,.03,.006),"satin","#f7f3ea",[0,.25,.03])})},dress(n,t,e){n.in([.06,0,.05],0,()=>vx(n,1.05,2.05,{quilt:Kn(t.accent,.33,.55),kind:"stripe",throwColor:"#f1c34f"})),n.add(qt(.34,.13,.34,.6),"cloth",t.accent,[.62,.62,.5],[Math.PI/2-.75,.2,.3]),n.in([1.4,0,.03],0,()=>{let i=Mx(n);n.in([-.06,i,.2],0,()=>la(n,{h:.4,base:"#e9e4da"})),n.in([.13,i,.26],.4,()=>Pn(n,2,3,.14))}),n.in(this.slots.rug,0,()=>Ei(n,2.1,1.5,(i,s,r)=>{i.fillStyle="#efe7d6",i.fillRect(0,0,s,r);let a=Kn(t.accent,.38,.55);for(let[o,l,c]of[[.12,.1,a],[.27,.03,"#e0a63a"],[.7,.03,"#e0a63a"],[.78,.1,a]])i.fillStyle=c,i.fillRect(s*o,0,s*l,r)},{fringe:"#efe7d6"})),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=Lc(n,.86,.78,{body:"#e9dcc4",front:dt.oak,cols:1});n.in([-.26,i,.2],0,()=>Cn(n,{h:.34,r:.07,n:7,big:.15,cuts:0,seed:9})),n.in([.27,i,.2],.3,()=>Pn(n,3,5,.19))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>U0(n,.78,1.78,5,{seed:2})),e("arcade")||n.in([this.slots.arcade,0,.03],0,()=>{n.in([-.05,.03,.14],[-.16,0,.05],()=>Ax(n,"#c9702f")),n.in([.24,.4,.09],[-.12,0,-.06],()=>Tx(n,t.accent))}),e("sofa")||(tn(n,3.1,0,()=>_x(n,1.05)),Gf(n,Kn(t.accent,.4,.5),[.75,0,3.85],1.8),n.in([.5,0,2.55],.9,()=>wx(n,"#d5503f"))),e("gym")||(n.in([5.35,0,1.9],-.2,()=>kx(n)),n.in([4.9,0,3.55],.5,()=>{Ei(n,1.3,1.3,(i,s)=>{i.fillStyle="#33466f",i.fillRect(0,0,s,s),i.strokeStyle="#f2ede2",i.lineWidth=12,i.beginPath(),i.arc(s/2,s/2,s*.3,0,7),i.moveTo(s/2,0),i.lineTo(s/2,s),i.stroke()},{round:!0}),n.in([.1,.018,.1],.3,()=>zx(n))}),Vf(n,.24,"#e0a63a",[4.2,0,4.1])),e("dog")||n.in([1.7,0,3.75],.7,()=>Hf(n,"#f4f5f7"))}},{w:6.8,d:5,h:2.95,mood:{sun:{from:[-1,.62,.3],color:"#ffe2bd",power:3.6,size:.03},sky:{color:"#d6e2f7",power:1.35},key:{from:[.55,1,.9],color:"#fff0dd",power:.95},bounce:{floor:"#dba87c",top:"#eef2fb",power:.4},env:.5,exposure:.88,bloom:.5},lampPower:.7,slots:{desk:3.35,deco:[4.42,5.35],cabinet:5.82,arcade:6.45,sofa:{at:[.55,0,3.15],turn:Math.PI/2,w:1.75},dog:[1.9,0,4.3],gym:{at:[5.5,0,3.95],turn:0},posters:[4.4,1.8,.84],rug:[2.35,0,2.95]},shell(n){sr(n,this.w,this.d,"boards","#b7793f",{edge:"#6e4326"}),zn(n,this.w,this.h,[],{surface:"brick",cap:"#2c2f36"}),tn(n,this.d,0,()=>zn(n,this.d,this.h,[[2.2,.85,2.3,1.55]],{color:"#ebe6dc",cap:"#2c2f36"})),fs(n,this.w,"#33302e",.08),tn(n,this.d,0,()=>fs(n,this.d,"#33302e",.08)),tn(n,this.d-2.2,1.625,()=>rr(n,2.3,1.55,"roofs",{frameColor:"#262a31",bars:[4,3],t:.045})),n.add(Rt([[0,2.72,.07],[4.1,2.72,.07],[4.1,2.95,.07]],.024,{soft:!1,seg:10}),"metal","#b0683a");for(let t of[.6,2.2,3.7])n.add(S(.05,.075,.09,.008),"metal","#5a5f6b",[t,2.68,.045])},dress(n,t,e){n.in([.36,0,.02],0,()=>Rx(n,"#e9b44c")),n.in([1.5,0,.02],0,()=>{let i=bx(n,1.6);n.in([-.02,i,.16],.2,()=>Vx(n)),n.in([.66,i,.18],0,()=>tr(n,.11)),n.add(S(.26,.018,.17,.006),"wood",dt.honey,[.05,i,.42],.3)}),n.in([1.5,1.62,.02],0,()=>{da(n,1.6,{d:.24,color:dt.walnut});for(let i=0;i<4;i++)n.add(Ht([[0,0],[.045,0],[.048,.006],[.048,.11],[.04,.12],[.04,.14],[0,.14]],22,.7),"gloss",["#f4efe4","#c96f4a","#f4efe4","#8fae9d"][i],[-.66+i*.13,0,.12]);for(let i=0;i<4;i++)n.add(K(.11,.012,.115,.004),"gloss","#f7f3ea",[0,i*.013,.12]);n.in([.6,0,.12],0,()=>T0(n,{drop:.42,seed:5}));for(let i=0;i<3;i++)n.in([.18+i*.09,0,.12],.3,()=>ha(n,["#d5503f","#3f86d8","#f1c34f"][i]));n.add(ue(.007,1.4,8),"metal","#d8a94a",[0,-.16,.05]),[[-.55,.085],[-.3,.07],[-.08,.06]].forEach(([i,s])=>{n.add(K(s,.03,s*.95,.006),"metal","#b8703c",[i,-.35,.06],[Math.PI/2,0,0]),n.add(S(.016,.13,.008,.003),"metal","#b8703c",[i,-.29,.065])})}),n.in(this.slots.rug,0,()=>Ei(n,2,1.75,(i,s,r)=>{i.fillStyle="#f3ebda",i.fillRect(0,0,s,r),i.strokeStyle="#3d4a5c",i.lineWidth=5;for(let a=-6;a<12;a++)i.beginPath(),i.moveTo(a*64,0),i.lineTo(a*64+r,r),i.moveTo(a*64+r,0),i.lineTo(a*64,r),i.stroke()},{fringe:"#f3ebda"})),n.in([2.3,.018,2.95],0,()=>{Wf(n,.4,.4,dt.walnut),n.in([-.1,.4,.05],.4,()=>Pn(n,2,8,.22)),ha(n,"#f1c34f",[.17,.4,.12])}),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=Lc(n,.94,.74,{body:"#3b4654",front:"#46525f",rows:2,knob:"#d8a94a"});n.in([-.3,i,.2],0,()=>la(n,{h:.36,base:"#d8a94a",on:.8})),n.in([.32,i,.2],0,()=>bi(n,.17,"#efe6d6"))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>U0(n,.8,1.98,5,{wood:dt.walnut,seed:5})),e("arcade")||n.in([this.slots.arcade-.05,0,.12],0,()=>{n.in([0,0,0],0,()=>Cn(n,{h:1.25,r:.17,seed:3,n:11,big:.36,potc:"#c96f4a"}))}),e("sofa")||n.in([.55,0,2.95],Math.PI/2,()=>{for(let i of[-.5,.5])for(let s=0;s<5;s++)n.add(S(.96,.02,.13,.003,1),"wood","#caa06a",[i,.12,-.36+s*.18]);for(let i of[-.36,0,.36])n.add(S(1.96,.1,.08,.004),"wood","#b88d58",[0,.02,i]);n.add(qt(1.95,.17,.86,.1),"cloth","#8795a8",[0,.14,0]);for(let[i,s]of[[-.7,"#f1c34f"],[-.25,"#efe6d6"],[.25,"#c96f4a"],[.7,"#efe6d6"]])df(n,.42,s,[i,.36,-.3],[Math.PI/2-.45,0,.05])}),e("gym")||n.in([5.35,0,3.55],0,()=>{Ei(n,2,2,(i,s)=>{i.fillStyle="#c26a48",i.fillRect(0,0,s,s),i.strokeStyle="#f3e2c6",i.lineWidth=12;for(let r of[.46,.34])i.beginPath(),i.arc(s/2,s/2,s*r,0,7),i.stroke()},{round:!0}),Wf(n,.5,.74,dt.oak),n.in([.05,.74,0],0,()=>tr(n,.14,"#8fae9d"));for(let[i,s]of[[.5,"#d5503f"],[2.7,"#3b6c8c"],[4.5,"#efe6d6"]])n.in([Math.sin(i)*.68,.018,Math.cos(i)*.68],i+Math.PI,()=>F0(n,dt.honey,s));O0(n,1.8,1.6)}),tn(n,1.95,.85,()=>(n.in([0,0,.06],0,()=>A0(n,1),1.3),n.in([-.35,0,.06],0,()=>A0(n,2),1.1))),n.in([.32,0,4.62],0,()=>oa(n,{h:.75,r:.13,potc:"#efe6d6"})),e("dog")||n.in([1.85,0,4.35],.05,()=>Ex(n,t.accent))}},{w:7.6,d:5.4,h:3.05,mood:{sun:{from:[-1,.34,.2],color:"#ff9d6a",power:3.4,size:.03},sky:{color:"#b3bdf2",power:1},key:{from:[.55,1,.9],color:"#ffe2c4",power:1.05},bounce:{floor:"#b9774f",top:"#bfc6f5",power:.42},env:.5,exposure:1,bloom:.7,air:"#6b6f92"},lampPower:1.2,slots:{proud:.046,desk:3.1,deco:[4.45,5.7],cabinet:6.28,arcade:7.16,sofa:{at:[.75,0,3],turn:Math.PI/2,w:2.3},dog:[2.3,0,4.72],gym:{at:[6.2,0,4.2],turn:0},posters:[4.92,1.75,.8],rug:[2.15,0,3]},shell(n){sr(n,this.w,this.d,"bones","#a86a3c",{edge:"#4e2f1d"});let t="#2f4f47";zn(n,this.w,this.h,[],{color:t,cap:"#d1a65a"}),tn(n,this.d,0,()=>zn(n,this.d,this.h,[[3.05,.12,3.8,2.66]],{color:t,cap:"#d1a65a"})),fs(n,this.w,jt(t,-.05),.12),tn(n,this.d-3.05,1.45,()=>{rr(n,3.8,2.66,"city",{frameColor:"#1b1d23",bars:[4,1],sill:!1,t:.05,bright:1.35}),n.add(ue(.012,4.2,8),"gold","#d1a65a",[0,1.42,.1]);for(let e of[-1,1])n.in([e*1.83,1.41,.1],0,()=>E0(n,.44,2.78,"#e9dfcd",{folds:6}))}),n.in([3.1,0,0],0,()=>Cx(n,2.35,this.h-.01,"#a5683a"))},dress(n,t,e){n.in(this.slots.rug,0,()=>Ei(n,2.8,2.5,(i,s,r)=>{i.fillStyle="#e6dccb",i.fillRect(0,0,s,r),i.strokeStyle="#c9b99e",i.lineWidth=7;for(let a=0;a<5;a++)i.beginPath(),i.ellipse(s*.42,r*.55,40+a*52,30+a*44,.4,0,7),i.stroke()})),n.in([2.3,.018,3],0,()=>{n.add(_t(gt(zt(.75,1.15,.37,12)),.045,.014,3),"marble","#f6f3ee",[0,.34,0],[-Math.PI/2,0,0]);for(let i of[-.3,.3])n.add(K(.13,.32,.13,.01,34),"wood",dt.walnut,[0,0,i]);n.in([0,.362,.22],.4,()=>Pn(n,3,12,.26)),n.in([-.05,.362,-.24],0,()=>tr(n,.12,"#23262f"))}),e("sofa")||(n.in([.9,0,2.6],1.2,()=>ar(n,"#c9733f")),Vf(n,.27,"#e6dccb",[1.5,0,4.05])),n.in([.62,0,.62],0,()=>Cn(n,{h:1.9,r:.24,seed:7,n:13,big:.5,potc:"#23262f"})),n.in([1.6,0,1.45],.55,()=>ff(n,{w:1,h:1.95})),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let i=Dc(n,1.3,dt.walnut);n.in([.34,i,.21],0,()=>Gx(n)),n.in([-.48,i,.2],0,()=>la(n,{h:.42,base:"#23262f",on:1}))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>U0(n,.92,2.1,5,{wood:dt.walnut,seed:11})),e("arcade")||n.in([this.slots.arcade,0,.05],0,()=>Zf(n)),e("gym")||n.in([6.05,0,3.75],0,()=>{n.add(_t(gt(zt(1.7,.86,.43,14)),.045,.014,3),"wood",dt.walnut,[0,.735,0],[-Math.PI/2,0,0]);for(let i of[-.45,.45])n.add(Ht([[0,0],[.2,0],[.2,.012],[.05,.05],[.04,.3],[.07,.72],[0,.72]],34,1),"satin","#23262f",[i,0,0]);n.in([0,.757,0],0,()=>bi(n,.22,"#e6dccb"));for(let[i,s,r]of[[-.42,.62,Math.PI],[.42,.62,Math.PI],[-.42,-.62,0],[.42,-.62,0]])n.in([i,0,s],r,()=>F0(n,dt.dark,"#d9a26b"));O0(n,1.8,2.4)}),n.in([7.28,0,1.85],0,()=>oa(n,{h:.85,r:.15,potc:"#e9e4da"}))}},{w:8,d:5.6,h:3.15,front:3,mood:{...Yf,sun:{from:[-.86,.95,.5],color:"#fff0d2",power:4.4,size:.02},exposure:.84},lampPower:.8,slots:{desk:2.6,deco:[5.05,6.05],cabinet:6.6,arcade:7.5,sofa:{at:[.85,0,3.55],turn:Math.PI/2,w:2.35},dog:[2.55,0,4.9],gym:{at:[6.6,0,4.4],turn:0},posters:[5.12,1.8,.8],rug:[2.4,0,3.5],spa:[6.7,-.12,7.25]},shell(n){sr(n,this.w,this.d,"boards","#d8a468",{edge:"#8f6440"}),zn(n,this.w,this.h,[],{color:"#f1e8d8"}),tn(n,this.d,0,()=>zn(n,this.d,this.h,[[2.85,.02,3.3,2.5]],{color:"#f1e8d8"})),fs(n,this.w,"#ffffff",.14),tn(n,this.d-2.85,1.27,()=>{rr(n,3.3,2.5,"garden",{bars:[4,1],sill:!1,t:.075});for(let t of[-.09,.09])n.add(S(.014,.16,.03,.005),"metal","#3a3e48",[t,-.18,-.02]);n.add(S(3.24,.035,.04,.005),"satin","#f7f5ef",[0,.62,-.07]),kf(n,3.3,2.5,"#7fa08c",{side:.42,drop:2.66,rail:"#3a3e48"})});for(let t=0;t<8;t++)n.add(_t(gt(zt(.84,.62,.01,1),[zt(.78,.56,.01,1)]),.02,.006),"satin","#fbf6ea",[.5+t*1,.55,.01]);n.add(S(this.w,.05,.04,.01),"satin","#fbf6ea",[this.w/2,.94,.02]),n.add(S(this.w,.16,.13,.02),"wood","#9a6a42",[this.w/2,this.h-.17,.065]),this.garden(n)},garden(n){let[t,e,i]=[this.w,this.d+.09,this.front],s=-.12;n.add(S(t+.17,.12,i,.012),"grass","#79b84f",[t/2-.07,s-.12,e+i/2]),n.add(S(t+.17,.16,i,.012),"matte","#7a5236",[t/2-.07,s-.26,e+i/2]),n.add(S(t+.1,.05,.75,.01),"concrete","#e3dac8",[t/2-.07,s-.01,e+.38]);let r=ye(8);for(let a=0;a<6;a++)n.add(_t(gt(Array.from({length:9},(o,l)=>[Math.cos(l/9*jn)*r.in(.21,.28),Math.sin(l/9*jn)*r.in(.17,.23)])),.05,.014,3),"concrete","#d6ccb8",[3.6+Math.sin(a*.9)*.22,s+.008,e+.98+a*.38],[-Math.PI/2,0,a]);for(let a=0;a<Math.floor(t/.17);a++){let o=.05+a*.17;o>3&&o<4.2||n.add(_t(gt([[-.045,0],[.045,0],[.045,.42],[0,.49],[-.045,.42]]),.022,.005),"satin","#fbf9f3",[o,s,e+i-.08])}for(let[a,o]of[[0,3],[4.2,t]])for(let l of[.12,.3])n.add(S(o-a,.045,.02,.005),"satin","#fbf9f3",[(a+o)/2,s+l,e+i-.105]);for(let a=0;a<6;a++)n.in([.18,s,e+.95+a*.34],a,()=>lf(n,.33,a+2))},dress(n,t,e){let i=this.d+.09;n.in([1.35,-.12,i+1.55],.4,()=>of(n,{h:2.5}));let s=ye(12);for(let r=0;r<46;r++){let[a,o]=[s.in(.6,3),i+s.in(2.35,2.82)];n.add(K(.003,.1,.002,5e-4,5),"matte","#4e8a3a",[a,-.12,o]),n.add(qt(.045,.02,.045,.3,3),"matte",s.of(["#ff8fb0","#ffffff","#ffd34d","#b48cf0","#ff6a5a"]),[a,-.03+s.in(-.02,.03),o],s.in(0,3))}e("spa")?n.in([4.75,-.12,i+1.9],.3,()=>Xf(n)):(n.in([5.35,-.12,i+1.55],.3,()=>Xf(n)),n.in([6.9,-.12,i+1.65],0,()=>Xx(n))),n.in([4.95,-.12,i+2.25],0,()=>(n.add(Wt(.12,24),"satin","#f7f7f5",[0,.12,0]),$f(n,.12))),n.in(this.slots.rug,0,()=>Ei(n,3.1,2.6,(r,a,o)=>{r.fillStyle="#c65b46",r.fillRect(0,0,a,o),r.fillStyle="#f3e6cd",r.fillRect(26,26,a-52,o-52),r.fillStyle="#33506e",r.fillRect(40,40,a-80,o-80),r.fillStyle="#c65b46",r.fillRect(74,74,a-148,o-148),r.fillStyle="#f3e6cd";for(let l=0;l<5;l++)for(let c=0;c<4;c++)r.save(),r.translate(110+l*(a-220)/4,106+c*(o-212)/3),r.rotate(Math.PI/4),r.fillRect(-15,-15,30,30),r.fillStyle="#33506e",r.fillRect(-7,-7,14,14),r.fillStyle="#f3e6cd",r.restore()},{fringe:"#f3e6cd"})),n.in([2.5,.018,3.5],0,()=>{n.add(S(.75,.045,1.2,.012),"wood",dt.honey,[0,.38,0]),n.add(S(.66,.025,1.08,.008),"wood",dt.honey,[0,.13,0]);for(let r of[-1,1])for(let a of[-1,1])n.add(S(.06,.38,.06,.008),"wood",dt.honey,[r*.33,0,a*.55],void 0,1,{along:1});n.in([0,.425,-.25],0,()=>bi(n,.17,"#ffffff")),n.in([.04,.425,.28],.3,()=>Pn(n,3,6,.26)),n.in([-.02,.155,.1],.1,()=>Pn(n,4,16,.3))}),e("sofa")||(n.in([.95,0,2.95],1.25,()=>ar(n,"#7fa08c")),n.in([.95,0,4.25],1.85,()=>ar(n,"#7fa08c"))),n.in([.5,0,.55],0,()=>Cn(n,{h:1.7,r:.22,seed:7,n:12,big:.46,potc:"#c96f4a"})),n.in([1.15,0,.5],0,()=>hf(n,{h:1.6})),n.in([4.42,0,0],0,()=>Hx(n)),n.in([(this.slots.deco[0]+this.slots.deco[1])/2+.08,0,.02],0,()=>{let r=Dc(n,.95,dt.honey);n.in([-.28,r,.2],0,()=>Cn(n,{h:.34,r:.07,n:7,big:.16,cuts:0,seed:4})),n.in([.26,r,.2],0,()=>Pn(n,3,5,.2))}),e("trophies")||n.in([this.slots.cabinet+.02,0,.02],0,()=>U0(n,.92,2.2,6,{wood:"#f7f3ea",back:"#8fae9d",seed:14})),e("arcade")||n.in([this.slots.arcade,0,.05],0,()=>{n.in([0,0,.35],-.35,()=>ar(n,"#c65b46"),.92),n.in([.02,1.95,0],0,()=>wn(n,.62,.82,jf.shapes(["#f3e6cd","#c65b46","#33506e","#e0a63a","#23262f"]),{color:dt.honey,surface:"wood"}))}),e("gym")||n.in([6.5,0,4.15],0,()=>{n.add(S(1.85,.05,.92,.014),"wood",dt.honey,[0,.7,0]);for(let r of[-1,1])for(let a of[-1,1])n.add(K(.028,.7,.04,.004),"wood","#f7f3ea",[r*.8,0,a*.36]);n.in([0,.75,0],0,()=>bi(n,.24,"#7fa08c")),n.in([-.5,.75,.1],0,()=>tr(n,.15));for(let[r,a,o]of[[-.48,.68,Math.PI],[.48,.68,Math.PI],[-.48,-.68,0],[.48,-.68,0]])n.in([r,0,a],o,()=>F0(n,"#f7f3ea","#c65b46"));O0(n,1.85,1.6)}),n.in([7.72,0,2.2],0,()=>oa(n,{h:.9,r:.16,potc:"#ffffff"}))}},{w:8.8,d:5.9,h:3.3,front:3.6,mood:{sun:{from:[-1,.4,.3],color:"#ffb27a",power:5,size:.025},sky:{color:"#cfcdf5",power:1.2},key:{from:[.55,1,.9],color:"#fff0df",power:1.05},bounce:{floor:"#e8bf9c",top:"#dcdcff",power:.42},env:.6,exposure:.83,bloom:.6,warm:"#ffd2a0"},lampPower:1,slots:{proud:.04,desk:3.5,deco:[5.1,6.45],cabinet:7.12,arcade:8.2,sofa:{at:[1,0,3.35],turn:Math.PI/2,w:2.5},dog:[2.9,0,5.2],gym:{at:[7.3,0,4.6],turn:0},posters:[5.42,1.75,.76],rug:[2.7,0,3.4],spa:[7.55,-.14,7.85]},shell(n){sr(n,this.w,this.d,"marble","#f4ede2",{edge:"#d8c7ac"});for(let t=1;t*1.1<this.w;t++)n.add(S(.008,.002,this.d,5e-4,1),"matte","#cfc2ac",[t*1.1,-5e-4,this.d/2],void 0,1,{quiet:!0});for(let t=1;t*1.1<this.d;t++)n.add(S(this.w,.002,.008,5e-4,1),"matte","#cfc2ac",[this.w/2,-5e-4,t*1.1],void 0,1,{quiet:!0});zn(n,this.w,this.h,[],{color:"#f3ede3",cap:"#ffffff"}),tn(n,this.d,0,()=>zn(n,this.d,this.h,[[3.25,.03,4.3,2.95]],{color:"#f3ede3",cap:"#ffffff"})),tn(n,this.d-3.25,1.505,()=>{rr(n,4.3,2.95,"sea",{frameColor:"#e9e2d4",bars:[4,1],sill:!1,t:.05,bright:1.4,surface:"metal"});for(let t of[-1,1])n.in([t*2.1,1.55,.12],0,()=>E0(n,.5,3,"#ffffff",{folds:6}))}),n.in([3.5,0,0],0,()=>{for(let t=0;t<4;t++)n.add(S(.635,this.h-.01,.035,.008),"wood",De(dt.walnut,"#a5683a",t%2*.25),[-.96+t*.64,0,.018],void 0,1,{along:1,shift:t*.7});for(let t=0;t<3;t++)n.add(S(.008,this.h-.01,.04,.002),"gold","#d1a65a",[-.64+t*.64,0,.02]);for(let t of[-1,1])n.add(S(.012,this.h-.02,.012,.003,1),"glow","#ffd9a6",[t*1.29,0,.012]),n.halo([.8,this.h],"#ffcf98",.3,[t*1.36,this.h/2,.006])}),this.terrace(n)},terrace(n){let[t,e,i]=[this.w,this.d+.09,this.front],s=-.14,[r,a,o,l]=[2.9,e+2,4.3,1.9],c=(p,x,g,m)=>n.add(S(x-p,.1,m-g,.006),"boards","#d9a873",[(p+x)/2,s-.1,(g+m)/2],void 0,1,{along:0});c(-.15,t+.02,e,a-l/2),c(-.15,t+.02,a+l/2,e+i),c(-.15,r-o/2,a-l/2,a+l/2),c(r+o/2,t+.02,a-l/2,a+l/2),n.add(S(t+.17,.3,i,.012),"concrete","#e8dfcf",[t/2-.07,s-.4,e+i/2]),n.add(_t(gt(zt(o+.16,l+.16,.06),[zt(o,l,.04)]),.06,.012),"marble","#ffffff",[r,s-.012,a],[-Math.PI/2,0,0]);let d=zf(.5,256,(p,x)=>{p.fillStyle="#35b9cf",p.fillRect(0,0,x,x);let g=ye(3);for(let m=0;m<8;m++)for(let y=0;y<8;y++)p.fillStyle=`hsl(${187+g()*9} 62% ${50+g()*14}%)`,p.fillRect(m*32+1,y*32+1,30,30)});n.add(S(o,.01,l,.001,1),d,"#fff",[r,s-.09,a],void 0,1,{lay:!0});let h=se(512,256),f=h.getContext("2d");f.strokeStyle="#ffffff";let u=ye(9);for(let p=0;p<70;p++){f.lineWidth=u.in(1.5,4),f.globalAlpha=u.in(.25,.8),f.beginPath();let[x,g]=[u()*512,u()*256];f.moveTo(x,g),f.bezierCurveTo(x+u.in(-40,40),g+u.in(-24,24),x+u.in(-60,60),g+u.in(-34,34),x+u.in(-80,80),g+u.in(-44,44)),f.stroke()}n.pic(o,l,Le(h,{add:.42}),[r,s-.083,a],[-Math.PI/2,0,0]),n.add(S(o-.01,.004,l-.01,.001,1),"smoke","#8ff0ff",[r,s-.035,a],void 0,1,{quiet:!0});for(let p of[-1.4,0,1.4])n.halo(.9,"#7ff5ff",.4,[r+p,s-.03,a-l/2+.3],[-Math.PI/2,0,0]);for(let p of[-1,1])n.add(Rt([[r+o/2-.12,s-.1,a+p*.2],[r+o/2-.12,s+.42,a+p*.2],[r+o/2+.25,s+.42,a+p*.2],[r+o/2+.25,s-.02,a+p*.2]],.017,{soft:!1,seg:8}),"chrome","#e3e7ee");for(let p=0;p<9;p++)n.add(K(.035,.006,.035,.002,18),"glow","#ffdca8",[.4+p*1,s,e+i-.16])},dress(n,t,e){let i=this.d+.09,s=-.14;if(n.in([.35,s,i+.55],.3,()=>Tc(n,{h:3,seed:4,lean:.35})),n.in([.3,s,i+3.2],2.4,()=>Tc(n,{h:2.2,seed:9,lean:.3})),e("spa"))n.in([5.75,s,i+1.75],0,()=>qf(n,"#fbf8f1"));else for(let[r,a]of[[6.1,0],[7,0]])n.in([r,s,i+1.75],a,()=>qf(n,"#fbf8f1"));e("spa")||n.in([8.05,s,i+1.4],0,()=>Px(n,"#fbf8f1",t.accent)),n.in([3.6,s-.03,i+2.25],0,()=>{n.add(oe(.3,.095,46,12),"gloss","#ff7a5a",[0,.05,0]);for(let r=0;r<4;r++)n.add(Ht(Array.from({length:13},(a,o)=>[.3+Math.sin(o/12*jn)*.0975,-Math.cos(o/12*jn)*.0975]),8,1.2,.5),"gloss","#ffffff",[0,.05,0],r*(Math.PI/2))}),n.in(this.slots.rug,0,()=>Ei(n,3.3,3,(r,a,o)=>{r.fillStyle="#efe6d8",r.fillRect(0,0,a,o),r.fillStyle="#e0cfb4",r.beginPath(),r.ellipse(a*.35,o*.4,a*.3,o*.26,.5,0,7),r.fill(),r.fillStyle="#cfa57c",r.beginPath(),r.ellipse(a*.68,o*.66,a*.22,o*.2,-.4,0,7),r.fill()})),n.in([2.75,.018,3.35],0,()=>{n.add(_t(gt(zt(.95,1.3,.3,12)),.07,.02,3),"marble","#ffffff",[0,.36,0],[-Math.PI/2,0,0]),n.add(_t(gt(zt(.6,.95,.2,10)),.32,.012,3),"marble","#efe6d8",[0,.165,0],[-Math.PI/2,0,0]),n.in([.1,.395,.3],.3,()=>Pn(n,3,9,.28)),n.in([-.05,.395,-.3],0,()=>bi(n,.2,"#c98f62","#e6cf9f"))}),e("sofa")||(n.in([1.05,0,2.6],1.2,()=>ar(n,"#f6f1e8")),n.in([1.05,0,4.15],1.9,()=>ar(n,"#f6f1e8"))),n.in([.75,0,.75],0,()=>Cn(n,{h:2.2,r:.28,seed:7,n:14,big:.56,potc:"#ffffff"})),n.in([2.75,0,3.35],0,()=>O0(n,2.15,2.6,"#ffdcae",4.6)),n.in([(this.slots.deco[0]+this.slots.deco[1])/2,0,.02],0,()=>{let r=Dc(n,1.4,"#f6f1e8",!0);n.in([-.52,r,.21],0,()=>la(n,{h:.44,base:"#d1a65a",on:.8})),n.in([.5,r,.21],0,()=>bi(n,.2,"#c98f62"))}),e("trophies")||n.in([this.slots.cabinet,0,.02],0,()=>{n.add(S(.46,1,.4,.01),"marble","#ffffff",[0,0,.22]),n.in([0,1,.22],.5,()=>qx(n)),n.halo([.9,1.6],"#ffdcae",.3,[0,1.6,.004])}),e("arcade")||n.in([this.slots.arcade,0,.05],0,()=>Zf(n)),e("gym")||n.in([7.1,0,4.2],0,()=>{n.add(_t(gt(zt(2,.95,.47,14)),.06,.02,3),"marble","#ffffff",[0,.72,0],[-Math.PI/2,0,0]);for(let r of[-.5,.5])n.add(K(.2,.69,.14,.012,34),"gold","#d1a65a",[r,0,0]);n.in([0,.75,0],0,()=>bi(n,.26,"#ffffff","#e6cf9f"));for(let[r,a,o]of[[-.5,.72,Math.PI],[.5,.72,Math.PI],[-.5,-.72,0],[.5,-.72,0]])n.in([r,0,a],o,()=>F0(n,"#d9b48a","#ffffff"))}),n.in([8.45,0,2.3],0,()=>oa(n,{h:1,r:.18,potc:"#d1a65a"}))}}];function tu(n){let t=(e,i,s)=>{let r=Math.abs(e),a=et.egg(r,i-.09,s,.075,.09,.066);return a=et.or(a,et.egg(r,i-.215,s-.012,.066,.06,.06),.018),a=et.or(a,et.egg(r,i-.198,s-.062,.03,.024,.024),.012),a=et.or(a,et.egg(r-.048,i-.268,s-.005,.024,.024,.014),.008),a=et.or(a,et.cap(r,i,s,[.055,.14,.012],[.1,.075,.045],.026,.024),.012),et.or(a,et.cap(r,i,s,[.045,.03,.03],[.066,.026,.1],.03,.029),.012)};n.add(Xe("teddy",t,[-.14,-.01,-.08],[.14,.3,.14],.0125),"fur","#b9804a");for(let e of[-1,1])n.add(Wt(.0075,10),"gloss",qe,[e*.024,.228,.068]);n.add(Wt(.009,10),"gloss",qe,[0,.206,.086]),n.add(oe(.055,.009,26,6),"cloth","#d5503f",[0,.163,.006])}function Ix(n){n.add(ue(.005,.7,6),"wood",dt.pine,[0,-.2,0]),n.add(ue(.005,.7,6),"wood",dt.pine,[0,-.2,0],Math.PI/2),n.add(K(.002,.2),"matte","#fff",[0,-.2,0]);let t=(e,i,s,r,a,o)=>{n.add(K(.0014,s,.0014,2e-4,4),"matte","#ffffff",[e,-.2-s,i]),n.add(Wt(r,20),"matte",a,[e,-.2-s-r,i]),o&&n.add(oe(r*1.5,r*.13,34,6),"matte",o,[e,-.2-s-r,i],[.35,0,.25],[1,.3,1])};t(.33,0,.16,.055,"#e8b04a","#f6dba0"),t(-.33,0,.24,.045,"#d5603f"),t(0,.33,.12,.042,"#4a90d8"),t(0,-.33,.2,.034,"#8fce8a"),t(0,0,.3,.07,"#ffd34d")}function Lx(n){n.add(S(.36,.02,.22,.004),"satin",qe),n.add(S(.35,.03,.21,.003),"pile","#e9c98a",[0,.02,0]),n.add(S(.345,.17,.205,.002,1),"smoke","#6fd3f0",[0,.03,0],void 0,1,{quiet:!0}),n.add(S(.36,.23,.22,.002,1),"glass","#dff4ff",[0,.02,0],void 0,1,{quiet:!0}),n.add(S(.36,.024,.22,.005),"satin",qe,[0,.245,0]),n.add(S(.3,.004,.14,.001,1),"glow","#dff4ff",[0,.242,0]);for(let[t,e,i,s,r]of[[-.08,.13,.03,"#ff8a3c",1],[.06,.1,.05,"#ffc13d",-1],[.1,.16,-.02,"#ff8a3c",-1]])n.add(Wt(.02,12),"satin",s,[t,e,i],void 0,[1.4,.9,.55]),n.add(_t(gt([[0,0],[.024,.018],[.024,-.018]]),.004,.001),"satin",s,[t-r*.022,e,i],void 0,[-r,1,1]);for(let t of[-.13,-.11,0,.13])n.add(Dx(.1),"leaf","#4fae5f",[t,.045,-.05],[-1.35,t*9,0])}var Dx=n=>Ae((t,e)=>[(t-.5)*.02*Math.sin(Math.PI*Math.min(1,e+.1)),Math.sin(e*5)*.006,e*n],2,8);function Nx(n){let e="#f8f6f0";for(let i of[-1,0,1])n.add(S(.022,1.08,.32,.004),"satin",e,[i*(.68/2-.011),0,.17]);for(let i=0;i<4;i++)n.add(S(.68,.022,.32,.004),"satin",e,[0,.03+i*.345,.17]);n.add(S(.68,1.08,.01,.002),"satin","#dfeaf2",[0,0,.012]),["#ffc94d","#e8584a",null,"#4bb39a","#3f86d8",null].forEach((i,s)=>{let[r,a]=[s%2?.165:-.165,.052+Math.floor(s/2)*.345];i?(n.add(S(.29,.25,.27,.014),"cloth",i,[r,a,.185]),n.add(S(.09,.02,.008,.003),"leather","#8a5a34",[r,a+.17,.322])):s===2?n.in([r-.12,a,.15],0,()=>Ac(n,.24,9,{h:.27,d:.18})):n.in([r,a,.19],.4,()=>B0(n,"#e8584a"),1.5)}),n.in([-.17,1.087,.17],.3,()=>eu(n)),n.in([.17,1.087,.17],-.4,()=>B0(n,"#3f86d8"),1.5)}function B0(n,t){n.add(S(.07,.026,.13,.011,3),"gloss",t,[0,.012,0]),n.add(S(.058,.026,.06,.012,3),"gloss","#23324d",[0,.034,-.008]),n.add(S(.05,.006,.045,.002),"gloss",t,[0,.057,-.008]);for(let e of[-1,1])for(let i of[-.04,.042])n.add(K(.017,.014,.017,.004,16),"rubber",qe,[e*.034+.007,.017,i],[0,0,Math.PI/2])}function eu(n){n.add(S(.12,.12,.08,.012),"satin","#4aa3df",[0,.06,0]),n.add(S(.1,.08,.08,.014),"satin","#dfe5ee",[0,.19,0]);for(let t of[-1,1])n.add(K(.012,.006),"glow","#ffd34d",[t*.024,.234,.04],[Math.PI/2,0,0]),n.add(S(.03,.06,.05,.008),"satin","#33506e",[t*.034,0,0]),n.add(S(.026,.09,.03,.01),"satin","#dfe5ee",[t*.077,.085,0]);n.add(K(.003,.05),"metal","#aab0bd",[0,.27,0]),n.add(Wt(.01,10),"gloss","#e8584a",[0,.325,0])}function Ux(n){n.add(S(.8,.36,.42,.014),"wood",dt.birch,[0,.03,0]),n.add(S(.83,.03,.45,.01),"satin","#e8584a",[0,.38,-.2],[-1.05,0,0]),["#ffc94d","#3f86d8","#4bb39a"].forEach((t,e)=>n.add(K(.07,.006,.07,.002),"satin",t,[-.22+e*.22,.21,.212],[Math.PI/2,0,0])),n.in([-.2,.36,.02],.5,()=>tu(n),.8),n.add(Wt(.11,20),"satin","#ff8a3c",[.1,.42,0]),n.in([.28,.33,0],.4,()=>eu(n),.9)}function Fx(n){[["#e8584a",0,0,0],["#ffc94d",.11,0,.02],["#3f86d8",.05,.1,.01],["#4bb39a",-.16,0,.13],["#ffc94d",.02,0,.2]].forEach(([e,i,s,r],a)=>n.add(S(.1,.1,.1,.01),"wood",e,[i,s,r],a*.4))}function Ox(n){let t=Array.from({length:30},(i,s)=>{let r=s/30*jn;return[Math.cos(r)*.62*(1+.16*Math.sin(r*2)),Math.sin(r)*.42*(1+.22*Math.cos(r*3))]}),e=i=>t.map(([s,r],a)=>{let[o,l]=[t[(a+29)%30],t[(a+1)%30]],[c,d]=[l[0]-o[0],l[1]-o[1]],h=Math.hypot(c,d);return[s+d/h*i,r-c/h*i]});n.add(_t(gt(e(.095),[e(-.095).reverse()]),.016,.004),"satin","#3a4152",[0,.008,0],[-Math.PI/2,0,0]);for(let i of[.085,-.085])n.add(Rt(e(i).map(([s,r])=>[s,.018,-r]),.006,{closed:!0,seg:5,steps:80}),"satin",i>0?"#e8584a":"#ffffff");n.in([.55,.016,.24],2.6,()=>B0(n,"#ff8a3c"),1.15),n.in([-.5,.016,-.2],.5,()=>B0(n,"#3f86d8"),1.15),n.in([.02,0,0],.4,()=>n.add(S(.2,.1,.14,.01),"wood","#ffc94d"))}function Bx(n){n.add(S(.11,.022,.5,.01),"satin","#e8584a",[0,.075,0]);for(let t of[-.29,.31])n.add(K(.06,.03,.06,.01,24),"rubber","#23262f",[.015,.06,t],[0,0,Math.PI/2]);n.add(Rt([[0,.08,.27],[0,.16,.3],[0,.78,.24]],.014,{seg:8}),"metal","#cfd4de"),n.add(ue(.012,.36,8),"metal","#cfd4de",[0,.78,.24]);for(let t of[-1,1])n.add(ue(.018,.09,10),"rubber","#3f86d8",[t*.16,.78,.24])}function $f(n,t){for(let[e,i]of[[.6,.5],[1.9,.2],[-.6,.1],[.7,-.5],[2.2,1],[-.7,1.05]])n.add(Wt(t*.36,12),"satin",qe,[Math.sin(e)*Math.cos(i)*t*.72,t+Math.sin(i)*t*.72,Math.cos(e)*Math.cos(i)*t*.72],void 0,.98)}function kx(n){n.add(K(.17,.05,.15,.015),"satin",qe),n.add(K(.018,1.5),"satin",qe,[0,.04,0]),n.add(S(.58,.4,.02,.008),"satin","#f7f7f5",[0,1.42,.03]),n.add(_t(gt(zt(.2,.15,.004,1),[zt(.18,.13,.004,1)]),.004,.001),"satin","#e8584a",[0,1.56,.043]),n.add(oe(.12,.008,34,7),"satin","#ff7a3a",[0,1.48,.17]);for(let t=0;t<12;t++){let e=t/12*jn;n.add(Rt([[Math.cos(e)*.12,1.48,.17+Math.sin(e)*.12],[Math.cos(e+.4)*.085,1.36,.17+Math.sin(e+.4)*.085],[Math.cos(e)*.07,1.27,.17+Math.sin(e)*.07]],.0022,{seg:4}),"matte","#ffffff")}n.add(Wt(.115,22),"matte","#e07a35",[.3,.115,.22])}function zx(n){let t=se(128),e=t.getContext("2d");for(let s=0;s<8;s++)for(let r=0;r<8;r++)e.fillStyle=(s+r)%2?"#7a4a2c":"#f0dcb6",e.fillRect(s*16,r*16,16,16);n.add(S(.42,.025,.42,.005),"wood",dt.dark),n.pic(.38,.38,t,[0,.0265,0],[-Math.PI/2,0,0]);let i=ye(4);for(let s=0;s<12;s++)n.add(Ht([[0,0],[.014,0],[.007,.015],[.006,.03],[0,.03]],12,1),"satin",s%2?"#f7f1e2":"#2a1a12",[i.in(-3.5,3.5)*.0475,.027,i.in(-3.5,3.5)*.0475])}function Vx(n){n.add(Ht([[0,0],[.085,0],[.09,.01],[.075,.12],[.05,.15],[0,.155]],30,1),"chrome","#dfe3ea"),n.add(Wt(.013,10),"satin",qe,[0,.165,0]),n.add(Rt([[.07,.05,0],[.12,.09,0],[.135,.125,0]],.012,{seg:7}),"chrome","#dfe3ea"),n.add(Rt([[-.06,.14,0],[-.05,.22,0],[.04,.23,0],[.055,.145,0]],.009,{seg:7}),"satin",qe)}function ar(n,t){for(let e of[-1,1])for(let i of[-1,1])n.add(K(.016,.17,.024,.003,14),"wood",dt.walnut,[e*.27,0,i*.25],[i*.14,0,e*-.14]);n.add(Xe("armch",(e,i,s)=>{let r=Math.abs(e),a=et.box(r,i-.27,s,.7,.2,.68,.07),o=Math.max(Math.abs(Math.hypot(r,s*.96)-.36)-.055,s-.2,i-.62-Math.max(0,-s)*.62,.2-i);return a=et.or(a,o,.05),a},[-.46,.14,-.46],[.46,.92,.4],.024),"cloth",t),n.add(qt(.56,.14,.56,.3),"cloth",jt(t,.03),[0,.35,.05]),n.add(qt(.38,.13,.36,.5),"cloth","#fbf4e6",[0,.48,-.17],[Math.PI/2-.35,0,.1])}function Dc(n,t,e,i=!1){let r=i?"gloss":"wood";n.add(S(t,.72-.17,.42,.014),r,e,[0,.16,.21]);let a=3;for(let o=0;o<a;o++)n.add(S(t/a-.02,.72-.22,.016,.005),r,jt(e,i?-.02:.03),[(o-1)*(t/a)*.985,.185,.424],void 0,1,{shift:o*.4}),n.add(S(.09,.009,.014,.004),"gold","#d1a65a",[(o-1)*(t/a),.72-.085,.438]);for(let o of[-1,1])for(let l of[.06,.36])n.add(K(.011,.165,.016),"gold","#d1a65a",[o*(t/2-.1),0,l],[0,0,o*-.06]);return .72-.01}function Gx(n){n.add(S(.42,.09,.32,.01),"wood",dt.honey),n.add(K(.135,.012,.135,.003,44),"gloss","#17181d",[-.05,.09,0]);for(let t of[.06,.085,.11])n.add(oe(t,.001,44,5),"satin","#3a3e48",[-.05,.1025,0]);n.add(K(.042,.002),"satin","#e8584a",[-.05,.102,0]),n.add(Rt([[.15,.13,-.1],[.14,.125,.02],[.06,.112,.06]],.005,{seg:6}),"chrome","#dfe3ea"),n.add(K(.022,.04),"chrome","#dfe3ea",[.15,.09,-.1]);for(let t of[.06,.11])n.add(K(.012,.012),"gold","#d1a65a",[.17,.09,t])}function Zf(n){let t="#d1a65a";for(let i of[.24,.76])n.add(S(.6,.012,.36,.004),i>.5?"marble":"wood",i>.5?"#ffffff":dt.walnut,[0,i,.22]),n.add(Rt([[-.31,i+.05,.03],[.31,i+.05,.03],[.31,i+.05,.41],[-.31,i+.05,.41],[-.31,i+.05,.03]],.006,{soft:!1,seg:6}),"gold",t);for(let i of[-1,1])for(let s of[.03,.41])n.add(K(.009,.84),"gold",t,[i*.31,.05,s]),n.add(K(.032,.018,.032,.005,18),"rubber",qe,[i*.31+.009,.032,s],[0,0,Math.PI/2]);let e=(i,s,r,a,o=.24)=>{n.add(Ht([[0,0],[.033,0],[.036,.006],[.036,o*.58],...yn(.016,o*.62,.02,0,Math.PI/2,4),[.012,o*.75],[.012,o],[0,o]],22,.9),"gloss",a,[i,r,s]),n.add(K(.014,.022),"gold",t,[i,r+o-.004,s]),n.add(K(.0368,o*.26,.0368,.001),"matte","#f5ecd8",[i,r+o*.18,s])};e(-.2,.14,.772,"#2f6b4a",.28),e(-.1,.12,.772,"#b8642f"),e(.02,.15,.772,"#d8dfe8",.26);for(let i=0;i<3;i++)n.add(Ht([[0,0],[.028,0],[.032,.075],[.029,.075],[.026,.008],[0,.008]],20,.8),"gloss","#e9f3fa",[.12+i%2*.08,.772,.24+Math.floor(i/2)*.08]);e(-.15,.22,.252,"#7a2f3c"),e(-.05,.22,.252,"#2a3a6b"),n.in([.16,.252,.22],.2,()=>Pn(n,3,21,.18))}function Hx(n){n.add(S(1.1,1.12,.34,.008),"brick","#fff",[0,0,.17]),n.add(S(.72,3,.24,.008),"brick","#fff",[0,.02,.12]),n.add(S(1.1+.24,.1,.44,.014),"wood",dt.dark,[0,1.12,.22]),n.add(S(1.1+.12,.07,.62,.014),"concrete","#8f8a84",[0,0,.31]),n.add(_t(gt([[-.31,0],[.31,0],[.31,.42],...yn(0,.42,.31,0,Math.PI,12).slice(1)]),.012,0),"matte","#17110e",[0,.07,.342]);for(let[i,s,r]of[[-.05,.37,.12],[.08,.4,-.18]])n.add(ue(.035,.4,12),"wood","#6e4326",[i,.12,s],[0,r,0]);n.add(ue(.032,.34,12),"wood","#5b3420",[0,.18,.375],[0,.4,0]);let e=(i,s,r,a,o)=>n.add(Ae((l,c)=>[i+(l-.5)*r*Math.sin(Math.PI*Math.min(1,.18+c*.82))*(1-c*.35)+Math.sin(c*5+i*20)*.02*c,.16+c*s,o],6,12),"glow",a,void 0,void 0,1,{quiet:!0});e(0,.34,.26,"#ff6a1f",.356),e(-.1,.22,.16,"#ff8a2a",.36),e(.11,.24,.16,"#ff8a2a",.36),e(0,.2,.13,"#ffd36a",.366),n.halo([1.3,1.1],"#ff8a3a",.42,[0,.36,.4]),n.light("#ff9a4a",3.2,3.2,[0,.42,.75]),n.in([-.42,1.22,.2],0,()=>T0(n,{drop:.3,seed:6})),n.in([.42,1.22,.2],0,()=>Wx(n));for(let i of[.12,.2])n.add(K(.018,.16+i*.3),"matte","#fbf4e6",[i,1.22,.2]),n.add(Wt(.009,8),"glow","#ffd36a",[i,1.395+i*.3,.2],void 0,[.8,1.7,.8]);n.in([0,1.83,.24],0,()=>wn(n,.6,.6,jf.land(),{color:dt.dark,surface:"wood",mat:0})),n.in([.86,0,.3],0,()=>{n.add(Ht([[0,0],[.16,0],[.19,.24],[.178,.24],[.15,.02],[0,.02]],30,.9),"cloth","#b98a52");for(let[i,s,r]of[[-.06,0,.1],[.06,.03,-.12],[0,-.07,.05]])n.add(K(.045,.36,.043,.004,14),"wood","#8a5c38",[i,.04,s],[r,0,r])})}function Wx(n){n.add(_t(gt([[-.1,0],[.1,0],[.1,.13],...yn(0,.13,.1,0,Math.PI,12).slice(1)]),.08,.008),"wood",dt.walnut),n.in([0,.125,.041],0,()=>b0(n,.072,"#d1a65a"))}function Xx(n){n.add(S(1.5,.05,.78,.01),"boards","#c89058",[0,.68,0]);for(let t of[-1,1])n.add(S(1.5,.045,.28,.01),"boards","#c89058",[0,.4,t*.62]);for(let t of[-1,1]){for(let e of[-1,1])n.add(S(.07,.78,.07,.008),"wood","#a9743f",[t*.55,0,e*.46],[e*-.5,0,0],1,{along:1});n.add(S(.07,.06,1.4,.008),"wood","#a9743f",[t*.55,.35,0])}n.in([.25,.73,0],0,()=>tr(n,.13,"#ffffff")),n.add(Ht([[0,0],[.06,0],[.07,.12],[.05,.2],[.055,.23],[0,.23]],24,1),"gloss","#ffd34d",[-.15,.73,.05]);for(let[t,e]of[[-.45,.2],[-.4,-.2],[.55,.18]])n.add(K(.09,.01,.1,.004),"gloss","#ffffff",[t,.73,e])}function qx(n){let t=Array.from({length:40},(e,i)=>{let s=i/40*jn;return[Math.cos(s)*(.13+.05*Math.cos(3*s)),.27+Math.sin(2*s)*.13,Math.sin(s)*(.13+.05*Math.cos(3*s))]});n.add(S(.2,.05,.2,.01),"satin",qe),n.add(K(.012,.12),"gold","#d1a65a",[0,.04,0]),n.add(Rt(t,.034,{closed:!0,seg:12,steps:120}),"gold","#e3b45c")}var[Uc,nu,k0]=[new I,new te,new Gt];function iu(n,t){let[e,i]=[n.getAttribute("position"),n.getAttribute("normal")];n.computeBoundingBox();let s=n.boundingBox.getSize(Uc).toArray(),r=t??s.indexOf(Math.max(...s)),a=new Float32Array(e.count*2);for(let o=0;o<e.count;o++){let l=[Math.abs(i.getX(o)),Math.abs(i.getY(o)),Math.abs(i.getZ(o))],c=l[0]>l[1]&&l[0]>l[2]?0:l[1]>=l[2]?1:2,d=[0,1,2].filter(p=>p!==c),h=[e.getX(o),e.getY(o),e.getZ(o)],f=d.includes(r)?r:d[0],u=d.find(p=>p!==f);a[o*2]=h[f]+h[c]*.37,a[o*2+1]=h[u]}return a}var z0=class{constructor(){this.stack=[new Me],this.piles=new Map,this.lights=[],this.id=""}tag(t,e){let i=this.id;return this.id=t,e(this),this.id=i,this}get top(){return this.stack.at(-1)}in(t,e,i,s=1){return this.stack.push(this.top.clone().multiply(Mc(t,typeof e=="number"?[0,e,0]:e??void 0,s))),i(this),this.stack.pop(),this}add(t,e,i="#ffffff",s,r,a,o={}){let l=typeof e=="string"?sf(e):e,c=s||r||a?this.top.clone().multiply(Mc(s,typeof r=="number"?[0,r,0]:r,a)):this.top,d=this.id+"|"+l.uuid+(o.quiet?"q":"")+(o.sky?"s":""),h=this.piles.get(d);h||this.piles.set(d,h={id:this.id,mat:l,list:[],quiet:o.quiet,sky:o.sky});let f=o.lay?iu(t,o.along):o.keep||l.name==="picture"||l.name==="screen"||l.name==="halo"?null:iu(t,o.along);return h.list.push({shape:t,m:c.clone(),color:i,uv:f,shift:o.shift??0}),this}pic(t,e,i,s,r,a={}){return this.add(new oi(t,e),i.isMaterial?i:Le(i,a),"#ffffff",s,r,1,{keep:!0,quiet:!0})}halo(t,e,i,s,r){let[a,o]=Array.isArray(t)?t:[t,t],l=new oi(a,o);return this.add(l,Yx(),new Gt(e).multiplyScalar(i),s,r,1,{keep:!0,quiet:!0})}light(t,e,i,s){let r=new I(...s).applyMatrix4(this.top);return this.lights.push({id:this.id,color:t,power:e,reach:i,p:r}),this}done(){let t=new Un,e=new Map,i=s=>{if(!e.has(s)){let r=new Un;r.name=s,e.set(s,r),t.add(r)}return e.get(s)};for(let{id:s,mat:r,list:a,quiet:o,sky:l}of this.piles.values()){let c=new fn($x(a),r),d=Sc.has(r.name)||wc.has(r.name)||r.name==="screen"||r.name==="picture";c.castShadow=!d&&!o,c.receiveShadow=!Sc.has(r.name)&&!wc.has(r.name)&&r.name!=="screen",r.name==="halo"&&(c.renderOrder=3),(r.name==="glass"||r.name==="smoke")&&(c.renderOrder=2),l&&(c.userData.sky=!0),i(s).add(c)}for(let s of this.lights){let r=new Hr(s.color,s.power,s.reach,1.7);r.position.copy(s.p),i(s.id).add(r)}return t}},or=null;function Yx(){return or||(or=Le(rf(),{add:1}),or.vertexColors=!0),or}var su=()=>{or?.dispose(),or=null};function $x(n){let[t,e]=[0,0];for(let{shape:h}of n){let f=h.getAttribute("position").count;t+=f,e+=h.index?h.index.count:f}let[i,s,r,a]=[new Float32Array(t*3),new Float32Array(t*3),new Float32Array(t*2),new Float32Array(t*3)],o=t>65535?new Uint32Array(e):new Uint16Array(e),[l,c]=[0,0];for(let{shape:h,m:f,color:u,uv:p,shift:x}of n){let[g,m,y,A]=["position","normal","uv","color"].map(T=>h.getAttribute(T));nu.getNormalMatrix(f),k0.set(u);for(let T=0;T<g.count;T++){Uc.fromBufferAttribute(g,T).applyMatrix4(f).toArray(i,(l+T)*3),Uc.fromBufferAttribute(m,T).applyMatrix3(nu).normalize().toArray(s,(l+T)*3);let _=(l+T)*2;p?(r[_]=p[T*2]+x,r[_+1]=p[T*2+1]+x*.7):y&&(r[_]=y.getX(T),r[_+1]=y.getY(T));let E=(l+T)*3;a[E]=k0.r*(A?A.getX(T):1),a[E+1]=k0.g*(A?A.getY(T):1),a[E+2]=k0.b*(A?A.getZ(T):1)}let w=f.determinant()<0,R=h.index?h.index.count:g.count;for(let T=0;T<R;T+=3){let[_,E,O]=h.index?[h.index.getX(T),h.index.getX(T+1),h.index.getX(T+2)]:[T,T+1,T+2];o[c++]=_+l,o[c++]=(w?O:E)+l,o[c++]=(w?E:O)+l}l+=g.count}let d=new _n;return d.setAttribute("position",new ke(i,3)),d.setAttribute("normal",new ke(s,3)),d.setAttribute("uv",new ke(r,2)),d.setAttribute("color",new ke(a,3)),d.setIndex(new ke(o,1)),d}var ru="#14161c",In=Math.PI*2;function Zx(n,t){let e=se(256,360),i=e.getContext("2d"),s=(r,a)=>{let o=i.createLinearGradient(0,0,0,360);o.addColorStop(0,r),o.addColorStop(1,a),i.fillStyle=o,i.fillRect(0,0,256,360)};if(n===0){s(jt(t.accent,.06),jt(t.accent,-.2)),i.strokeStyle="rgba(255,255,255,.16)",i.lineWidth=16;for(let r=0;r<9;r++)i.beginPath(),i.moveTo(-60+r*60,380),i.lineTo(60+r*60,-20),i.stroke();t.img.crest?i.drawImage(t.img.crest,38,70,180,180):pa(i,128,160,78,"#ffffff"),Ce(i,"ALL IN",128,306,46,"#fff")}else if(n===1){s("#ffb45a","#e4483f"),i.fillStyle="#ffe9b0",i.beginPath(),i.arc(128,150,74,0,7),i.fill(),i.fillStyle="#2b1b36",i.save(),i.translate(128,158),i.rotate(-.42),i.beginPath(),i.moveTo(-74,14),i.lineTo(-66,-12),i.lineTo(-34,-16),i.lineTo(-14,-38),i.lineTo(26,-38),i.lineTo(46,-14),i.lineTo(74,-6),i.lineTo(76,16),i.fill();for(let r of[-44,44])i.beginPath(),i.arc(r,18,16,0,7),i.fill();i.restore(),i.beginPath(),i.moveTo(0,360),i.lineTo(0,290),i.lineTo(70,262),i.lineTo(150,300),i.lineTo(256,250),i.lineTo(256,360),i.fill(),Ce(i,"FLY",128,330,44,"#ffb45a")}else if(n===2){s("#f3ecdd","#e6dcc7"),i.strokeStyle="#26324f",i.lineWidth=6;for(let r=0;r<5;r++)i.beginPath(),i.ellipse(128,176,104-r*20,62-r*12,0,0,7),i.stroke();pa(i,128,82,30,"#e4583f"),Ce(i,"WORLDS",128,294,40,"#26324f"),i.fillStyle="#e4583f",i.fillRect(48,322,160,8)}else{s("#1c2a4e","#101a33");for(let r=0;r<6;r++)i.fillStyle=["#ff6a3a","#ffa63d","#ffd75c","#5ad1c8","#3f8fe8","#8b6cf0"][r],i.fillRect(28,70+r*24,200,13);pa(i,178,142,46,"#ffffff"),Ce(i,"BOOST",128,288,48,"#fff")}return e}function pa(n,t,e,i,s){n.save(),n.strokeStyle=s,n.lineWidth=Math.max(3,i*.1),n.beginPath(),n.arc(t,e,i,0,7),n.stroke(),n.beginPath();for(let r=0;r<6;r++){let a=r/6*In+.5,[o,l]=[t+Math.cos(a)*i*.42,e+Math.sin(a)*i*.42];n[r?"lineTo":"moveTo"](o,l)}n.closePath();for(let r=0;r<6;r++){let a=r/6*In+.5;n.moveTo(t+Math.cos(a)*i*.42,e+Math.sin(a)*i*.42),n.lineTo(t+Math.cos(a)*i,e+Math.sin(a)*i)}n.stroke(),n.restore()}function ou(n,t){let e=[[-.27,.13,.5,.7],[.26,.23,.4,.56],[.24,-.31,.32,.45],[-.3,-.42,.42,.3]],i=["#1c1f27","#f2ede2","#1c1f27","#c79a4e"];e.forEach(([s,r,a,o],l)=>{n.in([s,r,0],0,()=>{let c=Zx(l,t);if(l===3){let d=se(420,300),h=d.getContext("2d");h.fillStyle="#1c2a4e",h.fillRect(0,0,420,300);for(let f=0;f<6;f++)h.fillStyle=["#ff6a3a","#ffa63d","#ffd75c","#5ad1c8","#3f8fe8","#8b6cf0"][f],h.fillRect(40,48+f*24,340,13);pa(h,290,118,62,"#fff"),Ce(h,"BOOST",150,244,56,"#fff"),c=d}wn(n,a,o,c,{color:i[l],mat:l===1?.03:0,border:.018})})})}function lu(n,t,e=1){let i=(s,r=30,a=0)=>Array.from({length:r},(o,l)=>[a+Math.cos(l/r*In)*s,Math.sin(l/r*In)*s,.03]);n.in([0,0,0],0,()=>{ca(n,[{pts:i(.17),closed:!0}],t.accent);let s=Array.from({length:6},(r,a)=>[Math.cos(a/6*In+.5)*.075,Math.sin(a/6*In+.5)*.075,.03]);ca(n,[{pts:[...s,s[0]].map(r=>r)}],t.accent,.006);for(let r of s)ca(n,[{pts:[r,[r[0]*2.15,r[1]*2.15,.03]]}],t.accent,.006);for(let[r,a]of[[.11,.34],[0,.5],[-.11,.3]])ca(n,[{pts:[[-.24,r,.03],[-.24-a*.5,r+.015,.03],[-.24-a,r-.01,.03]]}],"#ff8a4a");for(let[r,a]of[[-.12,.13],[.13,-.12],[-.5,0]])n.add(ue(.004,.03,6),"satin","#cfd4de",[r,a,.014],Math.PI/2);n.halo([1.5,1.05],We(t.accent),.55,[.02,0,.004]),n.halo([1.05,.6],"#ff8a4a",.3,[-.46,0,.005])},e)}function cu(n,t=1.7,e,{color:i,level:s=0}={}){let r=i??Kn(e.accent,.44,.5),a=s>2?"leather":"cloth",o=.88;for(let h of[-1,1])for(let f of[-1,1])n.add(K(.022,.12,.028,.003,14),"wood",dt.walnut,[h*(t/2-.12),0,f*(o/2-.1)],[f*.08,0,h*-.08]);n.add(S(t-.06,.16,o-.06,.03,3),a,jt(r,-.05),[0,.11,0]);let l=t>2?3:2,c=(t-.34)/l;for(let h=0;h<l;h++){let f=-t/2+.17+c*(h+.5);n.add(qt(c-.008,.19,o-.24,.24),a,r,[f,.245,.09]),n.add(qt(c-.012,.19,.46,.38),a,jt(r,.02),[f,.61,-.25],[Math.PI/2-.22,0,0]),n.add(ue(.006,c-.09,6),a,jt(r,-.1),[f,.35,.405])}n.add(S(t-.1,.62,.16,.06,5),a,jt(r,-.02),[0,.17,-o/2+.09],[-.06,0,0]);for(let h of[-1,1])n.add(S(.18,.46,o-.02,.07,5),a,jt(r,-.01),[h*(t/2-.09),.13,0]);n.add(qt(.4,.15,.4,.6),"cloth","#f1c34f",[-t/2+.38,.47,-.05],[Math.PI/2-.4,.3,.2]),n.add(qt(.36,.14,.36,.6),"cloth","#f4eee2",[t/2-.36,.45,-.02],[Math.PI/2-.45,-.25,-.15]);let d=t/2-.09;n.add(Ae((h,f)=>{let u=f*2-1,[p,x]=Math.abs(u)<.32?[u*.32,.607]:[Math.sign(u)*(.104+.004*Math.sin(h*20)),.6-(Math.abs(u)-.32)*.5];return[d+p,x+.003*Math.sin(h*30),(h-.5)*.44+.08+.01*Math.sin(f*9)]},18,24),"sheet",De("#f3ead8",e.accent,.12))}var Fc=n=>{let t=parseInt(n.slice(1),16);return[t>>16,t>>8&255,t&255].map(e=>Math.pow(e/255,2.2))};function Jx(n){let t=(o,l,c)=>{let d=Math.abs(o),h=et.cap(d,l,c,[0,.13,-.075],[0,.29,.02],.1,.084);h=et.or(h,et.egg(d-.068,l-.1,c+.045,.062,.092,.1),.03),h=et.or(h,et.egg(d,l-.24,c-.045,.072,.095,.07),.04),h=et.or(h,et.cap(d,l,c,[0,.3,.03],[0,.4,.06],.07,.066),.03);let f=et.egg(d,l-.44,c-.068,.087,.079,.082);return f=et.or(f,et.egg(d-.045,l-.415,c-.085,.048,.044,.05),.03),f=et.or(f,et.cap(d,l,c,[0,.412,.13],[0,.406,.176],.038,.027),.028),f=et.or(f,et.cap(d,l,c,[.049,.494,.055],[.066,.568,.05],.031,.007),.012),h=et.or(h,f,.025),h=et.or(h,et.cap(d,l,c,[.047,.22,.06],[.05,.035,.092],.035,.0255),.022),h=et.or(h,et.egg(d-.051,l-.02,c-.108,.031,.022,.04),.012),h=et.or(h,et.cap(d,l,c,[.1,.028,-.02],[.105,.022,.065],.03,.026),.014),h=et.or(h,et.cap(o,l,c,[0,.1,-.16],[.01,.2,-.222],.034,.042),.02),h=et.or(h,et.cap(o,l,c,[.01,.2,-.222],[.02,.285,-.19],.042,.043),.02),h=et.or(h,et.cap(o,l,c,[.02,.285,-.19],[.025,.285,-.13],.043,.03),.02),h},[e,i,s]=[Fc("#e39a4c"),Fc("#fff3df"),Fc("#c57a35")],r=(o,l,c)=>{let d=Math.min(1,Math.max(0,(c-o)/(l-o)));return d*d*(3-2*d)},a=(o,l,c,d,h,f)=>{let u=Math.abs(o),p=0;p=Math.max(p,r(.03,.055,c-.02)*r(.075,.035,u)*r(.36,.31,l)*r(.1,.16,l)*r(-.1,.4,f)),p=Math.max(p,r(.115,.15,c)*r(.455,.43,l)*r(.36,.37,l)),p=Math.max(p,r(.445,.41,l)*r(.365,.385,l)*r(.05,.1,c)),p=Math.max(p,r(.05,.03,l)),p=Math.max(p,Math.max(0,1-Math.hypot((u-.034)/.014,(l-.482)/.011,(c-.13)/.03))>.1?1:0),p=Math.max(p,r(-.2,-.7,h)*.8*r(.06,.1,l)),p=Math.max(p,r(-.17,-.13,c)*r(.24,.27,l)*r(0,-.05,c));let x=r(.5,.53,l)*r(.2,.7,f);return e.map((m,y)=>m+(s[y]-m)*(r(.36,.25,l)*r(.02,-.12,c)*.7+.1)).map((m,y)=>(m+(i[y]-m)*p)*(1-x*.35))};return Xe(`dog${n}`,t,[-.15,-.01,-.28],[.15,.6,.22],n,a)}function du(n,t,{cell:e=.0085,bed:i=!0}={}){if(i){let s=Kn(t.accent,.4,.55);n.add(oe(.36,.085,46,12),"pile",s,[0,.085,0],void 0,[1,1,.86]),n.add(qt(.66,.1,.56,.4),"pile","#efe6d6",[0,.01,0])}n.in([0,i?.105:0,i?-.02:0],0,()=>{n.add(Jx(e),"fur");for(let s of[-1,1])n.add(Wt(.0115,14),"gloss","#17110d",[s*.0365,.452,.1385]),n.add(Wt(.0032,8),"dim","#ffffff",[s*.0365+.004,.4565,.1485]);n.add(Wt(.0135,12),"gloss","#1a1412",[0,.417,.2],void 0,[1.15,.85,.8]),n.add(Rt([[-.018,.394,.186],[-.008,.389,.198],[0,.394,.203],[.008,.389,.198],[.018,.394,.186]],.0022,{seg:5}),"matte","#4a2a1c"),n.add(qt(.02,.008,.028,.2,3),"gloss","#f0788a",[0,.376,.192],[.9,0,0]),n.add(oe(.079,.0095,34,8),"leather",t.accent,[0,.338,.042],[.42,0,0],[1,1,.98]),n.add(K(.014,.004,.014,.001,18),"gold","#e3b04e",[0,.29,.122],[Math.PI/2+.2,0,0])})}function hu(n,t){n.add(Ht([[0,0],[.1,0],[.085,.055],[.078,.055],[.07,.03],[0,.026]],30),"gloss",t.accent),n.add(K(.07,.014,.05),"matte","#8a5a34",[0,.026,0]),n.in([.2,.02,.05],.5,()=>{n.add(ue(.011,.1,10),"matte","#f3ead8");for(let e of[-1,1])for(let i of[-1,1])n.add(Wt(.0165,10),"matte","#f3ead8",[e*.052,0,i*.011])})}function fu(n,t){let i=[[-.36,0],[.33,0],[.33,.88],[.42,.96],[.4,1.02],[.15,1.1],[.05,1.5],[.24,1.56],[.24,1.78],[.18,1.82],[-.36,1.82]],s=se(256,512),r=s.getContext("2d");r.fillStyle=t.accent,r.fillRect(0,0,256,512),r.fillStyle="#ffd34d",r.beginPath(),r.moveTo(256,512),r.lineTo(256,250),r.lineTo(0,470),r.lineTo(0,512),r.fill(),r.fillStyle="#ff6a3a",r.beginPath(),r.moveTo(256,250),r.lineTo(256,200),r.lineTo(0,420),r.lineTo(0,470),r.fill(),pa(r,118,150,62,"#fff");let a=Le(s,{gloss:!0});for(let f of[-1,1]){n.add(_t(gt(i),.028,.008),"satin",jt(t.accent,-.16),[f*(.68/2-.014),0,0],[0,-Math.PI/2,0]);let u=_t(gt(i.map(([m,y])=>[m*.965,.03+y*.968])),.002,0),p=u.getAttribute("position"),x=new Float32Array(p.count*2);for(let m=0;m<p.count;m++)x[m*2]=(p.getX(m)+.38)/.8,x[m*2+1]=p.getY(m)/1.84;let g=js(Array.from(p.array),Array.from(u.getAttribute("normal").array),Array.from(x),Array.from({length:p.count},(m,y)=>y));n.add(g,a,"#fff",[f*(.68/2+.0012),0,0],[0,-Math.PI/2,0],1,{keep:!0})}let o=.68-.056,l=(f,u,p,x,g,m="satin")=>{let y=Math.hypot(p-f,x-u);n.add(S(o,.02,y,.003),m,g,[0,(f+p)/2-.01,(u+x)/2],[Math.atan2(-(p-f),x-u),0,0])};n.add(S(o,1.8,.36,.004),"satin","#171a22",[0,.01,-.17]),n.add(S(o,.86,.6,.004),"satin","#171a22",[0,.01,-.02]),n.add(S(o,.86,.02,.004),"satin","#1d212b",[0,.02,.3]),n.add(S(.3,.36,.014,.006),"metal","#5a5f6b",[0,.22,.312]);for(let f of[-1,1])n.add(S(.075,.1,.014,.004),"satin",ru,[f*.065,.42,.32]),n.add(S(.03,.045,.006,.002,1),"glow","#ff5a3a",[f*.065,.445,.329]);l(.9,.34,1,.41,jt(t.accent,-.1)),n.in([0,1.045,.275],[.31,0,0],()=>{n.add(S(o,.03,.27,.004),"gloss","#262b38",[0,-.03,0]);for(let[f,u]of[[-.2,"#ff4b43"],[.09,"#ffd34d"]]){n.add(K(.024,.006,.02,.002,20),"satin",ru,[f,0,.01]),n.add(K(.006,.075),"chrome","#dfe3ea",[f,0,.01],[.1,0,.1]),n.add(Wt(.021,16),"gloss",u,[f-.008,.088,.02]);for(let p=0;p<4;p++)n.add(K(.0135,.012,.0125,.004,18),"gloss",p%2?"#4bbf73":t.neon,[f+.07+p%2*.042,0,-.018+Math.floor(p/2)*.046])}}),n.in([0,1.3,.095],[-.245,0,0],()=>{n.add(S(o,.44,.02,.003),"gloss","#0c0e14",[0,-.21,-.012]),n.pic(.47,.35,t.img.screen?Le(t.img.screenAt(1.34),{lit:1.05}):se(4),[0,.005,0]),n.add(_t(gt(zt(.51,.39,.02),[zt(.468,.348,.012)]),.012,.003),"satin","#23283a",[0,.005,.002])});let c=se(512,160),d=c.getContext("2d"),h=d.createLinearGradient(0,0,512,0);h.addColorStop(0,"#ff5a3a"),h.addColorStop(.5,"#ffc13d"),h.addColorStop(1,"#ff5a3a"),d.fillStyle=h,d.fillRect(0,0,512,160),Ce(d,"TURBO GOAL",256,86,74,"#1a1030",{max:480}),n.pic(o-.02,.19,c,[0,1.67,.243],0,{lit:1.35}),n.add(S(o,.02,.24,.003),"satin","#171a22",[0,1.79,.11]),n.add(S(o,.02,.2,.003),"satin","#171a22",[0,1.535,.14]),n.add(S(o*.8,.006,.02,.002,1),"glow","#ffe2b0",[0,1.53,.16]),n.halo([1.1,.5],"#ffb54a",.28,[0,1.68,.26]),n.light("#7fc0ff",.45,1.4,[0,1.25,.5])}function uu(n,t){n.add(S(1.8,.022,1.5,.01),"rubber","#23262f"),n.add(S(1.7,.003,.03,.001,1),"satin",t.accent,[0,.022,.68]),n.add(S(1.7,.003,.03,.001,1),"satin",t.accent,[0,.022,-.68]);let e=(s,r,a)=>{n.add(Ht([[.026,-r/2],[s-.008,-r/2],[s,-r/2+.008],[s,r/2-.008],[s-.008,r/2],[s*.8,r/2],[s*.77,r/2-.007],[s*.4,r/2-.007],[s*.36,r/2],[.026,r/2]],34),"rubber",a,void 0,[0,0,-Math.PI/2])},i=.022;for(let s of[-1,1]){n.add(S(.06,1.2,.06,.006),"satin","#2c313d",[s*.52,i,-.42]),n.add(S(.06,.05,.62,.008),"satin","#2c313d",[s*.52,i,-.36]);for(let r=0;r<9;r++)n.add(K(.007,.003,.007,5e-4,10),"matte","#0c0d11",[s*.52,i+.35+r*.09,-.389],[Math.PI/2,0,0]);n.add(Rt([[s*.52,i+1,-.39],[s*.52,i+.98,-.33],[s*.52,i+1.03,-.3]],.013,{seg:7}),"metal",t.accent)}n.add(S(1.04,.05,.05,.008),"satin","#2c313d",[0,i+.16,-.44]),n.in([0,i+1.025,-.34],0,()=>{n.add(ue(.0145,1.72,14),"chrome","#d8dce4");for(let s of[-1,1])n.in([s*.66,0,0],0,()=>e(.225,.045,"#d8392f")),n.in([s*.705,0,0],0,()=>e(.19,.035,"#2f6fd8")),n.in([s*.74,0,0],0,()=>e(.14,.03,"#f0b732")),n.add(K(.026,.03,.026,.004,18),"chrome","#d8dce4",[s*.765,0,0],[0,0,Math.PI/2])}),n.add(qt(.3,.085,1,.1),"leather",t.accent,[0,i+.4,.1]),n.add(S(.07,.05,1,.008),"satin","#2c313d",[0,i+.36,.1]);for(let s of[-.3,.5])n.add(S(.06,.36,.06,.006),"satin","#2c313d",[0,i,s]),n.add(S(.44,.045,.06,.008),"satin","#2c313d",[0,i,s]);for(let[s,r,a,o]of[[.66,.3,.085,"#f0b732"],[.68,.55,.07,"#d8392f"]])n.add(Ht([[0,0],[a*.6,0],[a,a*.8],[a*.7,a*1.55],[0,a*1.75]],26,1.3),"satin",o,[s,i,r]),n.add(Rt([[s-a*.62,i+a*1.35,r],[s-a*.62,i+a*2.25,r],[s+a*.62,i+a*2.25,r],[s+a*.62,i+a*1.35,r]],.012,{soft:!1,seg:8}),"metal","#40454f");n.in([-.62,i,.3],1.2,()=>{for(let s of[0,1])n.in([0,.052,s*.17],0,()=>{n.add(ue(.013,.2,10),"chrome","#d8dce4");for(let r of[-1,1])n.add(K(.052,.07,.052,.01,6),"rubber","#2b2f3a",[r*.1-.035,0,0],[0,0,-Math.PI/2])})}),n.add(Ht([[0,0],[.036,0],[.038,.01],[.038,.15],[.02,.18],[.02,.2],[0,.2]],20,.9),"gloss",t.neon,[-.72,i,-.1])}function pu(n,t,e,i=!1){let s=i?56:22;if(t==="others"){n.add(S(.13,.03,.085,.006),"wood",dt.dark),n.add(S(.105,.012,.012,.002),"gold","#d8a94a",[0,.009,.0425]),n.add(_t(gt([[-.045,0],[.045,0],[.056,.13],[.018,.21],[-.035,.16]]),.026,.006),"chrome","#cd8f5e",[0,.03,0]),n.add(_t(gt([[-.03,.03],[.03,.03],[.038,.115],[.012,.165],[-.022,.132]]),.03,.003),"gold","#f0b98a",[0,.032,0]);return}if(t==="regionals"){n.add(K(.06,.045,.054,.006,s),"satin","#1a1d26"),n.add(K(.05,.012,.045,.004,s),"metal","#d5dae4",[0,.045,0]),n.add(Ht([[0,.055],[.014,.055],[.011,.085],[.02,.1],[.011,.112],[.03,.135],[.062,.17],[.075,.215],[.08,.255],[.084,.262],[.078,.262],[.072,.215],[.04,.155],[0,.14]],s,.9),"chrome","#e4e8f0");for(let a of[-1,1])n.add(Rt([[a*.076,.245,0],[a*.112,.25,0],[a*.12,.2,0],[a*.09,.165,0],[a*.056,.165,0]],.0065,{seg:8}),"chrome","#e4e8f0");n.add(_t(gt(Kx(.022,.01)),.006,.002),"gold","#f1c04e",[0,.205,.0745],[-.18,0,0]);return}if(t==="majors"){n.add(K(.062,.04,.056,.006,s),"satin","#12141b"),n.add(K(.048,.014,.04,.004,s),"chrome",e.accent,[0,.04,0]);for(let a=0;a<3;a++)n.in([0,.052,0],a/3*In+.5,()=>{n.add(au([[.028,0],[.018,.06],[.05,.13],[.074,.19],[.05,.285]],[.02,.022,.036,.034,.003],.01),"chrome",De(e.accent,"#dfe8ff",.45))});n.add(Wt(.045,i?30:16),"gold","#f3c04c",[0,.2,0]),n.add(oe(.046,.003,s,6),"chrome","#fff1c8",[0,.2,0],[.4,0,.3]);return}n.add(K(.07,.022,.066,.005,s),"satin","#12141b"),n.add(K(.058,.03,.05,.005,s),"satin","#1c2030",[0,.022,0]),n.add(oe(.054,.004,s,6),"gold","#ffd36a",[0,.052,0]),n.add(Ht([[0,.052],[.032,.052],[.018,.075],[.014,.1],[0,.1]],s,1),"gold","#f5bf45");for(let a=0;a<4;a++)n.in([0,.07,0],a/4*In+.4,()=>n.add(au([[.012,0],[.032,.05],[.074,.12],[.086,.19],[.06,.262]],[.018,.018,.026,.028,.01],.011),"gold",a%2?"#ffd062":"#eeae33"));n.add(Wt(.066,i?36:18),"gold","#ffe0a0",[0,.265,0]);let r=Rt(Array.from({length:24},(a,o)=>[Math.cos(o/24*In)*.0665,0,Math.sin(o/24*In)*.0665]),.0028,{closed:!0,seg:6});for(let a of[[0,0,0],[1.05,0,0],[-1.05,0,0],[0,0,Math.PI/2]])n.add(r,"gold","#a8741c",[0,.265,0],a)}function Kx(n,t,e=5){return Array.from({length:e*2},(i,s)=>[Math.sin(s/e*Math.PI)*(s%2?t:n),Math.cos(s/e*Math.PI)*(s%2?t:n)])}function au(n,t,e){let s=(r,a)=>{let o=a*(r.length-1),l=Math.min(r.length-2,Math.floor(o)),c=o-l,d=f=>r[Math.min(r.length-1,Math.max(0,f))],h=(f,u,p,x)=>.5*(2*u+(p-f)*c+(2*f-5*u+4*p-x)*c*c+(3*u-f-3*p+x)*c*c*c);return typeof r[0]=="number"?h(d(l-1),d(l),d(l+1),d(l+2)):[0,1].map(f=>h(d(l-1)[f],d(l)[f],d(l+1)[f],d(l+2)[f]))};return Ae((r,a)=>{let[o,l]=s(n,a),c=Math.max(.001,s(t,a)),d=r*In,h=e*(1-a*.55);return[o+Math.cos(d)*h*.5,l,Math.sin(d)*c*.5]},14,16)}var mu=(n,t)=>{let e=[];for(let i of["worlds","majors","regionals","others"])for(let s=0;s<(n[i]??0)&&e.length<t;s++)e.push(i);return e};function gu(n,t,e){let[i,s,r]=[.95,2.02,.38],a=dt.dark;n.in([0,0,r/2],0,()=>{n.add(S(i,.46,r,.008),"wood",a);for(let h of[-1,1])n.add(S(i/2-.02,.38,.016,.006),"wood",jt(a,.04),[h*(i/4),.05,r/2+.002]),n.add(S(.012,.12,.016,.004),"gold","#d8a94a",[h*.035,.2,r/2+.018]),n.add(S(.03,s-.5,r,.004),"wood",a,[h*(i/2-.015),.46,0]);n.add(S(i+.03,.05,r+.03,.01),"wood",a,[0,s-.05,0]),n.add(S(i-.04,s-.5,.012,.002),"satin","#1a2036",[0,.46,-r/2+.008]),n.halo([i*.95,1.5],"#ffcf8a",.4,[0,1.25,-r/2+.018]),n.add(S(i-.07,.008,.012,.002,1),"glow","#ffdfae",[0,s-.062,r/2-.04]);let o=mu(e,11),l=[[.47,3],[.985,4],[1.47,4]],c=[1,2,0],d=0;for(let h of c){let[f,u]=l[h];h&&n.add(S(i-.06,.01,r-.06,.002,1),"glass","#dff0ff",[0,f-.011,0]),h&&n.add(S(i-.06,.005,.005,.001,1),"glow","#ffdfae",[0,f-.018,r/2-.05]);let p=o.slice(d,d+u);d+=u;let x=p[0]==="worlds"?1.45:p[0]==="majors"?1.4:1.25;if(p.forEach((g,m)=>n.in([(m-(p.length-1)/2)*((i-.12)/Math.max(p.length,3)),f,.02],0,()=>pu(n,g,t),Math.min(x,p.length>3?1.1:1.45))),!p.length)for(let g of[-.22,.22])n.add(K(.07,.03,.065,.004),"satin","#2a3252",[g,f,0])}n.add(S(i-.06,s-.53,.006,.001,1),"glass","#dff0ff",[0,.47,r/2-.004],void 0,1,{quiet:!0}),n.add(S(.012,s-.53,.012,.002),"gold","#d8a94a",[0,.47,r/2-.002]),n.light("#ffd9a0",1.1,2,[0,1.3,.4])})}function _u(n,t,e,i,s=5){let r=mu(i,s);return r.forEach((a,o)=>n.in([(o-(r.length-1)/2)*Math.min(.24,t/r.length),0,0],0,()=>pu(n,a,e),a==="worlds"?1.25:1.1)),r.length}function xu(n,t){let[e,i]=[.88,.78];for(let r=0;r<40;r++){let a=r/40*In;n.add(S(.128,i-.06,.03,.006),"wood",De(dt.honey,dt.walnut,r*7%5/8),[Math.sin(a)*e,.02,Math.cos(a)*e],a,1,{along:1,shift:r*.13})}for(let r of[.16,.56])n.add(oe(e+.02,.011,60,7),"metal","#40454f",[0,r,0]);n.add(Ht([[e+.05,i-.03],...yn(e-.03,i-.01,.085,0,Math.PI,9),[e-.12,i-.02],[e-.13,i-.14]],64,1),"gloss","#f3f4f6"),n.add(Ht([[0,.2],[e-.2,.2],[e-.12,i-.08]],50,1),"satin","#dfe9ee"),n.add(K(e-.12,.01,e-.12,.001,60),"water","#39c5cf",[0,i-.12,0]),n.add(K(e-.13,.002,e-.13,5e-4,60),"dim","#1f9aa8",[0,i-.109,0],void 0,1,{quiet:!0});let s=ye(5);for(let r=0;r<90;r++){let a=s.in(0,In),o=Math.sqrt(s())*(e-.18),l=s.in(.008,.026);n.add(Wt(l,8),"satin","#f4feff",[Math.cos(a)*o,i-.107,Math.sin(a)*o],void 0,[1,.55,1])}for(let r=0;r<6;r++)n.halo(.3,t.neon,.7,[Math.cos(r)*.5,i-.1,Math.sin(r)*.5],[-Math.PI/2,0,0]);n.in([.25,0,e+.27],0,()=>{n.add(S(.7,.2,.42,.012),"wood",dt.honey),n.add(S(.7,.4,.21,.012),"wood",dt.honey,[0,0,-.105]);for(let r=0;r<3;r++)n.add(qt(.3,.055,.17,.1),"pile",r===1?t.accent:"#fbfaf6",[-.12,.4+r*.05,-.1])});for(let r of[-.08,.05])n.add(Ht([[0,0],[.026,0],[.024,.004],[.004,.008],[.004,.06],[.026,.09],[.03,.13],[.028,.13],[.022,.09],[0,.07]],20,1),"gloss","#f2d9a0",[r-.55,i+.05,.64])}var yu=21,jx="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",Qx={blending:Ro,blendSrc:rs,blendDst:rs,blendSrcAlpha:rs,blendDstAlpha:rs},V0=(n,t,e={blending:wi})=>new On({vertexShader:jx,fragmentShader:`varying vec2 v;
${n}`,uniforms:t,depthTest:!1,depthWrite:!1,transparent:!0,...e}),lr=(n,t)=>{let[e,i]=[1,0];for(let s=n;s>0;s=Math.floor(s/t))i+=(e/=t)*(s%t);return i};function ty(n,t){let e=new Ns,i=(a,o,l,c,d,h)=>{let f=new fn(new $n(a,o,l),new En({color:new Gt(d).multiplyScalar(h),side:sn}));h!==void 0&&c&&f.position.set(...c),f.material.side=c?0:sn,e.add(f)};i(20,12,20,null,t.air??"#8b8f9c",.55),i(9,.2,5,[2,5.8,1],"#ffffff",5),i(.2,5,5,[9.8,1,3],t.warm??"#ffe2bd",5),i(6,4,.2,[-3,1.5,9.8],"#dfe8ff",3.6),i(1.4,7,.2,[4.5,.5,9.8],"#ffffff",4.5),i(8,.5,.2,[0,-2.4,9.8],"#ffffff",1.6),i(.2,4,7,[-9.8,1,0],t.cool??"#a9c4ff",4),i(20,.2,20,[0,-5.9,0],t.floor??"#6b5a4c",.6);let s=new Zs(n),r=s.fromScene(e,.03);return s.dispose(),e.traverse(a=>(a.geometry?.dispose(),a.material?.dispose())),r}var G0=class{constructor(t,{lite:e=!1,samples:i,keep:s=!1}={}){this.lite=e,this.renderer=new x0({canvas:t,alpha:!0,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:s,powerPreference:"high-performance"});let r=this.renderer;r.setClearColor(0,0),r.shadowMap.enabled=!0,r.shadowMap.type=is,r.shadowMap.autoUpdate=!0,r.autoClear=!1,nf(Math.min(e?4:8,r.capabilities.getMaxAnisotropy())),this.samples=i??(e?20:48),this.scene=new Ns,this.camera=new hn(yu,1,1,90);let a=e?1024:2048;[this.sun,this.sky]=[0,1].map(()=>{let d=new Wr("#fff",1);return d.castShadow=!0,d.shadow.mapSize.set(a,a),d.shadow.bias=-6e-4,d.shadow.normalBias=.016,this.scene.add(d,d.target),d}),this.fill=new Gs("#fff","#fff",0),this.scene.add(this.fill),this.bounce=new Gs("#fff","#fff",0),this.scene.add(this.bounce),this.roof=new fn(new $n(1,.1,1),new En({colorWrite:!1,depthWrite:!1})),this.roof.castShadow=!0,this.roof.visible=!1;let o=this.roof.geometry.index.count;this.roof.onBeforeShadow=(d,h,f,u,p)=>p.setDrawRange(0,u===this.sun.shadow.camera?o:0),this.scene.add(this.roof);let l=r.extensions.has("EXT_color_buffer_float")&&r.extensions.has("EXT_float_blend")&&r.extensions.has("OES_texture_float_linear"),c=(d,h,f)=>new gn(4,4,{type:d,samples:h,depthBuffer:f,minFilter:nn,magFilter:nn,generateMipmaps:!1});this.shot=c(un,0,!0),this.live=c(un,e?2:4,!0),this.sum=c(l?Sn:un,0,!1),this.blur=[0,1,2,3].map(()=>c(un,0,!1)),this.quad=new fn(new oi(2,2)),this.quad.frustumCulled=!1,this.flat=new ns(-1,1,1,-1,0,1),this.passes={add:V0(`uniform sampler2D t; uniform vec2 px; float top(vec4 c){ return max(c.r, max(c.g, c.b)); } bool bad(vec4 c){ return isnan(c.r + c.g + c.b) || isinf(c.r + c.g + c.b); }
        void main(){ vec4 c = texture2D(t, v); vec4 s = vec4(0.); float m = 0.; float n = 0.;
          for (int i = 0; i < 4; i++) { vec2 d = i < 2 ? vec2(float(i) * 2. - 1., 0.) : vec2(0., float(i) * 2. - 5.); vec4 q = texture2D(t, v + d * px); if (bad(q)) continue; s += q; n += 1.; m = max(m, top(q)); }
          if (bad(c) || top(c) > m * 3. + .25) c = s / max(n, 1.);
          gl_FragColor = vec4(min(c.rgb, vec3(14.)), min(c.a, 1.)); }`,{t:{value:null},px:{value:new ct}},Qx),bright:V0("uniform sampler2D t; uniform sampler2D o; uniform float n; uniform float k; uniform vec2 px; void main(){ vec3 s = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.) * px; vec3 c = mix(texture2D(o, v + d).rgb, texture2D(t, v + d).rgb / n, k); float l = max(c.r, max(c.g, c.b)); s += min(c, vec3(6.)) * smoothstep(1.1, 2.4, l); } gl_FragColor = vec4(s / 4., 1.); }",{t:{value:null},o:{value:null},n:{value:1},k:{value:1},px:{value:new ct}}),blur:V0("uniform sampler2D t; uniform vec2 d; void main(){ vec3 s = texture2D(t, v).rgb * .227; s += (texture2D(t, v + d * 1.385).rgb + texture2D(t, v - d * 1.385).rgb) * .316; s += (texture2D(t, v + d * 3.231).rgb + texture2D(t, v - d * 3.231).rgb) * .0703; gl_FragColor = vec4(s, 1.); }",{t:{value:null},d:{value:new ct}}),out:V0(`uniform sampler2D t; uniform sampler2D o; uniform sampler2D b0; uniform sampler2D b1; uniform float n; uniform float k; uniform float e; uniform float g;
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
          gl_FragColor = vec4(srgb(h) * oa, oa); }`,{t:{value:null},o:{value:null},b0:{value:null},b1:{value:null},n:{value:1},k:{value:1},e:{value:1},g:{value:1}})},this.n=0,this.bounds={c:new I,r:5}}setMood(t){this.mood=t,this.env?.dispose(),this.env=ty(this.renderer,t),this.scene.environment=this.env.texture,this.scene.environmentIntensity=t.env??.5,this.sun.color.set(t.sun.color),this.bounce.color.set(t.bounce?.top??"#ffffff"),this.bounce.groundColor.set(t.bounce?.floor??"#d8b48f"),this.bounce.intensity=t.bounce?.power??.35,this.n=0}setBounds(t){t.getCenter(this.bounds.c),this.bounds.r=t.getSize(new I).length()/2+.3,this.n=0}setRoof(t,e,i){this.roof.visible=t>0,t>0&&(this.roof.scale.set(t+.6,1,e+.2),this.roof.position.set(t/2-.3,i+.06,e/2-.3))}size(t,e,i){this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1);let[s,r]=[Math.max(2,Math.floor(t*i)),Math.max(2,Math.floor(e*i))];this.px=[s,r];for(let a of[this.shot,this.live,this.sum])a.setSize(s,r);this.blur.forEach((a,o)=>a.setSize(Math.max(2,s>>(o<2?2:4)),Math.max(2,r>>(o<2?2:4)))),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.n=0}aim(t,e,i){let{c:s,r}=this.bounds;t.position.copy(s).addScaledVector(e,r*2),t.target.position.copy(s),t.target.updateMatrixWorld(),t.updateMatrixWorld(),t.intensity=i;let a=t.shadow.camera;a.right!==r&&(Object.assign(a,{left:-r,right:r,top:r,bottom:-r,near:r*.5,far:r*3.4}),a.updateProjectionMatrix())}spread(t,e,i,s){let r=Math.abs(t.y)>.9?new I(1,0,0):new I(0,1,0),a=new I().crossVectors(t,r).normalize(),o=new I().crossVectors(t,a),[l,c]=[Math.sqrt(i)*Math.tan(e),s*Math.PI*2];return t.clone().addScaledVector(a,l*Math.cos(c)).addScaledVector(o,l*Math.sin(c)).normalize()}draw(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.quad,this.flat)}move(){let t=this.mood,e=new I(...t.key.from).normalize();this.aim(this.sun,new I(...t.sun.from).normalize(),t.sun.power),this.sky.color.set(t.key.color),this.aim(this.sky,e,t.key.power);for(let i of[this.sun,this.sky])i.shadow.radius=4;this.fill.color.set(t.sky.color),this.fill.groundColor.set(t.bounce?.floor??"#d8b48f"),this.fill.intensity=t.sky.power*.62,this.camera.clearViewOffset(),this.renderer.setRenderTarget(this.live),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.n=0,this.show()}look(){if(this.n>=this.samples)return!1;let t=this.mood,e=this.n+1;this.n===0&&(this.renderer.setRenderTarget(this.sum),this.renderer.clear()),this.aim(this.sun,this.spread(new I(...t.sun.from).normalize(),t.sun.size??.035,lr(e,2),lr(e,3)),t.sun.power);let[i,s]=[lr(e,5),lr(e,7)];if(e%3===0)this.sky.color.set(t.key.color),this.aim(this.sky,this.spread(new I(...t.key.from).normalize(),.42,i,s),t.key.power*3);else{let r=.06+.94*i,a=Math.sqrt(1-r*r);this.sky.color.set(t.sky.color),this.aim(this.sky,new I(a*Math.cos(s*6.2832),r,a*Math.sin(s*6.2832)),t.sky.power*1.5)}for(let r of[this.sun,this.sky])r.shadow.radius=1.2;return this.fill.intensity=0,this.camera.setViewOffset(this.px[0],this.px[1],lr(e,11)-.5,lr(e,13)-.5,this.px[0],this.px[1]),this.renderer.setRenderTarget(this.shot),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.camera.clearViewOffset(),this.passes.add.uniforms.t.value=this.shot.texture,this.passes.add.uniforms.px.value.set(1/this.px[0],1/this.px[1]),this.draw(this.passes.add,this.sum),this.n=e,e<this.samples}show(){let t=Math.min(1,this.n/Math.min(18,this.samples)),e=this.n?t*t*(3-2*t):0,i=Math.max(1,this.n),{bright:s,blur:r,out:a}=this.passes,[o,l]=this.px;Object.assign(s.uniforms,{t:{value:this.sum.texture},o:{value:this.live.texture},n:{value:i},k:{value:e}}),s.uniforms.px.value.set(1/o,1/l),this.draw(s,this.blur[0]);let c=(p,x,g,m)=>{r.uniforms.t.value=p.texture,r.uniforms.d.value.set(g,m),this.draw(r,x)},[d,h,f,u]=this.blur;c(d,h,1/d.width,0),c(h,d,0,1/d.height),c(d,u,1.2/d.width,0),c(u,f,0,1.2/f.height),c(f,u,1.6/f.width,0),c(u,f,0,1.6/f.height),Object.assign(a.uniforms,{t:{value:this.sum.texture},o:{value:this.live.texture},b0:{value:d.texture},b1:{value:f.texture},n:{value:i},k:{value:e},e:{value:this.mood.exposure??1},g:{value:this.mood.bloom??.5}}),this.draw(a,null)}fit(t,e,i,s=.92,r=[0,0]){let a=this.camera.clone();a.clearViewOffset();let o=new I;for(let d of t)o.addScaledVector(d,1/t.length);let l={at:o,dist:20,az:e,el:i},c=new I;for(let d=0;d<14;d++){vu(a,l);let[h,f,u,p]=[9,-9,9,-9];for(let y of t)c.copy(y).project(a),[h,f,u,p]=[Math.min(h,c.x),Math.max(f,c.x),Math.min(u,c.y),Math.max(p,c.y)];let x=Math.tan(yu*Math.PI/360)*l.dist,[g,m]=[new I().setFromMatrixColumn(a.matrixWorld,0),new I().setFromMatrixColumn(a.matrixWorld,1)];o.addScaledVector(g,((h+f)/2-r[0])*x*a.aspect).addScaledVector(m,((u+p)/2-r[1])*x),l.dist=Math.max(.6,l.dist*Math.max((f-h)/2,(p-u)/2)/s)}return l}setView(t){vu(this.camera,t),this.camera.near=Math.max(.1,t.dist-this.bounds.r*2.4),this.camera.far=t.dist+this.bounds.r*2.6,this.camera.updateProjectionMatrix()}dispose(){for(let t of[this.shot,this.live,this.sum,...this.blur,this.env])t?.dispose();for(let t of Object.values(this.passes))t.dispose();this.sun.shadow.dispose(),this.sky.shadow.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}};function vu(n,{at:t,dist:e,az:i,el:s}){n.position.set(t.x+e*Math.cos(s)*Math.sin(i),t.y+e*Math.sin(s),t.z+e*Math.cos(s)*Math.cos(i)),n.lookAt(t),n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert()}var Oc=[];for(let n of[-1,0,1])for(let t of[-1,0,1])for(let e of[-1,0,1])(n||t||e)&&Oc.push(new I(n,t,e).normalize());function Mu(n){let t=Oc.map(()=>({d:-1/0,p:new I})),e=new I;return n.updateMatrixWorld(!0),n.traverse(i=>{if(!i.isMesh||i.material.name==="halo")return;let s=i.geometry.getAttribute("position"),r=Math.max(1,Math.floor(s.count/6e4));for(let a=0;a<s.count;a+=r)e.fromBufferAttribute(s,a).applyMatrix4(i.matrixWorld),Oc.forEach((o,l)=>{let c=e.dot(o);c>t[l].d&&(t[l].d=c,t[l].p.copy(e))})}),t.filter(i=>i.d>-1/0).map(i=>i.p)}var Bc=n=>{let t=new Fn;for(let e of n)t.expandByObject(e);return t};var Qn="#14161c",kc=Math.PI*2;function wu(n,t,e,{rim:i="#d6dae2",spokes:s=5,gold:r=!1}={}){n.in([0,0,0],[0,0,-Math.PI/2],()=>{n.add(Ht([[t*.66,-e/2],[t*.9,-e/2],...yn(t-.03,-e/2+.03,.03,-Math.PI/2,0,4),...yn(t-.03,e/2-.03,.03,0,Math.PI/2,4),[t*.68,e/2],[t*.66,e/2-.015]],40,.8),"rubber","#1b1d23"),n.add(Ht([[0,e*.1],[t*.6,e*.1],[t*.64,e/2-.02],[t*.68,e/2+.002],[t*.7,e/2-.004]],40,.6),"metal",jt(i,-.28));for(let a=0;a<s;a++)n.in([0,0,0],a/s*kc,()=>{n.add(_t(gt([[.02,-t*.1],[t*.65,-t*.055],[t*.65,t*.055],[.02,t*.1]]),.024,.006),r?"gold":"metal",i,[0,e*.36,0],[Math.PI/2,0,0])});n.add(K(t*.16,.03,t*.13,.006,20),"metal",i,[0,e*.34,0]),n.add(oe(t*.67,.008,44,6),r?"gold":"metal",i,[0,e/2-.002,0])})}var Tu=(n,t,e)=>{let i=(l,c)=>1/Math.hypot(l,c),s=(e-.86+(t-.86)*1.05)*i(1,1.05),r=(-e-1.66+(t-.86)*.42)*i(1,.42),a=(Math.abs(n)-.765+(t-.86)*.3)*i(1,.3),o=et.and(s,r,.1);return o=et.and(o,a,.14),o=et.and(o,t-1.47+e*e*.028+n*n*.06,.16),Math.max(o,.6-t)},ey=(n,t,e)=>{let i=Math.abs(n),s=1+.05*Math.pow(Math.max(0,Math.abs(e)-.9),2),r=et.box(i*s,t-.6-(e>.8?-(e-.8)*.06:0),e,1.6,.66,3.56,.2);r=et.or(r,Tu(i,t,e),.09);for(let a of[1.12,-1.13])r=et.or(r,Math.max(Math.hypot(t-.33,e-a)-.43,Math.abs(i-.73)-.1),.05);for(let a of[1.12,-1.13])r=et.not(r,Math.max(Math.hypot(t-.33,e-a)-.36,.52-i),.02);return et.not(r,t-.2,.02)};function Au(n,t,e=.032){let i="#f2b632";n.add(Xe(`car${e}`,ey,[-.92,.12,-1.88],[.92,1.56,1.88],e),"paint",i);let s=(r,a,o)=>{let l=Math.abs(r),c=et.box(0,a-1.155,0,1,.42,1,.03),d=(o-.62+(a-.95)*1.05)/1.45,h=Math.max(c,d,-o-1.32+(a-.95)*.3,-Math.abs(o+.42)+.035,.5-l,Math.abs(o+1.06)<0?1:-1),f=Math.max(et.box(0,a-1.16,0,1,.46,1,.05),l-.585+(a-.95)*.27,.1-o),u=Math.max(et.box(0,a-1.18,0,1,.36,1,.05),l-.56+(a-.95)*.27,o+1.25);return Math.max(Tu(l,a,o)-.007,Math.min(h,f,u))};n.add(Xe(`carg${e}`,s,[-.86,.9,-1.8],[.86,1.46,.95],e*.62),"gloss","#1b2532");for(let r of[-1,1]){for(let a of[1.12,-1.13])n.in([r*.7,.33,a],r<0?Math.PI:0,()=>wu(n,.33,.19,{rim:"#e6e8ec",spokes:8}));n.in([r*.56,.66,1.735],[Math.PI/2-.05,0,0],()=>{n.add(K(.13,.05,.12,.012,34),"chrome","#e6e8ec",[0,-.01,0]),n.add(K(.108,.012,.1,.005,32),"lamp","#fff4d6",[0,.036,0])}),n.add(K(.045,.03,.04,.008,20),"lamp","#ffa53a",[r*.62,.46,1.75],[Math.PI/2,0,0]),n.add(S(.13,.26,.05,.02,3),"gloss","#c9281f",[r*.64,.6,-1.76]),n.add(S(.12,.07,.03,.01),"lamp","#ff6a5a",[r*.64,.72,-1.782]),n.add(S(.05,.12,.17,.03,4),"paint",i,[r*.9,.93,.52]),n.add(ue(.012,.14,8),"satin",Qn,[r*.83,.97,.52]),n.add(S(.022,.024,.15,.008),"chrome","#e6e8ec",[r*.806,.79,-.22]);for(let a of[.6,-.42])n.add(S(.008,.56,.01,.002,1),"matte",jt(i,-.28),[r*.799,.33,a]);n.add(S(.03,.05,1.5,.012),"satin","#23262f",[r*.788,.31,0]),n.add(S(.012,.03,2.4,.004),"chrome","#e6e8ec",[r*.795,.86,-.3])}for(let[r,a]of[[1.8,1],[-1.8,-1]]){n.add(S(1.5,.15,.13,.055,4),"satin","#2a2d36",[0,.28,r-a*.02]);let o=se(256,80),l=o.getContext("2d");l.fillStyle="#f3f3f0",l.fillRect(0,0,256,80),Ce(l,"1ST CAR",128,43,50,"#26324f"),n.pic(.4,.125,o,[0,.36,r+a*.048],a<0?Math.PI:0)}n.add(_t(gt(zt(.72,.13,.06)),.03,.01),"satin","#23262f",[0,.63,1.775]);for(let r=0;r<3;r++)n.add(S(.66,.008,.02,.003),"chrome","#e6e8ec",[0,.59+r*.035,1.785]);for(let r of[-1,1])n.add(Rt([[r*.3,.98,.76],[r*.05,1,.76]],.007,{seg:5}),"satin",Qn);for(let r of[-.2,-1])n.add(ue(.015,1.06,8),"chrome","#e6e8ec",[0,1.52,r]);for(let r of[-1,1])n.add(Rt([[r*.5,1.45,0],[r*.5,1.53,-.05],[r*.5,1.53,-1.15],[r*.5,1.43,-1.2]],.014,{seg:7}),"chrome","#e6e8ec");n.add(S(.72,.2,.46,.03,3),"leather","#8a5230",[-.05,1.535,-.45]);for(let r of[-.27,.17])n.add(S(.045,.206,.468,.03,3),"leather","#5b3420",[r,1.533,-.45]);n.add(qt(.8,.2,.24,.1),"cloth",t.accent,[.02,1.53,-.86])}var Eu=(n,t,e)=>{let i=Math.hypot,s=(e-.78+(t-.6)*2.05)/i(1,2.05),r=(-e-1.5+(t-.6)*1.75)/i(1,1.75),a=(Math.abs(n)-.74+(t-.6)*.5)/i(1,.5),o=et.and(s,r,.24);return o=et.and(o,a,.16),Math.max(et.and(o,t-1.12+(e+.3)*(e+.3)*.05+n*n*.1,.14),.4-t)},ny=(n,t,e)=>{let i=Math.abs(n),s=1+.07*Math.pow(Math.max(0,e-.9),2)+.03*Math.pow(Math.max(0,-e-1.4),2),r=e>0?.74-e*.115:.74+Math.min(.08,-e*.05),a=et.box(i*s,t-.42,e,1.84,.8,4.36,.16);a=et.and(a,(t-r)*.98,.1),a=et.or(a,et.egg(i-.69,t-.55,e-1.33,.26,.24,.62),.1),a=et.or(a,et.egg(i-.73,t-.6,e+1.33,.27,.29,.75),.12),a=et.or(a,Eu(i,t,e),.05),a=et.not(a,et.box(i-.98,t-.5,e+.62,.2,.2,.62,.06),.05),a=et.not(a,et.box(i-.52,t-.3,e-2.2,.46,.15,.3,.05),.03),a=et.not(a,et.egg(i-.25,t-.68,e-1.2,.09,.05,.28),.03);for(let[o,l]of[[1.33,.375],[-1.33,.39]])a=et.not(a,Math.max(Math.hypot(t-.345,e-o)-l,.56-i),.015);return Math.max(a,.14-t)};function bu(n,t,e=.034){let i=t.accent;n.add(Xe(`sports${e}`,ny,[-1.06,.1,-2.26],[1.06,1.2,2.26],e),"paint",i);let s=(r,a,o)=>{let l=Math.abs(r),c=Math.max(.715-a,a-1.045),d=Math.max(c,l-.6+(a-.7)*.42,.2-o),h=Math.max(c-0,(o-.42+(a-.72)*2.05)/2.2,-o-.98+(a-.72)*1.3,.4-l,-Math.abs(o+.52)+.025),f=Math.max(c,l-.42+(a-.7)*.4,o+.62);return Math.max(Eu(l,a,o)-.007,Math.min(d,h,f))};n.add(Xe(`sportsg${e}`,s,[-.8,.68,-1.7],[.8,1.1,.8],e*.55),"gloss","#121824");for(let r of[-1,1]){for(let[a,o]of[[1.33,.345],[-1.33,.36]])n.in([r*.8,o,a],r<0?Math.PI:0,()=>wu(n,o,.27,{rim:"#e0b04e",spokes:10,gold:!0}));n.in([r*.62,.565,1.99],[.32,r*.35,r*-.1],()=>{n.add(S(.34,.05,.1,.016),"gloss",Qn,[0,-.02,0]),n.add(S(.3,.016,.03,.005),"glow","#eaf3ff",[0,.004,.046])}),n.add(S(.52,.026,.03,.008),"glow","#ff3a30",[r*.48,.66,-2.165],[0,r*-.05,0]),n.in([r*.9,.86,.42],[0,r*.1,0],()=>{n.add(qt(.2,.09,.12,.1,5),"paint",i),n.add(S(.12,.02,.04,.006),"satin",Qn,[r*-.12,0,0])}),n.add(S(.05,.05,1.7,.012),"satin",Qn,[r*.92,.12,0]),n.add(_t(gt([[0,0],[.12,0],[.2,.26],[.1,.26]]),.018,.004),"satin",Qn,[r*.52,.78,-1.8],[0,Math.PI/2,0]),n.add(S(.016,.16,.34,.006),"satin",Qn,[r*.88,.98,-1.98]),n.add(K(.05,.08,.05,.008,22),"chrome","#cfd4de",[r*.16,.36,-2.2],[Math.PI/2,0,0]),n.add(S(.09,.01,1.1,.003),"satin","#f4f5f8",[r*.13,.63,1.42],[.115,0,0])}n.add(Ae((r,a)=>[(r-.5)*1.76,1.055+.03*Math.sin(a*Math.PI)-a*.03,-2.13+a*.3],2,8),"leaf",Qn),n.add(S(1.76,.024,.3,.01),"satin",Qn,[0,1.035,-1.98],[-.09,0,0]),n.add(S(1.7,.03,.36,.012),"satin",Qn,[0,.12,2.04]),n.add(S(1.4,.16,.2,.03),"satin",Qn,[0,.15,-2.08]);for(let r=-2;r<3;r++)n.add(S(.014,.12,.24,.003),"satin","#2a2e39",[r*.22,.13,-2.12])}function Su(n,t,e,i,s,r=0){return Ae((a,o)=>{let l=n+(t-n)*o,c=a*kc,d=Math.cos(c)*.5,h=Math.sin(c)*s*(1-o*.6)*(.55+.45*Math.max(-1,d*2+.2));return[o*e,h+r*o*o,d*l-i*o]},22,6)}function Ru(n,t){let e="#f6f7f9",i=t.accent,s=.52;n.in([0,1.12,0],0,()=>{let r=[[0,-3.7],[.07,-3.64],[.18,-3.2],[.34,-2.4],[.47,-1.6],[s,-.8],[s,1.5],[.5,2.1],[.43,2.65],[.31,3.1],[.17,3.42],[.08,3.54],[0,3.58]];n.add(Ht(r,44,1.2),"gloss",e,void 0,[Math.PI/2,0,0]),n.add(Ht(r.map(([a,o])=>[a*1.004,o*1.0005]),30,1.2,Math.PI*.62),"paint",i,void 0,[Math.PI/2,-0,0].map((a,o)=>o===2?0:a),1);for(let a of[-1,1]){n.add(Rt([[a*(s+.002),.02,-1.6+.4],[a*(s+.003),.02,1.4],[a*.505,.03,2.05],[a*.42,.05,2.62]],.012,{seg:6}),"gold","#d8a94a");for(let o=0;o<7;o++)n.add(_t(gt(zt(.17,.23,.07)),.02,.005),"gloss","#1b2a44",[a*(s-.017),.19,-.95+o*.36],[0,a*Math.PI/2,0],[1,1,1]);n.add(Su(1.5,.62,2.75,.95,.075,.12),"gloss",e,[a*.32,-.3,-.25],void 0,[a,1,1]),n.add(_t(gt([[0,0],[.62,0],[.3,.52],[.06,.52]]),.035,.012),"paint",i,[a*3.08,-.2,-.9],[0,Math.PI/2,0]),n.add(S(1.7,.014,.018,.003,1),"satin","#b7bdc8",[a*1.75,-.2,-1.28],[0,a*.18,0]),n.in([a*.82,.26,-1.75],0,()=>{n.add(Ht([[.17,-.62],[.24,-.3],[.27,.2],[.255,.5],[.225,.56],[.2,.5],[.19,.1]],34,1.1),"gloss",e,void 0,[Math.PI/2,0,0]),n.add(oe(.238,.024,36,8),"chrome","#dfe3ea",[0,0,.52],[Math.PI/2,0,0]),n.add(K(.2,.02,.2,.004,30),"satin","#23262f",[0,0,.36],[Math.PI/2,0,0]);for(let o=0;o<12;o++)n.add(S(.03,.17,.012,.002,1),"metal","#8a92a3",[0,.02,.39],[0,0,o/12*kc]);n.add(Wt(.05,14),"metal","#cfd4de",[0,0,.4]),n.add(Ht([[.17,-.6],[.1,-.78],[0,-.86]],26,1),"metal","#6b7180",void 0,[Math.PI/2,0,0]),n.add(S(.36,.07,.62,.03),"gloss",e,[a*-.28,-.03,-.02]),n.add(oe(.262,.008,36,6),"paint",i,[0,0,0],[Math.PI/2,0,0],[1.03,1,1.03])}),n.add(Su(.72,.38,1.15,.36,.035),"gloss",e,[0,1.52,-3.72],void 0,[a,1,1]),n.add(Rt([[a*.22,-.3,-.4],[a*.55,-.72,-.42],[a*.55,-.94,-.42]],.032,{seg:8}),"metal","#aab0bd");for(let o of[-.055,.055])n.add(K(.15,.075,.15,.02,26),"rubber","#1b1d23",[a*.55+o+.037,-.97,-.42],[0,0,Math.PI/2])}if(n.add(_t(gt([[0,0],[1.25,0],[.95,.3],[.42,1.22],[-.28,1.22],[-.05,.6]]),.09,.035,4),"paint",i,[0,.28,-3.72],[0,-Math.PI/2,0]),t.img.crest)for(let a of[-1,1])n.pic(.52,.52,t.img.crest,[a*.048,.95,-3.32],a*Math.PI/2,{cut:!0});n.add(Xe("jetglass",(a,o,l)=>{let c=l<2.1?s:.5-Math.pow((l-2.05)/1.53,2.1)*.5,d=Math.hypot(a,o)-c-.006;return Math.max(d,.13-o+(l-2.5)*-.12,o-.36+(l-2.5)*.18,2.28-l,-Math.abs(a)+.014,l-3.02,-Math.abs(l-2.5-Math.abs(a)*.1)+.014)},[-.55,.05,2.2],[.55,.45,3.1],.017),"gloss","#141c2c"),n.add(K(.035,.5),"metal","#aab0bd",[0,-.98,2.35]);for(let a of[-.05,.05])n.add(K(.12,.06,.12,.018,24),"rubber","#1b1d23",[a+.03,-1,2.35],[0,0,Math.PI/2]);n.add(_t(gt(zt(.42,.72,.1)),.03,.006),"satin","#23262f",[s-.018,.02,1.62],[0,Math.PI/2,0]),n.add(Wt(.03,8),"glow","#ff4b43",[0,.53,.2])});for(let r=0;r<5;r++)n.add(S(.3,.035,.44,.01),"satin","#e9ebf0",[.68+r*.17,.72-r*.165,1.62]);for(let r of[1.38,1.86])n.add(Rt([[.55,.72,r],[1.45,-.02+.02,r]],.018,{seg:7}),"metal","#cfd4de"),n.add(Rt([[.58,1.25,r],[1.42,.62,r],[1.42,.02,r]],.012,{soft:!1,seg:7}),"chrome","#dfe3ea")}function Cu(n,t){let e="#f8f8f6",s=d=>.98*Math.pow(1-Math.pow(Math.max(0,d-.32)/.68,2.3),.72)*(.92+.08*Math.min(1,d*5)),r=d=>.62+.28*d*d,a=d=>(d-.5)*7.2;for(let d of[-1,1]){let h=(u,p)=>Ae((x,g)=>{let m=u+(p-u)*g,y=.72+.28*Math.pow(m,.7),A=x*x*x*(m-1)*.75;return[a(x)+A,-.16+(r(x)+.16)*m,d*Math.max(.004,s(x)*y)]},48,8);n.add(h(0,.2),"leaf",t.accent),n.add(h(.2,.235),"leaf","#d8a94a"),n.add(h(.235,1),"leaf",e);let f=Array.from({length:26},(u,p)=>{let x=p/25;return[a(x),r(x),d*Math.max(0,s(x))]});n.add(Rt(f,.032,{seg:8,steps:90}),"gloss",e),n.add(Rt(f.slice(9).map(([u,p,x])=>[u-.03,p+.24,x*.965]),.011,{seg:6,steps:70}),"chrome","#dfe3ea");for(let u=9;u<26;u+=2)n.add(K(.008,.24,.008,.001,8),"chrome","#dfe3ea",[f[u][0]-.02,f[u][1],f[u][2]*.97]);for(let u=0;u<6;u++){let p=.3+u*.075;n.add(_t(gt(zt(.26,.1,.045)),.02,.004),"gloss","#16233a",[a(p),.36,d*(s(p)*.93+.004)],[d*-.22,d>0?0:Math.PI,0])}}n.add(Ae((d,h)=>[-7.2/2,-.16+h*(r(0)+.16),(d-.5)*2*s(0)*(.72+.28*h)],4,4),"leaf",e);let o=[];for(let d=0;d<=30;d++)o.push([a(d/30),s(d/30)]);for(let d=30;d>=0;d--)o.push([a(d/30),-s(d/30)]);n.add(Ae((d,h)=>[a(d),r(d)-.02,(h-.5)*2*s(d)],40,6),"leaf","#ffffff"),n.add(Ae((d,h)=>[a(d),r(d)-.012,(.5-h)*2*s(d)*.96],40,6),"boards","#d9a566",void 0,void 0,1,{along:0}),n.add(S(.5,.1,1.6,.03),"boards","#d9a566",[-7.2/2-.22,.06,0]);let l=(d,h,f,u,p,x,g)=>{let m=(y,A,w,R=0)=>[[y+R,-A],[w-.95-R,-A],[w-.32-R,-A*.72],[w-R,-A*.26],[w-R,A*.26],[w-.32-R,A*.72],[w-.95-R,A],[y+R,A]];n.add(_t(gt(m(d,p,h)),.16,.03,3),"gloss",e,[0,f+.08,0],[-Math.PI/2,0,0]),n.add(_t(gt(m(d,p-.04,h-.1)),u-.2,.01),"gloss","#14203a",[0,f+.1+(u-.16)/2,0],[-Math.PI/2,0,0]);for(let y of[-1,1])for(let A=d+.5;A<h-1;A+=.62)n.add(S(.05,u-.18,.03,.006),"gloss",e,[A,f+.12,y*(p-.035)],[0,0,.12]);n.add(_t(gt(m(x,p+.1,g)),.1,.035,3),"gloss",e,[0,f+u,0],[-Math.PI/2,0,0])};l(-2.1,1.75,.62,.72,.74,-2.75,1.6),l(-1.35,.75,1.36,.6,.56,-1.9,.6),n.add(_t(gt([[-.2,0],[.22,0],[.02,.5],[-.16,.5]]),.09,.03),"gloss",e,[-.9,1.99,0]),n.add(ue(.02,.62,8),"gloss",e,[-1,2.36,0],Math.PI/2),n.add(Wt(.13,20),"gloss",e,[-1.35,2.09,.24]),n.add(K(.006,.5,.004,.001,8),"chrome","#dfe3ea",[-1,2.45,0]);for(let d of[-1,1])n.add(S(3.4,.012,.012,.003,1),"glow",t.neon,[-.5,1.262,d*.835]);n.add(qt(.3,.16,1.3,.1),"cloth",e,[-3.2,.6,0]),n.add(qt(.12,.3,1.3,.05),"cloth",e,[-3.38,.6,0]);for(let d of[-.45,.1,.5])n.add(qt(.1,.2,.2,.3,4),"cloth",t.accent,[-3.27,.72,d],[0,0,.25]);n.add(K(.2,.025,.2,.008,26),"wood",dt.honey,[-2.75,.86,0]),n.add(K(.02,.26),"chrome","#dfe3ea",[-2.75,.6,0]),n.add(qt(.95,.1,.95,.1),"cloth","#f3eee3",[2.15,.76,0]);for(let d of[-.24,.24])n.add(qt(.22,.09,.38,.4,5),"cloth",t.accent,[1.8,.84,d]);n.add(K(.006,.55),"chrome","#dfe3ea",[-3.5,.62,0],[0,0,.2]),n.add(Ae((d,h)=>[-3.62-d*.42,.98+h*.24,Math.sin(d*5)*.04],10,3),"leaf",t.accent);let c=se(512,96);Ce(c.getContext("2d"),"GOLDEN GOAL",256,50,62,"#26324f"),n.pic(1.05,.2,Le(c,{cut:!0}),[-1.95,.42,.955],[-.22,0,0])}var Du=["chair","monitor","pc","controller","net","screen2","studio"],iy=["poster","lights","sofa","dog","arcade","gym","car","trophies","sports","spa","jet","yacht"],Nu=new Set([...Du,"center",...iy]),sy=[2.35,2.75,2.55,2.75,3.1,3.15],Pu={az:Math.PI/4,el:.56},ma=(n,t,e)=>Math.min(e,Math.max(t,n)),ry=n=>{let t={controller:0,monitor:0,pc:0,net:0,screen2:0,chair:0,studio:0,center:0,home:0,...n.gear},e={controller:5,monitor:5,pc:5,net:3,screen2:2,chair:4,studio:3,center:3,home:5};for(let i in e)t[i]=ma(Math.round(t[i])||0,0,e[i]);return{...n,gear:t,lux:[...n.lux??[]],titles:{worlds:0,majors:0,regionals:0,others:0,...n.titles},chapter:ma(Math.round(n.chapter)||1,1,8)}};function ay(n){let t=ry(n),{gear:e,lux:i,titles:s,chapter:r}=t,a=Qf[e.home],o=m=>i.includes(m),l=`${t.color}${t.ink}${t.crest}${t.emblem}`,c=a.slots,d={},h=(m,y,A)=>d[m]={key:`${e.home}|${l}|${y}`,fn:A},f=({at:m,turn:y=0},A,w,R=1)=>A.in(m,y,w,R);h("shell","",(m,y)=>a.shell(m,y)),h("dress",i.join(),(m,y)=>a.dress(m,y,o)),h("decor",String(r),(m,y)=>Uf(m,a,r,y,{free:sy[e.home],index:e.home}));let u=Object.values(s).join();o("trophies")?h("trophies",u,(m,y)=>m.tag("trophies",()=>m.in([c.cabinet,0,.02],0,()=>gu(m,y,s)))):Object.values(s).some(Boolean)&&h("shelf",u,(m,y)=>m.in([c.arcade-.02,e.home===4?2.5:2.02,.004],0,()=>(da(m,.74,{d:.2}),m.in([0,0,.11],0,()=>_u(m,.68,y,s,4))))),h("setup",["controller","monitor","pc","net","screen2","chair","studio"].map(m=>e[m]).join()+t.screen+o("lights"),(m,y)=>oy(m,e,c.desk,a,y,o("lights"))),e.center&&h("center",String(e.center),(m,y)=>m.tag("center",()=>m.in([a.w+1.55,0,-1.25],0,()=>Rf(m,e.center,y),e.home<3?.86:1)));let p=(m,y,A="")=>o(m)&&h(m,A,(w,R)=>w.tag(m,()=>y(w,R)));p("poster",(m,y)=>tn(m,c.posters[0],c.posters[1],()=>m.in([0,0,.004],0,()=>ou(m,y),c.posters[2]))),p("lights",(m,y)=>{m.in([c.desk+.08,a.h-.42,.045+(c.proud??0)],0,()=>lu(m,y,.82)),m.in([a.w/2,a.h-.035,.03],0,()=>ds(m,a.w-.1,y.accent,{wash:.8,power:.9})),m.in([.03,a.h-.035,a.d/2],Math.PI/2,()=>ds(m,a.d-.1,y.accent,{wash:.5,power:.7})),m.in([c.desk,.05,.03],0,()=>ds(m,1.7,y.accent,{wash:.6,down:!1})),m.light(y.neon,1.6,3.4,[c.desk,a.h-.7,.7])}),p("sofa",(m,y)=>f(c.sofa,m,()=>cu(m,c.sofa.w,y,{level:e.home}))),p("dog",(m,y)=>m.in(c.dog,.75,()=>(du(m,y),m.in([.5,0,.12],0,()=>hu(m,y))))),p("arcade",(m,y)=>m.in([c.arcade,0,.42],0,()=>fu(m,y))),p("gym",(m,y)=>f(c.gym,m,()=>uu(m,y),.94)),p("spa",(m,y)=>c.spa&&m.in(c.spa,.5,()=>xu(m,y),.9));let x=a.d+(a.front??0),g=o("car")&&o("sports");return(o("car")||o("sports"))&&h("drive",`${g}`,m=>{let y=g?4.5:2.4;m.add(S(y,.14,4,.03),"concrete","#b9b4ab",[-.35-y/2,-.19,a.d+1]);for(let A=0;A<(g?2:1);A++)for(let w of[-.46,-2.52])m.add(S(.05,.004,3.5,.001,1),"matte","#ffffff",[w-A*2.1,-.051,a.d+1])}),p("car",(m,y)=>m.in([-1.5,-.05,a.d+1],.04,()=>Au(m,y),.92)),p("sports",(m,y)=>m.in([g?-3.65:-1.5,-.05,a.d+1],.04,()=>bu(m,y),.85),`${g}`),p("jet",(m,y)=>{if(e.home<4)return;let A=a.w+3.1,w=6.5;m.add(S(4.9,.14,6,.03),"concrete","#6f7480",[A,-.21,w]);for(let R=0;R<5;R++)m.add(S(.12,.004,.62,.001,1),"matte","#ffffff",[A,-.07,w-2.4+R*1.2]);for(let R of[-1,1])for(let T=0;T<5;T++)m.add(K(.05,.04,.04,.008,16),"glow","#ffd98a",[A+R*2.3,-.07,w-2.6+T*1.3]);m.in([A,-.07,w+.05],.1,()=>Ru(m,y),.72)}),p("yacht",(m,y)=>{if(!(e.home<5)){m.add(S(8.6,.3,2.9,.06,3),"water","#1d6fae",[4.2,-.62,x+1.75]),m.add(S(.75,.06,1.1,.01),"boards","#d9a873",[1.5,-.2,x+.62]);for(let A of[1.18,1.82])m.add(K(.05,.62),"wood","#8a5c38",[A,-.62,x+1.08]);m.in([4.5,-.32,x+1.85],0,()=>Cu(m,y),.98)}}),{parts:d,home:a,state:t}}function oy(n,t,e,i,s,r){let a=R0[t.chair],o=(i.slots.proud??0)-.046;n.in([e,0,.05],0,()=>{n.tag("chair",()=>{xf(n,t.chair,s),n.in([0,a.h,0],0,()=>yf(n,t,s)),n.in([-.12,0,a.d+.36],Math.PI-.35,()=>C0(n,t.chair,s))}),n.tag("net",()=>{t.net===3?n.in([-a.w/2-0+(t.chair===4?.62:.3),0,.24],0,()=>Pc(n,3,s),.62):n.in([-.62,1.52,o],0,()=>{da(n,.34,{d:.2,t:.018}),n.in([0,0,.11],0,()=>Pc(n,t.net,s),.72)})}),t.studio&&n.tag("studio",()=>{let l=t.studio;n.in([a.w/2-.42,a.h,.06],.25,()=>Ef(n,s),1.05),n.in([-.02,a.h+(t.monitor?.56:.44),.24],0,()=>vf(n,s),1.2),l>=2&&n.in([-a.w/2-.12,0,a.d+.62],1.9,()=>Sf(n,1.5,.46),.95),l===2&&n.in([a.w/2+.05,0,a.d+.62],-2.2,()=>wf(n,1.3),.95),l>=3&&(n.in([.12,r?1.72:1.85,o+.004],0,()=>Tf(n,5,2,s,.27)),n.in([.12,r?2.08:2.24,o+.002],0,()=>Af(n)),n.in([a.w/2+.12,0,a.d+.72],-2.35,()=>(P0(n,1.2),n.in([0,.88,0],0,()=>Mf(n,s,!0),1.25))))})})}var Iu=n=>n.traverse(t=>{t.geometry?.dispose(),t.material?.userData?.own&&(t.material.map?.dispose(),t.material.dispose())}),zc=class{constructor(t){this.stage=t,this.made=new Map,this.seat=0}async set(t,{lamps:e=6}={}){let i=++this.seat,s=await If(t);if(i!==this.seat)return s.drop(),null;let{parts:r,home:a}=ay(t),o=[];for(let[d,h]of this.made)r[d]?.key!==h.key&&(this.stage.scene.remove(h.g),Iu(h.g),this.made.delete(d));for(let[d,h]of Object.entries(r)){if(this.made.has(d))continue;let f=new z0;h.fn(f,s);let u=f.done();this.made.set(d,{key:h.key,g:u}),this.stage.scene.add(u),o.push(d)}this.crops?.push(s)??(this.crops=[s]);let l=[];for(let{g:d}of this.made.values())d.traverse(h=>{h.isPointLight&&(h.userData.base??=h.intensity,l.push(h))});l.sort((d,h)=>h.userData.base-d.userData.base).forEach((d,h)=>(d.visible=h<e,d.intensity=d.userData.base*(a.lampPower??1)*.8)),this.home!==a&&(this.home=a,this.stage.setMood(a.mood),this.stage.setRoof(a.w,a.d,a.h));let c=this.groups();return this.stage.setBounds(Bc(c)),this.points=Mu(new Un().add(...c.map(d=>d.clone()))),o}groups(){return[...this.made.values()].map(t=>t.g)}things(){let t=[];for(let e of this.groups())for(let i of e.children)Nu.has(i.name)&&t.push(i);return t}view(t,e=0,i=0){let s=this.stage,r=!t||t==="home"?null:t==="desk"?Du:[t],a=r&&this.things().filter(u=>r.includes(u.name));if(!a?.length)return s.fit(this.points,Pu.az+e,Pu.el+i,.955);let o=Bc(a),[l,c]=[o.getCenter(new I),o.getSize(new I)],d=Math.max(1,.9/Math.max(c.x,c.y,c.z)),h=[];for(let u of[-1,1])for(let p of[-1,1])for(let x of[-1,1])h.push(new I(l.x+u*c.x*d/2,l.y+p*c.y*d/2,l.z+x*c.z*d/2));let f=["car","sports","jet","yacht","center","spa"].includes(t);return s.fit(h,(f?.78:.5)+e,.4+i,t==="desk"?.9:.74)}dispose(){this.seat++;for(let{g:t}of this.made.values())Iu(t);this.crops?.forEach(t=>t.drop()),this.made.clear()}},Lu=0;function ly(n,{state:t,quality:e="full",reducedMotion:i=!1,interactive:s=!0,onPick:r,onReady:a}){let o=e==="lite",l=document.createElement("canvas");Object.assign(l.style,{display:"block",width:"100%",height:"100%",touchAction:"pan-y"}),n.append(l);let c=new G0(l,{lite:o}),d=new zc(c);Lu++;let[h,f,u,p,x]=[!1,!0,!1,0,null],g=null,m=null,y={az:0,el:0,x:0,y:0,tx:0,ty:0},A=[],w=!0,R=0,T=()=>{let[N,X]=[n.clientWidth,n.clientHeight];return!N||!X?!1:(c.size(N,X,Math.min(window.devicePixelRatio||1,o?1.75:2)),d.points&&(g=d.view(x),m=null),w=!0,!0)},_=()=>{!p&&!h&&f&&d.points&&(p=requestAnimationFrame(C))},E=N=>N<.5?4*N*N*N:1-Math.pow(-2*N+2,3)/2,O=(N,X,it)=>({at:N.at.clone().lerp(X.at,it),dist:N.dist*Math.pow(X.dist/N.dist,it),az:N.az+(X.az-N.az)*it,el:N.el+(X.el-N.el)*it});function C(N){if(p=0,h||!f||!c.px)return;let X=w;if(w=!1,m){m.t0??=N;let Pt=ma((N-m.t0)/850,0,1);g=O(m.from,m.to,E(Pt)),Pt===1&&(m=null),X=!0}let[it,xt]=[y.tx-y.az,y.ty-y.el];if(Math.abs(it)+Math.abs(xt)>6e-4){let Pt=i?1:.22;y.az+=it*Pt,y.el+=xt*Pt,X=!0}if(A=A.filter(Pt=>{Pt.t0??=N;let $=ma((N-Pt.t0)/520,0,1),ut=$===1?1:1+2.4*Math.pow($-1,3)+1.4*Math.pow($-1,2);return Pt.g.scale.setScalar(Math.max(.001,ut)),Pt.g.position.copy(Pt.at).multiplyScalar(1-ut),X=!0,$<1}),X)c.setView({...g,az:g.az+y.az,el:ma(g.el+y.el,.08,1.2)}),c.move(),R=0,p=requestAnimationFrame(C);else{let Pt=c.look();(++R%(o?3:2)===0||!Pt)&&c.show(),Pt&&(p=requestAnimationFrame(C))}u||(u=!0,a?.())}async function U(N,X=!1){let it=d.home,xt=await d.set(N,{lamps:o?3:6});if(h||!xt||!c.px&&!T())return;let Pt=d.view(x);if(X||i||!g||it!==d.home?g=Pt:m={from:g,to:Pt},!X&&!i&&it===d.home)for(let $ of xt){if(["shell","dress","decor","shelf","setup"].includes($))continue;let ut=d.made.get($).g,It=new Fn().setFromObject(ut),kt=It.getCenter(new I);kt.y=It.min.y,A.push({g:ut,at:kt})}w=!0,_()}let H=new Xr,F=N=>{let X=l.getBoundingClientRect();H.setFromCamera(new ct((N.clientX-X.left)/X.width*2-1,1-(N.clientY-X.top)/X.height*2),c.camera);let xt=H.intersectObjects(d.groups(),!0).find(Pt=>Pt.object.material.name!=="halo"&&Pt.object.material.name!=="glass"&&Pt.object.material.name!=="smoke")?.object.parent?.name;return Nu.has(xt)?xt:null},B=null,W=0,Z={pointerdown(N){N.button||(B={x:N.clientX,y:N.clientY,az:y.tx,el:y.ty,id:N.pointerId,far:!1})},pointermove(N){if(B){let[X,it]=[N.clientX-B.x,N.clientY-B.y];if(!B.far&&Math.hypot(X,it)<5)return;B.far||(B.far=!0,l.setPointerCapture?.(B.id)),y.tx=.5*Math.tanh((B.az-X/n.clientWidth*1.6)/.5),y.ty=.2*Math.tanh((B.el+it/n.clientHeight*.7)/.2),_()}else s&&r&&N.pointerType==="mouse"&&N.timeStamp-W>70&&!m&&(W=N.timeStamp,l.style.cursor=F(N)?"pointer":"grab")},pointerup(N){let X=B;if(B=null,!X||X.far||!s||!r)return;let it=F(N);it&&r(it)},pointercancel(){B=null}};for(let N in Z)l.addEventListener(N,Z[N]);let k=new ResizeObserver(()=>{!h&&T()&&_()});k.observe(n);let Y=new IntersectionObserver(([N])=>{f=N.isIntersecting,f?_():p&&(cancelAnimationFrame(p),p=0)});return Y.observe(n),U(t,!0),{setState:N=>U(N),focus(N){let X=!N||N==="home"?null:N;if(X===x||(x=X,!d.points||!c.px))return;let it=d.view(x);y.tx=y.ty=0,i||!g?g=it:m={from:g,to:it},w=!0,_()},dispose(){if(!h){h=!0,cancelAnimationFrame(p),k.disconnect(),Y.disconnect();for(let N in Z)l.removeEventListener(N,Z[N]);d.dispose(),c.dispose(),--Lu===0&&(Qh(),af(),su(),Jf()),l.remove()}}}}export{ly as createRoom};
