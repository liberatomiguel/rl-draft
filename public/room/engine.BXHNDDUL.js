var yu=Object.defineProperty;var Mu=(n,t,e)=>t in n?yu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var wt=(n,t,e)=>Mu(n,typeof t!="symbol"?t+"":t,e);var bu=0,$0=1,Su=2;var Da=1,wu=2,Yn=3,pi=0,Ze=1,Zn=2,dn=0,os=1,ia=2,Z0=3,K0=4,Eu=5,Ai=100,Tu=101,Au=102,Ru=103,Cu=104,Pu=200,Iu=201,Lu=202,Du=203,Lo=204,Do=205,Uu=206,Nu=207,Fu=208,Ou=209,Bu=210,zu=211,Vu=212,Hu=213,Gu=214,Uo=0,No=1,Fo=2,us=3,Oo=4,Bo=5,zo=6,Vo=7,nh=0,Wu=1,Xu=2,Fn=0,ku=1,qu=2,Yu=3,$u=4,Zu=5,Ku=6,Ju=7;var ih=300,ds=301,fs=302,Ho=303,Go=304,Ua=306,js=1e3,Pi=1001,Wo=1002,Rn=1003,Qu=1004;var Ar=1005;var hn=1006,Ka=1007;var Kn=1008;var ti=1009,sh=1010,rh=1011,tr=1012,jc=1013,Ii=1014,Jn=1015,Ni=1016,t0=1017,e0=1018,ps=1020,ah=35902,oh=1021,ch=1022,un=1023,lh=1024,hh=1025,cs=1026,ms=1027,uh=1028,n0=1029,dh=1030,i0=1031;var s0=1033,Qr=33776,jr=33777,ta=33778,ea=33779,Xo=35840,ko=35841,qo=35842,Yo=35843,$o=36196,Zo=37492,Ko=37496,Jo=37808,Qo=37809,jo=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,cc=37819,lc=37820,hc=37821,na=36492,uc=36494,dc=36495,fh=36283,fc=36284,pc=36285,mc=36286;var sa=2300,gc=2301,Ja=2302,J0=2400,Q0=2401,j0=2402;var ju=3200,td=3201;var ph=0,ed=1,Un="",rn="srgb",Es="srgb-linear",Na="linear",_e="srgb";var ki=7680;var tl=519,nd=512,id=513,sd=514,mh=515,rd=516,ad=517,od=518,cd=519,el=35044;var nl="300 es",Qn=2e3,ra=2001,mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qa=Math.PI/180,xc=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Ge(n,t,e){return Math.max(t,Math.min(e,n))}function ld(n,t){return(n%t+t)%t}function ja(n,t,e){return(1-e)*n+e*t}function Hs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var st=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],T=s[1],y=s[4],_=s[7],U=s[2],I=s[5],E=s[8];return r[0]=a*x+o*T+c*U,r[3]=a*m+o*y+c*I,r[6]=a*f+o*_+c*E,r[1]=l*x+h*T+u*U,r[4]=l*m+h*y+u*I,r[7]=l*f+h*_+u*E,r[2]=d*x+p*T+g*U,r[5]=d*m+p*y+g*I,r[8]=d*f+p*_+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},to=new ne;function gh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){let n=aa("canvas");return n.style.display="block",n}var il={};function Ys(n){n in il||(il[n]=!0,console.warn(n))}function ud(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function dd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(n.r=jn(n.r),n.g=jn(n.g),n.b=jn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(n.r=ls(n.r),n.g=ls(n.g),n.b=ls(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Un?Na:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ls(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sl=[.64,.33,.3,.6,.15,.06],rl=[.2126,.7152,.0722],al=[.3127,.329],ol=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Es]:{primaries:sl,whitePoint:al,transfer:Na,toXYZ:ol,fromXYZ:cl,luminanceCoefficients:rl,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:sl,whitePoint:al,transfer:_e,toXYZ:ol,fromXYZ:cl,luminanceCoefficients:rl,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}});var qi,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=aa("canvas")),qi.width=t.width,qi.height=t.height;let i=qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(jn(e[i]/255)*255):e[i]=jn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(eo(s[a].image)):r.push(eo(s[a]))}else r=eo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function eo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var md=0,fn=class n extends mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=hn,a=Kn,o=un,c=ti,l=n.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ts(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=ih;fn.DEFAULT_ANISOTROPY=1;var ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],x=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(p+1)/2,U=(f+1)/2,I=(h+d)/4,E=(u+x)/4,C=(g+m)/4;return y>_&&y>U?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=I/i,r=E/i):_>U?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=I/s,r=C/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=E/r,s=C/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends mi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends vc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*x,T=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let U=Math.sqrt(y),I=Math.atan2(U,f*T);m=Math.sin(m*I)/U,o=Math.sin(o*I)/U}let _=o*T;if(c=c*m+d*_,l=l*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},no=new L,ll=new On,pn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Cr.subVectors(this.max,Gs),Yi.subVectors(t.a,Gs),$i.subVectors(t.b,Gs),Zi.subVectors(t.c,Gs),ci.subVectors($i,Yi),li.subVectors(Zi,$i),yi.subVectors(Yi,Zi);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-yi.z,yi.y,ci.z,0,-ci.x,li.z,0,-li.x,yi.z,0,-yi.x,-ci.y,ci.x,0,-li.y,li.x,0,-yi.y,yi.x,0];return!io(e,Yi,$i,Zi,Cr)||(e=[1,0,0,0,1,0,0,0,1],!io(e,Yi,$i,Zi,Cr))?!1:(Pr.crossVectors(ci,li),e=[Pr.x,Pr.y,Pr.z],io(e,Yi,$i,Zi,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,Rr=new pn,Yi=new L,$i=new L,Zi=new L,ci=new L,li=new L,yi=new L,Gs=new L,Cr=new L,Pr=new L,Mi=new L;function io(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Mi.fromArray(n,r);let o=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),h=i.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var gd=new pn,Ws=new L,so=new L,er=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ws,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(so)),this.expandByPoint(Ws.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new L,ro=new L,Ir=new L,hi=new L,ao=new L,Lr=new L,oo=new L,la=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ro.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(ro);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=hi.dot(this.direction),c=-hi.dot(Ir),l=hi.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ro).addScaledVector(Ir,d),p}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){ao.subVectors(e,t),Lr.subVectors(i,t),oo.crossVectors(ao,Lr);let a=this.direction.dot(oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,t);let c=o*this.direction.dot(Lr.crossVectors(hi,Lr));if(c<0)return null;let l=o*this.direction.dot(ao.cross(hi));if(l<0||c+l>a)return null;let h=-o*hi.dot(oo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class n{constructor(t,e,i,s,r,a,o,c,l,h,u,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,p,g,x,m)}set(t,e,i,s,r,a,o,c,l,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,p=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,i){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ui.crossVectors(i,cn),ui.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ui.crossVectors(i,cn)),ui.normalize(),Dr.crossVectors(cn,ui),s[0]=ui.x,s[4]=Dr.x,s[8]=cn.x,s[1]=ui.y,s[5]=Dr.y,s[9]=cn.y,s[2]=ui.z,s[6]=Dr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],T=i[3],y=i[7],_=i[11],U=i[15],I=s[0],E=s[4],C=s[8],w=s[12],M=s[1],D=s[5],Y=s[9],z=s[13],X=s[2],J=s[6],G=s[10],et=s[14],k=s[3],rt=s[7],mt=s[11],yt=s[15];return r[0]=a*I+o*M+c*X+l*k,r[4]=a*E+o*D+c*J+l*rt,r[8]=a*C+o*Y+c*G+l*mt,r[12]=a*w+o*z+c*et+l*yt,r[1]=h*I+u*M+d*X+p*k,r[5]=h*E+u*D+d*J+p*rt,r[9]=h*C+u*Y+d*G+p*mt,r[13]=h*w+u*z+d*et+p*yt,r[2]=g*I+x*M+m*X+f*k,r[6]=g*E+x*D+m*J+f*rt,r[10]=g*C+x*Y+m*G+f*mt,r[14]=g*w+x*z+m*et+f*yt,r[3]=T*I+y*M+_*X+U*k,r[7]=T*E+y*D+_*J+U*rt,r[11]=T*C+y*Y+_*G+U*mt,r[15]=T*w+y*z+_*et+U*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*p-i*c*p)+x*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+i*a*p+r*o*h-i*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],T=u*m*l-x*d*l+x*c*p-o*m*p-u*c*f+o*d*f,y=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,_=h*x*l-g*u*l+g*o*p-a*x*p-h*o*f+a*u*f,U=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,I=e*T+i*y+s*_+r*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/I;return t[0]=T*E,t[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*f-i*d*f)*E,t[2]=(o*m*r-x*c*r+x*s*l-i*m*l-o*s*f+i*c*f)*E,t[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*p-i*c*p)*E,t[4]=y*E,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*E,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*E,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*E,t[8]=_*E,t[9]=(g*u*r-h*x*r-g*i*p+e*x*p+h*i*f-e*u*f)*E,t[10]=(a*x*r-g*o*r+g*i*l-e*x*l-a*i*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*p-e*o*p)*E,t[12]=U*E,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*E,t[14]=(g*o*s-a*x*s-g*i*c+e*x*c+a*i*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*d+e*o*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,T=c*l,y=c*h,_=c*u,U=i.x,I=i.y,E=i.z;return s[0]=(1-(x+f))*U,s[1]=(p+_)*U,s[2]=(g-y)*U,s[3]=0,s[4]=(p-_)*I,s[5]=(1-(d+f))*I,s[6]=(m+T)*I,s[7]=0,s[8]=(g+y)*E,s[9]=(m-T)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let l=1/r,h=1/a,u=1/o;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Qn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,g;if(o===Qn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ra)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Qn){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*l,p=(i+s)*h,g,x;if(o===Qn)g=(a+r)*u,x=-2*u;else if(o===ra)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ki=new L,Tn=new ye,xd=new L(0,0,0),_d=new L(1,1,1),ui=new L,Dr=new L,cn=new L,hl=new ye,ul=new On,_n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,dl=new L,Ji=new On,Xn=new ye,Ur=new L,Xs=new L,yd=new L,Md=new On,fl=new L(1,0,0),pl=new L(0,1,0),ml=new L(0,0,1),gl={type:"added"},bd={type:"removed"},Qi={type:"childadded",child:null},co={type:"childremoved",child:null},Je=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new _n,i=new On,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new ne}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(fl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return dl.copy(t).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Xs,Ur,this.up):Xn.lookAt(Ur,Xs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new L,kn=new L,lo=new L,qn=new L,ji=new L,ts=new L,xl=new L,ho=new L,uo=new L,fo=new L,po=new ve,mo=new ve,go=new ve,Ri=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),kn.subVectors(i,e),lo.subVectors(t,e);let a=An.dot(An),o=An.dot(kn),c=An.dot(lo),l=kn.dot(kn),h=kn.dot(lo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,i),go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),kn.subVectors(t,e),An.cross(kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),An.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,i),ts.subVectors(r,i),ho.subVectors(t,i);let c=ji.dot(ho),l=ts.dot(ho);if(c<=0&&l<=0)return e.copy(i);uo.subVectors(t,s);let h=ji.dot(uo),u=ts.dot(uo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(ji,a);fo.subVectors(t,r);let p=ji.dot(fo),g=ts.dot(fo);if(g>=0&&p<=g)return e.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ts,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xl.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(xl,o);let f=1/(m+x+d);return a=x*f,o=d*f,e.copy(i).addScaledVector(ji,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function xo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=ld(t,1),e=Ge(e,0,1),i=Ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xo(a,r,t+1/3),this.g=xo(a,r,t),this.b=xo(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=xh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return he.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ge(Ye.r*255,0,255))*65536+Math.round(Ge(Ye.g*255,0,255))*256+Math.round(Ge(Ye.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=rn){he.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Nr);let i=ja(di.h,Nr.h,e),s=ja(di.s,Nr.s,e),r=ja(di.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new $t;$t.NAMES=xh;var Sd=0,ei=class extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ts(),this.name="",this.blending=os,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Do,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Lo&&(i.blendSrc=this.blendSrc),this.blendDst!==Do&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new L,Fr=new st,Pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=el,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}};var ha=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ua=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ie=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},wd=0,xn=new ye,_o=new Je,es=new L,ln=new pn,ks=new pn,He=new L,Qe=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(ln.min,ks.min),ln.expandByPoint(He),He.addVectors(ln.max,ks.max),ln.expandByPoint(He)):(ln.expandByPoint(ks.min),ln.expandByPoint(ks.max))}ln.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)He.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(t,l),He.add(es)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new L,c[C]=new L;let l=new L,h=new L,u=new L,d=new st,p=new st,g=new st,x=new L,m=new L;function f(C,w,M){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),o[C].add(x),o[w].add(x),o[M].add(x),c[C].add(m),c[w].add(m),c[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,w=T.length;C<w;++C){let M=T[C],D=M.start,Y=M.count;for(let z=D,X=D+Y;z<X;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new L,_=new L,U=new L,I=new L;function E(C){U.fromBufferAttribute(s,C),I.copy(U);let w=o[C];y.copy(w),y.sub(U.multiplyScalar(U.dot(w))).normalize(),_.crossVectors(I,w);let D=_.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,w=T.length;C<w;++C){let M=T[C],D=M.start,Y=M.count;for(let z=D,X=D+Y;z<X;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Pe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=new ye,bi=new la,Or=new er,vl=new L,Br=new L,zr=new L,Vr=new L,vo=new L,Hr=new L,yl=new L,Gr=new L,Ne=class extends Je{constructor(t=new Qe,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(vo.fromBufferAttribute(u,t),a?Hr.addScaledVector(vo,h):Hr.addScaledVector(vo.sub(e),h))}e.add(Hr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Or.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Or,vl)===null||bi.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(_l.copy(r).invert(),bi.copy(t.ray).applyMatrix4(_l),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,U=y;_<U;_+=3){let I=o.getX(_),E=o.getX(_+1),C=o.getX(_+2);s=Wr(this,f,t,i,l,h,u,I,E,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Wr(this,a,t,i,l,h,u,T,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,U=y;_<U;_+=3){let I=_,E=_+1,C=_+2;s=Wr(this,f,t,i,l,h,u,I,E,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let T=m,y=m+1,_=m+2;s=Wr(this,a,t,i,l,h,u,T,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ed(n,t,e,i,s,r,a,o){let c;if(t.side===Ze?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===pi,o),c===null)return null;Gr.copy(o),Gr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:n}}function Wr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Br),n.getVertexPosition(c,zr),n.getVertexPosition(l,Vr);let h=Ed(n,t,e,i,Br,zr,Vr,yl);if(h){let u=new L;Ri.getBarycoord(yl,Br,zr,Vr,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,c,l,u,new st)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,c,l,u,new st)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};Ri.getNormal(Br,zr,Vr,d.normal),h.face=d,h.barycoord=u}return h}var gi=class n extends Qe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function g(x,m,f,T,y,_,U,I,E,C,w){let M=_/E,D=U/C,Y=_/2,z=U/2,X=I/2,J=E+1,G=C+1,et=0,k=0,rt=new L;for(let mt=0;mt<G;mt++){let yt=mt*D-z;for(let Zt=0;Zt<J;Zt++){let pe=Zt*M-Y;rt[x]=pe*T,rt[m]=yt*y,rt[f]=X,l.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[f]=I>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Zt/E),u.push(1-mt/C),et+=1}}for(let mt=0;mt<C;mt++)for(let yt=0;yt<E;yt++){let Zt=d+yt+J*mt,pe=d+yt+J*(mt+1),K=d+(yt+1)+J*(mt+1),ot=d+(yt+1)+J*mt;c.push(Zt,pe,ot),c.push(pe,K,ot),k+=6}o.addGroup(p,k,w),p+=k,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=gs(n[e]);for(let s in i)t[s]=i[s]}return t}function Td(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function _h(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Ad={clone:gs,merge:Ke},Rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=Td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},da=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new L,Ml=new st,bl=new st,$e=class extends da{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Ml,bl),e.subVectors(bl,Ml)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,Mc=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new $e(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new $e(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new $e(ns,is,t,e);o.layers=this.layers,this.add(o);let c=new $e(ns,is,t,e);c.layers=this.layers,this.add(c);let l=new $e(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},fa=class extends fn{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bc=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:dn});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=hn),new Mc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},yo=new L,Pd=new L,Id=new ne,$n=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yo.subVectors(i,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(yo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Id.getNormalMatrix(t),s=this.coplanarPoint(yo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new er,Xr=new L,ir=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],T=s[13],y=s[14],_=s[15];if(i[0].setComponents(c-r,d-l,m-p,_-f).normalize(),i[1].setComponents(c+r,d+l,m+p,_+f).normalize(),i[2].setComponents(c+a,d+h,m+g,_+T).normalize(),i[3].setComponents(c-a,d-h,m-g,_-T).normalize(),i[4].setComponents(c-o,d-u,m-x,_-y).normalize(),e===Qn)i[5].setComponents(c+o,d+u,m+x,_+y).normalize();else if(e===ra)i[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ld(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var xs=class n extends Qe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-T,0),x.push(0,0,1),m.push(y/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let T=0;T<o;T++){let y=T+l*f,_=T+l*(f+1),U=T+1+l*(f+1),I=T+1+l*f;p.push(y,_,I),p.push(_,U,I)}this.setIndex(p),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mf=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Tf=`#ifdef USE_ENVMAP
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
#endif`,Af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Lf=`struct PhysicalMaterial {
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
}`,Df=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ff=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_p=`float getShadowMask() {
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
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Hp=`#define DISTANCE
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
}`,Gp=`#define DISTANCE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Kp=`#define LAMBERT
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
}`,Jp=`#define MATCAP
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
}`,Qp=`#define MATCAP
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
}`,jp=`#define NORMAL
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
}`,tm=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,nm=`#define PHONG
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,om=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,um=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Dd,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Fd,alphatest_fragment:Od,alphatest_pars_fragment:Bd,aomap_fragment:zd,aomap_pars_fragment:Vd,batching_pars_vertex:Hd,batching_vertex:Gd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:kd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:$d,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:Jd,color_fragment:Qd,color_pars_fragment:jd,color_pars_vertex:tf,color_vertex:ef,common:nf,cube_uv_reflection_fragment:sf,defaultnormal_vertex:rf,displacementmap_pars_vertex:af,displacementmap_vertex:of,emissivemap_fragment:cf,emissivemap_pars_fragment:lf,colorspace_fragment:hf,colorspace_pars_fragment:uf,envmap_fragment:df,envmap_common_pars_fragment:ff,envmap_pars_fragment:pf,envmap_pars_vertex:mf,envmap_physical_pars_fragment:Tf,envmap_vertex:gf,fog_vertex:xf,fog_pars_vertex:_f,fog_fragment:vf,fog_pars_fragment:yf,gradientmap_pars_fragment:Mf,lightmap_pars_fragment:bf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:wf,lights_pars_begin:Ef,lights_toon_fragment:Af,lights_toon_pars_fragment:Rf,lights_phong_fragment:Cf,lights_phong_pars_fragment:Pf,lights_physical_fragment:If,lights_physical_pars_fragment:Lf,lights_fragment_begin:Df,lights_fragment_maps:Uf,lights_fragment_end:Nf,logdepthbuf_fragment:Ff,logdepthbuf_pars_fragment:Of,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:zf,map_fragment:Vf,map_pars_fragment:Hf,map_particle_fragment:Gf,map_particle_pars_fragment:Wf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:kf,morphinstance_vertex:qf,morphcolor_vertex:Yf,morphnormal_vertex:$f,morphtarget_pars_vertex:Zf,morphtarget_vertex:Kf,normal_fragment_begin:Jf,normal_fragment_maps:Qf,normal_pars_fragment:jf,normal_pars_vertex:tp,normal_vertex:ep,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:cp,premultiplied_alpha_fragment:lp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:xp,shadowmask_pars_fragment:_p,skinbase_vertex:vp,skinning_pars_vertex:yp,skinning_vertex:Mp,skinnormal_vertex:bp,specularmap_fragment:Sp,specularmap_pars_fragment:wp,tonemapping_fragment:Ep,tonemapping_pars_fragment:Tp,transmission_fragment:Ap,transmission_pars_fragment:Rp,uv_pars_fragment:Cp,uv_pars_vertex:Pp,uv_vertex:Ip,worldpos_vertex:Lp,background_vert:Dp,background_frag:Up,backgroundCube_vert:Np,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:Vp,distanceRGBA_vert:Hp,distanceRGBA_frag:Gp,equirect_vert:Wp,equirect_frag:Xp,linedashed_vert:kp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:$p,meshlambert_vert:Zp,meshlambert_frag:Kp,meshmatcap_vert:Jp,meshmatcap_frag:Qp,meshnormal_vert:jp,meshnormal_frag:tm,meshphong_vert:em,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:cm,shadow_vert:lm,shadow_frag:hm,sprite_vert:um,sprite_frag:dm},ut={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Dn={basic:{uniforms:Ke([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ke([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ke([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ke([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ke([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ke([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ke([ut.points,ut.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ke([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ke([ut.common,ut.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ke([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ke([ut.sprite,ut.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ke([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ke([ut.lights,ut.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Dn.physical={uniforms:Ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var kr={r:0,b:0,g:0},wi=new _n,fm=new ye;function pm(n,t,e,i,s,r,a){let o=new $t(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?e:t).get(y)),y}function x(T){let y=!1,_=g(T);_===null?f(o,c):_&&_.isColor&&(f(_,1),y=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ua)?(h===void 0&&(h=new Ne(new gi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:gs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(y.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fm.makeRotationFromEuler(wi)),h.material.toneMapped=he.getTransfer(_.colorSpace)!==_e,(u!==_||d!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ne(new xs(2,2),new vn({name:"BackgroundMaterial",uniforms:gs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function f(T,y){T.getRGB(kr,_h(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),c=y,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,f(o,c)},render:x,addToRenderList:m}}function mm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,D,Y,z,X){let J=!1,G=u(z,Y,D);r!==G&&(r=G,l(r.object)),J=p(M,z,Y,X),J&&g(M,z,Y,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(M,D,Y,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,D,Y){let z=Y.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let J=X[D.id];J===void 0&&(J={},X[D.id]=J);let G=J[z];return G===void 0&&(G=d(c()),J[z]=G),G}function d(M){let D=[],Y=[],z=[];for(let X=0;X<e;X++)D[X]=0,Y[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Y,attributeDivisors:z,object:M,attributes:{},index:null}}function p(M,D,Y,z){let X=r.attributes,J=D.attributes,G=0,et=Y.getAttributes();for(let k in et)if(et[k].location>=0){let mt=X[k],yt=J[k];if(yt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),mt===void 0||mt.attribute!==yt||yt&&mt.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(M,D,Y,z){let X={},J=D.attributes,G=0,et=Y.getAttributes();for(let k in et)if(et[k].location>=0){let mt=J[k];mt===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let yt={};yt.attribute=mt,mt&&mt.data&&(yt.data=mt.data),X[k]=yt,G++}r.attributes=X,r.attributesNum=G,r.index=z}function x(){let M=r.newAttributes;for(let D=0,Y=M.length;D<Y;D++)M[D]=0}function m(M){f(M,0)}function f(M,D){let Y=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;Y[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),X[M]!==D&&(n.vertexAttribDivisor(M,D),X[M]=D)}function T(){let M=r.newAttributes,D=r.enabledAttributes;for(let Y=0,z=D.length;Y<z;Y++)D[Y]!==M[Y]&&(n.disableVertexAttribArray(Y),D[Y]=0)}function y(M,D,Y,z,X,J,G){G===!0?n.vertexAttribIPointer(M,D,Y,X,J):n.vertexAttribPointer(M,D,Y,z,X,J)}function _(M,D,Y,z){x();let X=z.attributes,J=Y.getAttributes(),G=D.defaultAttributeValues;for(let et in J){let k=J[et];if(k.location>=0){let rt=X[et];if(rt===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let mt=rt.normalized,yt=rt.itemSize,Zt=t.get(rt);if(Zt===void 0)continue;let pe=Zt.buffer,K=Zt.type,ot=Zt.bytesPerElement,Rt=K===n.INT||K===n.UNSIGNED_INT||rt.gpuType===jc;if(rt.isInterleavedBufferAttribute){let lt=rt.data,Ot=lt.stride,Qt=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let kt=0;kt<k.locationSize;kt++)f(k.location+kt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let kt=0;kt<k.locationSize;kt++)m(k.location+kt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let kt=0;kt<k.locationSize;kt++)y(k.location+kt,yt/k.locationSize,K,mt,Ot*ot,(Qt+yt/k.locationSize*kt)*ot,Rt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)f(k.location+lt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<k.locationSize;lt++)m(k.location+lt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let lt=0;lt<k.locationSize;lt++)y(k.location+lt,yt/k.locationSize,K,mt,yt*ot,yt/k.locationSize*lt*ot,Rt)}}else if(G!==void 0){let mt=G[et];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(k.location,mt);break;case 3:n.vertexAttrib3fv(k.location,mt);break;case 4:n.vertexAttrib4fv(k.location,mt);break;default:n.vertexAttrib1fv(k.location,mt)}}}}T()}function U(){C();for(let M in i){let D=i[M];for(let Y in D){let z=D[Y];for(let X in z)h(z[X].object),delete z[X];delete D[Y]}delete i[M]}}function I(M){if(i[M.id]===void 0)return;let D=i[M.id];for(let Y in D){let z=D[Y];for(let X in z)h(z[X].object),delete z[X];delete D[Y]}delete i[M.id]}function E(M){for(let D in i){let Y=i[D];if(Y[M.id]===void 0)continue;let z=Y[M.id];for(let X in z)h(z[X].object),delete z[X];delete Y[M.id]}}function C(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function gm(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function xm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==un&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==ti&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Jn&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:U,maxSamples:I}}function _m(n){let t=this,e=null,i=0,s=!1,r=!1,a=new $n,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:i,y=T*4,_=f.clippingState||null;c.value=_,_=h(g,d,y,p);for(let U=0;U!==y;++U)_[U]=e[U];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let f=p+x*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(T,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function vm(n){let t=new WeakMap;function e(a,o){return o===Ho?a.mapping=ds:o===Go&&(a.mapping=fs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ho||o===Go)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new bc(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _s=class extends da{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rs=4,Sl=[.125,.215,.35,.446,.526,.582],Ci=20,Mo=new _s,wl=new $t,bo=null,So=0,wo=0,Eo=!1,Ti=(1+Math.sqrt(5))/2,ss=1/Ti,El=[new L(-Ti,ss,0),new L(Ti,ss,0),new L(-ss,0,Ti),new L(ss,0,Ti),new L(0,Ti,-ss),new L(0,Ti,ss),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],vs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bo,So,wo),this._renderer.xr.enabled=Eo,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bo=this._renderer.getRenderTarget(),So=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Ni,format:un,colorSpace:Es,depthBuffer:!1},s=Tl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tl(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(r)),this._blurMaterial=Mm(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Mo)}_sceneToCubeUV(t,e,i,s){let o=new $e(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(wl),h.toneMapping=Fn,h.autoClear=!1;let p=new Bn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Ne(new gi,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(wl),x=!0);for(let f=0;f<6;f++){let T=f%3;T===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):T===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let y=this._cubeSize;qr(s,T*y,f>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ds||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Al());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;qr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Mo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=El[(s-r-1)%El.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let f=[],T=0;for(let E=0;E<Ci;++E){let C=E/x,w=Math.exp(-C*C/2);f.push(w),E===0?T+=w:E<m&&(T+=2*w)}for(let E=0;E<f.length;E++)f[E]=f[E]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let _=this._sizeLods[s],U=3*_*(s>y-rs?s-y+rs:0),I=4*(this._cubeSize-_);qr(e,U,I,3*_,2*_),c.setRenderTarget(e),c.render(u,Mo)}};function ym(n){let t=[],e=[],i=[],s=n,r=n-rs+1+Sl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-rs?c=Sl[a-n+rs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*p),y=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let I=0;I<p;I++){let E=I%3*2/3-1,C=I>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];T.set(w,x*g*I),y.set(d,m*g*I);let M=[I,I,I,I,I,I];_.set(M,f*g*I)}let U=new Qe;U.setAttribute("position",new Pe(T,x)),U.setAttribute("uv",new Pe(y,m)),U.setAttribute("faceIndex",new Pe(_,f)),t.push(U),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tl(n,t,e){let i=new Cn(n,t,e);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Mm(n,t,e){let i=new Float32Array(Ci),s=new L(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:r0(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Al(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:r0(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Rl(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:r0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function r0(){return`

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
	`}function bm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ho||c===Go,h=c===ds||c===fs;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new vs(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new vs(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Sm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wm(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],n.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let T=p.array;x=p.version;for(let y=0,_=T.length;y<_;y+=3){let U=T[y+0],I=T[y+1],E=T[y+2];d.push(U,I,I,E,E,U)}}else if(g!==void 0){let T=g.array;x=g.version;for(let y=0,_=T.length/3-1;y<_;y+=3){let U=y+0,I=y+1,E=y+2;d.push(U,I,I,E,E,U)}}else return;let m=new(gh(d)?ua:ha)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Em(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*x[T];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Am(n,t,e){let i=new WeakMap,s=new ve;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let w=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,U=1;_>t.maxTextureSize&&(U=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let I=new Float32Array(_*U*4*u),E=new ca(I,_,U,u);E.type=Jn,E.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let D=m[M],Y=f[M],z=T[M],X=_*U*4*M;for(let J=0;J<D.count;J++){let G=J*C;p===!0&&(s.fromBufferAttribute(D,J),I[X+G+0]=s.x,I[X+G+1]=s.y,I[X+G+2]=s.z,I[X+G+3]=0),g===!0&&(s.fromBufferAttribute(Y,J),I[X+G+4]=s.x,I[X+G+5]=s.y,I[X+G+6]=s.z,I[X+G+7]=0),x===!0&&(s.fromBufferAttribute(z,J),I[X+G+8]=s.x,I[X+G+9]=s.y,I[X+G+10]=s.z,I[X+G+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new st(_,U)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Rm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var pa=class extends fn{constructor(t,e,i,s,r,a,o,c,l,h=cs){if(h!==cs&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===cs&&(i=Ii),i===void 0&&h===ms&&(i=ps),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Rn,this.minFilter=c!==void 0?c:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yh=new fn,Cl=new pa(1,1),Mh=new ca,bh=new yc,Sh=new fa,Pl=[],Il=[],Ll=new Float32Array(16),Dl=new Float32Array(9),Ul=new Float32Array(4);function As(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pl[s];if(r===void 0&&(r=new Float32Array(s),Pl[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fa(n,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Pm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function Im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function Lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function Dm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Ul.set(i),n.uniformMatrix2fv(this.addr,!1,Ul),Be(e,i)}}function Um(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Dl.set(i),n.uniformMatrix3fv(this.addr,!1,Dl),Be(e,i)}}function Nm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Ll.set(i),n.uniformMatrix4fv(this.addr,!1,Ll),Be(e,i)}}function Fm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Om(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function Bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function Vm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function Wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function Xm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Cl.compareFunction=mh,r=Cl):r=yh,e.setTexture2D(t||r,s)}function km(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bh,s)}function qm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Sh,s)}function Ym(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Mh,s)}function $m(n){switch(n){case 5126:return Cm;case 35664:return Pm;case 35665:return Im;case 35666:return Lm;case 35674:return Dm;case 35675:return Um;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return Vm;case 36294:return Hm;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Zm(n,t){n.uniform1fv(this.addr,t)}function Km(n,t){let e=As(t,this.size,2);n.uniform2fv(this.addr,e)}function Jm(n,t){let e=As(t,this.size,3);n.uniform3fv(this.addr,e)}function Qm(n,t){let e=As(t,this.size,4);n.uniform4fv(this.addr,e)}function jm(n,t){let e=As(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tg(n,t){let e=As(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function eg(n,t){let e=As(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ng(n,t){n.uniform1iv(this.addr,t)}function ig(n,t){n.uniform2iv(this.addr,t)}function sg(n,t){n.uniform3iv(this.addr,t)}function rg(n,t){n.uniform4iv(this.addr,t)}function ag(n,t){n.uniform1uiv(this.addr,t)}function og(n,t){n.uniform2uiv(this.addr,t)}function cg(n,t){n.uniform3uiv(this.addr,t)}function lg(n,t){n.uniform4uiv(this.addr,t)}function hg(n,t,e){let i=this.cache,s=t.length,r=Fa(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yh,r[a])}function ug(n,t,e){let i=this.cache,s=t.length,r=Fa(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bh,r[a])}function dg(n,t,e){let i=this.cache,s=t.length,r=Fa(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Sh,r[a])}function fg(n,t,e){let i=this.cache,s=t.length,r=Fa(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mh,r[a])}function pg(n){switch(n){case 5126:return Zm;case 35664:return Km;case 35665:return Jm;case 35666:return Qm;case 35674:return jm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return cg;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Sc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}},wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},To=/(\w+)(\])?(\[|\.)?/g;function Nl(n,t){n.seq.push(t),n.map[t.id]=t}function mg(n,t,e){let i=n.name,s=i.length;for(To.lastIndex=0;;){let r=To.exec(i),a=To.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nl(e,l===void 0?new Sc(o,n,t):new wc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ec(o),Nl(e,u)),e=u}}}var hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);mg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fl(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gg=37297,xg=0;function _g(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ol=new ne;function vg(n){he._getMatrix(Ol,he.workingColorSpace,n);let t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Na:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bl(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_g(n.getShaderSource(t),a)}else return s}function yg(n,t){let e=vg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mg(n,t){let e;switch(t){case ku:e="Linear";break;case qu:e="Reinhard";break;case Yu:e="Cineon";break;case $u:e="ACESFilmic";break;case Ku:e="AgX";break;case Ju:e="Neutral";break;case Zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yr=new L;function bg(){he.getLuminanceCoefficients(Yr);let n=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function wg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Eg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function $s(n){return n!==""}function zl(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(n){return n.replace(Tg,Rg)}var Ag=new Map;function Rg(n,t){let e=se[t];if(e===void 0){let i=Ag.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tc(e)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(n){return n.replace(Cg,Pg)}function Pg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ig(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Da?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case fs:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ug(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nh:t="ENVMAP_BLENDING_MULTIPLY";break;case Wu:t="ENVMAP_BLENDING_MIX";break;case Xu:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Fg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ig(e),l=Lg(e),h=Dg(e),u=Ug(e),d=Ng(e),p=Sg(e),g=wg(r),x=s.createProgram(),m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($s).join(`
`),f.length>0&&(f+=`
`)):(m=[Gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),f=[Gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?se.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=Tc(a),a=zl(a,e),a=Vl(a,e),o=Tc(o),o=zl(o,e),o=Vl(o,e),a=Hl(a),o=Hl(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=T+m+a,_=T+f+o,U=Fl(s,s.VERTEX_SHADER,y),I=Fl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,U),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(D){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(U).trim(),X=s.getShaderInfoLog(I).trim(),J=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,U,I);else{let et=Bl(s,U,"vertex"),k=Bl(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+et+`
`+k)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(z===""||X==="")&&(G=!1);G&&(D.diagnostics={runnable:J,programLog:Y,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(U),s.deleteShader(I),C=new hs(s,x),w=Eg(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,gg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=I,this}var Og=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rc(t),e.set(t,i)),i}},Rc=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function Bg(n,t,e,i,s,r,a){let o=new nr,c=new Ac,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,Y,z){let X=Y.fog,J=z.geometry,G=w.isMeshStandardMaterial?Y.environment:null,et=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),k=et&&et.mapping===Ua?et.image.height:null,rt=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let mt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=mt!==void 0?mt.length:0,Zt=0;J.morphAttributes.position!==void 0&&(Zt=1),J.morphAttributes.normal!==void 0&&(Zt=2),J.morphAttributes.color!==void 0&&(Zt=3);let pe,K,ot,Rt;if(rt){let xe=Dn[rt];pe=xe.vertexShader,K=xe.fragmentShader}else pe=w.vertexShader,K=w.fragmentShader,c.update(w),ot=c.getVertexShaderID(w),Rt=c.getFragmentShaderID(w);let lt=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),Qt=z.isInstancedMesh===!0,kt=z.isBatchedMesh===!0,le=!!w.map,j=!!w.matcap,at=!!et,P=!!w.aoMap,Dt=!!w.lightMap,nt=!!w.bumpMap,St=!!w.normalMap,ht=!!w.displacementMap,Wt=!!w.emissiveMap,Mt=!!w.metalnessMap,A=!!w.roughnessMap,v=w.anisotropy>0,B=w.clearcoat>0,$=w.dispersion>0,tt=w.iridescence>0,Z=w.sheen>0,Ct=w.transmission>0,ft=v&&!!w.anisotropyMap,bt=B&&!!w.clearcoatMap,ae=B&&!!w.clearcoatNormalMap,it=B&&!!w.clearcoatRoughnessMap,Et=tt&&!!w.iridescenceMap,Xt=tt&&!!w.iridescenceThicknessMap,Kt=Z&&!!w.sheenColorMap,Tt=Z&&!!w.sheenRoughnessMap,oe=!!w.specularMap,ie=!!w.specularColorMap,be=!!w.specularIntensityMap,N=Ct&&!!w.transmissionMap,pt=Ct&&!!w.thicknessMap,q=!!w.gradientMap,Q=!!w.alphaMap,_t=w.alphaTest>0,gt=!!w.alphaHash,te=!!w.extensions,Le=Fn;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Le=n.toneMapping);let ke={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:pe,fragmentShader:K,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:Rt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:kt,batchingColor:kt&&z._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&z.instanceColor!==null,instancingMorph:Qt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Es,alphaToCoverage:!!w.alphaToCoverage,map:le,matcap:j,envMap:at,envMapMode:at&&et.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:Dt,bumpMap:nt,normalMap:St,displacementMap:d&&ht,emissiveMap:Wt,normalMapObjectSpace:St&&w.normalMapType===ed,normalMapTangentSpace:St&&w.normalMapType===ph,metalnessMap:Mt,roughnessMap:A,anisotropy:v,anisotropyMap:ft,clearcoat:B,clearcoatMap:bt,clearcoatNormalMap:ae,clearcoatRoughnessMap:it,dispersion:$,iridescence:tt,iridescenceMap:Et,iridescenceThicknessMap:Xt,sheen:Z,sheenColorMap:Kt,sheenRoughnessMap:Tt,specularMap:oe,specularColorMap:ie,specularIntensityMap:be,transmission:Ct,transmissionMap:N,thicknessMap:pt,gradientMap:q,opaque:w.transparent===!1&&w.blending===os&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:gt,combine:w.combine,mapUv:le&&x(w.map.channel),aoMapUv:P&&x(w.aoMap.channel),lightMapUv:Dt&&x(w.lightMap.channel),bumpMapUv:nt&&x(w.bumpMap.channel),normalMapUv:St&&x(w.normalMap.channel),displacementMapUv:ht&&x(w.displacementMap.channel),emissiveMapUv:Wt&&x(w.emissiveMap.channel),metalnessMapUv:Mt&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:ft&&x(w.anisotropyMap.channel),clearcoatMapUv:bt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(w.sheenRoughnessMap.channel),specularMapUv:oe&&x(w.specularMap.channel),specularColorMapUv:ie&&x(w.specularColorMap.channel),specularIntensityMapUv:be&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:pt&&x(w.thicknessMap.channel),alphaMapUv:Q&&x(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(St||v),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!J.attributes.uv&&(le||Q),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:z.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Le,decodeVideoTexture:le&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zn,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:te&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&w.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function f(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(T(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function T(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let M=g[w.type],D;if(M){let Y=Dn[M];D=Ad.clone(Y.uniforms)}else D=w.uniforms;return D}function U(w,M){let D;for(let Y=0,z=h.length;Y<z;Y++){let X=h[Y];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new Fg(n,M,w,r),h.push(D)),D}function I(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:U,releaseProgram:I,releaseShaderCache:E,programs:h,dispose:C}}function zg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Vg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xl(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,g,x,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Vg),i.length>1&&i.sort(d||Wl),s.length>1&&s.sort(d||Wl)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Hg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xl,n.set(i,[a])):s>=r.length?(a=new Xl,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new $t};break;case"SpotLight":e={position:new L,direction:new L,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Wg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xg=0;function kg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qg(n){let t=new Gg,e=Wg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new ye,a=new ye;function o(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,T=0,y=0,_=0,U=0,I=0,E=0;l.sort(kg);for(let w=0,M=l.length;w<M;w++){let D=l[w],Y=D.color,z=D.intensity,X=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=Y.r*z,u+=Y.g*z,d+=Y.b*z;else if(D.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(D.sh.coefficients[G],z);E++}else if(D.isDirectionalLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let et=D.shadow,k=e.get(D);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=D.shadow.matrix,T++}i.directional[p]=G,p++}else if(D.isSpotLight){let G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(Y).multiplyScalar(z),G.distance=X,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,i.spot[x]=G;let et=D.shadow;if(D.map&&(i.spotLightMap[U]=D.map,U++,et.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[x]=et.matrix,D.castShadow){let k=e.get(D);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=J,_++}x++}else if(D.isRectAreaLight){let G=t.get(D);G.color.copy(Y).multiplyScalar(z),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=G,m++}else if(D.isPointLight){let G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){let et=D.shadow,k=e.get(D);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=J,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=G,g++}else if(D.isHemisphereLight){let G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(z),G.groundColor.copy(D.groundColor).multiplyScalar(z),i.hemi[f]=G,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==T||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==U||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+U-I,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=T,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=U,C.numLightProbes=E,i.version=Xg++)}function c(l,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,T=l.length;f<T;f++){let y=l[f];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function kl(n){let t=new qg(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Yg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kl(n),t.set(s,[o])):r>=a.length?(o=new kl(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cc=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
}`;function Kg(n,t,e){let i=new ir,s=new st,r=new st,a=new ve,o=new Cc({depthPacking:td}),c=new Pc,l={},h=e.maxTextureSize,u={[pi]:Ze,[Ze]:pi,[Zn]:Zn},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:$g,fragmentShader:Zg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let f=this.type;this.render=function(I,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(dn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=f!==Yn&&this.type===Yn,X=f===Yn&&this.type!==Yn;for(let J=0,G=I.length;J<G;J++){let et=I[J],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let rt=k.getFrameExtents();if(s.multiply(rt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y)),k.map===null||z===!0||X===!0){let yt=this.type!==Yn?{minFilter:Rn,magFilter:Rn}:{};k.map!==null&&k.map.dispose(),k.map=new Cn(s.x,s.y,yt),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let mt=k.getViewportCount();for(let yt=0;yt<mt;yt++){let Zt=k.getViewport(yt);a.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),Y.viewport(a),k.updateMatrices(et,yt),i=k.getFrustum(),_(E,C,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===Yn&&T(k,C),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,D)};function T(I,E){let C=t.update(x);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,x,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(E,null,C,p,x,null)}function y(I,E,C,w){let M=null,D=C.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(D!==void 0)M=D;else if(M=C.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let Y=M.uuid,z=E.uuid,X=l[Y];X===void 0&&(X={},l[Y]=X);let J=X[z];J===void 0&&(J=M.clone(),X[z]=J,E.addEventListener("dispose",U)),M=J}if(M.visible=E.visible,M.wireframe=E.wireframe,w===Yn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=n.properties.get(M);Y.light=C}return M}function _(I,E,C,w,M){if(I.visible===!1)return;if(I.layers.test(E.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Yn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,I.matrixWorld);let z=t.update(I),X=I.material;if(Array.isArray(X)){let J=z.groups;for(let G=0,et=J.length;G<et;G++){let k=J[G],rt=X[k.materialIndex];if(rt&&rt.visible){let mt=y(I,rt,w,M);I.onBeforeShadow(n,I,E,C,z,mt,k),n.renderBufferDirect(C,null,z,mt,I,k),I.onAfterShadow(n,I,E,C,z,mt,k)}}}else if(X.visible){let J=y(I,X,w,M);I.onBeforeShadow(n,I,E,C,z,J,null),n.renderBufferDirect(C,null,z,J,I,null),I.onAfterShadow(n,I,E,C,z,J,null)}}let Y=I.children;for(let z=0,X=Y.length;z<X;z++)_(Y[z],E,C,w,M)}function U(I){I.target.removeEventListener("dispose",U);for(let C in l){let w=l[C],M=I.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Jg={[Uo]:No,[Fo]:zo,[Oo]:Vo,[us]:Bo,[No]:Uo,[zo]:Fo,[Vo]:Oo,[Bo]:us};function Qg(n,t){function e(){let N=!1,pt=new ve,q=null,Q=new ve(0,0,0,0);return{setMask:function(_t){q!==_t&&!N&&(n.colorMask(_t,_t,_t,_t),q=_t)},setLocked:function(_t){N=_t},setClear:function(_t,gt,te,Le,ke){ke===!0&&(_t*=Le,gt*=Le,te*=Le),pt.set(_t,gt,te,Le),Q.equals(pt)===!1&&(n.clearColor(_t,gt,te,Le),Q.copy(pt))},reset:function(){N=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let N=!1,pt=!1,q=null,Q=null,_t=null;return{setReversed:function(gt){if(pt!==gt){let te=t.get("EXT_clip_control");pt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let Le=_t;_t=null,this.setClear(Le)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?lt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(gt){q!==gt&&!N&&(n.depthMask(gt),q=gt)},setFunc:function(gt){if(pt&&(gt=Jg[gt]),Q!==gt){switch(gt){case Uo:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Fo:n.depthFunc(n.LESS);break;case us:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case Bo:n.depthFunc(n.GEQUAL);break;case zo:n.depthFunc(n.GREATER);break;case Vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=gt}},setLocked:function(gt){N=gt},setClear:function(gt){_t!==gt&&(pt&&(gt=1-gt),n.clearDepth(gt),_t=gt)},reset:function(){N=!1,q=null,Q=null,_t=null,pt=!1}}}function s(){let N=!1,pt=null,q=null,Q=null,_t=null,gt=null,te=null,Le=null,ke=null;return{setTest:function(xe){N||(xe?lt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(xe){pt!==xe&&!N&&(n.stencilMask(xe),pt=xe)},setFunc:function(xe,Sn,Vn){(q!==xe||Q!==Sn||_t!==Vn)&&(n.stencilFunc(xe,Sn,Vn),q=xe,Q=Sn,_t=Vn)},setOp:function(xe,Sn,Vn){(gt!==xe||te!==Sn||Le!==Vn)&&(n.stencilOp(xe,Sn,Vn),gt=xe,te=Sn,Le=Vn)},setLocked:function(xe){N=xe},setClear:function(xe){ke!==xe&&(n.clearStencil(xe),ke=xe)},reset:function(){N=!1,pt=null,q=null,Q=null,_t=null,gt=null,te=null,Le=null,ke=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,y=null,_=null,U=null,I=null,E=new $t(0,0,0),C=0,w=!1,M=null,D=null,Y=null,z=null,X=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,et=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=et>=2);let rt=null,mt={},yt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),pe=new ve().fromArray(yt),K=new ve().fromArray(Zt);function ot(N,pt,q,Q){let _t=new Uint8Array(4),gt=n.createTexture();n.bindTexture(N,gt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<q;te++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(pt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return gt}let Rt={};Rt[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(n.DEPTH_TEST),a.setFunc(us),nt(!1),St($0),lt(n.CULL_FACE),P(dn);function lt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Qt(N,pt){return u[N]!==pt?(n.bindFramebuffer(N,pt),u[N]=pt,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function kt(N,pt){let q=p,Q=!1;if(N){q=d.get(pt),q===void 0&&(q=[],d.set(pt,q));let _t=N.textures;if(q.length!==_t.length||q[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,te=_t.length;gt<te;gt++)q[gt]=n.COLOR_ATTACHMENT0+gt;q.length=_t.length,Q=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,Q=!0);Q&&n.drawBuffers(q)}function le(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let j={[Ai]:n.FUNC_ADD,[Tu]:n.FUNC_SUBTRACT,[Au]:n.FUNC_REVERSE_SUBTRACT};j[Ru]=n.MIN,j[Cu]=n.MAX;let at={[Pu]:n.ZERO,[Iu]:n.ONE,[Lu]:n.SRC_COLOR,[Lo]:n.SRC_ALPHA,[Bu]:n.SRC_ALPHA_SATURATE,[Fu]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[Do]:n.ONE_MINUS_SRC_ALPHA,[Ou]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Gu]:n.ONE_MINUS_CONSTANT_ALPHA};function P(N,pt,q,Q,_t,gt,te,Le,ke,xe){if(N===dn){x===!0&&(Ot(n.BLEND),x=!1);return}if(x===!1&&(lt(n.BLEND),x=!0),N!==Eu){if(N!==m||xe!==w){if((f!==Ai||_!==Ai)&&(n.blendEquation(n.FUNC_ADD),f=Ai,_=Ai),xe)switch(N){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFunc(n.ONE,n.ONE);break;case Z0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case K0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Z0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case K0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}T=null,y=null,U=null,I=null,E.set(0,0,0),C=0,m=N,w=xe}return}_t=_t||pt,gt=gt||q,te=te||Q,(pt!==f||_t!==_)&&(n.blendEquationSeparate(j[pt],j[_t]),f=pt,_=_t),(q!==T||Q!==y||gt!==U||te!==I)&&(n.blendFuncSeparate(at[q],at[Q],at[gt],at[te]),T=q,y=Q,U=gt,I=te),(Le.equals(E)===!1||ke!==C)&&(n.blendColor(Le.r,Le.g,Le.b,ke),E.copy(Le),C=ke),m=N,w=!1}function Dt(N,pt){N.side===Zn?Ot(n.CULL_FACE):lt(n.CULL_FACE);let q=N.side===Ze;pt&&(q=!q),nt(q),N.blending===os&&N.transparent===!1?P(dn):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function St(N){N!==bu?(lt(n.CULL_FACE),N!==D&&(N===$0?n.cullFace(n.BACK):N===Su?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),D=N}function ht(N){N!==Y&&(G&&n.lineWidth(N),Y=N)}function Wt(N,pt,q){N?(lt(n.POLYGON_OFFSET_FILL),(z!==pt||X!==q)&&(n.polygonOffset(pt,q),z=pt,X=q)):Ot(n.POLYGON_OFFSET_FILL)}function Mt(N){N?lt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function A(N){N===void 0&&(N=n.TEXTURE0+J-1),rt!==N&&(n.activeTexture(N),rt=N)}function v(N,pt,q){q===void 0&&(rt===null?q=n.TEXTURE0+J-1:q=rt);let Q=mt[q];Q===void 0&&(Q={type:void 0,texture:void 0},mt[q]=Q),(Q.type!==N||Q.texture!==pt)&&(rt!==q&&(n.activeTexture(q),rt=q),n.bindTexture(N,pt||Rt[N]),Q.type=N,Q.texture=pt)}function B(){let N=mt[rt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(N){pe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),pe.copy(N))}function Tt(N){K.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function oe(N,pt){let q=l.get(pt);q===void 0&&(q=new WeakMap,l.set(pt,q));let Q=q.get(N);Q===void 0&&(Q=n.getUniformBlockIndex(pt,N.name),q.set(N,Q))}function ie(N,pt){let Q=l.get(pt).get(N);c.get(pt)!==Q&&(n.uniformBlockBinding(pt,Q,N.__bindingPointIndex),c.set(pt,Q))}function be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},rt=null,mt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,y=null,_=null,U=null,I=null,E=new $t(0,0,0),C=0,w=!1,M=null,D=null,Y=null,z=null,X=null,pe.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ot,bindFramebuffer:Qt,drawBuffers:kt,useProgram:le,setBlending:P,setMaterial:Dt,setFlipSided:nt,setCullFace:St,setLineWidth:ht,setPolygonOffset:Wt,setScissorTest:Mt,activeTexture:A,bindTexture:v,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:Et,texImage3D:Xt,updateUBOMapping:oe,uniformBlockBinding:ie,texStorage2D:ae,texStorage3D:it,texSubImage2D:Z,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Kt,viewport:Tt,reset:be}}function ql(n,t,e,i){let s=jg(i);switch(e){case oh:return n*t;case lh:return n*t;case hh:return n*t*2;case uh:return n*t/s.components*s.byteLength;case n0:return n*t/s.components*s.byteLength;case dh:return n*t*2/s.components*s.byteLength;case i0:return n*t*2/s.components*s.byteLength;case ch:return n*t*3/s.components*s.byteLength;case un:return n*t*4/s.components*s.byteLength;case s0:return n*t*4/s.components*s.byteLength;case Qr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:case Yo:return Math.max(n,16)*Math.max(t,8)/4;case Xo:case qo:return Math.max(n,8)*Math.max(t,8)/2;case $o:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case na:case uc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case fh:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jg(n){switch(n){case ti:case sh:return{byteLength:1,components:1};case tr:case rh:case Ni:return{byteLength:2,components:1};case t0:case e0:return{byteLength:2,components:4};case Ii:case jc:case Jn:return{byteLength:4,components:1};case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function t1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):aa("canvas")}function x(A,v,B){let $=1,tt=Mt(A);if((tt.width>B||tt.height>B)&&($=B/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor($*tt.width),Ct=Math.floor($*tt.height);u===void 0&&(u=g(Z,Ct));let ft=v?g(Z,Ct):u;return ft.width=Z,ft.height=Ct,ft.getContext("2d").drawImage(A,0,0,Z,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Ct+")."),ft}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,v,B,$,tt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=v;if(v===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),v===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),v===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),v===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),v===n.RGBA){let Ct=tt?Na:he.getTransfer($);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=Ct===_e?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,v){let B;return A?v===null||v===Ii||v===ps?B=n.DEPTH24_STENCIL8:v===Jn?B=n.DEPTH32F_STENCIL8:v===tr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ii||v===ps?B=n.DEPTH_COMPONENT24:v===Jn?B=n.DEPTH_COMPONENT32F:v===tr&&(B=n.DEPTH_COMPONENT16),B}function U(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Rn&&A.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function I(A){let v=A.target;v.removeEventListener("dispose",I),C(v),v.isVideoTexture&&h.delete(v)}function E(A){let v=A.target;v.removeEventListener("dispose",E),M(v)}function C(A){let v=i.get(A);if(v.__webglInit===void 0)return;let B=A.source,$=d.get(B);if($){let tt=$[v.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(A),Object.keys($).length===0&&d.delete(B)}i.remove(A)}function w(A){let v=i.get(A);n.deleteTexture(v.__webglTexture);let B=A.source,$=d.get(B);delete $[v.__cacheKey],a.memory.textures--}function M(A){let v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let tt=0;tt<v.__webglFramebuffer[$].length;tt++)n.deleteFramebuffer(v.__webglFramebuffer[$][tt]);else n.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)n.deleteFramebuffer(v.__webglFramebuffer[$]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=A.textures;for(let $=0,tt=B.length;$<tt;$++){let Z=i.get(B[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(B[$])}i.remove(A)}let D=0;function Y(){D=0}function z(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function X(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function J(A,v){let B=i.get(A);if(A.isVideoTexture&&ht(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,A,v);return}}e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+v)}function G(A,v){let B=i.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+v)}function et(A,v){let B=i.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,v);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+v)}function k(A,v){let B=i.get(A);if(A.version>0&&B.__version!==A.version){ot(B,A,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+v)}let rt={[js]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},mt={[Rn]:n.NEAREST,[Qu]:n.NEAREST_MIPMAP_NEAREST,[Ar]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Ka]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},yt={[nd]:n.NEVER,[cd]:n.ALWAYS,[id]:n.LESS,[mh]:n.LEQUAL,[sd]:n.EQUAL,[od]:n.GEQUAL,[rd]:n.GREATER,[ad]:n.NOTEQUAL};function Zt(A,v){if(v.type===Jn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===hn||v.magFilter===Ka||v.magFilter===Ar||v.magFilter===Kn||v.minFilter===hn||v.minFilter===Ka||v.minFilter===Ar||v.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,rt[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,rt[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,rt[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,mt[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,yt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Rn||v.minFilter!==Ar&&v.minFilter!==Kn||v.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function pe(A,v){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",I));let $=v.source,tt=d.get($);tt===void 0&&(tt={},d.set($,tt));let Z=X(v);if(Z!==A.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),tt[Z].usedTimes++;let Ct=tt[A.__cacheKey];Ct!==void 0&&(tt[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(v)),A.__cacheKey=Z,A.__webglTexture=tt[Z].texture}return B}function K(A,v,B){let $=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=n.TEXTURE_3D);let tt=pe(A,v),Z=v.source;e.bindTexture($,A.__webglTexture,n.TEXTURE0+B);let Ct=i.get(Z);if(Z.version!==Ct.__version||tt===!0){e.activeTexture(n.TEXTURE0+B);let ft=he.getPrimaries(he.workingColorSpace),bt=v.colorSpace===Un?null:he.getPrimaries(v.colorSpace),ae=v.colorSpace===Un||ft===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let it=x(v.image,!1,s.maxTextureSize);it=Wt(v,it);let Et=r.convert(v.format,v.colorSpace),Xt=r.convert(v.type),Kt=y(v.internalFormat,Et,Xt,v.colorSpace,v.isVideoTexture);Zt($,v);let Tt,oe=v.mipmaps,ie=v.isVideoTexture!==!0,be=Ct.__version===void 0||tt===!0,N=Z.dataReady,pt=U(v,it);if(v.isDepthTexture)Kt=_(v.format===ms,v.type),be&&(ie?e.texStorage2D(n.TEXTURE_2D,1,Kt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Kt,it.width,it.height,0,Et,Xt,null));else if(v.isDataTexture)if(oe.length>0){ie&&be&&e.texStorage2D(n.TEXTURE_2D,pt,Kt,oe[0].width,oe[0].height);for(let q=0,Q=oe.length;q<Q;q++)Tt=oe[q],ie?N&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,q,Kt,Tt.width,Tt.height,0,Et,Xt,Tt.data);v.generateMipmaps=!1}else ie?(be&&e.texStorage2D(n.TEXTURE_2D,pt,Kt,it.width,it.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,Et,Xt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Kt,it.width,it.height,0,Et,Xt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ie&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Kt,oe[0].width,oe[0].height,it.depth);for(let q=0,Q=oe.length;q<Q;q++)if(Tt=oe[q],v.format!==un)if(Et!==null)if(ie){if(N)if(v.layerUpdates.size>0){let _t=ql(Tt.width,Tt.height,v.format,v.type);for(let gt of v.layerUpdates){let te=Tt.data.subarray(gt*_t/Tt.data.BYTES_PER_ELEMENT,(gt+1)*_t/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,gt,Tt.width,Tt.height,1,Et,te)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,it.depth,Et,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Kt,Tt.width,Tt.height,it.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Tt.width,Tt.height,it.depth,Et,Xt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Kt,Tt.width,Tt.height,it.depth,0,Et,Xt,Tt.data)}else{ie&&be&&e.texStorage2D(n.TEXTURE_2D,pt,Kt,oe[0].width,oe[0].height);for(let q=0,Q=oe.length;q<Q;q++)Tt=oe[q],v.format!==un?Et!==null?ie?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?N&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Tt.width,Tt.height,Et,Xt,Tt.data):e.texImage2D(n.TEXTURE_2D,q,Kt,Tt.width,Tt.height,0,Et,Xt,Tt.data)}else if(v.isDataArrayTexture)if(ie){if(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Kt,it.width,it.height,it.depth),N)if(v.layerUpdates.size>0){let q=ql(it.width,it.height,v.format,v.type);for(let Q of v.layerUpdates){let _t=it.data.subarray(Q*q/it.data.BYTES_PER_ELEMENT,(Q+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,Et,Xt,_t)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Et,Xt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Kt,it.width,it.height,it.depth,0,Et,Xt,it.data);else if(v.isData3DTexture)ie?(be&&e.texStorage3D(n.TEXTURE_3D,pt,Kt,it.width,it.height,it.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Et,Xt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Kt,it.width,it.height,it.depth,0,Et,Xt,it.data);else if(v.isFramebufferTexture){if(be)if(ie)e.texStorage2D(n.TEXTURE_2D,pt,Kt,it.width,it.height);else{let q=it.width,Q=it.height;for(let _t=0;_t<pt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Kt,q,Q,0,Et,Xt,null),q>>=1,Q>>=1}}else if(oe.length>0){if(ie&&be){let q=Mt(oe[0]);e.texStorage2D(n.TEXTURE_2D,pt,Kt,q.width,q.height)}for(let q=0,Q=oe.length;q<Q;q++)Tt=oe[q],ie?N&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Et,Xt,Tt):e.texImage2D(n.TEXTURE_2D,q,Kt,Et,Xt,Tt);v.generateMipmaps=!1}else if(ie){if(be){let q=Mt(it);e.texStorage2D(n.TEXTURE_2D,pt,Kt,q.width,q.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Xt,it)}else e.texImage2D(n.TEXTURE_2D,0,Kt,Et,Xt,it);m(v)&&f($),Ct.__version=Z.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ot(A,v,B){if(v.image.length!==6)return;let $=pe(A,v),tt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);let Z=i.get(tt);if(tt.version!==Z.__version||$===!0){e.activeTexture(n.TEXTURE0+B);let Ct=he.getPrimaries(he.workingColorSpace),ft=v.colorSpace===Un?null:he.getPrimaries(v.colorSpace),bt=v.colorSpace===Un||Ct===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ae=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,Et=[];for(let Q=0;Q<6;Q++)!ae&&!it?Et[Q]=x(v.image[Q],!0,s.maxCubemapSize):Et[Q]=it?v.image[Q].image:v.image[Q],Et[Q]=Wt(v,Et[Q]);let Xt=Et[0],Kt=r.convert(v.format,v.colorSpace),Tt=r.convert(v.type),oe=y(v.internalFormat,Kt,Tt,v.colorSpace),ie=v.isVideoTexture!==!0,be=Z.__version===void 0||$===!0,N=tt.dataReady,pt=U(v,Xt);Zt(n.TEXTURE_CUBE_MAP,v);let q;if(ae){ie&&be&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,oe,Xt.width,Xt.height);for(let Q=0;Q<6;Q++){q=Et[Q].mipmaps;for(let _t=0;_t<q.length;_t++){let gt=q[_t];v.format!==un?Kt!==null?ie?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,Kt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,oe,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,Kt,Tt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,oe,gt.width,gt.height,0,Kt,Tt,gt.data)}}}else{if(q=v.mipmaps,ie&&be){q.length>0&&pt++;let Q=Mt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,oe,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){ie?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Et[Q].width,Et[Q].height,Kt,Tt,Et[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,oe,Et[Q].width,Et[Q].height,0,Kt,Tt,Et[Q].data);for(let _t=0;_t<q.length;_t++){let te=q[_t].image[Q].image;ie?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,te.width,te.height,Kt,Tt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,oe,te.width,te.height,0,Kt,Tt,te.data)}}else{ie?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Kt,Tt,Et[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,oe,Kt,Tt,Et[Q]);for(let _t=0;_t<q.length;_t++){let gt=q[_t];ie?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Kt,Tt,gt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,oe,Kt,Tt,gt.image[Q])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),Z.__version=tt.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Rt(A,v,B,$,tt,Z){let Ct=r.convert(B.format,B.colorSpace),ft=r.convert(B.type),bt=y(B.internalFormat,Ct,ft,B.colorSpace),ae=i.get(v),it=i.get(B);if(it.__renderTarget=v,!ae.__hasExternalTextures){let Et=Math.max(1,v.width>>Z),Xt=Math.max(1,v.height>>Z);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,bt,Et,Xt,v.depth,0,Ct,ft,null):e.texImage2D(tt,Z,bt,Et,Xt,0,Ct,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),St(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,tt,it.__webglTexture,0,nt(v)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,tt,it.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(A,v,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){let $=v.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Z=_(v.stencilBuffer,tt),Ct=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=nt(v);St(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Z,v.width,v.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,A)}else{let $=v.textures;for(let tt=0;tt<$.length;tt++){let Z=$[tt],Ct=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),bt=y(Z.internalFormat,Ct,ft,Z.colorSpace),ae=nt(v);B&&St(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,bt,v.width,v.height):St(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,bt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,bt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(v.depthTexture);$.__renderTarget=v,(!$.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J(v.depthTexture,0);let tt=$.__webglTexture,Z=nt(v);if(v.depthTexture.format===cs)St(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(v.depthTexture.format===ms)St(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Qt(A){let v=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=$}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ot(v.__webglFramebuffer,A)}else if(B){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=n.createRenderbuffer(),lt(v.__webglDepthbuffer[$],A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),lt(v.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(A,v,B){let $=i.get(A);v!==void 0&&Rt($.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Qt(A)}function le(A){let v=A.texture,B=i.get(A),$=i.get(v);A.addEventListener("dispose",E);let tt=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ct=tt.length>1;if(Ct||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=v.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ft]=[];for(let bt=0;bt<v.mipmaps.length;bt++)B.__webglFramebuffer[ft][bt]=n.createFramebuffer()}else B.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ft=0;ft<v.mipmaps.length;ft++)B.__webglFramebuffer[ft]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ft=0,bt=tt.length;ft<bt;ft++){let ae=i.get(tt[ft]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&St(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){let bt=tt[ft];B.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ft]);let ae=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),Et=y(bt.internalFormat,ae,it,bt.colorSpace,A.isXRRenderTarget===!0),Xt=nt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Et,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,B.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,v);for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)Rt(B.__webglFramebuffer[ft][bt],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else Rt(B.__webglFramebuffer[ft],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(v)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,bt=tt.length;ft<bt;ft++){let ae=tt[ft],it=i.get(ae);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Zt(n.TEXTURE_2D,ae),Rt(B.__webglFramebuffer,A,ae,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),m(ae)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,$.__webglTexture),Zt(ft,v),v.mipmaps&&v.mipmaps.length>0)for(let bt=0;bt<v.mipmaps.length;bt++)Rt(B.__webglFramebuffer[bt],A,v,n.COLOR_ATTACHMENT0,ft,bt);else Rt(B.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,ft,0);m(v)&&f(ft),e.unbindTexture()}A.depthBuffer&&Qt(A)}function j(A){let v=A.textures;for(let B=0,$=v.length;B<$;B++){let tt=v[B];if(m(tt)){let Z=T(A),Ct=i.get(tt).__webglTexture;e.bindTexture(Z,Ct),f(Z),e.unbindTexture()}}}let at=[],P=[];function Dt(A){if(A.samples>0){if(St(A)===!1){let v=A.textures,B=A.width,$=A.height,tt=n.COLOR_BUFFER_BIT,Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(A),ft=v.length>1;if(ft)for(let bt=0;bt<v.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<v.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let ae=i.get(v[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,B,$,0,0,B,$,tt,n.NEAREST),c===!0&&(at.length=0,P.length=0,at.push(n.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(at.push(Z),P.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<v.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let ae=i.get(v[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,ae,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function nt(A){return Math.min(s.maxSamples,A.samples)}function St(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(A){let v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Wt(A,v){let B=A.colorSpace,$=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Es&&B!==Un&&(he.getTransfer(B)===_e?($!==un||tt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Mt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=k,this.rebindTextures=kt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=St}function e1(n,t){function e(i,s=Un){let r,a=he.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===t0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===e0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Ni)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===ch)return n.RGB;if(i===un)return n.RGBA;if(i===lh)return n.LUMINANCE;if(i===hh)return n.LUMINANCE_ALPHA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ms)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===n0)return n.RED_INTEGER;if(i===dh)return n.RG;if(i===i0)return n.RG_INTEGER;if(i===s0)return n.RGBA_INTEGER;if(i===Qr||i===jr||i===ta||i===ea)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===ko||i===qo||i===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Zo||i===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Zo)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jo||i===Qo||i===jo||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===na||i===uc||i===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===na)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===fc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===na)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ic=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Nn=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},n1={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),f=this._getHandJoint(l,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},i1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s1=`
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

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vn({vertexShader:i1,fragmentShader:s1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new xs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dc=class extends mi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,x=new Lc,m=e.getContextAttributes(),f=null,T=null,y=[],_=[],U=new st,I=null,E=new $e;E.viewport=new ve;let C=new $e;C.viewport=new ve;let w=[E,C],M=new Ic,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=y[K];return ot===void 0&&(ot=new Zs,y[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=y[K];return ot===void 0&&(ot=new Zs,y[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=y[K];return ot===void 0&&(ot=new Zs,y[K]=ot),ot.getHandSpace()};function z(K){let ot=_.indexOf(K.inputSource);if(ot===-1)return;let Rt=y[ot];Rt!==void 0&&(Rt.update(K.inputSource,K.frame,l||a),Rt.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let K=0;K<y.length;K++){let ot=_[K];ot!==null&&(_[K]=null,y[K].disconnect(ot))}D=null,Y=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,pe.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Cn(p.framebufferWidth,p.framebufferHeight,{format:un,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,Rt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?ms:cs,Rt=m.stencil?ps:Ii);let Ot={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Cn(d.textureWidth,d.textureHeight,{format:un,type:ti,depthTexture:new pa(d.textureWidth,d.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(K){for(let ot=0;ot<K.removed.length;ot++){let Rt=K.removed[ot],lt=_.indexOf(Rt);lt>=0&&(_[lt]=null,y[lt].disconnect(Rt))}for(let ot=0;ot<K.added.length;ot++){let Rt=K.added[ot],lt=_.indexOf(Rt);if(lt===-1){for(let Qt=0;Qt<y.length;Qt++)if(Qt>=_.length){_.push(Rt),lt=Qt;break}else if(_[Qt]===null){_[Qt]=Rt,lt=Qt;break}if(lt===-1)break}let Ot=y[lt];Ot&&Ot.connect(Rt)}}let G=new L,et=new L;function k(K,ot,Rt){G.setFromMatrixPosition(ot.matrixWorld),et.setFromMatrixPosition(Rt.matrixWorld);let lt=G.distanceTo(et),Ot=ot.projectionMatrix.elements,Qt=Rt.projectionMatrix.elements,kt=Ot[14]/(Ot[10]-1),le=Ot[14]/(Ot[10]+1),j=(Ot[9]+1)/Ot[5],at=(Ot[9]-1)/Ot[5],P=(Ot[8]-1)/Ot[0],Dt=(Qt[8]+1)/Qt[0],nt=kt*P,St=kt*Dt,ht=lt/(-P+Dt),Wt=ht*-P;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Wt),K.translateZ(ht),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ot[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Mt=kt+ht,A=le+ht,v=nt-Wt,B=St+(lt-Wt),$=j*le/A*Mt,tt=at*le/A*Mt;K.projectionMatrix.makePerspective(v,B,$,tt,Mt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function rt(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ot=K.near,Rt=K.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),M.near=C.near=E.near=ot,M.far=C.far=E.far=Rt,(D!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,Y=M.far),E.layers.mask=K.layers.mask|2,C.layers.mask=K.layers.mask|4,M.layers.mask=E.layers.mask|C.layers.mask;let lt=K.parent,Ot=M.cameras;rt(M,lt);for(let Qt=0;Qt<Ot.length;Qt++)rt(Ot[Qt],lt);Ot.length===2?k(M,E,C):M.projectionMatrix.copy(E.projectionMatrix),mt(K,M,lt)};function mt(K,ot,Rt){Rt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(Rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let yt=null;function Zt(K,ot){if(h=ot.getViewerPose(l||a),g=ot,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let lt=!1;Rt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let Qt=0;Qt<Rt.length;Qt++){let kt=Rt[Qt],le=null;if(p!==null)le=p.getViewport(kt);else{let at=u.getViewSubImage(d,kt);le=at.viewport,Qt===0&&(t.setRenderTargetTextures(T,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(T))}let j=w[Qt];j===void 0&&(j=new $e,j.layers.enable(Qt),j.viewport=new ve,w[Qt]=j),j.matrix.fromArray(kt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(kt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(le.x,le.y,le.width,le.height),Qt===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(j)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Qt=u.getDepthInformation(Rt[0]);Qt&&Qt.isValid&&Qt.texture&&x.init(t,Qt,s.renderState)}}for(let Rt=0;Rt<y.length;Rt++){let lt=_[Rt],Ot=y[Rt];lt!==null&&Ot!==void 0&&Ot.update(lt,ot,l||a)}yt&&yt(K,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let pe=new vh;pe.setAnimationLoop(Zt),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}},Ei=new _n,r1=new ye;function a1(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,_h(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,T,y):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f),y=T.envMap,_=T.envMapRotation;y&&(m.envMap.value=y,Ei.copy(_),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(r1.makeRotationFromEuler(Ei)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,T,y){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=y*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o1(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,y){let _=y.program;i.uniformBlockBinding(T,_)}function l(T,y){let _=s[T.id];_===void 0&&(g(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));let U=y.program;i.updateUBOMapping(T,U);let I=t.render.frame;r[T.id]!==I&&(d(T),r[T.id]=I)}function h(T){let y=u();T.__bindingPointIndex=y;let _=n.createBuffer(),U=T.__size,I=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,U,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let y=s[T.id],_=T.uniforms,U=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let I=0,E=_.length;I<E;I++){let C=Array.isArray(_[I])?_[I]:[_[I]];for(let w=0,M=C.length;w<M;w++){let D=C[w];if(p(D,I,w,U)===!0){let Y=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],X=0;for(let J=0;J<z.length;J++){let G=z[J],et=x(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,Y+X,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,X),X+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,y,_,U){let I=T.value,E=y+"_"+_;if(U[E]===void 0)return typeof I=="number"||typeof I=="boolean"?U[E]=I:U[E]=I.clone(),!0;{let C=U[E];if(typeof I=="number"||typeof I=="boolean"){if(C!==I)return U[E]=I,!0}else if(C.equals(I)===!1)return C.copy(I),!0}return!1}function g(T){let y=T.uniforms,_=0,U=16;for(let E=0,C=y.length;E<C;E++){let w=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,D=w.length;M<D;M++){let Y=w[M],z=Array.isArray(Y.value)?Y.value:[Y.value];for(let X=0,J=z.length;X<J;X++){let G=z[X],et=x(G),k=_%U,rt=k%et.boundary,mt=k+rt;_+=rt,mt!==0&&U-mt<et.storage&&(_+=U-mt),Y.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=_,_+=et.storage}}}let I=_%U;return I>0&&(_+=U-I),T.__size=_,T.__cache={},this}function x(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var ma=class{constructor(t={}){let{canvas:e=hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,T=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=Fn,this.toneMappingExposure=1;let _=this,U=!1,I=0,E=0,C=null,w=-1,M=null,D=new ve,Y=new ve,z=null,X=new $t(0),J=0,G=e.width,et=e.height,k=1,rt=null,mt=null,yt=new ve(0,0,G,et),Zt=new ve(0,0,G,et),pe=!1,K=new ir,ot=!1,Rt=!1,lt=new ye,Ot=new ye,Qt=new L,kt=new ve,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function at(){return C===null?k:1}let P=i;function Dt(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){let F="webgl2";if(P=Dt(F,S),P===null)throw Dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let nt,St,ht,Wt,Mt,A,v,B,$,tt,Z,Ct,ft,bt,ae,it,Et,Xt,Kt,Tt,oe,ie,be,N;function pt(){nt=new Sm(P),nt.init(),ie=new e1(P,nt),St=new xm(P,nt,t,ie),ht=new Qg(P,nt),St.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),Wt=new Tm(P),Mt=new zg,A=new t1(P,nt,ht,Mt,St,ie,Wt),v=new vm(_),B=new bm(_),$=new Ld(P),be=new mm(P,$),tt=new wm(P,$,Wt,be),Z=new Rm(P,tt,$,Wt),Kt=new Am(P,St,A),it=new _m(Mt),Ct=new Bg(_,v,B,nt,St,be,it),ft=new a1(_,Mt),bt=new Hg,ae=new Yg(nt),Xt=new pm(_,v,B,ht,Z,p,c),Et=new Kg(_,Z,St),N=new o1(P,Wt,St,ht),Tt=new gm(P,nt,Wt),oe=new Em(P,nt,Wt),Wt.programs=Ct.programs,_.capabilities=St,_.extensions=nt,_.properties=Mt,_.renderLists=bt,_.shadowMap=Et,_.state=ht,_.info=Wt}pt();let q=new Dc(_,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=nt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=nt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(G,et,!1))},this.getSize=function(S){return S.set(G,et)},this.setSize=function(S,F,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,et=F,e.width=Math.floor(S*k),e.height=Math.floor(F*k),V===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(G*k,et*k).floor()},this.setDrawingBufferSize=function(S,F,V){G=S,et=F,k=V,e.width=Math.floor(S*V),e.height=Math.floor(F*V),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(yt)},this.setViewport=function(S,F,V,H){S.isVector4?yt.set(S.x,S.y,S.z,S.w):yt.set(S,F,V,H),ht.viewport(D.copy(yt).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(Zt)},this.setScissor=function(S,F,V,H){S.isVector4?Zt.set(S.x,S.y,S.z,S.w):Zt.set(S,F,V,H),ht.scissor(Y.copy(Zt).multiplyScalar(k).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(S){ht.setScissorTest(pe=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){mt=S},this.getClearColor=function(S){return S.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(S=!0,F=!0,V=!0){let H=0;if(S){let O=!1;if(C!==null){let ct=C.texture.format;O=ct===s0||ct===i0||ct===n0}if(O){let ct=C.texture.type,xt=ct===ti||ct===Ii||ct===tr||ct===ps||ct===t0||ct===e0,Pt=Xt.getClearColor(),It=Xt.getClearAlpha(),jt=Pt.r,ee=Pt.g,Lt=Pt.b;xt?(g[0]=jt,g[1]=ee,g[2]=Lt,g[3]=It,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=jt,x[1]=ee,x[2]=Lt,x[3]=It,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}F&&(H|=P.DEPTH_BUFFER_BIT),V&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),bt.dispose(),ae.dispose(),Mt.dispose(),v.dispose(),B.dispose(),Z.dispose(),be.dispose(),N.dispose(),Ct.dispose(),q.dispose(),q.removeEventListener("sessionstart",V0),q.removeEventListener("sessionend",H0),vi.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let S=Wt.autoReset,F=Et.enabled,V=Et.autoUpdate,H=Et.needsUpdate,O=Et.type;pt(),Wt.autoReset=S,Et.enabled=F,Et.autoUpdate=V,Et.needsUpdate=H,Et.type=O}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let F=S.target;F.removeEventListener("dispose",te),Le(F)}function Le(S){ke(S),Mt.remove(S)}function ke(S){let F=Mt.get(S).programs;F!==void 0&&(F.forEach(function(V){Ct.releaseProgram(V)}),S.isShaderMaterial&&Ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,V,H,O,ct){F===null&&(F=le);let xt=O.isMesh&&O.matrixWorld.determinant()<0,Pt=xu(S,F,V,H,O);ht.setMaterial(H,xt);let It=V.index,jt=1;if(H.wireframe===!0){if(It=tt.getWireframeAttribute(V),It===void 0)return;jt=2}let ee=V.drawRange,Lt=V.attributes.position,de=ee.start*jt,Se=(ee.start+ee.count)*jt;ct!==null&&(de=Math.max(de,ct.start*jt),Se=Math.min(Se,(ct.start+ct.count)*jt)),It!==null?(de=Math.max(de,0),Se=Math.min(Se,It.count)):Lt!=null&&(de=Math.max(de,0),Se=Math.min(Se,Lt.count));let Te=Se-de;if(Te<0||Te===1/0)return;be.setup(O,H,Pt,V,It);let nn,me=Tt;if(It!==null&&(nn=$.get(It),me=oe,me.setIndex(nn)),O.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*at()),me.setMode(P.LINES)):me.setMode(P.TRIANGLES);else if(O.isLine){let Nt=H.linewidth;Nt===void 0&&(Nt=1),ht.setLineWidth(Nt*at()),O.isLineSegments?me.setMode(P.LINES):O.isLineLoop?me.setMode(P.LINE_LOOP):me.setMode(P.LINE_STRIP)}else O.isPoints?me.setMode(P.POINTS):O.isSprite&&me.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Nt=O._multiDrawStarts,Hn=O._multiDrawCounts,ge=O._multiDrawCount,wn=It?$.get(It).bytesPerElement:1,Xi=Mt.get(H).currentProgram.getUniforms();for(let on=0;on<ge;on++)Xi.setValue(P,"_gl_DrawID",on),me.render(Nt[on]/wn,Hn[on])}else if(O.isInstancedMesh)me.renderInstances(de,Te,O.count);else if(V.isInstancedBufferGeometry){let Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Hn=Math.min(V.instanceCount,Nt);me.renderInstances(de,Te,Hn)}else me.render(de,Te)};function xe(S,F,V){S.transparent===!0&&S.side===Zn&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Tr(S,F,V),S.side=pi,S.needsUpdate=!0,Tr(S,F,V),S.side=Zn):Tr(S,F,V)}this.compile=function(S,F,V=null){V===null&&(V=S),f=ae.get(V),f.init(F),y.push(f),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),S!==V&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let H=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ct=O.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){let Pt=ct[xt];xe(Pt,V,O),H.add(Pt)}else xe(ct,V,O),H.add(ct)}),y.pop(),f=null,H},this.compileAsync=function(S,F,V=null){let H=this.compile(S,F,V);return new Promise(O=>{function ct(){if(H.forEach(function(xt){Mt.get(xt).currentProgram.isReady()&&H.delete(xt)}),H.size===0){O(S);return}setTimeout(ct,10)}nt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Sn=null;function Vn(S){Sn&&Sn(S)}function V0(){vi.stop()}function H0(){vi.start()}let vi=new vh;vi.setAnimationLoop(Vn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(S){Sn=S,q.setAnimationLoop(S),S===null?vi.stop():vi.start()},q.addEventListener("sessionstart",V0),q.addEventListener("sessionend",H0),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(F),F=q.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,F,C),f=ae.get(S,y.length),f.init(F),y.push(f),Ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Ot),Rt=this.localClippingEnabled,ot=it.init(this.clippingPlanes,Rt),m=bt.get(S,T.length),m.init(),T.push(m),q.enabled===!0&&q.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&Za(ct,F,-1/0,_.sortObjects)}Za(S,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,mt),j=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,j&&Xt.addToRenderList(m,S),this.info.render.frame++,ot===!0&&it.beginShadows();let V=f.state.shadowsArray;Et.render(V,S,F),ot===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,O=m.transmissive;if(f.setupLights(),F.isArrayCamera){let ct=F.cameras;if(O.length>0)for(let xt=0,Pt=ct.length;xt<Pt;xt++){let It=ct[xt];W0(H,O,S,It)}j&&Xt.render(S);for(let xt=0,Pt=ct.length;xt<Pt;xt++){let It=ct[xt];G0(m,S,It,It.viewport)}}else O.length>0&&W0(H,O,S,F),j&&Xt.render(S),G0(m,S,F);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(_,S,F),be.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],ot===!0&&it.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Za(S,F,V,H){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){H&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ot);let xt=Z.update(S),Pt=S.material;Pt.visible&&m.push(S,xt,Pt,V,kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){let xt=Z.update(S),Pt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),kt.copy(xt.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(Ot)),Array.isArray(Pt)){let It=xt.groups;for(let jt=0,ee=It.length;jt<ee;jt++){let Lt=It[jt],de=Pt[Lt.materialIndex];de&&de.visible&&m.push(S,xt,de,V,kt.z,Lt)}}else Pt.visible&&m.push(S,xt,Pt,V,kt.z,null)}}let ct=S.children;for(let xt=0,Pt=ct.length;xt<Pt;xt++)Za(ct[xt],F,V,H)}function G0(S,F,V,H){let O=S.opaque,ct=S.transmissive,xt=S.transparent;f.setupLightsView(V),ot===!0&&it.setGlobalState(_.clippingPlanes,V),H&&ht.viewport(D.copy(H)),O.length>0&&Er(O,F,V),ct.length>0&&Er(ct,F,V),xt.length>0&&Er(xt,F,V),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function W0(S,F,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Cn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Ni:ti,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ct=f.state.transmissionRenderTarget[H.id],xt=H.viewport||D;ct.setSize(xt.z,xt.w);let Pt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(X),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),j&&Xt.render(V);let It=_.toneMapping;_.toneMapping=Fn;let jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),ot===!0&&it.setGlobalState(_.clippingPlanes,H),Er(S,V,H),A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Lt=0,de=F.length;Lt<de;Lt++){let Se=F[Lt],Te=Se.object,nn=Se.geometry,me=Se.material,Nt=Se.group;if(me.side===Zn&&Te.layers.test(H.layers)){let Hn=me.side;me.side=Ze,me.needsUpdate=!0,X0(Te,V,H,nn,me,Nt),me.side=Hn,me.needsUpdate=!0,ee=!0}}ee===!0&&(A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct))}_.setRenderTarget(Pt),_.setClearColor(X,J),jt!==void 0&&(H.viewport=jt),_.toneMapping=It}function Er(S,F,V){let H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=S.length;O<ct;O++){let xt=S[O],Pt=xt.object,It=xt.geometry,jt=H===null?xt.material:H,ee=xt.group;Pt.layers.test(V.layers)&&X0(Pt,F,V,It,jt,ee)}}function X0(S,F,V,H,O,ct){S.onBeforeRender(_,F,V,H,O,ct),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,F,V,H,S,ct),O.transparent===!0&&O.side===Zn&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,_.renderBufferDirect(V,F,H,O,S,ct),O.side=pi,O.needsUpdate=!0,_.renderBufferDirect(V,F,H,O,S,ct),O.side=Zn):_.renderBufferDirect(V,F,H,O,S,ct),S.onAfterRender(_,F,V,H,O,ct)}function Tr(S,F,V){F.isScene!==!0&&(F=le);let H=Mt.get(S),O=f.state.lights,ct=f.state.shadowsArray,xt=O.state.version,Pt=Ct.getParameters(S,O.state,ct,F,V),It=Ct.getProgramCacheKey(Pt),jt=H.programs;H.environment=S.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(S.isMeshStandardMaterial?B:v).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,jt===void 0&&(S.addEventListener("dispose",te),jt=new Map,H.programs=jt);let ee=jt.get(It);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===xt)return q0(S,Pt),ee}else Pt.uniforms=Ct.getUniforms(S),S.onBeforeCompile(Pt,_),ee=Ct.acquireProgram(Pt,It),jt.set(It,ee),H.uniforms=Pt.uniforms;let Lt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=it.uniform),q0(S,Pt),H.needsLights=vu(S),H.lightsStateVersion=xt,H.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=ee,H.uniformsList=null,ee}function k0(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=hs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function q0(S,F){let V=Mt.get(S);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function xu(S,F,V,H,O){F.isScene!==!0&&(F=le),A.resetTextureUnits();let ct=F.fog,xt=H.isMeshStandardMaterial?F.environment:null,Pt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Es,It=(H.isMeshStandardMaterial?B:v).get(H.envMap||xt),jt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ee=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!V.morphAttributes.position,de=!!V.morphAttributes.normal,Se=!!V.morphAttributes.color,Te=Fn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=_.toneMapping);let nn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=nn!==void 0?nn.length:0,Nt=Mt.get(H),Hn=f.state.lights;if(ot===!0&&(Rt===!0||S!==M)){let gn=S===M&&H.id===w;it.setState(H,S,gn)}let ge=!1;H.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Hn.state.version||Nt.outputColorSpace!==Pt||O.isBatchedMesh&&Nt.batching===!1||!O.isBatchedMesh&&Nt.batching===!0||O.isBatchedMesh&&Nt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Nt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Nt.instancing===!1||!O.isInstancedMesh&&Nt.instancing===!0||O.isSkinnedMesh&&Nt.skinning===!1||!O.isSkinnedMesh&&Nt.skinning===!0||O.isInstancedMesh&&Nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Nt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Nt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Nt.instancingMorph===!1&&O.morphTexture!==null||Nt.envMap!==It||H.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==ee||Nt.morphTargets!==Lt||Nt.morphNormals!==de||Nt.morphColors!==Se||Nt.toneMapping!==Te||Nt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Nt.__version=H.version);let wn=Nt.currentProgram;ge===!0&&(wn=Tr(H,F,O));let Xi=!1,on=!1,zs=!1,Ae=wn.getUniforms(),Ln=Nt.uniforms;if(ht.useProgram(wn.program)&&(Xi=!0,on=!0,zs=!0),H.id!==w&&(w=H.id,on=!0),Xi||M!==S){ht.buffers.depth.getReversed()?(lt.copy(S.projectionMatrix),dd(lt),fd(lt),Ae.setValue(P,"projectionMatrix",lt)):Ae.setValue(P,"projectionMatrix",S.projectionMatrix),Ae.setValue(P,"viewMatrix",S.matrixWorldInverse);let ai=Ae.map.cameraPosition;ai!==void 0&&ai.setValue(P,Qt.setFromMatrixPosition(S.matrixWorld)),St.logarithmicDepthBuffer&&Ae.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,on=!0,zs=!0)}if(O.isSkinnedMesh){Ae.setOptional(P,O,"bindMatrix"),Ae.setOptional(P,O,"bindMatrixInverse");let gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ae.setValue(P,"boneTexture",gn.boneTexture,A))}O.isBatchedMesh&&(Ae.setOptional(P,O,"batchingTexture"),Ae.setValue(P,"batchingTexture",O._matricesTexture,A),Ae.setOptional(P,O,"batchingIdTexture"),Ae.setValue(P,"batchingIdTexture",O._indirectTexture,A),Ae.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Ae.setValue(P,"batchingColorTexture",O._colorsTexture,A));let Vs=V.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Kt.update(O,V,wn),(on||Nt.receiveShadow!==O.receiveShadow)&&(Nt.receiveShadow=O.receiveShadow,Ae.setValue(P,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ln.envMap.value=It,Ln.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),on&&(Ae.setValue(P,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&_u(Ln,zs),ct&&H.fog===!0&&ft.refreshFogUniforms(Ln,ct),ft.refreshMaterialUniforms(Ln,H,k,et,f.state.transmissionRenderTarget[S.id]),hs.upload(P,k0(Nt),Ln,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(hs.upload(P,k0(Nt),Ln,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(P,"center",O.center),Ae.setValue(P,"modelViewMatrix",O.modelViewMatrix),Ae.setValue(P,"normalMatrix",O.normalMatrix),Ae.setValue(P,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let gn=H.uniformsGroups;for(let ai=0,oi=gn.length;ai<oi;ai++){let Y0=gn[ai];N.update(Y0,wn),N.bind(Y0,wn)}}return wn}function _u(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function vu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,F,V){Mt.get(S.texture).__webglTexture=F,Mt.get(S.depthTexture).__webglTexture=V;let H=Mt.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){let V=Mt.get(S);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,V=0){C=S,I=F,E=V;let H=!0,O=null,ct=!1,xt=!1;if(S){let It=Mt.get(S);if(It.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(It.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(It.__hasExternalTextures)A.rebindTextures(S,Mt.get(S.texture).__webglTexture,Mt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Lt=S.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(S.width!==Lt.image.width||S.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let jt=S.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(xt=!0);let ee=Mt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ee[F])?O=ee[F][V]:O=ee[F],ct=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?O=Mt.get(S).__webglMultisampledFramebuffer:Array.isArray(ee)?O=ee[V]:O=ee,D.copy(S.viewport),Y.copy(S.scissor),z=S.scissorTest}else D.copy(yt).multiplyScalar(k).floor(),Y.copy(Zt).multiplyScalar(k).floor(),z=pe;if(ht.bindFramebuffer(P.FRAMEBUFFER,O)&&H&&ht.drawBuffers(S,O),ht.viewport(D),ht.scissor(Y),ht.setScissorTest(z),ct){let It=Mt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,It.__webglTexture,V)}else if(xt){let It=Mt.get(S.texture),jt=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.__webglTexture,V||0,jt)}w=-1},this.readRenderTargetPixels=function(S,F,V,H,O,ct,xt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Pt=Pt[xt]),Pt){ht.bindFramebuffer(P.FRAMEBUFFER,Pt);try{let It=S.texture,jt=It.format,ee=It.type;if(!St.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-H&&V>=0&&V<=S.height-O&&P.readPixels(F,V,H,O,ie.convert(jt),ie.convert(ee),ct)}finally{let It=C!==null?Mt.get(C).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,F,V,H,O,ct,xt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0&&(Pt=Pt[xt]),Pt){let It=S.texture,jt=It.format,ee=It.type;if(!St.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-H&&V>=0&&V<=S.height-O){ht.bindFramebuffer(P.FRAMEBUFFER,Pt);let Lt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.bufferData(P.PIXEL_PACK_BUFFER,ct.byteLength,P.STREAM_READ),P.readPixels(F,V,H,O,ie.convert(jt),ie.convert(ee),0);let de=C!==null?Mt.get(C).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,de);let Se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ud(P,Se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ct),P.deleteBuffer(Lt),P.deleteSync(Se),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,V=0){S.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);let H=Math.pow(2,-V),O=Math.floor(S.image.width*H),ct=Math.floor(S.image.height*H),xt=F!==null?F.x:0,Pt=F!==null?F.y:0;A.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,xt,Pt,O,ct),ht.unbindTexture()},this.copyTextureToTexture=function(S,F,V=null,H=null,O=0){S.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],F=arguments[2],O=arguments[3]||0,V=null);let ct,xt,Pt,It,jt,ee,Lt,de,Se,Te=S.isCompressedTexture?S.mipmaps[O]:S.image;V!==null?(ct=V.max.x-V.min.x,xt=V.max.y-V.min.y,Pt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,jt=V.min.y,ee=V.isBox3?V.min.z:0):(ct=Te.width,xt=Te.height,Pt=Te.depth||1,It=0,jt=0,ee=0),H!==null?(Lt=H.x,de=H.y,Se=H.z):(Lt=0,de=0,Se=0);let nn=ie.convert(F.format),me=ie.convert(F.type),Nt;F.isData3DTexture?(A.setTexture3D(F,0),Nt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Nt=P.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Nt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let Hn=P.getParameter(P.UNPACK_ROW_LENGTH),ge=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=P.getParameter(P.UNPACK_SKIP_PIXELS),Xi=P.getParameter(P.UNPACK_SKIP_ROWS),on=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Te.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Te.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,It),P.pixelStorei(P.UNPACK_SKIP_ROWS,jt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ee);let zs=S.isDataArrayTexture||S.isData3DTexture,Ae=F.isDataArrayTexture||F.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ln=Mt.get(S),Vs=Mt.get(F),gn=Mt.get(Ln.__renderTarget),ai=Mt.get(Vs.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let oi=0;oi<Pt;oi++)zs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(S).__webglTexture,O,ee+oi),S.isDepthTexture?(Ae&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,O,Se+oi),P.blitFramebuffer(It,jt,ct,xt,Lt,de,ct,xt,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ae?P.copyTexSubImage3D(Nt,O,Lt,de,Se+oi,It,jt,ct,xt):P.copyTexSubImage2D(Nt,O,Lt,de,Se+oi,It,jt,ct,xt);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ae?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Nt,O,Lt,de,Se,ct,xt,Pt,nn,me,Te.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Nt,O,Lt,de,Se,ct,xt,Pt,nn,Te.data):P.texSubImage3D(Nt,O,Lt,de,Se,ct,xt,Pt,nn,me,Te):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Lt,de,ct,xt,nn,me,Te.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Lt,de,Te.width,Te.height,nn,Te.data):P.texSubImage2D(P.TEXTURE_2D,O,Lt,de,ct,xt,nn,me,Te);P.pixelStorei(P.UNPACK_ROW_LENGTH,Hn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,on),O===0&&F.generateMipmaps&&P.generateMipmap(Nt),ht.unbindTexture()},this.copyTextureToTexture3D=function(S,F,V=null,H=null,O=0){return S.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,S=arguments[2],F=arguments[3],O=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,V,H,O)},this.initRenderTarget=function(S){Mt.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){I=0,E=0,C=null,ht.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var ys=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ga=class extends fn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new st:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],a=[],o=new L,c=new ye;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends yn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends sr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function a0(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var $r=new L,Ao=new a0,Ro=new a0,Co=new a0,rr=class extends yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ao.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),Ro.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),Co.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ro.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Co.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ao.calc(c),Ro.calc(c),Co.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yl(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function c1(n,t){let e=1-n;return e*e*t}function l1(n,t){return 2*(1-n)*n*t}function h1(n,t){return n*n*t}function Ks(n,t,e,i){return c1(n,t)+l1(n,e)+h1(n,i)}function u1(n,t){let e=1-n;return e*e*e*t}function d1(n,t){let e=1-n;return 3*e*e*n*t}function f1(n,t){return 3*(1-n)*n*n*t}function p1(n,t){return n*n*n*t}function Js(n,t,e,i,s){return u1(n,t)+d1(n,e)+f1(n,i)+p1(n,s)}var xa=class extends yn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Js(t,s.x,r.x,a.x,o.x),Js(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nc=class extends yn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Js(t,s.x,r.x,a.x,o.x),Js(t,s.y,r.y,a.y,o.y),Js(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends yn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends yn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends yn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends yn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y),Ks(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Yl(o,c.x,l.x,h.x,u.x),Yl(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:rr,CubicBezierCurve:xa,CubicBezierCurve3:Nc,EllipseCurve:sr,LineCurve:_a,LineCurve3:Fc,QuadraticBezierCurve:va,QuadraticBezierCurve3:ya,SplineCurve:Ma}),Oc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},Ms=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _a(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new va(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new xa(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ma(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new sr(t,e,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sa=class n extends Qe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ge(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new L,d=new st,p=new L,g=new L,x=new L,m=0,f=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,f=t[T+1].y-t[T].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[T+1].x-t[T].x,f=t[T+1].y-t[T].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(g)}for(let T=0;T<=e;T++){let y=i+T*h*s,_=Math.sin(y),U=Math.cos(y);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*_,u.y=t[I].y,u.z=t[I].x*U,a.push(u.x,u.y,u.z),d.x=T/e,d.y=I/(t.length-1),o.push(d.x,d.y);let E=c[3*I+0]*_,C=c[3*I+1],w=c[3*I+0]*U;l.push(E,C,w)}}for(let T=0;T<e;T++)for(let y=0;y<t.length-1;y++){let _=y+T*t.length,U=_,I=_+t.length,E=_+t.length+1,C=_+1;r.push(U,I,C),r.push(E,C,I)}this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class extends Ms{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ms().fromJSON(s))}return this}},m1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=wh(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(i&&(r=y1(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return ar(r,a,e,o,c,p,0),a}};function wh(n,t,e,i,s){let r,a;if(s===I1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=$l(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=$l(r,n[r],n[r+1],a);return a&&Oa(a,a.next)&&(cr(a),a=a.next),a}function Li(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oa(e,e.next)||Ce(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ar(n,t,e,i,s,r,a){if(!n)return;!a&&r&&E1(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?x1(n,i,s,r):g1(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),cr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=_1(Li(n),t,e),ar(n,t,e,i,s,r,2)):a===2&&v1(n,t,e,i,s,r):ar(Li(n),t,e,i,s,r,1);break}}}function g1(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&as(s,o,r,c,a,l,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function x1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Bc(p,g,t,e,i),T=Bc(x,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=f&&_&&_.z<=T;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&as(o,h,c,u,l,d,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&as(o,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&as(o,h,c,u,l,d,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=T;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&as(o,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function _1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Oa(s,r)&&Eh(s,i,i.next,r)&&or(s,r)&&or(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),cr(i),cr(i.next),i=n=r),i=i.next}while(i!==n);return Li(i)}function v1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R1(a,o)){let c=Th(a,o);a=Li(a,a.next),c=Li(c,c.next),ar(a,t,e,i,s,r,0),ar(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function y1(n,t,e,i){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=wh(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(A1(l));for(s.sort(M1),r=0;r<s.length;r++)e=b1(s[r],e);return e}function M1(n,t){return n.x-t.x}function b1(n,t){let e=S1(n,t);if(!e)return t;let i=Th(e,n);return Li(i,i.next),Li(e,e.next)}function S1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&as(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),or(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&w1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function w1(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function E1(n,t,e,i){let s=n;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,T1(s)}function T1(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function Bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function A1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function as(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function R1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!C1(n,t)&&(or(n,t)&&or(t,n)&&P1(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Oa(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oa(n,t){return n.x===t.x&&n.y===t.y}function Eh(n,t,e,i){let s=Kr(Ce(n,t,e)),r=Kr(Ce(n,t,i)),a=Kr(Ce(e,i,n)),o=Kr(Ce(e,i,t));return!!(s!==r&&a!==o||s===0&&Zr(n,e,t)||r===0&&Zr(n,i,t)||a===0&&Zr(e,n,i)||o===0&&Zr(e,t,i))}function Zr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kr(n){return n>0?1:n<0?-1:0}function C1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function or(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function P1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Th(n,t){let e=new zc(n.i,n.x,n.y),i=new zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $l(n,t,e,i){let s=new zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function I1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Qs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Zl(t),Kl(i,t);let a=t.length;e.forEach(Zl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Kl(i,e[c]);let o=m1.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Zl(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var bs=class n extends Qe{constructor(t=new ni([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:L1,y,_=!1,U,I,E,C;f&&(y=f.getSpacedPoints(h),_=!0,d=!1,U=f.computeFrenetFrames(h,!1),I=new L,E=new L,C=new L),d||(m=0,p=0,g=0,x=0);let w=o.extractPoints(l),M=w.shape,D=w.holes;if(!Qs.isClockWise(M)){M=M.reverse();for(let j=0,at=D.length;j<at;j++){let P=D[j];Qs.isClockWise(P)&&(D[j]=P.reverse())}}let z=Qs.triangulateShape(M,D),X=M;for(let j=0,at=D.length;j<at;j++){let P=D[j];M=M.concat(P)}function J(j,at,P){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(at,P)}let G=M.length,et=z.length;function k(j,at,P){let Dt,nt,St,ht=j.x-at.x,Wt=j.y-at.y,Mt=P.x-j.x,A=P.y-j.y,v=ht*ht+Wt*Wt,B=ht*A-Wt*Mt;if(Math.abs(B)>Number.EPSILON){let $=Math.sqrt(v),tt=Math.sqrt(Mt*Mt+A*A),Z=at.x-Wt/$,Ct=at.y+ht/$,ft=P.x-A/tt,bt=P.y+Mt/tt,ae=((ft-Z)*A-(bt-Ct)*Mt)/(ht*A-Wt*Mt);Dt=Z+ht*ae-j.x,nt=Ct+Wt*ae-j.y;let it=Dt*Dt+nt*nt;if(it<=2)return new st(Dt,nt);St=Math.sqrt(it/2)}else{let $=!1;ht>Number.EPSILON?Mt>Number.EPSILON&&($=!0):ht<-Number.EPSILON?Mt<-Number.EPSILON&&($=!0):Math.sign(Wt)===Math.sign(A)&&($=!0),$?(Dt=-Wt,nt=ht,St=Math.sqrt(v)):(Dt=ht,nt=Wt,St=Math.sqrt(v/2))}return new st(Dt/St,nt/St)}let rt=[];for(let j=0,at=X.length,P=at-1,Dt=j+1;j<at;j++,P++,Dt++)P===at&&(P=0),Dt===at&&(Dt=0),rt[j]=k(X[j],X[P],X[Dt]);let mt=[],yt,Zt=rt.concat();for(let j=0,at=D.length;j<at;j++){let P=D[j];yt=[];for(let Dt=0,nt=P.length,St=nt-1,ht=Dt+1;Dt<nt;Dt++,St++,ht++)St===nt&&(St=0),ht===nt&&(ht=0),yt[Dt]=k(P[Dt],P[St],P[ht]);mt.push(yt),Zt=Zt.concat(yt)}for(let j=0;j<m;j++){let at=j/m,P=p*Math.cos(at*Math.PI/2),Dt=g*Math.sin(at*Math.PI/2)+x;for(let nt=0,St=X.length;nt<St;nt++){let ht=J(X[nt],rt[nt],Dt);lt(ht.x,ht.y,-P)}for(let nt=0,St=D.length;nt<St;nt++){let ht=D[nt];yt=mt[nt];for(let Wt=0,Mt=ht.length;Wt<Mt;Wt++){let A=J(ht[Wt],yt[Wt],Dt);lt(A.x,A.y,-P)}}}let pe=g+x;for(let j=0;j<G;j++){let at=d?J(M[j],Zt[j],pe):M[j];_?(E.copy(U.normals[0]).multiplyScalar(at.x),I.copy(U.binormals[0]).multiplyScalar(at.y),C.copy(y[0]).add(E).add(I),lt(C.x,C.y,C.z)):lt(at.x,at.y,0)}for(let j=1;j<=h;j++)for(let at=0;at<G;at++){let P=d?J(M[at],Zt[at],pe):M[at];_?(E.copy(U.normals[j]).multiplyScalar(P.x),I.copy(U.binormals[j]).multiplyScalar(P.y),C.copy(y[j]).add(E).add(I),lt(C.x,C.y,C.z)):lt(P.x,P.y,u/h*j)}for(let j=m-1;j>=0;j--){let at=j/m,P=p*Math.cos(at*Math.PI/2),Dt=g*Math.sin(at*Math.PI/2)+x;for(let nt=0,St=X.length;nt<St;nt++){let ht=J(X[nt],rt[nt],Dt);lt(ht.x,ht.y,u+P)}for(let nt=0,St=D.length;nt<St;nt++){let ht=D[nt];yt=mt[nt];for(let Wt=0,Mt=ht.length;Wt<Mt;Wt++){let A=J(ht[Wt],yt[Wt],Dt);_?lt(A.x,A.y+y[h-1].y,y[h-1].x+P):lt(A.x,A.y,u+P)}}}K(),ot();function K(){let j=s.length/3;if(d){let at=0,P=G*at;for(let Dt=0;Dt<et;Dt++){let nt=z[Dt];Ot(nt[2]+P,nt[1]+P,nt[0]+P)}at=h+m*2,P=G*at;for(let Dt=0;Dt<et;Dt++){let nt=z[Dt];Ot(nt[0]+P,nt[1]+P,nt[2]+P)}}else{for(let at=0;at<et;at++){let P=z[at];Ot(P[2],P[1],P[0])}for(let at=0;at<et;at++){let P=z[at];Ot(P[0]+G*h,P[1]+G*h,P[2]+G*h)}}i.addGroup(j,s.length/3-j,0)}function ot(){let j=s.length/3,at=0;Rt(X,at),at+=X.length;for(let P=0,Dt=D.length;P<Dt;P++){let nt=D[P];Rt(nt,at),at+=nt.length}i.addGroup(j,s.length/3-j,1)}function Rt(j,at){let P=j.length;for(;--P>=0;){let Dt=P,nt=P-1;nt<0&&(nt=j.length-1);for(let St=0,ht=h+m*2;St<ht;St++){let Wt=G*St,Mt=G*(St+1),A=at+Dt+Wt,v=at+nt+Wt,B=at+nt+Mt,$=at+Dt+Mt;Qt(A,v,B,$)}}}function lt(j,at,P){c.push(j),c.push(at),c.push(P)}function Ot(j,at,P){kt(j),kt(at),kt(P);let Dt=s.length/3,nt=T.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);le(nt[0]),le(nt[1]),le(nt[2])}function Qt(j,at,P,Dt){kt(j),kt(at),kt(Dt),kt(at),kt(P),kt(Dt);let nt=s.length/3,St=T.generateSideWallUV(i,s,nt-6,nt-3,nt-2,nt-1);le(St[0]),le(St[1]),le(St[3]),le(St[1]),le(St[2]),le(St[3])}function kt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function le(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return D1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ba[s.type]().fromJSON(s)),new n(i,t.options)}},L1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,c),new st(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new st(a,1-c),new st(l,1-u),new st(d,1-g),new st(x,1-f)]:[new st(o,1-c),new st(h,1-u),new st(p,1-g),new st(m,1-f)]}};function D1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wa=class n extends Qe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,d=new L,p=[],g=[],x=[],m=[];for(let f=0;f<=i;f++){let T=[],y=f/i,_=0;f===0&&a===0?_=.5/e:f===i&&c===Math.PI&&(_=-.5/e);for(let U=0;U<=e;U++){let I=U/e;u.x=-t*Math.cos(s+I*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+I*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(I+_,1-y),T.push(l++)}h.push(T)}for(let f=0;f<i;f++)for(let T=0;T<e;T++){let y=h[f][T+1],_=h[f][T],U=h[f+1][T],I=h[f+1][T+1];(f!==0||a>0)&&p.push(y,_,I),(f!==i-1||c<Math.PI)&&p.push(_,U,I)}this.setIndex(p),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ea=class n extends Qe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(x,m,T),a.push(m,f,T)}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ta=class n extends Qe{constructor(t=new ya(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new st,h=new L,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(p,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),T(),f()}function m(y){h=t.getPointAt(y/e,h);let _=a.normals[y],U=a.binormals[y];for(let I=0;I<=s;I++){let E=I/s*Math.PI*2,C=Math.sin(E),w=-Math.cos(E);c.x=w*_.x+C*U.x,c.y=w*_.y+C*U.y,c.z=w*_.z+C*U.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let U=(s+1)*(y-1)+(_-1),I=(s+1)*y+(_-1),E=(s+1)*y+_,C=(s+1)*(y-1)+_;g.push(U,I,C),g.push(I,E,C)}}function T(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ss=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends Ss{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Jr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function U1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:J0,endingEnd:J0}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Q0:r=t,o=2*e-i;break;case j0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Q0:a=t,c=2*i-e;break;case j0:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,T=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let U=0;U!==o;++U)r[U]=f*a[h+U]+T*a[l+U]+y*a[c+U]+_*a[u+U];return r}},Hc=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Gc=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&U1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=gc;var Di=class extends Pn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=sa;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Pn{};Wc.prototype.ValueTypeName="color";var Xc=class extends Pn{};Xc.prototype.ValueTypeName="number";var kc=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ra=class extends Pn{InterpolantFactoryMethodLinear(t){return new kc(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Pn{constructor(t,e,i){super(t,e,i)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=sa;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Pn{};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},N1=new Yc,$c=class{constructor(t){this.manager=t!==void 0?t:N1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ca=class extends lr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Po=new ye,Jl=new L,Ql=new L,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jl=new ye,qs=new L,Io=new L,Zc=class extends Pa{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),qs.setFromMatrixPosition(t.matrixWorld),i.position.copy(qs),Io.copy(i.position),Io.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Io),i.updateMatrixWorld(),s.makeTranslation(-qs.x,-qs.y,-qs.z),jl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl)}},Ia=class extends lr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Kc=class extends Pa{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var o0="\\[\\]\\.:\\/",F1=new RegExp("["+o0+"]","g"),c0="[^"+o0+"]",O1="[^"+o0.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",c0),z1=/(WCOD+)?/.source.replace("WCOD",O1),V1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",c0),H1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",c0),G1=new RegExp("^"+B1+z1+V1+H1+"$"),W1=["material","materials","bones","map"],Jc=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F1,"")}static parseTrackName(t){let e=G1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);W1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Jc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var th=new ye,La=class{constructor(t,e,i=0,s=1/0){this.ray=new la(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(th),this}intersectObject(t,e=!0,i=[]){return Qc(t,this,i,e),i.sort(eh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,i,e);return i.sort(eh),i}};function eh(n,t){return n.distance-t.distance}function Qc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Qc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ba=new Map;function Fi(n,t){let e=Ba.get(n);return e||Ba.set(n,e=t()),e}function Ah(n,t,e,i){let s=new Qe;return s.setAttribute("position",new Pe(new Float32Array(n),3)),s.setAttribute("normal",new Pe(new Float32Array(t),3)),s.setAttribute("uv",new Pe(new Float32Array(e),2)),s.setIndex(i),s}function b(n,t,e,i=.015,s=2,r=1){return i=Math.min(i,n/2-1e-4,t/2-1e-4,e/2-1e-4),Fi(`b${n},${t},${e},${i},${s},${r}`,()=>{let a=[],o=[],c=[],l=[],h=[];for(let x=0;x<=s;x++)h.push({c:-1,t:Math.tan((x/s-1)*Math.PI/4)});for(let x=1;x<r;x++)h.push({c:-1+2*x/r,t:0});for(let x=0;x<=s;x++)h.push({c:1,t:Math.tan(x/s*Math.PI/4)});let u=h.length,d=[n/2-i,t/2-i,e/2-i],p=[n,t,e],g=new L;for(let[x,m,f]of[[0,2,1],[1,0,2],[2,0,1]])for(let T of[1,-1]){let y=a.length/3;for(let U of h)for(let I of h){let E=[0,0,0];E[x]=T,E[m]=I.t,E[f]=U.t,g.set(E[0],E[1],E[2]).normalize();let C=[0,0,0];C[x]=T*d[x],C[m]=I.c*d[m],C[f]=U.c*d[f];let w=C[0]+g.x*i,M=C[1]+g.y*i,D=C[2]+g.z*i;a.push(w,M,D),o.push(g.x,g.y,g.z);let Y=[w,M,D],z=x===0?-T:x===1?1:T;c.push(z*Y[m]+p[m]/2,(x===1?-T:1)*Y[f]+p[f]/2)}let _=(x===0||x===1?-1:1)*T>0;for(let U=0;U<u-1;U++)for(let I=0;I<u-1;I++){let E=y+U*u+I;_?l.push(E,E+1,E+u+1,E,E+u+1,E+u):l.push(E,E+u+1,E+1,E,E+u,E+u+1)}}return Ah(a,o,c,l)})}function re(n,t=28){return Fi(`l${n.join(";")},${t}`,()=>new Sa(n.map(([e,i])=>new st(Math.max(e,1e-4),i)),t))}function W(n,t,e,i=.006,s=24){i=Math.min(i,e/2.01,Math.max(n,t)/1.01);let r=[[0,0]],a=(o,c,l)=>{let h=Math.max(o-i,0);for(let u=0;u<=3;u++){let d=u/3*(Math.PI/2);r.push(l?[h+i*Math.cos(d),c-i+i*Math.sin(d)]:[h+i*Math.sin(d),c+i-i*Math.cos(d)])}};return r.push([Math.max(n-i,0)*.98,0]),a(n,0,0),r.push([n+(t-n)*.02,e*.02+i*.98],[t+(n-t)*.02,e*.98-i*.98]),a(t,e,1),r.push([Math.max(t-i,0)*.98,e],[0,e]),re(r,s)}var qt=(n,t=24)=>Fi(`s${n},${t}`,()=>new wa(n,t,Math.ceil(t*.7))),Vt=(n,t,e=32,i=Math.PI*2)=>Fi(`t${n},${t},${e},${i}`,()=>new Ea(n,t,10,e,i));function Ht(n,t,e=0,i=8,s=!1){return Fi(`p${n.join(";")},${t},${e},${i}`,()=>new Ta(new rr(n.map(r=>new L(...r)),s,"centripetal"),e||n.length*6,t,i,s))}function Ut(n,t,e=.006,i=10){let s=n instanceof ni?n:new ni(n.map(([a,o])=>new st(a,o))),r=new bs(s,{depth:Math.max(t-e*2,1e-4),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:2,curveSegments:i,steps:1});return r.translate(0,0,-t/2+e),l0(r,.7)}function fe(n,t,e){let i=new ni,s=n/2,r=t/2;return e=Math.min(e,s-1e-4,r-1e-4),i.moveTo(-s+e,-r),i.lineTo(s-e,-r),i.absarc(s-e,-r+e,e,-Math.PI/2,0,!1),i.lineTo(s,r-e),i.absarc(s-e,r-e,e,0,Math.PI/2,!1),i.lineTo(-s+e,r),i.absarc(-s+e,r-e,e,Math.PI/2,Math.PI,!1),i.lineTo(-s,-r+e),i.absarc(-s+e,-r+e,e,Math.PI,Math.PI*1.5,!1),i}function l0(n,t){let e=n.index?n.toNonIndexed():n,i=e.getAttribute("position"),s=i.count,r=new Float32Array(s),a=[],o=new Map,c=new L,l=new L,h=new L;for(let g=0;g<s;g+=3){c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,g+1).sub(c),h.fromBufferAttribute(i,g+2).sub(c),a.push(new L().crossVectors(l,h));for(let x=0;x<3;x++){r[g+x]=a.length-1;let m=`${Math.round(i.getX(g+x)*2e4)},${Math.round(i.getY(g+x)*2e4)},${Math.round(i.getZ(g+x)*2e4)}`,f=o.get(m);f?f.push(a.length-1):o.set(m,[a.length-1])}}let u=Math.cos(t),d=a.map(g=>g.clone().normalize()),p=new Float32Array(s*3);for(let g=0;g<s;g++){let x=d[r[g]];c.set(0,0,0);for(let m of o.get(`${Math.round(i.getX(g)*2e4)},${Math.round(i.getY(g)*2e4)},${Math.round(i.getZ(g)*2e4)}`))d[m].dot(x)>u&&c.add(a[m]);c.normalize().toArray(p,g*3)}return e.setAttribute("normal",new Pe(p,3)),e}function Bt(n,t){let e=n.clone(),i=e.getAttribute("position"),s=e.getAttribute("normal"),r=new L,a=new L,o=new L,c=new L,l=.001;for(let h=0;h<i.count;h++)r.fromBufferAttribute(i,h),a.fromBufferAttribute(s,h),o.set(Math.abs(a.x)>.8?0:1,Math.abs(a.x)>.8?1:0,0).cross(a).normalize(),c.crossVectors(a,o),o.multiplyScalar(l).add(r),c.multiplyScalar(l).add(r),t(r),t(o),t(c),a.crossVectors(o.sub(r),c.sub(r)).normalize(),i.setXYZ(h,r.x,r.y,r.z),s.setXYZ(h,a.x,a.y,a.z);return e}function we(n,t,e,i=.03,s=.05){return Fi(`c${n},${t},${e},${i},${s}`,()=>Bt(b(n,t,e,s,3,8),r=>{let a=Math.cos(r.x/n*Math.PI)*Math.cos(r.z/e*Math.PI);r.y+=Math.sign(r.y)*i*Math.max(a,0)*Math.min(1,Math.abs(r.y)/(t*.3))}))}var ze=(n,t,e)=>{let i=Math.max(e-Math.abs(n-t),0)/e;return Math.min(n,t)-i*i*e*.25},je=(n,t,e)=>-ze(-n,-t,e);function Mn(n,t,e,i,s,r,a,o,c){let l=(n-i)/a,h=(t-s)/o,u=(e-r)/c,d=Math.hypot(l,h,u),p=Math.hypot(l/a,h/o,u/c);return p<1e-6?-Math.min(a,o,c):d*(d-1)/p}function mn(n,t,e,i,s,r,a=r){let o=s[0]-i[0],c=s[1]-i[1],l=s[2]-i[2],h=Math.min(1,Math.max(0,((n-i[0])*o+(t-i[1])*c+(e-i[2])*l)/(o*o+c*c+l*l)));return Math.hypot(n-i[0]-o*h,t-i[1]-c*h,e-i[2]-l*h)-(r+(a-r)*h)}function ur(n,t,e,i,s,r,a,o,c,l){let h=Math.abs(n-i)-a+l,u=Math.abs(t-s)-o+l,d=Math.abs(e-r)-c+l;return Math.hypot(Math.max(h,0),Math.max(u,0),Math.max(d,0))+Math.min(Math.max(h,u,d),0)-l}function an(n,t,e,i,s){return Fi(`f${n}`,()=>{let r=[0,1,2].map(f=>Math.ceil((i[f]-e[f])/s)+1),[a,o,c]=r,l=new Float32Array(a*o*c);for(let f=0,T=0;f<c;f++)for(let y=0;y<o;y++)for(let _=0;_<a;_++,T++)l[T]=t(e[0]+_*s,e[1]+y*s,e[2]+f*s);let h=new Int32Array(a*o*c).fill(-1),u=[],d=[],p=[],g=[],x=[1,a,a*o],m=s*.25;for(let f=0;f<c-1;f++)for(let T=0;T<o-1;T++)for(let y=0;y<a-1;y++){let _=y+T*x[1]+f*x[2],U=0,I=0,E=0,C=0;for(let J=0;J<12;J++){let G=J>>2,et=J&1,k=J>>1&1,rt=[0,0,0];rt[(G+1)%3]=et,rt[(G+2)%3]=k;let mt=_+rt[0]+rt[1]*x[1]+rt[2]*x[2],yt=l[mt],Zt=l[mt+x[G]];yt<0!=Zt<0&&(rt[G]=yt/(yt-Zt),U+=rt[0],I+=rt[1],E+=rt[2],C++)}if(!C)continue;let w=e[0]+(y+U/C)*s,M=e[1]+(T+I/C)*s,D=e[2]+(f+E/C)*s,Y=0,z=0,X=0;for(let J=0;J<2;J++){Y=t(w+m,M,D)-t(w-m,M,D),z=t(w,M+m,D)-t(w,M-m,D),X=t(w,M,D+m)-t(w,M,D-m);let G=Math.hypot(Y,z,X)||1;if(Y/=G,z/=G,X/=G,J)break;let et=Math.max(-s,Math.min(s,t(w,M,D)));w-=Y*et,M-=z*et,D-=X*et}h[_]=u.length/3,u.push(w,M,D),d.push(Y,z,X),p.push(w,M)}for(let f=1;f<c-1;f++)for(let T=1;T<o-1;T++)for(let y=1;y<a-1;y++){let _=y+T*x[1]+f*x[2];for(let U=0;U<3;U++){let I=l[_]<0;if(I===l[_+x[U]]<0)continue;let E=x[(U+1)%3],C=x[(U+2)%3],w=[h[_],h[_-E],h[_-E-C],h[_-C]];w.some(M=>M<0)||(I?g.push(w[0],w[1],w[2],w[0],w[2],w[3]):g.push(w[0],w[2],w[1],w[0],w[3],w[2]))}}return Ah(u,d,p,g)})}function h0(n){let t=0,e=0;for(let{g:p}of n)t+=p.getAttribute("position").count,e+=p.index?p.index.count:p.getAttribute("position").count;let i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=n[0]?.c?new Float32Array(t*3):null,o=n[0]?.f?new Float32Array(t*4):null,c=new Uint32Array(e),l=new L,h=0,u=0;for(let{g:p,m:g,c:x,f:m}of n){let f=p.getAttribute("position"),T=p.getAttribute("normal"),y=p.getAttribute("uv"),_=g.clone().invert().transpose(),U=g.determinant()<0;for(let E=0;E<f.count;E++)l.fromBufferAttribute(f,E).applyMatrix4(g).toArray(i,(h+E)*3),l.fromBufferAttribute(T,E).transformDirection(_).toArray(s,(h+E)*3),y&&(r[(h+E)*2]=y.getX(E),r[(h+E)*2+1]=y.getY(E)),a&&x&&a.set(typeof x=="function"?x(f.getX(E),f.getY(E),f.getZ(E)):x,(h+E)*3),o&&m&&o.set(m,(h+E)*4);let I=p.index?p.index.count:f.count;for(let E=0;E<I;E+=3){let C=p.index?p.index.getX(E):E,w=p.index?p.index.getX(E+1):E+1,M=p.index?p.index.getX(E+2):E+2;c[u++]=h+C,c[u++]=h+(U?M:w),c[u++]=h+(U?w:M)}h+=f.count}let d=new Qe;return d.setAttribute("position",new Pe(i,3)),d.setAttribute("normal",new Pe(s,3)),d.setAttribute("uv",new Pe(r,2)),a&&d.setAttribute("color",new Pe(a,3)),o&&d.setAttribute("finish",new Pe(o,4)),d.setIndex(new Pe(c,1)),d}function Rh(){for(let n of Ba.values())n.dispose();Ba.clear()}var za=new $t;function R(n,t=.55,e=0,i=0,s=0){return za.set(n),{c:[za.r,za.g,za.b],rough:t,metal:e,cloth:i,glow:s}}var Ft=(n,t=1)=>R(n,.95,0,t),Yt=(n="#c9ced8",t=.32)=>R(n,t,1),At=(n,t=3)=>R(n,.6,0,0,t);function Ih(n,t=.6,e=0){let i=new Map,s=(r,a,o)=>{let c=n(r,a,o),l=i.get(c);return l||i.set(c,l=R(c).c),l};return{...R("#fff",t,0,e),c:s}}function Ve(n,t,e){return`#${new $t(n).lerp(new $t(t),e).getHexString()}`}var X1=`
float hash3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
`,dr=new Ss({vertexColors:!0});dr.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 finish; varying vec4 vFin; varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFin = finish; vAt = position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vFin; varying vec3 vAt;
${X1}`).replace("#include <color_fragment>",`#include <color_fragment>
       float nBig = noise3(vAt * 5.), nFine = noise3(vAt * 140.);
       diffuseColor.rgb *= 1. + (nBig - .5) * .1 + (nFine - .5) * (.05 + vFin.z * .28);
       diffuseColor.rgb *= 1. - step(.001, vFin.w) * .9;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vFin.x * (.88 + nBig * .24), .04, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFin.y;").replace("#include <emissivemap_fragment>",`{ float fuzz = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.5) * vFin.z;
         diffuseColor.rgb = mix(diffuseColor.rgb, min(diffuseColor.rgb * 1.7 + .05, vec3(1.)), fuzz * .75); }
       totalEmissiveRadiance = vColor * vFin.w;`)};function Gt(n,t=.7,e={}){let i=new Ss({map:n,roughness:t,metalness:e.metal??0});return e.bump&&(i.bumpMap=e.bump,i.bumpScale=e.bumpScale??1),e.glow&&(i.emissiveMap=n,i.emissive.set("#ffffff"),i.emissiveIntensity=e.glow,i.color.set("#000000")),i}var Lh=(n="#bfd4ff",t=.14,e=.05)=>{let i=new Aa({color:n,roughness:e,metalness:0,transparent:!0,opacity:t,envMapIntensity:2.2,depthWrite:!1});return i.userData.glass=!0,i},Rs=class{constructor(){wt(this,"at",new ye);wt(this,"stack",[]);wt(this,"plain",[]);wt(this,"maps",new Map)}in(t,e,i,s=1){return this.stack.push(this.at),this.at=this.at.clone().multiply(Ph(t,typeof e=="number"?[0,e,0]:e,s)),i(),this.at=this.stack.pop(),this}add(t,e,i=[0,0,0],s=0,r=1){let a=this.at.clone().multiply(Ph(i,typeof s=="number"?[0,s,0]:s,r));if(e instanceof ei){let o=this.maps.get(e);o?o.push({g:t,m:a}):this.maps.set(e,[{g:t,m:a}])}else this.plain.push({g:t,m:a,c:e.c,f:[e.rough,e.metal,e.cloth,e.glow]});return this}done(){let t=new Nn,e=(i,s)=>{let r=new Ne(i,s);r.castShadow=!s.userData.glass&&!s.userData.flat,r.receiveShadow=!s.userData.flat,s.userData.glass&&(r.renderOrder=2),s.userData.flat&&(r.renderOrder=1),t.add(r)};this.plain.length&&e(h0(this.plain),dr);for(let[i,s]of this.maps)e(h0(s),i);return t}},k1=new L,q1=new On,u0=new L,Ch=new _n;function Ph(n,t,e){return Ch.set(t[0],t[1],t[2],"YXZ"),typeof e=="number"?u0.setScalar(e):u0.set(...e),new ye().compose(k1.set(...n),q1.setFromEuler(Ch),u0)}function Va(n){n.traverse(t=>{if(!(t instanceof Ne))return;t.geometry.dispose();let e=t.material;e===dr||e.userData.keep||(e.map&&!e.map.userData.keep&&e.map.dispose(),e.dispose())})}function Cs(n){let t=n>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ha=new Map;function tn(n,t,e,i,s={}){let r=n?Ha.get(n):void 0;if(r)return r;let a=document.createElement("canvas");a.width=t,a.height=e,i(a.getContext("2d"),t,e,Cs(s.seed??7));let o=new ga(a);return o.colorSpace=s.data?Un:rn,o.minFilter=Kn,o.anisotropy=8,s.per&&(o.wrapS=o.wrapT=js,o.repeat.set(1/s.per[0],1/s.per[1])),n&&(o.userData.keep=!0,Ha.set(n,o)),o}function Dh(){for(let n of Ha.values())n.dispose();Ha.clear()}function Ga(n,t){let e=parseInt(n.slice(1),16),i=s=>Math.round(t>0?s+(255-s)*t:s*(1+t));return`rgb(${i(e>>16)},${i(e>>8&255)},${i(e&255)})`}function Oi(n,t={}){let e=t.rows??10,i=t.per??1.6;return tn(`boards${n}${e}${i}`,1024,1024,(s,r,a,o)=>{let c=t.vary??.13,l=a/e;for(let h=0;h<e;h++){let u=-o()*500;for(;u<r;){let d=340+o()*380;s.fillStyle=Ga(n,(o()-.5)*2*c),s.fillRect(u,h*l,d,l);for(let p=0;p<16;p++){s.strokeStyle=`rgba(${o()<.6?"40,18,6":"255,226,190"},${.03+o()*.07})`,s.lineWidth=.6+o()*1.6;let g=h*l+o()*l;s.beginPath(),s.moveTo(u,g),s.bezierCurveTo(u+d*.3,g+(o()-.5)*9,u+d*.6,g+(o()-.5)*9,u+d,g+(o()-.5)*6),s.stroke()}s.fillStyle=t.gap??"rgba(30,14,6,.55)",s.fillRect(u,h*l,2.2,l),u+=d}s.fillStyle=t.gap??"rgba(30,14,6,.55)",s.fillRect(0,h*l,r,2.2)}},{per:[i,i],seed:11})}function Uh(n,t,e=2,i=1.2,s=.05){return tn(`tiles${n}${t}${e}${i}`,1024,1024,(r,a,o,c)=>{let l=a/e;for(let h=0;h<e;h++)for(let u=0;u<e;u++){r.fillStyle=Ga(n,(c()-.5)*2*s),r.fillRect(u*l,h*l,l,l);for(let d=0;d<240/e;d++){r.fillStyle=`rgba(${c()<.5?"0,0,0":"255,255,255"},${c()*.018})`;let p=10+c()*90;r.beginPath(),r.ellipse(u*l+c()*l,h*l+c()*l,p,p*.3,c()*3,0,7),r.fill()}r.strokeStyle=t,r.lineWidth=5,r.strokeRect(u*l,h*l,l,l)}},{per:[i,i],seed:5})}function d0(n,t){return tn(`bricks${n}`,1024,1024,(e,i,s,r)=>{e.fillStyle=t,e.fillRect(0,0,i,s);let a=s/14,o=i/6;for(let c=0;c<14;c++)for(let l=-1;l<7;l++)e.fillStyle=Ga(n,(r()-.55)*.42),e.beginPath(),e.roundRect(l*o+c%2*(o/2)+5,c*a+5,o-10,a-10,5),e.fill()},{per:[1.5,1.05],seed:3})}function bn(n,t,e="#ffffff"){return tn(`wall${n}${t}${e}`,512,512,(i,s,r,a)=>{i.fillStyle=n,i.fillRect(0,0,s,r);for(let o=0;o<900;o++)i.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.009})`,i.beginPath(),i.ellipse(a()*s,a()*r,6+a()*46,4+a()*16,a()*3,0,7),i.fill();if(t==="stripes"){i.fillStyle=e,i.globalAlpha=.1;for(let o=0;o<4;o++)i.fillRect(o*s/4,0,s/8,r);i.globalAlpha=1}if(t==="stars"){i.fillStyle=e;for(let o=0;o<18;o++){let c=o*.618%1*s,l=(o*.381+.1)%1*r,h=o%3?5:12;i.globalAlpha=o%3?.28:.4,i.beginPath();for(let u=0;u<8;u++){let d=u%2?h*.32:h;i.lineTo(c+Math.cos(u*Math.PI/4)*d,l+Math.sin(u*Math.PI/4)*d)}i.fill()}i.globalAlpha=1}},{per:[1.4,1.4],seed:21})}function Bi(n,t,e,i){return tn(`rug${n}${t}${e}${i}`,768,512,(s,r,a,o)=>{if(s.fillStyle=t,s.fillRect(0,0,r,a),n==="bands"&&[e,i,e].forEach((c,l)=>{s.fillStyle=c,s.fillRect(0,a*(.16+l*.27),r,a*.12)}),n==="round"&&[.94,.76,.5,.26].forEach((c,l)=>{s.fillStyle=l%2?t:l?i:e,s.beginPath(),s.ellipse(r/2,a/2,r/2*c,a/2*c,0,0,7),s.fill()}),n==="diamond"){s.strokeStyle=e,s.lineWidth=9;for(let c=-4;c<14;c++)s.beginPath(),s.moveTo(c*96,0),s.lineTo(c*96+a,a),s.moveTo(c*96,0),s.lineTo(c*96-a,a),s.stroke();s.strokeStyle=i,s.lineWidth=26,s.strokeRect(13,13,r-26,a-26)}for(let c=0;c<26e3;c++)s.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${o()*.1})`,s.fillRect(o()*r,o()*a,1.6,4.5)})}function zi(n){return tn(`outside${n}`,1024,768,(t,e,i,s)=>{let r=t.createLinearGradient(0,0,0,i);[["#0f1c4d","#2b3f86","#5a5fa8"],["#101b4a","#33408c","#7a62a8"],["#0e1a48","#2f3d8c","#c06f8d"],["#0b1642","#28398c","#7c5fb4"],["#0d1a4a","#24458f","#4f86b8"],["#0b1540","#23408f","#e08a72"]][n].forEach((l,h)=>r.addColorStop([0,.55,1][h],l)),t.fillStyle=r,t.fillRect(0,0,e,i);for(let l=0;l<90;l++){t.fillStyle=`rgba(255,255,255,${.25+s()*.7})`;let h=1+s()*2.2;t.fillRect(s()*e,s()*i*.6,h,h)}let o=n===5?e*.62:e*.74;if(t.fillStyle="rgba(255,240,205,.16)",t.beginPath(),t.arc(o,i*.24,92,0,7),t.fill(),t.fillStyle="#fff3d3",t.beginPath(),t.arc(o,i*.24,54,0,7),t.fill(),n===5){let l=i*.62,h=t.createLinearGradient(0,l,0,i);h.addColorStop(0,"#5a5f9e"),h.addColorStop(.2,"#22408a"),h.addColorStop(1,"#0b1b52"),t.fillStyle=h,t.fillRect(0,l,e,i-l);for(let u=0;u<70;u++){let d=s();t.fillStyle=`rgba(255,232,190,${.75-d*.5})`;let p=20+d*90;t.fillRect(o-p/2+(s()-.5)*60*(d+.3),l+6+d*(i-l),p,3+d*3)}return}if(n===4){for(let l=0;l<16;l++){let h=l/15*e,u=90+s()*110;t.fillStyle=l%2?"#0f3a3c":"#13493f",t.beginPath(),t.arc(h,i-20-s()*40,u,0,7),t.fill()}return}let c=n===3?3:n===2?2:1;for(let l=0;l<c;l++){let h=-20,u=(l+1)/c;for(;h<e;){let d=(n<2?190:70)+s()*(n<2?120:90),p=n<2?.72+s()*.06:n===2?.45+s()*.3+(1-u)*-.1:.2+s()*.45+u*.12,g=i*p;t.fillStyle=[["#1b2a68","#131f52","#0c1640"],["#16245a","#0c1640"],["#0d1740"]][3-c][l],t.fillRect(h,g,d,i-g),n<2&&(t.beginPath(),t.moveTo(h-16,g),t.lineTo(h+d/2,g-70),t.lineTo(h+d+16,g),t.fill());let x=n<2?52:20;for(let m=g+16;m<i;m+=x*1.3)for(let f=h+9;f<h+d-x*.6;f+=x)s()>(n<2?.4:.42)||(t.fillStyle=s()<.75?"#ffcf86":s()<.5?"#9fd0ff":"#ff9d6b",t.globalAlpha=.45+u*.55*s(),t.fillRect(f,m,x*.45,x*.6),t.globalAlpha=1);h+=d+(n<2?40:3+s()*10)}}})}function Wa(n){return tn(`match${n}`,960,540,(t,e,i,s)=>{let r=t.createLinearGradient(0,0,0,i);r.addColorStop(0,"#1b1650"),r.addColorStop(.42,"#4a3fb4"),r.addColorStop(.46,"#ff9a62"),t.fillStyle=r,t.fillRect(0,0,e,i);for(let c=0;c<900;c++)t.fillStyle=["#ffd9a0","#8fb4ff","#ff8a5c","#ffffff"][Math.floor(s()*4)],t.globalAlpha=.25+s()*.5,t.fillRect(s()*e,i*(.24+s()*.17),3,3);t.globalAlpha=1;let a=t.createLinearGradient(0,i*.42,0,i);a.addColorStop(0,"#3fa36a"),a.addColorStop(1,"#1c7a55"),t.fillStyle=a,t.fillRect(0,i*.42,e,i),t.strokeStyle="rgba(255,255,255,.75)",t.lineWidth=5,t.beginPath(),t.ellipse(e/2,i*.62,250,52,0,0,7),t.moveTo(0,i*.62),t.lineTo(e,i*.62),t.stroke(),t.strokeStyle="#ff8a3c",t.lineWidth=9,t.strokeRect(e*.41,i*.32,e*.18,i*.105),t.fillStyle="rgba(255,138,60,.28)",t.fillRect(e*.41,i*.32,e*.18,i*.105),t.fillStyle="rgba(0,30,20,.4)",t.beginPath(),t.ellipse(e*.56,i*.66,52,12,0,0,7),t.fill();let o=t.createRadialGradient(e*.545,i*.44,6,e*.56,i*.47,58);o.addColorStop(0,"#ffffff"),o.addColorStop(1,"#8d96b8"),t.fillStyle=o,t.beginPath(),t.arc(e*.56,i*.47,56,0,7),t.fill(),t.fillStyle="rgba(0,30,20,.45)",t.beginPath(),t.ellipse(e*.44,i*.93,150,20,0,0,7),t.fill(),t.fillStyle=n,t.beginPath(),t.roundRect(e*.44-118,i*.77,236,66,20),t.fill(),t.fillStyle=Ga(n,-.35),t.beginPath(),t.roundRect(e*.44-80,i*.7,160,56,22),t.fill(),t.fillStyle="#10142a",t.beginPath(),t.roundRect(e*.44-68,i*.71,136,34,14),t.roundRect(e*.44-126,i*.83,44,50,10),t.roundRect(e*.44+82,i*.83,44,50,10),t.fill(),t.fillStyle="#ffd98a",t.beginPath(),t.ellipse(e*.44,i*.88,34,15,0,0,7),t.fill(),t.fillStyle="rgba(8,12,34,.85)",t.beginPath(),t.roundRect(e/2-120,16,240,54,8),t.fill(),t.fillStyle="#3b7bff",t.fillRect(e/2-120,16,66,54),t.fillStyle="#ff7a2f",t.fillRect(e/2+54,16,66,54),t.fillStyle="#fff",t.font="bold 34px sans-serif",t.textAlign="center",t.fillText("2",e/2-87,55),t.fillText("1",e/2+87,55),t.fillText("0:41",e/2,55),t.strokeStyle="rgba(8,12,34,.8)",t.lineWidth=22,t.beginPath(),t.arc(e-92,i-88,58,2.2,7.2),t.stroke(),t.strokeStyle="#ffb13d",t.lineWidth=14,t.beginPath(),t.arc(e-92,i-88,58,2.2,5.9),t.stroke(),t.fillText("74",e-92,i-76)})}function Vi(n){return tn(`board${n}`,640,480,(t,e,i,s)=>{t.fillStyle="#0c1431",t.fillRect(0,0,e,i),t.fillStyle="#1b2a5e",t.beginPath(),t.roundRect(24,24,e-48,i*.52,26),t.fill(),t.strokeStyle="#6f8ee8",t.lineWidth=4,t.beginPath(),t.moveTo(e/2,24),t.lineTo(e/2,24+i*.52),t.stroke(),t.beginPath(),t.arc(e/2,24+i*.26,44,0,7),t.stroke(),t.strokeStyle="#ffd36b",t.lineWidth=6,t.setLineDash([14,10]),t.beginPath(),t.moveTo(90,210),t.bezierCurveTo(200,60,330,250,560,110),t.stroke(),t.setLineDash([]),[[120,190,n],[250,120,n],[190,80,n],[430,90,"#ff8a4a"],[500,200,"#ff8a4a"],[560,130,"#ff8a4a"]].forEach(([r,a,o])=>{t.fillStyle=o,t.beginPath(),t.arc(r,a,14,0,7),t.fill()});for(let r=0;r<18;r++){let a=20+s()*120;t.fillStyle=r%2?"#ff8a4a":n,t.fillRect(34+r*33,i-24-a,20,a)}})}function fr(n){return tn(`page${n}`,360,640,(t,e,i,s)=>{t.fillStyle="#0f1836",t.fillRect(0,0,e,i),t.fillStyle=n,t.fillRect(0,0,e,60);for(let r=90;r<i-20;r+=44)t.fillStyle=["#7ea6ff","#ffd36b","#9be3c0"][Math.floor(s()*3)],t.beginPath(),t.arc(38,r+10,13,0,7),t.fill(),t.fillStyle="#c8d3f5",t.fillRect(64,r,90+s()*180,9),t.fillStyle="#6c7bb0",t.fillRect(64,r+17,60+s()*210,8)})}function Nh(n,t,e,i){return tn(i?null:`poster${n}${t}${e}`,384,544,(s,r,a)=>{if(s.fillStyle=n===0?t:["#f0e6d2","#141a3c","#f2c14b"][n-1],s.fillRect(0,0,r,a),n===0){if(i){let o=Math.min(r*.7/i.width,a*.5/i.height);s.drawImage(i,r/2-i.width*o/2,a*.42-i.height*o/2,i.width*o,i.height*o)}else s.strokeStyle=e,s.lineWidth=26,s.beginPath(),s.arc(r/2,a*.42,100,0,7),s.stroke(),s.fillStyle=e,s.beginPath(),s.arc(r/2,a*.42,46,0,7),s.fill();s.fillStyle=e,s.fillRect(r*.16,a*.82,r*.68,20),s.fillRect(r*.3,a*.88,r*.4,12)}if(n===1){s.fillStyle="#e2572e",s.beginPath(),s.arc(r/2,a*.42,128,0,7),s.fill(),s.strokeStyle="#f0e6d2",s.lineWidth=9;for(let o=0;o<6;o++)s.beginPath(),s.ellipse(r/2,a*.42,128,44,o*Math.PI/6,0,7),s.stroke();s.fillStyle="#20254a",s.fillRect(r*.14,a*.8,r*.72,26),s.fillRect(r*.14,a*.88,r*.46,14)}if(n===2){["#ff8a5c","#ff5f7a","#8c4bd8"].forEach((o,c)=>{s.fillStyle=o,s.beginPath(),s.arc(r/2,a*.56,150-c*44,Math.PI,0),s.fill()}),s.fillStyle="#4f7cff";for(let o=0;o<7;o++)s.fillRect(0,a*(.6+o*.055),r,4+o*1.6)}n===3&&(s.fillStyle="#1d2350",s.beginPath(),s.roundRect(54,a*.4,r-108,84,30),s.fill(),s.beginPath(),s.roundRect(112,a*.3,r-220,90,34),s.fill(),s.fillStyle="#f2c14b",s.beginPath(),s.arc(120,a*.56,40,0,7),s.arc(r-120,a*.56,40,0,7),s.fill(),s.fillStyle="#1d2350",s.beginPath(),s.arc(120,a*.56,28,0,7),s.arc(r-120,a*.56,28,0,7),s.fill(),s.fillRect(r*.14,a*.78,r*.72,30))})}function Hi(n,t,e=.76){return tn(null,256,256,(i,s,r)=>{t&&(i.fillStyle=t,i.fillRect(0,0,s,r));let a=Math.min(s*e/n.width,r*e/n.height);i.drawImage(n,(s-n.width*a)/2,(r-n.height*a)/2,n.width*a,n.height*a)})}function Fh(n){return tn(null,960,540,(t,e,i)=>{let s=Math.max(e/n.width,i/n.height);t.drawImage(n,(e-n.width*s)/2,(i-n.height*s)/2,n.width*s,n.height*s)})}var Oh=()=>tn("halo",128,128,(n,t)=>{let e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let i=0;i<=10;i++)e.addColorStop(i/10,`rgba(255,255,255,${Math.pow(1-i/10,2.2)})`);n.fillStyle=e,n.fillRect(0,0,t,t)});var zt={oak:"#c98d55",pine:"#dba86a",walnut:"#74452a",dark:"#4a2c1e",white:"#ece6da"},vt=R("#232b4d",.4),Jt=R("#141930",.5),De=R("#333d63",.5),Ps=R("#ddd3ba",.6),ue=R("#eceef4",.35),Xe=Yt("#f0b84a",.24),Ee=Yt("#cfd5e2",.26),dt=n=>R(n,.5,0,.12),Me=(n,t,e=.004)=>{let i=Ut(fe(n,t,e),.004,0,6),s=i.getAttribute("position"),r=i.getAttribute("uv");for(let a=0;a<s.count;a++)r.setXY(a,s.getX(a)/n+.5,s.getY(a)/t+.5);return i};function en(n,t,e,i,s,r=.02,a=0){for(let o of[-1,1])for(let c of[-1,1])n.add(W(r*.65,r,i,.004,14),s,[t/2*o,0,e/2*c],[a*c,0,-a*o])}function Y1(n,t,e){return Bt(b(t,.004,n,.0018,1,10),i=>{let s=i.z/n+.5;i.x*=Math.pow(Math.sin(Math.PI*Math.min(.97,.06+s*.92)),.8),i.z=s*n,i.y+=Math.abs(i.x)*.35+Math.sin(s*1.7)*n*.35-s*s*e*n,i.z*=1-e*.22*s})}function Ue(n,t,e="#e8e1d2",i=1){let s=Cs(i),r=["#3f8f57","#2f7a4c","#57a868","#2a6b48"];if(t==="snake"){n.add(W(.1,.13,.2,.012),R(e,.7));for(let l=0;l<9;l++){let h=l*2.4,u=.32+s()*.26;n.add(Bt(b(.055,u,.008,.003,1,6),d=>{let p=d.y/u+.5;d.x*=Math.pow(Math.max(0,1-p),.45)*.9+.1,d.y=p*u,d.z+=p*p*.05}),R(r[l%3],.5),[Math.cos(h)*.045,.18,Math.sin(h)*.045],[.1+s()*.1,h,0])}return}let a=t==="big",o=a?17:14,c=a?1:.42;n.add(a?re([[0,0],[.13,0],[.15,.01],[.19,.3],[.195,.32],[.18,.325],[.17,.29],[0,.29]]):W(.05,.07,.1,.008),R(e,.62)),n.add(W(.165*(a?1:.38),.165*(a?1:.38),.01),R("#3a2418",1),[0,a?.285:.092,0]);for(let l=0;l<o;l++){let h=l*2.39996,u=l/o,d=(.34+s()*.2)*c,p=(a?.3+u*.75:.02+u*.16)*1,g=a?.28:.09,x=(a?.2:.05)*(1.1-u*.6),m=Math.cos(h)*x,f=Math.sin(h)*x;a&&n.add(Ht([[0,g,0],[m*.35,g+p*.6,f*.35],[m,g+p,f]],.008,8,6),R("#3a7a48",.6)),n.add(Y1(d,d*(a?.62:.5),t==="hang"?1.5:.75-u*.35),R(r[l%4],.42),[m,g+p,f],[-.1-u*.5,Math.PI/2-h,0])}}function f0(n,t,e,i=.2){let s=Cs(e),r=["#d9553c","#e9b44c","#3f6fd8","#efe6d3","#2f8f74","#7a4fc0","#253061","#e27a9a"],a=0;for(;a<t;){let o=.018+s()*.024;if(a+o>t)break;let c=i*(.72+s()*.28),l=a>t*.75&&s()<.4?.16:0;n.add(b(o,c,.13,.003,1),R(r[Math.floor(s()*r.length)],.7),[a+o/2,c/2,.07+s()*.012],[0,0,-l]),a+=o+.002+l*.12}}function ii(n,t,e=3){let i=Cs(t),s=["#e9b44c","#3f6fd8","#d9553c","#efe6d3","#2f8f74"],r=0;for(let a=0;a<e;a++){let o=.02+i()*.018;n.add(b(.2-a*.012,o,.145,.003,1),R(s[(a+t)%5],.7),[0,r+o/2,0],(i()-.5)*.7),r+=o}}function xi(n,t){n.add(re([[0,0],[.028,0],[.032,.004],[.033,.075],[.03,.077],[.028,.06],[0,.058]],20),R(t,.35)),n.add(Vt(.02,.005,16),R(t,.35),[.04,.04,0])}function Gi(n,t,e,i="#ffc987"){if(t==="table"){n.add(re([[0,0],[.05,0],[.055,.01],[.03,.05],[.045,.1],[.012,.16],[.01,.2]]),R(e,.4)),n.add(re([[.1,.17],[.102,.172],[.066,.33],[.063,.33]]),R(i,.9,0,0,1.7));return}if(t==="floor"){n.add(W(.14,.13,.025,.008),R(e,.4)),n.add(W(.012,.012,1.3,.004,12),Yt("#d9b36a",.35),[0,.02,0]),n.add(re([[.17,1.22],[.173,1.225],[.11,1.5],[.105,1.5]]),R(i,.9,0,0,1.9));return}if(t==="arc"){n.add(W(.17,.17,.04,.012),R("#e9e4da",.3)),n.add(Ht([[0,.03,0],[0,1.2,0],[.2,1.75,0],[.7,1.9,0],[1.05,1.62,0]],.014,40,10),Yt("#d9b36a",.3)),n.add(re([[.02,.17],[.09,.15],[.17,.03],[.175,0],[.165,0],[.08,.12],[.02,.14]]),Yt("#d9b36a",.35),[1.05,1.46,0]),n.add(qt(.06),At(i,6),[1.05,1.52,0]);return}n.add(W(.065,.06,.018,.006),R(e,.4)),n.add(Ht([[0,.01,0],[-.05,.2,0],[.02,.36,.02]],.008,16,8),Yt("#dfe3ec",.3)),n.in([.05,.36,.03],[.35,.3,-.7],()=>{n.add(re([[.018,.07],[.03,.065],[.066,0],[.062,0],[.026,.055]],22),R(e,.35),[0,-.03,0]),n.add(qt(.026),At(i,9),[0,-.012,0])})}function Bh(n,t,e,i,s,r,a,o=1){n.add(b(t+.06,.16,e+.05,.025),dt(i),[0,.2,0]),en(n,t-.08,e-.1,.14,dt(i),.03),n.add(b(t+.08,.72,.07,.03,3),dt(i),[0,.42,-e/2-.03]),n.add(we(t,.2,e,.012,.06),Ft(s,.5),[0,.37,0]);let c=e*.68;n.add(Bt(b(t+.07,.07,c,.03,2,22),l=>{l.y+=Math.sin(l.x*17+l.z*5)*.006+Math.sin(l.z*14-l.x*6)*.007;let h=Math.max(0,Math.abs(l.x)-t/2+.05);l.y-=h*1.5}),Ft(r),[0,.475,e/2-c/2+.02]),n.add(Bt(b(t+.075,.075,.2,.03,2,14),l=>{l.y+=Math.sin(l.x*15)*.007}),Ft(a),[0,.488,e/2-c+.08]);for(let l=0;l<o;l++)n.add(we(t/o-.16,.09,.32,.05,.045),Ft(l?a:"#f4efe6",.6),[(l-(o-1)/2)*(t/o-.03),.5,-e/2+.22],[.28,l?.08:-.06,0])}function Xa(n,t,e,i,s,r,a,o,c="#e0b56a"){n.add(b(t,e-.08,i,.012),dt(s),[0,.08+(e-.08)/2,0]),en(n,t-.1,i-.1,.09,dt(zt.walnut),.018);let l=(t-.03)/a,h=(e-.12)/o;for(let u=0;u<a;u++)for(let d=0;d<o;d++){let p=-t/2+.015+l*(u+.5),g=.1+h*(d+.5);n.add(b(l-.014,h-.014,.02,.006),dt(r),[p,g,i/2+.004]),n.add(qt(.011,12),Yt(c,.3),[p,g+h*.1,i/2+.024])}}function zh(n,t,e,i,s,r){for(let c of[-1,1])n.add(b(.03,e,.26,.006),dt(s),[t/2*c,e/2,0]);n.add(b(t,e,.012,.003),dt(Ve(s,"#1a0f0a",.35)),[0,e/2,-.26/2+.01]);let o=Cs(r);for(let c=0;c<=i;c++){let l=.05+(e-.07)*c/i;if(n.add(b(t,.026,.26,.005),dt(s),[0,l,0]),c===i)break;let h=(c+r)%3;h!==2&&n.in([-t/2+.04,l+.013,-.08],0,()=>f0(n,t*(.4+o()*.2),r*7+c,(e-.1)/i*.72)),h===2&&n.in([-t*.24,l+.013,0],0,()=>Ue(n,"small","#f0e8da",r+c)),h===0&&n.in([t*.28,l+.013,.02],.4,()=>ii(n,r+c)),h===1&&n.add(qt(.06),R("#e2572e",.4),[t*.28,l+.075,.02]),h===2&&n.add(b(.13,.16,.012,.004),R("#f0e8da",.6),[t*.2,l+.095,0],[-.16,-.2,0])}}function Vh(n,t,e,i){n.add(b(t,e,i,.004,1),R("#c4935c",.85,0,.3),[0,e/2,0]),n.add(b(t*.14,.004,i+.003,.001,1),R("#e8d3a4",.5),[0,e+.001,0])}function p0(n,t){for(let e of[-.065,.065])n.in([e,0,0],e*3,()=>{n.add(b(.085,.026,.25,.012),R("#f4f1ea",.6),[0,.014,0]),n.add(Bt(b(.08,.075,.235,.028,2,6),i=>{let s=i.z/.235+.5;i.y>0&&(i.y*=s>.45?1-(s-.45)*1.1:1)}),Ft(t,.5),[0,.058,0])})}var ka=(n,t,e="#20263f",i=.007)=>{n.add(Ht(t,i,t.length*10,7),R(e,.6))};var In=.74,x0=[1.5,1.6,1.7,1.8,2];function _0(n,t,e){let i=x0[t],s=t===0?.62:.7,r=In;if(t===0){n.add(b(i,.035,s,.012),dt(zt.pine),[0,r-.018,s/2]),n.add(b(i-.14,.09,s-.14,.01),dt(Ve(zt.pine,"#5a3417",.25)),[0,r-.08,s/2]),n.in([0,0,s/2],0,()=>en(n,i-.13,s-.13,r-.04,dt(zt.pine),.028));return}if(t===1){n.add(b(i,.035,s,.012),dt("#f0ebe1"),[0,r-.018,s/2]),n.in([i/2-.24,0,s/2],0,()=>{n.add(b(.42,r-.04,s-.08,.012),dt(zt.oak),[0,(r-.04)/2,0]);for(let o=0;o<3;o++)n.add(b(.37,.2,.02,.008),dt("#f0ebe1"),[0,.13+o*.215,s/2-.036]),n.add(b(.12,.014,.018,.005),dt(zt.oak),[0,.18+o*.215,s/2-.02])});for(let o of[.08,s-.08])n.add(W(.016,.024,r-.03,.004,14),dt(zt.oak),[-i/2+.09,0,o],[0,0,.06]);return}if(t===2){n.add(b(i,.04,s,.014),R("#222a4a",.6,0,.1),[0,r-.02,s/2]),n.add(b(i-.02,.012,.012,.004),At(e.accent,2.4),[0,r-.046,s-.012]);for(let o of[-1,1])n.in([(i/2-.2)*o,0,s/2],0,()=>{n.add(Ut([[-.3,0],[.3,0],[.3,.05],[.07,.12],[.07,.58],[.27,.65],[.27,.7],[-.27,.7],[-.27,.65],[-.07,.58],[-.07,.12],[-.3,.05]],.05,.01),vt,[0,0,0],Math.PI/2),n.add(b(.052,.3,.05,.004),R(e.accent,.4),[0,.36,0])});return}let a=t===3?zt.oak:zt.walnut;n.add(Ut(fe(i,s,.09),.04,.012),dt(a),[0,r-.02,s/2],[Math.PI/2,0,0]);for(let o of[-1,1])n.in([(i/2-.24)*o,0,s/2],0,()=>{let c=t===3?ue:R("#191e36",.3,.6);n.add(b(.09,.035,s-.06,.014),c,[0,.018,0]),n.add(b(.085,.42,.075,.012),c,[0,.24,0]),n.add(b(.066,.36,.056,.01),Yt("#d5dae6",.3),[0,.52,0]),n.add(b(.07,.03,s-.14,.01),c,[0,r-.054,0])});n.add(b(i*.6,.05,.06,.012),t===3?ue:vt,[0,r-.075,s/2]),n.add(b(.13,.03,.05,.01),Jt,[i/2-.22,r-.054,s-.05]),n.add(b(.05,.008,.004,.002),At("#8fd0ff",3),[i/2-.22,r-.05,s-.024]),t===4&&(n.add(Ht([[-i/2+.03,r-.022,.12],[-i/2+.005,r-.022,s/2],[-i/2+.05,r-.022,s-.01],[0,r-.022,s+.004],[i/2-.05,r-.022,s-.01],[i/2-.005,r-.022,s/2],[i/2-.03,r-.022,.12]],.007,80,8),At(e.accent,3)),n.add(Ut(fe(1.1,.42,.04),.008,.003),Ft("#1b2140",.5),[-.08,r+.004,.44],[Math.PI/2,0,0]),n.add(b(1.02,.002,.016,.001,1),R(e.accent,.8),[-.08,r+.009,.62]))}function Ls(n,t,e){let i=t===0,s=i?Ps:t<3?vt:ue,r=i?.44:.36;n.add(b(r,.018,.14,.006),s,[0,.01,0]);let a=i?R("#efe7d2",.6):t<3?R("#313a60",.5):R("#f8f9fc",.4),o=i?15:12,c=(r-.02)/o;for(let l=0;l<4;l++)for(let h=0;h<o;h++){let u=!i&&(l===1&&h===2||l===2&&h>0&&h<4);l===3&&h>3&&h<8||n.add(b(c*.84,.012,.026,.003,1),u?R(e.accent,.4,0,0,t>1?1.2:0):a,[-r/2+.01+c*(h+.5),.024,-.05+l*.033])}n.add(b(c*3.8,.012,.026,.003,1),a,[-r/2+.01+c*6,.024,.049]),n.in([r/2+.12,0,.01],-.1,()=>{n.add(an("mouse",(l,h,u)=>je(Mn(l,h,u,0,.004,0,.034,.034,.055),-h,.006),[-.045,-.01,-.07],[.045,.05,.07],.006),s),n.add(b(.007,.012,.022,.003),i?De:At(e.accent,2),[0,.034,-.03])})}function m0(n,t,e){for(let i=0;i<5;i++){let s=i/5*Math.PI*2+.3;n.in([0,0,0],s,()=>{n.add(Bt(b(.052,.03,.3,.01,2,6),r=>{r.y-=(r.z+.15)*.13}),t,[0,.105,.16]),n.add(W(.026,.026,.03,.007,16),e,[-.018,.027,.29],[0,0,-Math.PI/2]),n.add(W(.026,.026,.03,.007,16),e,[.018,.027,.29],[0,0,Math.PI/2])})}n.add(W(.05,.036,.09,.008),t,[0,.07,0]),n.add(W(.022,.022,.22,.004,16),Yt("#c9ced8",.25),[0,.13,0])}function Wi(n,t,e){if(t===0){let a=dt(zt.pine);n.add(Bt(b(.42,.035,.41,.014,2,6),o=>{o.y-=Math.cos(o.x/.42*Math.PI)*.01}),a,[0,.45,0]),en(n,.34,.33,.44,a,.019,.05);for(let o of[-.17,.17])n.add(Ht([[o,.45,.18],[o*1.02,.7,.215],[o*1.04,.94,.27]],.017,14,10),a);for(let[o,c]of[[.66,.212],[.78,.236]])n.add(Bt(b(.33,.045,.016,.006,2,8),l=>{l.z+=Math.cos(l.x/.33*2)*.022}),a,[0,o,c-.012],[-.16,0,0]);n.add(Bt(b(.4,.09,.02,.009,2,8),o=>{o.z+=Math.cos(o.x/.4*2)*.03}),a,[0,.92,.248],[-.2,0,0]),n.add(we(.37,.05,.36,.014,.022),Ft("#d9553c"),[0,.485,-.005]);return}if(t===1){m0(n,De,Jt),n.add(b(.46,.03,.44,.012),De,[0,.4,0]),n.add(we(.5,.09,.48,.02,.04),Ft("#4d6ea8"),[0,.455,0]),n.add(Bt(b(.07,.36,.022,.008,2,6),a=>{a.z+=a.y*a.y*.5}),De,[0,.53,.245]),n.add(Bt(b(.44,.46,.075,.035,3,8),a=>{a.z+=-(a.x*a.x)*.8+Math.sin(a.y*6)*.012}),Ft("#4d6ea8"),[0,.83,.25],[-.1,0,0]);for(let a of[-1,1])n.add(Ht([[.24*a,.42,.06],[.29*a,.5,.06],[.29*a,.63,.05]],.014,12,8),De),n.add(b(.06,.026,.24,.012),Jt,[.29*a,.645,.01]);return}if(t===3){let a=ue;m0(n,Yt("#d5dae6",.28),Jt),n.add(b(.3,.045,.3,.018),De,[0,.38,0]),n.add(we(.51,.075,.5,.012,.034),Ft("#2f3a63"),[0,.44,0]),n.add(Ht([[0,.39,.12],[0,.44,.27],[0,.66,.31],[0,.98,.3]],.024,20,10),a);let o=l=>{l.z+=-(l.x*l.x)*1.1+Math.sin((l.y+.1)*5)*.03};n.add(Bt(b(.46,.56,.012,.004,1,12),o),Ft("#4a5a94",.8),[0,.8,.27],[-.12,0,0]);let c=[];for(let l=0;l<28;l++){let h=l/28*Math.PI*2,u=p=>Math.sign(p)*Math.pow(Math.abs(p),.45),d={x:.235*u(Math.cos(h)),y:.285*u(Math.sin(h)),z:0};o(d),c.push([d.x,d.y,d.z])}n.add(Ht(c,.012,90,8,!0),a,[0,.8,.27],[-.12,0,0]),n.add(Bt(b(.3,.13,.05,.022,3,6),l=>{l.z-=l.x*l.x*1.4}),Ft("#2f3a63"),[0,1.19,.315],[-.05,0,0]),n.add(b(.04,.12,.016,.006),a,[0,1.1,.34]),n.add(b(.31,.05,.02,.01),R(e.accent,.5),[0,.63,.325],[-.12,0,0]);for(let l of[-1,1])n.add(Ht([[.12*l,.38,.05],[.28*l,.4,.05],[.31*l,.52,.04],[.31*l,.64,.03]],.016,18,8),a),n.add(b(.085,.024,.27,.012),Jt,[.31*l,.655,-.01]);return}let i=t===4,s=i?R(e.accent,.42,0,.15):R("#1d2340",.5,0,.35),r=i?R("#f2ede2",.45,0,.2):R(e.accent,.5,0,.3);m0(n,i?Yt("#dfe3ec",.2):vt,i?R(e.accent,.4):Jt),n.add(b(.32,.05,.32,.015),Jt,[0,.365,0]),n.add(an("seat",(a,o,c)=>{let l=ur(a,o,c,0,.43,0,.23,.045,.25,.04),h=mn(Math.abs(a),o,c,[.225,.465,-.2],[.225,.485,.2],.05);return ze(l,h,.05)},[-.3,.36,-.28],[.3,.56,.28],.018),s),n.add(we(.33,.05,.42,.012,.022),r,[0,.475,-.02]),n.in([0,.47,.23],[-.17,0,0],()=>{n.add(an("back",(a,o,c)=>{let l=Math.abs(a),h=.2+.055*Math.exp(-Math.pow((o-.5)/.15,2))-Math.max(0,o-.62)*.42,u=ur(l,o,c,0,.42,0,h,.42,.045,.045);return u=ze(u,mn(l,o,c,[.2,.06,-.045],[.225,.42,-.06],.042,.05),.05),u=je(u,-(ur(l,o,c,.085,.63,0,.045,.026,.3,.02)-.006),.02),u},[-.31,-.05,-.14],[.31,.88,.08],.016),s),n.add(Bt(b(.05,.5,.012,.005,1,6),()=>{}),r,[-.125,.27,.046]),n.add(Bt(b(.05,.5,.012,.005,1,6),()=>{}),r,[.125,.27,.046]),n.add(we(.26,.11,.075,.01,.03),r,[0,.72,-.075]),n.add(we(.27,.15,.08,.012,.035),r,[0,.18,-.085]),i&&e.crest?n.add(Me(.19,.19),gr(Hi(e.crest,null,.96)),[0,.45,.052]):n.add(Ut(fe(.13,.045,.02),.012,.004),r,[0,.4,.048])});for(let a of[-1,1])n.add(b(.03,.24,.07,.01),vt,[.3*a,.52,.03]),n.add(b(.09,.032,.27,.014),i?R("#f2ede2",.5):Jt,[.3*a,.655,-.01])}function gr(n){let t=Gt(n,.6);return t.transparent=!0,t.alphaTest=.02,t}function Hh(n,t=.95){return Gt(n.screen?Fh(n.screen):Wa(n.accent),.25,{glow:t})}function xr(n,t,e){if(t===0){let c=R("#3a4163",.55);n.add(Bt(b(.5,.42,.36,.05,3,6),l=>{let h=Math.max(0,.06-l.z)/.24;l.x*=1-h*.3,l.y*=1-h*.25}),c,[0,.24,0]),n.add(b(.47,.39,.03,.025),R("#262c4a",.5),[0,.24,.17]),n.add(Bt(Me(.355,.285,.03),l=>{l.z+=(1-Math.pow(l.x/.2,2)*.5-Math.pow(l.y/.16,2)*.5)*.02}),Hh(e,.8),[-.04,.25,.185]);for(let l of[.35,.29])n.add(W(.014,.012,.018,.004,14),Ps,[.187,l,.182],[Math.PI/2,0,0]);for(let l=0;l<5;l++)n.add(b(.04,.006,.006,.002,1),Jt,[.187,.23-l*.016,.186]);n.add(b(.36,.03,.26,.01),R("#262c4a",.5),[0,.016,0]);for(let l of[-1,1])n.add(Ht([[.02*l,.44,-.03],[.16*l,.74,-.05]],.0035,4,6),Yt("#dfe3ec",.25));n.add(qt(.03,16),c,[0,.45,-.03]);return}let i=[0,.5,.58,.64,.68,.76][t],s=i*.5625,r=.13+s/2+(t>3?.03:0),a=t===1?De:t===3?ue:vt,o=t===1?.028:.01;if(n.add(b(i+o*2,s+o*2,.024,.008),a,[0,r,0]),n.add(b(i*.55,s*.55,.035,.015),a,[0,r,-.024]),n.add(Me(i,s,.004),Hh(e),[0,r,.0135]),t===1){n.add(b(.06,.2,.03,.01),a,[0,.1,-.03]),n.add(re([[0,0],[.12,0],[.125,.006],[.1,.014],[0,.02]]),a,[0,0,0]),n.add(qt(.004,8),At("#6be38f",4),[i/2-.02,r-s/2-.014,.013]);return}if(t===2||t===3){n.add(b(.05,r,.03,.01),a,[0,r/2,-.055]);for(let c of[-1,1])n.add(b(.2,.014,.035,.006),a,[.085*c,.008,.02],-.55*c);n.add(b(.12,.014,.06,.006),a,[0,.008,-.05]),t===3&&n.add(Vt(.07,.006,36),At(e.accent,3),[0,r,-.044]);return}if(n.add(b(.056,r,.026,.01),Yt("#c9ced8",.3),[0,r/2,-.055]),n.add(Ut(fe(.26,.2,.05),.012,.004),t===5?Yt("#c9ced8",.3):vt,[0,.007,-.02],[Math.PI/2,0,0]),n.add(W(.013,.013,i*.62,.006,14),Jt,[-i*.31,r+s/2+.03,.02],[0,0,-Math.PI/2]),n.add(b(i*.58,.004,.008,.002,1),At("#ffe2b8",5),[0,r+s/2+.018,.026]),t===5){for(let c of[-1,1])n.add(Ut([[0,-s/2-.01],[.15,-s/2+.05],[.17,s/2],[0,s/2+.01]],.01,.003),R("#171c33",.8,0,.3),[(i/2+.014)*c,r,.01],[0,-Math.PI/2+.12*c,0]);n.add(b(i+.02,.012,.03,.004),R(e.accent,.35),[0,r-s/2-.014,.004])}}function v0(n,t,e){if(!(t<=0)){if(t===1){n.in([-.58,0,.05],.42,()=>{n.add(b(.38,.31,.03,.01),De,[0,.27,0]),n.add(b(.22,.2,.05,.02),De,[0,.27,-.03]),n.add(Me(.335,.255),Gt(Vi(e.accent),.3,{glow:.85}),[0,.275,.0165]),n.add(b(.06,.16,.03,.01),De,[0,.08,-.03]),n.add(b(.22,.016,.16,.007),De,[0,.009,0])});return}n.in([-.66,0,.09],.5,()=>{n.add(b(.33,.56,.024,.008),vt,[0,.36,0]),n.add(Me(.31,.54),Gt(fr(e.accent),.3,{glow:.8}),[0,.36,.0135]),n.add(b(.05,.3,.026,.008),vt,[0,.15,-.05]),n.add(Ut(fe(.22,.18,.04),.012,.004),vt,[0,.007,-.02],[Math.PI/2,0,0])}),n.in([0,.74,.02],[.2,0,0],()=>{n.add(b(.78,.34,.024,.008),vt),n.add(Me(.76,.32),Gt(Vi(e.accent),.3,{glow:.85}),[0,0,.0135]),n.add(b(.12,.12,.03,.01),vt,[0,0,-.024])}),n.add(Ht([[.44,0,-.06],[.44,.5,-.07],[.42,.72,-.07],[.2,.74,-.05],[.05,.74,-.03]],.014,30,10),Yt("#9aa3bd",.35)),n.add(W(.035,.035,.02,.006),vt,[.44,0,-.06])}}function pr(n,t,e,i){n.add(Vt(t*.92,t*.08,32),R(e,.5,0,0,i)),n.add(W(t*.3,t*.3,.016,.004,20),Jt,[0,0,-.008],[Math.PI/2,0,0]);for(let s=0;s<7;s++)n.in([0,0,0],[0,0,s/7*Math.PI*2],()=>{n.add(b(t*.62,t*.34,.003,.001,1),R(Ve(e,"#dfe6ff",.35),.4,0,0,i*.13),[t*.55,0,0],[.5,0,.25])})}function _r(n,t,e){if(t===0){n.add(b(.2,.44,.42,.012),Ps,[0,.225,0]),n.add(b(.19,.43,.016,.008),R("#cfc4a8",.6),[0,.225,.212]);for(let d of[.39,.345])n.add(b(.15,.036,.008,.003),R("#e6ddc6",.6),[0,d,.221]);n.add(b(.05,.006,.004,.001,1),Jt,[.03,.345,.226]),n.add(b(.095,.014,.006,.002),Jt,[0,.29,.221]),n.add(W(.013,.013,.01,.003,14),R("#c0b493",.5),[0,.2,.22],[Math.PI/2,0,0]),n.add(qt(.005,8),At("#6be38f",5),[.045,.2,.222]);for(let d=0;d<6;d++)n.add(b(.13,.006,.006,.002,1),R("#a99d7e",.6),[0,.05+d*.016,.221]);n.add(b(.055,.045,.002,5e-4,1),R("#e2572e",.6),[-.055,.25,.2215]);return}if(t===1){n.add(b(.2,.44,.43,.01),De,[0,.225,0]),n.add(b(.19,.43,.018,.008),Jt,[0,.225,.218]),n.in([0,.13,.23],0,()=>pr(n,.072,"#4aa3ff",2.4));for(let d of[.4,.36])n.add(b(.15,.032,.008,.003),De,[0,d,.228]);n.add(b(.02,.12,.006,.002),At("#4aa3ff",1.6),[.075,.27,.228]),n.add(b(.006,.33,.34,.002),Jt,[.1,.24,-.01]),n.add(b(.02,.06,.25,.006),R("#d9553c",.4),[.108,.2,0]);for(let d of[-.06,.06])n.in([.12,.2,d],Math.PI/2,()=>pr(n,.026,"#dfe6ff",0));return}let i=[0,0,.23,.24,.25,.3][t],s=[0,0,.46,.48,.5,.52][t],r=[0,0,.42,.44,.45,.46][t],a=t===3?ue:t===5?R("#f3f0ea",.3):vt,o=t===3||t===5?R("#dfe4f2",.6):R("#151a30",.7),c=t===2?"#ff4a3c":t===3?"#6aa8ff":e.accent,l=t===2?3:3.4;n.add(b(i,.03,r,.01),a,[0,.028,0]),n.add(b(i,.024,r,.01),a,[0,s,0]),n.add(b(i,s,.014,.005),a,[0,s/2+.01,-r/2+.007]),n.add(b(.012,s-.02,r-.01,.004),o,[-i/2+.006,s/2+.01,0]);for(let d of[-r/2+.012,r/2-.012])n.add(b(.016,s,.016,.005),a,[i/2-.008,s/2+.01,d]);n.add(b(.016,s,.016,.005),a,[-i/2+.008,s/2+.01,r/2-.008]),n.add(b(.008,s*.6,r*.62,.002),R("#1f2f4e",.6),[-i/2+.02,s*.56,-.03]),n.add(b(i*.42,.05,r*.62,.01),t===5?ue:R("#232a48",.4),[-.012,s*.4,-.02]),n.add(b(i*.43,.008,r*.5,.003),At(c,2.2),[-.01,s*.4+.026,-.02]);for(let d=0;d<4;d++)n.add(b(.03,.12,.007,.002),d%2?R("#2a3252",.4):At(c,2.4),[-i/2+.042,s*.72,.05+d*.014]);n.add(b(i-.03,.08,r-.03,.006),t===3||t===5?ue:De,[0,.083,0]),n.in([-i/2+.05,s*.72,-.045],[0,Math.PI/2,0],()=>{n.add(W(.046,.042,.05,.008),Jt,[0,0,-.02],[Math.PI/2,0,0]),n.add(Vt(.038,.005,28),At(c,4),[0,0,.032])});let h=t<4?.062:.07,u=t===2?2:3;for(let d=0;d<u;d++)n.in([0,s*(.24+d*.6/(u-.7)),r/2-.004],0,()=>pr(n,h,c,l));if(n.in([0,s*.75,-r/2+.02],0,()=>pr(n,.055,c,l)),t>=4){let d=R(Ve(c,"#ffffff",.15),.12,0,0,.8);n.add(Ht([[-i/2+.08,s*.74,-.045],[0,s*.74,-.045],[.06,s*.7,0],[.06,s*.62,.1],[.06,.29,.12]],.007,40,8),d),n.add(Ht([[-i/2+.08,s*.7,-.06],[.02,s*.68,-.1],[.03,s*.86,-.11],[0,s*.96,-.08]],.007,30,8),d),n.add(W(.026,.026,.16,.008,20),d,[.06,.13,.12]);for(let p of[.125,.285])n.add(W(.031,.031,.014,.004,20),Yt(),[.06,p,.12])}if(t===5){n.add(Me(.1,.17),Gt(fr(e.accent),.3,{glow:.9}),[i/2-.02,s*.36,.04],[0,Math.PI/2,0]),n.add(b(i+.02,.014,r+.02,.005),R(e.accent,.35),[0,.007,0]);for(let d=0;d<3;d++)n.in([0,s-.03,-.14+d*.14],[Math.PI/2,0,0],()=>pr(n,.06,c,l))}n.add(b(.004,s-.03,r-.03,.001,1),e.glass,[i/2+.002,s/2+.01,0]),t>=4&&n.add(b(i-.03,s-.03,.004,.001,1),e.glass,[0,s/2+.01,r/2+.002])}var $1=(n,t,e)=>{let i=Math.abs(n),s=ur(i,t,e,0,.012,-.004,.074,.017,.036,.016);return s=ze(s,mn(i,t,e,[.062,.01,.004],[.079,-.006,.066],.026,.0185),.022),s=ze(s,Mn(i,t,e,.046,.016,-.004,.032,.017,.03),.014),je(s,-Mn(i,t,e,0,.012,.078,.05,.05,.042),.012)};function Ds(n,t,e,i=!0){let s=[R("#59607f",.6),R("#3d4a80",.42),R("#e9ecf4",.4),R("#23294a",.35),R(e.accent,.3),Yt("#e2b45a",.28)][t],r=t===5?R("#2a1d10",.4):R("#12162a",.45),a=t===2?R(e.accent,.4):t===3?At(e.accent,1.6):t===4?R("#f3efe6",.4):r,o=()=>{n.add(an("pad",$1,[-.115,-.034,-.052],[.115,.045,.096],.0048),s),n.add(Ut(fe(.062,.034,.006),.006,.002),t===4?R("#f3efe6",.4):r,[0,.0285,-.016],[Math.PI/2,0,0]);for(let c of[-1,1])n.add(W(.0165,.0165,.006,.002,20),r,[.031*c,.022,.022]),n.add(re([[0,0],[.007,0],[.006,.011],[.0125,.013],[.0135,.016],[.012,.019],[.006,.0175],[0,.017]],20),a,[.031*c,.026,.022]),n.add(b(.036,.012,.016,.005),t===0?R("#454c6b",.5):r,[.053*c,.021,-.042]);for(let[c,l,h]of[[0,-.011,"#ffd15a"],[.011,0,"#ff5a4a"],[0,.011,"#6be38f"],[-.011,0,"#5aa2ff"]])n.add(W(.0052,.0048,.006,.0015,14),t===5?r:R(h,.35),[.056+c,.0305,-.012+l]);if(n.add(b(.026,.006,.008,.002),r,[-.056,.032,-.012]),n.add(b(.008,.006,.026,.002),r,[-.056,.032,-.012]),t===0&&n.add(Vt(.0225,.0045,24),R("#e8e1cf",.8,0,.4),[.072,.001,.04],[.2,-.2,0],[1,1,3.4]),t===2||t===3)for(let c of[-1,1])n.add(b(.012,.01,.04,.004),R(e.accent,.4),[.04*c,-.012,.012],-.3*c);if(t===3&&n.add(Ht([[-.06,.031,-.03],[0,.034,-.038],[.06,.031,-.03]],.0016,16,6),At(e.accent,4)),t===4)for(let c of[-1,1])n.add(Vt(.0235,.0032,26),r,[.071*c,.001,.035],[.25,.25*c,0],[1,1,5]);t===5&&n.add(Ht([[-.05,.0318,.012],[-.036,.0345,.002],[-.03,.034,.014],[-.012,.0335,.004],[0,.033,.014],[.018,.0335,.004],[.05,.032,.01]],.0011,60,5),R("#2a1d10",.5))};if(t<3){o(),t<2&&i&&ka(n,[[0,.012,-.045],[.01,.006,-.1],[-.07,.004,-.16],[-.02,.004,-.24]],"#20263f",.0028);return}n.add(Ut(fe(.15,.1,.03),.014,.005),t===5?dt(zt.walnut):vt,[0,.008,.01],[Math.PI/2,0,0]),n.add(b(.05,.075,.012,.005),t===5?Yt("#e2b45a",.3):vt,[0,.045,-.012],[-.25,0,0]),n.add(b(.09,.004,.006,.002,1),t===5?Yt("#e2b45a",.3):At(e.accent,3),[0,.012,.0605]),n.in([0,.088,.012],[1.02,0,0],o)}function y0(n,t,e){if(t===0){n.add(b(.17,.035,.12,.01),Ps,[0,.02,0]),n.add(W(.005,.004,.14,.002,8),Ps,[.065,.03,-.045],[-.15,0,-.2]);for(let i=0;i<3;i++)n.add(b(.008,.005,.003,.001,1),At(i?"#6be38f":"#ff9a3c",4),[-.055+i*.02,.022,.0605]);return}if(t===1){n.add(b(.19,.032,.13,.01),De,[0,.02,0]);for(let i of[-1,1])n.add(W(.007,.006,.16,.003,10),De,[.075*i,.03,-.05],[0,0,-.12*i]);for(let i=0;i<5;i++)n.add(b(.008,.005,.003,.001,1),At("#5ab8ff",4),[-.05+i*.018,.02,.0655]);n.add(b(.014,.012,.02,.003),R("#ffd15a",.4),[.02,.018,-.07]),ka(n,[[.02,.018,-.08],[.05,.01,-.1],[.16,.008,-.05],[.24,.008,.06]],"#ffd15a",.005);return}if(t===2){n.add(Bt(b(.1,.2,.1,.03,3,6),i=>{let s=1-Math.pow((i.y+.1)/.24,2)*.25;i.x*=s,i.z*=s}),ue,[0,.105,0]),n.add(b(.07,.006,.003,.001,1),At("#7fd4ff",5),[0,.05,.05]),n.add(W(.062,.058,.012,.004),R("#c7cede",.4),[0,0,0]),ka(n,[[0,.02,-.05],[.04,.008,-.08],[.14,.008,-.04]],"#ece6da",.004);return}n.add(b(.27,.045,.18,.008),R("#20263f",.4,.4),[0,.024,0]);for(let i=0;i<8;i++)n.add(b(.018,.014,.004,.002,1),Jt,[-.105+i*.028,.028,.0905]),n.add(b(.006,.004,.003,.001,1),At(i%3?"#6be38f":"#ffb13d",5),[-.105+i*.028,.012,.0905]);n.in([0,.05,0],0,()=>{n.add(Ut([[-.1,-.03],[-.07,-.08],[.07,-.08],[.1,-.03],[.1,.03],[.07,.08],[-.07,.08],[-.1,.03]],.035,.008),vt,[0,.02,0],[-Math.PI/2,0,0]),n.add(Ut([[-.05,-.02],[0,-.05],[.05,-.02],[.05,.02],[0,.05],[-.05,.02]],.006,.002),At(e.accent,2.6),[0,.04,0],[-Math.PI/2,0,0]);for(let i=0;i<8;i++){let s=i/8*Math.PI*2+Math.PI/8;n.in([Math.cos(s)*.09,.02,-Math.sin(s)*.075],s,()=>{n.add(b(.012,.16,.022,.005),vt,[.022,.08,0],[0,0,-.22]),n.add(b(.013,.03,.023,.005),R(e.accent,.4),[.039,.15,0],[0,0,-.22])})}})}function g0(n,t,e){for(let i=0;i<3;i++){let s=i/3*Math.PI*2+.5;n.add(Ht([[0,t*.55,0],[Math.cos(s)*t*.24,.008,Math.sin(s)*t*.24]],.009,4,8),vt)}n.add(W(.011,.011,t*.5,.003,12),Yt("#9aa3bd",.3),[0,t*.5,0]),n.in([0,t,0],0,e)}function Is(n,t){let e=t?1.5:1;n.in([0,.05*e,0],0,()=>{if(n.add(b(.12,.08,.06,.012),vt),n.add(b(.05,.022,.05,.008),vt,[0,.047,0]),n.add(re([[0,0],[.034,0],[.034,.03],[.038,.032],[.038,.062],[.034,.064],[.03,.055],[0,.05]]),Jt,[.005,0,.03],[Math.PI/2,0,0]),n.add(W(.028,.028,.004,.001),R("#5a7dff",.08,.3),[.005,0,.081],[Math.PI/2,0,0]),n.add(qt(.006,10),At("#ff3b30",7),[-.045,.047,.022]),t){for(let i of[-1,1])n.add(b(.13,.008,.05,.003),De,[.005,.046*i,.115],[-.22*i,0,0]),n.add(b(.008,.09,.05,.003),De,[.005+.066*i,0,.115],[0,.22*i,0]);n.add(Vt(.037,.005,30),Yt("#9aa3bd",.3),[.005,0,.094]),n.add(b(.012,.07,.09,.004),vt,[-.085,.02,-.02]),n.add(b(.1,.012,.1,.005),vt,[0,.09,0])}},e)}var mr=(n,t="#1a2038")=>{n.add(W(.028,.028,.075,.01,22),R(t,.35,.3)),n.add(W(.029,.027,.055,.022,22),R("#7c86a8",.5,.7),[0,.07,0]),n.add(W(.0295,.0295,.008,.003,22),Yt("#e2b45a",.3),[0,.066,0])};function Gh(n){n.add(b(.085,.03,.035,.012),vt),n.add(W(.011,.011,.006,.002,14),R("#5a7dff",.1,.3),[0,0,.0165],[Math.PI/2,0,0]),n.add(qt(.003,8),At("#6be38f",6),[.028,.004,.0175])}function Wh(n,t,e){if(t===1){n.add(W(.052,.045,.012,.004),vt),n.add(W(.006,.006,.09,.002,10),Yt(),[0,.01,0]),n.in([0,.1,0],[.25,0,0],()=>mr(n)),n.in([-.14,.032,.03],.35,()=>Gh(n),1.5),n.add(b(.05,.02,.05,.008),De,[-.14,.01,.02],.35);return}if(t===2){n.in([-.14,.72,-.08],[0,.2,0],()=>{n.add(Vt(.24,.03,44),At("#fff1dc",3.2)),n.add(Vt(.24,.036,44),Jt,[0,0,-.016]),n.add(W(.012,.012,.48,.004,12),Yt("#9aa3bd",.3),[0,-.72,-.02])}),n.add(W(.14,.12,.024,.008),vt,[-.14,0,-.1]),n.in([-.13,.63,-.05],.2,()=>Is(n,!1),1.35),n.add(W(.03,.03,.03,.006),vt,[.42,0,0]),n.add(Ht([[.42,.02,0],[.42,.26,0],[.44,.46,.02]],.01,14,8),vt),n.add(Ht([[.44,.46,.02],[.32,.42,.12],[.24,.36,.18]],.01,14,8),vt),n.in([.23,.24,.2],[.2,.2,0],()=>mr(n),1.25);return}n.in([.02,.98,-.3],0,()=>M0(n,3,e)),n.in([-.05,.52,.05],[0,.5,0],()=>Is(n,!0),2),n.add(W(.02,.026,.5,.006,14),Yt("#9aa3bd",.3),[-.05,.02,.05]),n.add(W(.2,.18,.03,.01),vt,[-.05,0,.05]),n.in([.52,.2,0],[.1,-.3,0],()=>mr(n,e.accent),2),n.add(W(.09,.08,.03,.01),vt,[.52,0,0]),n.add(W(.012,.012,.2,.003,12),Yt(),[.52,.02,0])}function Xh(n,t,e,i){if(!(t<=0)){if(n.in([0,i,.01],0,()=>Gh(n)),t===1){n.in([.46,0,.27],-.3,()=>{n.add(W(.052,.045,.012,.004),vt),n.add(W(.006,.006,.09,.002,10),Yt(),[0,.01,0]),n.in([0,.1,0],[.25,0,0],()=>mr(n))});return}n.add(W(.03,.03,.03,.006),vt,[.5,0,.02]),n.add(Ht([[.5,.02,.02],[.5,.2,.04],[.53,.44,.08]],.009,14,8),vt),n.add(Ht([[.53,.44,.08],[.44,.4,.26],[.35,.34,.36]],.009,14,8),vt),n.in([.34,.24,.38],[.2,-.4,0],()=>mr(n,t===3?e.accent:"#1a2038"))}}function kh(n,t){if(t<2)return;let e=(i,s,r,a)=>n.in([i,0,s],a,()=>g0(n,r,()=>n.in([0,.05,.02],[.32,0,0],()=>{n.add(Bt(b(.44,.44,.14,.03,2,4),o=>{let c=.42+(o.z+.07)/.14*.58;o.x*=c,o.y*=c}),Jt),n.add(Ut(fe(.4,.4,.03),.01,.003),At("#fff1dc",2.4),[0,0,.07])})));if(t===2){n.in([-1.12,0,.72],.75,()=>g0(n,1.32,()=>{n.add(Vt(.17,.022,44),At("#fff1dc",3.2),[0,.18,0]),n.add(Vt(.17,.026,44),Jt,[0,.18,-.012]),n.in([0,.13,0],0,()=>Is(n,!1),.7)}));return}e(-1.2,.62,1.5,.85),n.in([-.78,0,1.42],2.55,()=>g0(n,1.12,()=>Is(n,!0)))}function M0(n,t,e){if(!(t<3)){for(let i=0;i<4;i++)for(let s=0;s<2;s++){let r=(i+s)%2===0;n.in([-.62+i*.27,s*.27,.02],0,()=>{let a=Ft(r?Ve(e.accent,"#1a2040",.55):"#2a3358",.7);n.add(b(.255,.255,.03,.006),a);for(let o=0;o<5;o++)n.in([r?-.1+o*.05:0,r?0:-.1+o*.05,.014],[0,0,r?0:Math.PI/2],()=>{n.add(Ut([[-.022,0],[.022,0],[0,.034]],.25,.002),a,[0,0,0],[Math.PI/2,0,0])})})}n.in([.78,.2,.03],0,()=>{n.add(b(.44,.17,.05,.015),vt),n.add(Me(.41,.14),e.onAir,[0,0,.028])})}}var ce=.12;function Yh(n,t,e,i,s=[]){let r=new ni;r.moveTo(-t/2,0),r.lineTo(t/2,0),r.lineTo(t/2,e),r.lineTo(-t/2,e),r.lineTo(-t/2,0);for(let o of s){let c=new Ms;c.moveTo(o.x-o.w/2,o.y),c.lineTo(o.x-o.w/2,o.y+o.h),c.lineTo(o.x+o.w/2,o.y+o.h),c.lineTo(o.x+o.w/2,o.y),c.lineTo(o.x-o.w/2,o.y),r.holes.push(c)}let a=new bs(r,{depth:ce,bevelEnabled:!1});a.translate(0,0,-ce),n.add(l0(a,.3),i)}function Us(n,t,e){let{w:i,d:s,h:r}=t;n.add(b(i+ce,.2,s+ce,.03,3),R(e.slab,.6,0,.1),[-ce/2,-.112,-ce/2]),n.add(b(i,.02,s,.004,1),e.floor,[0,-.01,0]),n.in([0,0,-s/2],0,()=>Yh(n,i,r,e.back,e.backHoles)),n.in([-i/2,0,0],Math.PI/2,()=>Yh(n,s,r,e.left,e.leftHoles));let a=R(e.top??"#efe9dd",.6);if(n.add(b(i+ce,.035,ce+.02,.012),a,[-ce/2,r+.012,-s/2-ce/2]),n.add(b(ce+.02,.035,s+ce,.012),a,[-i/2-ce/2,r+.012,-ce/2]),n.add(b(ce+.004,r,ce+.004,.004,1),R(e.slab,.7),[-i/2-ce/2,r/2,-s/2-ce/2]),e.skirt){let o=R(e.skirt,.5),c=(e.leftHoles??[]).filter(l=>l.y<.05);n.add(b(i,.09,.022,.006),o,[0,.045,-s/2+.011]),c.length||n.add(b(.022,.09,s,.006),o,[-i/2+.011,.045,0])}}function Ns(n,t,e,i,s,r=2,a=1,o=!0){let c=R(s,.45);n.in([e.x,e.y,0],0,()=>{n.add(Me(e.w+.02,e.h+.02,.001),i,[0,e.h/2,-ce+.012]),n.add(b(e.w,e.h,.006,.001,1),t.glass,[0,e.h/2,-ce*.45]);for(let l of[-1,1])n.add(b(.055,e.h+.05,ce+.05,.012),c,[e.w/2*l,e.h/2,-ce/2+.01]);for(let l of[0,1])n.add(b(e.w+.09,.055,ce+.05,.012),c,[0,e.h*l,-ce/2+.01]);for(let l=1;l<r;l++)n.add(b(.036,e.h,.05,.008),c,[-e.w/2+e.w*l/r,e.h/2,-ce*.45]);for(let l=1;l<a;l++)n.add(b(e.w,.03,.045,.008),c,[0,e.h*l/a,-ce*.45]);o&&n.add(b(e.w+.2,.035,.2,.012),c,[0,-.02,.05])})}function zn(n,t,e,i,s=0){n.add(Bt(b(t,e,.02,.008,1,46),r=>{let a=.5-r.y/e;r.z+=Math.sin(r.x/t*34+s+Math.sin(r.y*2+s)*.5)*(.022+a*.014),r.x*=1+a*.12}),Ft(i,.8),[0,-e/2,.05])}var $h=(n,t,e="#d9b36a")=>{n.add(W(.012,.012,t,.004,12),Yt(e,.3),[-t/2,0,.055],[0,0,-Math.PI/2]);for(let i of[-1,1])n.add(qt(.024,14),Yt(e,.3),[t/2*i,0,.055])},vr=(n,t,e,i,s,r=0,a=!1)=>{let o=a?W(.5,.5,.018,.008,64):Ut(fe(1,1,.03),.018,.006,8);if(!a){let c=o.getAttribute("position"),l=o.getAttribute("uv");for(let h=0;h<c.count;h++)l.setXY(h,c.getX(h)+.5,c.getY(h)+.5);n.add(o,i,[s[0],s[1]+.012,s[2]],[-Math.PI/2,r,0],[t,e,1])}};function Kh(n,t){t.emblem&&(n.add(Ut(fe(.42,.42,.06),.035,.01),R("#1a2038",.4),[0,0,.018]),n.add(Ut(fe(.37,.37,.045),.012,.004),R("#243064",.35),[0,0,.036]),n.add(Me(.33,.33),gr(Hi(t.emblem,null,.94)),[0,0,.046]))}var yr={key:{from:[.62,1.05,.72],color:"#ffe0ba",power:2.35,size:.11},sky:{top:"#8ea4ff",side:"#7f8fe0",power:.6},bounce:{color:"#ffcfa6",power:.34},env:.5,exposure:1.12},Z1="#3f6fd8",si=[{w:4.1,d:3.5,h:2.35,light:yr,lamps:[{at:[.45,1.05,-1.15],color:"#9fc0ff",power:.5,reach:2.2}],at:{desk:[.45,0,-1.75],posters:[-.36,1.72,-1.75],neon:[.92,1.86,-1.75],sofa:[-1.6,0,.98,Math.PI/2,.8],dog:[.98,0,1.12,.5],arcade:[1.68,0,-1.4,-.06,.92],gym:[1.25,0,.4,.1,.72],trophies:[1.72,0,-1.75,0,.6],ledge:[1.6,1.3,-1.75],emblem:[1.68,1.86,-1.75],net:[-.62,.74,.16,.35]},build(n,t,e){let i={x:-.72,y:1,w:1.05,h:.92};Us(n,e,{back:Gt(bn("#5e93bd","stars","#fff3cf"),.85),left:Gt(bn("#5e93bd","stars","#fff3cf"),.85),floor:Gt(Oi("#c98c56"),.5),slab:"#6b4028",skirt:"#f0ebe1",leftHoles:[i]}),n.in([-e.w/2,0,0],Math.PI/2,()=>{Ns(n,t,i,Gt(zi(0),.4,{glow:1.1}),"#f4efe5",2,2),n.in([i.x,i.y+i.h+.13,0],0,()=>{$h(n,1.5),n.in([-.62,0,0],0,()=>zn(n,.3,1.2,"#e8b23f")),n.in([.62,0,0],0,()=>zn(n,.3,1.2,"#e8b23f",2))})}),n.in([-1.5,0,-.72],0,()=>{let o=dt("#e0ac6c");for(let c of[-1,1])for(let l of[-1,1])n.add(b(.07,1.78,.07,.016),o,[.92/2*c,.89,1.86/2*l]);for(let c of[.3,1.22])n.add(b(.92,.13,1.86,.016),o,[0,c,0]),n.add(we(.92-.07,.15,1.86-.08,.01,.05),Ft("#f6f0e4",.5),[0,c+.13,0]),n.add(Bt(b(.92-.02,.06,1.86*.62,.026,2,18),l=>{l.y+=Math.sin(l.x*16+l.z*7)*.007-Math.max(0,Math.abs(l.x)-.38)*.7}),Ft(c<1?"#d9553c":Z1),[0,c+.215,1.86*.16]),n.add(we(.56,.09,.3,.045,.042),Ft(c<1?"#f2c14b":"#f6f0e4",.6),[.02,c+.255,-1.86/2+.24],[.2,.1,0]);for(let c of[1.45,1.6])n.add(b(.03,.05,1.86*.62,.01),o,[.92/2,c,-1.86*.16]);for(let c of[.5,.82])n.add(b(.035,1.6,.045,.01),o,[.92/2+.05,.8,c]);for(let c=0;c<5;c++)n.add(W(.015,.015,.32,.004,10),o,[.92/2+.05,.28+c*.28,.5],[Math.PI/2,0,0]);n.in([.12,1.47,-.42],.5,()=>{let c=Ft("#a8693c");n.add(qt(.08,18),c,[0,.07,0],0,[1,1.1,.9]),n.add(qt(.065,18),c,[0,.19,.01]);for(let l of[-1,1])n.add(qt(.024,12),c,[.05*l,.245,0]),n.add(qt(.032,12),c,[.06*l,.02,.07],0,[.9,.9,1.5]),n.add(qt(.007,8),R("#17110e",.2),[.022*l,.2,.07]);n.add(qt(.026,12),Ft("#e9cfa4"),[0,.178,.058])})});let s=Bi("round","#e9dcc3","#d9553c","#3f6fd8");n.add(W(.72,.72,.016,.006,64),Ft("#d9553c"),[.3,.001,.32]),n.add(Me(1.4,1.4,.69),Gt(s,.95),[.3,.019,.32],[-Math.PI/2,0,0]),n.in([1.62,0,-1.45],0,()=>{n.add(b(.72,.62,.5,.014),dt("#e0ac6c"),[0,.35,0]);for(let r of[-.175,.175])n.add(b(.33,.54,.02,.008),dt("#f0ebe1"),[r,.35,.252]),n.add(qt(.012,12),Yt("#e0b56a",.3),[r*.3,.38,.272])}),n.in([1.42,.66,-1.5],.2,()=>Ue(n,"small","#d9553c",3),1.2),n.in([1.05,0,-.62],.35,()=>Vh(n,.32,.24,.26)),n.add(qt(.12,28),R("#f3efe6",.5),[-.62,.12,.5]),n.add(Vt(.12,.007,36),R("#1c2340",.6),[-.62,.12,.5],[1.2,.4,0]),n.add(Vt(.12,.007,36),R("#1c2340",.6),[-.62,.12,.5],[.2,.9,0]),n.in([-.75,0,1.18],.7,()=>p0(n,"#d9553c")),[[.96,1.36,"#f7f1e2",-.05],[1.13,1.52,"#ffe08a",.06],[.93,1.56,"#bfe3c8",.04]].forEach(([r,a,o,c],l)=>n.in([r,a,-e.d/2+.006],[0,0,c],()=>{n.add(b(.19,.15,.004,.001,1),R(o,.9)),n.add(Vt(.032,.006,20),R(["#d9553c","#3f6fd8","#2f8f74"][l],.9),[-.035,.005,.003]),n.add(b(.07,.012,.003,.001,1),R(["#3f6fd8","#d9553c","#e8b23f"][l],.9),[.03,-.035,.003],[0,0,.3])})),n.in([.45+.42,.74,-1.75+.2],0,()=>xi(n,"#e8b23f")),n.in([.45-.6,.74,-1.75+.45],.4,()=>ii(n,2,3))}},{w:4.5,d:3.8,h:2.45,light:yr,lamps:[{at:[-.96,.86,-1.45],color:"#ffbe7a",power:1.3,reach:3.2},{at:[.5,1.05,-1.25],color:"#9fc0ff",power:.45,reach:2.2}],at:{desk:[.5,0,-1.9],posters:[-1.36,1.62,-1.9],neon:[.6,1.86,-1.9],sofa:[-1.78,0,1.16,Math.PI/2,.84],dog:[.95,0,1.3,.45],arcade:[1.86,0,-1.55,-.06,.95],gym:[1.4,0,.45,.08,.78],trophies:[1.86,0,-1.9,0,.66],ledge:[1.78,1.3,-1.9],emblem:[1.8,1.8,-1.9],net:[-.64,.74,.16,.35]},build(n,t,e){let i={x:-.55,y:.95,w:1.35,h:1.08};Us(n,e,{back:Gt(bn("#4b51a3","plain"),.85),left:Gt(bn("#565cb0","plain"),.85),floor:Gt(Oi("#cf9a63"),.48),slab:"#3a2a52",skirt:"#f0ebe1",leftHoles:[i]}),n.in([-e.w/2,0,0],Math.PI/2,()=>{Ns(n,t,i,Gt(zi(1),.4,{glow:1.2}),"#f4efe5",2,1),n.in([i.x,i.y+i.h+.14,0],0,()=>{$h(n,1.95),n.in([-.8,0,0],0,()=>zn(n,.36,1.95,"#e9e2d2")),n.in([.8,0,0],0,()=>zn(n,.36,1.95,"#e9e2d2",2))})}),n.in([-1.68,0,-.78],0,()=>Bh(n,.96,1.96,"#c98d55","#f6f0e4","#26376f",t.accent)),n.in([-.98,0,-1.62],0,()=>{Xa(n,.4,.46,.38,"#f0ebe1","#f0ebe1",1,2),n.in([.02,.46,-.02],0,()=>Gi(n,"table","#d9553c")),n.in([-.1,.46,.1],.3,()=>{n.add(b(.075,.008,.15,.004),R("#10142a",.2))})}),vr(n,1.9,1.3,Gt(Bi("bands","#efe4cf",t.accent,"#26376f"),.95),[.35,0,.35]),n.in([1.86,0,-1.66],0,()=>zh(n,.7,1.12,3,"#c98d55",2)),n.in([-.58,0,1.4],.9,()=>p0(n,"#f2ede2")),n.in([-1,0,.42],.5,()=>{n.add(we(.32,.42,.18,.02,.08),Ft("#e2572e"),[0,.21,0],[-.16,0,0]),n.add(we(.25,.2,.08,.01,.038),Ft("#c4451f"),[0,.14,.11],[-.16,0,0]),n.add(Vt(.035,.008,16),R("#1c2340",.6),[0,.43,-.03])}),n.in([2,0,1.55],.4,()=>Ue(n,"big","#f0ebe1",2),.78),n.in([.5+.4,.74,-1.9+.2],0,()=>xi(n,"#f0ebe1")),n.in([.5-.68,.74,-1.9+.5],.4,()=>ii(n,4,2))}},{w:5.4,d:4.2,h:2.6,light:{...yr,sky:{top:"#8ea4ff",side:"#8b84d8",power:.6}},lamps:[{at:[-2.2,1.45,-1.5],color:"#ffbe7a",power:2,reach:4},{at:[2,1.75,-1.4],color:"#ffbe7a",power:1.6,reach:3}],at:{desk:[-.35,0,-2.1],posters:[-2,1.72,-2.1],neon:[-.3,1.98,-2.1],sofa:[-2.1,0,.85,Math.PI/2,.96],dog:[-.65,0,1.45,.55],arcade:[.98,0,-1.72,-.04],gym:[1.75,0,1.1,.06,.92],trophies:[.95,0,-2.1,0,.72],ledge:[.95,1.36,-2.1],emblem:[.95,1.9,-2.1],net:[-.68,.74,.16,.35]},build(n,t,e){let i={x:.15,y:.72,w:2.3,h:1.45};Us(n,e,{back:Gt(d0("#b9603f","#7d4532"),.9),left:Gt(bn("#e6d8bf","plain"),.9),floor:Gt(Oi("#a9703f"),.42),slab:"#40281c",top:"#2a3050",skirt:"#2a3050",leftHoles:[i]}),n.in([-e.w/2,0,0],Math.PI/2,()=>Ns(n,t,i,Gt(zi(2),.4,{glow:1.25}),"#232a48",4,2)),n.in([-e.w/2+.09,0,-1.2],Math.PI/2,()=>{for(let s=0;s<8;s++)n.add(b(.075,.5,.09,.03,3),R("#eee8dc",.4),[-.3+s*.086,.36,0])}),n.in([-e.w/2+.06,.74,-.85],0,()=>Ue(n,"small","#d9553c",1),1.25),n.in([-e.w/2+.06,.74,.95],0,()=>Ue(n,"snake","#f0ebe1",5),.62),n.in([2,0,-1.8],0,()=>{n.add(b(1.34,.86,.58,.012),dt("#2f5d62"),[0,.45,0]),n.add(b(1.4,.045,.64,.012),R("#efe7d8",.25),[0,.9,0]);for(let s of[-.44,0,.44])n.add(b(.42,.72,.02,.008),dt("#34686d"),[s,.48,.292]),n.add(b(.12,.014,.018,.005),Yt("#e2b45a",.3),[s,.78,.31]);n.add(b(.44,.02,.36,.006),R("#12162a",.15),[.36,.93,.02]);for(let[s,r]of[[.26,-.06],[.46,.09]])n.add(Vt(.055,.005,24),R("#3a4163",.4),[s,.942,r],[Math.PI/2,0,0]);n.in([.26,.945,-.06],0,()=>{n.add(re([[0,0],[.085,0],[.09,.01],[.088,.1],[.082,.1],[.08,.02],[0,.015]]),R("#d9553c",.3)),n.add(b(.13,.015,.022,.006),R("#1c2340",.5),[.14,.085,0])}),n.add(Ht([[-.38,.92,-.2],[-.38,1.16,-.2],[-.38,1.2,-.1],[-.38,1.12,-.05]],.012,20,8),Yt("#e2b45a",.25)),n.add(b(.42,.012,.32,.03),Yt("#aeb6c8",.3),[-.38,.922,.06]),n.add(b(1.34,.035,.2,.01),dt(zt.oak),[0,1.62,-.2]),n.in([-.6,1.64,-.24],0,()=>f0(n,.3,9,.18));for(let s=0;s<4;s++)n.in([-.1+s*.12,1.638,-.2],0,()=>xi(n,["#e8b23f","#efe6d3","#d9553c","#5aa2ff"][s]));n.in([.5,1.638,-.2],0,()=>Ue(n,"hang","#efe6d3",6),1.1);for(let s of[-.3,.32])n.add(W(.004,.004,.5,.001,6),R("#1c2340",.6),[s,2.05,.12]),n.add(re([[.02,.11],[.05,.1],[.1,0],[.094,0],[.045,.09]]),R("#1c2340",.3),[s,1.95,.12]),n.add(qt(.032,14),At("#ffc987",9),[s,1.965,.12])}),vr(n,2.2,1.5,Gt(Bi("diamond","#efe4cf","#c4a77a","#8a4b2a"),.95),[-.9,0,.75]),n.in([-.95,0,.75],.3,()=>{n.add(W(.34,.34,.03,.012,40),dt(zt.walnut),[0,.36,0]),en(n,.36,.36,.36,dt(zt.walnut),.018,.14),n.in([.1,.39,.05],.3,()=>ii(n,6,2)),n.in([-.12,.39,-.06],0,()=>xi(n,"#e8b23f"))}),n.in([-2.35,0,-1.72],0,()=>Gi(n,"floor","#1c2340")),n.in([2.35,0,1.75],.4,()=>Ue(n,"big","#d9553c",7),.9)}},{w:6.2,d:4.6,h:2.8,proud:.055,light:{...yr,sky:{top:"#93a8ff",side:"#8f8ae6",power:.64}},lamps:[{at:[-1.95,1.35,.9],color:"#ffbe7a",power:2.2,reach:4.2},{at:[.48,.95,-1.85],color:"#ffbe7a",power:.9,reach:2.6},{at:[1.22,1.3,-1.7],color:"#ffbe7a",power:.7,reach:2}],at:{desk:[-.95,0,-2.3],posters:[2.46,2.18,-2.3],neon:[-.9,2.14,-2.3],sofa:[-1.35,0,1.4,Math.PI,1.08],dog:[.55,0,1.55,.35],arcade:[2.62,0,-1.92,-.06],gym:[2.05,0,.55,.04],trophies:[1.22,0,-2.3],ledge:[1.22,1.36,-2.3],emblem:[1.22,2.36,-2.3],net:[-.72,.74,.16,.35]},build(n,t,e){let i={x:0,y:.12,w:4,h:2.35};Us(n,e,{back:Gt(bn("#24544e","plain"),.85),left:Gt(bn("#1e463f","plain"),.85),floor:Gt(Oi("#8a5733",{rows:8}),.36),slab:"#2a1c18",top:"#d9b36a",skirt:"#173631",leftHoles:[i]}),n.in([-e.w/2,0,0],Math.PI/2,()=>{Ns(n,t,i,Gt(zi(3),.4,{glow:1.35}),"#1a2038",4,1,!1),n.in([-2.05,2.68,0],0,()=>zn(n,.4,2.62,"#e6d8bf")),n.in([2.02,2.68,0],0,()=>zn(n,.4,2.62,"#e6d8bf",3))}),n.in([-.95,0,-e.d/2],0,()=>{n.add(b(2.5,e.h-.02,.02,.004),R("#241a18",.9),[0,e.h/2,.01]);for(let s=0;s<31;s++)n.add(b(.048,e.h-.03,.035,.008,1),dt(s%3?"#c08a52":"#b27c46"),[-1.215+s*.081,e.h/2,.036])}),vr(n,2.9,1.9,Gt(Bi("plain","#d9cdb6","#fff","#fff"),.95),[-1.3,0,.62]),n.in([-1.35,0,.42],0,()=>{n.add(Ut(fe(1.1,.56,.2),.045,.014),R("#efe8da",.18),[0,.35,0],[Math.PI/2,0,0]);for(let s of[-.3,.3])n.add(W(.13,.13,.33,.02),dt(zt.walnut),[s,0,0]);n.in([.24,.374,.04],.3,()=>ii(n,3,3)),n.in([-.26,.374,-.02],0,()=>Ue(n,"small","#d9b36a",8),1.1)}),n.in([-2.72,0,1.5],.7,()=>Gi(n,"arc","#d9b36a")),n.in([-2.62,0,-1.7],.4,()=>Ue(n,"big","#1a2038",2),1.18),n.in([2.62,0,1.9],.4,()=>Ue(n,"snake","#efe8da",9),1.2),n.in([.35,0,-2.08],0,()=>{Xa(n,.62,.62,.4,zt.walnut,"#8a5733",1,2,"#e2b45a"),n.in([.12,.62,.02],0,()=>Gi(n,"table","#efe8da")),n.in([-.16,.62,.02],.3,()=>ii(n,9,2))})}},{w:7,d:4.9,h:2.9,front:1.9,light:{...yr,sky:{top:"#9ab2ff",side:"#86a0e8",power:.66}},lamps:[{at:[-2.9,1.7,1.8],color:"#ffbe7a",power:2,reach:4},{at:[.55,.45,-1.75],color:"#ff8a3c",power:2.2,reach:3.4},{at:[1.72,1.4,-1.8],color:"#ffbe7a",power:.7,reach:2}],at:{desk:[-1.35,0,-2.45],posters:[.26,2.04,-2.45],neon:[-1.3,2.18,-2.45],sofa:[-1.6,0,1.3,Math.PI,1.16],dog:[.5,0,1.5,.35,1.05],arcade:[3.05,0,-2.05,-.06],gym:[2.4,0,.9,.04,1.05],trophies:[1.72,0,-2.45,0,1.08],ledge:[1.72,1.42,-2.45],emblem:[2.62,2.2,-2.45],net:[-.78,.74,.16,.35]},build(n,t,e){let i={x:-.2,y:.02,w:3.3,h:2.35};Us(n,e,{back:Gt(bn("#dcc7a6","plain"),.88),left:Gt(bn("#dcc7a6","plain"),.88),floor:Gt(Oi("#b67d4a",{rows:7}),.38),slab:"#5a3a26",top:"#fff7ea",skirt:"#fff7ea",leftHoles:[i]}),n.in([-e.w/2,0,0],Math.PI/2,()=>{Ns(n,t,i,Gt(zi(4),.4,{glow:1.2}),"#4a2c1e",3,1,!1),n.in([-1.98,2.62,0],0,()=>zn(n,.42,2.58,"#a8432f")),n.in([1.62,2.62,0],0,()=>zn(n,.42,2.58,"#a8432f",3))}),n.in([.55,0,-e.d/2],0,()=>{n.add(b(1.15,1.12,.3,.02),Gt(d0("#a85a40","#6d3d2e"),.9),[0,.56,.15]),n.add(b(1.35,.08,.42,.018),dt(zt.dark),[0,1.16,.2]),n.add(b(.66,.56,.06,.01),R("#120d10",.95),[0,.36,.292]),n.add(b(1.3,.05,.62,.015),R("#4a3640",.7),[0,.025,.31]);for(let[s,r]of[[-.1,.25],[.09,-.2],[0,.05]])n.add(W(.032,.032,.34,.008,12),dt("#5a3420"),[s-.14,.12+Math.abs(r)*.12,.36],[r,0,-Math.PI/2]);for(let[s,r,a]of[[-.09,1,"#ff8a2f"],[.05,1.3,"#ffb347"],[.14,.8,"#ff6a1f"],[-.01,.7,"#ffe08a"]])n.add(re([[0,0],[.045,.02],[.055,.07],[.03,.15],[0,.23]],14),At(a,3.4),[s,.14,.35+r*.01],0,[r,r,r*.7]);for(let s of[-.46,.46])n.in([s,1.2,.2],0,()=>Ue(n,"small","#1a2038",s>0?3:5),1.1)}),vr(n,3.1,2,Gt(Bi("diamond","#f1e6d0","#c98d55","#a8432f"),.95),[-1.55,0,.5]),n.in([-1.6,0,.32],0,()=>{n.add(b(1.15,.06,.6,.02),dt(zt.walnut),[0,.38,0]),n.add(b(1.05,.03,.5,.01),dt("#8a5733"),[0,.16,0]),en(n,1.02,.48,.36,dt(zt.walnut),.028),n.in([.3,.41,0],.4,()=>ii(n,5,3)),n.in([-.2,.41,.06],0,()=>xi(n,t.accent)),n.in([-.36,.41,-.08],0,()=>Ue(n,"small","#efe8da",4),1.2)}),n.in([-3.12,0,-1.95],.3,()=>Ue(n,"big","#d9553c",6),1.25),n.in([-3.1,0,1.95],0,()=>Gi(n,"floor","#4a2c1e"),1.1),n.in([3.2,0,2.1],.2,()=>Ue(n,"snake","#efe8da",11),1.05),K1(n,e)}},{w:7.8,d:5.2,h:3.05,proud:.045,front:2.5,light:{key:{from:[.62,1,.72],color:"#ffdcb4",power:2.45,size:.11},sky:{top:"#9fb4ff",side:"#9a90ea",power:.72},bounce:{color:"#ffd2b0",power:.36},env:.6,exposure:1.12},lamps:[{at:[-1.6,2.2,.35],color:"#ffbe7a",power:2.6,reach:4.6},{at:[.75,1.5,-1.9],color:"#ffbe7a",power:.9,reach:2.4},{at:[-.7,.35,3.95],color:"#3fd8ff",power:1.2,reach:2.6}],at:{desk:[-1.75,0,-2.6],posters:[2.72,2.3,-2.6],neon:[-1.7,2.3,-2.6],sofa:[-1.75,0,1.35,Math.PI,1.24],dog:[.5,0,1.6,.35,1.1],arcade:[3.42,0,-2.18,-.06,1.05],gym:[2.75,0,1,.04,1.1],trophies:[.75,0,-2.6,0,1.2],ledge:[.75,1.5,-2.6],emblem:[1.82,2.34,-2.6],net:[-.8,.74,.16,.35]},build(n,t,e){let i={x:0,y:.04,w:4.7,h:2.7};Us(n,e,{back:Gt(bn("#e9dcc8","plain"),.85),left:Gt(bn("#e9dcc8","plain"),.85),floor:Gt(Uh("#d8c6ab","rgba(120,96,70,.45)",2,1.7),.22),slab:"#c9b698",top:"#ffffff",leftHoles:[i]}),n.in([-e.w/2,0,0],Math.PI/2,()=>{Ns(n,t,i,Gt(zi(5),.4,{glow:1.4}),"#f7f3ea",3,1,!1),n.in([-2.42,2.96,0],0,()=>zn(n,.42,2.92,"#ffffff")),n.in([2.38,2.96,0],0,()=>zn(n,.42,2.92,"#ffffff",3))}),n.in([-1.75,0,-e.d/2],0,()=>{for(let s=0;s<4;s++)n.add(b(.72,e.h-.04,.04,.01),dt(s%2?"#6b4028":"#77482d"),[-1.11+s*.74,e.h/2,.02]);for(let s of[-1.5,1.5])n.add(b(.02,e.h-.1,.03,.006),At("#ffd9a6",3.2),[s,e.h/2,.016])}),vr(n,3.5,2.2,Gt(Bi("plain","#f4ecdd","#fff","#fff"),.95),[-1.7,0,.5]),n.in([-1.75,0,.3],0,()=>{n.add(Ut(fe(1.3,.66,.3),.07,.02),R("#1a2038",.12),[0,.36,0],[Math.PI/2,0,0]),n.add(b(.6,.32,.3,.05),Yt("#e2b45a",.22),[0,.17,0]),n.in([.3,.396,0],.4,()=>ii(n,5,3)),n.in([-.3,.396,0],0,()=>Ue(n,"small","#ffffff",4),1.3)});for(let[s,r,a]of[[.52,2.5,0],[.36,2.28,.2]])n.add(Vt(s,.02,64),At("#ffe2b8",4.2),[-1.7+a,r,.35],[Math.PI/2+.1,0,0]),n.add(Vt(s-.026,.014,64),Yt("#e2b45a",.25),[-1.7+a,r+.004,.35],[Math.PI/2+.1,0,0]),n.add(W(.003,.003,e.h-r,.001,5),Yt("#e2b45a",.3),[-1.7+a,r,.35]);n.in([-3.5,0,-2.1],.3,()=>Ue(n,"big","#ffffff",6),1.35),n.in([3.5,0,2.1],.2,()=>Ue(n,"snake","#1a2038",11),1.4),n.in([-.36,0,-2.36],0,()=>{Xa(n,.66,.6,.42,"#6b4028","#77482d",1,2,"#e2b45a"),n.in([0,.6,0],0,()=>Gi(n,"table","#ffffff"))}),Q1(n,e)}}];function K1(n,t){let e=t.front;n.in([0,0,t.d/2+e/2+.05],0,()=>{n.add(b(t.w+ce,.3,e,.05,3),R("#6b4028",.8),[-ce/2,-.26,0]),n.add(Bt(b(t.w+ce,.12,e,.05,3,30),i=>{i.y>0&&(i.y+=Math.sin(i.x*5)*Math.cos(i.z*6)*.012)}),R("#4f9a4e",.95,0,1),[-ce/2,-.14,0]);for(let i=0;i<4;i++)n.add(Ut(fe(.5,.36,.1),.05,.015),R("#d5c9b4",.8),[.9+i%2*.12,-.085,-e/2+.3+i*.44],[Math.PI/2,0,i*.4]);n.in([-t.w/2+.65,-.09,.05],.4,()=>J1(n));for(let i=0;i<26;i++){let s=-t.w/2+1.5+i*.075+Math.sin(i*7)*.05,r=e/2-.22+Math.cos(i*5)*.09,a=.1+i%3*.035;n.add(W(.004,.004,a,.001,5),R("#2f7a4c",.8),[s,-.09,r]),n.add(qt(.026,10),R(["#ff7a9a","#ffd15a","#ffffff","#ff8a4a"][i%4],.8),[s,-.09+a,r],0,[1,.7,1])}n.in([1.72,-.09,.15],-.4,()=>{n.add(re([[0,.5],[.13,.52],[.2,.62],[.215,.7],[.2,.78],[.12,.87],[0,.9]]),R("#d9432e",.25)),n.add(Vt(.215,.01,40),Yt(),[0,.7,0],[Math.PI/2,0,0]),n.add(W(.016,.016,.05,.005,12),dt(zt.dark),[0,.89,0]);for(let i=0;i<3;i++)n.add(Ht([[Math.cos(i*2.09)*.1,.56,Math.sin(i*2.09)*.1],[Math.cos(i*2.09)*.22,0,Math.sin(i*2.09)*.22]],.011,4,8),Yt("#9aa3bd",.3))},1.15)})}function J1(n,t=1){n.in([0,0,0],0,()=>{n.add(Ht([[0,0,0],[.02,.5,0],[-.03,.95,.02],[.02,1.4,0]],.075,16,10),dt("#6b4028")),n.add(Ht([[0,.8,0],[.2,1.15,.05],[.3,1.4,.08]],.04,10,8),dt("#6b4028"));let e=["#3f9a55","#4faa5e","#358a4c"];[[0,1.65,0,.5],[.38,1.5,.08,.36],[-.36,1.45,.05,.37],[.05,1.42,.36,.34],[.1,1.98,0,.34],[-.2,1.8,-.2,.34]].forEach(([i,s,r,a],o)=>n.add(Bt(qt(a,26),c=>{let l=Math.sin(c.x*17+o)*Math.sin(c.y*19)*Math.sin(c.z*18+o);c.multiplyScalar(1+l*.11)}),R(e[o%3],.95,0,.9),[i,s,r]))},t)}function Zh(n,t,e){let i=e%2?.28:-.2;n.add(Ht([[0,0,0],[i*.25,t*.35,0],[i*.6,t*.7,.03],[i,t,.05]],.06,24,10),dt("#9a6b42"));for(let s=0;s<9;s++){let r=s/9;n.add(Vt(.062,.008,18),dt("#7a5030"),[i*(.15*r+r*r*.78),t*(.08+r*.85),.045*r],[Math.PI/2,0,0])}n.in([i,t,.05],0,()=>{for(let s=0;s<11;s++){let r=s/11*Math.PI*2+e,a=.95+s%3*.12;n.add(Bt(b(.24,.008,a,.003,1,22),o=>{let c=o.z/a+.5,l=Math.pow(Math.sin(Math.PI*Math.min(.98,.04+c*.94)),.6);o.x*=l*(.62+.38*Math.abs(Math.sin(c*34))),o.z=c*a*(1-c*.18),o.y+=c*.42-c*c*(.78+s%2*.22)-Math.abs(o.x)*.7}),R(["#3a9a62","#2f8656","#46a96c"][s%3],.55,0,.3),[0,0,0],r)}for(let s=0;s<3;s++)n.add(qt(.055,14),dt("#6b4028"),[Math.cos(s*2.1)*.08,-.07,Math.sin(s*2.1)*.08])})}function Q1(n,t){let e=t.front,i=Gt(Oi("#b98a5c",{rows:12,per:1.4}),.6);n.in([0,-.12,t.d/2+e/2+.05],0,()=>{n.add(b(t.w+ce,.22,e,.03,3),R("#e9dcc8",.7),[-ce/2,-.13,0]),n.add(b(t.w+ce-.06,.03,e-.06,.008),i,[-ce/2,0,0]),n.in([-.7,.016,.1],0,()=>{n.add(Ut(fe(3.7,1.62,.3),.05,.016),R("#fbf6ec",.35),[0,.012,0],[Math.PI/2,0,0]),n.add(Ut(fe(3.44,1.36,.22),.03,.004),R("#1fb6d9",.08,0,0,.55),[0,.026,0],[Math.PI/2,0,0]);for(let s=0;s<5;s++)n.add(Ut(fe(.5+s%2*.3,.03,.014),.004,.001),R("#d8fbff",.1,0,0,1.1),[-1.2+s*.6,.043,Math.sin(s*2.3)*.4],[Math.PI/2,0,.2*Math.sin(s)]);n.in([.85,.05,.1],.6,()=>{n.add(Vt(.24,.085,40),R("#ff6a5a",.35),[0,.03,0],[Math.PI/2,0,0]);for(let s=0;s<4;s++)n.add(Vt(.24,.0865,12,.4),R("#ffffff",.35),[0,.03,0],[Math.PI/2,0,s*1.57])})});for(let[s,r]of[[1.62,-.35],[2.28,-.35]])n.in([s,.02,.2],r,()=>{n.add(b(.5,.05,1.05,.015),dt(zt.oak),[0,.2,.1]),n.add(b(.5,.05,.62,.015),dt(zt.oak),[0,.36,-.62],[.62,0,0]),en(n,.42,1.2,.2,dt(zt.oak),.02),n.add(we(.46,.07,1.02,.01,.03),Ft("#fbf6ec"),[0,.255,.11]),n.add(we(.46,.07,.6,.01,.03),Ft("#fbf6ec"),[0,.415,-.6],[.62,0,0])});n.in([-t.w/2+.5,.01,-.5],0,()=>Zh(n,2.5,1)),n.in([-t.w/2+.95,.01,.75],0,()=>Zh(n,1.8,2),.9)})}function Jh(n,t){let e=1.75*t;n.add(b(3.15,.2,e,.04,3),R("#3a4163",.8),[0,-.12,e/2]),n.add(b(3.07,.02,e-.08,.006),R("#2a3050",.92,0,.4),[0,-.014,e/2]);for(let i=0;i<=t;i++)n.add(b(2.7,.004,.045,.001,1),R("#f3efe6",.7),[.05,-.002,Math.min(e-.1,Math.max(.1,i*1.75))]);n.in([-1.42,0,.14],0,()=>{n.add(W(.06,.05,.08,.015),R("#1a2038",.4)),n.add(Ht([[0,.05,0],[0,1.6,0],[.05,1.86,.03],[.32,1.95,.12]],.022,26,10),R("#1a2038",.4)),n.add(b(.3,.05,.13,.02),R("#1a2038",.4),[.42,1.95,.15],-.3),n.add(b(.24,.012,.09,.004),At("#ffe2b0",9),[.42,1.92,.15],-.3)})}var b0=R("#0e1428",.08);function S0(n,t){n.add(re([[.55-.02,0],[.55,.02],[.55,.4],[.55-.01,.42]],48),dt(zt.walnut));for(let i=0;i<30;i++){let s=i/30*Math.PI*2;n.add(b(.1,.4,.02,.006,1),dt(i%3?"#8a5733":"#7a4a2b"),[Math.sin(s)*.55,.205,Math.cos(s)*.55],s)}n.add(re([[.55-.09,.4],[.55+.025,.4],[.55+.03,.42],[.55+.025,.445],[.55-.08,.445],[.55-.095,.43]],48),ue),n.add(W(.55-.09,.55-.09,.02,.004,48),R("#35d0e8",.08,0,0,.95),[0,.375,0]);for(let i=0;i<22;i++){let s=i*2.4,r=Math.sqrt(i/22)*(.55-.15);n.add(qt(.012+i%4*.006,10),R("#ffffff",.2,0,0,.5),[Math.cos(s)*r,.397,Math.sin(s)*r],0,[1,.5,1])}n.add(b(.5,.13,.22,.012),dt(zt.oak),[.1,.065,.55+.14]),n.add(b(.3,.05,.2,.02),Ft(t.accent),[-.02,.155,.55+.14],.1),n.add(b(.26,.05,.18,.02),Ft("#ffffff"),[-.01,.2,.55+.14],.16);for(let i of[-.05,.03])n.add(re([[0,0],[.018,0],[.003,.006],[.003,.04],[.02,.06],[.022,.09],[.018,.09]],14),R("#ffd98a",.1,0,0,.3),[i+.35,.445,.55-.2])}function w0(n,t){n.in([3.9/2,0,3.3/2],0,()=>{n.add(b(3.9,.2,3.3,.04,3),R("#3a4163",.8),[0,-.12,0]),n.add(b(3.9-.08,.02,3.3-.08,.006),R("#2a3050",.92,0,.4),[0,-.014,0]);for(let s=0;s<6;s++)n.add(b(.34,.004,.06,.001,1),R("#f3efe6",.7),[-1.55+s*.62,-.002,0]);for(let s of[-1,1])for(let r=0;r<6;r++)n.add(W(.03,.024,.03,.006,12),vt,[-1.7+r*.68,0,(3.3/2-.12)*s]),n.add(qt(.02,12),At(r%2?"#7fd4ff":"#ffe2b0",7),[-1.7+r*.68,.035,(3.3/2-.12)*s]);n.in([.05,.56,0],[0,.32,0],()=>{let s=R("#f4f6fb",.18),r=R(t.accent,.2),a=c=>[[0,-1.66],[.045*c,-1.62],[.13*c,-1.2],[.215*c,-.62],[.235*c,.1],[.23*c,.75],[.2*c,1.12],[.14*c,1.4],[.07*c,1.58],[0,1.64]],o=c=>{c.y+=Math.max(0,-c.x-.55)*Math.max(0,-c.x-.55)*.12};n.add(Bt(Bt(re(a(1),36),c=>c.set(c.y,-c.x,c.z)),o),s),n.add(Bt(Bt(re(a(1.012),36),c=>c.set(c.y,-c.x,c.z)),c=>{o(c),c.y>-.03&&(c.y=-.03-(c.y+.03)*.02)}),r);for(let c of[-1,1]){for(let l=0;l<6;l++)n.add(b(.1,.085,.02,.009,2),b0,[-.42+l*.22,.09,.214*c],[-.35*c,0,0]);n.add(Ut([[.42,0],[.02,.98],[-.3,1],[-.28,0]],.035,.012),s,[0,-.11,.12*c],[Math.PI/2-.06*c,0,0],[1,c,1]),n.add(Ut([[.06,0],[-.12,.24],[-.26,.24],[-.24,0]],.022,.008),r,[-.05,-.07,1.1*c],[.14*c,0,0]),n.add(Ut([[.2,0],[-.08,.5],[-.24,.5],[-.16,0]],.024,.008),s,[-1.5,.66,0],[Math.PI/2,0,0],[1,c,1]),n.in([-.82,.14,.33*c],[0,0,Math.PI/2+.03],()=>{n.add(re([[.06,-.3],[.1,-.26],[.118,0],[.112,.26],[.1,.3],[.085,.29],[.08,.2],[0,.2]].map(([l,h])=>[l,-h]).reverse(),28),s),n.add(Vt(.104,.012,32),Ee,[0,-.29,0],[Math.PI/2,0,0]),n.add(W(.05,.05,.05,.01,18),Jt,[0,.27,0])})}n.add(Ut([[.34,0],[0,.6],[-.22,.6],[-.16,0]],.04,.014),r,[-1.28,.12,0]),n.add(Bt(b(.2,.012,.28,.005,1,10),c=>{c.y-=c.z*c.z*2.4}),b0,[1.18,.175,0],[0,0,-.42]);for(let[c,l]of[[1.05,0],[-.25,.3],[-.25,-.3]])n.add(W(.014,.014,.3,.004,10),Ee,[c,-.48,l]),n.add(W(.065,.065,.05,.016,22),Jt,[c,-.49,l-.025],[Math.PI/2,0,0]);n.in([.88,-.14,.2],[0,0,0],()=>{n.add(b(.2,.03,.56,.008),s,[0,-.21,.2],[.82,0,0]);for(let c=0;c<4;c++)n.add(b(.18,.02,.09,.005),c%2?r:Ee,[0,-.05-c*.105,.07+c*.1])}),n.add(b(.16,.27,.02,.05,3),R("#ffdca6",.6,0,0,1.6),[.88,-.005,.212],[-.05,0,0])}),n.add(b(.34,.006,.95,.002,1),Ft(Ve(t.accent,"#7a1020",.35)),[1.2,-.001,.82],.32)})}function E0(n,t,e){n.in([0,0,2.7/2],0,()=>{n.add(b(t,.34,2.7,.04,3),R("#12306e",.3),[0,-.36,0]),n.add(Bt(b(t,.05,2.7,.02,2,46),s=>{s.y>0&&(s.y+=Math.sin(s.x*6+s.z*3)*.014+Math.sin(s.z*9-s.x*4)*.01)}),R("#1f6fc0",.08,0,0,.16),[0,-.18,0]),n.in([-t/2+.62,-.03,-.35],0,()=>{for(let s=0;s<15;s++)n.add(b(.62,.035,.115,.006,1),dt(s%2?"#b98a5c":"#a87a4e"),[0,0,-.92+s*.125]);for(let s of[-.3,.3])for(let r of[-.85,.05,.85])n.add(W(.04,.036,.42,.008,12),dt(zt.dark),[s,-.22,r]);for(let s of[.05,.85])n.add(qt(.03,12),At("#ffe2b0",6),[.3,.215,s])}),n.in([.55,-.12,.18],.06,()=>{let r=R("#f6f8fc",.16),a=(l,h,u)=>Bt(b(4.3*l,u,1.18*l,.05,3,26),d=>{let p=Math.max(0,d.x/(4.3*l)+.5-.5)/.5,g=d.y/u+.5;d.z*=1-Math.pow(p,2.3)*.97,d.z*=.72+.28*g,d.x+=p*p*g*.36,d.y+=p*p*.16*g+h});n.add(a(1,.2,.42),r),n.add(a(1.004,.075,.12),R(e.accent,.25)),n.add(a(.955,.415,.03),dt("#c08a52"));for(let l of[-1,1])for(let h=0;h<7;h++)n.add(b(.17,.055,.02,.009,2),R("#ffdca6",.3,0,0,h%3===1?1.7:.05),[-1.55+h*.36,.26,(.555-Math.max(0,h-4)*.035)*l],[-.12*l,h>4?.12*l:0,0]);let o=(l,h,u,d,p)=>{let g=x=>Bt(b(u+x,d,p+x,.05,3,12),m=>{let f=m.x/u+.5,T=m.y/d+.5;m.x-=Math.max(0,f-.5)*T*.5,m.z*=1-Math.pow(Math.max(0,f-.45)/.55,2)*.32});n.add(g(0),r,[l,h+d/2,0]),n.add(g(.012),b0,[l,h+d*.55,0],0,[1,.46,1]),n.add(g(.1),r,[l-.03,h+d,0],0,[1,.12,1])};o(-.12,.43,2.3,.34,.86),o(-.26,.78,1.45,.28,.7);for(let l of[-1,1])n.add(Ht([[-.95,.8,.33*l],[-.8,1.14,.3*l],[-.72,1.26,0]],.022,18,8),r);n.add(W(.012,.012,.34,.003,8),Ee,[-.72,1.24,0]),n.add(b(.05,.03,.34,.012),r,[-.72,1.42,0],.5),n.add(qt(.055,16),r,[-.52,1.17,0]),n.add(W(.008,.008,.42,.002,8),Xe,[-2.05,.42,0],[0,0,.3]),n.add(Bt(b(.3,.19,.008,.002,1,8),l=>{l.z+=Math.sin(l.x*16)*.022}),Ft(e.accent),[-2.3,.74,0]),n.add(b(.5,.1,.72,.04),Ft("#ffffff"),[-1.6,.48,0]),n.add(b(.12,.17,.72,.05),Ft("#ffffff"),[-1.82,.54,0]),n.add(W(.13,.13,.02,.006),dt(zt.walnut),[-1.38,.52,0]);for(let l of[-.43,.43])n.add(b(2.1,.01,.01,.003,1),At("#ffe2b0",4),[-.14,.79,l]);let c=[];for(let l=0;l<=12;l++){let h=l/12*Math.PI;c.push([1.05+Math.sin(h)*1.12,.7+Math.sin(h)*.09,Math.cos(h)*.44])}n.add(Ht(c,.009,50,6),Ee);for(let l=1;l<12;l+=2)n.add(W(.005,.005,.24,.001,6),Ee,[c[l][0],c[l][1]-.24,c[l][2]])})})}function T0(n,t){let e=(i,s,r,a,o,c,l=0)=>n.in([i,s,.012],[0,0,l],()=>{n.add(b(r+.035,a+.035,.022,.005),dt(c)),n.add(Me(r,a,.001),Gt(Nh(o,t.accent,t.ink,o===0?t.crest:void 0),.55),[0,0,.0125])});e(-.36,0,.4,.56,0,zt.dark),e(.08,.13,.27,.38,1,"#f0ebe1"),e(.1,-.22,.22,.24,2,zt.oak),e(.42,.02,.3,.42,3,"#1a2038")}function Mr(n,t,e){n.add(b(t,.018,.022,.006),At(e.accent,4.2),[0,0,.012])}function A0(n,t){let e=At("#ff8f5a",4.6),i=At(t.accent,4.6);n.in([0,0,.05],0,()=>{n.add(Vt(.13,.0085,44),i),n.add(Ht([[-.115,.05,0],[-.03,.075,0],[.06,.06,0],[.12,.045,0]],.007,20,8),i),n.add(Ht([[-.12,-.05,0],[-.04,-.03,0],[.05,-.045,0],[.115,-.055,0]],.007,20,8),i),n.add(Ht([[-.02,.125,0],[-.045,.05,0],[-.03,-.05,0],[0,-.125,0]],.007,20,8),i),[.09,0,-.09].forEach((s,r)=>n.add(Ht([[-.17,s,0],[-.28-(r===1?.1:0),s-.02,0],[-.4-(r===1?.12:0),s-.005,0]],.0085,16,8),e)),n.add(b(.03,.03,.05,.006),Jt,[0,.13,-.025]),n.add(b(.03,.03,.05,.006),Jt,[0,-.13,-.025])})}function R0(n,t,e,i){let s=Ft(e),r=.82;n.add(b(t,.2,r,.05,3),s,[0,.21,0]),en(n,t-.16,r-.16,.12,dt(zt.oak),.02,.12);for(let o of[-1,1])n.add(b(.18,.42,r,.075,4),s,[(t/2-.09)*o,.35,0]);n.add(Bt(b(t-.1,.56,.2,.085,4,6),o=>{o.z-=o.y*.14}),s,[0,.52,-r/2+.12]);let a=(t-.36)/2;for(let o of[-1,1])n.add(we(a-.01,.17,r-.2,.03,.06),s,[a/2*o,.38,.08]),n.add(we(a-.02,.17,.36,.035,.065),s,[a/2*o,.62,-r/2+.27],[Math.PI/2-.2,0,0]);n.add(we(.34,.13,.34,.05,.05),Ft(i.accent),[-a/2-.08,.62,-.02],[Math.PI/2-.42,.25,.2]),n.add(we(.3,.12,.3,.05,.05),Ft("#f2c14b"),[a/2+.14,.61,-0],[Math.PI/2-.42,-.3,-.25]),n.add(Bt(b(.26,.02,.44,.008,1,16),o=>{let c=Math.max(0,Math.abs(o.x)-.085);o.y+=Math.sin(o.z*26)*.006-c*3.4,o.x*=c>0?.86:1}),Ft("#f0e6d2"),[t/2-.09,.572,.14])}function C0(n,t){n.add(re([[0,0],[.4,0],[.45,.03],[.46,.09],[.43,.145],[.38,.15],[.335,.11],[.32,.07],[0,.06]],40),Ft(Ve(t.accent,"#28305c",.35)),[0,0,0],0,[1,1,.9]),n.add(re([[0,.06],[.3,.075],[.325,.07],[.3,.09],[0,.1]],32),Ft("#f3ead8"),[0,0,0],0,[1,1,.9]);let e=(s,r,a)=>{let o=Math.abs(s),c=ze(Mn(s,r,a,0,.135,-.1,.13,.12,.2),Mn(s,r,a,0,.165,.09,.115,.125,.13),.09);return c=ze(c,Mn(o,r,a,.105,.09,-.16,.07,.085,.115),.05),c=ze(c,mn(o,r,a,[.085,.03,-.12],[.11,.025,.02],.034,.03),.03),c=ze(c,mn(o,r,a,[.075,.09,.12],[.068,.03,.29],.042,.032),.04),c=ze(c,mn(s,r,a,[0,.2,.1],[0,.32,.15],.085,.075),.06),c=ze(c,Mn(s,r,a,0,.375,.17,.098,.088,.094),.05),c=ze(c,Mn(s,r,a,0,.345,.26,.046,.037,.055),.035),c=ze(c,mn(o,r,a,[.062,.435,.14],[.082,.515,.125],.036,.009),.03),c=ze(c,mn(s,r,a,[0,.2,-.27],[.03,.3,-.26],.045,.048),.04),c=ze(c,mn(s,r,a,[.03,.3,-.26],[.055,.31,-.17],.048,.034),.03),c},i=Ih((s,r,a)=>{let o=Math.abs(s);return a>.215&&r<.375&&r>.29||a>.12&&r>.28&&r<.36&&o>.045||a>.1&&r>.12&&r<.285&&o<.07||r<.055||a>.2&&Math.abs(o-.036)<.014&&r>.425?"#fff4e2":"#e2904a"},.85,.8);n.in([0,.055,0],0,()=>{n.add(an("dog",e,[-.2,-.02,-.34],[.2,.56,.36],.0125),i);for(let s of[-1,1])n.add(qt(.0125,14),R("#1a1412",.12),[.038*s,.386,.253]),n.add(qt(.0035,8),At("#ffffff",1.4),[.038*s+.004,.391,.264]),n.add(Ut([[-.016,0],[.016,0],[.004,.042]],.006,.002),R("#f3b7a0",.8),[.073*s,.447,.158],[-.12,.2*s,-.16*s]);n.add(qt(.0145,14),R("#1a1412",.25),[0,.36,.312],0,[1.15,.8,.8]),n.add(Ht([[-.016,.332,.303],[0,.337,.311],[.016,.332,.303]],.0024,10,6),R("#3a2018",.6)),n.add(Vt(.083,.0095,36),R(t.accent,.5),[0,.268,.128],[Math.PI/2+.32,0,0]),n.add(W(.014,.014,.005,.002,18),Xe,[0,.232,.212],[Math.PI/2-.3,0,0])}),n.in([.5,0,.3],0,()=>{n.add(re([[0,0],[.09,0],[.095,.01],[.075,.055],[.068,.055],[.06,.03],[0,.03]]),R("#4f7cff",.35)),n.add(qt(.055,16),R("#8a5a34",.95),[0,.026,0],0,[1,.35,1])})}function P0(n,t){let e=[[-.34,0],[.3,0],[.3,.72],[.4,.86],[.38,.93],[.2,.98],[.1,1.36],[.24,1.46],[.24,1.72],[-.34,1.72]],i=R(t.accent,.35);for(let r of[-1,1])n.add(Ut(e,.035,.01),i,[.31*r,0,0],[0,-Math.PI/2,0],[1,1,1]),n.add(Ut([[-.3,.06],[.24,.06],[.24,.66],[-.1,.3]],.006,.002),R("#f2c14b",.4),[.3285*r,0,0],[0,-Math.PI/2,0]),n.add(Ut([[-.3,.42],[.1,.88],[.02,1.3],[-.3,1]],.006,.002),R(Ve(t.accent,"#0c1030",.55),.4),[.3285*r,0,0],[0,-Math.PI/2,0]);let s=vt;n.add(b(.59,.74,.5,.01),s,[0,.4,-.02]),n.add(b(.59,.96,.3,.01),s,[0,1.22,-.16]),n.add(b(.59,.03,.24,.01),R("#262e55",.4),[0,.89,.24],[.28,0,0]),n.add(Me(.5,.42),Gt(Wa("#ffcf4a"),.3,{glow:1.05}),[0,1.18,.105],[-.26,0,0]),n.add(b(.58,.03,.12,.01),s,[0,1.43,.14]),n.add(Ut(fe(.57,.22,.012),.03,.006),At("#ffd76b",1.9),[0,1.59,.222]),n.add(Ut([[-.2,-.05],[-.09,.05],[0,-.01],[.09,.05],[.2,-.05]],.01,.003),R("#e2432e",.5,0,0,.9),[0,1.59,.24]),n.add(b(.6,.025,.56,.01),R(Ve(t.accent,"#0c1030",.55),.4),[0,1.735,-.05]),n.in([0,.905,.245],[.28,0,0],()=>{n.add(W(.006,.006,.06,.002,10),Ee,[-.16,0,0],[.12,0,0]),n.add(qt(.021,16),R("#e2432e",.2),[-.16,.07,.008]),["#ffd15a","#5aa2ff","#6be38f","#ff5a4a","#ffffff","#ff9a3c"].forEach((r,a)=>n.add(W(.0165,.0155,.012,.004,18),R(r,.3,0,0,.5),[.02+a%3*.066,.006,-.028+Math.floor(a/3)*.056+a%3*-.008]))}),n.add(b(.2,.26,.012,.005),R("#262e55",.4),[0,.42,.236]);for(let r of[-.045,.045])n.add(b(.03,.05,.01,.003),At("#ff5a3c",2.4),[r,.46,.244])}function I0(n,t){n.add(b(1.7,.022,1.5,.01),R("#222a4c",.95,0,.5),[0,.011,0]),n.add(b(1.7,.004,.05,.001,1),R(t.accent,.8),[0,.023,.62]),n.in([-.1,.02,-.1],0,()=>{for(let e of[-.42,.42])n.add(b(.06,1.12,.06,.01),vt,[e,.56,-.34]),n.add(b(.06,.05,.62,.01),vt,[e,.03,-.2]),n.add(b(.03,.05,.11,.008),R(t.accent,.4),[e,.95,-.28]);n.add(b(.8,.05,.05,.01),vt,[0,.2,-.34]),n.add(W(.0135,.0135,1.5,.004,14),Ee,[-.75,1,-.27],[0,0,-Math.PI/2]);for(let e of[-1,1])[[.52,.19,"#e2432e"],[.565,.19,"#e2432e"],[.605,.15,"#3f6fd8"],[.64,.11,"#f2c14b"]].forEach(([i,s,r])=>n.add(W(s,s,.036,.01,32),R(r,.5),[i*e-.018,1,-.27],[0,0,-Math.PI/2]));n.add(we(.29,.07,1.1,.008,.028),R(Ve(t.accent,"#141a34",.25),.5,0,.2),[0,.46,.14]);for(let e of[-.26,.55])n.add(b(.05,.4,.05,.01),vt,[0,.22,e]),n.add(b(.4,.04,.05,.012),vt,[0,.03,e]);n.add(b(.05,.05,.84,.01),vt,[0,.28,.14])}),[[.6,.42,.1,"#e2432e"],[.62,.12,.082,"#f2c14b"]].forEach(([e,i,s,r])=>n.in([e,.022,i],.6,()=>{let a=s;n.add(qt(a,20),R(r,.42),[0,a*.94,0]),n.add(Vt(a*.62,a*.17,24,Math.PI*1.15),R("#20263f",.4),[0,a*1.72,0],[0,0,-.23])})),n.in([-.66,.05,.5],.5,()=>{n.add(W(.012,.012,.16,.003,12),Ee,[-.08,0,0],[0,0,-Math.PI/2]);for(let e of[-.11,.07])n.add(W(.055,.055,.045,.012,6),Jt,[e,0,0],[0,0,-Math.PI/2])})}function Fs(n,t){if(t==="worlds"){n.add(W(.062,.056,.05,.008,6),R("#171c36",.25),[0,0,0]),n.add(W(.05,.03,.03,.006),Xe,[0,.05,0]);for(let e=0;e<3;e++)n.in([0,.07,0],e/3*Math.PI*2,()=>n.add(Ht([[.012,0,0],[.05,.07,.02],[.056,.15,.01],[.03,.21,-.01]],.011,18,8),Xe));n.add(qt(.056,28),Yt("#ffd781",.16),[0,.225,0]),n.add(Vt(.057,.006,36),Xe,[0,.225,0],[Math.PI/2-.35,0,0]),n.add(Vt(.057,.006,36),Xe,[0,.225,0],[.3,.7,0]);return}if(t==="majors"){n.add(W(.05,.045,.035,.006,6),R("#171c36",.25)),n.add(W(.02,.012,.06,.004),Ee,[0,.035,0]),n.add(Ut([[0,0],[.05,.03],[.062,.12],[.02,.09],[0,.17],[-.02,.09],[-.062,.12],[-.05,.03]],.034,.01),Yt("#bcd0ff",.18),[0,.085,0]),n.add(qt(.02,16),Xe,[0,.13,.02]);return}if(t==="regionals"){n.add(W(.042,.038,.03,.006),R("#171c36",.25)),n.add(re([[.01,.03],[.012,.06],[.016,.065],[.045,.11],[.05,.155],[.046,.155],[.04,.112],[0,.075]]),Xe);for(let e of[-1,1])n.add(Vt(.022,.005,20),Xe,[.052*e,.12,0]);return}n.add(b(.07,.02,.05,.005),R("#171c36",.25),[0,.01,0]),n.add(Ut([[-.028,0],[.028,0],[.036,.09],[0,.115],[-.036,.09]],.014,.004),Yt("#d98f5a",.26),[0,.02,0])}function Qh(n,t,e,i){let s=["worlds","majors","regionals","others"].flatMap(a=>Array.from({length:t[a]},()=>a)),r=0;for(let{y:a,s:o}of i){let c=.145*o,l=Math.max(1,Math.floor((e-.05)/c)),h=s.slice(r,r+l);r+=h.length,h.forEach((u,d)=>n.in([(d-(h.length-1)/2)*c,a,0],d%3*.12-.12,()=>Fs(n,u),o))}}function jh(n,t){n.add(b(.74,.03,.17,.008),dt(zt.oak),[0,0,.09]);for(let e of[-.28,.28])n.add(Ut([[0,0],[.12,0],[0,-.1]],.02,.004),Yt("#e2b45a",.35),[e,-.012,.012],[0,-Math.PI/2,0]);n.in([0,.015,.095],0,()=>Qh(n,t,.72,[{y:0,s:1}]))}function L0(n,t){n.in([0,0,.36/2],0,()=>{let r=dt(zt.dark);n.add(b(1.15,.34,.36,.012),r,[0,.17,0]),n.add(b(1.15,.08,.36,.012),r,[0,1.95,0]),n.add(b(1.15,1.95,.03,.006),R("#1b2348",.7,0,.2),[0,1.95/2,-.36/2+.015]);for(let o of[-1,1])for(let c of[-1,1])n.add(b(.03,1.95-.3,.03,.006),Xe,[(1.15/2-.016)*o,1.95/2+.13,(.36/2-.016)*c]);for(let o of[-.29,.29])n.add(b(.5,.25,.016,.006),dt(Ve(zt.dark,"#c98d55",.18)),[o,.17,.36/2]),n.add(b(.1,.012,.014,.004),Xe,[o,.25,.36/2+.012]);let a=[.35,.86,1.28,1.64];for(let o of a.slice(1))n.add(b(1.15-.05,.014,.36-.05,.004),t.glass,[0,o-.008,0]);for(let o of[.835,1.255,1.615,1.94])n.add(b(1.15-.14,.01,.014,.003,1),At("#ffdca6",5),[0,o-.004,.36/2-.05]);n.in([0,0,-.01],0,()=>Qh(n,t.titles,1.15-.08,[{y:a[0],s:1.7},{y:a[1],s:1.35},{y:a[2],s:1.15},{y:a[3],s:1.05}])),n.add(b(1.15-.05,1.95-.4,.006,.001,1),t.glass,[0,1.95/2+.14,.36/2-.012]),n.add(b(.006,1.95-.4,.36-.05,.001,1),t.glass,[1.15/2-.012,1.95/2+.14,0])})}var qa=n=>t=>{for(let e=1;e<n.length;e++)if(t<=n[e][0]){let i=Math.max(0,(t-n[e-1][0])/(n[e][0]-n[e-1][0]));return n[e-1][1]+(n[e][1]-n[e-1][1])*(i*i*(3-2*i))}return n[n.length-1][1]};function tu(n,t,e,i,s){n.add(re([[t*.66,-e/2],[t*.92,-e/2],[t,-e/2+.03],[t,e/2-.03],[t*.92,e/2],[t*.66,e/2]],40),R("#14172a",.85),[0,0,0],[Math.PI/2,0,0]),n.add(W(t*.68,t*.68,e*.5,.01,36),R("#20253f",.5,.4),[0,0,-e*.1],[Math.PI/2,0,0]),n.add(Vt(t*.65,.014,40),i,[0,0,e/2-.02]);for(let r=0;r<s;r++)n.in([0,0,e/2-.045],[0,0,r/s*Math.PI*2],()=>n.add(Bt(b(t*.62,.034,.022,.008,2,3),a=>{a.z+=a.x*.05}),i,[t*.34,0,0]));n.add(W(.034,.03,.03,.008,18),i,[0,0,e/2-.05],[Math.PI/2,0,0])}function eu(n,t,e,i){let s=e.len/2,r=e.wide/2,a=(f,T,y)=>y-Math.pow(Math.max(0,Math.abs(f)-(s-T))/T,2.4)*T*.75,o=(f,T,y)=>{let _=Math.abs(y),U=je(T-e.body(f),e.low-T,.05);U=je(U,Math.abs(f)-s+Math.max(0,.42-T)*.16,.09),U=je(U,_-a(f,.36,r)+Math.pow(Math.max(0,T-.42),2)*.35,.1);for(let I of e.wheels)U=je(U,-(Math.hypot(f-I,T-e.r)-e.r-.035+(_<r-.24?9:0)),.018);return U+=.007*Math.exp(-Math.pow((T-e.body(f)+.12)/.012,2))*(_>r*.8?1:0),U},c=f=>(T,y,_)=>{let U=r*.86-Math.max(0,y-.5)*.34;return je(je((y-e.roof(T))*.86,Math.abs(_)-U,.09),.36-y,.02)-f};n.add(an(`${t}-body`,o,[-s-.1,.02,-r-.09],[s+.1,1.1,r+.09],.03),i);let[h,u]=e.cabin;n.add(an(`${t}-cab`,c(0),[h-.2,.32,-r],[u+.2,1.3,r],.02),i);let d=Math.max(...Array.from({length:20},(f,T)=>e.roof(h+(u-h)*T/19))),p=f=>(T,y,_)=>je(c(.012)(T,y,_),f(T,y,_),.012),g=R("#0e1428",.07),x=f=>e.body(f)+.035,m=(h+u)/2-.06;n.add(an(`${t}-side`,p((f,T,y)=>Math.max(x(f)-T,T-d+.07,.2-Math.abs(y),h+.12-f,f-u+.14,.03-Math.abs(f-m),T-e.roof(f)+.05)),[h-.1,.4,-r],[u+.1,1.3,r],.018),g),n.add(an(`${t}-front`,p((f,T,y)=>Math.max(x(f)-T,T-d+.035,Math.abs(y)-r*.68+(T-.5)*.2,.05-(T-e.roof(f)+.09))),[h-.25,.4,-r],[u+.25,1.3,r],.018),g)}function D0(n){let t=R("#f2b632",.22),e={len:2.3,wide:1.12,low:.17,body:qa([[-1.15,.56],[-.9,.66],[.4,.66],[.75,.62],[1.15,.46]]),roof:qa([[-1.18,.5],[-.98,.98],[-.6,1.08],[-.05,1.07],[.22,.98],[.66,.55],[1.2,.3]]),cabin:[-1.05,.62],wheels:[-.7,.72],r:.235};eu(n,"city",e,t);let i=ue;for(let s of e.wheels)for(let r of[-1,1])n.in([s,e.r,.47*r],r>0?0:Math.PI,()=>tu(n,e.r,.17,i,6));for(let s of[-1,1])n.add(W(.085,.085,.03,.012,28),ue,[1.06,.45,.37*s],[0,0,-Math.PI/2+.2]),n.add(W(.066,.066,.02,.01,28),At("#fff0c9",2.6),[1.083,.455,.37*s],[0,0,-Math.PI/2+.2]),n.add(b(.03,.15,.09,.014),At("#ff3b30",1.5),[-1.125,.5,.42*s]),n.add(b(.07,.07,.05,.02),t,[.38,.72,.585*s]),n.add(b(.11,.018,.014,.006),Ee,[-.12,.585,.565*s]);n.add(b(.05,.05,.86,.02),Jt,[1.115,.24,0]),n.add(b(.05,.05,.86,.02),Jt,[-1.12,.26,0]),n.add(b(.012,.075,.28,.004),ue,[1.145,.31,0]),n.add(b(.012,.075,.28,.004),ue,[-1.15,.36,0]);for(let s of[-.62,-.12])n.add(b(.03,.03,.84,.01),Jt,[s,1.105,0]);n.add(b(.4,.13,.52,.025),R("#8a4b2a",.6,0,.3),[-.36,1.185,.05]);for(let s of[-.47,-.25])n.add(b(.03,.134,.525,.008),R("#4a2c1e",.6),[s,1.186,.05])}function U0(n,t){let e=R(t.accent,.16),i={len:2.75,wide:1.3,low:.12,body:qa([[-1.38,.6],[-1,.63],[-.4,.56],[.4,.5],[.95,.42],[1.38,.24]]),roof:qa([[-1.3,.52],[-.75,.72],[-.35,.86],[-.05,.86],[.2,.78],[.78,.4],[1.4,.1]]),cabin:[-.95,.68],wheels:[-.86,.88],r:.255};eu(n,"sport",i,e);for(let s of i.wheels)for(let r of[-1,1])n.in([s,i.r,.55*r],r>0?0:Math.PI,()=>tu(n,i.r,.2,Yt("#e8ecf6",.2),10));for(let s of[-1,1])n.add(Bt(b(.26,.02,.05,.008,2,4),r=>{r.y-=r.x*.28}),At("#eaf3ff",4),[1.06,.395,.46*s],[0,.42*s,0]),n.add(b(.07,.05,.09,.018),Jt,[.32,.6,.64*s]),n.add(Ut([[-.18,-.02],[.1,-.1],[.16,.02],[-.1,.12]],.02,.006),Jt,[-.42,.36,.648*s]),n.add(b(1.15,.035,.06,.012),Jt,[0,.135,.62*s]),n.add(b(.05,.13,.035,.01),Jt,[-1.2,.7,.42*s]),n.add(b(.2,.11,.02,.008),Jt,[-1.24,.8,.6*s]),n.add(W(.045,.045,.06,.012,20),Ee,[-1.4,.27,.13*s],[0,0,Math.PI/2]);n.add(b(.03,.03,.95,.01),At("#ff3b30",3),[-1.375,.52,0]),n.add(b(.2,.024,1.2,.01),Jt,[-1.24,.775,0]),n.add(b(.12,.03,1.12,.012),Jt,[1.34,.13,0]),n.add(b(.06,.13,.9,.012),Jt,[-1.36,.24,0]);for(let s of[-.09,.09])n.add(Bt(b(.62,.006,.07,.002,1,8),r=>{r.y+=i.body(r.x+.98)-.42}),R(t.ink,.3),[.98,.424,s])}var tx=[[0,0],[2.7,2.9],[3.6,3.7],[4.6,4.3]];function ex(n,t,e){n.add(b(.98,.035,.52,.012),R("#222a4a",.5),[0,In-.018,.27]);for(let i of[-.44,.44])n.add(b(.05,In-.03,.46,.01),vt,[i,(In-.03)/2,.27]);n.add(b(.96,.01,.01,.003,1),At(t.accent,2.6),[0,In-.045,.525]),n.in([-.08,In,.15],0,()=>xr(n,3,t),.86),n.in([-.1,In,.4],0,()=>Ls(n,3,t),.8),n.in([.37,In,.22],0,()=>_r(n,e>1?4:2,t),.62),n.in([-.05,0,.78],-.35,()=>Wi(n,2,t),.86)}function N0(n,t,e){if(t<=0)return;let[i,s]=tx[t],r=2.15;n.in([i/2,0,s/2],0,()=>{n.add(b(i,.18,s,.03),R("#28315a",.6),[0,-.09,0]),n.add(b(i-.08,.02,s-.08,.006),R("#161c38",.32),[0,.004,0]);let a=R(e.accent,.5,0,0,.8);n.add(Vt(.52,.012,48),a,[0,.016,s*.2],[Math.PI/2,0,0],[1,1,.3]),n.add(b(i-.5,.004,.024,.001,1),a,[0,.016,s*.2]),n.add(b(i,r,.1,.02),R("#26305c",.75,0,.1),[0,r/2,-s/2+.05]),n.add(b(i+.01,.03,.13,.01),R("#e9e4da",.5),[0,r+.01,-s/2+.05]),n.add(b(i-.2,.02,.02,.006),At(e.accent,4),[0,r-.12,-s/2+.112]);let o=t===1?[-.62,.62]:[-1.12,0,1.12];for(let l of o)n.in([l,0,-s/2+.12],0,()=>ex(n,e,t));let c=[0,.9,1.7,2.3][t];if(n.in([0,t===1?1.62:1.66,-s/2+.12],0,()=>{n.add(b(c+.05,c*.36+.05,.03,.008),vt),n.add(Me(c,c*.36),Gt(e.screen?Hi(e.screen,"#05070f",1):Vi(e.accent),.3,{glow:.95}),[0,0,.018])}),e.crest&&n.add(Me(.34,.34),gr(Hi(e.crest,null,.96)),[i/2-.36,1.62,-s/2+.105]),t>=2&&(n.in([-i/2+.85,0,s*.22],0,()=>{n.add(W(.46,.46,.035,.012,40),dt(zt.oak),[0,.7,0]),n.add(W(.2,.05,.68,.01),vt,[0,.01,0]),n.add(b(.26,.008,.18,.003),ue,[-.1,.742,.05],.3);for(let l=0;l<4;l++)n.in([Math.cos(l*1.57+.4)*.66,0,Math.sin(l*1.57+.4)*.66],0,()=>{n.add(W(.15,.15,.06,.025),Ft(e.accent),[0,.42,0]),n.add(W(.12,.03,.42,.006),vt)})}),n.in([i/2-.3,0,s/2-.34],0,()=>Ue(n,"big","#f0ebe1",4),.8)),t>=3){n.in([i/2-1.25,0,s*.22],0,()=>{n.add(W(.72,.72,.14,.02,6),R("#1d2548",.4),[0,.01,0]),n.add(W(.66,.66,.012,.004,6),At(e.accent,2.2),[0,.145,0]),n.add(W(.6,.6,.03,.01,6),R("#2a3568",.3),[0,.146,0]),n.add(W(.15,.13,.5,.01,6),ue,[0,.17,0]),n.in([0,.67,0],.4,()=>Fs(n,"worlds"),1.5)});for(let l of[-1,1]){n.add(b(.09,r+.25,.09,.012),vt,[(i/2-.08)*l,(r+.25)/2,s/2-.12-(l<0,0)]);for(let h=0;h<6;h++)n.add(b(.02,.24,.096,.004),R(e.accent,.4,0,0,.7),[(i/2-.08)*l,.25+h*.36,s/2-.12])}n.add(b(i-.06,.1,.1,.012),vt,[0,r+.28,s/2-.12]);for(let l=0;l<5;l++)n.in([(l-2)*.82,r+.2,s/2-.12],[.5,0,0],()=>{n.add(W(.05,.07,.12,.012,18),Jt,[0,-.1,0]),n.add(W(.058,.058,.008,.002,18),At(l%2?"#ffffff":e.accent,7),[0,-.106,0])})}})}var ix=(n,t,e)=>n.add(Ut([[-t*.8,-t],[t,0],[-t*.8,t]],.02,.008),e);function nu(n,t){let e=R(t,.35);n.add(Vt(.11,.013,40,Math.PI),e,[0,.12,0]),n.add(Vt(.108,.02,40,Math.PI*.6),Ft("#20284a"),[0,.117,0],[0,0,Math.PI*.2]);for(let i of[-1,1])n.add(W(.056,.05,.04,.012,32),e,[.118*i,.085,0],[0,0,-Math.PI/2*i]),n.add(Vt(.04,.018,32),Ft("#20284a"),[.098*i,.085,0],[0,Math.PI/2,0]),n.add(Vt(.032,.004,28),At(t,2),[.159*i,.085,0],[0,Math.PI/2,0]);n.add(Ht([[-.14,.06,.02],[-.12,.01,.09],[-.05,0,.13]],.005,18,8),vt),n.add(qt(.014,14),Jt,[-.045,0,.132])}function sx(n,t){n.add(Ut(fe(.16,.32,.03),.018,.006),vt),n.add(Me(.144,.302,.022),Gt(fr(t.accent),.3,{glow:.9}),[0,0,.0105])}function rx(n,t,e){n.add(Ut(fe(.36,.48,.02),.016,.005),dt(zt.oak)),n.add(b(.31,.4,.006,.002,1),R("#fbf7ee",.8),[0,-.02,.011]),n.add(b(.12,.05,.026,.008),Ee,[0,.225,.012]);for(let i=0;i<4;i++)n.add(b(.16,.014,.003,.001,1),R("#8f9ac2",.8),[.045,.1-i*.085,.0155]),n.add(Ut(fe(.04,.04,.01),.004,.001),i<e?R(t.accent,.5):R("#d9deee",.7),[-.1,.1-i*.085,.015])}function iu(n,t,e,i,s,r,a){n.add(b(t,e,i,.02),R(s,.6),[0,e/2,0]),n.add(b(t+.03,.03,i+.03,.01),R(Ve(s,"#ffffff",.4),.5),[0,e,0]);let o=Math.floor(t/.12);for(let c=0;c<r;c++)for(let l=0;l<o;l++){let h=e*.42+c*e*.5/r,u=(l*7+c*5)%4!==0;n.add(b(.07,.075,.012,.004),u?At(a,1.8):R("#1a2348",.15),[(l-(o-1)/2)*.12,h,i/2]),l<Math.floor(i/.12)&&n.add(b(.012,.075,.07,.004),u?At(a,1.5):R("#1a2348",.15),[t/2,h,(l-(Math.floor(i/.12)-1)/2)*.12])}}var ru={agent(n){return n.in([0,0,-.06],0,()=>{n.add(b(.52,.36,.14,.03,3),R("#8a4b2a",.42,0,.2),[0,.19,0]),n.add(b(.53,.02,.15,.008),R("#5a2e18",.5),[0,.25,0]);for(let t of[-.15,.15])n.add(b(.05,.06,.012,.005),Xe,[t,.25,.076]);n.add(Ht([[-.08,.37,0],[-.075,.43,0],[.075,.43,0],[.08,.37,0]],.014,30,10),R("#5a2e18",.5))}),n.in([.24,.014,.16],.35,()=>{n.add(b(.24,.012,.32,.003),R("#fbf7ee",.8));for(let t=0;t<5;t++)n.add(b(.17-t%2*.04,.002,.012,5e-4,1),R("#8f9ac2",.8),[-.01,.008,-.1+t*.038]);n.add(W(.022,.022,.004,.001,24),R("#d9432e",.5),[.07,.009,.115]),n.add(W(.008,.006,.19,.002,12),Xe,[-.09,.016,.13],[0,.5,-Math.PI/2])}),{az:.5,el:.42}},mechCoach(n,t){n.in([0,.42,-.1],[-.12,0,0],()=>{n.add(Ut(fe(.74,.5,.03),.026,.008),dt(zt.oak)),n.add(b(.68,.44,.006,.002,1),R("#2c6b4f",.7),[0,0,.014]),n.add(Vt(.07,.005,36),ue,[0,0,.018]),n.add(b(.006,.44,.003,.001,1),ue,[0,0,.018]),n.add(Ht([[-.26,-.13,.02],[-.14,.02,.02],[.04,-.05,.02],[.2,.12,.02]],.007,40,8),R("#ffd15a",.5)),n.add(Ut([[-.03,-.03],[.035,0],[-.03,.03]],.008,.002),R("#ffd15a",.5),[.23,.145,.02],[0,0,.7]);for(let[e,i]of[[-.26,-.13],[-.2,.1],[.12,-.14]])n.add(W(.026,.026,.014,.004,24),R(t.accent,.4),[e,i,.014],[Math.PI/2,0,0]);for(let[e,i]of[[.26,-.05],[.1,.13]])n.add(W(.026,.026,.014,.004,24),R("#4f8cff",.4),[e,i,.014],[Math.PI/2,0,0])});for(let e of[-.3,.3])n.add(W(.012,.014,.5,.003,12),dt(zt.oak),[e,0,-.03],[-.16,0,0]);return n.in([.1,.1,.2],[.75,-.25,0],()=>Ds(n,2,t),1.25),{az:.35,el:.24}},analyst(n,t){return n.in([-.06,.29,-.02],[-.2,0,0],()=>{n.add(Ut(fe(.66,.46,.035),.022,.008),vt),n.add(Me(.61,.41,.015),Gt(Vi(t.accent),.3,{glow:.95}),[0,0,.0125])}),n.add(b(.3,.02,.16,.008),De,[-.06,.03,.05]),n.in([.36,.02,.12],-.45,()=>nu(n,t.accent),1.1),{az:.35,el:.24}},creator(n,t){return n.in([-.1,.24,0],.35,()=>Is(n,!0),1.9),n.add(W(.16,.14,.03,.01),vt,[-.1,0,0]),n.add(W(.02,.024,.2,.004),Ee,[-.1,.02,0]),n.in([.27,.19,.1],[-.1,-.2,.08],()=>sx(n,t),1.1),n.in([.38,.44,.13],[0,-.2,.2],()=>{let e=[];for(let i=0;i<28;i++){let s=i/28*Math.PI*2;e.push([.0042*16*Math.pow(Math.sin(s),3),.0042*(13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s))])}n.add(Ut(e.reverse(),.035,.01),R("#ff4d6a",.3))}),{az:.3,el:.2}},performance(n,t){return n.in([.16,.24,-.06],[-.12,-.15,0],()=>rx(n,t,3)),n.in([-.13,0,.06],0,()=>{n.add(re([[0,0],[.058,0],[.062,.01],[.062,.2],[.05,.225],[.05,.245]],28),R("#6cc6ff",.12,0,0,.12)),n.add(W(.054,.05,.05,.012,28),R(t.accent,.35),[0,.24,0]),n.add(W(.018,.015,.03,.006,18),ue,[0,.29,0]),n.add(Vt(.0635,.007,32),ue,[0,.13,0],[Math.PI/2,0,0])}),n.in([.1,.055,.2],.4,()=>{n.add(W(.014,.014,.2,.004,14),Ee,[-.1,0,0],[0,0,-Math.PI/2]);for(let e of[-.15,.07])n.add(W(.056,.056,.075,.014,6),Jt,[e,0,0],[0,0,-Math.PI/2])}),{az:.35,el:.28}},channel(n,t){return n.add(b(.72,.48,.07,.05,4),R(t.accent,.25),[0,.36,0]),n.in([.012,.36,.045],0,()=>ix(n,.11,R("#ffffff",.3,0,0,.7))),n.add(W(.02,.026,.12,.004),Ee,[0,.02,0]),n.add(W(.17,.15,.03,.01),vt),n.in([.44,0,.1],0,()=>{n.add(W(.06,.05,.014,.004),vt),n.add(W(.008,.008,.12,.002),Ee,[0,.01,0]),n.add(W(.036,.036,.09,.012,24),vt,[0,.12,0]),n.add(W(.037,.034,.07,.028,24),R("#8a94b6",.5,.7),[0,.2,0]),n.add(Vt(.037,.005,24),Xe,[0,.205,0],[Math.PI/2,0,0])}),{az:.42,el:.2}},brand(n,t){return n.in([0,.34,0],0,()=>{let e=(i,s,r)=>{let a=Math.abs(i),o=Math.max(a-.155-Math.max(0,-s)*.03,Math.abs(s+.02)-.23,Math.abs(r)-.035-.02*Math.cos(i*9))-.01;return o=ze(o,mn(a,s,r,[.12,.17,0],[.27,.05,0],.062,.058),.03),o=je(o,-(Math.hypot(i,(s-.25)*1.3)-.07),.015),o};n.add(an("shirt",e,[-.37,-.3,-.09],[.37,.28,.09],.0125),Ft(t.accent,.8)),n.add(Ut([[-.05,-.04],[0,.05],[.05,-.04],[0,-.012]],.012,.004),ue,[0,.05,.062]),n.add(Ht([[-.17,.17,0],[0,.27,0],[.17,.17,0]],.009,20,8),dt(zt.oak)),n.add(Ht([[0,.27,0],[0,.32,0],[.03,.35,0],[0,.38,0],[-.025,.36,0]],.006,24,8),Ee)}),n.in([.32,.02,.2],-.5,()=>su(n,Ve(t.accent,"#10183a",.7),"#f3efe6"),.95),{az:.3,el:.2}},arena(n,t){n.add(b(1,.05,.8,.02),R("#38426e",.8),[0,-.025,0]),n.in([-.05,0,-.08],0,()=>{iu(n,.72,.5,.46,"#3a4580",2,"#8fd0ff"),n.add(b(.3,.16,.02,.006),At("#ffdca6",2),[0,.1,.23]),n.add(b(.52,.02,.16,.006),R(t.accent,.4),[0,.2,.29]),n.add(b(.5,.15,.05,.02),vt,[0,.62,.12]),n.in([0,.62,.15],0,()=>{for(let e of[-.09,.09])n.add(Vt(.045,.01,26,Math.PI*1.55),At(t.accent,3.6),[e,0,0],[0,0,.55]),n.add(b(.045,.018,.016,.006),At(t.accent,3.6),[e+.02,-.002,0])})});for(let e of[-.36,.42])n.in([e,0,.3],0,()=>{n.add(W(.012,.01,.12,.002,8),dt(zt.dark)),n.add(qt(.075,18),R("#3f9a55",.9,0,.8),[0,.17,0])});return{az:.55,el:.38}},academy(n,t){return n.add(b(1,.05,.8,.02),R("#4f9a4e",.95,0,.8),[0,-.025,0]),n.in([0,0,-.1],0,()=>{iu(n,.78,.34,.36,"#c9663e",1,"#ffdca6"),n.add(b(.24,.46,.4,.015),R("#e6dac4",.6),[0,.23,.02]),n.add(Ut([[-.16,0],[.16,0],[0,.13]],.44,.012),R("#8a3f28",.6),[0,.46,.02]),n.add(W(.055,.055,.016,.004,28),ue,[0,.36,.22],[Math.PI/2,0,0]);for(let[e,i]of[[0,.034],[1.9,.024]])n.in([0,.36,.24],[0,0,e],()=>{n.add(b(.006,i,.004,.001,1),Jt,[0,i/2,0])});n.add(b(.12,.17,.02,.006),dt(zt.dark),[0,.085,.222])}),n.in([.36,0,.22],0,()=>{n.add(W(.008,.007,.52,.002,10),Ee),n.add(Bt(b(.2,.12,.006,.002,1,8),e=>{e.z+=Math.sin(e.x*22)*.014}),Ft(t.accent),[.105,.45,0])}),n.add(b(.14,.008,.34,.003),R("#d5c9b4",.8),[0,.003,.26]),{az:.5,el:.36}},circuit(n,t){return n.in([0,.42,-.16],0,()=>{n.add(Ut(fe(.86,.6,.04),.03,.01),vt);let e=R("#7ea6ff",.4,0,0,1.2);for(let i of[-1,1]){for(let s of[-.2,-.08,.08,.2])n.add(b(.13,.04,.012,.005),R("#33447e",.5),[.32*i,s,.02]);for(let s of[-.14,.14])n.add(b(.012,.13,.01,.003,1),e,[.225*i,s,.02]),n.add(b(.05,.012,.01,.003,1),e,[.2*i,s,.02]);n.add(b(.012,.28,.01,.003,1),e,[.172*i,0,.02])}}),n.add(W(.2,.18,.1,.012,6),R(t.accent,.35)),n.in([0,.1,0],.3,()=>Fs(n,"worlds"),1.75),{az:.3,el:.2}},family(n,t){n.add(W(.42,.42,.03,.012,48),dt(zt.oak),[0,.36,0]),en(n,.42,.42,.36,dt(zt.oak),.024,.12),n.in([0,.39,0],0,()=>{n.add(W(.1,.08,.014,.004,32),ue),n.add(re([[0,0],[.085,0],[.095,.025],[.05,.06],[0,.07]],30),R("#c98742",.8,0,.5),[0,.012,0]);for(let e=0;e<6;e++)n.add(qt(.016,12),R("#d9432e",.25),[Math.cos(e*1.05)*.05,.068,Math.sin(e*1.05)*.05]);for(let e=0;e<4;e++)n.in([Math.cos(e*1.571+.4)*.27,0,Math.sin(e*1.571+.4)*.27],0,()=>{n.add(re([[0,0],[.05,0],[.075,.012],[.072,.014],[.048,.006],[0,.005]],30),R(["#ffffff","#ffe2b0","#bfe0ff","#ffc9c0"][e],.3))});n.in([.17,0,.02],.4,()=>xi(n,t.accent),.9),n.in([-.12,0,-.17],0,()=>Ue(n,"small","#d9b36a",3),.8)});for(let e=0;e<4;e++)n.in([Math.cos(e*1.571+.4)*.56,0,Math.sin(e*1.571+.4)*.56],0,()=>{n.add(W(.13,.13,.05,.022,30),Ft(["#4f7cff","#e2572e","#f2c14b","#2f8f74"][e]),[0,.22,0]),en(n,.13,.13,.22,dt(zt.oak),.014,.16)});return{az:.6,el:.5}},beach(n,t){n.add(Bt(W(.72,.62,.1,.04,56),e=>{e.y>.05&&(e.y+=Math.sin(e.x*6)*Math.cos(e.z*5)*.014)}),R("#f0d9a6",.95,0,.5),[0,-.1,0]),n.in([-.16,0,-.14],0,()=>{n.add(W(.014,.014,.86,.003,12),ue);for(let e=0;e<10;e++)n.add(ax(10),e%2?Ft("#ffffff",.4):Ft(t.accent,.4),[0,.66,0],e/10*Math.PI*2);n.add(qt(.02,12),ue,[0,.88,0])}),n.in([.14,.02,.12],.75,()=>{n.add(b(.3,.03,.42,.012),dt(zt.oak),[0,.12,.06]),n.add(we(.28,.05,.4,.008,.022),Ft("#3f8fd8"),[0,.16,.06]),n.add(we(.28,.05,.36,.008,.022),Ft("#3f8fd8"),[0,.27,-.24],[.85,0,0]),en(n,.24,.36,.12,dt(zt.oak),.014)}),n.add(qt(.085,26),R("#ff6a5a",.35),[-.42,.075,.26]);for(let e=0;e<3;e++)n.add(Vt(.0855,.007,30),ue,[-.42,.075,.26],[0,e*1.05,.4]);return n.in([.47,.02,.22],0,()=>{n.add(re([[0,0],[.03,0],[.042,.03],[.04,.06],[0,.06]],20),dt("#7a5030")),n.add(Ht([[0,.05,0],[.012,.13,.01]],.004,4,6),R(t.accent,.5))}),{az:.5,el:.36}},voltway(n){return n.add(b(.26,.46,.17,.03,3),R("#1f3a8f",.3),[0,.25,0]),n.add(Ut([[.03,.13],[-.07,-.015],[-.005,-.015],[-.03,-.13],[.07,.02],[.005,.02]],.014,.004),R("#ffe14d",.4,0,0,1.6),[0,.28,.09]),n.add(W(.06,.055,.02,.006),vt,[0,0,0]),n.add(Ht([[.12,.36,.02],[.24,.34,.04],[.26,.12,.08],[.2,.03,.16],[.3,.02,.22]],.013,40,10),vt),n.in([.34,.03,.24],[0,1.1,0],()=>{n.add(b(.05,.05,.11,.015),R("#ffe14d",.4))}),{az:.5,el:.25}},driftcola(n){for(let[t,e,i,s]of[[-.09,-.04,"#e2322e",.2],[.1,.05,"#e2322e",-.35]])n.in([t,0,e],s,()=>{n.add(re([[0,0],[.05,0],[.064,.02],[.066,.05],[.066,.22],[.06,.245],[.052,.25],[.05,.244],[0,.243]],40),R(i,.18,.35)),n.add(Vt(.054,.004,32),Ee,[0,.249,0],[Math.PI/2,0,0]),n.add(Ut(fe(.03,.016,.007),.004,.001),Ee,[0,.249,.012],[Math.PI/2,0,0]),n.add(Bt(b(.15,.05,.004,.0015,1,14),r=>{r.y+=Math.sin(r.x*30)*.016;let a=r.x/.0672;r.z=Math.cos(a)*(.0672+r.z),r.x=Math.sin(a)*.0672}),ue,[0,.14,0])});return{az:.3,el:.24}},keystroke(n,t){return n.in([0,.06,0],[.42,-.25,0],()=>Ls(n,2,{...t,accent:"#7b5cff"}),1.4),{az:.1,el:.5}},halcyon(n){return nu(n,"#2fb5a0"),{az:.5,el:.22}},loopwear(n){return su(n,"#f2ede2","#ff6a3c"),{az:.55,el:.3}},orbitel(n){return n.add(W(.13,.11,.03,.01),vt),n.add(W(.02,.026,.26,.004),Ee,[0,.02,0]),n.in([0,.34,.02],[.95,.35,0],()=>{n.add(re([[0,0],[.09,.012],[.17,.048],[.23,.1],[.236,.104],[.232,.112],[.165,.062],[.088,.026],[0,.014]],44),ue);for(let t=0;t<3;t++)n.add(Ht([[Math.cos(t*2.09)*.19,.075,Math.sin(t*2.09)*.19],[0,.21,0]],.005,4,6),Ee);n.add(W(.026,.02,.05,.008,18),R("#7a5cff",.35),[0,.19,0]),n.add(qt(.013,12),At("#b9a6ff",6),[0,.245,0])}),{az:.45,el:.24}},peakfuel(n){return n.add(re([[0,0],[.066,0],[.074,.014],[.074,.1],[.062,.14],[.074,.18],[.074,.27],[.05,.31],[.034,.33],[.034,.345],[0,.345]],40),R("#8fe03a",.12,0,0,.18)),n.add(W(.04,.038,.045,.008,28),vt,[0,.335,0]),n.add(W(.0755,.0755,.075,.004,40),R("#17204a",.4),[0,.19,0]),n.add(Ut([[-.045,-.025],[-.012,.03],[.004,.006],[.018,.026],[.045,-.025]],.012,.003),ue,[0,.228,.076]),n.in([.15,0,.05],0,()=>{n.add(b(.12,.045,.045,.008),R("#8fe03a",.4),[0,.024,0],.5),n.add(b(.05,.047,.047,.004),R("#17204a",.4),[0,.024,0],.5)}),{az:.3,el:.22}},northseat(n,t){return n.in([0,0,0],Math.PI,()=>Wi(n,3,{...t,accent:"#2a63ff"})),{az:.6,el:.24}}},ax=n=>Bt(b(1,.008,1,.003,1,8),t=>{let e=(t.z+.5)*.5,i=t.x*(Math.PI*2/n)*1.01,s=t.y-e*e*.95+.2;t.set(Math.sin(i)*e,s,Math.cos(i)*e)});function su(n,t,e){let i=an("cap",(s,r,a)=>je(Mn(s,r,a,0,0,0,.115,.125,.125),-r,.004),[-.14,-.02,-.15],[.14,.15,.15],.009);n.in([0,.02,0],[-.08,0,0],()=>{n.add(i,Ft(t,.7));for(let s=0;s<3;s++)n.add(Vt(.1225,.002,40,Math.PI),Ft(Ve(t,"#000000",.15),.4),[0,0,0],[0,s*Math.PI/3,0],[.96,1.02,1]);n.add(Bt(b(.2,.009,.13,.004,2,12),s=>{let r=s.z/.13+.5;s.z=r*.115*Math.sqrt(Math.max(0,1-Math.pow(s.x/.108,2)))+Math.sqrt(Math.max(0,.0132-s.x*s.x))*.98,s.y-=s.x*s.x*1.6+r*.012}),Ft(e,.5),[0,.004,0]),n.add(qt(.009,12),Ft(e,.5),[0,.126,0]),n.add(Vt(.024,.006,26),R(e,.6),[0,.062,.115],[-.5,0,0])})}var ox="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",cx=new xs(2,2),lx=new _s(-1,1,1,-1,0,1);function br(n,t){return new vn({vertexShader:ox,fragmentShader:n,uniforms:t,depthTest:!1,depthWrite:!1,blending:dn,transparent:!0})}function Os(n,t){let e=1,i=0;for(;n>0;n=Math.floor(n/t))e/=t,i+=e*(n%t);return i}var Sr=class{constructor(t,e){wt(this,"canvas",t);wt(this,"quality",e);wt(this,"renderer");wt(this,"scene",new ys);wt(this,"root",new Nn);wt(this,"camera",new $e(20,1,1,80));wt(this,"marked",null);wt(this,"w",1);wt(this,"h",1);wt(this,"dpr",1);wt(this,"dome",[]);wt(this,"key",new hr);wt(this,"hemi",new Ca);wt(this,"lamps",Array.from({length:4},()=>new Ia));wt(this,"light");wt(this,"raw");wt(this,"base");wt(this,"sum");wt(this,"mask");wt(this,"blooms",[]);wt(this,"quad",new Ne(cx));wt(this,"flatScene",new ys);wt(this,"n",0);wt(this,"total");wt(this,"center",new L);wt(this,"far",20);wt(this,"stale",!0);wt(this,"white",new Bn({color:"#ffffff"}));wt(this,"mBlend",br("uniform sampler2D a; uniform float k; varying vec2 v; void main(){ vec4 c = texture2D(a, v); c.rgb = min(c.rgb, vec3(24.)); gl_FragColor = vec4(c.rgb * k, c.a * k); }",{a:{value:null},k:{value:1}}));wt(this,"mDown",br(`uniform sampler2D a; uniform vec2 px; uniform float cut; varying vec2 v;
     vec3 f(vec2 o){ vec3 c = texture2D(a, v + o * px).rgb; float l = max(c.r, max(c.g, c.b)); return min(c * max(l - cut, 0.) / max(l, 1e-4), vec3(12.)); }
     void main(){ gl_FragColor = vec4((f(vec2(0.)) * 4. + f(vec2(-1.)) + f(vec2(1.)) + f(vec2(1.,-1.)) + f(vec2(-1.,1.))) / 8., 1.); }`,{a:{value:null},px:{value:new st},cut:{value:0}}));wt(this,"mUp",br(`uniform sampler2D a; uniform vec2 px; uniform float k; varying vec2 v;
     vec3 f(vec2 o){ return texture2D(a, v + o * px).rgb; }
     void main(){ vec3 s = f(vec2(-2.,0.)) + f(vec2(2.,0.)) + f(vec2(0.,2.)) + f(vec2(0.,-2.)) + 2. * (f(vec2(-1.)) + f(vec2(1.)) + f(vec2(1.,-1.)) + f(vec2(-1.,1.)));
       gl_FragColor = vec4(s / 12. * k, 1.); }`,{a:{value:null},px:{value:new st},k:{value:1}}));wt(this,"mOut",br(`uniform sampler2D base; uniform sampler2D sum; uniform sampler2D bloom; uniform sampler2D mask; uniform float t; uniform float exposure; uniform float glare; uniform vec2 px; uniform vec3 line; uniform float marked; uniform float seed; varying vec2 v;
     vec3 hill(vec3 c){
       c = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777) * c;
       c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081);
       return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602) * c, 0., 1.); }
     vec3 tone(vec3 c){ c *= exposure; float l = dot(c, vec3(.2126,.7152,.0722));
       vec3 a = hill(c * .85); vec3 b = c / (1. + c * .55); b = min(b, vec3(1.));
       c = mix(a, b, .45); return c; }
     vec3 srgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)); }
     float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
     void main(){
       vec4 c = mix(texture2D(base, v), texture2D(sum, v), t);
       float a = clamp(c.a, 0., 1.);
       vec3 g = texture2D(bloom, v).rgb * glare;
       vec3 o = tone(c.rgb / max(a, 1e-3) + g * step(.001, a)) * a + tone(g) * (1. - a) * .8;
       if (marked > .5) {
         float m = texture2D(mask, v).r, k = 0.;
         for (int i = 0; i < 12; i++) { float q = float(i) * .5236; k = max(k, texture2D(mask, v + vec2(cos(q), sin(q)) * px * 2.6).r); }
         float e = clamp(k - m, 0., 1.); o = mix(o, line, e); a = max(a, e); o += line * m * .05 * a;
       }
       vec3 s = srgb(o); s += (hash(gl_FragCoord.xy) - .5) / 255.;
       gl_FragColor = vec4(s, max(a, min(1., max(o.r, max(o.g, o.b)) * (1. - a)))); }`,{base:{value:null},sum:{value:null},bloom:{value:null},mask:{value:null},t:{value:0},exposure:{value:1},glare:{value:.16},px:{value:new st},line:{value:new $t("#ffffff")},marked:{value:0},seed:{value:0}}));wt(this,"mFade",(()=>{let t=br("uniform float k; void main(){ gl_FragColor = vec4(k); }",{k:{value:1}});return t.blending=5,t.blendSrc=200,t.blendDst=202,t.blendSrcAlpha=200,t.blendDstAlpha=204,t})());this.renderer=new ma({canvas:t,alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.toneMapping=Fn,this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Da,this.renderer.shadowMap.autoUpdate=!1,this.total=e==="lite"?24:40,this.scene.add(this.root,this.hemi,...this.lamps);let i=e==="lite"?1024:2048;for(let s=0;s<4;s++)this.dome.push(new hr);for(let s of[this.key,...this.dome])s.castShadow=!0,s.shadow.mapSize.setScalar(s===this.key?i:i/2),s.shadow.bias=-4e-4,s.shadow.radius=s===this.key?2.4:3.2,this.scene.add(s,s.target);this.flatScene.add(this.quad),this.quad.frustumCulled=!1}setLight(t){this.light=t,this.key.color.set(t.key.color),this.key.intensity=t.key.power,this.hemi.color.set(t.bounce.color),this.hemi.groundColor.set(t.bounce.color),this.hemi.intensity=t.bounce.power,this.scene.environmentIntensity=t.env,this.mOut.uniforms.exposure.value=t.exposure,this.lamps.forEach((e,i)=>{let s=t.lamps?.[i];e.intensity=s?.power??0,s&&(e.position.set(...s.at),e.color.set(s.color),e.distance=s.reach)}),this.wake(!0)}setMirror(t){let e=new ys,i=(r,a,o,c)=>{let l=new Ne(new gi(...c),new Bn({color:new $t(r).multiplyScalar(a)}));l.position.set(...o),e.add(l)};e.add(new Ne(new gi(20,20,20),new Bn({color:"#2a3358",side:Ze}))),i("#ffe2bd",9,[2,8,4],[6,.2,4]),i("#9db8ff",5,[8,3,-1],[.2,5,3]),i("#ffffff",3.2,[0,4.4,9],[8,2.4,.2]),i("#ffd9b0",1.4,[3,-1.5,9],[6,.8,.2]),i(t,5,[-8,4,1],[.2,.7,7]),i("#5a4334",1,[0,-8,0],[18,.2,18]);let s=new vs(this.renderer);this.scene.environment?.dispose(),this.scene.environment=s.fromScene(e,.03).texture,s.dispose(),e.traverse(r=>{r instanceof Ne&&(r.geometry.dispose(),r.material.dispose())}),this.wake()}setBounds(t,e){this.center.copy(t),this.far=e*2;for(let i of[this.key,...this.dome]){let s=i.shadow.camera;s.left=s.bottom=-e,s.right=s.top=e,s.near=e*.5,s.far=e*3.5,i.shadow.normalBias=Math.min(.012,e*.003),s.updateProjectionMatrix()}this.wake(!0)}resize(t,e,i){let s=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));if(s===this.w&&r===this.h)return;this.w=s,this.h=r,this.dpr=i,this.renderer.setSize(s,r,!1);for(let o of[this.raw,this.base,this.sum,this.mask,...this.blooms])o?.dispose();let a=(o,c,l={})=>new Cn(Math.max(1,o),Math.max(1,c),{type:Ni,format:un,magFilter:hn,minFilter:hn,samples:l.samples??0,depthBuffer:l.depth??!1});this.raw=a(s,r,{samples:4,depth:!0}),this.base=a(s,r),this.sum=a(s,r),this.mask=a(s,r,{samples:4,depth:!0}),this.blooms=[];for(let o=1;o<=5;o++)this.blooms.push(a(s>>o,r>>o));this.camera.aspect=s/r,this.wake()}wake(t=!1){this.n=0,t&&(this.stale=!0)}get resting(){return this.n>this.total}aim(t){let{key:e,sky:i}=this.light,s=new L(...e.from).normalize(),r=new L(0,1,0).cross(s).normalize(),a=new L().crossVectors(s,r);if(t>=0){let h=Math.sqrt(Os(t+1,2))*e.size,u=Os(t+1,3)*Math.PI*2;s.addScaledVector(r,h*Math.cos(u)).addScaledVector(a,h*Math.sin(u)).normalize()}this.point(this.key,s);let o=this.dome.length,c=new $t(i.top),l=new $t(i.side);this.dome.forEach((h,u)=>{let d=t<0?u:t*o+u,p=t<0?(u+.5)/o:Os(d+1,2),g=t<0?.35+u*1.75:Os(d+1,3)*Math.PI*2,x=.08+.92*p,m=Math.sqrt(1-x*x);s.set(Math.cos(g)*m,x,Math.sin(g)*m),h.color.copy(l).lerp(c,x),h.intensity=i.power*2/o,this.point(h,s)})}point(t,e){t.target.position.copy(this.center),t.position.copy(this.center).addScaledVector(e,this.far),t.updateMatrixWorld(),t.target.updateMatrixWorld()}blit(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.flatScene,lx)}draw(t){let e=this.renderer;(t>=0||this.stale)&&(this.aim(t),e.shadowMap.needsUpdate=!0,this.stale=t>=0),t>=0?this.camera.setViewOffset(this.w,this.h,Os(t+1,2)-.5,Os(t+1,3)-.5,this.w,this.h):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),e.setRenderTarget(this.raw),e.clear(),e.render(this.scene,this.camera)}frame(){if(!this.light||this.n>this.total)return!1;let t=this.renderer;if(this.n===0)this.draw(-1),this.mBlend.blending=dn,this.mBlend.uniforms.a.value=this.raw.texture,this.mBlend.uniforms.k.value=1,this.blit(this.mBlend,this.base),this.marked&&this.drawMask();else{this.draw(this.n-1);let e=1/this.n;this.mBlend.blending=dn,this.mBlend.uniforms.a.value=this.raw.texture,this.mBlend.uniforms.k.value=e,this.n>1&&this.fade(1-e),this.additive(this.n>1),this.blit(this.mBlend,this.sum),this.additive(!1)}return this.present(Math.min(1,this.n/Math.min(14,this.total))),this.n++,t.setRenderTarget(null),this.n<=this.total}additive(t){this.mBlend.blending=t?5:dn,this.mBlend.blendSrc=201,this.mBlend.blendDst=201,this.mBlend.blendEquation=100}fade(t){this.mFade.uniforms.k.value=t,this.blit(this.mFade,this.sum)}drawMask(){let t=this.renderer;t.setRenderTarget(this.mask),t.clear();let e=this.root.children.map(r=>[r,r.visible]),i=this.scene.environment;for(let[r]of e)r.visible=!1;let s=this.marked;for(;s&&s.parent!==this.root;)s=s.parent;s&&(s.visible=!0),this.scene.overrideMaterial=this.white,this.scene.environment=null,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,this.scene.environment=i;for(let[r,a]of e)r.visible=a}present(t){let i={texture:t>=1?this.sum.texture:this.base.texture,width:this.w,height:this.h};this.blooms.forEach((r,a)=>{this.mDown.uniforms.a.value=i.texture,this.mDown.uniforms.px.value.set(1/i.width,1/i.height),this.mDown.uniforms.cut.value=a?0:1.1,this.blit(this.mDown,r),i=r});for(let r=this.blooms.length-1;r>0;r--){let a=this.blooms[r],o=this.blooms[r-1];this.mUp.uniforms.a.value=a.texture,this.mUp.uniforms.px.value.set(1/a.width,1/a.height),this.mUp.uniforms.k.value=.85,this.mUp.blending=5,this.mUp.blendSrc=201,this.mUp.blendDst=201,this.mUp.blendEquation=100,this.blit(this.mUp,o)}let s=this.mOut.uniforms;s.base.value=this.base.texture,s.sum.value=this.sum.texture,s.bloom.value=this.blooms[0].texture,s.mask.value=this.mask.texture,s.marked.value=this.marked?1:0,s.px.value.set(this.dpr/this.w,this.dpr/this.h),s.t.value=t,this.renderer.setRenderTarget(null),this.renderer.clear(),this.blit(this.mOut,null)}dispose(){for(let t of[this.raw,this.base,this.sum,this.mask,...this.blooms])t?.dispose();for(let t of[this.mBlend,this.mDown,this.mUp,this.mOut,this.mFade,this.white])t.dispose();this.scene.environment?.dispose();for(let t of[this.key,...this.dome])t.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}};var hx=["chair","monitor","pc","controller","screen2"],lu={worlds:0,majors:0,regionals:0,others:0},au=new Map;function F0(n){if(!n)return Promise.resolve(void 0);let t=au.get(n);return t||(t=new Promise(e=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i.naturalWidth?i:void 0),i.onerror=()=>e(void 0),i.src=n}),au.set(n,t)),t}var Ya=null;function ux(){if(Ya)return Ya;let n=Lh();n.userData.keep=!0;let t=Gt(tn("onair",512,176,(e,i,s)=>{e.fillStyle="#e8261c",e.fillRect(0,0,i,s),e.fillStyle="#fff4e4",e.font="bold 104px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("ON AIR",i/2,s/2+6)}),.4,{glow:1.5});return t.userData.keep=!0,Ya={glass:n,onAir:t,halo:(e,i)=>{let s=new Bn({map:Oh(),transparent:!0,blending:ia,depthWrite:!1});return s.color.set(e).multiplyScalar(i),s.userData.flat=!0,s}},Ya}async function z0(n){let[t,e,i]=await Promise.all([F0(n.crest),F0(n.emblem),F0(n.screen)]);return{accent:n.color,second:n.color,ink:n.ink??"#ffffff",crest:t,emblem:e,screen:i,titles:{...lu,...n.titles},...ux()}}var We=(n,t)=>Math.max(0,n.gear[t]??0);function hu(n){let t=Math.min(si.length-1,We(n,"home")),e=si[t],i=e.at,s=new Set(n.lux),r=(E,C)=>(w,M)=>{let[D,Y,z,X=0,J=1]=i[E];w.in([D,Y,z],X,()=>C(w,M),J)},[a,,o]=i.desk,c=In,l=(E,C,w=0)=>(M,D)=>{M.in([a+E[0],c+E[1],o+E[2]],w,()=>C(M,D))},h=We(n,"chair"),u=We(n,"monitor"),d=We(n,"pc"),p=We(n,"studio"),g=`${n.color}|${n.crest??""}`,x=[],m=(E,C,w,M)=>x.push({id:E,key:`${E}|${t}|${C}`,make:w,mute:M});m("home",`${n.color}|${n.emblem??""}`,(E,C)=>{e.build(E,C,e),r("emblem",(w,M)=>Kh(w,M))(E,C)}),m("chair",`${h}|${g}`,(E,C)=>{E.in([a,0,o],0,()=>{_0(E,h,C),E.in([-.3,0,1.12],-.62,()=>Wi(E,h,C))})});let f=.2;m("monitor",`${u}|${g}|${n.screen??""}`,l([-.04,0,f],(E,C)=>xr(E,u,C)));let T=x0[Math.min(4,h)];if(m("pc",`${d}|${h}|${n.color}`,(E,C)=>{E.in([a+T/2-.2,c,o+.3],0,()=>_r(E,d,C)),E.in([a-.08,c+(h===4?.01:0),o+.5],0,()=>Ls(E,d,C))}),m("controller",`${We(n,"controller")}|${n.color}`,l([.36,.002,.5],(E,C)=>Ds(E,We(n,"controller"),C),-.25)),m("net",`${We(n,"net")}|${h}|${n.color}`,l([-T/2+.17,0,We(n,"screen2")?.48:.2],(E,C)=>y0(E,We(n,"net"),C),.3)),We(n,"screen2")&&m("screen2",`${We(n,"screen2")}|${n.color}`,l([-.04,0,f],(E,C)=>v0(E,We(n,"screen2"),C))),p){let E=u===0?.47:.13+[0,.5,.58,.64,.68,.76][u]*.5625+(u>3?.075:.025);m("studio",`${p}|${u}|${n.color}`,(C,w)=>{l([-.04,0,f],()=>Xh(C,p,w,E))(C,w),C.in([a,0,o],0,()=>kh(C,p)),C.in([a,Math.min(e.h-.62,1.98),o+(e.proud??0)],0,()=>M0(C,p,w))})}We(n,"center")&&m("center",`${We(n,"center")}|${g}|${n.screen??""}`,(E,C)=>E.in([e.w/2+.3,0,-e.d/2],0,()=>N0(E,We(n,"center"),C))),s.has("poster")&&m("poster",`${g}|${n.ink??""}`,r("posters",T0)),s.has("lights")&&m("lights",`${n.color}|${p}`,(E,C)=>{E.in([0,e.h-.07,-e.d/2],0,()=>Mr(E,e.w-.1,C)),E.in([-e.w/2,e.h-.07,0],Math.PI/2,()=>Mr(E,e.d-.1,C)),E.in([a,c-.09,o+(e.proud??0)],0,()=>Mr(E,T-.2,C)),E.add(Me(e.w*1.1,2.2),C.halo(C.accent,.34),[0,e.h-.55,-e.d/2+.05]),E.add(Me(e.d*1.1,2.2),C.halo(C.accent,.3),[-e.w/2+.05,e.h-.55,0],Math.PI/2),E.add(Me(2.4,1.5),C.halo(C.accent,.5),[a,.62,o+.052+(e.proud??0)]),p<3&&E.in([0,0,e.proud??0],0,()=>r("neon",A0)(E,C))}),s.has("sofa")&&m("sofa",n.color,r("sofa",(E,C)=>R0(E,1.6,["#4f6fb8","#d08a3e","#3c7a72","#c9663e","#e6dac4","#e9e2d4"][t],C))),s.has("dog")&&m("dog",n.color,r("dog",C0)),s.has("arcade")&&m("arcade",n.color,r("arcade",P0)),s.has("gym")&&m("gym",n.color,r("gym",I0));let y={...lu,...n.titles},_=`${y.worlds},${y.majors},${y.regionals},${y.others}`;s.has("trophies")?m("trophies",_,r("trophies",L0)):y.worlds+y.majors+y.regionals+y.others&&m("trophies",`ledge${_}`,r("ledge",(E,C)=>jh(E,C.titles)));let U=e.front??0;s.has("spa")&&U&&m("spa",n.color,(E,C)=>{E.in([e.w/2-.72,-.1,e.d/2+U/2-.05],0,()=>S0(E,C))}),s.has("yacht")&&U&&m("yacht",n.color,(E,C)=>{E.in([-.06,0,e.d/2+U+.1],0,()=>E0(E,e.w+.12,C))}),s.has("jet")&&m("jet",n.color,(E,C)=>{E.in([e.w/2+.35,0,e.d/2-(U?.2:1)],0,()=>w0(E,C))});let I=(s.has("car")?1:0)+(s.has("sports")?1:0);if(I){let E=[-e.w/2-1.85,0,e.d/2-.35];m("home",`drive${I}`,C=>{C.in(E,0,()=>Jh(C,I))},!0),s.has("car")&&m("car","",C=>{C.in([E[0]+.05,0,E[2]+.875],.05,()=>D0(C))}),s.has("sports")&&m("sports",`${n.color}|${n.ink??""}`,(C,w)=>{C.in([E[0]+.05,0,E[2]+.875+1.75*(I-1)],-.04,()=>U0(C,w))})}return x}function uu(n){let t=si[Math.min(si.length-1,We(n,"home"))],[e,,i]=t.at.desk;return{...t.light,lamps:n.lux.includes("lights")?[...t.lamps,{at:[e+.1,1.35,i+.5],color:n.color,power:1.1,reach:2.8}]:t.lamps}}var ri=.66,_i=.54;function O0(n){let t=Bs.map(()=>({d:-1/0,p:new L})),e=new L;for(let i of n)i.updateWorldMatrix(!0,!0),i.traverse(s=>{if(!(s instanceof Ne)||s.material.userData.flat)return;let r=s.geometry.getAttribute("position");for(let a=0;a<r.count;a++){e.fromBufferAttribute(r,a).applyMatrix4(s.matrixWorld);for(let o=0;o<Bs.length;o++){let c=e.x*Bs[o].x+e.y*Bs[o].y+e.z*Bs[o].z;c>t[o].d&&(t[o].d=c,t[o].p.copy(e))}}});return t.filter(i=>i.d>-1/0).map(i=>i.p)}var Bs=Array.from({length:64},(n,t)=>{let e=1-2*(t+.5)/64,i=t*2.399963,s=Math.sqrt(1-e*e);return new L(Math.cos(i)*s,e,Math.sin(i)*s)});for(let n=0;n<16;n++){let[t,e]=[Math.cos(n*Math.PI/8),Math.sin(n*Math.PI/8)];Bs.push(new L(Math.cos(ri)*t-Math.sin(_i)*Math.sin(ri)*e,Math.cos(_i)*e,-Math.sin(ri)*t-Math.sin(_i)*Math.cos(ri)*e))}var dx=n=>Array.from({length:8},(t,e)=>new L(e&1?n.max.x:n.min.x,e&2?n.max.y:n.min.y,e&4?n.max.z:n.min.z));function $a(n,t,e,i,s){let r=new L(Math.sin(e)*Math.cos(i),Math.sin(i),Math.cos(e)*Math.cos(i)),a=new L(Math.cos(e),0,-Math.sin(e)),o=new L().crossVectors(r,a),c=Math.tan(n.camera.fov*Math.PI/360),l=new pn().setFromPoints(t).getCenter(new L),h=new L,u=20;for(let d=0;d<5;d++){let p=9,g=-9,x=9,m=-9;for(let f of t){h.copy(f).sub(l);let T=Math.max(.05,u-h.dot(r))*c,y=h.dot(a)/T/n.camera.aspect,_=h.dot(o)/T;y<p&&(p=y),y>g&&(g=y),_<x&&(x=_),_>m&&(m=_)}l.addScaledVector(a,(p+g)/2*u*c*n.camera.aspect).addScaledVector(o,(x+m)/2*u*c),u*=Math.max(g-p,m-x)/2*s}return{at:l,dist:u,az:e,el:i}}function du(n,t,e=[0,0]){let i=n.camera,s=new L(Math.sin(t.az)*Math.cos(t.el),Math.sin(t.el),Math.cos(t.az)*Math.cos(t.el)),r=Math.tan(i.fov*Math.PI/360)*t.dist,a=new L(Math.cos(t.az),0,-Math.sin(t.az)),o=new L().crossVectors(s,a),c=t.at.clone().addScaledVector(a,-e[0]*r*i.aspect).addScaledVector(o,-e[1]*r);i.position.copy(c).addScaledVector(s,t.dist),i.lookAt(c),i.near=Math.max(t.dist*.2,t.dist-14),i.far=t.dist+16}function fu(n,t,e){let i=$a(n,O0(t),ri,_i,1.08),s=$a(n,O0(e),ri,_i,1.08);if(s.dist<=i.dist*1.02)return s;let r=n.camera.aspect>1.5?2:1.2,a=Math.min(1,(i.dist*r-i.dist)/(s.dist-i.dist));return{at:i.at.clone().lerp(s.at,a),dist:i.dist+(s.dist-i.dist)*a,az:ri,el:_i}}var fx=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,px=n=>1+2.2*Math.pow(n-1,3)+1.2*Math.pow(n-1,2),B0=class{constructor(t,e){wt(this,"host",t);wt(this,"o",e);wt(this,"canvas",document.createElement("canvas"));wt(this,"stage");wt(this,"parts",new Map);wt(this,"state");wt(this,"home");wt(this,"view");wt(this,"all");wt(this,"from",null);wt(this,"to",null);wt(this,"since",0);wt(this,"spin",{az:0,el:0,goAz:0,goEl:0});wt(this,"shift",[0,0]);wt(this,"focused",null);wt(this,"pops",[]);wt(this,"raf",0);wt(this,"seen",!0);wt(this,"gone",!1);wt(this,"turn",0);wt(this,"hovered",null);wt(this,"sizes");wt(this,"eyes");wt(this,"drag",null);wt(this,"tick",t=>{this.raf=0,!(this.gone||!this.seen||!this.view)&&(this.step(t)&&this.stage.wake(),du(this.stage,{...this.view,az:this.view.az+this.spin.az,el:this.view.el+this.spin.el},this.focused?[0,0]:this.shift),(this.stage.frame()||this.to||this.pops.length)&&(this.raf=requestAnimationFrame(this.tick)))});this.state=e.state,this.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;outline:none",t.appendChild(this.canvas),this.stage=new Sr(this.canvas,e.quality??"full"),this.sizes=new ResizeObserver(()=>this.measure()),this.sizes.observe(t),this.eyes=new IntersectionObserver(i=>{this.seen=i[i.length-1].isIntersecting,this.seen&&this.wake()}),this.eyes.observe(t),e.interactive!==!1&&this.listen(),this.measure(),this.setState(e.state,!0).then(()=>e.onReady?.())}measure(){let t=this.host.getBoundingClientRect();if(!t.width||!t.height)return;let e=this.o.quality==="lite"?1.5:2;this.stage.resize(t.width,t.height,Math.min(this.o.maxDpr??e,window.devicePixelRatio||1)),this.home&&(this.frameAll(),this.look(this.focused,!0)),this.wake()}async setState(t,e=!1){let i=++this.turn,s=await z0(t);if(this.gone||i!==this.turn)return;let r=this.state;this.state=t;let a=si[Math.min(si.length-1,We(t,"home"))],o=this.home!==a;this.home=a,(e||r.color!==t.color)&&this.stage.setMirror(t.color),this.stage.setLight(uu(t));let c=hu(t),l=new Set(c.map(d=>d.key));for(let[d,p]of this.parts)l.has(d)||(this.stage.root.remove(p.group),Va(p.group),this.parts.delete(d));for(let d of c){if(this.parts.has(d.key))continue;let p=new Rs;d.make(p,s);let g=p.done();if(g.userData.id=d.mute?null:d.id,this.stage.root.add(g),this.parts.set(d.key,{part:d,group:g}),!e&&!o&&d.id!=="home"&&!this.o.reducedMotion){let x=new pn().setFromObject(g),m=x.getCenter(new L);m.y=x.min.y,this.pops.push({g,t0:performance.now(),c:m})}}let h=new pn().setFromObject(this.stage.root),u=h.getCenter(new L);this.stage.setBounds(u,h.getSize(new L).length()/2+.2),this.frameAll(),this.look(this.focused,e||o||!!this.o.reducedMotion),this.wake(!0)}frameAll(){let t=[...this.parts.values()].filter(e=>e.part.id==="home"&&!e.part.mute).map(e=>e.group);this.all=fu(this.stage,t,this.stage.root.children)}boxOf(t){let e=new pn;for(let{part:i,group:s}of this.parts.values())!i.mute&&(i.id===t||t==="desk"&&hx.includes(i.id))&&e.expandByObject(s);return e.isEmpty()?null:e}look(t,e=!1){let i=this.all,s=t&&t!=="home"?this.boxOf(t):null;if(s){let r=s.getSize(new L);s.expandByScalar(Math.max(0,.9-Math.max(r.x,r.y,r.z))/2),i=$a(this.stage,dx(s),ri-.1,_i-.08,t==="desk"?1.12:1.35)}e||!this.view?(this.view=i,this.from=this.to=null):(this.from={...this.view,at:this.view.at.clone()},this.to=i,this.since=performance.now())}focus(t){this.focused=t,this.home&&(this.look(t,!!this.o.reducedMotion),this.wake())}setShift(t,e){this.shift=[t,e],this.wake()}setQuality(t){t!==this.o.quality&&(this.o.quality=t,this.measure())}wake(t=!1){this.stage.wake(t),!this.raf&&!this.gone&&(this.raf=requestAnimationFrame(this.tick))}step(t){let e=!1;if(this.to&&this.from){let s=Math.min(1,(t-this.since)/850),r=fx(s);this.view={at:this.from.at.clone().lerp(this.to.at,r),dist:this.from.dist+(this.to.dist-this.from.dist)*r,az:this.from.az+(this.to.az-this.from.az)*r,el:this.from.el+(this.to.el-this.from.el)*r},s>=1&&(this.from=this.to=null),e=!0}let i=this.spin;return Math.abs(i.goAz-i.az)+Math.abs(i.goEl-i.el)>6e-4&&(i.az+=(i.goAz-i.az)*.16,i.el+=(i.goEl-i.el)*.16,e=!0),this.pops.length&&(this.pops=this.pops.filter(s=>{let r=Math.min(1,(t-s.t0)/520),a=Math.max(.001,px(r));return s.g.scale.setScalar(r>=1?1:a),s.g.position.copy(s.c).multiplyScalar(1-s.g.scale.x),r<1}),this.stage.wake(!0),e=!0),e}hit(t){let e=this.canvas.getBoundingClientRect(),i=new La;this.stage.camera.clearViewOffset(),i.setFromCamera(new st((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.stage.camera);for(let s of i.intersectObjects(this.stage.root.children,!0)){if(s.object.material.userData.flat)continue;let a=s.object;for(;a&&a.parent!==this.stage.root;)a=a.parent;return a&&a.userData.id&&a.userData.id!=="home"?a:null}return null}hover(t){t!==this.hovered&&(this.hovered=t,this.stage.marked=t,this.canvas.style.cursor=t?"pointer":"",this.o.onHover?.(t?t.userData.id:null),this.wake())}listen(){let t=this.canvas;t.addEventListener("pointerdown",i=>{this.drag={x:i.clientX,y:i.clientY,az:this.spin.goAz,el:this.spin.goEl,moved:!1}}),t.addEventListener("pointermove",i=>{let s=this.drag;if(!s){i.pointerType==="mouse"&&this.hover(this.hit(i));return}let r=i.clientX-s.x;if(!s.moved&&Math.abs(r)<5)return;s.moved||t.setPointerCapture(i.pointerId),s.moved=!0,this.hover(null);let a=(o,c)=>c*Math.tanh(o/c);this.spin.goAz=a(s.az-r*.005,.5),this.spin.goEl=a(s.el+(i.clientY-s.y)*.003,.2),this.wake()});let e=i=>{let s=this.drag;if(this.drag=null,!s||s.moved||i.type==="pointercancel")return;let r=this.hit(i);r&&this.o.onPick?.(r.userData.id)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("pointerleave",()=>!this.drag&&this.hover(null))}async still(t="image/webp"){for(;this.stage.frame(););return new Promise(e=>this.canvas.toBlob(e,t,.9))}dispose(){this.gone=!0,cancelAnimationFrame(this.raf),this.sizes.disconnect(),this.eyes.disconnect();for(let{group:t}of this.parts.values())Va(t);this.stage.dispose(),this.canvas.remove()}};function M_(n,t){return new B0(n,t)}var mx={key:{from:[.7,1.2,.9],color:"#fff0dc",power:2.9,size:.16},sky:{top:"#b9c6ff",side:"#a7b2ee",power:1.25},bounce:{color:"#ffe2c8",power:.55},env:1.15,exposure:1.1};function gx(n,t,e,i){switch(n){case"controller":return t<3?e.in([0,.1,0],[1.02,-.3,0],()=>Ds(e,t,i,!1)):e.in([0,0,0],-.3,()=>Ds(e,t,i)),{az:.2,el:.3};case"monitor":return xr(e,t,i),{az:.5,el:.26};case"pc":return _r(e,t,i),{az:.7,el:.3};case"net":return y0(e,t,i),{az:.5,el:.42};case"screen2":return v0(e,t,i),{az:.4,el:.24};case"chair":return _0(e,t,i),e.in([-.2,0,1.05],-2.5,()=>Wi(e,t,i)),{az:.6,el:.4};case"studio":return Wh(e,t,i),{az:.42,el:.16};case"center":return N0(e,t,i),{};case"home":return si[t].build(e,i,si[t]),{};case"poster":return T0(e,i),{az:.4,el:.12};case"lights":return e.add(Me(1.5,.9),R("#1d2654",.8),[.1,0,-.01]),A0(e,i),e.in([.1,.4,0],0,()=>Mr(e,1.4,i)),e.add(Me(1.5,1),i.halo(i.accent,.4),[.1,0,.02]),{az:.35,el:.1};case"sofa":return R0(e,1.6,"#4f6fb8",i),{};case"dog":return C0(e,i),{az:.55,el:.36};case"arcade":return P0(e,i),{az:.6,el:.28};case"gym":return I0(e,i),{el:.42};case"car":return D0(e),{az:.75,el:.3};case"sports":return U0(e,i),{az:.75,el:.3};case"trophies":return L0(e,{...i,titles:{worlds:2,majors:3,regionals:7,others:12}}),{az:.45,el:.16};case"spa":return S0(e,i),{el:.5};case"jet":return w0(e,i),{el:.42};case"yacht":return E0(e,5.4,i),{el:.36};case"cup":return Fs(e,["others","regionals","majors","worlds"][t]),{az:.4,el:.18}}return ru[n]?.(e,i)??{}}var wr=null,ou=Promise.resolve(),cu=0;async function pu(n,t,e,i,s,r){window.clearTimeout(cu),wr??(wr=new Sr(document.createElement("canvas"),"full"));let a=wr;a.resize(n,t,1),a.setMirror(s),a.setLight(i);let o=await e(a);du(a,o);for(let l=!0,h=0;l;h++)l=a.frame(),h%4===3&&await new Promise(u=>setTimeout(u));let c=await new Promise(l=>a.canvas.toBlob(l,r,.92));for(let l of[...a.root.children])a.root.remove(l),Va(l);return cu=window.setTimeout(()=>{wr?.dispose(),wr=null},15e3),c}var mu=n=>{let t=ou.then(n,n);return ou=t.catch(()=>{}),t};function gu(n,t){for(let i of t)n.root.add(i);let e=new pn().setFromObject(n.root);n.setBounds(e.getCenter(new L),e.getSize(new L).length()/2+.02)}function b_(n,t,e,i=e,s={}){return mu(async()=>{let r=s.color??"#2a63ff",a=await z0({gear:{},lux:[],color:r,ink:s.ink,crest:s.crest,screen:s.screen});return pu(e,i,async o=>{let c=new Rs,l=gx(n,t,c,a);return gu(o,[c.done()]),$a(o,O0(o.root.children),l.az??ri,l.el??_i,1.1)},mx,r,s.type??"image/webp")})}function S_(n,t,e,i="image/webp"){return mu(async()=>{let s=await z0(n);return pu(t,e,async r=>(gu(r,hu(n).map(a=>{let o=new Rs;return a.make(o,s),o.done()})),fu(r,r.root.children.slice(0,1),r.root.children)),uu(n),n.color,i)})}function w_(){Rh(),Dh(),dr.dispose()}export{M_ as createRoom,w_ as reset,S_ as still,b_ as thumb};
