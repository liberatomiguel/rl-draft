var Au=Object.defineProperty;var Ru=(n,e,t)=>e in n?Au(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var se=(n,e,t)=>Ru(n,typeof e!="symbol"?e+"":e,t);var Cu=0,dc=1,Pu=2;var gh=1,Lu=2,Yn=3,Nn=0,Gt=1,Ut=2,pn=0,as=1,us=2,pc=3,mc=4,Rn=5,Ci=100,Iu=101,Du=102,Uu=103,Nu=104,Fu=200,Qn=201,Ou=202,Bu=203,Qs=204,hn=205,Hu=206,ku=207,zu=208,Vu=209,Gu=210,Wu=211,Xu=212,qu=213,Zu=214,ua=0,fa=1,da=2,fs=3,pa=4,ma=5,ga=6,va=7,vh=0,Yu=1,$u=2,di=0,Ju=1,Ku=2,ju=3,Qu=4,Ll=5,ef=6,tf=7;var yh=300,ds=301,ps=302,ya=303,xa=304,lo=306,ms=1e3,Ii=1001,_a=1002,Sn=1003,nf=1004;var pr=1005;var cn=1006,Po=1007;var bn=1008;var En=1009,xh=1010,_h=1011,er=1012,Il=1013,Di=1014,Jn=1015,Oi=1016,Dl=1017,Ul=1018,gs=1020,bh=35902,Mh=1021,Sh=1022,Mn=1023,Eh=1024,Th=1025,ls=1026,vs=1027,wh=1028,Nl=1029,Ah=1030,Fl=1031;var Ol=1033,Or=33776,Br=33777,Hr=33778,kr=33779,ba=35840,Ma=35841,Sa=35842,Ea=35843,Ta=36196,wa=37492,Aa=37496,Ra=37808,Ca=37809,Pa=37810,La=37811,Ia=37812,Da=37813,Ua=37814,Na=37815,Fa=37816,Oa=37817,Ba=37818,Ha=37819,ka=37820,za=37821,zr=36492,Va=36494,Ga=36495,Rh=36283,Wa=36284,Xa=36285,qa=36286;var Vr=2300,Za=2301,Lo=2302,gc=2400,vc=2401,yc=2402;var sf=3200,rf=3201;var Ch=0,of=1,fi="",Ht="srgb",ws="srgb-linear",co="linear",mt="srgb";var qi=7680;var xc=519,af=512,lf=513,cf=514,Ph=515,hf=516,uf=517,ff=518,df=519,_c=35044;var bc="300 es",Kn=2e3,Gr=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Io=Math.PI/180,Ya=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function pf(n,e){return(n%e+e)%e}function Do(n,e,t){return(1-t)*n+t*e}function Vs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],b=s[1],M=s[4],x=s[7],P=s[2],w=s[5],R=s[8];return r[0]=o*v+a*b+l*P,r[3]=o*g+a*M+l*w,r[6]=o*p+a*x+l*R,r[1]=c*v+h*b+u*P,r[4]=c*g+h*M+u*w,r[7]=c*p+h*x+u*R,r[2]=f*v+d*b+m*P,r[5]=f*g+d*M+m*w,r[8]=f*p+d*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uo=new Ye;function Lh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){let n=Wr("canvas");return n.style.display="block",n}var Mc={};function Ys(n){n in Mc||(Mc[n]=!0,console.warn(n))}function gf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(n.r=jn(n.r),n.g=jn(n.g),n.b=jn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(n.r=cs(n.r),n.g=cs(n.g),n.b=cs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fi?co:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sc=[.64,.33,.3,.6,.15,.06],Ec=[.2126,.7152,.0722],Tc=[.3127,.329],wc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[ws]:{primaries:Sc,whitePoint:Tc,transfer:co,toXYZ:wc,fromXYZ:Ac,luminanceCoefficients:Ec,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:Sc,whitePoint:Tc,transfer:mt,toXYZ:wc,fromXYZ:Ac,luminanceCoefficients:Ec,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});var Zi,$a=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zi===void 0&&(Zi=Wr("canvas")),Zi.width=e.width,Zi.height=e.height;let i=Zi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jn(t[i]/255)*255):t[i]=jn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(No(s[o].image)):r.push(No(s[o]))}else r=No(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _f=0,un=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=cn,o=bn,a=Mn,l=En,c=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=lr(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=yh;un.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,P=(p+1)/2,w=(h+f)/4,R=(u+v)/4,U=(m+g)/4;return M>x&&M>P?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=R/i):x>P?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=U/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=U/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Xr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qr=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),w=Math.atan2(P,p*b);g=Math.sin(g*w)/P,a=Math.sin(a*w)/P}let x=a*b;if(l=l*g+f*x,c=c*g+d*x,h=h*g+m*x,u=u*g+v*x,g===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fo.copy(this).projectOnVector(e),this.sub(Fo)}reflect(e){return this.sub(Fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new A,Rc=new Fn,Tn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),gr.subVectors(this.max,Gs),Yi.subVectors(e.a,Gs),$i.subVectors(e.b,Gs),Ji.subVectors(e.c,Gs),oi.subVectors($i,Yi),ai.subVectors(Ji,$i),Mi.subVectors(Yi,Ji);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Mi.z,Mi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Mi.z,0,-Mi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Mi.y,Mi.x,0];return!Oo(t,Yi,$i,Ji,gr)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,Yi,$i,Ji,gr))?!1:(vr.crossVectors(oi,ai),t=[vr.x,vr.y,vr.z],Oo(t,Yi,$i,Ji,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gn=[new A,new A,new A,new A,new A,new A,new A,new A],yn=new A,mr=new Tn,Yi=new A,$i=new A,Ji=new A,oi=new A,ai=new A,Mi=new A,Gs=new A,gr=new A,vr=new A,Si=new A;function Oo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Si.fromArray(n,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bf=new Tn,Ws=new A,Bo=new A,tr=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ws,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Bo)),this.expandByPoint(Ws.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new A,Ho=new A,yr=new A,li=new A,ko=new A,xr=new A,zo=new A,ja=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ho.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Ho);let r=e.distanceTo(t)*.5,o=-this.direction.dot(yr),a=li.dot(this.direction),l=-li.dot(yr),c=li.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ho).addScaledVector(yr,f),d}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){ko.subVectors(t,e),xr.subVectors(i,e),zo.crossVectors(ko,xr);let o=this.direction.dot(zo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);let l=a*this.direction.dot(xr.crossVectors(li,xr));if(l<0)return null;let c=a*this.direction.dot(ko.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(zo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,v,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),o=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,Sf)}lookAt(e,t,i){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ci.crossVectors(i,an),ci.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ci.crossVectors(i,an)),ci.normalize(),_r.crossVectors(an,ci),s[0]=ci.x,s[4]=_r.x,s[8]=an.x,s[1]=ci.y,s[5]=_r.y,s[9]=an.y,s[2]=ci.z,s[6]=_r.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],b=i[3],M=i[7],x=i[11],P=i[15],w=s[0],R=s[4],U=s[8],E=s[12],S=s[1],C=s[5],z=s[9],k=s[13],W=s[2],Q=s[6],Z=s[10],re=s[14],G=s[3],pe=s[7],oe=s[11],we=s[15];return r[0]=o*w+a*S+l*W+c*G,r[4]=o*R+a*C+l*Q+c*pe,r[8]=o*U+a*z+l*Z+c*oe,r[12]=o*E+a*k+l*re+c*we,r[1]=h*w+u*S+f*W+d*G,r[5]=h*R+u*C+f*Q+d*pe,r[9]=h*U+u*z+f*Z+d*oe,r[13]=h*E+u*k+f*re+d*we,r[2]=m*w+v*S+g*W+p*G,r[6]=m*R+v*C+g*Q+p*pe,r[10]=m*U+v*z+g*Z+p*oe,r[14]=m*E+v*k+g*re+p*we,r[3]=b*w+M*S+x*W+P*G,r[7]=b*R+M*C+x*Q+P*pe,r[11]=b*U+M*z+x*Z+P*oe,r[15]=b*E+M*k+x*re+P*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],b=u*g*c-v*f*c+v*l*d-a*g*d-u*l*p+a*f*p,M=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,x=h*v*c-m*u*c+m*a*d-o*v*d-h*a*p+o*u*p,P=m*u*l-h*v*l-m*a*f+o*v*f+h*a*g-o*u*g,w=t*b+i*M+s*x+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=b*R,e[1]=(v*f*r-u*g*r-v*s*d+i*g*d+u*s*p-i*f*p)*R,e[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*p+i*l*p)*R,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*R,e[4]=M*R,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*R,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*R,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*R,e[8]=x*R,e[9]=(m*u*r-h*v*r-m*i*d+t*v*d+h*i*p-t*u*p)*R,e[10]=(o*v*r-m*a*r+m*i*c-t*v*c-o*i*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*R,e[12]=P*R,e[13]=(h*v*s-m*u*s+m*i*f-t*v*f-h*i*g+t*u*g)*R,e[14]=(m*a*s-o*v*s-m*i*l+t*v*l+o*i*g-t*a*g)*R,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,b=l*c,M=l*h,x=l*u,P=i.x,w=i.y,R=i.z;return s[0]=(1-(v+p))*P,s[1]=(d+x)*P,s[2]=(m-M)*P,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+M)*R,s[9]=(g-b)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);let c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Kn){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,m;if(a===Kn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Gr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Kn){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),f=(t+e)*c,d=(i+s)*h,m,v;if(a===Kn)m=(o+r)*u,v=-2*u;else if(a===Gr)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ki=new A,xn=new gt,Mf=new A(0,0,0),Sf=new A(1,1,1),ci=new A,_r=new A,an=new A,Cc=new gt,Pc=new Fn,On=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ef=0,Lc=new A,ji=new Fn,Xn=new gt,br=new A,Xs=new A,Tf=new A,wf=new Fn,Ic=new A(1,0,0),Dc=new A(0,1,0),Uc=new A(0,0,1),Nc={type:"added"},Af={type:"removed"},Qi={type:"childadded",child:null},Vo={type:"childremoved",child:null},jt=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new On,i=new Fn,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ye}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Ic,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(Uc,e)}translateOnAxis(e,t){return Lc.copy(e).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ic,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(Uc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?br.copy(e):br.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Xs,br,this.up):Xn.lookAt(br,Xs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Xn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};jt.DEFAULT_UP=new A(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new A,qn=new A,Go=new A,Zn=new A,es=new A,ts=new A,Fc=new A,Wo=new A,Xo=new A,qo=new A,Zo=new ct,Yo=new ct,$o=new ct,Pi=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),qn.subVectors(i,t),Go.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(qn),l=_n.dot(Go),c=qn.dot(qn),h=qn.dot(Go),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zo.setScalar(0),Yo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(e,t),Yo.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(Yo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),qn.subVectors(e,t),_n.cross(qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),_n.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,i),ts.subVectors(r,i),Wo.subVectors(e,i);let l=es.dot(Wo),c=ts.dot(Wo);if(l<=0&&c<=0)return t.copy(i);Xo.subVectors(e,s);let h=es.dot(Xo),u=ts.dot(Xo);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(es,o);qo.subVectors(e,r);let d=es.dot(qo),m=ts.dot(qo);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ts,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Fc.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Fc,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(i).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Jo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=pf(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Jo(o,r,e+1/3),this.g=Jo(o,r,e),this.b=Jo(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Ih[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return st.fromWorkingColorSpace(qt.copy(this),e),Math.round(kt(qt.r*255,0,255))*65536+Math.round(kt(qt.g*255,0,255))*256+Math.round(kt(qt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(qt.copy(this),t);let i=qt.r,s=qt.g,r=qt.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Ht){st.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,s=qt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Mr);let i=Do(hi.h,Mr.h,t),s=Do(hi.s,Mr.s,t),r=Do(hi.l,Mr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ue;Ue.NAMES=Ih;var Rf=0,Ui=class extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=lr(),this.name="",this.blending=as,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qs,this.blendDst=hn,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qs&&(i.blendSrc=this.blendSrc),this.blendDst!==hn&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mn=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new A,Sr=new ve,Rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_c,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Vs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_c&&(e.usage=this.usage),e}};var Yr=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $r=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cf=0,dn=new gt,Ko=new jt,ns=new A,ln=new Tn,qs=new Tn,Bt=new A,Ct=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lh(e)?$r:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(ln.min,qs.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,qs.max),ln.expandByPoint(Bt)):(ln.expandByPoint(qs.min),ln.expandByPoint(qs.max))}ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Bt.add(ns)),s=Math.max(s,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new A,l[U]=new A;let c=new A,h=new A,u=new A,f=new ve,d=new ve,m=new ve,v=new A,g=new A;function p(U,E,S){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[U].add(v),a[E].add(v),a[S].add(v),l[U].add(g),l[E].add(g),l[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,E=b.length;U<E;++U){let S=b[U],C=S.start,z=S.count;for(let k=C,W=C+z;k<W;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new A,x=new A,P=new A,w=new A;function R(U){P.fromBufferAttribute(s,U),w.copy(P);let E=a[U];M.copy(E),M.sub(P.multiplyScalar(P.dot(E))).normalize(),x.crossVectors(w,E);let C=x.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,C)}for(let U=0,E=b.length;U<E;++U){let S=b[U],C=S.start,z=S.count;for(let k=C,W=C+z;k<W;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=new gt,Ei=new ja,Er=new tr,Bc=new A,Tr=new A,wr=new A,Ar=new A,jo=new A,Rr=new A,Hc=new A,Cr=new A,je=class extends jt{constructor(e=new Ct,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(jo.fromBufferAttribute(u,e),o?Rr.addScaledVector(jo,h):Rr.addScaledVector(jo.sub(t),h))}t.add(Rr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Er.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Er,Bc)===null||Ei.origin.distanceToSquared(Bc)>(e.far-e.near)**2))&&(Oc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Oc),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,P=M;x<P;x+=3){let w=a.getX(x),R=a.getX(x+1),U=a.getX(x+2);s=Pr(this,p,e,i,c,h,u,w,R,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=a.getX(g),M=a.getX(g+1),x=a.getX(g+2);s=Pr(this,o,e,i,c,h,u,b,M,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=b,P=M;x<P;x+=3){let w=x,R=x+1,U=x+2;s=Pr(this,p,e,i,c,h,u,w,R,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=g,M=g+1,x=g+2;s=Pr(this,o,e,i,c,h,u,b,M,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Pf(n,e,t,i,s,r,o,a){let l;if(e.side===Gt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Nn,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Cr);return c<t.near||c>t.far?null:{distance:c,point:Cr.clone(),object:n}}function Pr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Tr),n.getVertexPosition(l,wr),n.getVertexPosition(c,Ar);let h=Pf(n,e,t,i,Tr,wr,Ar,Hc);if(h){let u=new A;Pi.getBarycoord(Hc,Tr,wr,Ar,u),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,u,new ve)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,u,new ve)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new A,materialIndex:0};Pi.getNormal(Tr,wr,Ar,f.normal),h.face=f,h.barycoord=u}return h}var Bn=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(v,g,p,b,M,x,P,w,R,U,E){let S=x/R,C=P/U,z=x/2,k=P/2,W=w/2,Q=R+1,Z=U+1,re=0,G=0,pe=new A;for(let oe=0;oe<Z;oe++){let we=oe*C-k;for(let $e=0;$e<Q;$e++){let ut=$e*S-z;pe[v]=ut*b,pe[g]=we*M,pe[p]=W,c.push(pe.x,pe.y,pe.z),pe[v]=0,pe[g]=0,pe[p]=w>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push($e/R),u.push(1-oe/U),re+=1}}for(let oe=0;oe<U;oe++)for(let we=0;we<R;we++){let $e=f+we+Q*oe,ut=f+we+Q*(oe+1),X=f+(we+1)+Q*(oe+1),ie=f+(we+1)+Q*oe;l.push($e,ut,ie),l.push(ut,X,ie),G+=6}a.addGroup(d,G,E),d+=G,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Kt(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let s in i)e[s]=i[s]}return e}function Lf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var If={clone:ys,merge:Kt},Df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Df,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Lf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xs=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new A,kc=new ve,zc=new ve,Dt=class extends xs{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,kc,zc),t.subVectors(zc,kc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,ss=1,Qa=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(is,ss,e,t);s.layers=this.layers,this.add(s);let r=new Dt(is,ss,e,t);r.layers=this.layers,this.add(r);let o=new Dt(is,ss,e,t);o.layers=this.layers,this.add(o);let a=new Dt(is,ss,e,t);a.layers=this.layers,this.add(a);let l=new Dt(is,ss,e,t);l.layers=this.layers,this.add(l);let c=new Dt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Jr=class extends un{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gt,blending:pn});r.uniforms.tEquirect.value=t;let o=new je(s,r),a=t.minFilter;return t.minFilter===bn&&(t.minFilter=cn),new Qa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Qo=new A,Nf=new A,Ff=new Ye,$n=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qo.subVectors(i,t).cross(Nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Qo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ff.getNormalMatrix(e),s=this.coplanarPoint(Qo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new tr,Lr=new A,nr=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],b=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,g-d,x-p).normalize(),i[1].setComponents(l+r,f+c,g+d,x+p).normalize(),i[2].setComponents(l+o,f+h,g+m,x+b).normalize(),i[3].setComponents(l-o,f-h,g-m,x-b).normalize(),i[4].setComponents(l-a,f-u,g-v,x-M).normalize(),t===Kn)i[5].setComponents(l+a,f+u,g+v,x+M).normalize();else if(t===Gr)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Of(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zt=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let M=0;M<c;M++){let x=M*u-r;m.push(x,-b,0),v.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let M=b+c*p,x=b+c*(p+1),P=b+1+c*(p+1),w=b+1+c*p;d.push(M,x,w),d.push(x,P,w)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ad=`#define PI 3.141592653589793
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
} // validated`,ld=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cd=`vec3 transformedNormal = objectNormal;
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
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gd=`#ifdef USE_ENVMAP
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
#endif`,vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cd=`uniform bool receiveShadow;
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
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nd=`PhysicalMaterial material;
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
#endif`,Fd=`struct PhysicalMaterial {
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
}`,Od=`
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zd=`#if defined( USE_POINTS_UV )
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
#endif`,Yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,ep=`#define LAMBERT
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
}`,tp=`#define MATCAP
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
}`,np=`#define MATCAP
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
}`,ip=`#define NORMAL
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
}`,sp=`#define NORMAL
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
}`,rp=`#define PHONG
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
}`,op=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,lp=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,hp=`#define TOON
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
}`,up=`uniform float size;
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,pp=`uniform vec3 color;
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
}`,mp=`uniform float rotation;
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
}`,gp=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Bf,alphahash_pars_fragment:Hf,alphamap_fragment:kf,alphamap_pars_fragment:zf,alphatest_fragment:Vf,alphatest_pars_fragment:Gf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Zf,begin_vertex:Yf,beginnormal_vertex:$f,bsdfs:Jf,iridescence_fragment:Kf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:ed,clipping_planes_pars_vertex:td,clipping_planes_vertex:nd,color_fragment:id,color_pars_fragment:sd,color_pars_vertex:rd,color_vertex:od,common:ad,cube_uv_reflection_fragment:ld,defaultnormal_vertex:cd,displacementmap_pars_vertex:hd,displacementmap_vertex:ud,emissivemap_fragment:fd,emissivemap_pars_fragment:dd,colorspace_fragment:pd,colorspace_pars_fragment:md,envmap_fragment:gd,envmap_common_pars_fragment:vd,envmap_pars_fragment:yd,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Pd,envmap_vertex:_d,fog_vertex:bd,fog_pars_vertex:Md,fog_fragment:Sd,fog_pars_fragment:Ed,gradientmap_pars_fragment:Td,lightmap_pars_fragment:wd,lights_lambert_fragment:Ad,lights_lambert_pars_fragment:Rd,lights_pars_begin:Cd,lights_toon_fragment:Ld,lights_toon_pars_fragment:Id,lights_phong_fragment:Dd,lights_phong_pars_fragment:Ud,lights_physical_fragment:Nd,lights_physical_pars_fragment:Fd,lights_fragment_begin:Od,lights_fragment_maps:Bd,lights_fragment_end:Hd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:zd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Gd,map_fragment:Wd,map_pars_fragment:Xd,map_particle_fragment:qd,map_particle_pars_fragment:Zd,metalnessmap_fragment:Yd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Jd,morphcolor_vertex:Kd,morphnormal_vertex:jd,morphtarget_pars_vertex:Qd,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:l0,clearcoat_pars_fragment:c0,iridescence_pars_fragment:h0,opaque_fragment:u0,packing:f0,premultiplied_alpha_fragment:d0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:_0,shadowmap_vertex:b0,shadowmask_pars_fragment:M0,skinbase_vertex:S0,skinning_pars_vertex:E0,skinning_vertex:T0,skinnormal_vertex:w0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:I0,uv_pars_fragment:D0,uv_pars_vertex:U0,uv_vertex:N0,worldpos_vertex:F0,background_vert:O0,background_frag:B0,backgroundCube_vert:H0,backgroundCube_frag:k0,cube_vert:z0,cube_frag:V0,depth_vert:G0,depth_frag:W0,distanceRGBA_vert:X0,distanceRGBA_frag:q0,equirect_vert:Z0,equirect_frag:Y0,linedashed_vert:$0,linedashed_frag:J0,meshbasic_vert:K0,meshbasic_frag:j0,meshlambert_vert:Q0,meshlambert_frag:ep,meshmatcap_vert:tp,meshmatcap_frag:np,meshnormal_vert:ip,meshnormal_frag:sp,meshphong_vert:rp,meshphong_frag:op,meshphysical_vert:ap,meshphysical_frag:lp,meshtoon_vert:cp,meshtoon_frag:hp,points_vert:up,points_frag:fp,shadow_vert:dp,shadow_frag:pp,sprite_vert:mp,sprite_frag:gp},de={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Un={basic:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Kt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Kt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Kt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Kt([de.points,de.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Kt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Kt([de.common,de.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Kt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Kt([de.sprite,de.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Kt([de.common,de.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Kt([de.lights,de.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Un.physical={uniforms:Kt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Ir={r:0,b:0,g:0},wi=new On,vp=new gt;function yp(n,e,t,i,s,r,o){let a=new Ue(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function v(b){let M=!1,x=m(b);x===null?p(a,l):x&&x.isColor&&(p(x,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,M){let x=m(M);x&&(x.isCubeTexture||x.mapping===lo)?(h===void 0&&(h=new je(new Bn(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:ys(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(M.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(wi)),h.material.toneMapped=st.getTransfer(x.colorSpace)!==mt,(u!==x||f!==x.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new je(new Zt(2,2),new xt({name:"BackgroundMaterial",uniforms:ys(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(Ir,Dh(n)),i.buffers.color.setClear(Ir.r,Ir.g,Ir.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:g}}function xp(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,C,z,k,W){let Q=!1,Z=u(k,z,C);r!==Z&&(r=Z,c(r.object)),Q=d(S,k,z,W),Q&&m(S,k,z,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,x(S,C,z,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,C,z){let k=z.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let Q=W[C.id];Q===void 0&&(Q={},W[C.id]=Q);let Z=Q[k];return Z===void 0&&(Z=f(l()),Q[k]=Z),Z}function f(S){let C=[],z=[],k=[];for(let W=0;W<t;W++)C[W]=0,z[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,C,z,k){let W=r.attributes,Q=C.attributes,Z=0,re=z.getAttributes();for(let G in re)if(re[G].location>=0){let oe=W[G],we=Q[G];if(we===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(we=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(we=S.instanceColor)),oe===void 0||oe.attribute!==we||we&&oe.data!==we.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function m(S,C,z,k){let W={},Q=C.attributes,Z=0,re=z.getAttributes();for(let G in re)if(re[G].location>=0){let oe=Q[G];oe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor));let we={};we.attribute=oe,oe&&oe.data&&(we.data=oe.data),W[G]=we,Z++}r.attributes=W,r.attributesNum=Z,r.index=k}function v(){let S=r.newAttributes;for(let C=0,z=S.length;C<z;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){let z=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;z[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),W[S]!==C&&(n.vertexAttribDivisor(S,C),W[S]=C)}function b(){let S=r.newAttributes,C=r.enabledAttributes;for(let z=0,k=C.length;z<k;z++)C[z]!==S[z]&&(n.disableVertexAttribArray(z),C[z]=0)}function M(S,C,z,k,W,Q,Z){Z===!0?n.vertexAttribIPointer(S,C,z,W,Q):n.vertexAttribPointer(S,C,z,k,W,Q)}function x(S,C,z,k){v();let W=k.attributes,Q=z.getAttributes(),Z=C.defaultAttributeValues;for(let re in Q){let G=Q[re];if(G.location>=0){let pe=W[re];if(pe===void 0&&(re==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),re==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),pe!==void 0){let oe=pe.normalized,we=pe.itemSize,$e=e.get(pe);if($e===void 0)continue;let ut=$e.buffer,X=$e.type,ie=$e.bytesPerElement,Re=X===n.INT||X===n.UNSIGNED_INT||pe.gpuType===Il;if(pe.isInterleavedBufferAttribute){let me=pe.data,Ae=me.stride,Ie=pe.offset;if(me.isInstancedInterleavedBuffer){for(let Je=0;Je<G.locationSize;Je++)p(G.location+Je,me.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Je=0;Je<G.locationSize;Je++)g(G.location+Je);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Je=0;Je<G.locationSize;Je++)M(G.location+Je,we/G.locationSize,X,oe,Ae*ie,(Ie+we/G.locationSize*Je)*ie,Re)}else{if(pe.isInstancedBufferAttribute){for(let me=0;me<G.locationSize;me++)p(G.location+me,pe.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let me=0;me<G.locationSize;me++)g(G.location+me);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let me=0;me<G.locationSize;me++)M(G.location+me,we/G.locationSize,X,oe,we*ie,we/G.locationSize*me*ie,Re)}}else if(Z!==void 0){let oe=Z[re];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(G.location,oe);break;case 3:n.vertexAttrib3fv(G.location,oe);break;case 4:n.vertexAttrib4fv(G.location,oe);break;default:n.vertexAttrib1fv(G.location,oe)}}}}b()}function P(){U();for(let S in i){let C=i[S];for(let z in C){let k=C[z];for(let W in k)h(k[W].object),delete k[W];delete C[z]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let z in C){let k=C[z];for(let W in k)h(k[W].object),delete k[W];delete C[z]}delete i[S.id]}function R(S){for(let C in i){let z=i[C];if(z[S.id]===void 0)continue;let k=z[S.id];for(let W in k)h(k[W].object),delete k[W];delete z[S.id]}}function U(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function _p(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Mn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let U=R===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==En&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!U)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:P,maxSamples:w}}function Mp(n){let e=this,t=null,i=0,s=!1,r=!1,o=new $n,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,M=b*4,x=p.clippingState||null;l.value=x,x=h(m,f,M,d);for(let P=0;P!==M;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Sp(n){let e=new WeakMap;function t(o,a){return a===ya?o.mapping=ds:a===xa&&(o.mapping=ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ya||a===xa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _s=class extends xs{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},os=4,Vc=[.125,.215,.35,.446,.526,.582],Li=20,ea=new _s,Gc=new Ue,ta=null,na=0,ia=0,sa=!1,Ri=(1+Math.sqrt(5))/2,rs=1/Ri,Wc=[new A(-Ri,rs,0),new A(Ri,rs,0),new A(-rs,0,Ri),new A(rs,0,Ri),new A(0,Ri,-rs),new A(0,Ri,rs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],bs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ta=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ta,na,ia),this._renderer.xr.enabled=sa,e.scissorTest=!1,Dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ta=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Oi,format:Mn,colorSpace:ws,depthBuffer:!1},s=Xc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ep(r)),this._blurMaterial=Tp(r,e,t)}return s}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,ea)}_sceneToCubeUV(e,t,i,s){let a=new Dt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gc),h.toneMapping=di,h.autoClear=!1;let d=new mn({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new je(new Bn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(Gc),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;Dr(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ds||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Dr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ea)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wc[(s-r-1)%Wc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Li-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);let p=[],b=0;for(let R=0;R<Li;++R){let U=R/v,E=Math.exp(-U*U/2);p.push(E),R===0?b+=E:R<g&&(b+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-i;let x=this._sizeLods[s],P=3*x*(s>M-os?s-M+os:0),w=4*(this._cubeSize-x);Dr(t,P,w,3*x,2*x),l.setRenderTarget(t),l.render(u,ea)}};function Ep(n){let e=[],t=[],i=[],s=n,r=n-os+1+Vc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-os?l=Vc[o-n+os-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),M=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,U=w>2?0:-1,E=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];b.set(E,v*m*w),M.set(f,g*m*w);let S=[w,w,w,w,w,w];x.set(S,p*m*w)}let P=new Ct;P.setAttribute("position",new Rt(b,v)),P.setAttribute("uv",new Rt(M,g)),P.setAttribute("faceIndex",new Rt(x,p)),e.push(P),s>os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xc(n,e,t){let i=new nn(n,e,t);return i.texture.mapping=lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Tp(n,e,t){let i=new Float32Array(Li),s=new A(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function qc(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:pn,depthTest:!1,depthWrite:!1})}function Zc(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pn,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function wp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ya||l===xa,h=l===ds||l===ps;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new bs(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new bs(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ap(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Rp(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){let P=b[M+0],w=b[M+1],R=b[M+2];f.push(P,w,w,R,R,P)}}else if(m!==void 0){let b=m.array;v=m.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let P=M+0,w=M+1,R=M+2;f.push(P,w,w,R,R,P)}}else return;let g=new(Lh(f)?$r:Yr)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Cp(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Pp(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lp(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*P*4*u),R=new qr(w,x,P,u);R.type=Jn,R.needsUpdate=!0;let U=M*4;for(let S=0;S<u;S++){let C=g[S],z=p[S],k=b[S],W=x*P*4*S;for(let Q=0;Q<C.count;Q++){let Z=Q*U;d===!0&&(s.fromBufferAttribute(C,Q),w[W+Z+0]=s.x,w[W+Z+1]=s.y,w[W+Z+2]=s.z,w[W+Z+3]=0),m===!0&&(s.fromBufferAttribute(z,Q),w[W+Z+4]=s.x,w[W+Z+5]=s.y,w[W+Z+6]=s.z,w[W+Z+7]=0),v===!0&&(s.fromBufferAttribute(k,Q),w[W+Z+8]=s.x,w[W+Z+9]=s.y,w[W+Z+10]=s.z,w[W+Z+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ve(x,P)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ip(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Kr=class extends un{constructor(e,t,i,s,r,o,a,l,c,h=ls){if(h!==ls&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ls&&(i=Di),i===void 0&&h===vs&&(i=gs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nh=new un,Yc=new Kr(1,1),Fh=new qr,Oh=new Ka,Bh=new Jr,$c=[],Jc=[],Kc=new Float32Array(16),jc=new Float32Array(9),Qc=new Float32Array(4);function As(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=$c[s];if(r===void 0&&(r=new Float32Array(s),$c[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ho(n,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Up(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function Np(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function Fp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function Op(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Qc.set(i),n.uniformMatrix2fv(this.addr,!1,Qc),Ot(t,i)}}function Bp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;jc.set(i),n.uniformMatrix3fv(this.addr,!1,jc),Ot(t,i)}}function Hp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Kc.set(i),n.uniformMatrix4fv(this.addr,!1,Kc),Ot(t,i)}}function kp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function Vp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function Gp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function Wp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function Zp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function Yp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Yc.compareFunction=Ph,r=Yc):r=Nh,t.setTexture2D(e||r,s)}function $p(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Oh,s)}function Jp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bh,s)}function Kp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fh,s)}function jp(n){switch(n){case 5126:return Dp;case 35664:return Up;case 35665:return Np;case 35666:return Fp;case 35674:return Op;case 35675:return Bp;case 35676:return Hp;case 5124:case 35670:return kp;case 35667:case 35671:return zp;case 35668:case 35672:return Vp;case 35669:case 35673:return Gp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Kp}}function Qp(n,e){n.uniform1fv(this.addr,e)}function em(n,e){let t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function tm(n,e){let t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function nm(n,e){let t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function im(n,e){let t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sm(n,e){let t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rm(n,e){let t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function om(n,e){n.uniform1iv(this.addr,e)}function am(n,e){n.uniform2iv(this.addr,e)}function lm(n,e){n.uniform3iv(this.addr,e)}function cm(n,e){n.uniform4iv(this.addr,e)}function hm(n,e){n.uniform1uiv(this.addr,e)}function um(n,e){n.uniform2uiv(this.addr,e)}function fm(n,e){n.uniform3uiv(this.addr,e)}function dm(n,e){n.uniform4uiv(this.addr,e)}function pm(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Nh,r[o])}function mm(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Oh,r[o])}function gm(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bh,r[o])}function vm(n,e,t){let i=this.cache,s=e.length,r=ho(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fh,r[o])}function ym(n){switch(n){case 5126:return Qp;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return fm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return vm}}var tl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jp(t.type)}},nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ym(t.type)}},il=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ra=/(\w+)(\])?(\[|\.)?/g;function eh(n,e){n.seq.push(e),n.map[e.id]=e}function xm(n,e,t){let i=n.name,s=i.length;for(ra.lastIndex=0;;){let r=ra.exec(i),o=ra.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){eh(t,c===void 0?new tl(a,n,e):new nl(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new il(a),eh(t,u)),t=u}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);xm(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function th(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _m=37297,bm=0;function Mm(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var nh=new Ye;function Sm(n){st._getMatrix(nh,st.workingColorSpace,n);let e=`mat3( ${nh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ih(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mm(n.getShaderSource(e),o)}else return s}function Em(n,e){let t=Sm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tm(n,e){let t;switch(e){case Ju:t="Linear";break;case Ku:t="Reinhard";break;case ju:t="Cineon";break;case Qu:t="ACESFilmic";break;case ef:t="AgX";break;case tf:t="Neutral";break;case Ll:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ur=new A;function wm(){st.getLuminanceCoefficients(Ur);let n=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Rm(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cm(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $s(n){return n!==""}function sh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(n){return n.replace(Pm,Im)}var Lm=new Map;function Im(n,e){let t=qe[e];if(t===void 0){let i=Lm.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sl(t)}var Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(n){return n.replace(Dm,Um)}function Um(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Nm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Om(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ps&&(e="ENVMAP_MODE_REFRACTION"),e}function Bm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vh:e="ENVMAP_BLENDING_MULTIPLY";break;case Yu:e="ENVMAP_BLENDING_MIX";break;case $u:e="ENVMAP_BLENDING_ADD";break}return e}function Hm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function km(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nm(t),c=Fm(t),h=Om(t),u=Bm(t),f=Hm(t),d=Am(t),m=Rm(r),v=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($s).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($s).join(`
`),p.length>0&&(p+=`
`)):(g=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),p=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?qe.tonemapping_pars_fragment:"",t.toneMapping!==di?Tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Em("linearToOutputTexel",t.outputColorSpace),wm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=sl(o),o=sh(o,t),o=rh(o,t),a=sl(a),a=sh(a,t),a=rh(a,t),o=oh(o),a=oh(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+o,x=b+p+a,P=th(s,s.VERTEX_SHADER,M),w=th(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(w).trim(),Q=!0,Z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,P,w);else{let re=ih(s,P,"vertex"),G=ih(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+re+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||W==="")&&(Z=!1);Z&&(C.diagnostics={runnable:Q,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(P),s.deleteShader(w),U=new hs(s,v),E=Cm(s,v)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,_m)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=w,this}var zm=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ol(e),t.set(e,i)),i}},ol=class{constructor(e){this.id=zm++,this.code=e,this.usedTimes=0}};function Vm(n,e,t,i,s,r,o){let a=new Zr,l=new rl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,C,z,k){let W=z.fog,Q=k.geometry,Z=E.isMeshStandardMaterial?z.environment:null,re=(E.isMeshStandardMaterial?t:e).get(E.envMap||Z),G=re&&re.mapping===lo?re.image.height:null,pe=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let oe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,we=oe!==void 0?oe.length:0,$e=0;Q.morphAttributes.position!==void 0&&($e=1),Q.morphAttributes.normal!==void 0&&($e=2),Q.morphAttributes.color!==void 0&&($e=3);let ut,X,ie,Re;if(pe){let Xe=Un[pe];ut=Xe.vertexShader,X=Xe.fragmentShader}else ut=E.vertexShader,X=E.fragmentShader,l.update(E),ie=l.getVertexShaderID(E),Re=l.getFragmentShaderID(E);let me=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ie=k.isInstancedMesh===!0,Je=k.isBatchedMesh===!0,ot=!!E.map,Ve=!!E.matcap,lt=!!re,N=!!E.aoMap,Jt=!!E.lightMap,_e=!!E.bumpMap,Oe=!!E.normalMap,De=!!E.displacementMap,it=!!E.emissiveMap,Ce=!!E.metalnessMap,T=!!E.roughnessMap,y=E.anisotropy>0,F=E.clearcoat>0,K=E.dispersion>0,ee=E.iridescence>0,Y=E.sheen>0,Ee=E.transmission>0,le=y&&!!E.anisotropyMap,ye=F&&!!E.clearcoatMap,Qe=F&&!!E.clearcoatNormalMap,ne=F&&!!E.clearcoatRoughnessMap,be=ee&&!!E.iridescenceMap,Fe=ee&&!!E.iridescenceThicknessMap,He=Y&&!!E.sheenColorMap,Me=Y&&!!E.sheenRoughnessMap,et=!!E.specularMap,ke=!!E.specularColorMap,ft=!!E.specularIntensityMap,D=Ee&&!!E.transmissionMap,fe=Ee&&!!E.thicknessMap,V=!!E.gradientMap,j=!!E.alphaMap,he=E.alphaTest>0,ue=!!E.alphaHash,ze=!!E.extensions,_t=di;E.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_t=n.toneMapping);let It={shaderID:pe,shaderType:E.type,shaderName:E.name,vertexShader:ut,fragmentShader:X,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:Re,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Je,batchingColor:Je&&k._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&k.instanceColor!==null,instancingMorph:Ie&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ws,alphaToCoverage:!!E.alphaToCoverage,map:ot,matcap:Ve,envMap:lt,envMapMode:lt&&re.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:Jt,bumpMap:_e,normalMap:Oe,displacementMap:f&&De,emissiveMap:it,normalMapObjectSpace:Oe&&E.normalMapType===of,normalMapTangentSpace:Oe&&E.normalMapType===Ch,metalnessMap:Ce,roughnessMap:T,anisotropy:y,anisotropyMap:le,clearcoat:F,clearcoatMap:ye,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ne,dispersion:K,iridescence:ee,iridescenceMap:be,iridescenceThicknessMap:Fe,sheen:Y,sheenColorMap:He,sheenRoughnessMap:Me,specularMap:et,specularColorMap:ke,specularIntensityMap:ft,transmission:Ee,transmissionMap:D,thicknessMap:fe,gradientMap:V,opaque:E.transparent===!1&&E.blending===as&&E.alphaToCoverage===!1,alphaMap:j,alphaTest:he,alphaHash:ue,combine:E.combine,mapUv:ot&&v(E.map.channel),aoMapUv:N&&v(E.aoMap.channel),lightMapUv:Jt&&v(E.lightMap.channel),bumpMapUv:_e&&v(E.bumpMap.channel),normalMapUv:Oe&&v(E.normalMap.channel),displacementMapUv:De&&v(E.displacementMap.channel),emissiveMapUv:it&&v(E.emissiveMap.channel),metalnessMapUv:Ce&&v(E.metalnessMap.channel),roughnessMapUv:T&&v(E.roughnessMap.channel),anisotropyMapUv:le&&v(E.anisotropyMap.channel),clearcoatMapUv:ye&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:He&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(E.sheenRoughnessMap.channel),specularMapUv:et&&v(E.specularMap.channel),specularColorMapUv:ke&&v(E.specularColorMap.channel),specularIntensityMapUv:ft&&v(E.specularIntensityMap.channel),transmissionMapUv:D&&v(E.transmissionMap.channel),thicknessMapUv:fe&&v(E.thicknessMap.channel),alphaMapUv:j&&v(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Oe||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(ot||j),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ae,skinning:k.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:$e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:ot&&E.map.isVideoTexture===!0&&st.getTransfer(E.map.colorSpace)===mt,decodeVideoTextureEmissive:it&&E.emissiveMap.isVideoTexture===!0&&st.getTransfer(E.emissiveMap.colorSpace)===mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ut,flipSided:E.side===Gt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ze&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&E.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)S.push(C),S.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(b(S,E),M(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function b(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let S=m[E.type],C;if(S){let z=Un[S];C=If.clone(z.uniforms)}else C=E.uniforms;return C}function P(E,S){let C;for(let z=0,k=h.length;z<k;z++){let W=h[z];if(W.cacheKey===S){C=W,++C.usedTimes;break}}return C===void 0&&(C=new km(n,S,E,r),h.push(C)),C}function w(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:U}}function Gm(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Wm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ch(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,m,v,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Wm),i.length>1&&i.sort(f||lh),s.length>1&&s.sort(f||lh)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xm(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ch,n.set(i,[o])):s>=r.length?(o=new ch,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ue};break;case"SpotLight":t={position:new A,direction:new A,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function Zm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ym=0;function $m(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Jm(n){let e=new qm,t=Zm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new gt,o=new gt;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,M=0,x=0,P=0,w=0,R=0;c.sort($m);for(let E=0,S=c.length;E<S;E++){let C=c[E],z=C.color,k=C.intensity,W=C.distance,Q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(C.sh.coefficients[Z],k);R++}else if(C.isDirectionalLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let re=C.shadow,G=t.get(C);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=Z,d++}else if(C.isSpotLight){let Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(z).multiplyScalar(k),Z.distance=W,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,i.spot[v]=Z;let re=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,re.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[v]=re.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=Q,x++}v++}else if(C.isRectAreaLight){let Z=e.get(C);Z.color.copy(z).multiplyScalar(k),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=Z,g++}else if(C.isPointLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let re=C.shadow,G=t.get(C);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,G.shadowCameraNear=re.camera.near,G.shadowCameraFar=re.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(k),Z.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[p]=Z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==d||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==b||U.numPointShadows!==M||U.numSpotShadows!==x||U.numSpotMaps!==P||U.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,U.directionalLength=d,U.pointLength=m,U.spotLength=v,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=b,U.numPointShadows=M,U.numSpotShadows=x,U.numSpotMaps=P,U.numLightProbes=R,i.version=Ym++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(M.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function hh(n){let e=new Jm(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Km(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hh(n),e.set(s,[a])):r>=o.length?(a=new hh(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var al=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`;function eg(n,e,t){let i=new nr,s=new ve,r=new ve,o=new ct,a=new al({depthPacking:rf}),l=new ll,c={},h=t.maxTextureSize,u={[Nn]:Gt,[Gt]:Nn,[Ut]:Ut},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:jm,fragmentShader:Qm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new je(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gh;let p=this.type;this.render=function(w,R,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),z=n.state;z.setBlending(pn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==Yn&&this.type===Yn,W=p===Yn&&this.type!==Yn;for(let Q=0,Z=w.length;Q<Z;Q++){let re=w[Q],G=re.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let pe=G.getFrameExtents();if(s.multiply(pe),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,G.mapSize.y=r.y)),G.map===null||k===!0||W===!0){let we=this.type!==Yn?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new nn(s.x,s.y,we),G.map.texture.name=re.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let oe=G.getViewportCount();for(let we=0;we<oe;we++){let $e=G.getViewport(we);o.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),z.viewport(o),G.updateMatrices(re,we),i=G.getFrustum(),x(R,U,G.camera,re,this.type)}G.isPointLightShadow!==!0&&this.type===Yn&&b(G,U),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,S,C)};function b(w,R){let U=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new nn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,U,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,U,d,v,null)}function M(w,R,U,E){let S=null,C=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=U.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=S.uuid,k=R.uuid,W=c[z];W===void 0&&(W={},c[z]=W);let Q=W[k];Q===void 0&&(Q=S.clone(),W[k]=Q,R.addEventListener("dispose",P)),S=Q}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Yn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=n.properties.get(S);z.light=U}return S}function x(w,R,U,E,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Yn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let k=e.update(w),W=w.material;if(Array.isArray(W)){let Q=k.groups;for(let Z=0,re=Q.length;Z<re;Z++){let G=Q[Z],pe=W[G.materialIndex];if(pe&&pe.visible){let oe=M(w,pe,E,S);w.onBeforeShadow(n,w,R,U,k,oe,G),n.renderBufferDirect(U,null,k,oe,w,G),w.onAfterShadow(n,w,R,U,k,oe,G)}}}else if(W.visible){let Q=M(w,W,E,S);w.onBeforeShadow(n,w,R,U,k,Q,null),n.renderBufferDirect(U,null,k,Q,w,null),w.onAfterShadow(n,w,R,U,k,Q,null)}}let z=w.children;for(let k=0,W=z.length;k<W;k++)x(z[k],R,U,E,S)}function P(w){w.target.removeEventListener("dispose",P);for(let U in c){let E=c[U],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var tg={[ua]:fa,[da]:ga,[pa]:va,[fs]:ma,[fa]:ua,[ga]:da,[va]:pa,[ma]:fs};function ng(n,e){function t(){let D=!1,fe=new ct,V=null,j=new ct(0,0,0,0);return{setMask:function(he){V!==he&&!D&&(n.colorMask(he,he,he,he),V=he)},setLocked:function(he){D=he},setClear:function(he,ue,ze,_t,It){It===!0&&(he*=_t,ue*=_t,ze*=_t),fe.set(he,ue,ze,_t),j.equals(fe)===!1&&(n.clearColor(he,ue,ze,_t),j.copy(fe))},reset:function(){D=!1,V=null,j.set(-1,0,0,0)}}}function i(){let D=!1,fe=!1,V=null,j=null,he=null;return{setReversed:function(ue){if(fe!==ue){let ze=e.get("EXT_clip_control");fe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);let _t=he;he=null,this.setClear(_t)}fe=ue},getReversed:function(){return fe},setTest:function(ue){ue?me(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ue){V!==ue&&!D&&(n.depthMask(ue),V=ue)},setFunc:function(ue){if(fe&&(ue=tg[ue]),j!==ue){switch(ue){case ua:n.depthFunc(n.NEVER);break;case fa:n.depthFunc(n.ALWAYS);break;case da:n.depthFunc(n.LESS);break;case fs:n.depthFunc(n.LEQUAL);break;case pa:n.depthFunc(n.EQUAL);break;case ma:n.depthFunc(n.GEQUAL);break;case ga:n.depthFunc(n.GREATER);break;case va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ue}},setLocked:function(ue){D=ue},setClear:function(ue){he!==ue&&(fe&&(ue=1-ue),n.clearDepth(ue),he=ue)},reset:function(){D=!1,V=null,j=null,he=null,fe=!1}}}function s(){let D=!1,fe=null,V=null,j=null,he=null,ue=null,ze=null,_t=null,It=null;return{setTest:function(Xe){D||(Xe?me(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Xe){fe!==Xe&&!D&&(n.stencilMask(Xe),fe=Xe)},setFunc:function(Xe,Wt,At){(V!==Xe||j!==Wt||he!==At)&&(n.stencilFunc(Xe,Wt,At),V=Xe,j=Wt,he=At)},setOp:function(Xe,Wt,At){(ue!==Xe||ze!==Wt||_t!==At)&&(n.stencilOp(Xe,Wt,At),ue=Xe,ze=Wt,_t=At)},setLocked:function(Xe){D=Xe},setClear:function(Xe){It!==Xe&&(n.clearStencil(Xe),It=Xe)},reset:function(){D=!1,fe=null,V=null,j=null,he=null,ue=null,ze=null,_t=null,It=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,M=null,x=null,P=null,w=null,R=new Ue(0,0,0),U=0,E=!1,S=null,C=null,z=null,k=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(G)[1]),Z=re>=1):G.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Z=re>=2);let pe=null,oe={},we=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),ut=new ct().fromArray(we),X=new ct().fromArray($e);function ie(D,fe,V,j){let he=new Uint8Array(4),ue=n.createTexture();n.bindTexture(D,ue),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<V;ze++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(fe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return ue}let Re={};Re[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(fs),_e(!1),Oe(dc),me(n.CULL_FACE),N(pn);function me(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Ae(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Ie(D,fe){return u[D]!==fe?(n.bindFramebuffer(D,fe),u[D]=fe,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Je(D,fe){let V=d,j=!1;if(D){V=f.get(fe),V===void 0&&(V=[],f.set(fe,V));let he=D.textures;if(V.length!==he.length||V[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,ze=he.length;ue<ze;ue++)V[ue]=n.COLOR_ATTACHMENT0+ue;V.length=he.length,j=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,j=!0);j&&n.drawBuffers(V)}function ot(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let Ve={[Ci]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};Ve[Uu]=n.MIN,Ve[Nu]=n.MAX;let lt={[Fu]:n.ZERO,[Qn]:n.ONE,[Ou]:n.SRC_COLOR,[Qs]:n.SRC_ALPHA,[Gu]:n.SRC_ALPHA_SATURATE,[zu]:n.DST_COLOR,[Hu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[hn]:n.ONE_MINUS_SRC_ALPHA,[Vu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Wu]:n.CONSTANT_COLOR,[Xu]:n.ONE_MINUS_CONSTANT_COLOR,[qu]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function N(D,fe,V,j,he,ue,ze,_t,It,Xe){if(D===pn){v===!0&&(Ae(n.BLEND),v=!1);return}if(v===!1&&(me(n.BLEND),v=!0),D!==Rn){if(D!==g||Xe!==E){if((p!==Ci||x!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,x=Ci),Xe)switch(D){case as:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case us:n.blendFunc(n.ONE,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case us:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,M=null,P=null,w=null,R.set(0,0,0),U=0,g=D,E=Xe}return}he=he||fe,ue=ue||V,ze=ze||j,(fe!==p||he!==x)&&(n.blendEquationSeparate(Ve[fe],Ve[he]),p=fe,x=he),(V!==b||j!==M||ue!==P||ze!==w)&&(n.blendFuncSeparate(lt[V],lt[j],lt[ue],lt[ze]),b=V,M=j,P=ue,w=ze),(_t.equals(R)===!1||It!==U)&&(n.blendColor(_t.r,_t.g,_t.b,It),R.copy(_t),U=It),g=D,E=!1}function Jt(D,fe){D.side===Ut?Ae(n.CULL_FACE):me(n.CULL_FACE);let V=D.side===Gt;fe&&(V=!V),_e(V),D.blending===as&&D.transparent===!1?N(pn):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),it(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function Oe(D){D!==Cu?(me(n.CULL_FACE),D!==C&&(D===dc?n.cullFace(n.BACK):D===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),C=D}function De(D){D!==z&&(Z&&n.lineWidth(D),z=D)}function it(D,fe,V){D?(me(n.POLYGON_OFFSET_FILL),(k!==fe||W!==V)&&(n.polygonOffset(fe,V),k=fe,W=V)):Ae(n.POLYGON_OFFSET_FILL)}function Ce(D){D?me(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function T(D){D===void 0&&(D=n.TEXTURE0+Q-1),pe!==D&&(n.activeTexture(D),pe=D)}function y(D,fe,V){V===void 0&&(pe===null?V=n.TEXTURE0+Q-1:V=pe);let j=oe[V];j===void 0&&(j={type:void 0,texture:void 0},oe[V]=j),(j.type!==D||j.texture!==fe)&&(pe!==V&&(n.activeTexture(V),pe=V),n.bindTexture(D,fe||Re[D]),j.type=D,j.texture=fe)}function F(){let D=oe[pe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(D){ut.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ut.copy(D))}function Me(D){X.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function et(D,fe){let V=c.get(fe);V===void 0&&(V=new WeakMap,c.set(fe,V));let j=V.get(D);j===void 0&&(j=n.getUniformBlockIndex(fe,D.name),V.set(D,j))}function ke(D,fe){let j=c.get(fe).get(D);l.get(fe)!==j&&(n.uniformBlockBinding(fe,j,D.__bindingPointIndex),l.set(fe,j))}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},pe=null,oe={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,M=null,x=null,P=null,w=null,R=new Ue(0,0,0),U=0,E=!1,S=null,C=null,z=null,k=null,W=null,ut.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Ae,bindFramebuffer:Ie,drawBuffers:Je,useProgram:ot,setBlending:N,setMaterial:Jt,setFlipSided:_e,setCullFace:Oe,setLineWidth:De,setPolygonOffset:it,setScissorTest:Ce,activeTexture:T,bindTexture:y,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:be,texImage3D:Fe,updateUBOMapping:et,uniformBlockBinding:ke,texStorage2D:Qe,texStorage3D:ne,texSubImage2D:Y,texSubImage3D:Ee,compressedTexSubImage2D:le,compressedTexSubImage3D:ye,scissor:He,viewport:Me,reset:ft}}function uh(n,e,t,i){let s=ig(i);switch(t){case Mh:return n*e;case Eh:return n*e;case Th:return n*e*2;case wh:return n*e/s.components*s.byteLength;case Nl:return n*e/s.components*s.byteLength;case Ah:return n*e*2/s.components*s.byteLength;case Fl:return n*e*2/s.components*s.byteLength;case Sh:return n*e*3/s.components*s.byteLength;case Mn:return n*e*4/s.components*s.byteLength;case Ol:return n*e*4/s.components*s.byteLength;case Or:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ma:case Ea:return Math.max(n,16)*Math.max(e,8)/4;case ba:case Sa:return Math.max(n,8)*Math.max(e,8)/2;case Ta:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zr:case Va:case Ga:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rh:case Wa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xa:case qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(n){switch(n){case En:case xh:return{byteLength:1,components:1};case er:case _h:case Oi:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case Di:case Il:case Jn:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function sg(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,y){return d?new OffscreenCanvas(T,y):Wr("canvas")}function v(T,y,F){let K=1,ee=Ce(T);if((ee.width>F||ee.height>F)&&(K=F/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(K*ee.width),Ee=Math.floor(K*ee.height);u===void 0&&(u=m(Y,Ee));let le=y?m(Y,Ee):u;return le.width=Y,le.height=Ee,le.getContext("2d").drawImage(T,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+Ee+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,y,F,K,ee=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===n.RED&&(F===n.FLOAT&&(Y=n.R32F),F===n.HALF_FLOAT&&(Y=n.R16F),F===n.UNSIGNED_BYTE&&(Y=n.R8)),y===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.R8UI),F===n.UNSIGNED_SHORT&&(Y=n.R16UI),F===n.UNSIGNED_INT&&(Y=n.R32UI),F===n.BYTE&&(Y=n.R8I),F===n.SHORT&&(Y=n.R16I),F===n.INT&&(Y=n.R32I)),y===n.RG&&(F===n.FLOAT&&(Y=n.RG32F),F===n.HALF_FLOAT&&(Y=n.RG16F),F===n.UNSIGNED_BYTE&&(Y=n.RG8)),y===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RG8UI),F===n.UNSIGNED_SHORT&&(Y=n.RG16UI),F===n.UNSIGNED_INT&&(Y=n.RG32UI),F===n.BYTE&&(Y=n.RG8I),F===n.SHORT&&(Y=n.RG16I),F===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),F===n.UNSIGNED_INT&&(Y=n.RGB32UI),F===n.BYTE&&(Y=n.RGB8I),F===n.SHORT&&(Y=n.RGB16I),F===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),F===n.UNSIGNED_INT&&(Y=n.RGBA32UI),F===n.BYTE&&(Y=n.RGBA8I),F===n.SHORT&&(Y=n.RGBA16I),F===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),y===n.RGBA){let Ee=ee?co:st.getTransfer(K);F===n.FLOAT&&(Y=n.RGBA32F),F===n.HALF_FLOAT&&(Y=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Y=Ee===mt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(T,y){let F;return T?y===null||y===Di||y===gs?F=n.DEPTH24_STENCIL8:y===Jn?F=n.DEPTH32F_STENCIL8:y===er&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Di||y===gs?F=n.DEPTH_COMPONENT24:y===Jn?F=n.DEPTH_COMPONENT32F:y===er&&(F=n.DEPTH_COMPONENT16),F}function P(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Sn&&T.minFilter!==cn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function w(T){let y=T.target;y.removeEventListener("dispose",w),U(y),y.isVideoTexture&&h.delete(y)}function R(T){let y=T.target;y.removeEventListener("dispose",R),S(y)}function U(T){let y=i.get(T);if(y.__webglInit===void 0)return;let F=T.source,K=f.get(F);if(K){let ee=K[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(T),Object.keys(K).length===0&&f.delete(F)}i.remove(T)}function E(T){let y=i.get(T);n.deleteTexture(y.__webglTexture);let F=T.source,K=f.get(F);delete K[y.__cacheKey],o.memory.textures--}function S(T){let y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ee=0;ee<y.__webglFramebuffer[K].length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[K][ee]);else n.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)n.deleteFramebuffer(y.__webglFramebuffer[K]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=T.textures;for(let K=0,ee=F.length;K<ee;K++){let Y=i.get(F[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(F[K])}i.remove(T)}let C=0;function z(){C=0}function k(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function Q(T,y){let F=i.get(T);if(T.isVideoTexture&&De(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,T,y);return}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+y)}function Z(T,y){let F=i.get(T);if(T.version>0&&F.__version!==T.version){X(F,T,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+y)}function re(T,y){let F=i.get(T);if(T.version>0&&F.__version!==T.version){X(F,T,y);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+y)}function G(T,y){let F=i.get(T);if(T.version>0&&F.__version!==T.version){ie(F,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+y)}let pe={[ms]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},oe={[Sn]:n.NEAREST,[nf]:n.NEAREST_MIPMAP_NEAREST,[pr]:n.NEAREST_MIPMAP_LINEAR,[cn]:n.LINEAR,[Po]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},we={[af]:n.NEVER,[df]:n.ALWAYS,[lf]:n.LESS,[Ph]:n.LEQUAL,[cf]:n.EQUAL,[ff]:n.GEQUAL,[hf]:n.GREATER,[uf]:n.NOTEQUAL};function $e(T,y){if(y.type===Jn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===cn||y.magFilter===Po||y.magFilter===pr||y.magFilter===bn||y.minFilter===cn||y.minFilter===Po||y.minFilter===pr||y.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,pe[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,pe[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,pe[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Sn||y.minFilter!==pr&&y.minFilter!==bn||y.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ut(T,y){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));let K=y.source,ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));let Y=W(y);if(Y!==T.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ee[Y].usedTimes++;let Ee=ee[T.__cacheKey];Ee!==void 0&&(ee[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(y)),T.__cacheKey=Y,T.__webglTexture=ee[Y].texture}return F}function X(T,y,F){let K=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=n.TEXTURE_3D);let ee=ut(T,y),Y=y.source;t.bindTexture(K,T.__webglTexture,n.TEXTURE0+F);let Ee=i.get(Y);if(Y.version!==Ee.__version||ee===!0){t.activeTexture(n.TEXTURE0+F);let le=st.getPrimaries(st.workingColorSpace),ye=y.colorSpace===fi?null:st.getPrimaries(y.colorSpace),Qe=y.colorSpace===fi||le===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ne=v(y.image,!1,s.maxTextureSize);ne=it(y,ne);let be=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type),He=M(y.internalFormat,be,Fe,y.colorSpace,y.isVideoTexture);$e(K,y);let Me,et=y.mipmaps,ke=y.isVideoTexture!==!0,ft=Ee.__version===void 0||ee===!0,D=Y.dataReady,fe=P(y,ne);if(y.isDepthTexture)He=x(y.format===vs,y.type),ft&&(ke?t.texStorage2D(n.TEXTURE_2D,1,He,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,He,ne.width,ne.height,0,be,Fe,null));else if(y.isDataTexture)if(et.length>0){ke&&ft&&t.texStorage2D(n.TEXTURE_2D,fe,He,et[0].width,et[0].height);for(let V=0,j=et.length;V<j;V++)Me=et[V],ke?D&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Me.width,Me.height,be,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,V,He,Me.width,Me.height,0,be,Fe,Me.data);y.generateMipmaps=!1}else ke?(ft&&t.texStorage2D(n.TEXTURE_2D,fe,He,ne.width,ne.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,be,Fe,ne.data)):t.texImage2D(n.TEXTURE_2D,0,He,ne.width,ne.height,0,be,Fe,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,He,et[0].width,et[0].height,ne.depth);for(let V=0,j=et.length;V<j;V++)if(Me=et[V],y.format!==Mn)if(be!==null)if(ke){if(D)if(y.layerUpdates.size>0){let he=uh(Me.width,Me.height,y.format,y.type);for(let ue of y.layerUpdates){let ze=Me.data.subarray(ue*he/Me.data.BYTES_PER_ELEMENT,(ue+1)*he/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,ue,Me.width,Me.height,1,be,ze)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,Me.width,Me.height,ne.depth,be,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,He,Me.width,Me.height,ne.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,Me.width,Me.height,ne.depth,be,Fe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,He,Me.width,Me.height,ne.depth,0,be,Fe,Me.data)}else{ke&&ft&&t.texStorage2D(n.TEXTURE_2D,fe,He,et[0].width,et[0].height);for(let V=0,j=et.length;V<j;V++)Me=et[V],y.format!==Mn?be!==null?ke?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,Me.width,Me.height,be,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,V,He,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?D&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,Me.width,Me.height,be,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,V,He,Me.width,Me.height,0,be,Fe,Me.data)}else if(y.isDataArrayTexture)if(ke){if(ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,He,ne.width,ne.height,ne.depth),D)if(y.layerUpdates.size>0){let V=uh(ne.width,ne.height,y.format,y.type);for(let j of y.layerUpdates){let he=ne.data.subarray(j*V/ne.data.BYTES_PER_ELEMENT,(j+1)*V/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,ne.width,ne.height,1,be,Fe,he)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,be,Fe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,ne.width,ne.height,ne.depth,0,be,Fe,ne.data);else if(y.isData3DTexture)ke?(ft&&t.texStorage3D(n.TEXTURE_3D,fe,He,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,be,Fe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,He,ne.width,ne.height,ne.depth,0,be,Fe,ne.data);else if(y.isFramebufferTexture){if(ft)if(ke)t.texStorage2D(n.TEXTURE_2D,fe,He,ne.width,ne.height);else{let V=ne.width,j=ne.height;for(let he=0;he<fe;he++)t.texImage2D(n.TEXTURE_2D,he,He,V,j,0,be,Fe,null),V>>=1,j>>=1}}else if(et.length>0){if(ke&&ft){let V=Ce(et[0]);t.texStorage2D(n.TEXTURE_2D,fe,He,V.width,V.height)}for(let V=0,j=et.length;V<j;V++)Me=et[V],ke?D&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,be,Fe,Me):t.texImage2D(n.TEXTURE_2D,V,He,be,Fe,Me);y.generateMipmaps=!1}else if(ke){if(ft){let V=Ce(ne);t.texStorage2D(n.TEXTURE_2D,fe,He,V.width,V.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Fe,ne)}else t.texImage2D(n.TEXTURE_2D,0,He,be,Fe,ne);g(y)&&p(K),Ee.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ie(T,y,F){if(y.image.length!==6)return;let K=ut(T,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+F);let Y=i.get(ee);if(ee.version!==Y.__version||K===!0){t.activeTexture(n.TEXTURE0+F);let Ee=st.getPrimaries(st.workingColorSpace),le=y.colorSpace===fi?null:st.getPrimaries(y.colorSpace),ye=y.colorSpace===fi||Ee===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Qe=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,be=[];for(let j=0;j<6;j++)!Qe&&!ne?be[j]=v(y.image[j],!0,s.maxCubemapSize):be[j]=ne?y.image[j].image:y.image[j],be[j]=it(y,be[j]);let Fe=be[0],He=r.convert(y.format,y.colorSpace),Me=r.convert(y.type),et=M(y.internalFormat,He,Me,y.colorSpace),ke=y.isVideoTexture!==!0,ft=Y.__version===void 0||K===!0,D=ee.dataReady,fe=P(y,Fe);$e(n.TEXTURE_CUBE_MAP,y);let V;if(Qe){ke&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,et,Fe.width,Fe.height);for(let j=0;j<6;j++){V=be[j].mipmaps;for(let he=0;he<V.length;he++){let ue=V[he];y.format!==Mn?He!==null?ke?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,0,0,ue.width,ue.height,He,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,et,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,0,0,ue.width,ue.height,He,Me,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he,et,ue.width,ue.height,0,He,Me,ue.data)}}}else{if(V=y.mipmaps,ke&&ft){V.length>0&&fe++;let j=Ce(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,et,j.width,j.height)}for(let j=0;j<6;j++)if(ne){ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,be[j].width,be[j].height,He,Me,be[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,be[j].width,be[j].height,0,He,Me,be[j].data);for(let he=0;he<V.length;he++){let ze=V[he].image[j].image;ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,0,0,ze.width,ze.height,He,Me,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,et,ze.width,ze.height,0,He,Me,ze.data)}}else{ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,He,Me,be[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,He,Me,be[j]);for(let he=0;he<V.length;he++){let ue=V[he];ke?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,0,0,He,Me,ue.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,he+1,et,He,Me,ue.image[j])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),Y.__version=ee.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Re(T,y,F,K,ee,Y){let Ee=r.convert(F.format,F.colorSpace),le=r.convert(F.type),ye=M(F.internalFormat,Ee,le,F.colorSpace),Qe=i.get(y),ne=i.get(F);if(ne.__renderTarget=y,!Qe.__hasExternalTextures){let be=Math.max(1,y.width>>Y),Fe=Math.max(1,y.height>>Y);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,ye,be,Fe,y.depth,0,Ee,le,null):t.texImage2D(ee,Y,ye,be,Fe,0,Ee,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Oe(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ee,ne.__webglTexture,0,_e(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ee,ne.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(T,y,F){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){let K=y.depthTexture,ee=K&&K.isDepthTexture?K.type:null,Y=x(y.stencilBuffer,ee),Ee=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=_e(y);Oe(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,Y,y.width,y.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Y,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Y,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,T)}else{let K=y.textures;for(let ee=0;ee<K.length;ee++){let Y=K[ee],Ee=r.convert(Y.format,Y.colorSpace),le=r.convert(Y.type),ye=M(Y.internalFormat,Ee,le,Y.colorSpace),Qe=_e(y);F&&Oe(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ye,y.width,y.height):Oe(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ye,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ye,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Q(y.depthTexture,0);let ee=K.__webglTexture,Y=_e(y);if(y.depthTexture.format===ls)Oe(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(y.depthTexture.format===vs)Oe(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ie(T){let y=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=K}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ae(y.__webglFramebuffer,T)}else if(F){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=n.createRenderbuffer(),me(y.__webglDepthbuffer[K],T,!1);else{let ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),me(y.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(T,y,F){let K=i.get(T);y!==void 0&&Re(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Ie(T)}function ot(T){let y=T.texture,F=i.get(T),K=i.get(y);T.addEventListener("dispose",R);let ee=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Ee=ee.length>1;if(Ee||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=y.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let ye=0;ye<y.mipmaps.length;ye++)F.__webglFramebuffer[le][ye]=n.createFramebuffer()}else F.__webglFramebuffer[le]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)F.__webglFramebuffer[le]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let le=0,ye=ee.length;le<ye;le++){let Qe=i.get(ee[le]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Oe(T)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){let ye=ee[le];F.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[le]);let Qe=r.convert(ye.format,ye.colorSpace),ne=r.convert(ye.type),be=M(ye.internalFormat,Qe,ne,ye.colorSpace,T.isXRRenderTarget===!0),Fe=_e(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,be,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,F.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),me(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),$e(n.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let ye=0;ye<y.mipmaps.length;ye++)Re(F.__webglFramebuffer[le][ye],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ye);else Re(F.__webglFramebuffer[le],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let le=0,ye=ee.length;le<ye;le++){let Qe=ee[le],ne=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),$e(n.TEXTURE_2D,Qe),Re(F.__webglFramebuffer,T,Qe,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,0),g(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),$e(le,y),y.mipmaps&&y.mipmaps.length>0)for(let ye=0;ye<y.mipmaps.length;ye++)Re(F.__webglFramebuffer[ye],T,y,n.COLOR_ATTACHMENT0,le,ye);else Re(F.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,le,0);g(y)&&p(le),t.unbindTexture()}T.depthBuffer&&Ie(T)}function Ve(T){let y=T.textures;for(let F=0,K=y.length;F<K;F++){let ee=y[F];if(g(ee)){let Y=b(T),Ee=i.get(ee).__webglTexture;t.bindTexture(Y,Ee),p(Y),t.unbindTexture()}}}let lt=[],N=[];function Jt(T){if(T.samples>0){if(Oe(T)===!1){let y=T.textures,F=T.width,K=T.height,ee=n.COLOR_BUFFER_BIT,Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(T),le=y.length>1;if(le)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let Qe=i.get(y[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,F,K,0,0,F,K,ee,n.NEAREST),l===!0&&(lt.length=0,N.length=0,lt.push(n.COLOR_ATTACHMENT0+ye),T.depthBuffer&&T.resolveDepthBuffer===!1&&(lt.push(Y),N.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let Qe=i.get(y[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function _e(T){return Math.min(s.maxSamples,T.samples)}function Oe(T){let y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function De(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function it(T,y){let F=T.colorSpace,K=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==ws&&F!==fi&&(st.getTransfer(F)===mt?(K!==Mn||ee!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=G,this.rebindTextures=Je,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Oe}function rg(n,e){function t(i,s=fi){let r,o=st.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===Dl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.BYTE;if(i===_h)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===Il)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===Mh)return n.ALPHA;if(i===Sh)return n.RGB;if(i===Mn)return n.RGBA;if(i===Eh)return n.LUMINANCE;if(i===Th)return n.LUMINANCE_ALPHA;if(i===ls)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===wh)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===Ah)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===Or||i===Br||i===Hr||i===kr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ba||i===Ma||i===Sa||i===Ea)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===wa||i===Aa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ta||i===wa)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Aa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ra||i===Ca||i===Pa||i===La||i===Ia||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===Ha||i===ka||i===za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ra)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ca)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===La)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Da)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Na)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ha)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ka)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===za)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zr||i===Va||i===Ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===zr)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Wa||i===Xa||i===qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cl=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Nt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new un,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:ag,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ul=class extends pi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=new hl,g=t.getContextAttributes(),p=null,b=null,M=[],x=[],P=new ve,w=null,R=new Dt;R.viewport=new ct;let U=new Dt;U.viewport=new ct;let E=[R,U],S=new cl,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=M[X];return ie===void 0&&(ie=new Js,M[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=M[X];return ie===void 0&&(ie=new Js,M[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=M[X];return ie===void 0&&(ie=new Js,M[X]=ie),ie.getHandSpace()};function k(X){let ie=x.indexOf(X.inputSource);if(ie===-1)return;let Re=M[ie];Re!==void 0&&(Re.update(X.inputSource,X.frame,c||o),Re.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<M.length;X++){let ie=x[X];ie!==null&&(x[X]=null,M[X].disconnect(ie))}C=null,z=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let ie={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new nn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ie=null,Re=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=g.stencil?vs:ls,Re=g.stencil?gs:Di);let Ae={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new nn(f.textureWidth,f.textureHeight,{format:Mn,type:En,depthTexture:new Kr(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(X){for(let ie=0;ie<X.removed.length;ie++){let Re=X.removed[ie],me=x.indexOf(Re);me>=0&&(x[me]=null,M[me].disconnect(Re))}for(let ie=0;ie<X.added.length;ie++){let Re=X.added[ie],me=x.indexOf(Re);if(me===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=x.length){x.push(Re),me=Ie;break}else if(x[Ie]===null){x[Ie]=Re,me=Ie;break}if(me===-1)break}let Ae=M[me];Ae&&Ae.connect(Re)}}let Z=new A,re=new A;function G(X,ie,Re){Z.setFromMatrixPosition(ie.matrixWorld),re.setFromMatrixPosition(Re.matrixWorld);let me=Z.distanceTo(re),Ae=ie.projectionMatrix.elements,Ie=Re.projectionMatrix.elements,Je=Ae[14]/(Ae[10]-1),ot=Ae[14]/(Ae[10]+1),Ve=(Ae[9]+1)/Ae[5],lt=(Ae[9]-1)/Ae[5],N=(Ae[8]-1)/Ae[0],Jt=(Ie[8]+1)/Ie[0],_e=Je*N,Oe=Je*Jt,De=me/(-N+Jt),it=De*-N;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(it),X.translateZ(De),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ae[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ce=Je+De,T=ot+De,y=_e-it,F=Oe+(me-it),K=Ve*ot/T*Ce,ee=lt*ot/T*Ce;X.projectionMatrix.makePerspective(y,F,K,ee,Ce,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function pe(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ie=X.near,Re=X.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(Re=v.depthFar)),S.near=U.near=R.near=ie,S.far=U.far=R.far=Re,(C!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,z=S.far),R.layers.mask=X.layers.mask|2,U.layers.mask=X.layers.mask|4,S.layers.mask=R.layers.mask|U.layers.mask;let me=X.parent,Ae=S.cameras;pe(S,me);for(let Ie=0;Ie<Ae.length;Ie++)pe(Ae[Ie],me);Ae.length===2?G(S,R,U):S.projectionMatrix.copy(R.projectionMatrix),oe(X,S,me)};function oe(X,ie,Re){Re===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(Re.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ya*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let we=null;function $e(X,ie){if(h=ie.getViewerPose(c||o),m=ie,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let me=!1;Re.length!==S.cameras.length&&(S.cameras.length=0,me=!0);for(let Ie=0;Ie<Re.length;Ie++){let Je=Re[Ie],ot=null;if(d!==null)ot=d.getViewport(Je);else{let lt=u.getViewSubImage(f,Je);ot=lt.viewport,Ie===0&&(e.setRenderTargetTextures(b,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),e.setRenderTarget(b))}let Ve=E[Ie];Ve===void 0&&(Ve=new Dt,Ve.layers.enable(Ie),Ve.viewport=new ct,E[Ie]=Ve),Ve.matrix.fromArray(Je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ot.x,ot.y,ot.width,ot.height),Ie===0&&(S.matrix.copy(Ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),me===!0&&S.cameras.push(Ve)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Ie=u.getDepthInformation(Re[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let Re=0;Re<M.length;Re++){let me=x[Re],Ae=M[Re];me!==null&&Ae!==void 0&&Ae.update(me,ie,c||o)}we&&we(X,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}let ut=new Uh;ut.setAnimationLoop($e),this.setAnimationLoop=function(X){we=X},this.dispose=function(){}}},Ai=new On,cg=new gt;function hg(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Dh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,x=b.envMapRotation;M&&(g.envMap.value=M,Ai.copy(x),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),g.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(Ai)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ug(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;i.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(m(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",g));let P=M.program;i.updateUBOMapping(b,P);let w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let M=u();b.__bindingPointIndex=M;let x=n.createBuffer(),P=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,P,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],x=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,R=x.length;w<R;w++){let U=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,S=U.length;E<S;E++){let C=U[E];if(d(C,w,E,P)===!0){let z=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],W=0;for(let Q=0;Q<k.length;Q++){let Z=k[Q],re=v(Z);typeof Z=="number"||typeof Z=="boolean"?(C.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,z+W,C.__data)):Z.isMatrix3?(C.__data[0]=Z.elements[0],C.__data[1]=Z.elements[1],C.__data[2]=Z.elements[2],C.__data[3]=0,C.__data[4]=Z.elements[3],C.__data[5]=Z.elements[4],C.__data[6]=Z.elements[5],C.__data[7]=0,C.__data[8]=Z.elements[6],C.__data[9]=Z.elements[7],C.__data[10]=Z.elements[8],C.__data[11]=0):(Z.toArray(C.__data,W),W+=re.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,x,P){let w=b.value,R=M+"_"+x;if(P[R]===void 0)return typeof w=="number"||typeof w=="boolean"?P[R]=w:P[R]=w.clone(),!0;{let U=P[R];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return P[R]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function m(b){let M=b.uniforms,x=0,P=16;for(let R=0,U=M.length;R<U;R++){let E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,C=E.length;S<C;S++){let z=E[S],k=Array.isArray(z.value)?z.value:[z.value];for(let W=0,Q=k.length;W<Q;W++){let Z=k[W],re=v(Z),G=x%P,pe=G%re.boundary,oe=G+pe;x+=pe,oe!==0&&P-oe<re.storage&&(x+=P-oe),z.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=re.storage}}}let w=x%P;return w>0&&(x+=P-w),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var jr=class{constructor(e={}){let{canvas:t=mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=di,this.toneMappingExposure=1;let x=this,P=!1,w=0,R=0,U=null,E=-1,S=null,C=new ct,z=new ct,k=null,W=new Ue(0),Q=0,Z=t.width,re=t.height,G=1,pe=null,oe=null,we=new ct(0,0,Z,re),$e=new ct(0,0,Z,re),ut=!1,X=new nr,ie=!1,Re=!1,me=new gt,Ae=new gt,Ie=new A,Je=new ct,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function lt(){return U===null?G:1}let N=i;function Jt(_,L){return t.getContext(_,L)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",ue,!1),N===null){let L="webgl2";if(N=Jt(L,_),N===null)throw Jt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let _e,Oe,De,it,Ce,T,y,F,K,ee,Y,Ee,le,ye,Qe,ne,be,Fe,He,Me,et,ke,ft,D;function fe(){_e=new Ap(N),_e.init(),ke=new rg(N,_e),Oe=new bp(N,_e,e,ke),De=new ng(N,_e),Oe.reverseDepthBuffer&&f&&De.buffers.depth.setReversed(!0),it=new Pp(N),Ce=new Gm,T=new sg(N,_e,De,Ce,Oe,ke,it),y=new Sp(x),F=new wp(x),K=new Of(N),ft=new xp(N,K),ee=new Rp(N,K,it,ft),Y=new Ip(N,ee,K,it),He=new Lp(N,Oe,T),ne=new Mp(Ce),Ee=new Vm(x,y,F,_e,Oe,ft,ne),le=new hg(x,Ce),ye=new Xm,Qe=new Km(_e),Fe=new yp(x,y,F,De,Y,d,l),be=new eg(x,Y,Oe),D=new ug(N,it,Oe,De),Me=new _p(N,_e,it),et=new Cp(N,_e,it),it.programs=Ee.programs,x.capabilities=Oe,x.extensions=_e,x.properties=Ce,x.renderLists=ye,x.shadowMap=be,x.state=De,x.info=it}fe();let V=new ul(x,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let _=_e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=_e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize(Z,re,!1))},this.getSize=function(_){return _.set(Z,re)},this.setSize=function(_,L,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=_,re=L,t.width=Math.floor(_*G),t.height=Math.floor(L*G),O===!0&&(t.style.width=_+"px",t.style.height=L+"px"),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(Z*G,re*G).floor()},this.setDrawingBufferSize=function(_,L,O){Z=_,re=L,G=O,t.width=Math.floor(_*O),t.height=Math.floor(L*O),this.setViewport(0,0,_,L)},this.getCurrentViewport=function(_){return _.copy(C)},this.getViewport=function(_){return _.copy(we)},this.setViewport=function(_,L,O,B){_.isVector4?we.set(_.x,_.y,_.z,_.w):we.set(_,L,O,B),De.viewport(C.copy(we).multiplyScalar(G).round())},this.getScissor=function(_){return _.copy($e)},this.setScissor=function(_,L,O,B){_.isVector4?$e.set(_.x,_.y,_.z,_.w):$e.set(_,L,O,B),De.scissor(z.copy($e).multiplyScalar(G).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(_){De.setScissorTest(ut=_)},this.setOpaqueSort=function(_){pe=_},this.setTransparentSort=function(_){oe=_},this.getClearColor=function(_){return _.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(_=!0,L=!0,O=!0){let B=0;if(_){let I=!1;if(U!==null){let te=U.texture.format;I=te===Ol||te===Fl||te===Nl}if(I){let te=U.texture.type,ce=te===En||te===Di||te===er||te===gs||te===Dl||te===Ul,ae=Fe.getClearColor(),ge=Fe.getClearAlpha(),Be=ae.r,Ge=ae.g,Te=ae.b;ce?(m[0]=Be,m[1]=Ge,m[2]=Te,m[3]=ge,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=Be,v[1]=Ge,v[2]=Te,v[3]=ge,N.clearBufferiv(N.COLOR,0,v))}else B|=N.COLOR_BUFFER_BIT}L&&(B|=N.DEPTH_BUFFER_BIT),O&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),ye.dispose(),Qe.dispose(),Ce.dispose(),y.dispose(),F.dispose(),Y.dispose(),ft.dispose(),D.dispose(),Ee.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ns),V.removeEventListener("sessionend",xi),In.stop()};function j(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let _=it.autoReset,L=be.enabled,O=be.autoUpdate,B=be.needsUpdate,I=be.type;fe(),it.autoReset=_,be.enabled=L,be.autoUpdate=O,be.needsUpdate=B,be.type=I}function ue(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ze(_){let L=_.target;L.removeEventListener("dispose",ze),_t(L)}function _t(_){It(_),Ce.remove(_)}function It(_){let L=Ce.get(_).programs;L!==void 0&&(L.forEach(function(O){Ee.releaseProgram(O)}),_.isShaderMaterial&&Ee.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,O,B,I,te){L===null&&(L=ot);let ce=I.isMesh&&I.matrixWorld.determinant()<0,ae=Wi(_,L,O,B,I);De.setMaterial(B,ce);let ge=O.index,Be=1;if(B.wireframe===!0){if(ge=ee.getWireframeAttribute(O),ge===void 0)return;Be=2}let Ge=O.drawRange,Te=O.attributes.position,tt=Ge.start*Be,yt=(Ge.start+Ge.count)*Be;te!==null&&(tt=Math.max(tt,te.start*Be),yt=Math.min(yt,(te.start+te.count)*Be)),ge!==null?(tt=Math.max(tt,0),yt=Math.min(yt,ge.count)):Te!=null&&(tt=Math.max(tt,0),yt=Math.min(yt,Te.count));let bt=yt-tt;if(bt<0||bt===1/0)return;ft.setup(I,B,ae,O,ge);let en,dt=Me;if(ge!==null&&(en=K.get(ge),dt=et,dt.setIndex(en)),I.isMesh)B.wireframe===!0?(De.setLineWidth(B.wireframeLinewidth*lt()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(I.isLine){let Le=B.linewidth;Le===void 0&&(Le=1),De.setLineWidth(Le*lt()),I.isLineSegments?dt.setMode(N.LINES):I.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else I.isPoints?dt.setMode(N.POINTS):I.isSprite&&dt.setMode(N.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)dt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))dt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Le=I._multiDrawStarts,Vn=I._multiDrawCounts,pt=I._multiDrawCount,vn=ge?K.get(ge).bytesPerElement:1,Xi=Ce.get(B).currentProgram.getUniforms();for(let on=0;on<pt;on++)Xi.setValue(N,"_gl_DrawID",on),dt.render(Le[on]/vn,Vn[on])}else if(I.isInstancedMesh)dt.renderInstances(tt,bt,I.count);else if(O.isInstancedBufferGeometry){let Le=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Vn=Math.min(O.instanceCount,Le);dt.renderInstances(tt,bt,Vn)}else dt.render(tt,bt)};function Xe(_,L,O){_.transparent===!0&&_.side===Ut&&_.forceSinglePass===!1?(_.side=Gt,_.needsUpdate=!0,bi(_,L,O),_.side=Nn,_.needsUpdate=!0,bi(_,L,O),_.side=Ut):bi(_,L,O)}this.compile=function(_,L,O=null){O===null&&(O=_),p=Qe.get(O),p.init(L),M.push(p),O.traverseVisible(function(I){I.isLight&&I.layers.test(L.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),_!==O&&_.traverseVisible(function(I){I.isLight&&I.layers.test(L.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();let B=new Set;return _.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let te=I.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){let ae=te[ce];Xe(ae,O,I),B.add(ae)}else Xe(te,O,I),B.add(te)}),M.pop(),p=null,B},this.compileAsync=function(_,L,O=null){let B=this.compile(_,L,O);return new Promise(I=>{function te(){if(B.forEach(function(ce){Ce.get(ce).currentProgram.isReady()&&B.delete(ce)}),B.size===0){I(_);return}setTimeout(te,10)}_e.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Wt=null;function At(_){Wt&&Wt(_)}function Ns(){In.stop()}function xi(){In.start()}let In=new Uh;In.setAnimationLoop(At),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(_){Wt=_,V.setAnimationLoop(_),_===null?In.stop():In.start()},V.addEventListener("sessionstart",Ns),V.addEventListener("sessionend",xi),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(L),L=V.getCamera()),_.isScene===!0&&_.onBeforeRender(x,_,L,U),p=Qe.get(_,M.length),p.init(L),M.push(p),Ae.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),X.setFromProjectionMatrix(Ae),Re=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,Re),g=ye.get(_,b.length),g.init(),b.push(g),V.enabled===!0&&V.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&Fs(te,L,-1/0,x.sortObjects)}Fs(_,L,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(pe,oe),Ve=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ve&&Fe.addToRenderList(g,_),this.info.render.frame++,ie===!0&&ne.beginShadows();let O=p.state.shadowsArray;be.render(O,_,L),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=g.opaque,I=g.transmissive;if(p.setupLights(),L.isArrayCamera){let te=L.cameras;if(I.length>0)for(let ce=0,ae=te.length;ce<ae;ce++){let ge=te[ce];Os(B,I,_,ge)}Ve&&Fe.render(_);for(let ce=0,ae=te.length;ce<ae;ce++){let ge=te[ce];wt(g,_,ge,ge.viewport)}}else I.length>0&&Os(B,I,_,L),Ve&&Fe.render(_),wt(g,_,L);U!==null&&(T.updateMultisampleRenderTarget(U),T.updateRenderTargetMipmap(U)),_.isScene===!0&&_.onAfterRender(x,_,L),ft.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&ne.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Fs(_,L,O,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){B&&Je.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ae);let ce=Y.update(_),ae=_.material;ae.visible&&g.push(_,ce,ae,O,Je.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let ce=Y.update(_),ae=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Je.copy(_.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Je.copy(ce.boundingSphere.center)),Je.applyMatrix4(_.matrixWorld).applyMatrix4(Ae)),Array.isArray(ae)){let ge=ce.groups;for(let Be=0,Ge=ge.length;Be<Ge;Be++){let Te=ge[Be],tt=ae[Te.materialIndex];tt&&tt.visible&&g.push(_,ce,tt,O,Je.z,Te)}}else ae.visible&&g.push(_,ce,ae,O,Je.z,null)}}let te=_.children;for(let ce=0,ae=te.length;ce<ae;ce++)Fs(te[ce],L,O,B)}function wt(_,L,O,B){let I=_.opaque,te=_.transmissive,ce=_.transparent;p.setupLightsView(O),ie===!0&&ne.setGlobalState(x.clippingPlanes,O),B&&De.viewport(C.copy(B)),I.length>0&&_i(I,L,O),te.length>0&&_i(te,L,O),ce.length>0&&_i(ce,L,O),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Os(_,L,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new nn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Oi:En,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let te=p.state.transmissionRenderTarget[B.id],ce=B.viewport||C;te.setSize(ce.z,ce.w);let ae=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(W),Q=x.getClearAlpha(),Q<1&&x.setClearColor(16777215,.5),x.clear(),Ve&&Fe.render(O);let ge=x.toneMapping;x.toneMapping=di;let Be=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),ie===!0&&ne.setGlobalState(x.clippingPlanes,B),_i(_,O,B),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Te=0,tt=L.length;Te<tt;Te++){let yt=L[Te],bt=yt.object,en=yt.geometry,dt=yt.material,Le=yt.group;if(dt.side===Ut&&bt.layers.test(B.layers)){let Vn=dt.side;dt.side=Gt,dt.needsUpdate=!0,Bs(bt,O,B,en,dt,Le),dt.side=Vn,dt.needsUpdate=!0,Ge=!0}}Ge===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te))}x.setRenderTarget(ae),x.setClearColor(W,Q),Be!==void 0&&(B.viewport=Be),x.toneMapping=ge}function _i(_,L,O){let B=L.isScene===!0?L.overrideMaterial:null;for(let I=0,te=_.length;I<te;I++){let ce=_[I],ae=ce.object,ge=ce.geometry,Be=B===null?ce.material:B,Ge=ce.group;ae.layers.test(O.layers)&&Bs(ae,L,O,ge,Be,Ge)}}function Bs(_,L,O,B,I,te){_.onBeforeRender(x,L,O,B,I,te),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),I.onBeforeRender(x,L,O,B,_,te),I.transparent===!0&&I.side===Ut&&I.forceSinglePass===!1?(I.side=Gt,I.needsUpdate=!0,x.renderBufferDirect(O,L,B,I,_,te),I.side=Nn,I.needsUpdate=!0,x.renderBufferDirect(O,L,B,I,_,te),I.side=Ut):x.renderBufferDirect(O,L,B,I,_,te),_.onAfterRender(x,L,O,B,I,te)}function bi(_,L,O){L.isScene!==!0&&(L=ot);let B=Ce.get(_),I=p.state.lights,te=p.state.shadowsArray,ce=I.state.version,ae=Ee.getParameters(_,I.state,te,L,O),ge=Ee.getProgramCacheKey(ae),Be=B.programs;B.environment=_.isMeshStandardMaterial?L.environment:null,B.fog=L.fog,B.envMap=(_.isMeshStandardMaterial?F:y).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Be===void 0&&(_.addEventListener("dispose",ze),Be=new Map,B.programs=Be);let Ge=Be.get(ge);if(Ge!==void 0){if(B.currentProgram===Ge&&B.lightsStateVersion===ce)return Gi(_,ae),Ge}else ae.uniforms=Ee.getUniforms(_),_.onBeforeCompile(ae,x),Ge=Ee.acquireProgram(ae,ge),Be.set(ge,Ge),B.uniforms=ae.uniforms;let Te=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Te.clippingPlanes=ne.uniform),Gi(_,ae),B.needsLights=$(_),B.lightsStateVersion=ce,B.needsLights&&(Te.ambientLightColor.value=I.state.ambient,Te.lightProbe.value=I.state.probe,Te.directionalLights.value=I.state.directional,Te.directionalLightShadows.value=I.state.directionalShadow,Te.spotLights.value=I.state.spot,Te.spotLightShadows.value=I.state.spotShadow,Te.rectAreaLights.value=I.state.rectArea,Te.ltc_1.value=I.state.rectAreaLTC1,Te.ltc_2.value=I.state.rectAreaLTC2,Te.pointLights.value=I.state.point,Te.pointLightShadows.value=I.state.pointShadow,Te.hemisphereLights.value=I.state.hemi,Te.directionalShadowMap.value=I.state.directionalShadowMap,Te.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Te.spotShadowMap.value=I.state.spotShadowMap,Te.spotLightMatrix.value=I.state.spotLightMatrix,Te.spotLightMap.value=I.state.spotLightMap,Te.pointShadowMap.value=I.state.pointShadowMap,Te.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=Ge,B.uniformsList=null,Ge}function Hs(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=hs.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Gi(_,L){let O=Ce.get(_);O.outputColorSpace=L.outputColorSpace,O.batching=L.batching,O.batchingColor=L.batchingColor,O.instancing=L.instancing,O.instancingColor=L.instancingColor,O.instancingMorph=L.instancingMorph,O.skinning=L.skinning,O.morphTargets=L.morphTargets,O.morphNormals=L.morphNormals,O.morphColors=L.morphColors,O.morphTargetsCount=L.morphTargetsCount,O.numClippingPlanes=L.numClippingPlanes,O.numIntersection=L.numClipIntersection,O.vertexAlphas=L.vertexAlphas,O.vertexTangents=L.vertexTangents,O.toneMapping=L.toneMapping}function Wi(_,L,O,B,I){L.isScene!==!0&&(L=ot),T.resetTextureUnits();let te=L.fog,ce=B.isMeshStandardMaterial?L.environment:null,ae=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ws,ge=(B.isMeshStandardMaterial?F:y).get(B.envMap||ce),Be=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ge=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!O.morphAttributes.position,tt=!!O.morphAttributes.normal,yt=!!O.morphAttributes.color,bt=di;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=x.toneMapping);let en=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=en!==void 0?en.length:0,Le=Ce.get(B),Vn=p.state.lights;if(ie===!0&&(Re===!0||_!==S)){let fn=_===S&&B.id===E;ne.setState(B,_,fn)}let pt=!1;B.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Vn.state.version||Le.outputColorSpace!==ae||I.isBatchedMesh&&Le.batching===!1||!I.isBatchedMesh&&Le.batching===!0||I.isBatchedMesh&&Le.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Le.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Le.instancing===!1||!I.isInstancedMesh&&Le.instancing===!0||I.isSkinnedMesh&&Le.skinning===!1||!I.isSkinnedMesh&&Le.skinning===!0||I.isInstancedMesh&&Le.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Le.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Le.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Le.instancingMorph===!1&&I.morphTexture!==null||Le.envMap!==ge||B.fog===!0&&Le.fog!==te||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ne.numPlanes||Le.numIntersection!==ne.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==Ge||Le.morphTargets!==Te||Le.morphNormals!==tt||Le.morphColors!==yt||Le.toneMapping!==bt||Le.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,Le.__version=B.version);let vn=Le.currentProgram;pt===!0&&(vn=bi(B,L,I));let Xi=!1,on=!1,ks=!1,Mt=vn.getUniforms(),Dn=Le.uniforms;if(De.useProgram(vn.program)&&(Xi=!0,on=!0,ks=!0),B.id!==E&&(E=B.id,on=!0),Xi||S!==_){De.buffers.depth.getReversed()?(me.copy(_.projectionMatrix),vf(me),yf(me),Mt.setValue(N,"projectionMatrix",me)):Mt.setValue(N,"projectionMatrix",_.projectionMatrix),Mt.setValue(N,"viewMatrix",_.matrixWorldInverse);let si=Mt.map.cameraPosition;si!==void 0&&si.setValue(N,Ie.setFromMatrixPosition(_.matrixWorld)),Oe.logarithmicDepthBuffer&&Mt.setValue(N,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Mt.setValue(N,"isOrthographic",_.isOrthographicCamera===!0),S!==_&&(S=_,on=!0,ks=!0)}if(I.isSkinnedMesh){Mt.setOptional(N,I,"bindMatrix"),Mt.setOptional(N,I,"bindMatrixInverse");let fn=I.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Mt.setValue(N,"boneTexture",fn.boneTexture,T))}I.isBatchedMesh&&(Mt.setOptional(N,I,"batchingTexture"),Mt.setValue(N,"batchingTexture",I._matricesTexture,T),Mt.setOptional(N,I,"batchingIdTexture"),Mt.setValue(N,"batchingIdTexture",I._indirectTexture,T),Mt.setOptional(N,I,"batchingColorTexture"),I._colorsTexture!==null&&Mt.setValue(N,"batchingColorTexture",I._colorsTexture,T));let zs=O.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&He.update(I,O,vn),(on||Le.receiveShadow!==I.receiveShadow)&&(Le.receiveShadow=I.receiveShadow,Mt.setValue(N,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Dn.envMap.value=ge,Dn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&L.environment!==null&&(Dn.envMapIntensity.value=L.environmentIntensity),on&&(Mt.setValue(N,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&H(Dn,ks),te&&B.fog===!0&&le.refreshFogUniforms(Dn,te),le.refreshMaterialUniforms(Dn,B,G,re,p.state.transmissionRenderTarget[_.id]),hs.upload(N,Hs(Le),Dn,T)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(hs.upload(N,Hs(Le),Dn,T),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Mt.setValue(N,"center",I.center),Mt.setValue(N,"modelViewMatrix",I.modelViewMatrix),Mt.setValue(N,"normalMatrix",I.normalMatrix),Mt.setValue(N,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let fn=B.uniformsGroups;for(let si=0,ri=fn.length;si<ri;si++){let fc=fn[si];D.update(fc,vn),D.bind(fc,vn)}}return vn}function H(_,L){_.ambientLightColor.needsUpdate=L,_.lightProbe.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function $(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(_,L,O){Ce.get(_.texture).__webglTexture=L,Ce.get(_.depthTexture).__webglTexture=O;let B=Ce.get(_);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,L){let O=Ce.get(_);O.__webglFramebuffer=L,O.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,O=0){U=_,w=L,R=O;let B=!0,I=null,te=!1,ce=!1;if(_){let ge=Ce.get(_);if(ge.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(N.FRAMEBUFFER,null),B=!1;else if(ge.__webglFramebuffer===void 0)T.setupRenderTarget(_);else if(ge.__hasExternalTextures)T.rebindTextures(_,Ce.get(_.texture).__webglTexture,Ce.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Te=_.depthTexture;if(ge.__boundDepthTexture!==Te){if(Te!==null&&Ce.has(Te)&&(_.width!==Te.image.width||_.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(_)}}let Be=_.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ce=!0);let Ge=Ce.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ge[L])?I=Ge[L][O]:I=Ge[L],te=!0):_.samples>0&&T.useMultisampledRTT(_)===!1?I=Ce.get(_).__webglMultisampledFramebuffer:Array.isArray(Ge)?I=Ge[O]:I=Ge,C.copy(_.viewport),z.copy(_.scissor),k=_.scissorTest}else C.copy(we).multiplyScalar(G).floor(),z.copy($e).multiplyScalar(G).floor(),k=ut;if(De.bindFramebuffer(N.FRAMEBUFFER,I)&&B&&De.drawBuffers(_,I),De.viewport(C),De.scissor(z),De.setScissorTest(k),te){let ge=Ce.get(_.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ge.__webglTexture,O)}else if(ce){let ge=Ce.get(_.texture),Be=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.__webglTexture,O||0,Be)}E=-1},this.readRenderTargetPixels=function(_,L,O,B,I,te,ce){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ce!==void 0&&(ae=ae[ce]),ae){De.bindFramebuffer(N.FRAMEBUFFER,ae);try{let ge=_.texture,Be=ge.format,Ge=ge.type;if(!Oe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&O>=0&&O<=_.height-I&&N.readPixels(L,O,B,I,ke.convert(Be),ke.convert(Ge),te)}finally{let ge=U!==null?Ce.get(U).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(_,L,O,B,I,te,ce){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ce!==void 0&&(ae=ae[ce]),ae){let ge=_.texture,Be=ge.format,Ge=ge.type;if(!Oe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=_.width-B&&O>=0&&O<=_.height-I){De.bindFramebuffer(N.FRAMEBUFFER,ae);let Te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),N.readPixels(L,O,B,I,ke.convert(Be),ke.convert(Ge),0);let tt=U!==null?Ce.get(U).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,tt);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gf(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(Te),N.deleteSync(yt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,L=null,O=0){_.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,_=arguments[1]);let B=Math.pow(2,-O),I=Math.floor(_.image.width*B),te=Math.floor(_.image.height*B),ce=L!==null?L.x:0,ae=L!==null?L.y:0;T.setTexture2D(_,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,ce,ae,I,te),De.unbindTexture()},this.copyTextureToTexture=function(_,L,O=null,B=null,I=0){_.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1],L=arguments[2],I=arguments[3]||0,O=null);let te,ce,ae,ge,Be,Ge,Te,tt,yt,bt=_.isCompressedTexture?_.mipmaps[I]:_.image;O!==null?(te=O.max.x-O.min.x,ce=O.max.y-O.min.y,ae=O.isBox3?O.max.z-O.min.z:1,ge=O.min.x,Be=O.min.y,Ge=O.isBox3?O.min.z:0):(te=bt.width,ce=bt.height,ae=bt.depth||1,ge=0,Be=0,Ge=0),B!==null?(Te=B.x,tt=B.y,yt=B.z):(Te=0,tt=0,yt=0);let en=ke.convert(L.format),dt=ke.convert(L.type),Le;L.isData3DTexture?(T.setTexture3D(L,0),Le=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),Le=N.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),Le=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Vn=N.getParameter(N.UNPACK_ROW_LENGTH),pt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),vn=N.getParameter(N.UNPACK_SKIP_PIXELS),Xi=N.getParameter(N.UNPACK_SKIP_ROWS),on=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,bt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ge),N.pixelStorei(N.UNPACK_SKIP_ROWS,Be),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge);let ks=_.isDataArrayTexture||_.isData3DTexture,Mt=L.isDataArrayTexture||L.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let Dn=Ce.get(_),zs=Ce.get(L),fn=Ce.get(Dn.__renderTarget),si=Ce.get(zs.__renderTarget);De.bindFramebuffer(N.READ_FRAMEBUFFER,fn.__webglFramebuffer),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<ae;ri++)ks&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(_).__webglTexture,I,Ge+ri),_.isDepthTexture?(Mt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(L).__webglTexture,I,yt+ri),N.blitFramebuffer(ge,Be,te,ce,Te,tt,te,ce,N.DEPTH_BUFFER_BIT,N.NEAREST)):Mt?N.copyTexSubImage3D(Le,I,Te,tt,yt+ri,ge,Be,te,ce):N.copyTexSubImage2D(Le,I,Te,tt,yt+ri,ge,Be,te,ce);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Mt?_.isDataTexture||_.isData3DTexture?N.texSubImage3D(Le,I,Te,tt,yt,te,ce,ae,en,dt,bt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Le,I,Te,tt,yt,te,ce,ae,en,bt.data):N.texSubImage3D(Le,I,Te,tt,yt,te,ce,ae,en,dt,bt):_.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,I,Te,tt,te,ce,en,dt,bt.data):_.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,I,Te,tt,bt.width,bt.height,en,bt.data):N.texSubImage2D(N.TEXTURE_2D,I,Te,tt,te,ce,en,dt,bt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Vn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,vn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Xi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,on),I===0&&L.generateMipmaps&&N.generateMipmap(Le),De.unbindTexture()},this.copyTextureToTexture3D=function(_,L,O=null,B=null,I=0){return _.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,_=arguments[2],L=arguments[3],I=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,L,O,B,I)},this.initRenderTarget=function(_){Ce.get(_).__webglFramebuffer===void 0&&T.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?T.setTextureCube(_,0):_.isData3DTexture?T.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?T.setTexture2DArray(_,0):T.setTexture2D(_,0),De.unbindTexture()},this.resetState=function(){w=0,R=0,U=null,De.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Hn=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ms=class extends Rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Qr=class extends un{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,s=[],r=[],o=[],a=new A,l=new gt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(kt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},eo=class extends wn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends eo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Nr=new A,oa=new Hl,aa=new Hl,la=new Hl,Ss=class extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nr.subVectors(s[0],s[1]).add(s[0]),c=Nr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oa.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),aa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),la.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),aa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),la.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(oa.calc(l),aa.calc(l),la.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function fg(n,e){let t=1-n;return t*t*e}function dg(n,e){return 2*(1-n)*n*e}function pg(n,e){return n*n*e}function Ks(n,e,t,i){return fg(n,e)+dg(n,t)+pg(n,i)}function mg(n,e){let t=1-n;return t*t*t*e}function gg(n,e){let t=1-n;return 3*t*t*n*e}function vg(n,e){return 3*(1-n)*n*n*e}function yg(n,e){return n*n*n*e}function js(n,e,t,i,s){return mg(n,e)+gg(n,t)+vg(n,i)+yg(n,s)}var dl=class extends wn{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(js(e,s.x,r.x,o.x,a.x),js(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends wn{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(js(e,s.x,r.x,o.x,a.x),js(e,s.y,r.y,o.y,a.y),js(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends wn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends wn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends wn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ks(e,s.x,r.x,o.x),Ks(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends wn{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ks(e,s.x,r.x,o.x),Ks(e,s.y,r.y,o.y),Ks(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fh(a,l.x,c.x,h.x,u.x),fh(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},xg=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Ss,CubicBezierCurve:dl,CubicBezierCurve3:pl,EllipseCurve:eo,LineCurve:ml,LineCurve3:gl,QuadraticBezierCurve:vl,QuadraticBezierCurve3:to,SplineCurve:yl});var ir=class n extends Ct{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=kt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new A,f=new ve,d=new A,m=new A,v=new A,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let b=0;b<=t;b++){let M=i+b*h*s,x=Math.sin(M),P=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*P,o.push(u.x,u.y,u.z),f.x=b/t,f.y=w/(e.length-1),a.push(f.x,f.y);let R=l[3*w+0]*x,U=l[3*w+1],E=l[3*w+0]*P;c.push(R,U,E)}}for(let b=0;b<t;b++)for(let M=0;M<e.length-1;M++){let x=M+b*e.length,P=x,w=x+e.length,R=x+e.length+1,U=x+1;r.push(P,w,U),r.push(R,U,w)}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var no=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Es=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=i/2,p=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function b(){let x=new A,P=new A,w=0,R=(t-e)/i;for(let U=0;U<=r;U++){let E=[],S=U/r,C=S*(t-e)+e;for(let z=0;z<=s;z++){let k=z/s,W=k*l+a,Q=Math.sin(W),Z=Math.cos(W);P.x=C*Q,P.y=-S*i+g,P.z=C*Z,u.push(P.x,P.y,P.z),x.set(Q,R,Z).normalize(),f.push(x.x,x.y,x.z),d.push(k,1-S),E.push(m++)}v.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let S=v[E][U],C=v[E+1][U],z=v[E+1][U+1],k=v[E][U+1];(e>0||E!==0)&&(h.push(S,C,k),w+=3),(t>0||E!==r-1)&&(h.push(C,z,k),w+=3)}c.addGroup(p,w,0),p+=w}function M(x){let P=m,w=new ve,R=new A,U=0,E=x===!0?e:t,S=x===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;let C=m;for(let z=0;z<=s;z++){let W=z/s*l+a,Q=Math.cos(W),Z=Math.sin(W);R.x=E*Z,R.y=g*S,R.z=E*Q,u.push(R.x,R.y,R.z),f.push(0,S,0),w.x=Q*.5+.5,w.y=Z*.5*S+.5,d.push(w.x,w.y),m++}for(let z=0;z<s;z++){let k=P+z,W=C+z;x===!0?h.push(W,W+1,k):h.push(W+1,W,k),U+=3}c.addGroup(p,U,x===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mi=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,f=new A,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let b=[],M=p/i,x=0;p===0&&o===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let w=P/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+M*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(w+x,1-M),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let M=h[p][b+1],x=h[p][b],P=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&d.push(M,x,w),(p!==i-1||l<Math.PI)&&d.push(x,P,w)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sr=class n extends Ct{constructor(e=new to(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new ve,h=new A,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function v(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),b(),p()}function g(M){h=e.getPointAt(M/t,h);let x=o.normals[M],P=o.binormals[M];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,U=Math.sin(R),E=-Math.cos(R);l.x=E*x.x+U*P.x,l.y=E*x.y+U*P.y,l.z=E*x.z+U*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let P=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),R=(s+1)*M+x,U=(s+1)*(M-1)+x;m.push(P,w,U),m.push(w,R,U)}}function b(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var gi=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rr=class extends gi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Fr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _g(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=e,a=2*t-i;break;case yc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,l=2*i-t;break;case yc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,M=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+b*o[c+P]+M*o[l+P]+x*o[u+P];return r}},_l=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},bl=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Za;var Ni=class extends An{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Vr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends An{};Ml.prototype.ValueTypeName="color";var Sl=class extends An{};Sl.prototype.ValueTypeName="number";var El=class extends Ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends An{InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends An{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Vr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends An{};Tl.prototype.ValueTypeName="vector";var wl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},bg=new wl,Al=class{constructor(e){this.manager=e!==void 0?e:bg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},so=class extends or{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ca=new gt,dh=new A,ph=new A,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ph),t.updateMatrixWorld(),ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var mh=new gt,Zs=new A,ha=new A,Rl=class extends ro{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zs),ha.copy(i.position),ha.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ha),i.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),mh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh)}},oo=class extends or{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cl=class extends ro{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ao=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var kl="\\[\\]\\.:\\/",Mg=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",Sg="[^"+kl.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",zl),Tg=/(WCOD+)?/.source.replace("WCOD",Sg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),Rg=new RegExp("^"+Eg+Tg+wg+Ag+"$"),Cg=["material","materials","bones","map"],Pl=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(e){let t=Rg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Pl;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Pg=["octane","fennec","dominus"],Lg=["clean","rocketdraft","stripes","hardline","ombre","esports_split","flames","dune_racer","yorebands","shisa","huntress","nebula","tiger","contour","scales","camo","halftone","hazard","tide","glitch","splinter"],Ig={"karmine-corp":"Karmine Corp","team-vitality":"Team Vitality","gentle-mates-alpine":"Gentle Mates","ninjas-in-pyjamas":"Ninjas in Pyjamas","geekay-esports":"Geekay Esports","manchester-city-esports":"Manchester City","team-heretics":"Team Heretics","all-gamers-global":"All Gamers Global","nrg-esports":"NRG","spacestation-gaming":"Spacestation","gen-g-mobil1-racing":"Gen.G","shopify-rebellion":"Shopify Rebellion","faze-clan":"FaZe Clan","fut-esports-na":"FUT Esports",m80:"M80",furia:"FURIA",mibr:"MIBR","team-falcons":"Team Falcons","twisted-minds":"Twisted Minds",pwr:"PWR",wildcard:"Wildcard","wolves-esports":"Wolves Esports"},Dg={"team-bds":"Team BDS","g2-esports":"G2 Esports",dignitas:"Dignitas",cloud9:"Cloud9",tsm:"TSM","team-secret":"Team Secret","complexity-gaming":"Complexity","oxygen-esports":"Oxygen Esports","moist-esports":"Moist Esports",version1:"Version1","team-liquid":"Team Liquid","endpoint-cex":"Endpoint","optic-gaming":"OpTic Gaming",rogue:"Rogue","ghost-gaming":"Ghost Gaming","evil-geniuses":"Evil Geniuses","team-envy":"Team Envy","psg-esports":"PSG Esports","fc-barcelona":"FC Barcelona","kru-esports":"KR\xDC Esports",elevate:"Elevate","pioneers-oce":"Pioneers","ground-zero-gaming":"Ground Zero",renegades:"Renegades","chiefs-esports-club":"Chiefs","gale-force-esports":"Gale Force","northern-gaming":"Northern Gaming","flipsid3-tactics":"Flipsid3 Tactics",ibuypower:"iBUYPOWER"},Ug={...Ig,...Dg},Ng=Object.keys(Ug),Fg=["club:sash","club:hoops","club:halves","club:pennant","club:emblem","club:monogram","club:letters","club:shards","club:checker","club:tracer","club:rays","club:crown"],Og=["gloss","matte","metallic","pearl"],Bg=["stock","alpha","striker","blade","turbine","mesh","aero","trident","halo","gear","star","vinyl","reactor","shuriken","web","wire","hive","orbit","petal"],Hg=["alpha","ultraviolet","aqua","teal","flame","ion","plasma","sparks","vapor","voxel","hexa","stardust","thunder","frost","magma","blossom","fizz","encore","binary","paint","prism","glitch","cards"],kg=["fireball","dragons","shockwave","fireworks","confetti","singularity","storm","hexdome","draft","walkout","champions","glacier","meteor","portal","bassdrop","twister","arcade","bloom","splash"],zg=new Set(["alpha","ultraviolet","aqua","teal"]),vi=(n,e)=>zg.has(n)?null:e;var Vg={blue:["#a7f3c6","#99f0e4","#a5e8ff","#a9c8ff","#bdbcff","#d5bfff","#4ade80","#2dd4bf","#38bdf8","#6ea0ff","#8b87ff","#b18cff","#17b26a","#12b8ac","#0ea5e9","#2f6bff","#5b4bff","#8b45f5","#0d8050","#0c8079","#0a6fae","#1d4ed8","#3f2fd0","#6a26cf","#0a4a34","#0b4a4c","#0b3f66","#152f86","#241a80","#3f1780"],orange:["#fff0a3","#ffdda0","#ffc7a3","#ffb3ab","#ffb8cf","#e8cdb0","#ffe14d","#ffc04d","#ff9a5c","#ff7a70","#ff7fac","#c99a6b","#f9c80e","#ffa51f","#ff6a1a","#ef3030","#ec3f83","#a5693a","#c99a06","#c9780c","#c94a0c","#b81d24","#b51f5e","#774624","#7a5c05","#7a4606","#7d2c08","#6b1018","#6e1039","#45281a"]},Gg=[...Lg,...Ng.map(n=>`org:${n}`),...Fg],uo=n=>n.includes(":");var kh={car:"octane",blue:{primary:"#2f6bff",secondary:"#0e1525"},orange:{primary:"#ff6a1a",secondary:"#0e1525"},finish:"gloss",decal:"rocketdraft",wheels:"stock",wheelColor:null,boost:"flame",boostColor:null,goal:"fireball",goalColor:null};var Hh=/^#[0-9a-f]{6}$/i;function Wg(n,e=kh){let t=n&&typeof n=="object"?n:{},i=(a,l,c)=>a.includes(l)?l:c,s=(a,l)=>typeof a=="string"&&Hh.test(a)?a.toLowerCase():l,r=a=>{let l=t[a]&&typeof t[a]=="object"?t[a]:{},c=s(l.primary,e[a].primary);return{primary:Vg[a].includes(c)?c:e[a].primary,secondary:s(l.secondary,e[a].secondary)}},o=(a,l)=>a===null?null:typeof a=="string"&&Hh.test(a)?a.toLowerCase():l;return{car:i(Pg,t.car,e.car),blue:r("blue"),orange:r("orange"),finish:i(Og,t.finish,e.finish),decal:i(Gg,t.decal,e.decal),wheels:i(Bg,t.wheels,e.wheels),wheelColor:o(t.wheelColor,e.wheelColor),boost:i(Hg,t.boost,e.boost),boostColor:o(t.boostColor,e.boostColor),goal:i(kg,t.goal,e.goal),goalColor:o(t.goalColor,e.goalColor)}}var Ze=Math.PI*2,Rs=class{constructor(){se(this,"pos",[]);se(this,"nor",[])}tri(e,t,i,s,r=s,o=s){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]];c[0]*(s[0]+r[0]+o[0])+c[1]*(s[1]+r[1]+o[1])+c[2]*(s[2]+r[2]+o[2])>=0?(this.pos.push(...e,...t,...i),this.nor.push(...s,...r,...o)):(this.pos.push(...e,...i,...t),this.nor.push(...s,...o,...r))}lathe(e,t,i=1){for(let s=0;s+1<e.length;s++){let[r,o]=e[s],[a,l]=e[s+1],c=Math.hypot(a-r,l-o)||1,h=-(l-o)/c*i,u=(a-r)/c*i;for(let f=0;f<t;f++){let d=f/t*Ze,m=(f+1)/t*Ze,v=(b,M,x)=>[b,Math.cos(x)*M,Math.sin(x)*M],g=[h,Math.cos(d)*u,Math.sin(d)*u],p=[h,Math.cos(m)*u,Math.sin(m)*u];o>0&&this.tri(v(r,o,d),v(r,o,m),v(a,l,m),g,p,p),l>0&&this.tri(v(r,o,d),v(a,l,m),v(a,l,d),g,p,g)}}}block(e,t,i,s){let r=e.length,o=e.reduce((u,f)=>u+f[0],0)/r,a=e.reduce((u,f)=>u+f[1],0)/r,l=e.map(([u,f],d)=>{let m=Math.hypot(u-o,f-a)||1,v=Math.max(0,1-s/m);return[typeof i=="number"?i:i[d],o+(u-o)*v,a+(f-a)*v]}),c=e.map(([u,f])=>[t,u,f]),h=(u,f,d,m)=>{let v=new A(...f).sub(new A(...u)).cross(new A(...d).sub(new A(...u))).normalize();return v.dot(new A(...m))<0&&v.negate(),[v.x,v.y,v.z]};for(let u=1;u+1<r;u++)this.tri(l[0],l[u],l[u+1],h(l[0],l[u],l[u+1],[1,0,0]));for(let u=0;u<r;u++){let f=(u+1)%r,d=[0,(e[u][0]+e[f][0])/2-o,(e[u][1]+e[f][1])/2-a],m=h(c[u],c[f],l[f],d);this.tri(c[u],c[f],l[f],m),this.tri(c[u],l[f],l[u],m)}}spoke(e,t,i,s,r,o,a,l,c=.35,h=.02){let u=[Math.cos(e)*t,Math.sin(e)*t],f=[Math.cos(s)*r,Math.sin(s)*r],d=Math.hypot(f[0]-u[0],f[1]-u[1])||1,m=-(f[1]-u[1])/d,v=(f[0]-u[0])/d;this.block([[u[0]+m*i/2,u[1]+v*i/2],[f[0]+m*o/2,f[1]+v*o/2],[f[0]-m*o/2,f[1]-v*o/2],[u[0]-m*i/2,u[1]-v*i/2]],c,[a,l,l,a],h)}slice(e,t,i,s,r,o,a,l=.35){for(let c=0;c<a;c++){let h=e+(t-e)*c/a,u=e+(t-e)*(c+1)/a,f=(d,m)=>[Math.cos(m)*d,Math.sin(m)*d];this.block([f(i,h),f(s,h),f(s,u),f(i,u)],l,[r,o,o,r],0)}}bar(e,t,i,s,r=.6,o=.008){let a=f=>[Math.atan2(f[1],f[0]),Math.hypot(f[0],f[1])],[l,c]=a(e),[h,u]=a(t);this.spoke(l,c,i,h,u,i,s,s,r,o)}puck(e,t,i,s,r=.6,o=10,a=i*.35){this.block(Array.from({length:o},(l,c)=>[e+Math.cos(c/o*Ze)*i,t+Math.sin(c/o*Ze)*i]),r,s,a)}build(){let e=new Ct;return e.setAttribute("position",new rt(this.pos,3)),e.setAttribute("normal",new rt(this.nor,3)),e}},Yt=32,ht=.7;function Xg(n){n.lathe([[-.9,ht],[-1,.78],[-1,.87],[-.8,.965],[-.5,1],[-.3,1],[-.26,.97],[-.18,.97],[-.14,1],[.14,1],[.18,.97],[.26,.97],[.3,1],[.5,1],[.8,.965],[1,.87],[1,.78],[.9,ht]],Yt)}function qg(n){n.lathe([[.9,ht],[.2,ht-.03]],Yt,1),n.lathe([[.2,ht],[.2,0]],Yt),n.lathe([[-.9,0],[-.9,ht]],Yt)}function Qt(n,e=.06){n.lathe([[.88,ht+.015],[1,ht-.01],[1,ht-e],[.4,ht-e-.02]],Yt)}var ei=(n,e,t,i=.35)=>n.lathe([[i,e],[t,e*.86],[t,0]],6),Vh={alpha:"#ffb52e",striker:"#aeb6c4",blade:"#c3cad6",turbine:"#d7dbe2",mesh:"#c9a45c",aero:"#e6e9ef",trident:"#3a4254",halo:"#4fc3ff",gear:"#8b94a6",star:"#ffc94d",vinyl:"#ff6a1a",reactor:"#aab6cc",shuriken:"#aeb8c8",web:"#e9edf5",wire:"#dfe4ec",hive:"#f0b43c",orbit:"#cfd6e4",petal:"#ff9fc2"},Vl={alpha:"#ffb347",halo:"#4fc3ff",reactor:"#5fe0ff",orbit:"#b98cff"},Zg={alpha(n,e,t){n.lathe([[.86,ht+.035],[1.02,ht+.012],[1.04,ht-.02],[.97,ht-.045]],Yt),t.lathe([[.97,ht-.045],[.955,ht-.062]],Yt),n.lathe([[.955,ht-.062],[.99,ht-.075],[.95,ht-.105]],Yt),e.lathe([[.95,ht-.105],[.4,ht-.12]],Yt);let i=5;for(let s=0;s<20;s++){let r=Math.floor(s/2)*(Ze/10),o=s%2?1:-1,a=Array.from({length:i+1},(l,c)=>{let h=c/i,u=.19+h*.42,f=r+.42*Math.pow(h,1.35)+o*(.08+.06*h),d=(.02+.028*h)/u,m=.76+.2*h-.05*Math.sin(h*Math.PI),v=(g,p)=>[p,Math.cos(g)*u,Math.sin(g)*u];return[v(f-d,.42),v(f-d,m-.055),v(f,m),v(f+d,m-.055),v(f+d,.42)]});for(let l=0;l<i;l++)for(let c=0;c<4;c++){let[h,u,f,d]=[a[l][c],a[l+1][c],a[l+1][c+1],a[l][c+1]],m=c===1||c===2,v=new A(...f).sub(new A(...h)).cross(new A(...d).sub(new A(...u))).normalize(),g=a[l][2];(m?v.x:v.y*(h[1]-g[1])+v.z*(h[2]-g[2]))<0&&v.negate();let p=[v.x,v.y,v.z];(m?n:e).tri(h,u,f,p),(m?n:e).tri(h,f,d,p)}}n.lathe([[.4,.23],[.8,.222],[.84,.2],[.82,.115]],30),e.lathe([[.82,.12],[.8,.1],[.8,0]],24);for(let s=0;s<5;s++)e.puck(Math.cos(s/5*Ze)*.162,Math.sin(s/5*Ze)*.162,.018,.86,.8,6);n.lathe([[.78,.088],[.9,.07],[.95,0]],6)},striker(n,e){Qt(n,.045);let t=.645;e.lathe([[.6,.66],[.8,t],[.86,.4],[.9,0]],Yt);let i=new A(1,0,0),s=[i.clone(),i.clone().negate()];for(let l of[1,-1])for(let c=0;c<5;c++){let h=(c+(l<0?.5:0))/5*Ze;s.push(new A(l/Math.sqrt(5),Math.cos(h)*2/Math.sqrt(5),Math.sin(h)*2/Math.sqrt(5)))}let r=(l,c)=>l!==c&&l.dot(c)>.4,o=(l,c)=>l.clone().multiplyScalar(2).add(c).normalize(),a=s.map(l=>s.filter(c=>r(l,c)).map(c=>o(l,c)));s.forEach((l,c)=>s.forEach((h,u)=>s.forEach((f,d)=>{c<u&&u<d&&r(l,h)&&r(h,f)&&r(l,f)&&a.push([o(l,h),o(h,l),o(h,f),o(f,h),o(f,l),o(l,f)])})));for(let l of a){if(l.some(f=>f.x<.12))continue;let c=l.map(f=>{let d=Math.acos(Math.min(1,f.x))/1.06*.66,m=Math.hypot(f.y,f.z)||1;return[f.y/m*d,f.z/m*d]}),[h,u]=[0,1].map(f=>c.reduce((d,m)=>d+m[f],0)/c.length);c.sort((f,d)=>Math.atan2(f[1]-u,f[0]-h)-Math.atan2(d[1]-u,d[0]-h)),c=c.map(([f,d])=>{let m=1-.014/Math.hypot(f-h,d-u);return[h+(f-h)*m,u+(d-u)*m]});for(let f=0;f<30&&c.length;f++){let[d,m]=[Math.cos(f/30*Ze),Math.sin(f/30*Ze)],v=g=>g[0]*d+g[1]*m-t;c=c.flatMap((g,p)=>{let b=c[(p+1)%c.length],[M,x]=[v(g),v(b)],P=[g[0]+(b[0]-g[0])*M/(M-x),g[1]+(b[1]-g[1])*M/(M-x)];return M<=0?x>0?[g,P]:[g]:x<=0?[P]:[]})}c.length<3||n.block(c,.78,c.map(([f,d])=>1.02-.34*(f*f+d*d)),.022)}e.lathe([[.98,.085],[1.03,.07],[1.03,.045]],6),n.lathe([[.98,.045],[1.045,.04],[1.045,0]],6)},blade(n,e){Qt(n);for(let t=0;t<5;t++){let i=t/5*Ze;for(let s of[-1,1])n.spoke(i+s*.17,.14,.1,i+s*.15,.665,.085,.74,.96)}ei(n,.2,.8),ei(e,.09,.86)},turbine(n,e){Qt(n,.05);for(let t=0;t<16;t++){let i=t/16*Ze;n.spoke(i,.2,.035,i+.24,.45,.05,.62,.8,.35,.012),n.spoke(i+.225,.43,.05,i+.36,.67,.07,.8,.95,.35,.012)}n.lathe([[.35,.24],[.72,.22],[.82,.12]],24),e.lathe([[.8,.13],[.86,.1],[.86,0]],24)},mesh(n,e){Qt(n,.055);let t=Ze/10;for(let i=0;i<10;i++){let s=i*t;n.spoke(s,.13,.05,s,.42,.05,.7,.82,.4,.012);for(let r of[-1,1])n.spoke(s+r*.02,.4,.045,s+r*t*.42,.665,.042,.82,.95,.4,.01)}ei(n,.17,.78),ei(e,.075,.85)},aero(n,e){Qt(n,.04);let t=Ze/6;for(let i=0;i<6;i++){let s=i*t;n.slice(s+.1,s+t-.1,.33,.665,.9,.97,5,.6)}n.lathe([[.6,.35],[.88,.33],[.93,.12]],Yt),e.lathe([[.92,.125],[.95,.1],[.95,0]],24)},trident(n,e){Qt(n,.075);for(let t=0;t<3;t++){let i=t/3*Ze+.52;n.spoke(i,.08,.27,i,.4,.24,.78,.88);for(let s of[-1,0,1])n.spoke(i+s*.16,.38,.075,i+s*.42,.665,.09,.88,.96,.35,.015)}ei(n,.22,.84),ei(e,.1,.9)},halo(n,e,t){e.lathe([[.88,ht+.015],[1,ht-.01],[1,ht-.09],[.4,ht-.1]],Yt),t.lathe([[.9,.575],[.95,.56],[.95,.5],[.9,.485]],Yt);for(let i=0;i<9;i++){let s=i/9*Ze;e.spoke(s,.12,.07,s,.63,.045,.7,.88,.35,.012)}ei(e,.18,.8),t.lathe([[.8,.09],[.84,.07],[.84,0]],24)},gear(n,e){n.lathe([[.85,ht+.03],[1,ht],[1,ht-.13],[.4,ht-.15]],Yt);for(let t=0;t<12;t++){let i=t/12*Ze;e.slice(i-.055,i+.055,ht-.1,ht-.035,1.05,1.05,1,.95)}for(let t=0;t<8;t++){let i=t/8*Ze;n.spoke(i,.2,.1,i,.57,.17,.7,.82)}n.lathe([[.35,.27],[.74,.25],[.8,.16]],8),ei(e,.15,.88)},star(n,e){Qt(n,.05);for(let t=0;t<5;t++){let i=t/5*Ze,s=(r,o)=>[Math.cos(o)*r,Math.sin(o)*r];for(let r of[-1,1])n.block([[0,0],s(.67,i),s(.27,i+r*Ze/10)],.4,[.98,.94,.7],0)}e.lathe([[.9,.1],[1,.08],[1,0]],5)},vinyl(n,e){Qt(n,.03);let t=[[.6,.665],[.9,.66]];for(let i=0;i<8;i++){let s=.64-i*.045;t.push([.925,s],[.9,s-.022])}e.lathe(t,36),n.lathe([[.88,.275],[.945,.265],[.945,.07]],28),e.lathe([[.945,.21],[.955,.205],[.955,.19],[.945,.185]],28),e.lathe([[.94,.075],[.99,.055],[.99,0]],12)},reactor(n,e,t){Qt(n,.06),e.lathe([[.7,.64],[.74,.6],[.74,0]],Yt);for(let i=0;i<3;i++){let s=i/3*Ze;t.slice(s+.14,s+Ze/3-.14,.36,.43,.86,.86,7,.7),n.slice(s-.34,s+.34,.24,.62,.86,.96,4,.7)}for(let i=0;i<24;i++){let s=(i+.5)/24*Ze;Math.abs((s/(Ze/3)+.5)%1-.5)>.2&&t.slice(s-.035,s+.035,.51,.58,.84,.84,1,.7)}n.lathe([[.7,.21],[.92,.19],[.92,.135],[.74,.125]],24),t.lathe([[.74,.125],[.88,.1],[.88,0]],20)},shuriken(n,e){Qt(e,.05);let t=(i,s)=>[Math.cos(s)*i,Math.sin(s)*i];for(let i=0;i<4;i++){let s=i/4*Ze;n.block([[0,0],t(.3,s-.42),t(.67,s+.12)],.5,[.86,.78,.97],0),n.block([[0,0],t(.67,s+.12),t(.36,s+.6)],.5,[.86,.97,.66],0)}e.lathe([[.7,.13],[.93,.11],[.93,.06],[.86,.05],[.86,0]],20)},web(n,e){Qt(n,.04);let t=9,i=(s,r)=>[Math.cos(r/t*Ze)*s,Math.sin(r/t*Ze)*s];for(let s=0;s<t;s++){n.spoke(s/t*Ze,.06,.05,s/t*Ze,.67,.035,.84,.95,.6,.01);for(let[r,o]of[[.24,.026],[.38,.026],[.53,.028]]){let a=[Math.cos((s+.5)/t*Ze)*r*.84,Math.sin((s+.5)/t*Ze)*r*.84];n.bar(i(r,s),a,o,.84+r*.12,.7,.004),n.bar(a,i(r,s+1),o,.84+r*.12,.7,.004)}}ei(e,.09,.93,.7)},wire(n,e){Qt(n,.09);for(let t=0;t<24;t++){let i=t/24*Ze;n.spoke(i,.13,.016,i+.42,.63,.016,.95,.72,.6,.003),n.spoke(i,.13,.016,i-.42,.63,.016,.84,.62,.5,.003)}n.lathe([[.5,.17],[.9,.16],[.99,.1]],24),e.lathe([[.985,.105],[1.02,.08],[1.02,0]],3)},hive(n,e){Qt(n,.07);let t=.155,i=new Set;for(let s=-3;s<=3;s++)for(let r=-3;r<=3;r++){let o=t*1.5*s,a=t*Math.sqrt(3)*(r+s/2);if(Math.hypot(o,a)>.54)continue;let l=c=>[o+t*Math.cos(c*Ze/6),a+t*Math.sin(c*Ze/6)];for(let c=0;c<6;c++){let[h,u]=[l(c),l(c+1)],f=`${Math.round((h[0]+u[0])*99)},${Math.round((h[1]+u[1])*99)}`;i.has(f)||Math.max(Math.hypot(...h),Math.hypot(...u))>.66||(i.add(f),n.bar(h,u,.032,.92,.6,.006))}(s+2*r+30)%3===0&&n.puck(o,a,t*.72,.84,.6,6,.02)}},orbit(n,e,t){Qt(n,.04),e.lathe([[.62,.66],[.66,.6],[.66,0]],Yt);for(let[i,s]of[[.5,.022],[.31,.022]])n.lathe([[.7,i+s],[.9,i+s*.6],[.9,i-s*.6],[.7,i-s]],36);for(let i=0;i<3;i++)e.spoke(i/3*Ze+.4,.1,.05,i/3*Ze+.4,.66,.04,.78,.86,.6,.01);for(let i=0;i<3;i++)t.puck(Math.cos(i/3*Ze)*.5,Math.sin(i/3*Ze)*.5,.072,.98,.7,12);for(let i=0;i<2;i++)t.puck(Math.cos(i/2*Ze+1.2)*.31,Math.sin(i/2*Ze+1.2)*.31,.05,.96,.7,10);n.lathe([[.66,.15],[.9,.12],[.96,.05],[.96,0]],20)},petal(n,e){Qt(n,.035);for(let t=0;t<6;t++){let i=t/6*Ze,s=Array.from({length:12},(r,o)=>{let a=o/12*Ze,[l,c]=[.405+Math.cos(a)*.255,Math.sin(a)*.17*(1+.28*Math.cos(a))];return[Math.cos(i)*l-Math.sin(i)*c,Math.sin(i)*l+Math.cos(i)*c]});n.block(s,.5,s.map((r,o)=>.88+.08*Math.cos(o/12*Ze)),.035)}e.lathe([[.6,.16],[.9,.14],[.98,.06],[.98,0]],16)}},zh=new Map;function Gh(n){let e=zh.get(n);if(!e){let[t,i,s,r]=[new Rs,new Rs,new Rs,new Rs];Xg(t),qg(i),Zg[n](s,i,r),e={tyre:t.build(),dark:i.build()};let[o,a]=[s.build(),r.build()];o.getAttribute("position").count&&(e.rim=o),a.getAttribute("position").count&&(e.glow=a),zh.set(n,e)}return e}var Yg=new Set(["HeadlightGlow","TaillightGlow"]),$g=2.4;function fo(n){return n.castShadow=n.receiveShadow=!0,n}var Jg={gloss:[.46,.12,.9,.85,0,.1],matte:[.86,.02,0,.6,0,0],metallic:[.3,.72,.9,1.15,0,.22],pearl:[.27,.58,1,1.45,1,.12]},po=class{constructor(e,t,i){se(this,"tone",{uBody:{value:new Ue},uTone:{value:new Ue},uToneK:{value:0}});se(this,"paint");se(this,"thumbPaint");se(this,"rim",new gi({roughness:.27,metalness:.85,envMapIntensity:1.25}));se(this,"rimGlow",new mn({toneMapped:!1}));se(this,"vent",new mn({toneMapped:!1}));se(this,"ball",new rr({color:"#c4ccd8",roughness:.38,metalness:.35,clearcoat:.4}));se(this,"tyre",new gi({color:1909034,roughness:.78,metalness:0}));se(this,"dark",new gi({color:1711914,roughness:.55,metalness:.4}));se(this,"named",new Map);let s=r=>{let o=new rr({map:r,normalMap:i,clearcoat:.8,clearcoatRoughness:.06});return o.onBeforeCompile=a=>{Object.assign(a.uniforms,this.tone),a.fragmentShader=`uniform vec3 uBody, uTone;
uniform float uToneK;
${a.fragmentShader}`.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
          if (uToneK > 0.0) {
            // Anodized: what faces up or away trades the body's colour for the second one, and the decal's the other way.
            float turned = 1.0 - abs(dot(nonPerturbedNormal, normalize(vViewPosition)));
            float up = max(0.0, dot(nonPerturbedNormal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz));
            vec3 way = uTone - uBody;
            float own = clamp(dot(diffuseColor.rgb - uBody, way) / max(dot(way, way), 1e-4), 0.0, 1.0);
            const vec3 L = vec3(0.3, 0.6, 0.1);
            // Its darks and lights (cracks, shutlines) stay.
            float lum = clamp(dot(diffuseColor.rgb, L) / max(dot(mix(uBody, uTone, own), L), 0.004), 0.0, 1.25);
            diffuseColor.rgb = mix(diffuseColor.rgb, mix(uTone, uBody, own) * lum, uToneK * smoothstep(0.3, 0.82, turned * 0.65 + up * 0.5));
          }`)},o};this.paint=s(e),this.thumbPaint=s(t)}setFinish({finish:e,primary:t,secondary:i,decal:s}){let[r,o,a,l,c,h]=Jg[e];for(let u of[this.paint,this.thumbPaint])u.roughness=r,u.metalness=o,u.clearcoat=Math.max(a,.001),u.envMapIntensity=l,u.normalScale.setScalar(h);this.tone.uBody.value.set(t),this.tone.uTone.value.set(i),this.tone.uToneK.value=uo(s)?0:c}setRim(e,t,i,s){e.color.set(s??(i==="stock"?"#bcc4d2":Vh[i])),e.metalness=s?.5:.85,e.roughness=s?.32:.27,t.color.set(s??Vl[i]??Vl.halo).multiplyScalar(1.2)}wheel(e){return e==="tyre"?this.tyre:e==="dark"?this.dark:e==="rim"?this.rim:this.rimGlow}kit(e,t,i){let s=`${t}/${i}`,r=this.named.get(s);if(!r){let o=e.materials.get(i);r=Yg.has(i)||t==="ball"&&i.includes("Glow")?new mn({color:o.emissive.clone().multiplyScalar($g),toneMapped:!1}):new gi({color:o.color,metalness:o.metalness,roughness:i==="WindowGlass"?.07:o.roughness,envMapIntensity:i==="WindowGlass"?1.6:1}),this.named.set(s,r)}return r}dispose(){for(let e of[this.paint,this.thumbPaint,this.rim,this.rimGlow,this.vent,this.ball,this.tyre,this.dark,...this.named.values()])e.dispose()}},mo=class n{constructor(e,t,i){se(this,"mats",i);se(this,"group",new Nt);se(this,"vents");se(this,"half");se(this,"frontHub");se(this,"painted",[]);se(this,"hubs",[]);se(this,"wheels","stock");let s=new Tn,r=[new Tn,new Tn],o=new Map;for(let l of e.parts){let c=e.at.get(l.node),h=l.node.startsWith("wheel_"),u=l.material==="BoostGlow",f=l.material==="BodyPaint"?i.paint:u?i.vent:h&&l.material==="RimAlloy"?i.rim:i.kit(e,t,l.material),d=fo(new je(l.geometry,f));if(h){let m=o.get(l.node);m||(m={node:new Nt,spin:new Nt,radius:0,half:0,stock:[],fitted:[]},m.node.position.copy(c),m.node.add(m.spin),this.group.add(m.node),o.set(l.node,m)),l.material==="TireRubber"&&(l.geometry.computeBoundingBox(),m.radius=l.geometry.boundingBox.max.z,m.half=l.geometry.boundingBox.max.x),m.stock.push(d),m.spin.add(d);continue}if(d.position.copy(c),this.group.add(d),l.material==="BodyPaint"&&(this.painted.push(d),l.geometry.computeBoundingBox(),s.union(l.geometry.boundingBox.clone().translate(c))),u&&l.node==="exhaust"){let m=l.geometry.getAttribute("position"),v=new A;for(let g=0;g<m.count;g++)r[m.getX(g)<0?0:1].expandByPoint(v.fromBufferAttribute(m,g).add(c))}}this.hubs=[...o.values()],this.frontHub=this.hubs.reduce((l,c)=>c.node.position.x>0&&c.node.position.z>l.z?c.node.position:l,new A(0,0,-9));let a=l=>{let c=l.getCenter(new A);return c.z=l.min.z-.01,c};this.vents=[a(r[0]),a(r[1])],this.half=new ve(s.max.x,(s.max.z-s.min.z)/2)}setPaint(e){for(let t of this.painted)t.material=e}setWheels(e){if(e!==this.wheels){this.wheels=e;for(let t of this.hubs){t.spin.remove(...t.stock,...t.fitted),t.fitted=e==="stock"?[]:n.fit(e,this.mats,t.radius,t.half);let i=t.node.position.x<0;t.node.scale.x=i&&e!=="stock"?-1:1,t.spin.add(...e==="stock"?t.stock:t.fitted)}}}static fit(e,t,i,s){return Object.entries(Gh(e)).map(([r,o])=>{let a=fo(new je(o,t.wheel(r)));return a.scale.set(s,i,i),a})}sampleWheel(e){let t=new Nt,i=this.hubs.find(s=>s.node.position.x>0);if(e==="stock")for(let s of i.stock)t.add(new je(s.geometry,s.material));else t.add(...n.fit(e,this.mats,i.radius,i.half));return t.scale.setScalar(.5/i.radius),t}roll(e){for(let t of this.hubs)t.spin.rotation.x=(t.spin.rotation.x+e)%(Math.PI*2)}};function go(n,e){n.setRim(n.rim,n.rimGlow,e.wheels,vi(e.wheels,e.wheelColor))}var Wh={soft:0,flame:1,streak:2,square:3,hex:4,ring:5,smoke:6,star:7,paper:8,card:9,bolt:10,petal:11,note:12,digit:13,bubble:14,flake:15,drop:16,gem:17,rays:18,sprite:19,slab:20,vortex:21},Kg={camera:0,travel:1,tumble:2,z:3,floor:4,turn:5},Gl=`
const float REACH = 13.0;
const float LAG = 0.4;
float lead(float t) { float l = max(0.0, t) / 2.4; return l * (0.6 + 0.4 * l); }
vec3 flight(float q, float side, float t) {
  float open = smoothstep(0.0, 0.2, q);
  float a = q * 8.2 + 0.7 + side * 3.1416 + 0.5 * sin(q * 5.0 + side * 1.7);
  float r = (0.95 + 0.4 * q) * open * (1.0 + 0.14 * sin(q * 9.0 + side * 2.6));
  // The path wanders, and a wave runs down the body as it swims.
  vec2 wave = vec2(sin(q * 31.0 - t * 5.0 + side * 2.0), cos(q * 25.0 - t * 4.2 + side)) * 0.13 * open;
  return vec3(cos(a) * r * 1.15 - 0.9 * q, sin(a) * r * 0.72 + 0.25 * open + 1.5 * q, -REACH * q) + vec3(wave, 0.0);
}
`,jg=`
attribute vec4 aR;
attribute float aI;
uniform float uT, uOn, uOff, uBurst, uSpread, uCone, uDrag, uLift, uJit, uStretch, uSpin, uFade, uGroupR, uGroups, uSnap, uTwinkle, uScale;
uniform vec2 uLife, uSpeed, uSwirl, uSize;
uniform vec3 uA, uB, uDir, uC0, uC1, uC2;
uniform float uPalette, uImplode, uUp, uAlpha, uPop, uHue, uFan;
uniform vec2 uVortex;
uniform float uTrail;
uniform vec3 uFrom;
uniform int uFace;
varying vec2 vP;
varying vec3 vC;
varying float vA, vSeed, vK;

float h1(float n) { return fract(sin(n * 127.1 + 11.7) * 43758.5453); }

${Gl}
void main() {
  vP = position.xy;
  vA = 0.0; vC = vec3(0.0); vSeed = aR.z; vK = 0.0;
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);

  float life = mix(uLife.x, uLife.y, aR.x);
  float group = floor(aI * uGroups);
  float age, birth;
  vec4 r = aR;
  if (uBurst > 0.5) {
    birth = uOn + aR.y * uSpread + (uGroups > 1.0 ? group * 0.17 : 0.0);
    age = uT - birth;
    if (age < 0.0 || age > life) return;
  } else {
    float cyc = uT / life + aI * 7.13;
    age = fract(cyc) * life;
    birth = uT - age;
    if (birth < uOn || birth > uOff) return;
    r = fract(aR + floor(cyc) * vec4(0.618, 0.4142, 0.7321, 0.2718));
  }
  float k = age / life;
  vK = k;

  float z = r.y * 2.0 - 1.0;
  float a = r.z * 6.2832;
  vec3 s = vec3(sqrt(max(0.0, 1.0 - z * z)) * vec2(cos(a), sin(a)), z);
  vec3 d = normalize(mix(uDir, s, uCone) + 1e-4);
  if (uUp > 0.5) d.y = abs(d.y);
  float v = mix(uSpeed.x, uSpeed.y, r.w);
  float at = uImplode > 0.5 ? life - age : age;
  float e = exp(-uDrag * at);
  float run = uDrag > 0.001 ? (1.0 - e) / uDrag : at;
  vec3 from = mod(aI * 997.0, 2.0) < 1.0 ? uA : uB;
  if (uGroups > 1.0) {
    float ga = group * 2.4;
    from += vec3(cos(ga) * uGroupR * 1.1, (0.5 + 0.5 * sin(ga * 1.7)) * uGroupR * 0.75, 0.0) * step(0.5, group);
  }
  from += uFrom;
  float who = mod(floor(aI * 997.0), 2.0);
  if (uTrail > 0.5) {
    float q = lead(birth) - LAG * h1(r.x * 73.0);
    if (q < 0.01) return;
    from += flight(q, who, birth);
  }
  float band = fract(aI * 61.803);
  from.y += (band - 0.5) * uFan * (0.55 + 0.9 * k);
  vec3 p = from + s * uJit * h1(r.w * 91.0) + d * v * run * uScale;
  p.y += 0.5 * uLift * at * at;
  vec3 vel = d * v * e;
  vel.y += uLift * at;
  if (uImplode > 0.5) vel = -vel;
  if (uSwirl.x > 0.0) {
    float t = aI * 6.2832 * 3.0 + age * uSwirl.y * 6.2832;
    p.xy += vec2(cos(t), sin(t)) * uSwirl.x * min(1.0, k * 5.0) * (uImplode > 0.5 ? (1.0 - k) * 4.0 : 1.0 + k);
  }
  if (uVortex.x > 0.0) {
    float t = aI * 6.2832 * 9.0 + age * uVortex.y * 6.2832 * (0.7 + 0.6 * r.x);
    float w = uVortex.x * (0.22 + 0.3 * max(0.0, p.y)) * (0.7 + 0.5 * r.z);
    p.xz += vec2(cos(t), sin(t)) * w;
    vel.xz += vec2(-sin(t), cos(t)) * w * uVortex.y * 6.2832;
  }
  if (uSnap > 0.0) p = (floor(p / uSnap) + 0.5) * uSnap;

  float size = uPop > 0.5
    ? mix(uSize.x, uSize.y, 1.0 - pow(1.0 - min(1.0, k * 7.0), 3.0)) * (1.0 - smoothstep(0.88, 1.0, k)) * uScale
    : mix(uSize.x, uSize.y, k) * (0.7 + 0.6 * h1(r.x * 57.0)) * uScale;
  if (p.y < 0.02) { p.y = 0.02 + (0.02 - p.y) * 0.3; vel.y *= -0.3; }

  float spin = r.x * 6.2832 + uSpin * age * (r.y > 0.5 ? 1.0 : -1.0);
  vec2 c = position.xy;
  float shade = 1.0;
  if (uFace == 1) {
    vec4 mv = viewMatrix * vec4(p, 1.0);
    vec2 vv = (viewMatrix * vec4(vel, 0.0)).xy;
    float len = length(vv);
    vec2 dir = len > 1e-3 ? vv / len : vec2(0.0, 1.0);
    vec2 side = vec2(-dir.y, dir.x);
    mv.xy += dir * c.y * (size + uStretch * len * uScale) + side * c.x * size;
    gl_Position = projectionMatrix * mv;
  } else if (uFace == 0) {
    vec4 mv = viewMatrix * vec4(p, 1.0);
    float cs = cos(spin), sn = sin(spin);
    if (uSpin == 0.0) { cs = 1.0; sn = 0.0; }
    c.y *= max(uStretch, 1.0);
    mv.xy += mat2(cs, sn, -sn, cs) * c * size;
    gl_Position = projectionMatrix * mv;
  } else {
    vec3 o;
    if (uFace == 2) {
      vec3 ax = normalize(s + vec3(0.2, 0.7, 0.1));
      vec3 q = vec3(c.x, c.y * max(uStretch, 1.0), 0.0);
      float cs = cos(spin), sn = sin(spin);
      o = q * cs + cross(ax, q) * sn + ax * dot(ax, q) * (1.0 - cs);
      vec3 n = vec3(0.0, 0.0, 1.0) * cs + cross(ax, vec3(0.0, 0.0, 1.0)) * sn + ax * ax.z * (1.0 - cs);
      shade = 0.55 + 0.45 * abs(dot(n, normalize(vec3(0.3, 0.8, -0.5)))) + 0.15 * abs(n.z);
    } else if (uFace == 3) {
      o = vec3(c.x, c.y * max(uStretch, 1.0), 0.0);
    } else if (uFace == 5) {
      float t = uSpin * exp(-age * 4.6) * 6.2832 - 0.36;
      o = vec3(c.x * cos(t), c.y * max(uStretch, 1.0), c.x * sin(t));
      shade = 0.6 + 0.4 * abs(cos(t));
    } else {
      o = vec3(c.x, 0.0, c.y);
      p.y = 0.03;
    }
    gl_Position = projectionMatrix * viewMatrix * vec4(p + o * size, 1.0);
  }

  vec3 col = mix(mix(uC0, uC1, smoothstep(0.0, 0.35, k)), uC2, smoothstep(0.35, 1.0, k));
  if (uPalette > 0.5) {
    float w = uGroups > 1.0 ? fract((group + 0.5) / 3.0) : h1(aR.x * 31.0 + aR.w);
    col = w < 0.34 ? uC0 : (w < 0.67 ? uC1 : uC2);
  }
  if (uTrail > 0.5) {
    vec3 own = who < 0.5 ? uC1 : uC2;
    col = mix(mix(own, uC0, 0.4), own * 0.6, smoothstep(0.0, 0.7, k));
  }
  if (uHue > 0.5) {
    float w = uFan > 0.0 ? 0.80 - band * 0.80 : h1(aR.x * 31.0 + aR.w);
    col = clamp(abs(fract(w + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0) * 0.86 + 0.14;
  }
  vC = col * shade;
  float tw = uTwinkle > 0.0 ? 0.35 + 0.65 * abs(sin(uT * uTwinkle + r.x * 40.0)) : 1.0;
  vA = uAlpha * smoothstep(0.0, 0.06, k) * (1.0 - smoothstep(uFade, 1.0, k)) * tw;
}
`,Qg=`
precision highp float;
uniform int uShape;
uniform float uSolid, uT;
varying vec2 vP;
varying vec3 vC;
varying float vA, vSeed, vK;

float h1(float n) { return fract(sin(n * 127.1 + 11.7) * 43758.5453); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
const int SPRITE[24] = int[24](24, 60, 36, 60, 126, 219, 153, 36, 102, 255, 255, 255, 126, 60, 24, 0, 24, 24, 255, 126, 60, 126, 102, 66);
float hexd(vec2 p) { p = abs(p); return max(dot(p, vec2(0.866, 0.5)), p.y); }

void main() {
  if (vA <= 0.002) discard;
  vec2 p = vP;
  float r = length(p);
  vec3 c = vC;
  float a = 0.0;
  if (uShape == 0) {
    a = exp(-r * r * 4.5) * (1.0 - smoothstep(0.8, 1.0, r));
  } else if (uShape == 1) {
    float s = vSeed * 6.2832;
    float g = atan(p.y, p.x);
    float lobes = 0.5 * sin(g * 3.0 + s) + 0.3 * sin(g * 5.0 - s * 2.0) + 0.2 * sin(g * 8.0 + s * 3.0);
    float q = r * (1.0 + 0.28 * lobes);
    a = (1.0 - smoothstep(0.35, 0.86, q)) * (0.35 + 0.65 * (1.0 - min(1.0, q * q)));
    c += vec3(0.5) * exp(-r * r * 7.0) * (1.0 - vK);
  } else if (uShape == 2) {
    float w = 1.0 - abs(p.x);
    a = w * w * smoothstep(-1.0, 0.7, p.y) * (1.0 - smoothstep(0.7, 1.0, p.y));
    c += vec3(0.35) * w * w * smoothstep(0.2, 0.8, p.y);
  } else if (uShape == 3) {
    float d = max(abs(p.x), abs(p.y));
    a = (1.0 - smoothstep(0.78, 0.84, d)) * (0.45 + 0.55 * smoothstep(0.5, 0.75, d));
  } else if (uShape == 4) {
    float d = hexd(p);
    a = (1.0 - smoothstep(0.8, 0.86, d)) * (0.14 + 0.86 * smoothstep(0.58, 0.72, d));
  } else if (uShape == 5) {
    float d = (r - 0.88) / 0.05;
    a = exp(-d * d) + (d < 0.0 ? exp(d * 0.3) * 0.16 : 0.0);
  } else if (uShape == 6) {
    float s = vSeed * 6.2832;
    float g = atan(p.y, p.x);
    float q = r * (1.0 + 0.12 * sin(g * 3.0 + s) + 0.08 * sin(g * 5.0 - s));
    a = exp(-q * q * 3.2) * (1.0 - smoothstep(0.7, 1.0, q));
  } else if (uShape == 7) {
    vec2 q = abs(p);
    float cross4 = max(0.0, 1.0 - (q.x * 9.0 + q.y * 1.1)) + max(0.0, 1.0 - (q.y * 9.0 + q.x * 1.1));
    a = cross4 + exp(-r * r * 26.0);
    c += vec3(0.5) * exp(-r * r * 40.0);
  } else if (uShape == 8) {
    a = 1.0;
  } else if (uShape == 9) {
    // A draft card: the frame in its rarity's colour, the night-blue body, a figure and the diagonal hairlines.
    float d = box(p, vec2(0.98), 0.12);
    if (d > 0.0) discard;
    vec3 body = mix(vec3(0.05, 0.075, 0.135), vec3(0.09, 0.13, 0.22), p.y * 0.5 + 0.5);
    body += 0.035 * step(0.72, fract((p.x + p.y * 1.4) * 5.0));
    float man = min(length((p - vec2(0.0, 0.22)) * vec2(1.0, 1.4)) - 0.26, box(p - vec2(0.0, -0.32), vec2(0.42, 0.22), 0.2));
    body = mix(body, vC * 0.75, 1.0 - smoothstep(-0.02, 0.03, man));
    body = mix(body, vC, step(abs(p.y + 0.74), 0.05) * step(abs(p.x), 0.5));
    c = mix(body, vC * 1.15, smoothstep(-0.13, -0.1, d));
    a = 1.0;
  } else if (uShape == 11) {
    // A petal: pointed at its foot, notched at its tip, a paler vein down the middle.
    float t = p.y * 0.5 + 0.5;
    float w = 0.62 * pow(max(0.0, sin(3.1416 * pow(t, 0.75))), 0.7);
    float cut = smoothstep(0.0, 0.05, t - (0.86 + abs(p.x) * 0.5));
    a = (1.0 - smoothstep(w - 0.05, w, abs(p.x))) * (1.0 - cut);
    c = c * (0.72 + 0.34 * t) + 0.14 * exp(-p.x * p.x * 90.0) * (1.0 - t);
  } else if (uShape == 12) {
    vec2 q = p - vec2(-0.24, -0.58);
    q = mat2(0.94, -0.34, 0.34, 0.94) * q;
    float head = length(q / vec2(0.36, 0.27)) - 1.0;
    float stem = box(p - vec2(0.05, 0.12), vec2(0.06, 0.7), 0.02);
    float flag = max(abs(p.y - (0.66 - (p.x - 0.05) * 0.85)) - 0.15 + p.x * 0.12, abs(p.x - 0.3) - 0.28);
    a = 1.0 - smoothstep(0.0, 0.05, min(head * 0.3, min(stem, flag)));
    c += vec3(0.2) * a * (1.0 - vK);
  } else if (uShape == 13) {
    float d = vSeed > 0.5
      ? abs(length(p / vec2(0.5, 0.8)) - 0.82) - 0.16
      : min(box(p - vec2(0.05, 0.0), vec2(0.1, 0.78), 0.02), min(box(p - vec2(-0.13, 0.58), vec2(0.2, 0.1), 0.02), box(p - vec2(0.03, -0.72), vec2(0.36, 0.09), 0.02)));
    a = 1.0 - smoothstep(0.0, 0.06, d);
  } else if (uShape == 14) {
    float d = (r - 0.84) / 0.05;
    a = exp(-d * d) * 0.85 + 0.09 * step(r, 0.84) + 0.35 * smoothstep(0.35, 0.84, r) * step(r, 0.84);
    float s = length((p - vec2(-0.34, 0.4)) * vec2(1.0, 1.5));
    float shine = exp(-s * s * 40.0);
    a += shine;
    c = c * (0.8 + 0.5 * p.y) + vec3(0.12, 0.0, 0.16) * (1.0 - p.y) + vec3(shine);
  } else if (uShape == 15) {
    float g = atan(p.y, p.x) + 0.5236;
    g = abs(mod(g, 1.0472) - 0.5236);
    vec2 q = r * vec2(cos(g), sin(g));
    float arm = max(q.y - 0.045, q.x - 0.95);
    float b1 = max(abs(dot(q - vec2(0.42, 0.0), vec2(-0.866, 0.5))) - 0.04, q.y - 0.3);
    float b2 = max(abs(dot(q - vec2(0.68, 0.0), vec2(-0.866, 0.5))) - 0.035, q.y - 0.18);
    a = 1.0 - smoothstep(0.0, 0.05, min(arm, min(b1, b2)));
    a += 0.25 * exp(-r * r * 5.0);
  } else if (uShape == 16) {
    float s = vSeed * 6.2832;
    float g = atan(p.y, p.x);
    float q = r * (1.0 + 0.1 * sin(g * 2.0 + s) + 0.07 * sin(g * 3.0 - s));
    a = 1.0 - smoothstep(0.74, 0.82, q);
    float s2 = length(p - vec2(-0.24, 0.3));
    c = c * (0.72 + 0.4 * smoothstep(-0.8, 0.8, p.y)) + vec3(0.55) * exp(-s2 * s2 * 34.0);
  } else if (uShape == 17) {
    // A cut stone: four facets and a bright table.
    float d = abs(p.x) * 1.5 + abs(p.y);
    a = 1.0 - smoothstep(0.93, 1.0, d);
    float f = p.x > 0.0 ? (p.y > 0.0 ? 1.0 : 0.5) : (p.y > 0.0 ? 1.45 : 0.74);
    if (d < 0.42) f = 1.65;
    c = c * f + vec3(0.35) * step(d, 0.42) * vSeed;
  } else if (uShape == 18) {
    float g = atan(p.y, p.x) + uT * 0.3;
    float f = pow(0.5 + 0.5 * cos(g * 9.0), 4.0) + 0.55 * pow(0.5 + 0.5 * cos(g * 14.0 - uT * 0.9), 6.0);
    a = f * exp(-r * 1.5) * (1.0 - smoothstep(0.7, 1.0, r)) + 0.5 * exp(-r * r * 14.0);
  } else if (uShape == 19) {
    vec2 q = floor((p * 0.5 + 0.5) * 8.0);
    int row = SPRITE[int(clamp(7.0 - q.y, 0.0, 7.0)) + 8 * int(min(2.0, floor(vSeed * 3.0)))];
    a = float((row >> int(clamp(q.x, 0.0, 7.0))) & 1);
    c = c * (0.8 + 0.04 * q.y) + vec3(0.12);
  } else if (uShape == 20) {
    a = step(abs(p.y), 0.05 + 0.24 * vSeed) * step(abs(p.x), 0.96) * (0.7 + 0.3 * step(0.5, fract(p.x * 3.0 + vSeed * 9.0)));
  } else if (uShape == 21) {
    // A way through: three arms turning inwards, dark in the middle, a hard bright rim.
    float g = atan(p.y, p.x);
    float arm = pow(0.5 + 0.5 * sin(g * 3.0 + log(max(r, 0.02)) * 7.0 + uT * 9.0), 3.0);
    float in1 = 1.0 - smoothstep(0.76, 0.8, r + 0.018 * sin(g * 7.0 + uT * 11.0));
    float d = (r - 0.79) / 0.03;
    float edge = exp(-d * d) * 1.5 + exp(-max(0.0, r - 0.79) * 15.0) * (1.0 - in1) * 0.6 * (1.0 - smoothstep(0.88, 1.0, r));
    c = c * (arm * smoothstep(0.05, 0.6, r) * 0.95 + 0.05) * in1 + (c + 0.3) * edge;
    gl_FragColor = vec4(c * vA, in1 * vA * 0.96);
    return;
  } else {
    float seg = floor(p.y * 7.0 + floor(uT * 26.0) * 3.0);
    float f = fract(p.y * 7.0);
    float j0 = h1(seg + vSeed * 91.0) - 0.5, j1 = h1(seg + 1.0 + vSeed * 91.0) - 0.5;
    float d = abs(p.x - mix(j0, j1, f) * 1.1);
    a = (exp(-d * d * 260.0) * 1.2 + exp(-d * 7.0) * 0.4) * (1.0 - smoothstep(0.6, 1.0, abs(p.y)));
    c += vec3(0.6) * exp(-d * d * 300.0);
  }
  a *= vA;
  gl_FragColor = vec4(c * a, a * uSolid);
}
`,vo=null,yo=class{constructor(e,t,i,s,r){se(this,"mesh");vo??(vo={position:new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),index:new Rt(new Uint16Array([0,1,2,0,2,3]),1)});let o=new ao;o.setAttribute("position",vo.position),o.setIndex(vo.index);let a=new Float32Array(e.n*4),l=new Float32Array(e.n),c=1013+e.n*31+Wh[e.shape]*7;for(let d=0;d<a.length;d++)a[d]=(c=c*48271%2147483647)/2147483647;for(let d=0;d<e.n;d++)l[d]=d/e.n;o.setAttribute("aR",new Ms(a,4)),o.setAttribute("aI",new Ms(l,1)),o.instanceCount=e.n;let h=d=>({value:d}),u=d=>({value:new ve(d[0],d[1])}),f=new xt({vertexShader:jg,fragmentShader:Qg,uniforms:{uT:h(0),uOn:h(e.delay??0),uOff:h(1e9),uBurst:h(t?1:0),uSpread:h(e.spread??0),uCone:h(e.cone),uDrag:h(e.drag??0),uLift:h(e.lift??0),uJit:h(e.jitter??0),uStretch:h(e.stretch??0),uSpin:h(e.spin??0),uFade:h(e.fade??.45),uAlpha:h(e.alpha??1),uGroups:h(e.groups?.[0]??1),uGroupR:h(e.groups?.[1]??0),uSnap:h(e.snap??0),uTwinkle:h(e.twinkle??0),uScale:h(1),uSolid:h(e.solid??0),uPalette:h(e.palette?1:0),uImplode:h(e.implode?1:0),uUp:h(e.up?1:0),uPop:h(e.pop?1:0),uHue:h(e.rainbow&&!r?1:0),uFan:h(e.fan??0),uTrail:h(e.trail?1:0),uVortex:u(e.vortex??[0,0]),uFrom:{value:new A(...e.offset??[0,0,0])},uLife:u(e.life),uSpeed:u(e.speed),uSwirl:u(e.swirl??[0,0]),uSize:u(e.size),uA:{value:new A},uB:{value:new A},uDir:{value:new A(...e.dir??[0,0,-1]).normalize()},uC0:{value:i(e.colors[0])},uC1:{value:i(e.colors[1])},uC2:{value:i(e.colors[2])},uFace:{value:Kg[e.face??"camera"]},uShape:{value:Wh[e.shape]}},transparent:!0,depthWrite:!1,side:Ut,blending:Rn,blendSrc:Qn,blendDst:hn});this.mesh=new je(o,f),this.mesh.frustumCulled=!1,this.mesh.renderOrder=s}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function qh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Xh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=Xh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Xh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Rt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Wl=Math.PI*2,ti=-1.25;function $t(n,e,t,i){let s=n.index?n.toNonIndexed():n;s.deleteAttribute("uv");let r=s.getAttribute("position").count,o=a=>new rt(Float32Array.from({length:r*a.length},(l,c)=>a[c%a.length]),a.length);return s.setAttribute("aP",o([e.x,e.y,e.z])),s.setAttribute("aD",o([t,i])),s}var e1={crystals(){let n=[],e=new A(0,ti,-.1);for(let t=0;t<40;t++){let i=t*.618034%1,s=.16+.84*Math.sqrt(1-t/40),r=t*2.39996,o=Math.sqrt(1-s*s),a=new A(Math.cos(r)*o*1.25,s,Math.sin(r)*o).normalize(),l=(.9+1.9*s)*(.7+.5*i),c=.1+.13*(i*7%1),h=new ir([[c*.55,0],[c,l*.72],[0,l]].map(([u,f])=>new ve(u,f)),6).toNonIndexed();h.applyQuaternion(new Fn().setFromUnitVectors(new A(0,1,0),a)),h.translate(e.x,e.y,e.z),h.computeVertexNormals(),n.push($t(h,e,.02+(1-s)*.16+i*.05,i))}return n},bars(){return Array.from({length:36},(n,e)=>{let t=e/36*Wl,i=e*.618034%1,s=new Bn(.27,1,.13).translate(0,.5,0).rotateY(-t+Math.PI/2),r=new A(Math.cos(t)*2.5,ti,Math.sin(t)*2.5);return s.scale(1,1.1+1.5*(.5+.5*Math.sin(t*3))+.5*i,1).translate(r.x,r.y,r.z),$t(s,r,Math.abs(Math.sin(t/2))*.22,i)})},cup(){let n=[[0,-.95],[.5,-.95],[.5,-.8],[.34,-.76],[.3,-.62],[.12,-.5],[.09,-.3],[.17,-.22],[.09,-.14],[.2,-.04],[.42,.12],[.56,.4],[.6,.78],[.66,.86],[.6,.88],[.52,.78],[.44,.4],[0,.16]].map(([i,s])=>new ve(i,s)),e=new A(0,0,0),t=[$t(new ir(n,40),e,0,0)];for(let i of[-1,1]){let s=new Ss([[.52,.68],[.86,.74],[.95,.46],[.72,.2],[.36,.08]].map(([r,o])=>new A(i*r,o,0)));t.push($t(new sr(s,20,.05,8),e,0,0))}return t},flower(){let n=[];return[[9,2.3,.62,.1],[8,1.65,.52,.55],[6,1,.38,1]].forEach(([e,t,i,s],r)=>{for(let o=0;o<e;o++){let a=new Zt(1,1,4,8),l=a.getAttribute("position");for(let c=0;c<l.count;c++){let h=l.getY(c)+.5,u=l.getX(c)*2,f=i*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(Math.min(.985,h+.02),.8))),.7);l.setXYZ(c,u*f,h*t-.05-.1*t*u*u*h,-s*h*(1.2-.5*h)-.16*u*u*h-r*.03)}a.rotateZ(o/e*Wl+r*.35),a.computeVertexNormals(),n.push($t(a,new A(0,0,0),r*.13+o%2*.05,o/e))}}),n},dragons(){let n=[],t=l=>.2*Math.pow(Math.sin(Math.PI*Math.min(1,.3+l*.7)),.8)*(1-.3*l)+.008,i=(l,c=12)=>{let h=new Zt(1,1,c,l.length-1),u=h.getAttribute("position");l.forEach(([d,m,v,g],p)=>{for(let b=0;b<=c;b++){let M=b/c*Wl;u.setXYZ(p*(c+1)+b,Math.sin(M)*m,(v+g)/2+Math.cos(M)*(v-g)/2,d)}}),h.computeVertexNormals();let f=h.getAttribute("normal");for(let d=0;d<l.length;d++){let[m,v]=[d*(c+1),d*(c+1)+c],g=new A(f.getX(m)+f.getX(v),f.getY(m)+f.getY(v),f.getZ(m)+f.getZ(v)).normalize();f.setXYZ(m,g.x,g.y,g.z),f.setXYZ(v,g.x,g.y,g.z)}return h},s=(l,c,h=9,u=5)=>{let f=new Ss(l.map(([v,g,p])=>new A(v,g,p))),d=new sr(f,h,c,u),m=d.getAttribute("position");for(let v=0;v<m.count;v++){let g=Math.floor(v/(u+1))/h,p=f.getPointAt(g),b=1-.93*g;m.setXYZ(v,p.x+(m.getX(v)-p.x)*b,p.y+(m.getY(v)-p.y)*b,p.z+(m.getZ(v)-p.z)*b)}return d},r=(l,c,h)=>{let u=new Zt(1,1,2,l),f=u.getAttribute("position"),d=[];for(let p=0;p<f.count;p++){let b=f.getX(p)+.5,[M,x]=[c(.5-f.getY(p)),h(.5-f.getY(p))];f.setXYZ(p,M[0]+(x[0]-M[0])*b,M[1]+(x[1]-M[1])*b,M[2]+(x[2]-M[2])*b),d.push(b)}u.computeVertexNormals();let m=Array.from(u.index.array,p=>d[p]),v=$t(u,new A(2,0,0),0,0),g=v.getAttribute("aP");return m.forEach((p,b)=>g.setZ(b,p)),v},o=(l,c,h)=>{for(let u=0;u<l.getAttribute("aD").count;u++)l.getAttribute("aD").setY(u,c),h&&l.getAttribute("aP").setY(u,1);n.push(l)},a=new A(0,0,0);for(let l of[0,1]){o($t(i(Array.from({length:45},(h,u)=>{let f=u/44,d=t(f);return[-f*5.2+.04,d*.84,d,-d*.92]}),8),a,0,l),l,!1);let c=h=>.27+.36*Math.exp(-h*9)+.34*Math.pow(h,6);o(r(52,h=>[0,t(h)*.7,-h*5.2],h=>[0,t(h)*.7+c(h),-h*5.2-.22]),l,!1),o(r(14,h=>[0,-t(.82+h*.18)*.6,-(.82+h*.18)*5.2],h=>[0,-.1-.34*h,-(.82+h*.18)*5.2-.3]),l,!1),o($t(i([[-.12,.13,.16,-.14],[0,.18,.2,-.14],[.12,.215,.24,-.1],[.23,.21,.255,-.06],[.31,.17,.2,-.045],[.4,.115,.115,-.04],[.55,.095,.085,-.045],[.7,.105,.11,-.06],[.79,.08,.09,-.06],[.84,.01,.02,-.02]]),a,0,l),l,!0),o($t(i([[-.02,.1,-.02,-.15],[.14,.13,-.06,-.17],[.32,.1,-.1,-.19],[.48,.075,-.13,-.205],[.62,.055,-.15,-.21],[.68,.008,-.165,-.18]],8),a,0,l),l,!0);for(let h of[-1,1]){o($t(s([[h*.1,.2,.14],[h*.19,.36,0],[h*.25,.42,-.26],[h*.2,.56,-.56]],.045),a,0,l),l,!0),o($t(s([[h*.09,0,.72],[h*.26,-.03,.62],[h*.4,0,.2],[h*.42,.1,-.3],[h*.55,.02,-.85]],.016),a,0,l),l,!0);for(let[u,f,d,m]of[[.16,.2,-.62,.26],[.07,.3,-.55,.1],[-.03,.31,-.46,-.1],[-.11,.2,-.4,-.27]])o($t(s([[h*.13,u,.08],[h*(.15+f*.7),(u+m)/2+.03,d*.35],[h*(.13+f),m,d]],.05,6,4),a,0,l),l,!0);o($t(s([[h*.1,.17,.44],[h*.18,.21,.3],[h*.24,.27,.05]],.035,5,4),a,0,l),l,!0);for(let[u,f,d]of[[.7,-.05,-.1],[.5,-.04,-.07]])o($t(s([[h*.075,f,u],[h*.08,f+d,u-.02]],.02,2,4),new A(1,0,0),0,l),l,!0);o($t(new mi(.036,6,5).scale(.7,.8,1.5).rotateX(.35).translate(h*.168,.13,.31),new A(1,0,0),0,l),l,!0)}for(let h of[-.05,0,.05])o($t(s([[h,-.2,.42],[h*2,-.34,.3],[h*3.2,-.44-(h?0:.08),.02]],.035,6,4),a,0,l),l,!0)}return n},lightning(){let n=[],e=7,t=()=>(e=e*16807%2147483647)/2147483647,i=a=>new A(t()-.5,t()-.5,t()-.5).multiplyScalar(a),s=(a,l,c)=>{let h=[a,l],u=a.distanceTo(l)*.36;for(let f=0;f<c;f++,u*=.54)h=h.flatMap((d,m)=>m?[h[m-1].clone().lerp(d,.4+.2*t()).add(i(u)),d]:[d]);return h},r=(a,l,c,h,u,f)=>{let d=[],m=[],v=[],g=[],p=a.length-1,b=(x,P)=>{let w=a[Math.min(p,x+1)].clone().sub(a[Math.max(0,x-1)]).normalize();d.push(a[x].x,a[x].y,a[x].z),m.push(w.x,w.y,w.z),v.push(P,l*(1-.65*(x/p)),c+(h-c)*(x/p)),g.push(u,f)};for(let x=0;x<p;x++)for(let[P,w]of[[x,-1],[x+1,-1],[x+1,1],[x,-1],[x+1,1],[x,1]])b(P,w);let M=new Ct;for(let[x,P,w]of[["position",d,3],["normal",m,3],["aP",v,3],["aD",g,2]])M.setAttribute(x,new rt(P,w));n.push(M)};return[[-2.3,ti,-.9,0],[2.5,.9,-.5,0],[-1.7,1.7,-.3,.02],[1.2,ti,-1.6,.03],[.5,2.2,-.4,.24],[2.7,ti,-.7,.3],[-2.8,.4,-.8,.46],[-.5,ti,-1.9,.52],[1.9,1.7,-.6,.7],[-1.9,ti,-1.5,.76],[2.9,-.2,-1,.94],[-1.1,2,-.6,1],[.9,ti,-1.9,1.18]].forEach(([a,l,c,h],u)=>{let f=new A(a,l,c),d=s(f.clone().normalize().multiplyScalar(.45),f,5),m=u*.618034%1;r(d,.17,0,1,h,m);for(let v of[9,16,22]){let g=v/32,p=d[v],b=f.clone().sub(p).multiplyScalar(.62+.2*t()),M=p.clone().add(b).add(i(b.length()*1.5));M.y=Math.max(M.y,ti),r(s(p,M,3),.085,g,1,h,m)}}),n}},t1=`
attribute vec3 aP;
attribute vec2 aD;
uniform float uT, uK;
uniform int uKind;
varying vec3 vN, vW, vP;
varying float vH;
varying float vV;
${Gl}
void main() {
  float g = clamp((uT - aD.x) * (uKind == 3 ? 1.9 : 4.0), 0.0, 1.0);
  // Out past its size and back.
  float b = g - 1.0;
  float grow = 1.0 + 2.4 * b * b * b + 1.4 * b * b;
  vec3 q = position - aP;
  vec3 n = normal;
  if (uKind == 5) {
    vec3 at = (modelMatrix * vec4(position, 1.0)).xyz;
    vec3 side = normalize(cross(mat3(modelMatrix) * normal, cameraPosition - at));
    vP = aP;
    vH = uT - aD.x;
    vV = aD.y;
    vN = n;
    vW = at + side * aP.x * aP.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
    return;
  }
  if (uKind == 1) {
    float beat = pow(abs(sin(uT * 6.6 + aD.y * 5.0)), 2.0) * exp(-uT * 0.45);
    vH = q.y;
    q.y *= grow * (0.16 + 0.84 * beat) * (1.0 - smoothstep(0.75, 1.0, uK));
  } else if (uKind == 2) {
    float t = uT * 1.5 + 5.0 * exp(-uT * 2.6);
    mat3 m = mat3(cos(t), 0.0, -sin(t), 0.0, 1.0, 0.0, sin(t), 0.0, cos(t));
    q = m * q * grow * (1.0 - smoothstep(0.9, 1.0, uK));
    q.y += 0.25 * grow;
    n = m * n;
  } else if (uKind == 3) {
    float t = uT * 0.18 - (1.0 - g) * 1.2;
    mat3 m = mat3(cos(t), sin(t), 0.0, -sin(t), cos(t), 0.0, 0.0, 0.0, 1.0);
    vH = length(q.xy);
    q.z *= 2.2 - 1.2 * g;
    q = m * q * grow;
    n = m * n;
  } else if (uKind == 4) {
    float at = lead(uT) + (aP.y > 0.5 ? 0.0 : position.z / REACH);
    if (at < 0.0) at = 0.0;
    vec3 c = flight(at, aD.y, uT);
    vec3 f = normalize(flight(at + 0.012, aD.y, uT) - flight(at, aD.y, uT));
    // It banks into the turn: its back faces out of the coil.
    vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), f));
    vec3 up = cross(f, side);
    float bank = 0.55 * sin(at * 8.2 + 0.7 + aD.y * 3.1416);
    vec3 s2 = side * cos(bank) + up * sin(bank);
    up = up * cos(bank) - side * sin(bank);
    float size = 1.35 * smoothstep(0.0, 0.09, at);
    float lift = aP.z * 0.07 * sin(position.z * 7.0 + uT * 13.0);
    q = c + (s2 * (position.x + lift) + up * position.y + f * (aP.y > 0.5 ? position.z : 0.0)) * size - aP;
    n = s2 * normal.x + up * normal.y + f * normal.z;
    vH = position.z;
    vP = vec3(aP.x, position.y, aD.y);
    vV = aP.z;
  } else {
    vH = length(q);
    q *= grow;
  }
  vec4 w = modelMatrix * vec4(aP + q, 1.0);
  vW = w.xyz;
  vN = n;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,n1=`
uniform vec3 uHot, uMain, uDeep;
uniform float uK, uT;
uniform int uKind;
varying vec3 vN, vW, vP;
varying float vH;
varying float vV;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
}
void main() {
  if (vW.y < 0.0) discard;
  if (uKind == 5) {
    // Runs out in a twentieth of a second, strikes again twice on the same path, dies away.
    if (vH < 0.0 || vP.z > vH * 20.0) discard;
    float beat = exp(-vH * 9.0) + 0.85 * step(0.11, vH) * exp(-(vH - 0.11) * 13.0) + 0.65 * step(0.22, vH) * exp(-(vH - 0.22) * 7.0);
    float x = abs(vP.x);
    float core = 1.0 - smoothstep(0.1, 0.24, x);
    float halo = exp(-x * x * 7.0) * (1.0 - smoothstep(0.75, 1.0, x));
    vec3 light = mix(uDeep, uMain, halo) * halo * 0.6 + (uHot + 0.25) * core;
    gl_FragColor = vec4(light * min(1.4, beat * 1.25) * (1.0 - 0.45 * vP.z), 0.0);
    return;
  }
  vec3 v = normalize(cameraPosition - vW);
  vec3 n = normalize(vN);
  if (dot(n, v) < 0.0) n = -n;
  vec3 l = normalize(vec3(0.35, 0.8, -0.65));
  float d = 0.5 + 0.5 * dot(n, l);
  float rim = pow(1.0 - max(0.0, dot(n, v)), 2.5);
  float spec = pow(max(0.0, dot(reflect(-l, n), v)), 26.0);
  float a = 1.0 - smoothstep(0.72, 1.0, uK);
  vec3 c;
  if (uKind == 0) {
    c = mix(uDeep, uMain, smoothstep(0.25, 0.95, d)) + uHot * (rim * 0.5 + spec * 0.9 + smoothstep(1.2, 2.8, vH) * 0.3);
    a *= 0.62 + 0.38 * rim;
  } else if (uKind == 1) {
    c = mix(mix(uDeep, uMain, smoothstep(0.1, 1.3, vH)), uHot, smoothstep(1.3, 2.7, vH));
    c *= (0.62 + 0.5 * d) * (0.55 + 0.45 * step(0.24, fract(vH * 6.0)));
    a = 0.94;
  } else if (uKind == 2) {
    // Metal: a dark and a bright band of a room that is not there.
    vec3 r = reflect(-v, n);
    float band = smoothstep(-0.25, 0.75, sin(r.y * 5.0 + r.x * 2.2 + 0.8)) * 0.8 + 0.35 * smoothstep(0.5, 0.95, r.y);
    c = mix(uDeep, uMain, band) + uHot * (spec * 1.2 + rim * 0.35 + 0.25 * smoothstep(0.75, 1.0, band));
    a = 1.0;
  } else if (uKind == 4) {
    // Bodies of fire: dark inside, burning at the edges, with flame streaming back along them.
    vec3 own = vP.z > 0.5 ? uDeep : uMain;
    vec3 pale = mix(own, uHot, 0.6);
    float flow = noise(vec2(vH * 5.0 + uT * 7.0, vP.y * 9.0)) * 0.65 + noise(vec2(vH * 13.0 + uT * 15.0, vP.y * 21.0)) * 0.35;
    if (vP.x > 1.5) {
      float tongue = noise(vec2(vH * 9.0 + uT * 9.0 + vV * 2.5, vV * 2.0 + vP.z * 7.0)) * 0.7 + noise(vec2(vH * 24.0 + uT * 17.0, vV * 4.0)) * 0.3;
      float f = smoothstep(0.0, 0.35, 1.05 - vV - tongue * 0.95) * a;
      if (f < 0.14) discard;
      gl_FragColor = vec4(mix(own, pale, (1.0 - vV) * 0.55) * f * (0.9 + 0.5 * flow), f * 0.3);
      return;
    }
    float edge = pow(1.0 - max(0.0, dot(n, v)), 1.6);
    // Scales show only as a grain in the fire.
    vec2 sc = vec2(vH * 15.0, atan(vP.y * 6.0) * 5.0);
    sc.x += 0.5 * mod(floor(sc.y), 2.0);
    float scale = smoothstep(0.62, 0.2, length(fract(sc) - 0.5));
    c = own * (0.1 + 0.2 * d) * (0.6 + 0.7 * scale) + mix(own, pale, 0.35 * flow) * smoothstep(0.4, 0.78, flow) * (0.55 + 0.55 * scale) + mix(own, pale, edge * 0.8) * edge * 1.15;
    if (vP.x > 0.5) c = uHot * 1.5;
  } else {
    c = mix(mix(uHot, uMain, smoothstep(0.15, 0.75, vH)), uDeep, smoothstep(0.8, 2.3, vH) * 0.8) * (0.55 + 0.6 * d) + uMain * rim * 0.2;
    a *= 0.97;
  }
  gl_FragColor = vec4(c * a, a);
}
`,i1={crystals:0,bars:1,cup:2,flower:3,dragons:4,lightning:5},Zh=new Map;function s1(n){let e=Zh.get(n);return e||Zh.set(n,e=qh(e1[n]())),e}var xo=class{constructor(e,t){se(this,"def",e);se(this,"mesh");this.mesh=new je(s1(e.kind),new xt({vertexShader:t1,fragmentShader:n1,uniforms:{uT:{value:0},uK:{value:0},uKind:{value:i1[e.kind]},uHot:{value:t("hot")},uMain:{value:t("main")},uDeep:{value:t("deep")}},side:Ut,transparent:!0,depthWrite:e.kind!=="lightning",blending:Rn,blendSrc:Qn,blendDst:hn})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=15}at(e){let t=(e-this.def.from)/this.def.time;this.mesh.visible=t>=0&&t<=1,this.mesh.material.uniforms.uT.value=e-this.def.from,this.mesh.material.uniforms.uK.value=t}dispose(){this.mesh.material.dispose()}};var $h=[6.5,8.5],_o=(n,e,t=0,i=.55)=>({colors:n,jet:{len:1.35,r:.085,steady:0},layers:[{n:26,shape:"smoke",life:[.8,1.2],cone:.08,speed:[4,5.5],lift:1,size:[.12,.4],colors:["#2a2f3a","#232833","#1a1e28"],alpha:.2,solid:1,fade:.2},{n:60,shape:"soft",life:[.4,.75],cone:.04,speed:[5.5,7],size:[.16,.34],colors:["main","main","deep"],alpha:.24},{n:190,shape:"flame",life:[.3,.68],cone:.055,speed:$h,size:[.1,.22],colors:["hot","main","deep"],alpha:i,spin:4,fade:.3},{n:80,shape:"streak",face:"travel",life:[.45,1],cone:.17,speed:[4.5,8.5],lift:-2.2,size:[.012,.006],stretch:.024,colors:["hot","main","main"]},{n:e,shape:"star",life:[.4,1],cone:.13,speed:[4,7],drag:.5,size:[.1,.03],colors:["hot","hot","main"],twinkle:14,fade:.6},...t?[{n:t,shape:"soft",life:[.6,1.5],cone:.12,speed:[3,6.5],drag:.7,lift:-.7,jitter:.1,size:[.034,.014],colors:["hot","main","main"],twinkle:9,fade:.7}]:[]]}),r1={alpha:_o({hot:"#ffb540",main:"#dd7a0a",deep:"#87480a"},110,380,.34),ultraviolet:_o({hot:"#e6a8ff",main:"#9a34ff",deep:"#4a1fd6"},34),aqua:_o({hot:"#a8fff4",main:"#12cbe0",deep:"#0a63c4"},34),teal:_o({hot:"#7dffcf",main:"#0cb487",deep:"#04605a"},34),flame:{colors:{hot:"#ffe8b0",main:"#ff8420",deep:"#bd2408"},jet:{len:1,r:.075,steady:0},layers:[{n:26,shape:"smoke",life:[.7,1.1],cone:.09,speed:[4,5.5],lift:1.2,size:[.12,.42],colors:["#2a2f3a","#232833","#1a1e28"],alpha:.26,solid:1,fade:.2},{n:130,shape:"flame",life:[.24,.5],cone:.06,speed:$h,size:[.09,.2],colors:["hot","main","deep"],alpha:.62,spin:4,fade:.3},{n:46,shape:"streak",face:"travel",life:[.4,.9],cone:.2,speed:[4,8],lift:-2.5,size:[.012,.006],stretch:.02,colors:["hot","main","main"]}]},ion:{colors:{hot:"#eafcff",main:"#38c6ff",deep:"#1246d6"},jet:{len:3.4,r:.05,steady:1},layers:[{n:22,shape:"ring",face:"z",life:[.5,.62],cone:0,speed:[6.4,6.6],size:[.09,.3],colors:["hot","main","deep"],alpha:.75,fade:.2},{n:70,shape:"streak",face:"travel",life:[.3,.55],cone:.05,speed:[8,11],jitter:.04,size:[.012,.004],stretch:.045,colors:["hot","main","deep"]}]},plasma:{colors:{hot:"#ffe3ff",main:"#d64bff",deep:"#4a1fd6"},jet:{len:.8,r:.06,steady:.4},layers:[{n:150,shape:"soft",life:[.55,.75],cone:.01,speed:[6,6.4],swirl:[.1,3.2],size:[.1,.13],colors:["hot","main","deep"],alpha:.7,fade:.4},{n:14,shape:"bolt",face:"travel",life:[.12,.28],cone:.06,speed:[5,8],size:[.1,.16],stretch:.05,colors:["hot","main","main"],alpha:.8}]},sparks:{colors:{hot:"#fff7dc",main:"#ffc23d",deep:"#ff5a1f"},jet:{len:.45,r:.05,steady:0},layers:[{n:260,shape:"streak",face:"travel",life:[.35,1],cone:.2,speed:[4,8.5],lift:-6,size:[.011,.006],stretch:.022,colors:["hot","main","deep"],fade:.6},{n:34,shape:"star",life:[.1,.3],cone:.22,speed:[3,7],size:[.12,.03],colors:["hot","hot","main"],spin:6}]},vapor:{colors:{hot:"#ffffff",main:"#cfe0f5",deep:"#7f96bd"},layers:[{n:110,shape:"smoke",life:[.8,1.3],cone:.07,speed:[5,6.5],drag:1.1,lift:.5,size:[.09,.42],colors:["hot","main","deep"],alpha:.4,solid:.9,spin:1.2,fade:.15},{n:24,shape:"ring",face:"z",life:[.6,.8],cone:.02,speed:[4.5,5],size:[.1,.42],colors:["hot","main","main"],alpha:.3,fade:.1}]},voxel:{colors:{hot:"#d9ffe9",main:"#2fe58a",deep:"#0b7f6b"},layers:[{n:170,shape:"square",life:[.45,.95],cone:.09,speed:[4.5,6.5],size:[.085,.02],colors:["hot","main","deep"],alpha:.9,solid:.35,snap:.085,fade:.8}]},hexa:{colors:{hot:"#f2fff0",main:"#9be22d",deep:"#1f8f4a"},jet:{len:.7,r:.05,steady:1},layers:[{n:70,shape:"hex",life:[.5,.85],cone:.07,speed:[5,6.5],size:[.05,.2],colors:["hot","main","deep"],alpha:.8,spin:1.4,fade:.35},{n:60,shape:"hex",life:[.3,.6],cone:.16,speed:[5,8],size:[.03,.02],colors:["hot","hot","main"],alpha:1}]},stardust:{colors:{hot:"#ffffff",main:"#ffd76a",deep:"#ff7fc4"},layers:[{n:90,shape:"soft",life:[.4,.8],cone:.07,speed:[5,6.5],size:[.08,.2],colors:["main","deep","deep"],alpha:.3},{n:190,shape:"star",life:[.6,1.3],cone:.16,speed:[3.5,6],drag:.6,size:[.1,.04],colors:["hot","main","deep"],palette:!0,twinkle:9,spin:1.5,fade:.5}]},thunder:{colors:{hot:"#ffffff",main:"#ffe14a",deep:"#7a5cff"},jet:{len:1.3,r:.045,steady:1},layers:[{n:40,shape:"soft",life:[.3,.6],cone:.05,speed:[5,7],size:[.12,.3],colors:["deep","deep","deep"],alpha:.3},{n:15,shape:"bolt",face:"travel",life:[.16,.5],cone:.09,speed:[5,8.5],size:[.17,.26],stretch:.085,colors:["hot","main","deep"],fade:.75},{n:70,shape:"streak",face:"travel",life:[.25,.6],cone:.28,speed:[4,8],lift:-4,size:[.009,.005],stretch:.02,colors:["hot","main","deep"]}]},frost:{colors:{hot:"#ffffff",main:"#9fe4ff",deep:"#3f8fe0"},jet:{len:.6,r:.05,steady:.8},layers:[{n:60,shape:"smoke",life:[.7,1.2],cone:.08,speed:[4.5,6],drag:1,lift:-.4,size:[.1,.4],colors:["hot","main","deep"],alpha:.2,solid:.4,fade:.15},{n:80,shape:"flake",life:[.7,1.4],cone:.12,speed:[3.4,5.6],drag:.5,lift:-.7,size:[.06,.13],colors:["hot","hot","main"],spin:2.2,fade:.6},{n:60,shape:"star",life:[.3,.8],cone:.18,speed:[4,7],size:[.07,.02],colors:["hot","hot","main"],twinkle:14}]},magma:{colors:{hot:"#ffe08a",main:"#ff5a12",deep:"#7a1206"},jet:{len:.7,r:.08,steady:.2},layers:[{n:34,shape:"smoke",life:[.8,1.3],cone:.1,speed:[3.5,5],lift:1.6,size:[.12,.5],colors:["#3a2a2a","#26222a","#191b24"],alpha:.4,solid:1,fade:.2},{n:60,shape:"flame",life:[.2,.45],cone:.06,speed:[5.5,7.5],size:[.11,.2],colors:["hot","main","deep"],alpha:.5,spin:3},{n:90,shape:"drop",life:[.6,1.2],cone:.12,speed:[3.4,6.4],lift:-4.4,size:[.055,.035],colors:["hot","main","deep"],solid:1,spin:2,fade:.85},{n:60,shape:"soft",life:[.6,1.2],cone:.12,speed:[3.4,6.4],lift:-4.4,size:[.15,.09],colors:["main","main","deep"],alpha:.4,fade:.6}]},blossom:{colors:{hot:"#fff0f5",main:"#ff9ec4",deep:"#e0598f"},layers:[{n:50,shape:"soft",life:[.4,.8],cone:.05,speed:[5,6.5],size:[.1,.22],colors:["hot","main","deep"],alpha:.32},{n:150,shape:"petal",face:"tumble",life:[.9,1.6],cone:.13,speed:[3.4,6],drag:.8,lift:-.8,size:[.07,.07],spin:5,colors:["hot","main","deep"],palette:!0,solid:1,fade:.8}]},fizz:{colors:{hot:"#ffffff",main:"#7fe9ff",deep:"#b48cff"},layers:[{n:46,shape:"bubble",life:[.9,1.6],cone:.12,speed:[2.8,5],drag:.8,lift:1.3,size:[.05,.19],colors:["hot","main","deep"],alpha:.95,fade:.88},{n:110,shape:"bubble",life:[.5,1.2],cone:.11,speed:[4,6],drag:.6,lift:.8,size:[.03,.06],colors:["hot","main","deep"],fade:.85}]},encore:{colors:{hot:"#ffd84d",main:"#ff5fa2",deep:"#4fc3ff"},layers:[{n:90,shape:"soft",life:[.7,.85],cone:.004,speed:[5,5.2],swirl:[.09,1.6],size:[.05,.05],colors:["main","main","deep"],alpha:.5,fade:.4},{n:46,shape:"note",life:[.8,1.4],cone:.11,speed:[3.4,5],drag:.4,lift:.7,size:[.075,.12],colors:["hot","main","deep"],palette:!0,solid:.9,fade:.8},{n:8,shape:"ring",face:"z",life:[.7,.8],cone:0,speed:[4.6,4.8],size:[.08,.42],colors:["hot","main","deep"],alpha:.5,fade:.2}]},binary:{colors:{hot:"#eaffef",main:"#38f06a",deep:"#0a7a3a"},layers:[{n:60,shape:"streak",face:"travel",life:[.25,.5],cone:.05,speed:[7,10],size:[.008,.004],stretch:.05,colors:["main","main","deep"],alpha:.6},{n:150,shape:"digit",life:[.6,1.1],cone:.09,speed:[4.4,5.8],size:[.05,.05],snap:.1,colors:["hot","main","deep"],twinkle:9,fade:.6}]},paint:{colors:{hot:"#ffd400",main:"#ff3d7f",deep:"#18b7ff"},layers:[{n:150,shape:"drop",life:[.6,1.2],cone:.11,speed:[3.8,6.8],lift:-4,size:[.085,.05],colors:["hot","main","deep"],palette:!0,solid:1,spin:1.5,fade:.88},{n:120,shape:"drop",life:[.5,1.1],cone:.2,speed:[4,7.5],lift:-5,size:[.03,.022],colors:["hot","main","deep"],palette:!0,solid:1,fade:.88}]},prism:{colors:{hot:"#ffffff",main:"#b8c6ff",deep:"#7a5cff"},jet:{len:.5,r:.045,steady:1},layers:[{n:420,shape:"streak",face:"travel",life:[.55,.8],cone:0,speed:[6,6.8],fan:.3,size:[.017,.02],stretch:.05,colors:["hot","main","deep"],rainbow:!0,alpha:.75,fade:.5},{n:40,shape:"star",life:[.4,1],cone:.12,speed:[4,6],size:[.09,.03],colors:["#ffffff","#ffffff","#ffffff"],twinkle:12}]},glitch:{colors:{hot:"#ffffff",main:"#19e6ff",deep:"#ff2d8a"},jet:{len:.6,r:.05,steady:1},layers:[{n:130,shape:"slab",life:[.2,.75],cone:.09,speed:[5,8],size:[.17,.08],snap:.06,colors:["hot","main","deep"],palette:!0,twinkle:30,alpha:.9,fade:.85},{n:60,shape:"square",life:[.3,.8],cone:.12,speed:[4,7],size:[.035,.02],snap:.06,colors:["hot","main","deep"],palette:!0,twinkle:22}]},cards:{colors:{hot:"#ffd35c",main:"#c084fc",deep:"#60a5fa"},layers:[{n:50,shape:"soft",life:[.4,.7],cone:.05,speed:[5,6.5],size:[.1,.22],colors:["hot","main","deep"],alpha:.35},{n:90,shape:"star",life:[.4,1.1],cone:.15,speed:[3.5,6],size:[.1,.03],colors:["hot","hot","main"],twinkle:10},{n:26,shape:"card",face:"tumble",life:[.9,1.5],cone:.12,speed:[3,5],drag:.5,lift:-.5,size:[.1,.17],stretch:1.4,spin:3,colors:["hot","main","deep"],palette:!0,solid:1,fade:.86}]}},o1={fireball:{colors:{hot:"#fff3c4",main:"#ff8a1c",deep:"#b3200a"},time:2.8,still:.42,shells:[{style:"rim",from:0,time:.7,r:[.3,6.5],color:"main",gain:.5}],layers:[{n:30,shape:"smoke",life:[1.3,2.6],spread:.25,cone:1,speed:[1.5,4],drag:1.8,lift:.9,size:[.7,1.9],colors:["#3a3340","#2b2d38","#1d212b"],alpha:.5,solid:1,fade:.25},{n:2,shape:"soft",life:[.35,.5],cone:0,speed:[0,0],size:[3.6,6.4],colors:["hot","main","deep"],alpha:.9,fade:.05},{n:120,shape:"flame",life:[.6,1.4],spread:.12,cone:1,speed:[3,12],drag:3.4,lift:.5,size:[.55,1.05],colors:["hot","main","deep"],alpha:.38,spin:1.6,fade:.2},{n:130,shape:"streak",face:"travel",life:[.7,1.7],cone:1,speed:[6,17],drag:1.6,lift:-6,size:[.03,.012],stretch:.035,colors:["hot","main","deep"],fade:.5}]},dragons:{colors:{hot:"#fff0c4",main:"#ff6a14",deep:"#1f8dff"},time:3.9,still:.8,props:[{kind:"dragons",from:0,time:3.4}],shells:[{style:"rim",from:0,time:.7,r:[.3,5.5],color:"main",gain:.5},{style:"rim",from:.12,time:.8,r:[.3,6.5],color:"deep",gain:.5}],layers:[{n:2,shape:"soft",life:[.4,.55],cone:0,speed:[0,0],size:[2.6,4.6],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:110,shape:"flame",life:[.5,1.2],spread:.15,cone:1,speed:[2,9],drag:3.2,lift:.5,size:[.4,.8],colors:["main","main","deep"],palette:!0,alpha:.3,spin:1.6,fade:.2},{n:130,shape:"streak",face:"travel",life:[.5,1.4],cone:1,speed:[6,16],drag:1.8,lift:-4,size:[.03,.012],stretch:.04,colors:["hot","main","deep"],palette:!0},{n:520,shape:"flame",life:[.35,.8],spread:3,trail:!0,jitter:.1,cone:1,speed:[.1,.7],lift:.7,size:[.4,.1],colors:["hot","main","deep"],alpha:.36,spin:2.5,fade:.2},{n:340,shape:"soft",life:[.6,1.4],spread:2.8,trail:!0,jitter:.24,cone:1,speed:[.2,1.3],lift:.5,size:[.045,.012],colors:["hot","main","deep"],twinkle:10,fade:.5}]},shockwave:{colors:{hot:"#f0feff",main:"#35d6ff",deep:"#1450ff"},time:2.2,still:.4,shells:[{style:"rim",from:0,time:.8,r:[.2,5.5],color:"main"},{style:"rim",from:.18,time:.9,r:[.2,7],color:"deep",gain:.8}],layers:[{n:5,shape:"ring",face:"z",life:[.8,.9],spread:.55,cone:0,speed:[0,0],size:[.3,5.4],colors:["hot","main","deep"],fade:.3},{n:3,shape:"ring",face:"floor",life:[.9,1.1],spread:.4,cone:0,speed:[0,0],size:[.4,8],colors:["hot","main","deep"],alpha:.8,fade:.2},{n:170,shape:"streak",face:"travel",life:[.35,.9],spread:.3,cone:1,speed:[9,20],drag:2.2,size:[.035,.012],stretch:.05,colors:["hot","main","deep"]},{n:1,shape:"soft",life:[.5,.5],cone:0,speed:[0,0],size:[3,5],colors:["hot","main","deep"],fade:.05}]},fireworks:{colors:{hot:"#ffd45e",main:"#ff5d8f",deep:"#53b6ff"},time:3.2,still:1.15,layers:[{n:760,shape:"streak",face:"travel",life:[.9,1.6],cone:1,speed:[4.6,7],drag:2,lift:-1.7,size:[.04,.026],stretch:.075,colors:["hot","main","deep"],palette:!0,groups:[8,2.1],fade:.45},{n:260,shape:"star",life:[1.2,1.9],cone:1,speed:[3.2,6.4],drag:2,lift:-1.5,size:[.21,.12],colors:["hot","main","deep"],palette:!0,groups:[8,2.1],twinkle:12,fade:.6},{n:8,shape:"soft",life:[.35,.5],cone:0,speed:[0,0],size:[1.4,3],colors:["hot","main","deep"],palette:!0,groups:[8,2.1],alpha:.85,fade:.05}]},confetti:{colors:{hot:"#ffd23f",main:"#ff6a1a",deep:"#3d8bff"},time:3.6,still:.85,layers:[{n:1,shape:"soft",life:[.35,.35],cone:0,speed:[0,0],size:[2.5,4.5],colors:["#fff3dc","main","main"],alpha:.7,fade:.05},{n:380,shape:"paper",face:"tumble",life:[2.2,3.5],spread:.18,cone:.85,up:!0,speed:[6,17],drag:2.6,lift:-2.1,size:[.085,.085],stretch:1.7,spin:7,colors:["hot","main","deep"],palette:!0,solid:1,fade:.85},{n:60,shape:"paper",face:"tumble",life:[2,3.2],spread:.1,cone:.8,up:!0,speed:[7,15],drag:2.4,lift:-2.4,size:[.035,.035],stretch:9,spin:4,colors:["#f3efe6","hot","main"],palette:!0,solid:1,fade:.85}]},singularity:{colors:{hot:"#fbe9ff",main:"#a64dff",deep:"#2b18c9"},time:3.2,still:.72,peak:.95,shells:[{style:"void",from:0,time:.98,r:[.1,1.15],color:"main"},{style:"rim",from:.95,time:.8,r:[.2,7.5],color:"main"}],layers:[{n:220,shape:"streak",face:"travel",life:[.45,.75],spread:.3,implode:!0,cone:1,speed:[5,9],drag:.6,swirl:[.35,.9],size:[.03,.012],stretch:.05,colors:["deep","main","hot"],fade:.9},{n:3,shape:"ring",face:"z",life:[.7,.95],cone:0,speed:[0,0],size:[3.2,1.2],colors:["deep","main","hot"],fade:.85},{n:1,shape:"soft",delay:.95,life:[.5,.5],cone:0,speed:[0,0],size:[3.5,6.5],colors:["hot","main","deep"],fade:.05},{n:240,shape:"streak",face:"travel",delay:.95,life:[.5,1.5],cone:1,speed:[6,19],drag:2,size:[.035,.014],stretch:.04,colors:["hot","main","deep"]},{n:90,shape:"soft",delay:.95,life:[.8,1.9],cone:1,speed:[2,9],drag:2.4,size:[.5,1.1],colors:["main","main","deep"],alpha:.35}]},storm:{colors:{hot:"#f4fbff",main:"#6fb0ff",deep:"#3a3cff"},time:2.4,still:.34,shells:[{style:"electric",from:0,time:1.9,r:[.35,1.05],color:"main"}],props:[{kind:"lightning",from:0,time:1.9}],layers:[{n:1,shape:"soft",life:[.4,.4],cone:0,speed:[0,0],size:[3,4.6],colors:["hot","main","deep"],alpha:.9,fade:.05},{n:1,shape:"soft",life:[1.8,1.8],cone:0,speed:[0,0],size:[1.5,1.1],colors:["hot","main","deep"],alpha:.5,fade:.4},{n:130,shape:"streak",face:"travel",life:[.4,1.1],spread:.9,cone:1,speed:[5,13],drag:1.8,lift:-5,size:[.024,.01],stretch:.03,colors:["hot","main","deep"]}]},hexdome:{colors:{hot:"#f3ffe8",main:"#7bea3a",deep:"#0f9c6c"},time:2.6,still:.6,shells:[{style:"hex",from:0,time:1.7,r:[.3,3.6],color:"main"},{style:"hex",from:.25,time:1.7,r:[.2,5.6],color:"deep",gain:.6}],layers:[{n:1,shape:"soft",life:[.4,.4],cone:0,speed:[0,0],size:[2.4,4],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:130,shape:"hex",face:"tumble",life:[.8,2.1],spread:.3,cone:1,speed:[4,13],drag:2.4,lift:-.8,size:[.2,.08],spin:3,colors:["hot","main","deep"],alpha:.95}]},draft:{colors:{hot:"#ffd35c",main:"#c084fc",deep:"#60a5fa"},time:3.4,still:.62,shells:[{style:"rim",from:0,time:.7,r:[.3,6],color:"hot",gain:.45}],layers:[{n:1,shape:"soft",life:[.45,.45],cone:0,speed:[0,0],size:[3,5],colors:["#fff6dd","hot","hot"],alpha:.85,fade:.05},{n:110,shape:"star",life:[.8,2.2],spread:.3,cone:1,speed:[3,11],drag:2.2,lift:-1,size:[.16,.05],colors:["hot","hot","main"],twinkle:10},{n:54,shape:"card",face:"tumble",life:[2.2,3.3],spread:.22,cone:.9,up:!0,speed:[5,14],drag:2.5,lift:-2,size:[.27,.27],stretch:1.4,spin:3.4,colors:["hot","main","deep"],palette:!0,solid:1,fade:.86}]},walkout:{colors:{hot:"#fff3c0",main:"#ffc42e",deep:"#a86400"},time:3.4,still:1.15,peak:0,layers:[{n:1,shape:"rays",face:"z",life:[2.5,2.5],cone:0,speed:[0,0],size:[.3,4.6],pop:!0,offset:[0,.35,.5],colors:["main","main","main"],alpha:.85,fade:.85},{n:2,shape:"soft",life:[.4,.6],cone:0,speed:[0,0],size:[2.5,4.4],colors:["hot","main","deep"],alpha:.85,fade:.05},{n:4,shape:"ring",face:"floor",life:[1,1.2],spread:.9,cone:0,speed:[0,0],size:[.4,5.5],colors:["hot","main","deep"],alpha:.7,fade:.2},{n:130,shape:"star",life:[.8,2.4],spread:.8,cone:1,speed:[2,8],drag:1.8,lift:-.6,size:[.2,.06],colors:["hot","hot","main"],twinkle:11},{n:1,shape:"card",face:"turn",life:[2,2],cone:0,speed:[0,0],size:[.2,.92],pop:!0,stretch:1.4,spin:3,offset:[0,.3,-.5],colors:["main","main","main"],solid:1,fade:.97},{n:170,shape:"paper",face:"tumble",life:[1.2,1.7],delay:1.7,cone:1,speed:[4,12],drag:2.4,lift:-2,size:[.05,.05],stretch:1.6,spin:7,colors:["hot","main","deep"],palette:!0,solid:1,offset:[0,.3,-.5],fade:.8}]},champions:{colors:{hot:"#fff6cf",main:"#ffbf24",deep:"#7a4300"},time:3.6,still:1,props:[{kind:"cup",from:.05,time:3.3}],layers:[{n:1,shape:"rays",face:"z",life:[3.3,3.3],cone:0,speed:[0,0],size:[.3,4],pop:!0,offset:[0,.3,.8],colors:["main","main","main"],alpha:.5,fade:.8},{n:2,shape:"soft",life:[.4,.6],cone:0,speed:[0,0],size:[2.4,4.2],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:260,shape:"paper",face:"tumble",life:[2,3.3],spread:.3,cone:.9,up:!0,speed:[5,15],drag:2.5,lift:-2,size:[.06,.06],stretch:1.7,spin:7,colors:["hot","main","#f3efe6"],palette:!0,solid:1,fade:.85},{n:90,shape:"star",life:[.6,1.4],spread:1.9,jitter:1.5,cone:1,speed:[.1,.6],size:[.26,.06],colors:["hot","hot","main"],twinkle:8}]},glacier:{colors:{hot:"#f4fdff",main:"#7fd4ff",deep:"#1b5fb8"},time:3.2,still:.75,props:[{kind:"crystals",from:0,time:2.7}],layers:[{n:2,shape:"ring",face:"floor",life:[.8,1.1],spread:.2,cone:0,speed:[0,0],size:[.4,6.5],colors:["hot","main","deep"],fade:.2},{n:40,shape:"smoke",life:[1.2,2.6],spread:.3,cone:1,speed:[1.5,5],drag:1.8,lift:-.4,size:[.6,1.5],colors:["hot","main","deep"],alpha:.13,solid:.5,fade:.2,offset:[0,-.8,0]},{n:120,shape:"flake",life:[1.2,2.8],spread:.3,cone:1,speed:[2,9],drag:2,lift:-1,size:[.09,.14],spin:2,colors:["hot","hot","main"],fade:.7},{n:90,shape:"gem",face:"tumble",life:[.6,1.5],cone:1,speed:[5,14],drag:2,lift:-6,size:[.07,.05],spin:8,colors:["hot","main","deep"],palette:!0,solid:.9,fade:.8}]},meteor:{colors:{hot:"#fff0b0",main:"#ff7a1a",deep:"#8a1a08"},time:3.4,still:.84,peak:.55,shells:[{style:"rim",from:.55,time:.7,r:[.4,7],color:"main",gain:.6}],layers:[{n:9,shape:"flame",life:[.55,.55],implode:!0,cone:0,dir:[.75,.72,-.3],speed:[21,21],jitter:.16,size:[.55,.75],spin:6,colors:["hot","hot","main"],alpha:.8,fade:.97,offset:[0,-1,0]},{n:90,shape:"flame",life:[.55,.55],spread:.22,implode:!0,cone:.012,dir:[.75,.72,-.3],speed:[21,21],jitter:.2,size:[.3,.42],spin:4,colors:["main","main","hot"],alpha:.5,fade:.97,offset:[0,-1,0]},{n:34,shape:"smoke",delay:.55,life:[1.4,2.6],spread:.2,cone:1,up:!0,speed:[1.5,5],drag:1.6,lift:.7,size:[.6,1.8],colors:["#4a3a3a","#2b2a34","#1c202a"],alpha:.5,solid:1,fade:.25,offset:[0,-1,0]},{n:100,shape:"flame",delay:.55,life:[.5,1.2],spread:.08,cone:1,up:!0,speed:[3,13],drag:3.2,size:[.5,1],spin:1.6,colors:["hot","main","deep"],alpha:.4,fade:.2,offset:[0,-1,0]},{n:3,shape:"ring",face:"floor",delay:.55,life:[.7,1],spread:.15,cone:0,speed:[0,0],size:[.5,8],colors:["hot","main","deep"],fade:.2},{n:46,shape:"gem",face:"tumble",delay:.55,life:[1.1,2.2],cone:.9,up:!0,speed:[5,12],drag:.6,lift:-11,size:[.15,.12],spin:7,colors:["#8a5a4a","#5a4a4a","#3a3a46"],palette:!0,solid:1,fade:.9,offset:[0,-1,0]},{n:130,shape:"streak",face:"travel",delay:.55,life:[.6,1.8],cone:1,up:!0,speed:[6,17],drag:1.4,lift:-7,size:[.028,.012],stretch:.035,colors:["hot","main","deep"],offset:[0,-1,0]}]},portal:{colors:{hot:"#eafff6",main:"#23e6a8",deep:"#3a2bd9"},time:3.2,still:1,peak:2,layers:[{n:1,shape:"vortex",face:"z",life:[2.1,2.1],cone:0,speed:[0,0],size:[.05,2.1],pop:!0,offset:[0,.35,0],colors:["main","main","main"],solid:1,fade:.98},{n:170,shape:"streak",face:"travel",life:[.4,.7],spread:1.35,implode:!0,cone:1,speed:[3,7],swirl:[.5,1.1],size:[.025,.01],stretch:.05,colors:["deep","main","hot"],fade:.9,offset:[0,.35,0]},{n:60,shape:"soft",life:[.7,1.3],spread:.7,cone:.35,speed:[1.5,5],drag:1,size:[.4,.8],colors:["main","deep","deep"],alpha:.24,offset:[0,.35,0]},{n:1,shape:"soft",delay:2,life:[.5,.5],cone:0,speed:[0,0],size:[2.6,5],colors:["hot","main","deep"],fade:.05,offset:[0,.35,0]},{n:2,shape:"ring",face:"z",delay:2,life:[.6,.8],cone:0,speed:[0,0],size:[.3,5],colors:["hot","main","deep"],fade:.2,offset:[0,.35,0]},{n:180,shape:"star",delay:2,life:[.5,1.2],cone:1,speed:[4,13],drag:2.4,size:[.16,.05],colors:["hot","main","deep"],palette:!0,offset:[0,.35,0]}]},bassdrop:{colors:{hot:"#ff5fd2",main:"#8a5cff",deep:"#1fc8ff"},time:3.6,still:.3,props:[{kind:"bars",from:0,time:3.4}],layers:[{n:1,shape:"soft",life:[.45,.45],cone:0,speed:[0,0],size:[2.4,4.4],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:12,shape:"ring",face:"floor",life:[.7,.8],spread:2.4,cone:0,speed:[0,0],size:[.3,5.4],colors:["hot","main","deep"],alpha:.8,fade:.2},{n:60,shape:"note",life:[1.2,2.3],spread:1.1,cone:.8,up:!0,speed:[2.5,7],drag:1.6,lift:.5,size:[.13,.17],colors:["hot","main","deep"],palette:!0,solid:.9,fade:.8},{n:110,shape:"streak",face:"travel",life:[.5,1.2],cone:1,speed:[5,14],drag:2,size:[.03,.012],stretch:.045,colors:["hot","main","deep"],palette:!0}]},twister:{colors:{hot:"#e8f6ff",main:"#8fb4d9",deep:"#46587f"},time:3.6,still:1.25,layers:[{n:420,shape:"smoke",life:[.9,1.4],spread:1.9,cone:0,dir:[0,1,0],speed:[2,3.4],vortex:[.75,1.15],size:[.16,.36],colors:["hot","main","deep"],alpha:.42,solid:.85,fade:.5,offset:[0,-1.2,0]},{n:230,shape:"streak",face:"travel",life:[.8,1.4],spread:2,cone:0,dir:[0,1,0],speed:[1.6,3.4],vortex:[.95,1.25],size:[.022,.016],stretch:.03,colors:["hot","hot","main"],alpha:.75,fade:.6,offset:[0,-1.2,0]},{n:60,shape:"gem",face:"tumble",life:[.9,1.5],spread:1.8,cone:0,dir:[0,1,0],speed:[1.4,3],vortex:[1.35,.9],size:[.09,.07],spin:8,colors:["#ff8a3a","#c9d6ea","#7f8fae"],palette:!0,solid:1,fade:.85,offset:[0,-1.2,0]},{n:9,shape:"bolt",face:"travel",life:[.08,.16],spread:2.4,jitter:.9,cone:.35,dir:[0,1,0],speed:[6,9],size:[.2,.3],stretch:.09,colors:["#ffffff","hot","main"],fade:.7,offset:[0,-.8,0]},{n:5,shape:"ring",face:"floor",life:[.8,1.1],spread:1.9,cone:0,speed:[0,0],size:[.6,3.8],colors:["hot","main","deep"],alpha:.5,fade:.2}]},arcade:{colors:{hot:"#ffe44d",main:"#ff3d6e",deep:"#2fd4ff"},time:3,still:.5,layers:[{n:170,shape:"square",life:[.35,.8],cone:1,speed:[3,10],drag:2.6,size:[.17,.1],snap:.2,colors:["#ffffff","hot","main"],alpha:.95,solid:.6,fade:.85},{n:52,shape:"sprite",life:[1.4,2.7],spread:.2,cone:1,speed:[4.5,11],drag:2,lift:-1.6,size:[.26,.26],snap:.07,colors:["hot","main","deep"],palette:!0,solid:1,fade:.93},{n:120,shape:"square",life:[.8,2],cone:1,speed:[5,13],drag:1.8,lift:-5,size:[.05,.05],snap:.1,colors:["hot","main","deep"],palette:!0,solid:.5,fade:.9}]},bloom:{colors:{hot:"#ffe27a",main:"#ff7db4",deep:"#a32a78"},time:3.4,still:1,props:[{kind:"flower",from:0,time:3}],layers:[{n:1,shape:"soft",life:[.6,.6],cone:0,speed:[0,0],size:[2,4.6],colors:["hot","main","deep"],alpha:.7,fade:.05},{n:1,shape:"soft",life:[2.9,2.9],cone:0,speed:[0,0],size:[.1,.75],pop:!0,offset:[0,0,-.5],colors:["hot","hot","hot"],alpha:.95,fade:.7},{n:170,shape:"petal",face:"tumble",life:[1.6,3],spread:.6,cone:1,speed:[3,9],drag:2.1,lift:-.9,size:[.12,.12],spin:4,colors:["#ffe9f2","main","deep"],palette:!0,solid:1,fade:.85,offset:[0,0,-.6]},{n:90,shape:"star",life:[.7,2],spread:1,cone:1,speed:[1,4],drag:1.2,lift:.3,size:[.14,.05],colors:["hot","hot","main"],twinkle:8,offset:[0,0,-.9]}]},splash:{colors:{hot:"#f2feff",main:"#35c3ff",deep:"#0a56c9"},time:3,still:.5,layers:[{n:5,shape:"ring",face:"floor",life:[.9,1.3],spread:.9,cone:0,speed:[0,0],size:[.4,6],colors:["hot","main","deep"],alpha:.8,fade:.2},{n:170,shape:"streak",face:"travel",life:[.7,1.3],spread:.35,cone:.16,dir:[0,1,0],speed:[7,14],lift:-15,size:[.09,.05],stretch:.05,colors:["hot","main","deep"],alpha:.55,solid:.4,fade:.7,offset:[0,-1.2,0]},{n:260,shape:"drop",life:[.9,1.7],spread:.35,cone:.42,dir:[0,1,0],up:!0,speed:[4,12],lift:-11,size:[.1,.06],colors:["hot","main","deep"],palette:!0,alpha:.85,solid:.8,fade:.85,offset:[0,-1.1,0]},{n:46,shape:"smoke",life:[.6,1.4],spread:.3,cone:.7,up:!0,speed:[1.5,6],drag:1.6,size:[.5,1.1],colors:["hot","main","deep"],alpha:.24,solid:.5,fade:.2,offset:[0,-.9,0]},{n:40,shape:"bubble",life:[1.4,2.6],spread:.3,cone:1,speed:[1.5,5],drag:1.4,lift:.8,size:[.09,.2],colors:["hot","main","main"],fade:.9}]}};function Cs(n){let e=parseInt(n.slice(1),16),t=new Ue;return t.r=(e>>16&255)/255,t.g=(e>>8&255)/255,t.b=(e&255)/255,t}function a1(n,e){let t=Cs(e??n.main),i=e?t.clone().lerp(new Ue(1,1,1),.72):Cs(n.hot),s=e?t.clone().multiplyScalar(.55):Cs(n.deep);return r=>(r==="main"?t:r==="hot"?i:r==="deep"?s:Cs(r)).clone()}var l1=`
varying vec3 vN, vW, vO;
void main() {
  vO = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,c1=`
uniform vec3 uColor;
uniform float uK, uT, uGain;
uniform int uStyle;
varying vec3 vN, vW, vO;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hexEdge(vec2 p) {
  const vec2 s = vec2(1.0, 1.7320508);
  vec4 c = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
  vec4 q = vec4(p - c.xy * s, p - (c.zw + 0.5) * s);
  vec2 g = dot(q.xy, q.xy) < dot(q.zw, q.zw) ? q.xy : q.zw;
  g = abs(g);
  return max(dot(g, s * 0.5), g.x);
}
void main() {
  if (vW.y < 0.0) discard;
  float edge = max(0.0, 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))));
  float out1 = (1.0 - uK) * (1.0 - uK);
  if (uStyle == 0) {
    float a = (pow(edge, 5.0) * 0.8 + 0.05 * edge) * out1 * uGain;
    gl_FragColor = vec4(uColor * a, 0.0);
  } else if (uStyle == 1) {
    vec2 q = vec2(atan(vO.z, vO.x) * 3.2, asin(clamp(vO.y, -1.0, 1.0)) * 4.2) * 1.9;
    float line = smoothstep(0.42, 0.49, hexEdge(q));
    float cell = 0.5 + 0.5 * sin(h(floor(q)) * 40.0 + uT * 7.0);
    float a = (line * (0.35 + 0.65 * edge) + cell * 0.07 + pow(edge, 4.0) * 0.5) * smoothstep(0.0, 0.08, uK) * (1.0 - smoothstep(0.45, 1.0, uK)) * uGain;
    gl_FragColor = vec4(uColor * a, 0.0);
  } else if (uStyle == 2) {
    float a = smoothstep(0.0, 0.1, uK) * (1.0 - smoothstep(0.95, 1.0, uK));
    gl_FragColor = vec4(uColor * pow(edge, 3.5) * 1.7 * a, a);
  } else {
    float n = sin(vO.x * 9.0 + uT * 17.0) + sin(vO.y * 11.0 - uT * 13.0) + sin(vO.z * 8.0 + uT * 19.0 + vO.x * 6.0);
    float arc = pow(max(0.0, 1.0 - abs(n) * 0.9), 6.0);
    float a = (arc * 0.9 + pow(edge, 3.0) * 0.6) * (1.0 - smoothstep(0.4, 1.0, uK)) * uGain;
    gl_FragColor = vec4((uColor + arc * 0.4) * a, 0.0);
  }
}
`,h1={rim:0,hex:1,void:2,electric:3},u1=`
uniform float uLen, uR, uOn, uT, uSteady;
varying float vD, vF;
void main() {
  // position: a unit tube, z from 0 (exhaust) to -1.
  float d = -position.z;
  float flick = 1.0 - (1.0 - uSteady) * 0.16 * (0.5 + 0.5 * sin(uT * 61.0) * sin(uT * 37.0));
  float w = mix(1.0 - d * 0.92, 0.55 + 0.45 * sin(d * 3.1416), uSteady) * (0.85 + 0.15 * uOn);
  vec4 p = modelMatrix * vec4(position.xy * uR * w, position.z * uLen * uOn * flick, 1.0);
  vec3 n = normalize(mat3(modelMatrix) * vec3(position.xy, 0.0));
  vF = abs(dot(n, normalize(cameraPosition - p.xyz)));
  vD = d;
  gl_Position = projectionMatrix * viewMatrix * p;
}
`,f1=`
uniform vec3 uHot, uMain;
uniform float uOn, uT, uSteady;
varying float vD, vF;
void main() {
  float pulse = 0.85 + 0.15 * sin(vD * mix(16.0, 42.0, uSteady) + uT * 70.0);
  // On a triangle's edge a varying is read a little outside it: below 0, pow() is not a number, and it would stay in the picture.
  float f = max(vF, 0.0);
  float a = pow(f, 1.6) * (1.0 - smoothstep(0.25, 1.0, vD)) * uOn * pulse;
  gl_FragColor = vec4(mix(uMain, uHot, pow(f, 3.0) * (1.0 - vD * 0.7)) * a, 0.0);
}
`,Yh={transparent:!0,depthWrite:!1,side:Ut,blending:Rn,blendSrc:Qn,blendDst:hn},Xl=null,ql=null,zn=class n{constructor(e,t,i,s){se(this,"group",new Nt);se(this,"light");se(this,"time");se(this,"still");se(this,"peak");se(this,"layers");se(this,"shells",[]);se(this,"props");se(this,"jets",[]);se(this,"tail");let r=a1(e.colors,i);this.light=r("main"),this.time=e.time??0,this.still=e.still??0,this.peak=e.peak??0,this.tail=Math.max(...e.layers.map(o=>o.life[1])),this.layers=e.layers.map((o,a)=>new yo(o,t,r,20+a,i!==null));for(let o of this.layers)o.mesh.material.uniforms.uA.value.copy(s[0]),o.mesh.material.uniforms.uB.value.copy(s[1]),this.group.add(o.mesh);this.props=(e.props??[]).map(o=>new xo(o,r));for(let o of this.props)o.mesh.position.copy(s[0]),this.group.add(o.mesh);for(let o of e.shells??[]){Xl??(Xl=new mi(1,40,24));let a=new je(Xl,new xt({...Yh,side:o.style==="void"?Nn:Ut,vertexShader:l1,fragmentShader:c1,uniforms:{uColor:{value:r(o.color)},uK:{value:0},uT:{value:0},uGain:{value:o.gain??1},uStyle:{value:h1[o.style]}}}));a.position.copy(s[0]),a.renderOrder=o.style==="void"?40:19,this.shells.push({mesh:a,def:o}),this.group.add(a)}if(e.jet){ql??(ql=new Es(1,1,1,14,6,!0).rotateX(Math.PI/2).translate(0,0,-.5));for(let o of s){let a=new je(ql,new xt({...Yh,vertexShader:u1,fragmentShader:f1,uniforms:{uHot:{value:r("hot")},uMain:{value:r("main")},uLen:{value:e.jet.len},uR:{value:e.jet.r},uSteady:{value:e.jet.steady},uOn:{value:0},uT:{value:0}}}));a.position.copy(o),a.frustumCulled=!1,a.renderOrder=30,this.jets.push(a),this.group.add(a)}}this.group.visible=!1}static boost(e,t,i){return new n(r1[e],!1,t,i)}static goal(e,t,i){return new n(o1[e],!0,t,[i,i])}boostAt(e,t,i,s){for(let r of this.layers){let o=r.mesh.material.uniforms;o.uT.value=e,o.uOn.value=t,o.uOff.value=i}for(let r of this.jets)r.material.uniforms.uT.value=e,r.material.uniforms.uOn.value=s,r.visible=s>.01}goalAt(e){for(let t of this.layers)t.mesh.material.uniforms.uT.value=e;for(let t of this.props)t.at(e);for(let{mesh:t,def:i}of this.shells){let s=(e-i.from)/i.time;if(t.visible=s>=0&&s<=1,!t.visible)continue;let r=i.style==="void"?Math.min(1,s*1.6):1-Math.pow(1-s,3),o=i.style==="void"?Math.min(1,(1-s)*9):1;t.scale.setScalar(Math.max(.01,(i.r[0]+(i.r[1]-i.r[0])*r)*o)),t.material.uniforms.uK.value=s,t.material.uniforms.uT.value=e}}glow(e){return e<0?0:e<this.peak?.25*(e/this.peak):Math.exp(-(e-this.peak)*2.6)}dispose(){for(let e of this.layers)e.dispose();for(let e of this.props)e.dispose();for(let e of this.shells)e.mesh.material.dispose();for(let e of this.jets)e.material.dispose()}};var bo=512,d1=`
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// Value noise that repeats every n cells.
float tn(vec2 p, float n) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(mod(i, n)), h1(mod(i + vec2(1.0, 0.0), n)), f.x), mix(h1(mod(i + vec2(0.0, 1.0), n)), h1(mod(i + 1.0, n)), f.x), f.y);
}
float height(vec2 u) { return 0.8 * tn(u * 256.0, 256.0) + 0.2 * tn(u * 24.0, 24.0); }
void main() {
  vec2 u = gl_FragCoord.xy / ${bo}.0;
  float e = 1.0 / ${bo}.0, h = height(u);
  vec2 g = vec2(height(u + vec2(e, 0.0)), height(u + vec2(0.0, e))) - h;
  gl_FragColor = vec4(normalize(vec3(-g * 1.6, 1.0)) * 0.5 + 0.5, 1.0);
}
`;function Jh(n){let e=new nn(bo,bo,{depthBuffer:!1,generateMipmaps:!0,minFilter:bn,wrapS:ms,wrapT:ms,anisotropy:4});e.texture.repeat.setScalar(7);let t=()=>{let i=new je(new Zt(2,2),new xt({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:d1,depthTest:!1,blending:pn}));i.frustumCulled=!1,n.setRenderTarget(e),n.render(i,new xs),n.setRenderTarget(null),i.geometry.dispose(),i.material.dispose()};return t(),{target:e,draw:t}}var Kh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},jh={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv"};async function p1(n){let e=new Uint8Array(n,0,2);return e[0]!==31||e[1]!==139?n:new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function m1(n){let e=new DataView(n);if(e.getUint32(0,!0)!==1179937895)throw new Error("Not a GLB");let t=e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,t))),s=20+t+8,r=c=>{let h=i.accessors[c],u=s+(i.bufferViews[h.bufferView].byteOffset??0)+(h.byteOffset??0),f=h.count*Kh[h.type];if(h.componentType===5126)return new Float32Array(n.slice(u,u+f*4));if(h.componentType===5123)return new Uint16Array(n.slice(u,u+f*2));if(h.componentType===5125)return new Uint32Array(n.slice(u,u+f*4));throw new Error(`GLB component type ${h.componentType}`)},o=[],a=new Map;for(let c of i.nodes)if(c.mesh!==void 0){a.set(c.name,new A(...c.translation??[0,0,0]));for(let h of i.meshes[c.mesh].primitives){let u=new Ct;for(let[f,d]of Object.entries(h.attributes))jh[f]&&u.setAttribute(jh[f],new Rt(r(d),Kh[i.accessors[d].type]));u.setIndex(new Rt(r(h.indices),1)),o.push({node:c.name,material:i.materials[h.material].name,geometry:u})}}let l=new Map;for(let c of i.materials){let h=c.pbrMetallicRoughness;l.set(c.name,{color:new Ue(h.baseColorFactor[0],h.baseColorFactor[1],h.baseColorFactor[2]),emissive:new Ue(...c.emissiveFactor??[0,0,0]),metalness:h.metallicFactor,roughness:h.roughnessFactor})}return{parts:o,at:a,materials:l}}async function Qh(n,e){n.endsWith(".gz")&&typeof DecompressionStream>"u"&&(n=n.slice(0,-3));let t=await fetch(n,{signal:e});if(!t.ok)throw new Error(`Model ${n}: HTTP ${t.status}`);return m1(await p1(await t.arrayBuffer()))}var Pe={xMin:-.65,xMax:.65,yMin:.02,yMax:.94,zMin:-1.14,zMax:1.16},Ne={top:{u0:.02,u1:.49,v0:.05,v1:.9},sidePosX:{u0:.53,u1:.98,v0:.04,v1:.23},sideNegX:{u0:.53,u1:.98,v0:.27,v1:.46},front:{u0:.58,u1:.93,v0:.51,v1:.72},rear:{u0:.58,u1:.93,v0:.76,v1:.97}};function q(n,e,t){let i=(n-Pe.xMin)/(Pe.xMax-Pe.xMin),s=(e-Pe.zMin)/(Pe.zMax-Pe.zMin),r=Ne.top;return[(r.u0+i*(r.u1-r.u0))*t,(r.v0+s*(r.v1-r.v0))*t]}function J(n,e,t,i){let s=(e-Pe.zMin)/(Pe.zMax-Pe.zMin),r=(Pe.yMax-t)/(Pe.yMax-Pe.yMin),o=n==="pos"?Ne.sidePosX:Ne.sideNegX,a=n==="pos"?1-s:s;return[(o.u0+a*(o.u1-o.u0))*i,(o.v0+r*(o.v1-o.v0))*i]}function Lt(n,e,t){let i=(n-Pe.xMin)/(Pe.xMax-Pe.xMin),s=(Pe.yMax-e)/(Pe.yMax-Pe.yMin),r=Ne.front;return[(r.u0+i*(r.u1-r.u0))*t,(r.v0+s*(r.v1-r.v0))*t]}function vt(n,e,t){let i=(n-Pe.xMin)/(Pe.xMax-Pe.xMin),s=(Pe.yMax-e)/(Pe.yMax-Pe.yMin),r=Ne.rear;return[(r.u0+(1-i)*(r.u1-r.u0))*t,(r.v0+s*(r.v1-r.v0))*t]}var eu={top:"top",pos:"sidePosX",neg:"sideNegX",front:"front",rear:"rear"};function Mo(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sn(n,e,t){Object.keys(eu).forEach((i,s)=>{let r=Ne[eu[i]],[o,a,l,c]=[r.u0*e,r.v0*e,(r.u1-r.u0)*e,(r.v1-r.v0)*e],h=e*.012;n.save(),n.beginPath(),n.rect(o-h,a-h,l+h*2,c+h*2),n.clip();let[u,f,d]=[Pe.xMax-Pe.xMin,Pe.yMax-Pe.yMin,Pe.zMax-Pe.zMin],m=11+s*97;if(i==="top")n.transform(0,c/d,l/u,0,o-Pe.xMin*l/u,a-Pe.zMin*c/d),t({zone:i,s0:Pe.zMin,s1:Pe.zMax,t0:Pe.xMin,t1:Pe.xMax,rnd:Mo(m)});else{let v=i==="pos"||i==="neg",[g,p]=v?[Pe.zMin,d]:[Pe.xMin,u],b=i==="pos"||i==="rear"?-1:1;n.transform(b*l/p,0,0,-c/f,b>0?o-g*l/p:o+l+g*l/p,a+Pe.yMax*c/f),t({zone:i,s0:g,s1:g+p,t0:Pe.yMin,t1:Pe.yMax,rnd:Mo(m)})}n.restore()})}var So=n=>n==="pos"||n==="neg",iu=(n,e)=>n.zone==="front"?0:n.zone==="rear"?1:(n.s1-e)/(n.s1-n.s0);function Cn(n){let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]}function Se(n,e,t){let[i,s]=[Cn(n),Cn(e)];return`#${i.map((r,o)=>Math.round(r+(s[o]-r)*t).toString(16).padStart(2,"0")).join("")}`}var Et=(n,e)=>`rgba(${Cn(n).join(",")},${e})`,Hi=n=>{let[e,t,i]=Cn(n);return Se(n,"#ffffff",.299*e+.587*t+.114*i<70?.24:.36)};function Bi(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.closePath()}function Zl(n,e,t,i){n.moveTo(e+i,t),n.arc(e,t,i,0,Math.PI*2)}function gn(n){let e=(i,s)=>{let r=Math.sin(i*127.1+s*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},t=(i,s)=>{let[r,o]=[Math.floor(i),Math.floor(s)],[a,l]=[i-r,s-o].map(c=>c*c*(3-2*c));return(e(r,o)*(1-a)+e(r+1,o)*a)*(1-l)+(e(r,o+1)*(1-a)+e(r+1,o+1)*a)*l};return(i,s)=>t(i,s)*.62+t(i*2.1+9,s*2.1)*.26+t(i*4.3,s*4.3+5)*.12}var g1=(n,e,t,i)=>{sn(n,e,s=>{n.fillStyle=i;let r=s.zone==="top"?0:.5,o=Math.round((s.s1-s.s0)/.15);for(let a of[!0,!1])for(let l=0;l<=o;l++){let c=s.s0+(l+(a?0:.5))/o*(s.s1-s.s0)+(s.rnd()-.5)*.05,h=a?s.t1+.02:s.t0-.02,u=(.62+s.rnd()*.42)*Math.abs(h-r)*(s.zone==="top"?.95:.9),f=h+(a?-u:u),d=.038+s.rnd()*.022,m=(s.rnd()-.35)*.16,v=(h+f)/2;n.beginPath(),n.moveTo(c-d,h),n.bezierCurveTo(c-d*1.2+m,v,c-d*.5-m*.4,v,c-m,f),n.bezierCurveTo(c+d*1.3-m*.2,v,c+d*1.5+m,v,c+d,h),n.fill()}})},tu=new Map,v1=(n,e,t,i)=>{sn(n,e,s=>{let r=tu.get(s.zone);if(!r){r=[new Path2D,new Path2D];let o=gn(s.zone.length*3+s.zone.charCodeAt(0)),a=.022,[l,c]=[Math.ceil((s.s1-s.s0)/a),Math.ceil((s.t1-s.t0)/a)],h=Array.from({length:l+1},(u,f)=>Array.from({length:c+1},(d,m)=>o(f*a*2.1,m*a*2.6)*15));for(let u=0;u<l;u++)for(let f=0;f<c;f++){let d=[h[u][f],h[u+1][f],h[u+1][f+1],h[u][f+1]],m=[[u,f],[u+1,f],[u+1,f+1],[u,f+1]];for(let v=Math.ceil(Math.min(...d));v<Math.max(...d);v++){let g=[];for(let b=0;b<4;b++){let[M,x]=[d[b],d[(b+1)%4]];if(M<v==x<v)continue;let P=(v-M)/(x-M),[w,R]=[m[b],m[(b+1)%4]];g.push([s.s0+(w[0]+(R[0]-w[0])*P)*a,s.t0+(w[1]+(R[1]-w[1])*P)*a])}let p=r[v%4===0?1:0];for(let b=0;b+1<g.length;b+=2)p.moveTo(...g[b]),p.lineTo(...g[b+1])}}tu.set(s.zone,r)}n.strokeStyle=i,n.lineCap="round",n.lineWidth=.0085,n.stroke(r[0]),n.lineWidth=.02,n.stroke(r[1])})},y1=(n,e,t,i)=>{sn(n,e,s=>{let[r,o,a]=[.072,.105,.074],l=0;for(let c=s.s0-r;c<s.s1+r;c+=r,l++){let h=Math.min(1,Math.max(0,iu(s,c)*1.5-.22));for(let u=s.t0-o+l%2*(o/2);u<s.t1+o;u+=o){let f=Math.min(1,Math.max(0,h+(s.rnd()-.5)*.3));n.beginPath(),Zl(n,c,u,a),n.fillStyle=Se(t,i,f),n.fill(),n.lineWidth=.012,n.strokeStyle=Se(Se(t,"#000000",.32),f>.5?Hi(i):"#000000",f*.6),n.stroke()}}})},x1=(n,e,t,i)=>{let s=[null,i,Se(t,i,.5),Se(t,"#000000",.24)];sn(n,e,r=>{let o=gn(r.zone.length+4),a=.15,[l,c]=[Math.ceil((r.s1-r.s0)/a)+2,Math.ceil((r.t1-r.t0)/a)+2],h=Array.from({length:l+1},(u,f)=>Array.from({length:c+1},(d,m)=>[r.s0+(f-1+(r.rnd()-.5)*.8)*a,r.t0+(m-1+(r.rnd()-.5)*.8)*a]));for(let u=0;u<l;u++)for(let f=0;f<c;f++){let[d,m,v,g]=[h[u][f],h[u+1][f],h[u+1][f+1],h[u][f+1]];for(let p of r.rnd()<.5?[[d,m,v],[d,v,g]]:[[d,m,g],[m,v,g]]){let b=o((p[0][0]+p[1][0]+p[2][0])*1.1+7,(p[0][1]+p[1][1]+p[2][1])*1.1+3),M=s[b<.4?0:b<.52?3:b<.6?2:1];M&&(Bi(n,p),n.fillStyle=n.strokeStyle=M,n.lineWidth=.004,n.fill(),n.stroke())}}})},_1=(n,e,t,i)=>{sn(n,e,s=>{n.fillStyle=i,n.beginPath();let o=0;for(let a=s.s0;a<s.s1+.056;a+=.056*.866,o++){let l=.0305*Math.min(1,Math.max(0,iu(s,a)*1.35-.16));if(!(l<.003))for(let c=s.t0-.056+o%2*(.056/2);c<s.t1+.056;c+=.056)Zl(n,a,c,l)}n.fill()})},b1=(n,e,t,i)=>{sn(n,e,s=>{let r=(o,a,l=s.s0-.1,c=s.s1+.1)=>{n.save(),n.beginPath(),n.rect(l,o,c-l,a-o),n.clip(),n.fillStyle=i,n.fillRect(l,o,c-l,a-o),n.fillStyle=t;let h=a-o;for(let u=Math.floor(l/.16)*.16-.3;u<c+.3;u+=.16)Bi(n,[[u,o],[u+.08,o],[u+.08+h*.8,a],[u+h*.8,a]]),n.fill();n.restore(),n.fillStyle=i;for(let u of[o-.028,a+.012])n.fillRect(l,u,c-l,.016)};s.zone==="top"?(r(.3,.46),r(-.46,-.3)):So(s.zone)?(r(.17,.33),n.fillRect(s.s0,.02,s.s1-s.s0,.09)):r(.24,.4)})},M1=(n,e,t,i)=>{let s=[Se(t,i,.34),Se(t,i,.67),i];sn(n,e,r=>{let o=(a,l,c)=>{s.forEach((h,u)=>{let f=d=>{let m=d*(4.6+u*.7)+c+u*1.9;return a-u*.12+(.62-Math.abs(Math.sin(m+.35*Math.sin(m*2))))*(.15-u*.02)};for(let[d,m]of[[u===2?Hi(i):s[u+1],.018],[h,0]]){n.beginPath(),n.moveTo(r.s0-.1,l*-2);for(let v=r.s0-.1;v<=r.s1+.12;v+=.012)n.lineTo(v,l*(f(v)+m));n.lineTo(r.s1+.12,l*-2),n.closePath(),n.fillStyle=d,n.fill()}})};r.zone==="top"?(o(-.3,1,.4),o(-.3,-1,1.7)):o(.55,1,r.zone==="neg"?.8:.2)})},S1=(n,e,t,i)=>{let[s,r]=["#ff2d6f","#19e0ff"];sn(n,e,o=>{let a=o.t0;for(;a<o.t1;){let l=.012+Math.pow(o.rnd(),2)*.09,c=o.rnd(),h=(.25+o.rnd()*.95)*(o.zone==="top"||So(o.zone)?1:.7),u=o.s0+Math.pow(o.rnd(),1.7)*(o.s1-o.s0)*.7-.12;if(c<.74&&(n.fillStyle=r,n.fillRect(u+h,a,.018+o.rnd()*.05,l),n.fillStyle=s,n.fillRect(u-.03,a,.03,l),n.fillStyle=c<.12?Hi(i):c<.2?Se(t,"#000000",.4):i,n.fillRect(u,a,h,l),o.rnd()<.5)){n.fillStyle=i;for(let f=0;f<5;f++)n.fillRect(u+h+.09+f*.045*(1+o.rnd()),a,.018,Math.min(l,.03))}a+=l+o.rnd()*.03}})},E1=(n,e,t,i)=>{let s=Se(t,"#05070d",.55);sn(n,e,r=>{let[o,a]=[r.t0-.05,r.t1+.05],l=r.zone==="front"||r.zone==="rear"?.24:.27,c=Math.ceil((r.s1-r.s0)/l)+4,h=Array.from({length:c+1},(m,v)=>{let g=r.s0-l*2+v*l+(r.rnd()-.5)*l*.7,p=.2+(r.rnd()-.5)*.36;return[g-p,g+p]}),u=(m,v)=>[h[m][0]+(h[m][1]-h[m][0])*v,o+(a-o)*v],f=[t,i,s,t,Se(t,i,.35),s,i],d=[];for(let m=0;m<c;m++){let[v,g]=[.22+r.rnd()*.56,.22+r.rnd()*.56],p=Math.floor(r.rnd()*f.length);n.fillStyle=f[p],Bi(n,[u(m,0),u(m+1,0),u(m+1,g),u(m,v)]),n.fill(),n.fillStyle=f[(p+1+Math.floor(r.rnd()*3))%f.length],Bi(n,[u(m,v),u(m+1,g),u(m+1,1),u(m,1)]),n.fill(),d.push([u(m,0),u(m,1)],[u(m,v),u(m+1,g)])}for(let[m,v]of[[Se(t,"#000000",.72),.02],[Hi(i),.005]]){n.strokeStyle=m,n.lineWidth=v,n.beginPath();for(let[g,p]of d)n.moveTo(...g),n.lineTo(...p);n.stroke()}})},T1=(n,e,t,i)=>{let s=Se(t,"#05070d",.8),r=Hi(i);sn(n,e,o=>{n.fillStyle=s,n.fillRect(o.s0-.1,o.t0-.1,o.s1-o.s0+.2,o.t1-o.t0+.2);let a=(l,c,h,u,f=1,d=t)=>{let[m,v,g,p]=[l,c,h,u].map(([x,P])=>[x,P*f]),b=x=>{n.beginPath(),n.moveTo(...m),n.quadraticCurveTo(v[0],v[1],g[0],g[1]),n.quadraticCurveTo(x[0],x[1],m[0],m[1]),n.closePath()};if(d){let x=n.createLinearGradient(m[0],0,g[0],0);x.addColorStop(0,d),x.addColorStop(1,Se(d,s,.75)),b(p),n.fillStyle=x,n.fill()}let M=.032/Math.max(.05,Math.hypot(p[0]-v[0],p[1]-v[1]));b([v[0]+(p[0]-v[0])*M,v[1]+(p[1]-v[1])*M]),n.fillStyle=i,n.shadowColor=i,n.shadowBlur=e*.012,n.fill(),n.shadowBlur=0,b([v[0]+(p[0]-v[0])*M*.45,v[1]+(p[1]-v[1])*M*.45]),n.fillStyle=r,n.fill()};if(o.zone==="top")for(let l of[1,-1]){a([1.14,.05],[.8,.3],[.2,.3],[.7,.06],l),a([1.12,.3],[.7,.62],[-.05,.6],[.6,.4],l),n.fillStyle=r,n.shadowColor=i,n.shadowBlur=e*.02,Bi(n,[[.93,.27*l],[.78,.375*l],[.62,.4*l],[.74,.325*l]]),n.fill(),n.shadowBlur=0;for(let c=0;c<5;c++){let h=.16-c*.25;a([h,0],[h-.1,.27],[h-.42,.56],[h-.2,.14],l,c%2?Se(t,s,.5):t)}}else if(So(o.zone))a([1.12,.5],[.2,.66],[-1.2,.93],[-.1,.42]),a([.86,.4],[.05,.52],[-1.2,.68],[-.2,.27],1,Se(t,s,.35)),a([.52,.28],[-.15,.37],[-1.2,.46],[-.3,.14]),a([.95,.2],[.2,.2],[-.62,.1],[.1,.06],1,null);else for(let l of[1,-1])for(let c of[.62,.42])Bi(n,[[0,c-.1],[.56*l,c],[.56*l,c-.02],[0,c-.135]]),n.fillStyle=i,n.fill()})},Ps=110,nu=new Map;function w1(n){let e=nu.get(n.zone);if(e)return e;let[t,i]=[Math.ceil((n.s1-n.s0)*Ps),Math.ceil((n.t1-n.t0)*Ps)],s=new Float32Array(t*i*3),[r,o,a]=[gn(3),gn(8),gn(21)];for(let l=0;l<i;l++)for(let c=0;c<t;c++){let[h,u]=[n.s0+(c+.5)/Ps,n.t0+(l+.5)/Ps],[f,d]=[h,u];So(n.zone)?d=(n.zone==="pos"?1:-1)*(1.45-u):n.zone!=="top"&&([f,d]=[n.zone==="front"?2-u:u-2,h]),f+=20,d+=20;let[m,v]=[r(f*1.5,d*1.9),o(f*1.5+4,d*1.9)],g=a(f*2.3+m*3.4,d*3+v*3.4)*.8+r(f*9+v*5,d*10+m*5)*.2,p=1-Math.min(1,Math.abs(o(f*3.1+v*2,d*3.6+m*2)-.5)*9),b=(l*t+c)*3;s[b]=Math.min(1,Math.max(0,(g-.4)/.38)),s[b+1]=Math.min(1,Math.max(0,(o(f*1.9+m*2.2,d*2.2+7+v*2.2)-.38)/.24)),s[b+2]=p}return e={w:t,h:i,v:s},nu.set(n.zone,e),e}var A1=(n,e,t,i)=>{let s=Cn(Se(t,"#03050c",.8)),r=Cn(i),o=Cn(Se(t,"#ffffff",.08)),a=r[0]+r[1]+r[2]<200?Cn(Se(t,"#ffffff",.45)):r,l=document.createElement("canvas"),c=l.getContext("2d");sn(n,e,h=>{let{w:u,h:f,v:d}=w1(h);l.width=u,l.height=f;let m=c.createImageData(u,f);for(let p=0;p<u*f;p++){let[b,M,x]=[d[p*3],d[p*3+1],d[p*3+2]],P=Math.pow(b,1.15)*(1-.6*x),w=Math.pow(Math.max(0,b-.55)/.45,2)*.6*(1-.7*x);for(let R=0;R<3;R++){let U=o[R]+(a[R]-o[R])*M,E=s[R]+(U-s[R])*P;m.data[p*4+R]=E+(255-E)*w}m.data[p*4+3]=255}c.putImageData(m,0,0),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(l,h.s0,h.t0,u/Ps,f/Ps);let v=()=>[h.s0+h.rnd()*(h.s1-h.s0),h.t0+h.rnd()*(h.t1-h.t0)],g=(h.s1-h.s0)*(h.t1-h.t0);for(let p=0;p<g*85;p++){let[b,M]=v();n.globalAlpha=.3+.7*h.rnd(),n.fillStyle=p%5?"#ffffff":Hi(i),n.beginPath(),Zl(n,b,M,.0022+.007*Math.pow(h.rnd(),5)),n.fill()}n.globalAlpha=1;for(let p=0;p<g*3;p++){let[[b,M],x]=[v(),.022+h.rnd()*.034],P=n.createRadialGradient(b,M,0,b,M,x*1.5);P.addColorStop(0,"rgba(255,255,255,0.75)"),P.addColorStop(.25,Et(`#${a.map(w=>w.toString(16).padStart(2,"0")).join("")}`,.4)),P.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=P,n.fillRect(b-x*1.5,M-x*1.5,x*3,x*3),n.fillStyle="#ffffff",Bi(n,Array.from({length:8},(w,R)=>[b+Math.cos(R*Math.PI/4)*(R%2?x*.12:x),M+Math.sin(R*Math.PI/4)*(R%2?x*.12:x)])),n.fill()}})},su={huntress:T1,nebula:A1,tiger:g1,contour:v1,scales:y1,camo:x1,halftone:_1,hazard:b1,tide:M1,glitch:S1,splinter:E1};var ru={A:"06,02,20,22,42,46 03,43",B:"00,30,41,42,33,03 33,44,45,36,06,00",C:"42,41,30,10,01,05,16,36,45,44",D:"00,30,41,45,36,06,00",E:"40,00,06,46 03,33",F:"40,00,06 03,33",G:"42,41,30,10,01,05,16,36,45,43,23",H:"00,06 40,46 03,43",I:"20,26",J:"40,45,36,16,05,04",K:"00,06 40,13,46",L:"00,06,46",M:"06,00,23,40,46",N:"06,00,46,40",O:"10,30,41,45,36,16,05,01,10",P:"06,00,30,41,43,34,04",Q:"10,30,41,45,36,16,05,01,10 24,46",R:"06,00,30,41,42,33,03 23,46",S:"41,30,10,01,02,13,33,44,45,36,16,05",T:"00,40 20,26",U:"00,05,16,36,45,40",V:"00,02,26,42,40",W:"00,06,23,46,40",X:"00,46 40,06",Y:"00,02,23,42,40 23,26",Z:"00,40,06,46",0:"10,30,41,45,36,16,05,01,10",1:"11,20,26 16,36",2:"01,10,30,41,42,06,46",3:"00,40,23,33,44,45,36,16,05",4:"36,30,04,44",5:"40,00,03,33,44,45,36,06",6:"40,10,01,05,16,36,45,44,33,03",7:"00,40,41,16",8:"10,30,41,42,33,13,02,01,10 13,04,05,16,36,45,44,33",9:"06,36,45,41,30,10,01,02,13,43","&":"46,02,01,10,20,31,04,05,16,26,44","+":"23,25 14,34",".":"26,26","-":"13,33"};function ki(n,e,t,i,s,r,o=.2){let a=[...e.normalize("NFD").toUpperCase()].filter(f=>Object.hasOwn(ru,f)),l=s/(6+o*6),c=f=>f==="I"||f==="."?0:4,h=1.1+o*6,u=-(a.reduce((f,d)=>f+c(d),0)+h*(a.length-1))/2;n.save(),n.translate(t,i),n.scale(l,l),n.strokeStyle=r,n.lineWidth=o*6,n.lineJoin="miter",n.lineCap="square",n.miterLimit=3,n.beginPath();for(let f of a){let d=u-(f==="I"||f==="."?2:0);for(let m of ru[f].split(" ")){let v=m.split(","),g=v.length>2&&v[0]===v[v.length-1];v.forEach((p,b)=>{g&&b===v.length-1?n.closePath():n[b?"lineTo":"moveTo"](d+ +p[0],+p[1]-3)})}u+=c(f)+h}n.stroke(),n.restore()}var cr=1.35,Yl=1.72,$l=1.89;var Pn=(n,e,t,i,s=32)=>Array.from({length:s+1},(r,o)=>{let[a,l]=[o/s,1-o/s],c=h=>n[h]*l**3+3*e[h]*l*l*a+3*t[h]*l*a*a+i[h]*a**3;return[c(0),c(1)]}),hr=class n{constructor(e,t,i,s,r,o,a,l,c){se(this,"ctx",e);se(this,"panel",t);se(this,"s0",i);se(this,"s1",s);se(this,"y0",r);se(this,"y1",o);se(this,"px",a);se(this,"c",l);se(this,"car",c)}get zone(){return this.panel.zone}logo(e){let[t,i]=ou[this.car][e];return e==="door"?[t,cr-i]:[t,0]}rnd(e=1){return Mo(e*7919)}fill(e){this.ctx.fillStyle=e,this.ctx.fillRect(this.s0-.1,this.y0-.1,this.s1-this.s0+.2,this.y1-this.y0+.2)}fade(e,t,i,s=1){let r=this.ctx.createLinearGradient(t,0,i,0);for(let o=0;o<=6;o++)r.addColorStop(o/6,Et(e,s*(o/6)*(o/6)*(3-o/3)));this.fill(r)}blend(e,t,i){let s=this.ctx.createLinearGradient(t[0],t[1],i[0],i[1]);return e.forEach((r,o)=>s.addColorStop(o/(e.length-1),r)),s}path(e,t,i){let{ctx:s}=this;if(s.beginPath(),!i){e.forEach(([l,c],h)=>h?s.lineTo(l,c):s.moveTo(l,c)),t&&s.closePath();return}let r=e.length,o=(l,c)=>[(l[0]+c[0])/2,(l[1]+c[1])/2],a=t?o(e[r-1],e[0]):e[0];s.moveTo(a[0],a[1]);for(let l=t?0:1;l<(t?r:r-1);l++){let c=!t&&l===r-2?e[r-1]:o(e[l],e[(l+1)%r]);s.quadraticCurveTo(e[l][0],e[l][1],c[0],c[1])}t&&s.closePath()}poly(e,...t){this.ctx.fillStyle=e;for(let i of t)this.path(i,!0,!1),this.ctx.fill()}blob(e,t){this.ctx.fillStyle=e,this.path(t,!0,!0),this.ctx.fill()}line(e,t,i,s=!1,r="butt"){let{ctx:o}=this;o.strokeStyle=e,o.lineWidth=t,o.lineCap=r,o.lineJoin=s||r==="round"?"round":"miter",this.path(i,!1,s),o.stroke()}hair(e,t,i,s,r){let{ctx:o}=this,a=Math.hypot(r[0]-i[0],r[1]-i[1])||1,[l,c]=[-(r[1]-i[1])/a*t*.5,(r[0]-i[0])/a*t*.5];o.fillStyle=e,o.beginPath(),o.moveTo(i[0]+l,i[1]+c),o.quadraticCurveTo(s[0]+l*1.1,s[1]+c*1.1,r[0],r[1]),o.quadraticCurveTo(s[0]-l*.7,s[1]-c*.7,i[0]-l,i[1]-c),o.fill()}slash(e,t,i,s){let r=(o,a)=>[t+a-s*o/cr,o];this.poly(e,[r(-.02,0),r(1.5,0),r(1.5,-i),r(-.02,-i)])}ring(e,t,i,s,r,o=0,a=Math.PI*2,l=1){let{ctx:c}=this;c.strokeStyle=e,c.lineWidth=t,c.lineCap="butt",c.beginPath(),c.ellipse(i,s,r,r*l,0,o,a),c.stroke()}ribbon(e,t,i){let[s,r]=[[],[]];i.forEach(([o,a],l)=>{let[c,h]=[i[Math.max(0,l-1)],i[Math.min(i.length-1,l+1)]],u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,f=t/2*Math.sin(l/(i.length-1)*Math.PI)**.8;s.push([o-(h[1]-c[1])/u*f,a+(h[0]-c[0])/u*f]),r.push([o+(h[1]-c[1])/u*f,a-(h[0]-c[0])/u*f])}),this.poly(e,[...s,...r.reverse()])}orbit(e,t,i,s,r,o,a,l,c){let[h,u]=[[],[]];for(let f=0;f<=48;f++){let[d,m]=[l+(c-l)*f/48,Math.sin(f/48*Math.PI)*t*.5];for(let[v,g]of[[h,m],[u,-m]]){let[p,b]=[Math.cos(d)*(r+g),Math.sin(d)*(o+g)];v.push([i+p*Math.cos(a)-b*Math.sin(a),s+p*Math.sin(a)+b*Math.cos(a)])}}this.poly(e,[...h,...u.reverse()])}tail(e,t,i=0){this.poly(e,[[t+i*.02,-.02],[t-i*1.1,1.5],[-2.2,1.5],[-2.2,-.02]])}nose(e,t,i=0){this.poly(e,[[t+i*.02,-.02],[t-i*1.1,1.5],[2,1.5],[2,-.02]])}dot(e,t,i,s){this.ctx.fillStyle=e,this.ctx.beginPath(),this.ctx.arc(t,i,s,0,Math.PI*2),this.ctx.fill()}star(e,t,i,s,r=5,o=.4,a=0){this.poly(e,Array.from({length:r*2},(l,c)=>{let[h,u]=[a+c*Math.PI/r,c%2?s*o:s];return[t+Math.cos(h)*u,i+Math.sin(h)*u]}))}inside(e,t,i=!1){this.ctx.save(),this.path(e,!0,i),this.ctx.clip(),t(),this.ctx.restore()}glow(e,t,i){this.ctx.shadowColor=e,this.ctx.shadowBlur=t*this.px,i(),this.ctx.shadowBlur=0}grid(e,t,i){for(let s=Math.floor(this.s0/e)-1;s*e<this.s1+e;s++)for(let r=Math.floor(this.y0/t)-1;r*t<this.y1+t;r++)i((s+.5)*e,(r+.5)*t,s,r)}static cell(e,t,i=0){let s=Math.sin(e*127.1+t*311.7+i*74.7)*43758.5453;return s-Math.floor(s)}dots(e,t,i,s=.62){this.ctx.fillStyle=e,this.ctx.beginPath(),this.grid(t*.866,t,(r,o,a)=>{let l=a%2?o:o+t/2,c=t*s*i(r,l);c<t*.05||(this.ctx.moveTo(r+c,l),this.ctx.arc(r,l,c,0,7))}),this.ctx.fill()}hexes(e,t){this.grid(e*.866,e,(i,s,r,o)=>{let a=r%2?s:s+e/2;t(i,a,l=>Array.from({length:6},(c,h)=>[i+Math.cos(h*Math.PI/3)*l,a+Math.sin(h*Math.PI/3)*l]),n.cell(r,o))})}tris(e,t){let i=e*.866;this.grid(i,e/2,(s,r,o,a)=>{let l=(a+(o&1))*(e/2),c=o+a&1?1:-1,h=[[s-c*i/2,l-e/2],[s-c*i/2,l+e/2],[s+c*i/2,l]];t(h,s,l,n.cell(o,a,3))})}currents(e,t,i,s,r,o,a=5){let l=this.rnd(a);for(let c=0;c<t;c++){let[h,u]=[-1.9+l()*3.6,l()*1.4],[f,d,m]=[e[Math.floor(l()*e.length)],l(),i*(.4+l())];if(d>o(h,u))continue;let v=[[h,u]];for(let g=0;g<9;g++){let p=r(h,u);h+=Math.cos(p)*s/9,u+=Math.sin(p)*s/9,v.push([h,u])}Math.max(...v.map(g=>g[0]))<this.s0-.1||Math.min(...v.map(g=>g[0]))>this.s1+.1||this.line(f,m,v,!0,"round")}}field(e,t,i,s=.012){let{ctx:r}=this;r.fillStyle=e,r.beginPath();let[o,a]=[Math.ceil((this.s1-this.s0)/s)+2,Math.ceil((this.y1-this.y0)/s)+2],l=Array.from({length:o+1},(c,h)=>Array.from({length:a+1},(u,f)=>t(this.s0+(h-1)*s,this.y0+(f-1)*s)-i));for(let c=0;c<o;c++)for(let h=0;h<a;h++){let u=[l[c][h],l[c+1][h],l[c+1][h+1],l[c][h+1]];if(u.every(m=>m<=0))continue;let f=[[c,h],[c+1,h],[c+1,h+1],[c,h+1]],d=[];for(let m=0;m<4;m++){let[v,g,p,b]=[u[m],u[(m+1)%4],f[m],f[(m+1)%4]];v>0&&d.push(p),v>0!=g>0&&d.push([p[0]+(b[0]-p[0])*(v/(v-g)),p[1]+(b[1]-p[1])*(v/(v-g))])}d.forEach(([m,v],g)=>{let[p,b]=[this.s0+(m-1)*s,this.y0+(v-1)*s],[M,x]=[this.s0+(c-.5)*s,this.y0+(h-.5)*s];r[g?"lineTo":"moveTo"](p+(p-M)*.08,b+(b-x)*.08)}),r.closePath()}r.fill()}};function R1(n,e,t,i,s){let r=e*.85/2.3;sn(n,e,o=>{for(let a of[1,-1]){if(o.zone==="pos"&&a<0||o.zone==="neg"&&a>0)continue;n.save();let l=o.zone==="pos"||o.zone==="neg",c;if(l)n.transform(1,0,0,-1,0,cr),c=[o.s0,o.s1,cr-o.t1,cr-o.t0];else if(n.beginPath(),o.zone==="top"?n.rect(o.s0-.1,a>0?-.002:-1,o.s1-o.s0+.2,1.002):n.rect(a>0?-.002:-1,o.t0-.1,1.002,o.t1-o.t0+.2),n.clip(),o.zone==="top")n.transform(1,0,0,a,0,0),c=[o.s0,o.s1,0,o.t1];else{let h=o.zone==="front";n.transform(0,h?-1:1,a,0,0,h?Yl:$l),c=h?[Yl-o.t1,Yl-o.t0,0,o.s1]:[o.t0-$l,o.t1-$l,0,o.s1]}s(new hr(n,o,c[0],c[1],c[2],c[3],r,t,i)),n.restore()}})}var C1={hood:["top",.68,0],roof:["top",-.42,0],boot:["top",-.98,0],door:["side",.04,.38],quarter:["side",-.72,.5],wing:["side",.76,.42],tail:["rear",0,.42]},ou={octane:{hood:[.59,0,.42,.62],roof:[.07,0,.26,.34],door:[.04,.4,.3,.42],tail:null},fennec:{hood:[.88,0,.36,.7],roof:[-.42,0,.42,.7],door:[.02,.42,.29,.5],tail:[0,.36,.11,.26]},dominus:{hood:[.76,0,.4,.6],roof:[-.17,0,.28,.6],door:[0,.335,.27,.56],tail:null}},Eo=()=>document.createElement("canvas"),P1=n=>({get(e="#ffffff"){let t=Eo();return t.width=170*n.length,t.height=200,ki(t.getContext("2d"),n,t.width/2,100,190,e,.24),ur(t)}});function L1(n,e,t,i,s){sn(n,e,r=>{for(let o of i){let[a,l,c]=C1[o.at],h=r.zone==="pos"||r.zone==="neg";if(a==="side"?!h:a!==r.zone)continue;let u=o.text===void 0?t:o.text?P1(o.text):null,f=o.loose?void 0:ou[s][o.at];if(!u||f===null)continue;let d=u.get(o.tint),m=Math.min(Math.min(o.h,f?.[2]??9)/d.height,Math.min(o.w??o.h*1.5,f?.[3]??9)/d.width),[v,g]=[d.width*m,d.height*m];n.save();let[p,b]=[(f?.[0]??l)+(o.ds??0),(f?.[1]??c)+(o.dt??0)];if(f){let[P,w]=r.zone==="top"?[f[2]-g,f[3]-v]:[f[3]-v,f[2]-g];p=Math.min(f[0]+P/2,Math.max(f[0]-P/2,p)),b=Math.min(f[1]+w/2,Math.max(f[1]-w/2,b))}n.translate(p,b),r.zone==="top"?o.at==="hood"?n.transform(0,1,1,0,0,0):n.transform(0,-1,-1,0,0,0):r.zone==="pos"||r.zone==="rear"?n.scale(-1,-1):n.scale(1,-1),o.turn&&n.rotate(o.turn),n.imageSmoothingQuality="high";let M=o.edge==="auto"?(u.light??1)>.62?Ls:"#f5f7fa":o.edge,x=M&&(o.tint||!u.outline?u.get(M):u.outline(M));if(x)for(let P=0;P<12;P++)n.drawImage(x,-v/2+Math.cos(P*Math.PI/6)*.011,-g/2+Math.sin(P*Math.PI/6)*.011,v,g);n.globalAlpha=o.show??1,n.drawImage(d,-v/2,-g/2,v,g),n.restore()}})}function ur(n,e=[0,0,1,1],t=512){let i=Eo(),[s,r]=[n.width*e[2],n.height*e[3]],o=Math.min(1,t/Math.max(s,r));i.width=Math.max(1,Math.round(s*o)),i.height=Math.max(1,Math.round(r*o));let a=i.getContext("2d",{willReadFrequently:!0});a.imageSmoothingQuality="high",a.drawImage(n,n.width*e[0],n.height*e[1],s,r,0,0,i.width,i.height);let{data:l}=a.getImageData(0,0,i.width,i.height),[c,h,u,f]=[i.width,i.height,0,0];for(let m=0;m<i.height;m++)for(let v=0;v<i.width;v++)l[(m*i.width+v)*4+3]<24||(c=Math.min(c,v),u=Math.max(u,v+1),h=Math.min(h,m),f=Math.max(f,m+1));if(u<=c)return i;let d=Eo();return d.width=u-c,d.height=f-h,d.getContext("2d").drawImage(i,-c,-h),d}function Jl(n,e){let t=Eo();t.width=n.width,t.height=n.height;let i=t.getContext("2d");return i.drawImage(n,0,0),i.globalCompositeOperation="source-in",i.fillStyle=e,i.fillRect(0,0,t.width,t.height),t}var Ls="#0b0f18";function Kl(n,e,t,i,s){let[r,o="#ffffff",a=o]=t.colors,l={a:r,b:o,c:a,ink:Ls};n.fillStyle=t.base,n.fillRect(0,0,e,e),R1(n,e,l,s,c=>t.draw(c)),L1(n,e,i,t.marks(l),s)}var zt=n=>Array.from({length:n},(e,t)=>t),jl=n=>{let[e,t,i]=Cn(n);return e*.3+t*.59+i*.11<110},Ql="#f5f7fa",ec=n=>jl(n)?Ql:Ls,Ln=(n={})=>[{at:"hood",h:.4,edge:"auto"},{at:"door",h:.36,dt:.01,edge:"auto",...n},{at:"roof",h:.36,edge:"auto"},{at:"tail",h:.24,edge:"auto"}],I1={"club:sash":{base:"a",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=(o,a,l)=>n.poly(o,[[a,-.02],[a-1.25,1.5],[a-1.25-l,1.5],[a-l,-.02]]);n.tail(Se(e,s,.35),-.3,1.1),r(i,.94,.8),r(t,.9,.72),r(i,-.02,.05),r(t,-.14,.11),r(t,1.12,.05),r(t,1.5,.12)},marks:()=>Ln({ds:.02})},"club:hoops":{base:"b",draw(n){let{a:e,c:t}=n.c;for(let i of zt(8))n.slash(e,1.62-i*.44,.24,0),n.slash(t,1.655-i*.44,.02,0),n.slash(t,1.365-i*.44,.02,0)},marks:()=>Ln()},"club:halves":{base:"b",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=a=>zt(11).map(l=>[.12+a-l*.045+(l%2?.11:-.04),l*.15-.02]),o=(a,l)=>n.poly(a,[...r(l),[-2.2,1.5],[-2.2,-.02]]);for(let a of zt(5))o(a%2?t:Se(t,jl(t)?Ql:s,.16),1.35-a*.2);o(t,.36),o(i,.13),o(s,.07),o(e,.045);for(let a of zt(5))o(a%2?e:Se(e,s,.28),-.5-a*.16)},marks:()=>Ln({ds:-.02})},"club:pennant":{base:"b",draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o)=>n.poly(r,[[1.2+o,.46-o*.6],[-1.75-o*5,.94],[.8+o*.6,1.44+o]]);s(i,.05),s(e,0),n.line(t,.016,[[1.08,.54],[-1.4,.94],[.8,1.32]]);for(let r of zt(16))n.poly(r%2?i:e,[[1.7-r*.22,-.02],[1.5-r*.22,-.02],[1.6-r*.22,.24]])},marks:()=>Ln({ds:.04,dt:-.02})},"club:emblem":{base:"a",draw(n){let{a:e,b:t,c:i,ink:s}=n.c;n.fade(Se(e,s,.55),.3,-1.5),n.dots(Et(s,.25),.05,(r,o)=>Math.min(1,Math.max(0,-r-.5-o*.2))),n.nose(i,1.42,.1),n.nose(t,1.38,.1)},marks:n=>[{at:"door",loose:!0,h:.66,w:.78,ds:-.02,dt:0,turn:-.12,...n.flat(n.b)},{at:"hood",loose:!0,h:.64,w:.76,ds:.02,turn:.12,...n.flat(n.b)},{at:"roof",h:.36,edge:"auto"},{at:"tail",h:.24,edge:"auto"}]},"club:monogram":{base:"a",draw(n){let{b:e,c:t}=n.c;n.nose(t,1.3,.08),n.nose(e,1.26,.08),n.poly(e,[[2,1.12],[-2.2,1.12],[-2.2,1.5],[2,1.5]]),n.line(t,.02,[[1.17,1.11],[-2.2,1.11]])},marks:n=>{let e={h:.115,w:.13,...n.flat(Se(n.a,n.b,.75))};return[...zt(12).flatMap(t=>zt(5).map(i=>({at:"quarter",loose:!0,...e,edge:void 0,ds:1.95-t*.21-i%2*.105,dt:.4-i*.14}))),...zt(10).flatMap(t=>zt(7).map(i=>({at:"roof",loose:!0,...e,edge:void 0,ds:1.5-t*.22-i%2*.11,dt:(i-3)*.17}))),...Ln()]}},"club:letters":{base:"b",draw(n){let{a:e,b:t,c:i}=n.c;n.poly(i,[[1,.6],[.62,1.5],[-2.2,1.5],[-2.2,.44],[-.6,.6]]),n.poly(e,[[.95,.64],[.6,1.5],[-2.2,1.5],[-2.2,.49],[-.6,.64]]);for(let s of zt(3))n.poly(s===1?i:e,[[1.8,.1+s*.07],[.3-s*.12,.1+s*.07],[.24-s*.12,.14+s*.07],[1.8,.14+s*.07]]);n.tail(e,-.62,0);for(let s of zt(4))n.poly(t,[[-.7-s*.13,-.02],[-.75-s*.13,-.02],[-.75-s*.13,.42],[-.7-s*.13,.42]])},marks:n=>[{at:"door",text:n.tag,h:.34,w:.64,ds:.02,dt:.01,turn:-.04,tint:ec(n.a),edge:jl(n.a)?Ls:Ql},...Ln().filter(e=>e.at!=="door")]},"club:shards":{base:"a",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=n.rnd(31);for(let o of zt(74)){let[a,l]=[1.75-r()*3.6,r()*1.4],c=.25+r()*.6,h=.05+r()*.17,u=o%7===4?i:o%5===2?s:o%3?t:Se(e,s,.35);n.poly(u,[[a+c*.55,l-h*.2],[a-c*.1,l-h],[a-c,l+h*.35],[a-c*.2,l+h*.8]])}},marks:()=>Ln()},"club:checker":{base:"a",draw(n){let{a:e,b:t,c:i}=n.c,s=.115;n.grid(s,s,(r,o,a,l)=>{let c=Math.min(1,Math.max(0,(.5-r-o*.28)/.85));if(a+l&1||c<=0)return;let h=s/2*Math.min(1,.25+c)*1.01;n.poly(t,[[r-h,o-h],[r+h,o-h],[r+h,o+h],[r-h,o+h]])}),n.slash(t,1.34,.12,.1),n.slash(i,1.19,.03,.1),n.poly(i,[[.42,.78],[-.38,.78],[-.48,1.24],[.32,1.24]]),n.poly(e,[[.4,.8],[-.36,.8],[-.45,1.22],[.31,1.22]])},marks:()=>Ln()},"club:tracer":{base:"ink",draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(17);for(let r of zt(54)){let o=r/54*1.42,[a,l,c]=[1.6-s()*2,.5+s()*1.3,.012+s()*.045],h=r%9===5?i:r%3===2?t:e;n.hair(h,c*1.5,[a-l,o],[a-l*.5,o],[a,o-.01]),n.poly(h,[[a-l+.01,o-c*.75],[-2.2,o-c*.75],[-2.2,o+c*.75],[a-l+.01,o+c*.75]])}},marks:()=>Ln()},"club:rays":{base:"a",draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[-1.12,.62];for(let o of zt(14)){let a=(o+.5)/14*Math.PI*2,l=.11;n.poly(t,[[s,r],[s+Math.cos(a-l)*3.4,r+Math.sin(a-l)*3.4],[s+Math.cos(a+l)*3.4,r+Math.sin(a+l)*3.4]])}n.dot(i,s,r,.46),n.dot(e,s,r,.42),n.ring(t,.03,s,r,.35)},marks:()=>Ln()},"club:crown":{base:"b",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=(o,a)=>{let l=[];for(let c of zt(19))l.push([1.86-c*.21,c%2?.32-a:.66-a]);n.poly(o,[...l,[-2,1.5],[1.9,1.5]])};r(i,.045),r(e,0),n.poly(s,[[2,.86],[-2,.86],[-2,1.06],[2,1.06]]);for(let o of zt(9))n.dot(i,1.65-o*.42,.32,.036);for(let o of zt(18))n.poly(o%2?i:t,zt(4).map(a=>[1.65-o*.21+Math.cos(a*Math.PI/2)*.04,.96+Math.sin(a*Math.PI/2)*.06]))},marks:()=>Ln()}};function au(n,e,t){let{base:i,draw:s,marks:r}=I1[n],{primary:o,secondary:a,tertiary:l}=e?.colors??{primary:t,secondary:ec(t),tertiary:void 0};return{base:{a:o,b:a,ink:Ls}[i],colors:[o,a,l??ec(a)],draw:s,marks:c=>r({...c,tag:e?.tag??"",flat:h=>e?.org?{edge:"auto"}:{tint:h}})}}var{PI:Tt,abs:zi,cos:at,floor:tc,hypot:D1,max:Vi,min:rn,sin:Ke}=Math,ni=hr.cell,xe=n=>Array.from({length:n},(e,t)=>t),Vt=(n,e,t,i,s=0)=>[[n,e],[n-t,e],[n-t-s,e+i],[n-s,e+i]];function lu(n,e,t,i,s,r,o){let a=l=>[0,1].map(c=>t[c]*(1-l)**2+2*i[c]*l*(1-l)+s[c]*l*l);n.line(e,r*.09,xe(17).map(l=>a(l/16)),!0,"round");for(let l of xe(o)){let c=(l+.6)/o,[h,u]=[a(c),a(rn(1,c+.02))],f=Math.atan2(u[1]-h[1],u[0]-h[0]),d=r*(1.1-c*.45);for(let m of[-.7,.7]){let v=f+m,[g,p]=[at(v)*d,Ke(v)*d];n.blob(e,[h,[h[0]+g*.45-p*.3,h[1]+p*.45+g*.3],[h[0]+g*1.15,h[1]+p*1.15],[h[0]+g*.45+p*.3,h[1]+p*.45-g*.3]])}}}function cu(n,e,t,i,s){let[r,o]=[i[0]-t[0],i[1]-t[1]],a=D1(r,o),l=(c,h)=>[t[0]+r*c-o/a*h*s,t[1]+o*c+r/a*h*s];n.poly(e,[l(0,-.6),l(.42,-.35),l(.36,-1.1),l(1,.1),l(.5,.45),l(.58,1.15),l(0,.6)])}var hu={"karmine-corp":{base:"#070b15",colors:["#00b4f0","#ffffff","#070b15"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[Se(i,"#1746a8",.3),"#0a4fb8"];n.poly(n.blend([s,i],[1.7,0],[.3,.2]),[[1.95,-.05],[.3,-.05],[.62,.3],[1.95,.24]]),n.poly(n.blend([i,s],[.5,.6],[-.3,1.4]),[[.62,.62],[-.32,.62],[-.66,1.5],[.3,1.5]]),n.poly(n.blend(["#4fd8ff",e,r,i],[1.3,0],[-.1,0]),[[1.95,.33],[1.02,.36],[.5,.52],[-.3,.63],[.5,.6],[1.02,.5],[1.95,.5]]),n.poly(n.blend([r,s],[1.2,0],[.2,0]),[[1.95,.53],[1.02,.53],[.52,.63],[.12,.7],[.56,.72],[1.02,.64],[1.95,.66]]),n.line(t,.012,[[1.95,.3],[1,.33],[.46,.49]]);let o=l=>[[-.7-l,-.05],[-.36-l,.6],[-.74-l,1.5]],a=l=>n.blend([i,Se(i,r,.6*l),Se(i,e,l),Se(i,r,.7*l),i],[0,0],[0,1.3]);for(let l of xe(6)){let[c,h]=[l*.15,.1-l*.011];n.poly(a(1-l*.13),[...o(c),...o(c+h).reverse()])}n.line(n.blend([Et(t,0),t,t,Et(t,0)],[0,.1],[0,1.25]),.013,o(-.03)),n.poly(e,[[.34,1.255],[-.2,1.255],[-.225,1.285],[.315,1.285]])},marks:({a:n,b:e})=>[{at:"hood",h:.4,tint:e},{at:"door",h:.32,tint:e},{at:"roof",h:.36,tint:e},{at:"tail",h:.2,tint:n}]},"team-vitality":{base:"#0b0f18",colors:["#fbe122","#0b0f18"],draw(n){let{a:e,b:t}=n.c;n.tail(t,.02,.25),n.hexes(.135,(i,s,r,o)=>{let a=(.62-i-s*.12)/1.7+(o-.5)*.35;a<.3||n.poly(o>.82?Se(e,"#ffffff",.45):e,r(.074*rn(1,.1+a)))}),n.poly(t,[[1.75,-.02],[1.2,-.02],[.3,.52],[-.35,1.4],[.05,1.4],[.62,.66],[1.75,.3]]),n.poly(e,[[1.75,-.02],[1.32,-.02],[.42,.53],[-.17,1.4],[-.02,1.4],[.55,.62],[1.75,.16]])},marks:({a:n,b:e})=>[{at:"hood",h:.34,ds:-.1,tint:n,edge:e},{at:"door",h:.33,ds:.02,tint:n,edge:e},{at:"roof",h:.38,tint:e,edge:"#fbe122"},{at:"tail",h:.2,tint:e,edge:"#fbe122"}]},"gentle-mates-alpine":{base:"#f8f1f5",colors:["#f5a3d0","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c;n.tail(i,.44,.3),n.inside([[.44,0],[.11,1.5],[-2,1.5],[-2,0]],()=>{for(let s of xe(30))n.line(Et(t,.34),.0045,[[-2,s*.047],[1,s*.047]]);n.poly(e,[[.48,-.02],[.48,.34],[-.2,.62],[-1.9,.72],[-1.9,.46],[-.42,.44],[.05,-.02]]),n.line(t,.012,[[.48,.38],[-.2,.66],[-1.9,.76]])}),n.slash(e,.52,.035,.33),lu(n,t,[-1.35,1.2],[-1.1,.72],[-.36,.72],.12,8),lu(n,e,[1.12,.1],[.98,.52],[.42,.44],.11,8)},marks:({b:n,ink:e})=>[{at:"hood",h:.4,tint:e,ds:.02},{at:"door",h:.32,ds:.02,tint:n},{at:"roof",h:.34,tint:e,ds:-.02},{at:"tail",h:.22,tint:n}]},"ninjas-in-pyjamas":{base:"#0b0f18",colors:["#c8f31d","#6b3fd4"],draw(n){let{a:e,b:t,ink:i}=n.c;n.tail(t,-.05,.5);let s=(r,o,a,l,c)=>{for(let h of xe(4)){let u=c+h*Tt/2,f=(d,m)=>[o+at(u+m)*l*d,a+Ke(u+m)*l*d];n.poly(r,[f(.24,-.5),f(.44,-.42),f(.72,-.2),f(1,.16),f(.66,.24),f(.44,.5),f(.34,.98),f(.2,.6)])}};for(let r of xe(4))n.orbit(i,.06,-.62,.78,.5+r*.15,.5+r*.15,r,.4,2.8);n.glow(i,.03,()=>s(e,-.62,.78,.66,.35)),n.dot(t,-.62,.78,.09),s(Et(i,.9),1.02,.5,.42,.9),s(e,1.02,.5,.3,.9);for(let[r,o]of[[.98,.62],[1.05,.95],[1.12,.5]])n.poly(e,Vt(.55,r,o,.03,-.04))},marks:({a:n,ink:e})=>[{at:"hood",h:.42,tint:n},{at:"door",h:.33,ds:.06,dt:.04,tint:n,edge:e},{at:"roof",h:.4,tint:n,edge:e},{at:"tail",h:.22,tint:n,edge:e}]},"geekay-esports":{base:"#14275f",colors:["#ffe600","#1f3f94","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c;for(let[s,r]of[[1,e],[.84,t],[.6,e],[.5,t]])n.poly(r,[[.74+.72*s,-.02],[.74+.72*s*.55,.62*s],[.72-.62*s,-.02]]);n.tail(t,-.62,.35);for(let[s,r,o]of[[.02,.2,e],[-.24,.13,i],[-.43,.075,e],[-.72,.04,e],[-.8,.02,i]])n.slash(o,s+.3,r,.75);n.tris(.2,(s,r,o,a)=>{r<-.85-o*.1&&a>.55&&n.poly(Et(e,a>.8?1:.4),s)})},marks:({b:n,c:e})=>[{at:"hood",h:.34,w:.46,ds:.1},{at:"door",h:.3,w:.46,ds:.1,edge:e},{at:"roof",h:.34,w:.46,edge:e},{at:"tail",h:.2,edge:n}]},"manchester-city-esports":{base:"#ffffff",colors:["#6cabdd","#ffffff","#1c2c5b"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l=1.05)=>{let c=h=>xe(30).map(u=>[o+h-l*u*.05+Ke(u*.62+o*3)*.045,u*.05]);n.poly(r,[...c(0),...c(-a).reverse()])};for(let r of[1.5,.62,-.26,-1.05]){s(i,r+.05,.52),s(e,r,.42);for(let o of xe(3))s(t,r-.09-o*.1,.028-o*.006)}},marks:()=>[{at:"hood",h:.44,edge:"#ffffff"},{at:"door",h:.36,dt:.02,edge:"#ffffff"},{at:"roof",h:.38,edge:"#ffffff"},{at:"tail",h:.24,edge:"#ffffff"}]},"team-heretics":{base:"#0b0f18",colors:["#c9a45c","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l)=>{let c=[[r+a,o]];for(let h of xe(9))c.push([r+a*at(h/8*Tt*.5)**.8,o-l*(.45+.55*Ke(h/8*Tt*.5)**1.3)]);return[...c,...c.slice(0,-1).map(([h,u])=>[2*r-h,u]).reverse()]};n.poly(i,[[.5,.62],[-.05,.5],[-2,.42],[-2,1.5],[.62,1.5]]),n.fade(i,-.35,-.95);for(let[r,o]of[.26,-.13,-.52,-.91,-1.3,-1.69].entries()){n.poly(e,s(o,1.42,.18,.92-zi(r-2)*.07));let a=s(o,1.42,.15,.85-zi(r-2)*.07);n.poly(i,a),r!==1&&n.inside(a,()=>n.tris(.13,(l,c,h,u)=>u>.45&&n.poly(Et(u>.85?t:e,.25+u*.55*(1.3-h)),l))),n.line(e,.012,[[o,.55],[o,1.42]])}for(let[r,o]of[[1,e],[.93,i],[.72,e],[.68,i]])n.blob(o,[[.36,-.3*r],[.36,.1*r],[.62,.42*r],[1.2,.46*r],[1.9,.3*r],[1.9,-.3*r]])},marks:()=>[{at:"hood",h:.4},{at:"door",h:.36},{at:"roof",h:.4},{at:"tail",h:.23}]},"all-gamers-global":{base:"#0b0f18",colors:["#e01b22","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l)=>n.poly(r,[[o,-.02],[o-.3,l*.45],[o-.36,l],[o-.27,l*1.12],[o-.4-a*.3,l*1.02],[o-.36-a,l*.45],[o-a*1.1,-.02]]);n.tail(i,-.3,.2);for(let r of xe(7))s(i,1.52-r*.42,.25,.5+r*.13),s(r%3===2?t:e,1.5-r*.42,r%3===2?.07:.17,.48+r*.13);for(let r of xe(4))n.poly(e,Vt(.35-r*.13,1.16+r*.05,1.5,.028,.03))},marks:({b:n,ink:e})=>[{at:"hood",h:.36,ds:-.02,tint:n,edge:e},{at:"door",h:.34,dt:.02,tint:n,edge:e},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.2,tint:n,edge:e}]},"nrg-esports":{base:"#ff5016",colors:["#ff5016","#ffffff"],draw(n){let{a:e,b:t}=n.c;n.poly("#111318",[[.42,-.05],[.5,.5],[1.95,.56],[1.95,1.5],[-2.2,1.5],[-2.2,-.05]]);let[s,r]=[n.blend(["#ff7a30",e],[0,0],[0,1.4]),n.blend(["#8f2207","#c93a0c"],[0,0],[0,1.4])],o=(a,l,c)=>[[a,-.05],[a-c,-.05],[l-c,1.5],[l,1.5]];n.poly(r,o(-.86,-.02,.32),o(-2.1,-1.28,.3)),n.poly(s,o(.62,-.02,.32),o(-.86,-1.28,.32));for(let[a,l]of[[.62,-.02],[-.86,-1.28]])n.line(t,.02,[[a,-.05],[l,1.5]]);n.line(t,.02,[[.47,.515],[1.95,.56]])},marks:({b:n})=>[{at:"hood",h:.22,w:.52,tint:"#111318"},{at:"door",h:.17,w:.42,tint:n,edge:"#111318"},{at:"roof",h:.2,w:.6,tint:n,edge:"#111318"},{at:"tail",h:.1,w:.3,tint:n}]},"spacestation-gaming":{base:"#0e1016",colors:["#f5a81c","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=.055;n.grid(s,s,(o,a,l,c)=>{let[h,u]=[ni(l,c),(.34-o-a*.16)/1.15];u+(h-.5)*.75>.42&&n.poly(ni(l,c,2)>.94?t:u>.42+ni(tc(l/3),tc(c/2),5)*.55?e:i,[[o-s*.52,a-s*.52],[o+s*.52,a-s*.52],[o+s*.52,a+s*.52],[o-s*.52,a+s*.52]])});let r=(o,a,l,c)=>{for(let[h,u]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]])n.poly(c,Vt(o+h*l+l/2,a+u*l-l/2,l,l))};for(let[o,a,l]of[[1.02,.42,.035],[.5,.5,.022],[1.3,.16,.025],[.42,.98,.03],[.94,.72,.022],[.2,.72,.018]])r(o,a,l,l>.03?e:t);n.poly(i,Vt(.38,.8,.72,.4)),n.poly(e,Vt(.38,.77,.72,.03),Vt(.38,1.2,.72,.03))},marks:({ink:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.35,ds:-.02,dt:-.03},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"gen-g-mobil1-racing":{base:"#f6f1e6",colors:["#c9a86a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l)=>n.line(r,l,[[o+.5*a,-.02],[o+.5*a,.5*a],[o-.05*a,.5*a],[o-.6*a,-.02]]);n.poly(i,[[.02,-.02],[.32,.6],[.32,1.5],[-2,1.5],[-2,-.02]]),n.inside([[.02,-.02],[.32,.6],[.32,1.5],[-2,1.5],[-2,-.02]],()=>{for(let r of xe(26))n.line(r%2?Et(t,.35):e,r%2?.005:.013,[[.4-r*.095,-.02],[.4-r*.095,1.5]])});for(let[r,o]of[[.92,.075],[1.2,.02]])s(e,.78,r,o);n.poly(e,[[.52,.72],[-.52,.72],[-.9,.99],[-.52,1.26],[.52,1.26]]),n.poly(i,[[.48,.755],[-.5,.755],[-.83,.99],[-.5,1.225],[.48,1.225]])},marks:({a:n,ink:e})=>[{at:"hood",h:.34,ds:.08,tint:e},{at:"door",h:.34,ds:-.06,dt:-.02,tint:n},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.22,tint:n,edge:e}]},"shopify-rebellion":{base:"#101a4d",colors:["#8fe04a","#1fb6c9","#2b4bd8"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=gn(3);n.field(s,(a,l)=>r(a*1.2,l*1.6)*.5-a*.55-l*.1,.12,.02);let o=(a,l)=>Tt+(r(a*1.1+4,l*1.5)-.5)*3.4;n.currents([i,t,Se(t,i,.4)],210,.045,.75,o,a=>rn(1,Vi(.05,.8-a*.7)),5),n.currents([e,Se(e,t,.35),e,"#ffffff"],120,.028,.6,o,a=>rn(1,Vi(.08,.55-a*.45)),8)},marks:({ink:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.38,edge:n},{at:"roof",h:.4,edge:n},{at:"tail",h:.24,edge:n}]},"faze-clan":{base:"#f4f5f7",colors:["#e4142c","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=[.95,.28,-.52,-2.2],r=n.rnd(9),o=[0,.055,-.03,.05],a=xe(13).map(c=>({y:c*.112,h:.03+r()*.07,from:1.75-r()*.9*(c%3),color:r()})),l=1.9;for(let[c,h]of s.entries())n.inside([[l,-.05],[l-.34,1.45],[h-.34,1.45],[h,-.05]],()=>{c>1&&n.fill(i);for(let f of a)c===0&&f.color<.45||n.poly(f.color>.86?t:c<2&&f.color>.6?i:e,Vt(f.from+.4,f.y+o[c],4,f.h*(c>1?1.25:1)))}),c<3&&n.slash(c===1?e:i,h+.012,.03,.34*.9),l=h},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.38,tint:e,edge:t},{at:"door",h:.38,ds:.02,tint:e,edge:t},{at:"roof",h:.36,tint:e,edge:n},{at:"tail",h:.2,tint:e,edge:t}]},"fut-esports-na":{base:"#8e0c1d",colors:["#d3122a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,[s,r]=[-.78,.7];for(let a of xe(22)){let l=a/22*Tt*2+.1,c=3,h=a%4===1?.085:.045;a%2&&n.poly(a%4===1?e:t,[[s,r],[s+at(l-h)*c,r+Ke(l-h)*c],[s+at(l+h)*c,r+Ke(l+h)*c]])}let o=(a,l,c,h)=>{n.star(i,a,l,c*1.14,5,.45,h);for(let u of xe(10)){let f=d=>[a+at(h+d*Tt/5)*c*(d%2?.42:1),l+Ke(h+d*Tt/5)*c*(d%2?.42:1)];n.poly(u%2?t:Se(t,e,.32),[[a,l],f(u),f(u+1)])}};o(s,r,.62,Tt),o(1.02,.5,.2,.5),o(.5,.36,.09,.2)},marks:({ink:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.38,ds:.12,edge:n},{at:"tail",h:.24,edge:n}]},m80:{base:"#c6f50a",colors:["#c6f50a","#00c853"],draw(n){let{a:e,b:t,ink:i}=n.c,s=n.rnd(12),[r,o]=[.1,1.05];for(let[a,l,c]of[[0,i,2.6],[1,t,1.7],[2,e,1.15]]){let h=[];for(let u of xe(56)){let[f,d]=[u/56*Tt*2,u%2?.3+a*.02:.55+s()*.45],m=.62+.38*at(f-Tt);h.push([r+at(f)*c*d*m,o+Ke(f)*c*d*(.72+m*.28)])}n.poly(l,h)}n.poly(i,Vt(.42,.78,.7,.5,0)),n.inside(Vt(.42,.78,.7,.5,0),()=>{for(let a of xe(16))n.poly(e,Vt(.6-a*.12,1.2,.06,.1,.08))});for(let a of xe(5))n.poly(a%2?t:i,Vt(1.7-a*.13,.3,.075,.34,.2))},marks:({a:n})=>[{at:"hood",h:.46},{at:"door",h:.33,ds:.03,dt:0},{at:"roof",h:.42,edge:n},{at:"tail",h:.24,edge:n}]},furia:{base:"#0b0f18",colors:["#ffffff","#0b0f18","#c8a24a"],draw(n){let{a:e,b:t,c:i}=n.c;n.hexes(.17,(s,r,o,a)=>{let l=rn(1,(-s-.35-r*.1)*1.4);if(l<.12)return;let c=.062*(.7+l*.4);for(let h of xe(4))n.ring(a>.75?i:Et(e,.35+l*.4),c*.42,s,r,c,h*1.57+a*6,h*1.57+a*6+1.05)});for(let s of xe(4)){let[r,o]=[1.36-s*.05,.03+s*.17];n.hair(t,.13,[r-.3,o+.12],[r-.8,o+.15],[r-1.72+s*.1,o+.56]),n.hair(t,.13,[r-.3,o+.12],[r-.1,o+.08],[r+.24,o-.02]),n.hair(e,.082,[r-.3,o+.12],[r-.8,o+.15],[r-1.58+s*.1,o+.5]),n.hair(e,.082,[r-.3,o+.12],[r-.1,o+.08],[r+.14,o])}},marks:({a:n})=>[{at:"hood",h:.4,edge:n},{at:"door",h:.34,ds:.02,dt:.01,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.22,edge:n}]},mibr:{base:"#f2eee6",colors:["#f2eee6","#0b0f18","#c9a24a"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l)=>{let c=(h,u)=>xe(41).map(f=>[o+h-f*.0126+Ke(f*.42)*l+Ke(f*.84+.6)*l*.28*u,f*.0375-.02]);n.poly(r,[...c(0,1),...c(-a,-1).reverse()])};n.inside([[.42,-.05],[.3,1.5],[-2,1.5],[-2,-.05]],()=>{n.fill(t);for(let r of xe(10))s(e,.5-r*.24,.11,.055)}),s(t,.56,.1,.055),s(i,.61,.022,.055),s(i,1.36,.1,.05),s(t,1.22,.05,.05),n.poly(t,[[.36,.78],[-.36,.78],[-.44,1.2],[.3,1.2]]),n.poly(i,Vt(.36,.765,.72,.016),Vt(.3,1.2,.74,.016))},marks:({a:n,b:e})=>[{at:"hood",h:.24,w:.48,tint:e,edge:n},{at:"door",h:.2,w:.47,dt:-.01,tint:n},{at:"roof",h:.22,w:.6,tint:n,edge:e},{at:"tail",h:.16,w:.5,tint:n,edge:e}]},"team-falcons":{base:"#04452b",colors:["#00b86b","#ffffff","#c8a24a"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c;n.grid(.2,.2,(o,a)=>{if(!(o>.3-a*.2))for(let l of[0,Tt/4])n.line(Et(i,.8),.008,xe(5).map(c=>[o+at(l+c*Tt/2)*.105,a+Ke(l+c*Tt/2)*.105]))});let r=(o,a,l,c,h,u)=>n.poly(o,[[a,l],[a-c*.35,l-h*.55+u*.2],[a-c*.85,l-h*.2+u*.75],[a-c,l+h*.35+u],[a-c*.7,l+h*.6+u*.72],[a-c*.25,l+h*.5+u*.22]]);for(let[o,a,l,c,h]of[[0,7,.55,1.25,.15],[1,6,.72,.86,.13],[2,6,.92,.55,.11]])for(let u of xe(a)){let[f,d]=[l-u*.1,.3+o*.05+u*.125],[m,v]=[c*(1-u*.07),-.12+u*.045];r(s,f+.02,d+.012,m+.05,h+.045,v),r(o===2?t:o?Se(e,t,.22):e,f,d,m,h,v),n.line(Et(s,.35),.006,[[f-.05,d],[f-m*.8,d+v*.7+h*.15]])}n.poly(e,[[1.8,.14],[1.1,.24],[.55,.3],[1.1,.33],[1.8,.32]])},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.42,tint:e,edge:t},{at:"door",h:.36,ds:.03,tint:e,edge:t},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},"twisted-minds":{base:"#1fd6c8",colors:["#ff4d63","#1fd6c8"],draw(n){let{a:e,b:t,ink:i}=n.c,s=gn(8),r=gn(21),o=new Map,a=(h,u,f)=>{let d=Math.round(h*1e4)*1e5+Math.round(u*1e4),m=o.get(d)??f();return o.set(d,m),m},l=(h,u)=>a(h,u,()=>Ke(s(h*1.7,u*1.7)*34+r(h*3,u*3)*5)),c=(h,u)=>.52-h-u*.2+(r(h*2,u*2)-.5)*.5;n.field(i,c,0,.03),n.field(e,(h,u)=>h>.85?-1:rn(l(h,u)+.45,c(h,u)*9-.6),0,.021),n.field(t,(h,u)=>h>.55?-1:rn(-l(h,u)-.78,c(h,u)*9-3),0,.021);for(let[h,u]of[[e,0],["#ffffff",.11]])n.line(h,.045,xe(18).map(f=>[1.62-f*.075,.42+Ke(f*.75+u*28)*.075]),!0,"round")},marks:({a:n,ink:e})=>[{at:"hood",h:.4,edge:"#ffffff"},{at:"door",h:.33,w:.46,edge:e,dt:.01},{at:"roof",h:.4,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},pwr:{base:"#3a3f49",colors:["#ffe81a","#0b0f18"],draw(n){let{a:e,b:t}=n.c;for(let i of xe(9)){let s=.2-i*.25;n.slash(t,s+.02,.17+i*.008,-.42),n.slash(e,s,.115+i*.012,-.42)}for(let[i,s,r]of[[[1.62,.12],[.2,.5],.13],[[.72,.62],[-1.5,1.05],.13],[[.35,1.28],[-1.7,.72],.06]])cu(n,t,[i[0]+.07,i[1]-.01],[s[0]-.13,s[1]+.01],r*1.55),cu(n,e,i,s,r)},marks:({a:n,b:e})=>[{at:"hood",h:.24,w:.5,ds:.02,tint:n,edge:e},{at:"door",h:.22,w:.47,dt:-.03,tint:e,edge:n},{at:"roof",h:.24,w:.6,tint:e,edge:n},{at:"tail",h:.16,w:.5,tint:e,edge:n}]},wildcard:{base:"#f6f2ea",colors:["#e0122a","#14224f","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[.27,.17];n.grid(s,r,(a,l,c,h)=>{for(let u of[0,1]){let[f,d]=[a+u*s/2,l+u*r/2],m=(.7-f-d*.25)/1.3;if(ni(c,h,u)>m*1.5)continue;let v=u?1:.98;n.poly(u?e:t,[[f-s/2*v,d],[f,d-r/2*v],[f+s/2*v,d],[f,d+r/2*v]]),!u&&ni(c,h,7)>.72&&n.dot(i,f,d,.017)}});let o=(a,l,c,h)=>{n.poly(a,[[l+h*1.05,c],[l+h*.2,c-h*.78],[l-h*.1,c-h*.8],[l+h*.1,c],[l-h*.1,c+h*.8],[l+h*.2,c+h*.78]]),n.dot(a,l-h*.12,c-h*.42,h*.42),n.dot(a,l-h*.12,c+h*.42,h*.42),n.poly(a,[[l+h*.2,c],[l-h*.95,c-h*.34],[l-h*.95,c+h*.34]])};o(t,1,.52,.17),o(i,1,.52,.12),o(t,-.72,.66,.3),o(i,-.72,.66,.23),o(e,-.72,.66,.1)},marks:({a:n,c:e})=>[{at:"hood",h:.4,edge:e},{at:"door",h:.36,edge:e},{at:"roof",h:.4,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},"wolves-esports":{base:"#fdb913",colors:["#fdb913","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(14);for(let r of xe(17))for(let o of xe(15)){let[a,l]=[-1.75+r*.135+o%2*.06,o*.1+(s()-.5)*.05],c=r/16+(s()-.5)*.18,h=.26+s()*.16;c>.86||n.hair(c<.34?s()>.86?i:t:c<.66?s()>.75?t:Se(e,i,.4):Se(e,t,.22+s()*.2),.115*(c>.66?.62:1),[a+h*.4,l-.01],[a,l-.03],[a-h*.75,l+.055])}n.poly(t,[[1.18,.12],[.86,.5],[.56,.62],[.76,.34]]),n.poly(i,[[1.05,.21],[.86,.43],[.7,.49],[.82,.33]])},marks:({a:n,b:e})=>[{at:"hood",h:.3,ds:-.17,edge:n},{at:"door",h:.35,edge:n},{at:"roof",h:.36,edge:n},{at:"tail",h:.22,edge:e}]},"team-bds":{base:"#0e0b16",colors:["#ff0a78","#ffffff","#19c3f0"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c,[r,o,a]=[.17,.115,.05],l=[n.logo("door"),n.logo("roof")],c=(h,u,f,d=0)=>{let[m,v]=[r/2*f,o/2*f];return[[h+m-d,u-v-a*f+d],[h+m-d,u+v-a*f+d],[h-m-d,u+v+a*f+d],[h-m-d,u-v+a*f+d]]};n.grid(r,o,(h,u,f,d)=>{let m=u+(f&1?o/2:0),v=ni(f,d),g=(h+1.5+m*.12)/2.05+(v-.5)*.34;if(h>.5||g<.1||l.some(([M,x])=>zi(h-M)<.25&&zi(m-x)<.2))return;let p=rn(.92,.2+g*.85),b=v>.93?i:v>.86?t:Se(e,"#7a0a5e",Vi(0,.55-g)*1.1);for(let M of[.03,.02,.01])n.poly(Se(b,s,.62),c(h,m,p,M));n.poly(b,c(h,m,p))}),n.nose(s,.475,.05),n.nose(e,.5,.05),n.nose(t,1.5,.3),n.nose(i,1.58,.3),n.poly(s,[[1.95,.52],[.85,.52],[.62,.66],[1.95,.66]]),n.poly(t,[[1.95,.505],[.86,.505],[.84,.52],[1.95,.52]])},marks:({b:n,ink:e})=>[{at:"hood",h:.4,tint:n},{at:"door",h:.3,tint:n,edge:e},{at:"roof",h:.36,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"g2-esports":{base:"#f4f5f7",colors:["#e8321c","#ffffff"],draw(n){let{a:e,ink:t}=n.c,[i,s]=[.24,.2],r=[[.34,-.05],[.44,.58],[1.95,.6],[1.95,1.5],[-2.2,1.5],[-2.2,-.05]];n.poly(t,r),n.inside(r,()=>{for(let o=7;o>=0;o--)for(let a of xe(18)){let[l,c]=[1.9-a*i-o%2*.12,o*s-.02],h=[[l,c],[l-i,c],[l-i,c+s*.9],[l-i*.86,c+s*1.12],[l-i*.14,c+s*1.12],[l,c+s*.9]];if(n.poly(n.blend(o%4===3?["#f7f8fa","#c9ced8"]:["#343b4a","#12161f"],[0,c],[0,c+s*1.1]),h),n.line(t,.016,[...h,h[0]]),o%2)for(let u of[.38,.62])n.line(e,.022,[[l-i*u,c+s*.3],[l-i*u,c+s*.72]])}}),n.line(t,.075,[[.36,-.05],[.46,.58],[1.95,.6]]),n.line(e,.045,[[.36,-.05],[.46,.58],[1.95,.6]]),n.nose(e,1.55,.25)},marks:({b:n,ink:e})=>[{at:"hood",h:.42,tint:e},{at:"door",h:.32,tint:n,edge:e},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.2,tint:n,edge:e}]},dignitas:{base:"#0b0f18",colors:["#21e6e6","#ff5fa2","#ffffff"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=gn(5),o=.16,a=(l,c)=>[l+(r(l*1.6,c*1.6)-.5)*.55,c+(r(l*1.6+7,c*1.6+3)-.5)*.5];n.grid(o,o,(l,c,h,u)=>{if(l>.42-c*.15)return;let f=o/2,d=[[l-f,c-f],[l,c-f],[l+f,c-f],[l+f,c],[l+f,c+f],[l,c+f],[l-f,c+f],[l-f,c]].map(([m,v])=>a(m,v));n.poly(h+u&1?s:Se(t,e,rn(1,Vi(0,(.5-l)/1.6))),d)});for(let[l,c,h]of[[1.05,.48,.1],[.72,.52,.06],[-.78,.72,.21]])for(let[u,f]of[[s,.09],[l<0?i:e,.048]]){let d=h>.2?1.7:1;n.line(u,f*d,[[l-h,c-h],[l+h,c+h]],!1,"square"),n.line(u,f*d,[[l-h,c+h],[l+h,c-h]],!1,"square")}n.poly(t,Vt(1.8,.15,.62,.035,.05),Vt(1.8,.21,.42,.02,.05))},marks:({c:n})=>[{at:"hood",h:.42,ds:.02},{at:"door",h:.37,edge:n},{at:"roof",h:.4,edge:n},{at:"tail",h:.24,edge:n}]},cloud9:{base:"#ffffff",colors:["#00aeef","#ffffff","#0a2f6b"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l,c)=>{let h=n.rnd(l),u=xe(14).map(f=>{let d=-.1+f*.125;return{s:o-a*d+(h()-.5)*.09,y:d,q:c*(.62+h()*.62)}});for(let[f,d]of[[.022,Se(r,i,.3)],[0,r]]){for(let m of u)n.dot(d,m.s+f,m.y+f*.6,m.q);n.poly(d,[...u.map(m=>[m.s+f,m.y]),[-2.3,1.6],[-2.3,-.1]])}};s("#d5f1fd",.42,-.3,3,.16),s("#8edbf9",.12,-.12,8,.15),s(e,-.3,.05,14,.15),s("#0a7fd0",-.72,.1,21,.14),s(i,-1.08,.12,27,.12),n.nose(e,1.5,.3),n.nose(t,1.56,.3),n.nose(i,1.6,.3)},marks:({a:n,b:e,c:t})=>[{at:"hood",h:.38,w:.52,tint:n},{at:"door",h:.28,w:.42,tint:e,edge:t},{at:"roof",h:.34,tint:e,edge:t},{at:"tail",h:.2,tint:e}]},tsm:{base:"#e9ebee",colors:["#ffffff","#0b0f18","#e5202e"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[-.42,.72],o=[[[2,-.1],[-.04,-.1],[-.04,1.5],[2,1.5]],[[-.2,-.1],[-.62,-.1],[-.62,1.5],[-.2,1.5]],[[-.78,-.1],[-2.2,-.1],[-2.2,1.5],[-.78,1.5]]];for(let[a,l]of o.entries())n.inside(l,()=>{a&&n.dot(t,s,r,a>1?3:.62);for(let c of xe(8)){let h=.42+c*.2+(a===1?.1:0);a===0&&c>5||n.ring(c===2?i:a?e:t,c%2?.028:.085,s,r,h)}})},marks:({a:n,b:e})=>[{at:"hood",h:.4,tint:n,edge:e},{at:"door",h:.36,tint:n,edge:e},{at:"roof",h:.4,tint:n,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},"team-secret":{base:"#0e1015",colors:["#ffffff","#0e1015","#2a2f3a"],draw(n){let{a:e,c:t}=n.c;for(let i of xe(9))n.line(t,.012,Pn([1.9,.3+i*.13],[.7,.2+i*.14],[-.4,.05+i*.16],[-2,.5+i*.045]));n.ribbon(e,.13,Pn([1.5,.5],[.7,.52],[-.3,.42],[-1.75,.82])),n.ribbon(e,.075,Pn([.7,1.24],[.1,1.38],[-.5,1.24],[-1.75,.86])),n.ribbon(e,.055,Pn([1.45,.05],[1.1,.34],[.7,.42],[.2,.36])),n.ribbon(e,.05,Pn([.36,.26],[-.1,.3],[-.6,.26],[-1.5,.06]))},marks:({a:n,b:e})=>[{at:"hood",h:.3,w:.52,tint:n},{at:"door",h:.24,w:.42,tint:n,edge:e},{at:"roof",h:.28,w:.5,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"complexity-gaming":{base:"#0f5cff",colors:["#0f5cff","#ffffff","#0a1a44"],draw(n){let{a:e,b:t,c:i}=n.c;n.tail(n.blend([i,"#0d2a78"],[.3,0],[-1.6,.4]),.3),n.slash(t,.335,.035,0);let s=(o,a,l,c)=>n.line(c,l,xe(11).map(h=>{let[u,f]=[h*Tt/5,h%2?a*.45:a];return[o+at(u)*f,Ke(u)*f]}));for(let[o,a]of[.42,.56,.72].entries())s(n.logo("hood")[0],a,.03-o*.007,o===1?Se(e,i,.45):Se(e,t,.55-o*.12));let r=[[-.17,.045,t,.12],[-.1,.05,e,.02],[-.015,.06,t,-.1],[.07,.05,e,.02],[.14,.045,t,.12]];for(let[o,a,l,c]of r){let h=-.28-c,u=.86+o;n.poly(l,[[h,u+a/2],[h-.12,u],[h-.02,u+a],[-2.2,u+a-.3],[-2.2,u-.3],[h-.12,u]])}n.poly(t,[[.16,.2],[-.02,.235],[-2,.235],[-2,.2]]),n.poly(e,[[.1,.265],[-.08,.31],[-2,.31],[-2,.265]]),n.poly(t,[[.3,1.24],[-2.2,1.24],[-2.2,1.27],[.29,1.27]])},marks:({b:n,c:e})=>[{at:"hood",h:.4,tint:n,edge:e},{at:"door",h:.32,tint:n},{at:"roof",h:.34,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"oxygen-esports":{base:"#f6f9f7",colors:["#12a84a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(a,l,c,h,u)=>{let f=l-h,d=Math.exp(-(((a-c)/(u*1.5))**2));return h+f/2+(f<0?-1:1)*Math.sqrt(f*f/4+u*u*d)},r=Pn([.02,-.05],[-.25,.4],[-.75,.8],[-.3,1.5]);n.poly(n.blend([e,"#0a7a38","#064d26"],[-.2,0],[-1.6,.5]),[...r,[-2.2,1.5],[-2.2,-.05]]);let o=(a,l)=>n.inside(l,()=>{for(let c of xe(22)){let h=.03+c*.064,u=xe(75).map(f=>{let d=1.9-f*.055;return[d,h<.5?s(d,s(d,h,...n.logo("roof"),.17),n.logo("hood")[0],0,.22):s(d,h,...n.logo("door"),.19)]});n.line(a,c%4===1?.026:.011,u)}});o(n.blend(["#8fe0ac",e],[1.8,0],[0,0]),[...r,[2,1.5],[2,-.05]]),o(n.blend([t,"#7fe0a0",e],[-.1,0],[-1.9,0]),[...r,[-2.2,1.5],[-2.2,-.05]]),n.poly(i,[[2,1.27],[-2.2,1.27],[-2.2,1.5],[2,1.5]])},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.3,w:.48,tint:t,edge:e},{at:"door",h:.26,w:.42,tint:t,edge:e},{at:"roof",h:.26,w:.5,tint:t,edge:e},{at:"tail",h:.2,w:.4,tint:e,edge:n}]},"moist-esports":{base:"#f3f8fb",colors:["#12a4ec","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=n.rnd(22),r=xe(24).map(a=>({s:1.5-a*.143,l:.035+s()*.035,y:(a%2?.78:1.02)+(s()-.5)*.42})).map(a=>zi(a.s-.03)<.27?{...a,y:.72}:a),o=(a,l)=>{n.poly(a,[[.36+l,-.05],[.42+l,.3],[.5+l,.56+l],[-2,.62+l],[-2,-.05]]);for(let c of r)c.s>.62||(n.line(a,(c.l+l)*2,[[c.s,.4],[c.s,c.y]],!1,"round"),n.blob(a,[[c.s-c.l*3.2-l,.55],[c.s,.72+l],[c.s+c.l*3.2+l,.55]]),n.dot(a,c.s,c.y,c.l*1.35+l))};o(i,.022),o(e,0);for(let a of r)a.s<=.62&&n.line(Et(t,.85),a.l*.4,[[a.s+a.l*.4,a.y-.2],[a.s+a.l*.45,a.y-.01]],!1,"round");for(let a of xe(38)){let[l,c,h]=[1.7-s()*1.5,s()*1.25,.012+s()*.034];c<.34&&l<1.05||(n.dot(i,l,c,h+.008),n.dot(e,l,c,h),a%2&&n.dot(t,l+h*.3,c-h*.3,h*.3))}},marks:({b:n})=>[{at:"hood",h:.26,w:.54,edge:n},{at:"door",h:.22,w:.47,edge:n,dt:.02},{at:"roof",h:.24,w:.62,edge:n},{at:"tail",h:.16,w:.5,edge:n}]},version1:{base:"#f1ecfb",colors:["#7a35e8","#ffffff"],draw(n){let{a:e,b:t}=n.c,i="#1e0d44",s=n.logo("roof")[0]-.24;n.tail(i,rn(-.42,s),.2);let r=(o,a,l,c,h,u)=>{let f=(m,v)=>[o+at(h)*m*l-Ke(h)*v*c,a+Ke(h)*m*l+at(h)*v*c],d=Se(e,i,u);n.poly(i,[f(0,-.56),f(.78,-.56),f(1.03,.02),f(.72,.56),f(0,.56)]),n.poly(Se(d,t,.55-u*.55),[f(0,-.5),f(.78,-.5),f(1,0),f(.7,-.16),f(0,-.16)]),n.poly(d,[f(0,-.16),f(.7,-.16),f(1,0),f(.68,.22),f(0,.22)]),n.poly(Se(d,i,.45),[f(0,.22),f(.68,.22),f(1,0),f(.72,.5),f(0,.5)])};for(let[o,a,l,c,h,u]of[[-1.9,.02,1.9+rn(-.3,s),.36,0,.72],[-1.9,.3,1.8+rn(-.15,s),.2,-.05,.3],[-1.9,.62,2.35,.17,-.03,.25],[-1.8,1.32,2.1,.17,0,.3],[-1.8,1.05,1.45,.24,-.02,0],[-1.8,.5,1.2,.2,.1,.35],[-1.7,1.2,1.12,.17,.05,.45],[-1.7,.78,1,.24,-.04,.15],[-1.7,.24,.8,.16,.02,.55]])r(o,a,l,c,h,u);n.poly(e,[[1.95,.4],[1.1,.44],[.62,.56],[1.1,.53],[1.95,.52]]),n.nose(i,1.52,.3)},marks:({a:n,b:e})=>[{at:"hood",h:.36,tint:n},{at:"door",h:.29,tint:n,edge:"#f1ecfb"},{at:"roof",h:.32,tint:n},{at:"tail",h:.2,tint:e}]},"team-liquid":{base:"#f3f6fa",colors:["#0a2a5c","#ffffff","#9fd0f5"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[.55,1.5];for(let[o,a]of xe(15).entries()){let l=Tt+.02+a*.105,[c,h]=[1.7+a%3*.28,.042],u=[s+at(l+.05)*c,r+Ke(l+.05)*c],f=m=>[s+at(l+m)*c*.62,r+Ke(l+m)*c*.62],d=m=>[s+at(l+m)*.42,r+Ke(l+m)*.42];n.poly(o%5===2?i:o%5===4?t:e,[d(-h*.7),f(-h*1.15),u,f(h*1.05),d(h*.7)])}n.poly(e,[[2,-.02],[1.28,-.02],[.7,.52],[1.2,.52],[2,.34]]),n.line(i,.02,[[1.24,-.02],[.63,.55]]),n.poly(e,[[.5,1.5],[.5,1.16],[-2,1.24],[-2,1.5]]),n.poly(i,[[.5,1.145],[.5,1.125],[-2,1.21],[-2,1.225]])},marks:({b:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.37,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"endpoint-cex":{base:"#7434e4",colors:["#efe3cc","#7434e4","#241047"],draw(n){let{a:e,b:t,c:i}=n.c,s=o=>[[1.95,.47+o],[.62+o*.577,.47+o],[.52+o*.577,.643+o],[-.4+o*.577,.643+o],[-.6+o*.577,.99+o],[-2.2,.99+o]];n.poly(i,[...s(0),[-2.2,1.5],[1.95,1.5]]);let r=(o,a,l)=>xe(7).map(c=>[o+at(c*Tt/3)*l,a+Ke(c*Tt/3)*l]);for(let[o,a]of[[.52,.03],[.4,.014],[.28,.008]])n.line(Se(t,i,.45),a,r(-.92,.3,o));for(let[o,a,l]of[[-.055,e,.034],[0,"#ffffff",.034],[.055,Se(t,"#ffffff",.45),.034]])n.line(a,l,s(o));n.nose(i,1.5,.3),n.nose(e,1.57,.3)},marks:({a:n,c:e})=>[{at:"hood",h:.4,tint:n,edge:e},{at:"door",h:.31,tint:n},{at:"roof",h:.36,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"optic-gaming":{base:"#15181c",colors:["#8dc63f","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[.25,.1];n.inside([[.1,-.05],[-.2,1.5],[-2,1.5],[-2,-.05]],()=>n.fill(t)),n.grid(s,r,(o,a,l,c)=>{let h=o+(c&1?s/2:0),u=ni(l,c),f=(.75-h-a*.2)/1.1;if(u>f*1.35)return;let[d,m]=[s*.47,r*.42],v=Vi(0,.6-f)*(u-.3)*.16,g=[[h-d,a-m+v],[h+d,a-m-v],[h+d,a+m-v],[h-d,a+m+v]];n.poly(u<.035?i:Se(e,t,ni(l,c,4)*.42),g),n.poly(Et(i,.22),[g[0],g[1],[h+d,a-m-v+.012],[h-d,a-m+v+.012]])})},marks:({b:n,c:e})=>[{at:"hood",h:.34,w:.54,edge:e},{at:"door",h:.28,w:.47,edge:e},{at:"roof",h:.34,w:.56,edge:e},{at:"tail",h:.22,edge:n}]},rogue:{base:"#c3ced8",colors:["#2c9fe0","#0b2233","#ff9a2e"],draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(27),r=xe(15).map(a=>[.62-a*.18,a%2?.84+s()*.12:1.16+s()*.2]),o=[[.42,-.05],[.66,.42],...r,[-2.1,.9],[-2.1,-.05]];n.poly(e,o.map(([a,l],c)=>c>1&&c<17?[a+.01,l+.045]:c<2?[a+.045,l]:[a,l])),n.poly(t,o),n.inside(o,()=>{for(let a of xe(13)){let l=.45-a*.19;n.hair(a%3?Et(e,.75):e,.1+s()*.06,[l-.1,.02],[l-.02+s()*.1,.5],[l-.1+s()*.2,1.25])}});for(let[a,l,c,h]of[[1.18,.5,.5,.12],[.7,1.02,.46,-.08],[-.95,.7,.55,.1]]){let u=(f,d)=>[a+at(h)*f*c-Ke(h)*d,l+Ke(h)*f*c+at(h)*d];n.poly(t,[u(.62,0),u(.05,-.055),u(-.5,-.03),u(-.5,.03),u(.05,.055)]),n.poly(i,[u(.55,0),u(.06,-.036),u(.06,.036)]),n.poly(Se(i,"#ffffff",.55),[u(.55,0),u(.06,-.036),u(.06,0)]),n.poly(i,[u(.05,-.075),u(0,-.075),u(0,.075),u(.05,.075)]),n.poly(e,[u(-.02,-.018),u(-.42,-.018),u(-.42,.018),u(-.02,.018)])}},marks:()=>[{at:"hood",h:.42,edge:"#ffffff"},{at:"door",h:.36,dt:.03,edge:"#ffffff"},{at:"roof",h:.38,edge:"#ffffff"},{at:"tail",h:.24,edge:"#ffffff"}]},"ghost-gaming":{base:"#f5f8f9",colors:["#1fc4be","#ffffff"],draw(n){let{a:e,ink:t}=n.c,i=r=>xe(33).map(o=>[r-(o/32*1.55<.67?1.15:.3)*(o/32*1.55-.67)**2,o/32*1.55-.05]);n.poly(t,[...i(-.2),[-2.2,1.5],[-2.2,-.05]]);let s=-.2;for(let r of xe(12)){let o=.115*.82**r;s-=.035+r*.0085,n.poly(r%3===1?e:Se("#f5f8f9",t,rn(.9,r*.085)),[...i(s),...i(s-o).reverse()]),s-=o}n.poly(t,[[1.95,.52],[.9,.54],[.56,.64],[.95,.63],[1.95,.7]]),n.poly(e,[[1.95,.5],[.9,.52],[.7,.58],[.9,.54],[1.95,.52]]),n.nose(t,1.5,.3)},marks:({b:n,ink:e})=>[{at:"hood",h:.28,w:.52,tint:e},{at:"door",h:.22,w:.42,tint:e},{at:"roof",h:.26,w:.5,tint:e,edge:n},{at:"tail",h:.18,w:.4,tint:n}]},"evil-geniuses":{base:"#f5f7fb",colors:["#f7a823","#ffffff","#0f1c40"],draw(n){let{a:e,b:t,c:i}=n.c,s=[[.36,-.05],[.44,.5],[1.95,.55]];n.poly(i,[...s,[1.95,1.5],[-2.2,1.5],[-2.2,-.05]]);let r=o=>Se(i,"#9db8ff",o);n.inside([...s,[1.95,1.5],[-2.2,1.5],[-2.2,-.05]],()=>{for(let l of xe(22))n.line(r(l%4?.09:.2),.005,[[.4-l*.12,-.1],[.4-l*.12,1.5]]);for(let l of xe(13))n.line(r(l%4?.09:.2),.005,[[1.95,l*.12],[-2.2,l*.12]]);let[o,a]=[-.78,1.02];for(let[l,c,h]of[[.42,.02,.85],[.5,.007,.6],[.66,.012,.75],[.7,.005,.5],[.98,.007,.4]])n.ring(r(h),c,o,a,l);for(let l of xe(48)){let c=l*Tt/24,[h,u]=[l%4?.63:.58,.66];n.line(l%4?r(.6):e,l%4?.006:.016,[[o+at(c)*h,a+Ke(c)*h],[o+at(c)*u,a+Ke(c)*u]])}for(let l of[-.6,-1.571,-2.5])n.line(r(.6),.006,[[o,a],[o+at(l)*1.15,a+Ke(l)*1.15]])}),n.line(e,.045,s),n.nose(i,1.5,.3),n.nose(e,1.57,.3),n.poly(t,[[.4,1.26],[-2.2,1.26],[-2.2,1.29],[.4,1.29]])},marks:({b:n,c:e})=>[{at:"hood",h:.4,tint:e},{at:"door",h:.32,tint:n,edge:e},{at:"roof",h:.36,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"team-envy":{base:"#eef1f5",colors:["#2d7dff","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=(o,a,l,c,h)=>n.poly(o,[[a,c],[a-l,c],[a-l,h],[a,h]]),r=(o,a,l,c)=>n.poly(o,[[a,-.05],[a-l,-.05],[a-l-c,1.5],[a-c,1.5]]);r(t,.62,.62,1.15),r(e,.55,.12,1.15),r(i,.36,.022,1.15),s(t,-.62,.38,-.05,.86),s(e,-.68,.14,-.05,.86),s(t,-1.12,1,-.05,1.5);for(let o of xe(4))s(o===1?i:e,-1.18-o*.12,o===1?.018:.055,-.05,1.5);s(t,.4,.34,.98,1.5),r(t,1.78,.2,1.15),r(e,1.72,.055,1.15)},marks:({a:n,b:e,c:t})=>[{at:"hood",h:.42,tint:e,edge:t},{at:"door",h:.36,tint:t,edge:e},{at:"roof",h:.38,tint:t,edge:e},{at:"tail",h:.24,tint:n,edge:t}]},"psg-esports":{base:"#004170",colors:["#da291c","#004170","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c;n.poly(i,[[2,-.05],[-2,-.05],[-2,.27],[2,.27]]),n.poly(e,[[2,-.05],[-2,-.05],[-2,.22],[2,.22]]),n.inside([[.5,.6],[.2,1.5],[-2,1.5],[-2,.5],[-.4,.5]],()=>{n.fill(t);for(let s of xe(16)){let[r,o]=[.5-s*.16,.16];for(let[a,l]of[[.52,.3],[.82,.3],[1.12,.3]])n.line(Et(i,.7),.012,[[r,a],[r-o,a+l]]),n.line(Et(i,.7),.012,[[r,a+l],[r-o,a]]);n.line(Et(i,.4),.008,[[r,.4],[r,1.5]])}for(let s of[.52,.82,1.12])n.line(s===.82?e:i,s===.82?.045:.022,[[1,s],[-2,s]])}),n.line(e,.04,[[.52,.56],[.17,1.5]])},marks:({c:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.37,edge:n},{at:"roof",h:.4,edge:n},{at:"tail",h:.24,edge:n}]},"fc-barcelona":{base:"#004d98",colors:["#a50044","#004d98","#edbb00"],draw(n){let{a:e,b:t,c:i}=n.c;(()=>{for(let o of xe(20))n.slash(o%2?e:t,1.82-o*.2,.202,.16)})(),n.slash(i,.46,.035,.16);let r=(o,a)=>-.62-o-a*.1;n.tris(.15,(o,a,l,c)=>{if(r(a,l)<(c-.5)*.7)return;let h=.86,u=tc((.42-a-l*.12)/.2)%2?e:t;n.poly("#f3ead2",o),n.poly(c>.8?i:c>.55?Se(u,"#ffffff",.22):c<.1?"#2aa7a0":u,o.map(([f,d])=>[a+(f-a)*h,l+(d-l)*h]))})},marks:({c:n})=>[{at:"hood",h:.42,edge:"#ffffff"},{at:"door",h:.37,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"kru-esports":{base:"#fbf3f7",colors:["#ff1d8e","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=n.rnd(41);for(let r of xe(27)){let o=1.62-r*.125,a=.96-rn(.78,Vi(0,(.95-o)*.42))+(s()-.5)*.34;n.poly(i,[[o+.062,a-.075],[o-.062,a+.015],[o-.062,1.5],[o+.062,1.5]]),n.poly(r%6===4?t:e,[[o+.045,a-.03],[o-.045,a+.035],[o-.045,1.5],[o+.045,1.5]]);for(let l of xe(4))s()>.45&&n.poly(i,Vt(o+.05,a+.14+l*.17,.1,.022))}for(let[r,o,a]of[[1.16,.4,.06],[.98,.45,.06],[-.6,.12,.09],[-.86,.12,.09]])n.poly(e,[[r+a,o],[r,o-a],[r-a,o],[r,o+a]]);n.slash(e,1.46,.07,.1),n.slash(i,1.35,.02,.1),n.poly(i,Vt(.36,.78,.72,.42))},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.4,edge:e},{at:"door",h:.33,dt:-.02,tint:n},{at:"roof",h:.38,edge:t},{at:"tail",h:.24,tint:e,edge:t}]},elevate:{base:"#dfe4ea",colors:["#d8232a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l,c,h)=>{let u=n.rnd(o),f=xe(Math.ceil(3.9/c)).map(d=>{let m=1.9-d*c;return[m,a-l*Vi(0,1.2-m)-(d%2?.2:0)*(.6+u()*.8)]});if(n.poly(r,[...f,[-2.1,1.5],[1.9,1.5]]),h)for(let[d,[m,v]]of f.entries())d%2&&n.poly(h,[[m,v],[m+c*.4,v+.1],[m+c*.1,v+.07],[m-c*.08,v+.12],[m-c*.4,v+.09]])};s(Se(e,i,.35),3,.98,.36,.2,t),s(e,5,1.12,.26,.24,t),s(i,9,1.32,.15,.17);for(let r of[1.5,1.33])n.poly(e,[[r,-.02],[r-.12,-.02],[r-.32,.4],[r-.2,.4]])},marks:({b:n,ink:e})=>[{at:"hood",h:.38,edge:e},{at:"door",h:.34,dt:.02,edge:e},{at:"roof",h:.36,edge:e},{at:"tail",h:.22,edge:n}]},"pioneers-oce":{base:"#f4f0e4",colors:["#b9a03f","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=gn(11),r=(a,l)=>Tt+Ke(a*2.6+l*1.6)*.42+(s(a,l*2)-.5)*.5;n.field(i,(a,l)=>.1-a-zi(l-.62)*.9+Ke(l*14)*.07,0,.016);let o=n.rnd(33);for(let a of xe(120)){let[l,c]=[.95-o()*2.3,.06+o()*1.24],h=[e,e,t,Se(e,i,.45),Se(e,t,.45)][a%5],u=[l,c],f=[];for(let d of xe(8)){let m=r(l,c);l+=at(m)*.09,c+=Ke(m)*.09,f.push([l,c])}n.hair(h,.035+o()*.055,u,f[3],f[7])}},marks:({ink:n})=>[{at:"hood",h:.4,edge:n},{at:"door",h:.36,w:.46,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"ground-zero-gaming":{base:"#454b55",colors:["#8bdc2a","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[-.7,.72],o=n.rnd(52),a=xe(48).map(()=>o()),l=(c,h,u)=>n.poly(c,xe(48).map(f=>{let d=h+(a[f]-.5)*u*(f%2?1:.4);return[s+at(f*Tt/24)*d,r+Ke(f*Tt/24)*d]}));for(let[c,h]of[1.28,1.13,.97,.8,.62,.43].entries())l(c%2?t:e,h,.2);for(let c of xe(13)){let h=c*.4833+.2,u=(f,d)=>[s+at(h+d)*f,r+Ke(h+d)*f];n.poly(c%3?t:i,[u(.42,-.04),u(.9,.05),u(1.3+o()*.9,0),u(.92,-.01),u(.42,.06)])}l(t,.36,.08),n.ring(e,.03,s,r,.25);for(let c of xe(26)){let[h,u,f]=[1.6-o()*1.5,o()*1.3,.015+o()*.04];n.poly(o()>.5?e:t,[[h+f,u],[h,u-f*.8],[h-f*1.2,u+f*.2],[h-f*.1,u+f]])}},marks:({c:n,b:e})=>[{at:"hood",h:.44,edge:e},{at:"door",h:.36,ds:.03,edge:n},{at:"roof",h:.38,edge:e},{at:"tail",h:.24,edge:e}]},renegades:{base:"#e08a3c",colors:["#b5202a","#e08a3c","#f6e7cf"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c;n.poly(Se(e,s,.55),[[.02,-.05],[-.28,1.5],[-2.1,1.5],[-2.1,-.05]]);let[r,o]=[-.95,.86];for(let[l,c]of[[.62,e],[.48,Se(e,t,.55)],[.34,t]])n.dot(c,r,o,l);for(let l of xe(8))n.poly(Se(e,s,.55),Vt(.2,.84+l*.075,2.4,.012+l*.006));n.poly(s,[[-.2,1.18],[-.6,1.1],[-.75,1.14],[-1.2,1.02],[-1.35,1.1],[-2.1,.98],[-2.1,1.5],[-.3,1.5]]);let a=[[2,-.05],[.42,-.05],[.72,.36],[.46,.74],[.95,.72],[2,.6]];n.poly(s,a.map(([l,c])=>[l-.03,c+.02])),n.poly(e,a),n.inside(a,()=>{n.hexes(.15,(l,c,h,u)=>{let f=u*6;n.blob(i,[[l+at(f)*.05,c+Ke(f)*.05],[l+at(f+1.6)*.036,c+Ke(f+1.6)*.036],[l+at(f+2.9)*.034,c+Ke(f+2.9)*.034],[l+at(f+4.4)*.026,c+Ke(f+4.4)*.026]]),n.dot(e,l-at(f)*.004,c-Ke(f)*.004,.01);for(let d of xe(3))n.dot(i,l+at(f+2+d)*.062,c+Ke(f+2+d)*.062,.006)}),n.line(i,.018,[[.5,-.05],[.8,.36],[.56,.72]])})},marks:({c:n})=>[{at:"hood",h:.42,ds:.04,edge:n},{at:"door",h:.36,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"chiefs-esports-club":{base:"#eef3f8",colors:["#3f9be8","#ffffff","#0d2140"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l,c,h)=>n.poly(r,[[o,a],[o-c,a-l],[o-c-h,a-l],[o-h,a],[o-c-h,a+l],[o-c,a+l]]);n.tail(i,-.62,-.2);for(let r of xe(7)){let o=.72-r*.28;s(i,o+.03,.92,.5,.34,.24),s(r%3===1?t:e,o,.92,.47,.32,.13)}for(let[r,o]of[1.62,1.44,.3,.06,-.18,-.42].entries())s(i,o+.02,0,.44,.3,.15),s(r%2?t:e,o,0,.42,.29,.09)},marks:({b:n,c:e})=>[{at:"hood",h:.4,ds:-.04,edge:e},{at:"door",h:.37,edge:e},{at:"roof",h:.36,edge:e},{at:"tail",h:.24,edge:n}]},"gale-force-esports":{base:"#4cc4a4",colors:["#4cc4a4","#ffffff","#0b2433"],draw(n){let{a:e,b:t,c:i}=n.c,s=Pn([1.95,.5],[.8,.58],[.5,.34],[.2,-.05]);n.poly(i,[...s,[-2.2,-.05],[-2.2,1.5],[1.95,1.5]]);let r=[e,"#2a8f86",t,"#1c5f66","#8fe6cc","#2a8f86",e];for(let[o,a]of r.entries()){let l=o*.055;n.ribbon(a,.1-zi(o-2)*.012,Pn([1.25-o*.12,.6+l*.35],[.4,.56+l*.5],[-.35,.72+l*.7],[-2,-.08+o*.16]))}for(let[o,a]of[e,t,"#2a8f86"].entries())n.ribbon(a,.075-o*.012,Pn([.55-o*.16,1.2+o*.055],[0,1.36+o*.03],[-.6,1.3],[-1.95,.9+o*.17]));for(let[o,a]of[t,e,"#2a8f86"].entries())n.ribbon(a,.06-o*.012,Pn([.34-o*.1,.22+o*.07],[-.2,.34+o*.07],[-.7,.3+o*.03],[-1.6,.02+o*.05]));n.line(t,.016,s.map(([o,a])=>[o+.05,a-.02])),n.nose(i,1.52,.3)},marks:({b:n,c:e})=>[{at:"hood",h:.38,tint:n,edge:e},{at:"door",h:.3,w:.42,tint:n,edge:e},{at:"roof",h:.34,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"northern-gaming":{base:"#eaf3fc",colors:["#8fb9e8","#12264a","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(64);n.poly(t,[[.34,-.05],[.46,.5],[.06,1.5],[-2.1,1.5],[-2.1,-.05]]);for(let r of xe(64)){let o=r/64,[a,l]=[-1.75+o*2.6+(s()-.5)*.35,s()*1.4],c=(.27-o*.15)*(.7+s()*.6),h=s()*6,u=xe(5).map(f=>[a+at(h+f*1.2566+(s()-.5)*.6)*c,l+Ke(h+f*1.2566+(s()-.5)*.6)*c*.72]);n.poly(t,u.map(([f,d])=>[a+(f-a)*1.13,l+(d-l)*1.13])),n.poly(r%4===0?i:r%4===1?Se(e,t,.38):e,u),n.poly(Et(i,.5),[u[0],u[1],[a,l]])}for(let r of xe(9))n.hair(r%2?t:e,.05,[1.72-r*.03,.05+r*.065],[1.2,.1+r*.06+Ke(r)*.03],[.62+r%3*.12,.08+r*.066])},marks:({c:n})=>[{at:"hood",h:.38,edge:n},{at:"door",h:.34,w:.47,edge:n},{at:"roof",h:.36,edge:n},{at:"tail",h:.22,edge:n}]},"flipsid3-tactics":{base:"#d5dae0",colors:["#7ddc1f","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=.125;n.grid(s*1.5,s*1.732,(r,o,a,l)=>{let[c,h]=[r,o+(a&1?0:s*.866)],u=.55-c-h*.18,f=ni(a,l);if(u<(f-.3)*.8)return;let d=g=>[c+at(g*Tt/3)*s,h+Ke(g*Tt/3)*s],m=f>.5?3:0,v=f>.9?[i,Se(i,t,.35),t]:[e,Se(e,t,.5),t];for(let g of xe(3))n.poly(v[g],[[c,h],d(m+g*2),d(m+g*2+1),d(m+g*2+2)])}),n.poly(e,[[1.8,.22],[1.1,.34],[.72,.5],[1,.48],[1.12,.42],[1.8,.32]])},marks:({b:n,c:e})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.36,edge:e},{at:"roof",h:.38,edge:e},{at:"tail",h:.24,edge:n}]},ibuypower:{base:"#eceff3",colors:["#ffffff","#aab3c0","#14171d"],draw(n){let{a:e,b:t,c:i}=n.c,s=[[.36,-.05],[.4,.26],[.54,.36],[.58,.54],[1.95,.58]];n.poly(i,[...s,[1.95,1.5],[-2.2,1.5],[-2.2,-.05]]);let r=(c,h)=>n.blend(["#ffffff",t,"#5d6675"],[0,c],[0,h]),o=(c,h,u,f,d)=>[[c,h],[c-f,h],[c-f-d,u],[c-d,u]],[a,l]=[r(.56,1.2),r(.2,.5)];for(let c of xe(13)){let h=-.36-c*.115;n.poly(a,o(h,.56,1.2,.06-c*.002,.2)),n.poly(l,o(h+.02,.26,.48,.06-c*.002,.07))}n.line(t,.014,s.map(([c,h])=>[c-.055,h+.05])),n.poly(t,[[.34,1.25],[-2.2,1.25],[-2.2,1.28],[.33,1.28]]),n.poly(i,[[1.95,.24],[1.1,.24],[1,.31],[1.95,.31]]),n.nose(i,1.5,.2),n.nose(e,1.58,.2)},marks:({a:n,c:e})=>[{at:"hood",h:.32,w:.54,tint:e},{at:"door",h:.27,w:.42,tint:n},{at:"roof",h:.3,tint:n,edge:e},{at:"tail",h:.2,tint:n}]}};function To(n){let e=n.replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e.padEnd(6,"0").slice(0,6),i=parseInt(t,16);return[i>>16&255,i>>8&255,i&255]}function ii(n,e,t){let[i,s,r]=To(n),[o,a,l]=To(e),c=Math.round(i+(o-i)*t),h=Math.round(s+(a-s)*t),u=Math.round(r+(l-r)*t);return`rgb(${c}, ${h}, ${u})`}function U1(n,e){let[t,i,s]=To(n);return`rgba(${t}, ${i}, ${s}, ${e})`}function nt(n,e,t,i){let s=t*.012;n.save(),n.beginPath(),n.rect(e.u0*t-s,e.v0*t-s,(e.u1-e.u0)*t+s*2,(e.v1-e.v0)*t+s*2),n.clip(),i(),n.restore()}function We(n,e){if(!(e.length<3)){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath(),n.fill()}}function yi(n,e,t=!1){if(!(e.length<2)){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let i=1;i<e.length;i++)n.lineTo(e[i][0],e[i][1]);t&&n.closePath(),n.stroke()}}function N1(n,e,t,i){n.fillStyle=i,nt(n,Ne.top,e,()=>{for(let s of[-1,1]){let[r,o]=q(s*.032,Pe.zMin,e),[a,l]=q(s*.165,Pe.zMax,e);n.fillRect(Math.min(r,a),o,Math.abs(a-r),l-o);let[c]=q(s*.195,Pe.zMin,e),[h]=q(s*.222,Pe.zMax,e);n.fillRect(Math.min(c,h),o,Math.abs(h-c),l-o)}});for(let[s,r]of[[Ne.front,Lt],[Ne.rear,vt]])nt(n,s,e,()=>{for(let o of[-1,1]){let[a,l]=r(o*.032,Pe.yMax,e),[c,h]=r(o*.165,Pe.yMin,e);n.fillRect(Math.min(a,c),l,Math.abs(c-a),h-l)}});for(let s of["pos","neg"]){let r=s==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,r,e,()=>{let[o,a]=J(s,Pe.zMax,.255,e),[l,c]=J(s,Pe.zMin,.185,e);n.fillRect(Math.min(o,l),a,Math.abs(l-o),c-a);let[,h]=J(s,Pe.zMax,.282,e),[,u]=J(s,Pe.zMin,.268,e);n.fillRect(Math.min(o,l),h,Math.abs(l-o),u-h)})}}function F1(n,e,t,i){let s=ii(i,"#FFFFFF",.18);nt(n,Ne.top,e,()=>{n.strokeStyle=i,n.lineWidth=e*.011;for(let r of[-1,1])yi(n,[q(r*.245,1.09,e),q(r*.245,.3,e)]),yi(n,[q(r*.555,1.04,e),q(r*.555,-.98,e)]);n.fillStyle=i,We(n,[q(-.44,-.82,e),q(.44,-.82,e),q(.44,-1.06,e),q(-.44,-1.06,e)]),n.fillStyle=t,We(n,[q(-.36,-.86,e),q(.36,-.86,e),q(.36,-.92,e),q(-.36,-.92,e)])});for(let r of["pos","neg"]){let o=r==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,1.12,.245,e),J(r,-1.08,.275,e),J(r,-1.08,.08,e),J(r,1.12,.08,e)]),We(n,[J(r,1.12,.525,e),J(r,-1.08,.585,e),J(r,-1.08,.545,e),J(r,1.12,.495,e)]),n.fillStyle=s,We(n,[J(r,1.12,.492,e),J(r,-1.08,.542,e),J(r,-1.08,.528,e),J(r,1.12,.478,e)])})}nt(n,Ne.front,e,()=>{n.fillStyle=i;let[r,o]=Lt(-.62,.365,e),[a,l]=Lt(.62,.325,e);n.fillRect(r,o,a-r,l-o)}),nt(n,Ne.rear,e,()=>{n.fillStyle=i;let[r,o]=vt(.62,.36,e),[a,l]=vt(-.62,.28,e);n.fillRect(r,o,a-r,l-o)})}function O1(n,e,t,i){nt(n,Ne.top,e,()=>{let[,s]=q(0,Pe.zMin,e),[,r]=q(0,Pe.zMax,e),o=n.createLinearGradient(0,r,0,s);o.addColorStop(0,t),o.addColorStop(.32,t),o.addColorStop(.86,i),o.addColorStop(1,i),n.fillStyle=o,n.fillRect(0,0,e,e)});for(let s of["pos","neg"]){let r=s==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,r,e,()=>{let[o]=J(s,Pe.zMax,.5,e),[a]=J(s,Pe.zMin,.5,e),l=n.createLinearGradient(o,0,a,0);l.addColorStop(0,t),l.addColorStop(.32,t),l.addColorStop(.86,i),l.addColorStop(1,i),n.fillStyle=l,n.fillRect(0,0,e,e);let[,c]=J(s,0,.85,e),[,h]=J(s,0,.12,e),u=n.createLinearGradient(0,c,0,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.7,"rgba(0,0,0,0)"),u.addColorStop(1,U1(i,.45)),n.fillStyle=u,n.fillRect(0,0,e,e)})}nt(n,Ne.rear,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e)})}function B1(n,e,t,i){let s=ii(i,"#F4F2EA",.25);nt(n,Ne.top,e,()=>{n.fillStyle=i,We(n,[q(-.62,-1.14,e),q(.62,-1.14,e),q(.62,-.35,e),q(0,-.52,e),q(-.62,-.35,e)]);for(let r of[-1,1])We(n,[q(r*.34,1.12,e),q(r*.62,1.12,e),q(r*.62,.72,e),q(r*.44,.42,e),q(r*.34,.56,e)]),n.fillStyle=s,We(n,[q(r*.29,1.12,e),q(r*.325,1.12,e),q(r*.42,.44,e),q(r*.385,.48,e)]),n.fillStyle=i;n.fillStyle=s,We(n,[q(-.56,-.26,e),q(0,-.43,e),q(.56,-.26,e),q(.56,-.31,e),q(0,-.48,e),q(-.56,-.31,e)])});for(let r of["pos","neg"]){let o=r==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,-.26,.1,e),J(r,-1.14,.1,e),J(r,-1.14,.96,e),J(r,-.58,.96,e)]),n.fillStyle=s,We(n,[J(r,-.17,.1,e),J(r,-.22,.1,e),J(r,-.54,.96,e),J(r,-.49,.96,e)]),n.fillStyle=i,We(n,[J(r,1.14,.1,e),J(r,.36,.1,e),J(r,.52,.35,e),J(r,1.14,.38,e)]),We(n,[J(r,.4,.195,e),J(r,-.35,.195,e),J(r,-.35,.1,e),J(r,.4,.1,e)])})}nt(n,Ne.front,e,()=>{n.fillStyle=i;for(let r of[-1,1])We(n,[Lt(r*.34,.56,e),Lt(r*.62,.56,e),Lt(r*.62,.25,e),Lt(r*.42,.25,e)])}),nt(n,Ne.rear,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e),n.fillStyle=t;let[r,o]=vt(.42,.385,e),[a,l]=vt(-.42,.345,e);n.fillRect(r,o,a-r,l-o)})}function H1(n,e,t,i){let s=ii(t,"#FFFFFF",.35);nt(n,Ne.top,e,()=>{n.fillStyle=i,We(n,[q(-.65,-1.14,e),q(.65,-1.14,e),q(.65,.45,e),q(-.65,-.25,e)]),n.fillStyle=s,We(n,[q(-.65,-.17,e),q(.65,.53,e),q(.65,.46,e),q(-.65,-.24,e)])});for(let r of["pos","neg"]){let o=r==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,o,e,()=>{n.fillStyle=i;let a=r==="pos"?.32:-.18,l=r==="pos"?-.12:-.58;We(n,[J(r,l,.08,e),J(r,-1.14,.08,e),J(r,-1.14,.92,e),J(r,a,.92,e)]),n.fillStyle=s,We(n,[J(r,l+.07,.08,e),J(r,l,.08,e),J(r,a,.92,e),J(r,a+.07,.92,e)])})}nt(n,Ne.rear,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e)})}function k1(n,e,t,i){let[s,r,o]=To(i),l=(.299*s+.587*r+.114*o)/255<.28?ii(i,"#CBD5E1",.22):ii(i,"#FFFFFF",.26);nt(n,Ne.top,e,()=>{for(let[c,h]of[[l,0],[i,.042]]){n.fillStyle=c;for(let u of[-1,1])We(n,[q(u*0,1.14,e),q(u*.62,1.14,e),q(u*.6,.66+h,e),q(u*.45,.86+h,e),q(u*.36,.44+h*1.4,e),q(u*.22,.78+h,e),q(u*.08,.36+h*1.6,e),q(u*0,.74+h,e)])}});for(let c of["pos","neg"]){let h=c==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,h,e,()=>{for(let[u,f]of[[l,0],[i,.065]])n.fillStyle=u,We(n,[J(c,1.14,.56,e),J(c,1.14,.12,e),J(c,.32+f,.14,e),J(c,.52+f,.24,e),J(c,-.24+f*1.6,.24,e),J(c,.14+f,.34,e),J(c,-.42+f*1.8,.4,e),J(c,.18+f,.46,e),J(c,-.1+f*1.4,.54,e)])})}nt(n,Ne.front,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e)})}function z1(n,e,t,i){let s=ii(i,"#FFFFFF",.32),r=ii(t,"#000000",.28);nt(n,Ne.top,e,()=>{n.fillStyle=i,We(n,[q(-.64,-1.14,e),q(.18,-1.14,e),q(-.14,-.35,e),q(-.46,.34,e),q(-.64,.34,e)]);for(let o of[-1,1])n.fillStyle=i,We(n,[q(o*.3,1.14,e),q(o*.64,1.14,e),q(o*.64,.36,e),q(o*.46,.56,e),q(o*.48,.78,e),q(o*.34,.92,e)]),n.fillStyle=s,We(n,[q(o*.25,1.14,e),q(o*.285,1.14,e),q(o*.44,.52,e),q(o*.405,.55,e)]);n.fillStyle=s,We(n,[q(.24,-1.14,e),q(.32,-1.14,e),q(-.08,-.26,e),q(-.16,-.26,e)])});for(let o of["pos","neg"]){let a=o==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,a,e,()=>{n.fillStyle=r,We(n,[J(o,1.14,.08,e),J(o,-1.14,.08,e),J(o,-1.14,.44,e),J(o,.78,.16,e)]),n.fillStyle=i,We(n,[J(o,1.06,.14,e),J(o,.64,.36,e),J(o,.48,.25,e),J(o,.04,.48,e),J(o,-.14,.36,e),J(o,-.68,.68,e),J(o,-1.14,.58,e),J(o,-1.14,.24,e),J(o,-.58,.38,e),J(o,-.2,.18,e),J(o,.34,.14,e)]),n.strokeStyle=s,n.lineWidth=Math.max(2,e*.0085),yi(n,[J(o,1.1,.21,e),J(o,.65,.43,e),J(o,.48,.32,e),J(o,.04,.55,e),J(o,-.14,.43,e),J(o,-.68,.75,e),J(o,-1.14,.65,e)])})}nt(n,Ne.front,e,()=>{n.fillStyle=i,We(n,[Lt(-.65,.34,e),Lt(.18,.12,e),Lt(-.65,.02,e)])}),nt(n,Ne.rear,e,()=>{n.fillStyle=i,We(n,[vt(-.65,.94,e),vt(.24,.94,e),vt(-.22,.02,e),vt(-.65,.02,e)]),n.fillStyle=s,We(n,[vt(.24,.94,e),vt(.32,.94,e),vt(-.14,.02,e),vt(-.22,.02,e)])})}function V1(n,e,t,i){let s=ii(i,"#FFFFFF",.32);nt(n,Ne.top,e,()=>{for(let r of[-1,1])n.fillStyle=i,We(n,[q(r*.32,1.14,e),q(r*.56,1.14,e),q(r*.62,.68,e),q(r*.56,.14,e),q(r*.44,-.54,e),q(r*.62,-1.14,e),q(r*.34,-1.14,e),q(r*.28,-.52,e),q(r*.4,.14,e),q(r*.45,.68,e)]),n.strokeStyle=s,n.lineWidth=Math.max(2,e*.008),yi(n,[q(r*.26,1.14,e),q(r*.39,.68,e),q(r*.34,.14,e),q(r*.22,-.52,e),q(r*.28,-1.14,e)]);n.fillStyle=i,We(n,[q(-.42,-.82,e),q(0,-.94,e),q(.42,-.82,e),q(.42,-1.04,e),q(0,-1.14,e),q(-.42,-1.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,1.14,.46,e),J(r,.56,.34,e),J(r,.02,.26,e),J(r,-.48,.36,e),J(r,-1.14,.72,e),J(r,-1.14,.52,e),J(r,-.5,.2,e),J(r,.04,.13,e),J(r,.6,.21,e),J(r,1.14,.31,e)]),n.strokeStyle=s,n.lineWidth=Math.max(2,e*.0075),yi(n,[J(r,1.14,.51,e),J(r,.56,.39,e),J(r,.02,.31,e),J(r,-.48,.42,e),J(r,-1.14,.78,e)]),n.fillStyle=i,We(n,[J(r,1.14,.16,e),J(r,-1.14,.26,e),J(r,-1.14,.08,e),J(r,1.14,.08,e)])})}nt(n,Ne.front,e,()=>{n.fillStyle=i;let[r,o]=Lt(-.65,.44,e),[a,l]=Lt(.65,.33,e);n.fillRect(r,o,a-r,l-o),n.fillStyle=s;let[,c]=Lt(-.65,.48,e);n.fillRect(r,c,a-r,Math.max(2,o-c))}),nt(n,Ne.rear,e,()=>{n.fillStyle=i;let[r,o]=vt(.65,.56,e),[a,l]=vt(-.65,.36,e);n.fillRect(r,o,a-r,l-o),n.fillStyle=s;let[,c]=vt(.65,.61,e);n.fillRect(r,c,a-r,Math.max(2,o-c))})}function G1(n,e,t,i){let s=ii(i,"#FFFFFF",.28);nt(n,Ne.top,e,()=>{for(let r of[-1,1])n.fillStyle=i,We(n,[q(r*.04,1.14,e),q(r*.62,1.14,e),q(r*.62,.56,e),q(r*.4,.82,e),q(r*.52,.3,e),q(r*.32,.62,e),q(r*.24,.96,e)]),n.fillStyle=s,We(n,[q(r*.16,1.1,e),q(r*.36,.94,e),q(r*.44,.54,e),q(r*.33,.78,e)]),n.fillStyle=i,We(n,[q(r*.62,-.34,e),q(r*.62,-1.14,e),q(r*.12,-1.14,e),q(r*.34,-.76,e),q(r*.16,-.52,e),q(r*.42,-.58,e)]);n.fillStyle=i,We(n,[q(0,.34,e),q(.16,.04,e),q(0,-.26,e),q(-.16,.04,e)]),n.fillStyle=s,We(n,[q(0,.22,e),q(.075,.04,e),q(0,-.14,e),q(-.075,.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?Ne.sidePosX:Ne.sideNegX;nt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,-1.14,.68,e),J(r,-.18,.62,e),J(r,-.46,.46,e),J(r,.62,.34,e),J(r,.18,.24,e),J(r,.88,.14,e),J(r,-1.14,.1,e)]),n.fillStyle=s,We(n,[J(r,-.92,.56,e),J(r,-.44,.52,e),J(r,-.64,.42,e),J(r,.24,.32,e),J(r,-.12,.25,e),J(r,-.92,.3,e)]),n.fillStyle=i,We(n,[J(r,1.14,.54,e),J(r,.56,.52,e),J(r,.82,.4,e),J(r,.42,.36,e),J(r,1.14,.24,e)])})}nt(n,Ne.front,e,()=>{n.fillStyle=i,We(n,[Lt(-.62,.58,e),Lt(0,.26,e),Lt(.62,.58,e),Lt(.62,.34,e),Lt(0,.12,e),Lt(-.62,.34,e)])}),nt(n,Ne.rear,e,()=>{n.fillStyle=i,We(n,[vt(.62,.72,e),vt(0,.36,e),vt(-.62,.72,e),vt(-.62,.08,e),vt(.62,.08,e)]),n.fillStyle=s,We(n,[vt(.46,.56,e),vt(0,.28,e),vt(-.46,.56,e),vt(-.46,.46,e),vt(0,.18,e),vt(.46,.46,e)])})}var W1={clean:null,rocketdraft:B1,stripes:N1,hardline:F1,ombre:O1,esports_split:H1,flames:k1,dune_racer:z1,yorebands:V1,shisa:G1,...su};function nc(n,e,t=null){let i=n.getContext("2d");if(!i)return;let s=n.width;i.fillStyle=e.primary,i.fillRect(0,0,s,s),e.decal.startsWith("org:")?Kl(i,s,hu[e.decal.slice(4)],t,e.car):e.decal.startsWith("club:")?Kl(i,s,au(e.decal,e.club,e.secondary),t,e.car):W1[e.decal]?.(i,s,e.primary,e.secondary);let r=s*.0155,o=(a,l,c)=>{i.strokeStyle=l,i.lineWidth=c,i.beginPath();for(let h=a;h<s*2;h+=r)i.moveTo(h,0),i.lineTo(h+s,s);i.stroke()};o(-s,"rgba(255, 255, 255, 0.055)",Math.max(1.2,s*.0042)),o(-s+r*.5,"rgba(0, 0, 0, 0.04)",Math.max(1,s*.0022)),i.strokeStyle="rgba(0, 0, 0, 0.16)",i.lineWidth=Math.max(1.2,s*.0022),nt(i,Ne.top,s,()=>{yi(i,[q(-.46,1.05,s),q(-.46,.28,s),q(.46,.28,s),q(.46,1.05,s)])});for(let a of["pos","neg"])nt(i,a==="pos"?Ne.sidePosX:Ne.sideNegX,s,()=>{yi(i,[J(a,.31,.56,s),J(a,.31,.16,s)]),yi(i,[J(a,-.32,.58,s),J(a,-.32,.16,s)])})}var uu={shapes:{shield:"M32 4 L56 12 V32 C56 46 46 56 32 60 C18 56 8 46 8 32 V12 Z",hex:"M32 4 L54 17 V47 L32 60 L10 47 V17 Z",circle:"M32 6 A26 26 0 1 1 31.99 6 Z",diamond:"M32 4 L58 32 L32 60 L6 32 Z",wing:"M6 44 C14 20 34 8 58 10 C50 22 46 26 44 34 C36 34 24 38 6 44 Z M14 50 C26 44 36 42 46 40 C42 48 34 54 20 56 Z",bolt:"M36 4 L14 36 H28 L24 60 L50 26 H34 Z",star:"M32 4 L39 24 H60 L43 36 L49 58 L32 45 L15 58 L21 36 L4 24 H25 Z",flame:"M32 4 C40 16 50 22 50 38 A18 18 0 0 1 14 38 C14 28 20 24 22 16 C26 22 28 24 32 24 C30 16 30 10 32 4 Z",orbit:"M32 6 A26 26 0 1 1 31.99 6 Z M32 18 A14 14 0 1 0 32.01 18 Z",blade:"M20 4 L44 4 L54 32 L44 60 L20 60 L10 32 Z",crown:"M8 22 L20 32 L32 12 L44 32 L56 22 L52 48 H12 Z",wave:"M6 40 C14 28 22 28 30 36 C38 44 46 44 58 32 L58 48 C46 58 34 58 26 50 C18 42 12 44 6 52 Z",badge:"M14 6 H50 A6 6 0 0 1 56 12 V36 C56 49 46 57 32 60 C18 57 8 49 8 36 V12 A6 6 0 0 1 14 6 Z",banner:"M14 4 H50 V54 L32 45 L14 54 Z",heater:"M8 6 H56 V22 C56 40 46 53 32 60 C18 53 8 40 8 22 Z",notch:"M8 6 H22 L26 11 H38 L42 6 H56 V30 C56 46 45 56 32 60 C19 56 8 46 8 30 Z",squircle:"M32 5 C52 5 59 12 59 32 C59 52 52 59 32 59 C12 59 5 52 5 32 C5 12 12 5 32 5 Z",octagon:"M22 5 H42 L59 22 V42 L42 59 H22 L5 42 V22 Z",pentagon:"M32 4 L59 24 L49 59 H15 L5 24 Z",arch:"M8 59 V30 A24 24 0 0 1 56 30 V59 Z",triangular:"M5 7 H59 V20 L32 60 L5 20 Z",roundshield:"M9 12 Q32 0 55 12 V34 C55 49 45 59 32 60 C19 59 9 49 9 34 Z",tapered:"M12 5 H52 L49 33 Q46 52 32 61 Q18 52 15 33 Z",diamondshield:"M17 5 H47 L58 20 L50 44 L32 60 L14 44 L6 20 Z",laurel:"M10 7 Q20 11 32 5 Q44 11 54 7 L57 20 L53 29 L55 39 Q49 54 32 60 Q15 54 9 39 L11 29 L7 20 Z"},accents:{shield:"M32 10 L50 16 V31 C50 42 42 50 32 53 V10 Z",hex:"M32 10 L48 20 V44 L32 53 Z",circle:"M32 12 A20 20 0 0 1 52 32 L32 32 Z",diamond:"M32 12 L52 32 L32 52 Z",wing:"M24 30 C32 20 42 16 52 14 C46 22 44 26 42 32 C36 32 30 32 24 30 Z",bolt:"M33 10 L22 32 H30 L28 46 L41 28 H32 Z",star:"M32 14 L37 27 H50 L39 35 L43 49 L32 41 Z",flame:"M32 16 C36 24 42 28 42 38 A10 10 0 0 1 32 48 Z",orbit:"M46 14 A6 6 0 1 1 45.9 14 Z",blade:"M24 10 L40 10 L47 32 L40 54 L32 54 L40 32 Z",crown:"M32 20 L40 34 L48 27 L45 44 H32 Z",wave:"M6 48 C14 40 20 40 26 46 C34 52 44 52 58 42 L58 48 C46 58 34 58 26 50 C18 42 12 44 6 52 Z",badge:"M32 12 L50 12 V36 C50 46 43 52 32 55 Z",banner:"M32 10 L44 10 V45 L32 40 Z",heater:"M32 12 L50 12 V23 C50 37 43 48 32 54 Z",notch:"M32 15 H39 L42 12 H50 V30 C50 42 43 50 32 54 Z",squircle:"M32 11 C47 11 53 17 53 32 C53 47 47 53 32 53 Z",octagon:"M32 11 H40 L53 24 V40 L40 53 H32 Z",pentagon:"M32 11 L52 26 L45 53 H32 Z",arch:"M32 12 A18 18 0 0 1 50 30 V53 H32 Z",triangular:"M32 13 H52 V19 L32 49 Z",roundshield:"M32 11 Q43 11 49 16 V34 Q49 48 32 54 Z",tapered:"M32 11 H45 L43 32 Q41 46 32 53 Z",diamondshield:"M32 11 H44 L51 21 L45 41 L32 52 Z",laurel:"M32 12 Q42 17 49 14 L50 21 L47 29 L49 38 Q44 48 32 54 Z"},symbols:{"maltese-cross":["M23 17L32 22L41 17L37 29L49 25L44 34L49 43L37 39L41 51L32 46L23 51L27 39L15 43L20 34L15 25L27 29Z"],rocket:["M32 16.5 C36.6 20.8 38.6 26.2 38.6 32.4 L38.6 41 L25.4 41 L25.4 32.4 C25.4 26.2 27.4 20.8 32 16.5 Z M32 25.2 A3.4 3.4 0 1 1 31.99 25.2 Z M25.4 33.5 L18.6 44.5 L25.4 42.7 Z M38.6 33.5 L45.4 44.5 L38.6 42.7 Z M28.6 43.2 L32 49.5 L35.4 43.2 L32 45.1 Z"],wolf:["M18 17 L28 23 L36 23 L46 17 L43 36 L38 46 L32 51 L26 46 L21 36 Z M23 28 L29 31 L25 34 Z M41 28 L35 31 L39 34 Z M28 39 L36 39 L32 44 Z"],dragon:["M23.5 18.5 C29.8 18.7 34.2 21.8 36.2 26.2 L46.5 30.2 L38.2 32.6 L45 39.2 L35 36.8 L31.6 45.5 L28.8 37.8 L20.5 41 C19.6 35 21 29.8 25 27 C26.2 23.8 25.4 20.8 23.5 18.5 Z M31.2 27.6 L35.4 29.2 L31.6 31.4 Z"],phoenix:["M16 19.5 C24 22.5 29.2 29.5 30.2 40.5 C25 37.2 20.4 33 18.3 27.2 C17.2 24.4 16.3 22 16 19.5 Z M48 19.5 C40 22.5 34.8 29.5 33.8 40.5 C39 37.2 43.6 33 45.7 27.2 C46.8 24.4 47.7 22 48 19.5 Z M32 17.6 A3 3 0 1 1 31.99 17.6 Z","M32 23.5 C34.6 27.8 35.8 32 35.8 36.6 C35.8 41.6 34.4 45.4 32 49.5 C29.6 45.4 28.2 41.6 28.2 36.6 C28.2 32 29.4 27.8 32 23.5 Z"],blade:["M32 15 L35.4 21 L35.4 40.5 L28.6 40.5 L28.6 21 Z M23.4 40.5 L40.6 40.5 L40.6 43.6 L23.4 43.6 Z M30.2 43.6 L33.8 43.6 L33.8 47 L30.2 47 Z","M32 46.4 A2.2 2.2 0 1 1 31.99 46.4 Z"],crown:["M19.5 23 L26.5 31.5 L32 21.5 L37.5 31.5 L44.5 23 L42.4 39.5 L21.6 39.5 Z M21.6 41.7 L42.4 41.7 L42.4 45 L21.6 45 Z"],star:["M32 18.5 L35.4 28.3 L45.8 28.5 L37.5 34.8 L40.5 44.7 L32 38.8 L23.5 44.7 L26.5 34.8 L18.2 28.5 L28.6 28.3 Z"],bolt:["M35.5 15.5 L21.5 35.5 L29.7 35.5 L27 49.5 L42.5 28.8 L33.7 28.8 Z"],flame:["M32 16.5 C36.4 22.4 41.2 26.4 41.2 34.4 A9.2 9.2 0 0 1 22.8 34.4 C22.8 29.2 25.6 26 27.2 21.4 C29 24.6 30.4 26 32.4 26.6 C31.2 22.8 31.2 19.6 32 16.5 Z M32 30 C34 33 36 34.5 36 37.6 A4 4 0 0 1 28 37.6 C28 34.8 30.4 33.2 32 30 Z"],wave:["M17.5 42.5 C17.5 30.5 25.5 22.5 38 22.5 C34 25.6 32.2 28.8 32.8 32.8 C36.4 29.2 42.6 30 45.8 34 C41.6 33.4 38.8 35 37.6 38.8 C35 45.6 26.6 48.4 17.5 42.5 Z"],gear:["M29.1 18.3 L34.9 18.3 L35.2 22.7 L37.1 23.5 L40.4 20.6 L44.4 24.6 L41.5 27.9 L42.3 29.8 L46.7 30.1 L46.7 35.9 L42.3 36.2 L41.5 38.1 L44.4 41.4 L40.4 45.4 L37.1 42.5 L35.2 43.3 L34.9 47.7 L29.1 47.7 L28.8 43.3 L26.9 42.5 L23.6 45.4 L19.6 41.4 L22.5 38.1 L21.7 36.2 L17.3 35.9 L17.3 30.1 L21.7 29.8 L22.5 27.9 L19.6 24.6 L23.6 20.6 L26.9 23.5 L28.8 22.7 Z M32 28.4 A4.6 4.6 0 1 1 31.99 28.4 Z"],falcon:["M23.5 21 C33 17.5 41.5 21.5 44 29 L47.5 32.5 L43.2 33.6 C43.6 39.4 39.8 44.8 32.5 47.5 C35.2 43.2 35.8 39.4 33.6 36.2 C26.8 35.8 22.8 31.2 23.5 21 Z M34.6 24.4 A2 2 0 1 1 34.59 24.4 Z"],orb:["M32 22.5 A10.5 10.5 0 1 1 31.99 22.5 Z","M49.1 27.4 A18 6.2 -18 1 1 14.9 38.6 A18 6.2 -18 1 1 49.1 27.4 Z M45.9 28.5 A14.6 3.4 -18 1 1 18.1 37.5 A14.6 3.4 -18 1 1 45.9 28.5 Z"],arrow:["M32 15.5 L45 31 L37.6 31 L37.6 47 L26.4 47 L26.4 31 L19 31 Z"],lion:["M32 18.5 C36 18.5 38.2 20.6 41.6 21.2 C43.2 24.2 46.6 25.2 46.8 28.8 C48.8 31.4 48.8 36.6 46.8 39.2 C46.6 42.8 43.2 43.8 41.6 46.8 C38.2 47.4 36 49.5 32 49.5 C28 49.5 25.8 47.4 22.4 46.8 C20.8 43.8 17.4 42.8 17.2 39.2 C15.2 36.6 15.2 31.4 17.2 28.8 C17.4 25.2 20.8 24.2 22.4 21.2 C25.8 20.6 28 18.5 32 18.5 Z M32 25.5 A8.5 8.5 0 1 0 32.01 25.5 Z","M28.9 31 A1.9 1.9 0 1 1 28.89 31 Z M37 31 A1.9 1.9 0 1 1 36.99 31 Z M32 34.8 L28.4 38.2 C29.6 40.6 34.4 40.6 35.6 38.2 Z"],comet:["M38.2 31 A7.2 7.2 0 1 1 38.19 31 Z","M31.8 33.8 L14.5 22 L27.9 37.2 Z M35 29.8 L22.5 13.8 L31.7 32 Z M42.2 30 L38.8 14.5 L37.5 30.3 Z"],anchor:["M32 13.4 A4.6 4.6 0 1 1 31.99 13.4 Z M32 15.8 A2.2 2.2 0 1 0 32.01 15.8 Z","M30.4 22.4 L33.6 22.4 L33.6 44.5 L30.4 44.5 Z M24 26.8 L40 26.8 L40 29.8 L24 29.8 Z","M32 49.5 C24.6 49 19.6 44.6 18 37.6 L23 40.6 L22.2 34.8 C24.9 40 27.7 43 30.4 43.9 L33.6 43.9 C36.3 43 39.1 40 41.8 34.8 L41 40.6 L46 37.6 C44.4 44.6 39.4 49 32 49.5 Z"],car:["M11 39.5 C11 36.6 12.8 34.6 15.6 33.8 L23.4 28.2 C25.2 26.9 27.3 26.3 29.6 26.3 L38.4 26.3 C40.8 26.3 42.8 27.3 44.3 29.1 L47.2 32.6 L51.6 33.4 C54.2 33.9 55.8 35.9 55.8 38.4 L55.8 41 L11 41 Z M26.6 31.6 L30.6 28.8 L37.6 28.8 L40.6 32.4 Z","M21 36.4 A5.6 5.6 0 1 1 20.99 36.4 Z M21 39.8 A2.2 2.2 0 1 0 21.01 39.8 Z M46.4 36.4 A5.6 5.6 0 1 1 46.39 36.4 Z M46.4 39.8 A2.2 2.2 0 1 0 46.41 39.8 Z"],ball:["M32 20.5 A13.5 13.5 0 1 1 31.99 20.5 Z M32 23.2 A10.8 10.8 0 1 0 32.01 23.2 Z","M32 28.6 L37.2 32.4 L35.2 38.5 L28.8 38.5 L26.8 32.4 Z M31 23.2 H33 V29.3 H31 Z M36.7 31.5 L42.6 29.7 L43.2 31.6 L37.3 33.4 Z M34.9 37.5 L38.6 42.5 L37 43.7 L33.3 38.7 Z M29.1 37.5 L30.7 38.7 L27 43.7 L25.4 42.5 Z M27.3 31.5 L26.7 33.4 L20.8 31.6 L21.4 29.7 Z"],wheel:["M32 20.5 A13.5 13.5 0 1 1 31.99 20.5 Z M32 23.6 A10.4 10.4 0 1 0 32.01 23.6 Z","M22 32.6 H42 V35.4 H22 Z M35.79 43.36 L37.21 41.96 L28.21 24.64 L26.79 26.04 Z M25.79 41.96 L28.21 43.36 L38.21 26.04 L35.79 24.64 Z","M32 29.6 A4.4 4.4 0 1 1 31.99 29.6 Z"],trophy:["M23 18.5 H41 V27 C41 33 37.2 37 32 37 C26.8 37 23 33 23 27 Z M23 20.6 H19.2 C17 20.6 15.8 22.2 15.8 24.4 C15.8 27.9 18.9 30.2 23.2 30.6 V28 C20.4 27.6 18.6 26.4 18.6 24.6 C18.6 23.8 19 23.4 19.8 23.4 H23 Z M41 20.6 H44.8 C47 20.6 48.2 22.2 48.2 24.4 C48.2 27.9 45.1 30.2 40.8 30.6 V28 C43.6 27.6 45.4 26.4 45.4 24.6 C45.4 23.8 45 23.4 44.2 23.4 H41 Z","M30 36.4 H34 V43 H30 Z M23.5 43 H40.5 V47.6 H23.5 Z"],wings:["M30.6 30.2 C25.2 22.6 17.2 20.4 10.6 22 C13.6 23.8 14.8 25.8 15 27.8 C12.2 28.4 10.2 30 9.2 32.2 C13 32 15.2 33 16.4 34.4 C14.4 35.6 13.2 37.2 13.2 39.4 C19.2 37.4 26 36.4 30.6 38.4 Z M33.4 30.2 C38.8 22.6 46.8 20.4 53.4 22 C50.4 23.8 49.2 25.8 49 27.8 C51.8 28.4 53.8 30 54.8 32.2 C51 32 48.8 33 47.6 34.4 C49.6 35.6 50.8 37.2 50.8 39.4 C44.8 37.4 38 36.4 33.4 38.4 Z","M32 26.6 L35.2 33.4 L32 41.2 L28.8 33.4 Z"],peak:["M11.5 46.5 L25.5 25 L31.5 33 L38.5 21.5 L52.5 46.5 Z M38.5 21.5 L43 29 L40.2 27.6 L38 30.4 L35.6 28.2 L34.2 29 Z"],gem:["M21 26.5 L27 19 H37 L43 26.5 L32 47.5 Z M22.6 26.2 H41.4 L40.4 28 H23.6 Z M30 30 H34 L32 41 Z"],chevrons:["M20 26.5 L32 17.5 L44 26.5 V31.5 L32 22.5 L20 31.5 Z M20 35.5 L32 26.5 L44 35.5 V40.5 L32 31.5 L20 40.5 Z M20 44.5 L32 35.5 L44 44.5 V49.5 L32 40.5 L20 49.5 Z"],bull:["M21 25 C14 25 12 19 13 14 L20 19 L25 20 L32 18 L39 20 L44 19 L51 14 C52 19 50 25 43 25 L43 36 L38 46 L26 46 L21 36 Z M24 29 L29 31 L25 33 Z M40 29 L35 31 L39 33 Z M28 39 H36 V42 H28 Z"],jaguar:["M17 26 L18 17 L27 22 L32 20 L37 22 L46 17 L47 26 L45 37 L38 46 L32 49 L26 46 L19 37 Z M22 29 L29 31 L25 34 Z M42 29 L35 31 L39 34 Z M28 37 H36 L32 41 Z M25 42 L32 44 L39 42 L36 47 H28 Z","M23 24 L25 25 L24 27 L22 26 Z M39 24 L41 25 L40 27 L38 26 Z"],sunburst:["M32 13 L35 22 L41 17 L41 27 L50 26 L44 34 L51 40 L41 42 L42 51 L34 46 L28 54 L26 44 L17 47 L20 38 L12 34 L21 30 L17 22 L27 24 Z M32 27 A7 7 0 1 0 32.01 27 Z"],trident:["M32 13.5 L36.2 20.5 L33.6 20.5 L33.6 32 L30.4 32 L30.4 20.5 L27.8 20.5 Z M22.5 17.5 L26.3 23.8 L24.1 23.8 L24.1 32 L20.9 32 L20.9 23.8 L18.7 23.8 Z M41.5 17.5 L45.3 23.8 L43.1 23.8 L43.1 32 L39.9 32 L39.9 23.8 L37.7 23.8 Z M20.9 32 L43.1 32 L43.1 35 L20.9 35 Z M30.4 35 L33.6 35 L33.6 49.5 L30.4 49.5 Z"]},fit:{shield:{s:.82,cx:32,cy:31.5},hex:{s:.85,cx:32,cy:32.5},circle:{s:.8,cx:32,cy:32.5},diamond:{s:.76,cx:32,cy:32.5},wing:{s:.6,cx:31,cy:31},bolt:{s:.6,cx:32,cy:32},star:{s:.56,cx:32,cy:33.5},flame:{s:.66,cx:32,cy:38},orbit:{s:.6,cx:32,cy:32.5},blade:{s:.8,cx:32,cy:32.5},crown:{s:.62,cx:32,cy:34.5},wave:{s:.6,cx:32,cy:42},badge:{s:.82,cx:32,cy:31.5},banner:{s:.7,cx:32,cy:28.5},heater:{s:.8,cx:32,cy:29.5},notch:{s:.78,cx:32,cy:32.5},squircle:{s:.86,cx:32,cy:32.5},octagon:{s:.84,cx:32,cy:32.5},pentagon:{s:.78,cx:32,cy:35},arch:{s:.82,cx:32,cy:35},triangular:{s:.66,cx:32,cy:28},roundshield:{s:.82,cx:32,cy:32},tapered:{s:.73,cx:32,cy:29},diamondshield:{s:.77,cx:32,cy:30},laurel:{s:.79,cx:32,cy:32}},patterns:{stripes:"M24 -20 L-20 24 L-20 38 L38 -20 Z M50 -20 L-20 50 L-20 64 L64 -20 Z M76 -20 L-20 76 L-20 90 L90 -20 Z",split:"M-2 66 L66 -2 L66 66 Z",chevron:"M-4 34 L32 16 L68 34 L68 45 L32 27 L-4 45 Z M-4 56 L32 38 L68 56 L68 67 L32 49 L-4 67 Z",rays:"M32 32 L-38 32 L-17.5 -17.5 Z M32 32 L32 -38 L81.5 -17.5 Z M32 32 L102 32 L81.5 81.5 Z M32 32 L32 102 L-17.5 81.5 Z",ring:"M32 11 A21 21 0 1 1 31.99 11 Z M32 18 A14 14 0 1 1 31.99 18 Z",sash:"M64 -12 L76 0 L0 76 L-12 64 Z",quarters:"M-2 -2 H32 V32 H-2 Z M32 32 H66 V66 H32 Z",hoops:"M-2 13 H66 V21 H-2 Z M-2 29 H66 V37 H-2 Z M-2 45 H66 V53 H-2 Z",halves:"M32 -2 H66 V66 H32 Z",cross:"M27 -2 H37 V66 H27 Z M-2 27 H66 V37 H-2 Z",border:"","club-hoops":"M-2 10 H66 V20 H-2 Z M-2 30 H66 V40 H-2 Z M-2 50 H66 V60 H-2 Z","club-stripes":"M8 -2 H16 V66 H8 Z M24 -2 H32 V66 H24 Z M40 -2 H48 V66 H40 Z M56 -2 H64 V66 H56 Z",tricolor:"M42 -2 H66 V66 H42 Z",yoke:"M32 21 H66 V66 H32 Z","club-ring":"M-2 22 Q32 39 66 22 V34 Q32 51 -2 34 Z"}};var{shapes:du,accents:q1,symbols:pu,fit:Z1,patterns:mu}=uu,Y1="#f5f7fa";function $1(n){let e=parseInt(n.slice(1),16),t=i=>i/255<=.04045?i/255/12.92:((i/255+.055)/1.055)**2.4;return .2126*t(e>>16&255)+.7152*t(e>>8&255)+.0722*t(e&255)}var fu=n=>$1(n)>=.16?"#05080f":"#f5f8ff";function gu(n=""){let[e,t,i,s,r]=n.split(":"),o=(a,l)=>l&&Object.hasOwn(a,l)?l:void 0;return{shape:o(du,e)??"shield",symbol:o(pu,t),pattern:o(mu,i),layout:s,ink:r}}function vu(n,e,t,i,s,r){n.save(),n.translate(t,i),n.scale(s,s),n.translate(-32,-34),n.fillStyle=r;for(let o of pu[e])n.fill(new Path2D(o),"evenodd");n.restore()}function yu(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");i.scale(n/64,n/64);let{shape:s,symbol:r,pattern:o,layout:a,ink:l}=gu(e.crest),{primary:c,secondary:h}=e.colors,u=e.colors.tertiary??Y1,f=new Path2D(du[s]),d=Z1[s],m=a==="band",v=a==="stacked"&&!!r;i.fillStyle=c,i.fill(f);let g=M=>{i.save(),i.translate(32,32),i.scale(.88,.88),i.translate(-32,-32),i.clip(f),i.translate(32,32),i.scale(1/.88,1/.88),i.translate(-32,-32),M(),i.restore()};o?g(()=>{o==="border"?(i.strokeStyle=h,i.lineWidth=7,i.stroke(f)):(i.fillStyle=h,i.fill(new Path2D(mu[o]),"evenodd")),i.fillStyle=u,o==="tricolor"&&i.fillRect(22,-2,20,68),o==="yoke"&&i.fillRect(-2,-2,68,23)}):!r&&!m&&(i.globalAlpha=.55,i.fillStyle=h,i.fill(new Path2D(q1[s])),i.globalAlpha=1);let p=d.cy+(r?8:-6);m&&(g(()=>{i.fillStyle=h,i.fillRect(-2,p,68,13)}),ki(i,e.tag,32,p+6.5,7.5,fu(h)));let b=v||m&&!!r;if(r){if(vu(i,r,d.cx,b?d.cy-8:d.cy,b?d.s*.82:d.s,l==="tertiary"?u:l==="primary"?c:h),v){let M=Math.min(52,d.cy+17)-9;i.fillStyle="#05080f",i.fillRect(e.tag.length>3?18:21,M,e.tag.length>3?28:22,12),ki(i,e.tag,32,M+6,6.5,"#f5f8ff")}}else if(!m){let M=o==="tricolor"?u:o==="club-ring"||o==="club-stripes"?h:c;ki(i,e.tag,32,32,e.tag.length>3?9:11,fu(M))}return i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=2,i.stroke(f),t}function xu(n,e,t){let i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d"),{symbol:r}=gu(e.crest);return r?vu(s,r,n/2,n/2+n*.02,n/42,t):ki(s,e.tag,n/2,n/2,n*1.35/Math.max(2,e.tag.length),t),i}var J1={"complexity-gaming":"complexity-gaming@2019"},K1={"ninjas-in-pyjamas":[0,0,1,.61],"endpoint-cex":[0,0,1,.835],"team-secret":[0,0,1,.63],elevate:[0,0,1,.52],"flipsid3-tactics":[0,0,1,.68],ibuypower:[0,0,1,.61],"psg-esports":[0,0,1,.87],"all-gamers-global":[0,0,1,.885],"twisted-minds":[0,.12,1,.68]};function _u(n,e=t=>Jl(n,t)){let t=document.createElement("canvas");t.width=t.height=16;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0,16,16);let{data:s}=i.getImageData(0,0,16,16),[r,o]=[0,0];for(let h=0;h<s.length;h+=4)r+=(s[h]*.3+s[h+1]*.59+s[h+2]*.11)/255*s[h+3],o+=s[h+3];let a=h=>{let u=new Map;return f=>{let d=u.get(f)??h(f);return u.set(f,d),d}},[l,c]=[a(e),a(h=>Jl(n,h))];return{light:o?r/o:1,get:h=>h?l(h):n,outline:c}}var wo=class{constructor(e,t){se(this,"url",e);se(this,"onLoad",t);se(this,"orgs",new Map);se(this,"crest",null);se(this,"dead",!1)}org(e){let t=this.orgs.get(e);if(t!==void 0)return t==="coming"?null:t;let i=this.url(J1[e]??e);if(this.orgs.set(e,i?"coming":null),i){let s=new Image;s.crossOrigin="anonymous";let r=o=>{this.dead||(this.orgs.set(e,o),this.onLoad())};s.onload=()=>{try{r(_u(ur(s,K1[e])))}catch{r(null)}},s.onerror=()=>r(null),s.src=i}return null}club(e){if(e.org)return this.org(e.org);let t=JSON.stringify(e);return this.crest?.key!==t&&(this.crest={key:t,art:_u(ur(yu(512,e)),i=>ur(xu(512,e,i)))}),this.crest.art}of({decal:e,club:t}){return e.startsWith("org:")?this.org(e.slice(4)):e.startsWith("club:")&&t?this.club(t):null}coming(e){this.of(e);let t=e.decal.startsWith("org:")?e.decal.slice(4):e.decal.startsWith("club:")?e.club?.org:void 0;return!!t&&this.orgs.get(t)==="coming"}dispose(){this.dead=!0}};var oc=16,ic=5,sc=[1,.85,.7],j1=90,bu=240;qe.tonemapping_pars_fragment=qe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float x = min( color.r, min( color.g, color.b ) ); return color - ( x < 0.08 ? x - 6.25 * x * x : 0.04 ); }");var Q1=`
uniform float uPart; // how much of the source was drawn
varying vec2 vUv;
void main() { vUv = uv * uPart; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Su=`
vec3 light(vec3 c) {
  c = max(vec3(0.0), c);
  c = mix(c, 1.0 + 0.9 * (1.0 - exp((1.0 - c) / 0.9)), step(1.0, c));
  return mix(pow((c + 0.055) / 1.055, vec3(2.4)), c / 12.92, step(c, vec3(0.04045)));
}
`,e2=`
uniform sampler2D tSrc;
uniform float uShare;
varying vec2 vUv;
void main() { gl_FragColor = vec4(clamp(texture2D(tSrc, vUv).rgb, 0.0, 3.0), uShare); }
`,t2=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
${Su}
vec4 tap(vec2 o) {
  vec3 c = light(texture2D(tSrc, vUv + o * uTexel).rgb);
  float l = max(c.r, max(c.g, c.b));
  float s = clamp(l - 0.55, 0.0, 0.9);
  // Weighted down by its own light, so a spark a pixel wide does not flicker as a blob.
  return vec4(c * max(s * s / 1.8, l - 1.0) / max(l, 1e-4), 1.0) / (1.0 + l);
}
void main() {
  vec4 c = tap(vec2(0.0)) + tap(vec2(-1.0)) + tap(vec2(1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0));
  gl_FragColor = vec4(c.rgb / c.a, 1.0);
}
`,n2=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0 + texture2D(tSrc, vUv - o).rgb + texture2D(tSrc, vUv + o).rgb;
  c += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}
`,i2=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = texture2D(tSrc, vUv + vec2(o.x * 2.0, 0.0)).rgb + texture2D(tSrc, vUv - vec2(o.x * 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + vec2(0.0, o.y * 2.0)).rgb + texture2D(tSrc, vUv - vec2(0.0, o.y * 2.0)).rgb;
  c += (texture2D(tSrc, vUv + o).rgb + texture2D(tSrc, vUv - o).rgb) * 2.0;
  c += (texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb) * 2.0;
  gl_FragColor = vec4(c / 12.0, 1.0);
}
`,s2=`
uniform sampler2D tSrc, tBloom;
uniform float uBloom, uVignette, uSharp, uPart;
uniform vec2 uTexel;
uniform vec2 uAspect;
varying vec2 vUv;
${Su}
// The player's colours pass untouched up to 0.8; a long shoulder takes a lamp from there to white.
vec3 film(vec3 x) { return mix(x, 1.0 - 0.2 * exp((0.8 - x) / 0.2), step(0.8, x)); }
void main() {
  vec2 at = min(vUv, uPart - uTexel * 0.5), screen = vUv / uPart;
  vec3 e = texture2D(tSrc, at).rgb;
  if (uSharp > 0.0) {
    // Gives back what averaging or enlarging softened, never past the neighbours' range: no halos.
    vec3 n = texture2D(tSrc, at + vec2(0.0, uTexel.y)).rgb, s = texture2D(tSrc, at - vec2(0.0, uTexel.y)).rgb;
    vec3 r = texture2D(tSrc, at + vec2(uTexel.x, 0.0)).rgb, l = texture2D(tSrc, at - vec2(uTexel.x, 0.0)).rgb;
    vec3 lo = min(e, min(min(n, s), min(r, l))), hi = max(e, max(max(n, s), max(r, l)));
    e = clamp(e + (e * 4.0 - n - s - r - l) * uSharp, lo, hi);
  }
  vec3 c = light(e) + texture2D(tBloom, screen).rgb * uBloom;
  // Channel by channel a bright orange bleeds to yellow; by its brightest channel it stays neon. Between.
  float pk = max(c.r, max(c.g, c.b));
  c = mix(film(c), c * film(vec3(pk)).x / max(pk, 1e-5), 0.25);
  c = mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, c * 12.92, step(c, vec3(0.0031308)));
  float v = smoothstep(0.35, 1.05, length((screen - 0.5) * uAspect));
  c *= 1.0 - uVignette * v * v;
  // Dither: the dark room bands at 8 bits without it.
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  gl_FragColor = vec4(c, 1.0);
}
`,Mu=(n,e)=>{let t=1,i=0;for(let s=n;s>0;s=Math.floor(s/e))i+=(t/=e)*(s%e);return i-.5};function rc(n,e,t=!1){let i=new nn(1,1,{type:n,samples:e,colorSpace:Ht,generateMipmaps:t,magFilter:cn,minFilter:t?bn:cn});return i.isXRRenderTarget=!0,i}var Ao=class{constructor(e){se(this,"gl",e);se(this,"type");se(this,"target");se(this,"small");se(this,"sum");se(this,"mips");se(this,"average");se(this,"bright");se(this,"down");se(this,"up");se(this,"finish");se(this,"quad");se(this,"scene",new Hn);se(this,"cam",new _s(-1,1,1,-1,0,1));se(this,"aspect",new ve(1,1));se(this,"w",1);se(this,"h",1);se(this,"tier",0);se(this,"late",0);se(this,"fine",0);se(this,"patience",bu);this.type=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")?Oi:En;let t=e.getPixelRatio()>1.5?2:4;this.target=rc(this.type,t),this.small=rc(this.type,4);let i=()=>new nn(1,1,{type:this.type,depthBuffer:!1});this.sum=i(),this.mips=Array.from({length:ic},i);let s=(r,o={},a={blending:pn})=>new xt({vertexShader:Q1,fragmentShader:r,uniforms:{tSrc:{value:null},uTexel:{value:new ve},uPart:{value:1},...o},depthTest:!1,depthWrite:!1,...a});this.average=s(e2,{uShare:{value:1}},{transparent:!0,blending:Rn,blendSrc:Qs,blendDst:hn}),this.bright=s(t2),this.down=s(n2),this.up=s(i2,{},{transparent:!0,blending:us}),this.finish=s(s2,{tBloom:{value:this.mips[0].texture},uBloom:{value:0},uVignette:{value:0},uSharp:{value:0},uAspect:{value:this.aspect}}),this.quad=new je(new Zt(2,2),this.finish),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(e,t){this.w=e,this.h=t,this.target.setSize(e,t),this.sum.setSize(e,t),this.mips.forEach((s,r)=>s.setSize(Math.max(1,e>>r+1),Math.max(1,t>>r+1)));let i=e/t;this.aspect.set(Math.min(1,i),Math.min(1,1/i)).multiplyScalar(1.12)}get scale(){return sc[this.tier]}pace(e){let t=e>28;this.late=Math.max(0,this.late+(t?1:-1)),this.fine=t?0:this.fine+1,this.late>j1&&this.tier<sc.length-1?(this.tier++,this.late=this.fine=0,this.patience=Math.min(this.patience*2,bu*16)):this.tier>0&&this.fine>this.patience&&(this.tier--,this.late=this.fine=0)}jitter(e,t){e.updateProjectionMatrix(),t&&(e.projectionMatrix.elements[8]+=2*Mu(t,2)/this.target.width,e.projectionMatrix.elements[9]+=2*Mu(t,3)/this.target.height,e.projectionMatrixInverse.copy(e.projectionMatrix).invert())}pass(e,t,i,s=1){e.uniforms.uPart.value=s,e.uniforms.tSrc.value=t.texture,e.uniforms.uTexel.value.set(1/t.width,1/t.height),this.quad.material=e,this.gl.setRenderTarget(i),this.gl.render(this.scene,this.cam)}render(e,t,i){let{gl:s,target:r,mips:o}=this,a=i?1:sc[this.tier];r.viewport.set(0,0,Math.round(this.w*a),Math.round(this.h*a)),s.setRenderTarget(r),s.clear(),s.render(e,t),i&&(this.average.uniforms.uShare.value=1/i,this.pass(this.average,r,this.sum)),this.pass(this.bright,r,o[0],a);for(let l=1;l<ic;l++)this.pass(this.down,o[l-1],o[l]);for(let l=ic-1;l>0;l--)this.pass(this.up,o[l],o[l-1]);this.finish.uniforms.uBloom.value=.07,this.finish.uniforms.uVignette.value=.22,this.finish.uniforms.uSharp.value=i?.1:a<1?.16:0,this.pass(this.finish,i?this.sum:r,null,a)}thumb(e,t,i,s){let{gl:r,small:o}=this;(o.width!==i||o.height!==s)&&o.setSize(i,s),r.setRenderTarget(o),r.clear(),r.render(e,t),this.finish.uniforms.uBloom.value=0,this.finish.uniforms.uVignette.value=0,this.finish.uniforms.uSharp.value=0,this.pass(this.finish,o,null)}dispose(){for(let e of[this.target,this.small,this.sum,...this.mips])e.dispose();for(let e of[this.average,this.bright,this.down,this.up,this.finish])e.dispose();this.quad.geometry.dispose()}},Ro=class{constructor(e,t){se(this,"gl",e);se(this,"target");se(this,"matrix",new gt);se(this,"cam",new Dt);se(this,"look",new A);this.target=rc(t,0,!0)}setSize(e,t){this.target.setSize(Math.max(1,Math.round(e*.7)),Math.max(1,Math.round(t*.7)))}render(e,t){let{cam:i,look:s,gl:r}=this;t.updateMatrixWorld(),t.getWorldDirection(s).add(t.position),i.position.copy(t.position),i.position.y*=-1,s.y*=-1,i.up.set(0,-1,0),i.lookAt(s),i.updateMatrixWorld(),i.projectionMatrix.copy(t.projectionMatrix),i.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse),r.setRenderTarget(this.target),r.clear(),r.render(e,i)}dispose(){this.target.dispose()}};var fr=16,Is={z:6.6,w:5.4,h:2.7,depth:1.3},ac=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,r2=`
#include <packing>
uniform float uScroll, uDrive, uMirror, uTurn;
uniform sampler2D tMirror, tShadow;
uniform mat4 uMirrorAt, uShadowAt;
uniform vec2 uCar;
uniform vec4 uGlowA, uGlowB; // rgb, reach
uniform vec3 uAtA, uAtB, uTeam;
varying vec3 vW;
float line(float x, float w) { float f = abs(fract(x) - 0.5); float d = fwidth(x) * 0.75 + w; return smoothstep(0.5 - d, 0.5, f) * min(1.0, w / d + 0.25); }
// The key light's shadow: a spiral of taps, turned a little for each picture at rest.
float shadow() {
  vec3 s = (uShadowAt * vec4(vW, 1.0)).xyz;
  if (min(s.x, s.y) < 0.0 || max(s.x, s.y) > 1.0) return 0.0;
  float a = uTurn + 1.2 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float sum = 0.0;
  for (int i = 0; i < 16; i++) {
    float k = float(i) + 0.5;
    float t = a + k * 2.39996;
    sum += step(unpackRGBAToDepth(textureLod(tShadow, s.xy + vec2(cos(t), sin(t)) * sqrt(k / 16.0) * 0.016, 0.0)), s.z - 0.002);
  }
  vec2 e = abs(s.xy - 0.5);
  return sum / 16.0 * (1.0 - smoothstep(0.42, 0.5, max(e.x, e.y)));
}
// What the polish shows: sharp where a thing stands on it, softer the further off it is.
vec3 mirrored(float blur) {
  blur *= float(textureSize(tMirror, 0).y) / 530.0;
  vec4 q = uMirrorAt * vec4(vW, 1.0);
  vec2 uv = q.xy / q.w;
  vec2 px = blur * 1.1 / vec2(textureSize(tMirror, 0));
  float lod = log2(max(1.0, blur * 1.7));
  vec3 c = min(textureLod(tMirror, uv, lod).rgb, 2.0) * 2.0;
  for (int i = 0; i < 8; i++) {
    float t = uTurn + float(i) * 0.7854;
    c += min(textureLod(tMirror, uv + vec2(cos(t), sin(t)) * px * (i % 2 == 0 ? 1.0 : 1.9), lod).rgb, 2.0);
  }
  return c * 0.1;
}
void main() {
  vec2 p = vW.xz;
  float r = length(p);
  // The pool of light the car stands in.
  vec3 c = mix(vec3(0.088, 0.116, 0.186), vec3(0.027, 0.039, 0.067), smoothstep(0.6, 7.5, r));
  float far = 1.0 - smoothstep(3.0, 9.0, r);
  // The cards' diagonal hairlines at rest; lanes running back under the car when it drives.
  float hair = line((p.x + p.y) * 2.2, 0.018) * (1.0 - uDrive);
  float lane = line(p.x * 0.55 + 0.5, 0.012);
  float dash = step(0.45, fract(p.y * 0.42 + uScroll * 0.42));
  c += vec3(0.57, 0.64, 0.77) * (hair * 0.055 + lane * dash * 0.34 * uDrive) * far;
  float ring = smoothstep(0.022 + fwidth(r), 0.0, abs(r - 1.78)) + 0.4 * smoothstep(0.012 + fwidth(r), 0.0, abs(r - 1.88));
  c += uTeam * ring * 0.62 * (1.0 - 0.7 * uDrive);
  // Contact shadow: a soft box under the car.
  vec2 q = abs(p) - uCar + 0.22;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.22;
  float shade = 1.0 - smoothstep(-0.34, 0.3, d);
  c *= (1.0 - 0.72 * shade) * (1.0 - 0.62 * shadow());
  // Light from the exhaust and from the goal.
  float a = exp(-dot(p - uAtA.xz, p - uAtA.xz) / max(0.01, uGlowA.w * uGlowA.w));
  float b = exp(-dot(p - uAtB.xz, p - uAtB.xz) / max(0.01, uGlowB.w * uGlowB.w));
  c += uGlowA.rgb * a * 0.5 * (1.0 - 0.7 * shade) + uGlowB.rgb * b * 0.5;
  float facing = abs(normalize(cameraPosition - vW).y);
  if (uMirror > 0.5) {
    float k = 0.29 + 0.5 * pow(1.0 - facing, 4.0);
    c = c * (1.0 - 0.6 * k) + mirrored(0.35 + 4.2 * smoothstep(0.0, 2.2, d)) * k;
  }
  gl_FragColor = vec4(c, 1.0);
}
`,o2=`
uniform vec4 uGlowB;
uniform vec3 uAtB;
varying vec3 vW;
void main() {
  float h = clamp(vW.y / 7.0, 0.0, 1.0);
  vec3 c = mix(vec3(0.037, 0.052, 0.088), vec3(0.022, 0.032, 0.055), smoothstep(0.0, 0.55, h));
  float t = atan(vW.x, vW.z) * 3.8197; // 24 panels
  float f = abs(fract(t) - 0.5);
  float w = fwidth(t);
  c *= 1.0 - 0.45 * smoothstep(0.492 - w, 0.5, f);
  c += vec3(0.57, 0.64, 0.77) * 0.03 * smoothstep(0.012 + fwidth(vW.y), 0.0, abs(vW.y - 1.55));
  // A low strip of light where the wall meets the floor.
  c += vec3(0.30, 0.40, 0.62) * 0.2 * exp(-vW.y * 2.4);
  vec3 q = vW - uAtB;
  c += uGlowB.rgb * exp(-dot(q, q) / 30.0) * 0.34;
  gl_FragColor = vec4(c, 1.0);
}
`,a2=`
uniform float uShow;
uniform vec4 uGlowB;
varying vec3 vW;
void main() {
  vec2 p = abs(fwidth(vW.x)) > abs(fwidth(vW.z)) ? vW.xy : vW.zy;
  vec2 q = vec2(p.x + p.y, p.x - p.y) * 2.4;
  vec2 f = abs(fract(q) - 0.5);
  vec2 w = fwidth(q) * 0.8 + 0.02;
  float l = max(smoothstep(0.5 - w.x, 0.5, f.x), smoothstep(0.5 - w.y, 0.5, f.y));
  vec3 c = vec3(0.55, 0.64, 0.82) * 0.34 + uGlowB.rgb * 0.7;
  gl_FragColor = vec4(c * l * uShow, l * uShow * 0.3);
}
`,Co=class{constructor(){se(this,"back",new Nt);se(this,"floor");se(this,"goal",new Nt);se(this,"u",{uScroll:{value:0},uDrive:{value:0},uMirror:{value:1},uTurn:{value:0},tMirror:{value:null},uMirrorAt:{value:new gt},tShadow:{value:null},uShadowAt:{value:new gt},uCar:{value:new ve(.55,1.05)},uGlowA:{value:new ct(0,0,0,1)},uGlowB:{value:new ct(0,0,0,3.4)},uAtA:{value:new A(0,0,-1.6)},uAtB:{value:new A(0,1.2,Is.z)},uShow:{value:0},uTeam:{value:new Ue}});se(this,"posts");let e=new je(new Es(fr,fr,8,64,1,!0).translate(0,4,0),new xt({vertexShader:ac,fragmentShader:o2,uniforms:this.u,side:Gt}));this.back.add(e);let t=new Bn(.09,.05,4.4),i=new mn({color:new Ue(14674171).multiplyScalar(3),toneMapped:!1});for(let u of[-2.6,0,2.6]){let f=new je(t,i);f.position.set(u,4.3,0),this.back.add(f)}this.floor=new je(new no(fr,64).rotateX(-Math.PI/2),new xt({vertexShader:ac,fragmentShader:r2,uniforms:this.u,depthWrite:!1})),this.floor.renderOrder=-10,this.posts=new mn({color:13226982,transparent:!0,opacity:0});let s=(u,f,d,m,v,g)=>{let p=new je(new Bn(u,f,d),this.posts);p.position.set(m,v,g),this.goal.add(p)},{w:r,h:o,depth:a,z:l}=Is;s(.11,o,.11,-r/2,o/2,l),s(.11,o,.11,r/2,o/2,l),s(r+.11,.11,.11,0,o,l);let c=new xt({vertexShader:ac,fragmentShader:a2,uniforms:this.u,transparent:!0,depthWrite:!1,side:Ut,blending:Rn,blendSrc:Qn,blendDst:hn}),h=new je(new Zt(r,o),c);h.position.set(0,o/2,l+a),this.goal.add(h);for(let u of[-1,1]){let f=new je(new Zt(a,o),c);f.rotation.y=Math.PI/2,f.position.set(u*r/2,o/2,l+a/2),this.goal.add(f)}this.goal.visible=!1}shadowOf(e){this.u.uShadowAt.value=e.shadow.matrix,this.floor.onBeforeRender=()=>{this.u.tShadow.value=e.shadow.map?.texture??null}}setTeam(e){e==="blue"?this.u.uTeam.value.setRGB(.23,.51,.96):this.u.uTeam.value.setRGB(1,.42,.1)}showGoal(e){this.goal.visible=e>.005,this.posts.opacity=e,this.u.uShow.value=e}dispose(){for(let e of[this.back,this.goal,this.floor])e.traverse(t=>{let i=t;i.isMesh&&(i.geometry.dispose(),i.material.dispose())})}};function lc(n){let e=new Hn,t=(f,d)=>new Ue(f).multiplyScalar(d),i=new mi(20,24,12),s=i.getAttribute("position"),r=[],[o,a,l]=[t(1317414,1),t(4871272,1),t(1844276,1.2)];for(let f=0;f<s.count;f++){let d=s.getY(f)/20,m=d<0?a.clone().lerp(o,Math.min(1,-d*4)):a.clone().lerp(l,Math.min(1,d*2.2));r.push(m.r,m.g,m.b)}i.setAttribute("color",new rt(r,3)),e.add(new je(i,new mn({vertexColors:!0,side:Gt})));let c=(f,d,m,v,g,p)=>{let b=new je(new Zt(d,m),new xt({vertexShader:"varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uC; varying vec2 vP; void main() { vec2 e = 1.0 - smoothstep(0.55, 1.0, abs(vP)); vec2 q = vP * vec2(1.0, 1.6); gl_FragColor = vec4(uC * (0.16 + 0.95 * e.x * e.y + 2.4 * exp(-dot(q, q) * 5.0)), 1.0); }",uniforms:{uC:{value:f}},side:Ut,transparent:!0,blending:us}));b.position.set(v,g,p),b.lookAt(0,0,0),e.add(b)};for(let f of[-5,0,5])c(t(16777215,f?3.4:2),1.3,15,f,9,.01);c(t(16775407,3.4),13,5,12,3.6,7),c(t(16775407,1.7),13,4,4,3,14),c(t(16777215,2.4),12,5,13,1.8,-6),c(t(15397119,2.6),13,3.4,-13,3,1),c(t(15397119,2.6),13,3,2,2.8,-14);let h=new bs(n),u=h.fromScene(e,.012).texture;return h.dispose(),e.traverse(f=>{let d=f;d.isMesh&&(d.geometry.dispose(),d.material.dispose())}),u}function cc(n){let e=new ar(16775408,1.7);e.position.set(4.5,6,3.5),e.castShadow=!0,e.shadow.mapSize.setScalar(n),e.shadow.radius=2.5,e.shadow.normalBias=.02,e.shadow.intensity=.85;let t=e.shadow.camera;t.left=t.bottom=-3,t.right=t.top=3,t.near=2,t.far=14;let i=new ar(14477055,.55);i.position.set(-4.5,3.2,-4);let s=new so(16054271,2764864,.75);return[e,i,s]}var Us=Math.PI/180,uc=28,Ds=.5,hc=new A(-.75,.532,2.9),dr=new A(0,1.25,Is.z+.35),Eu={hero:{yaw:38,pitch:11,w:3.3,h:1.95,target:[0,.42,0]},paint:{yaw:38,pitch:14,w:3.2,h:1.9,target:[0,.42,0]},decal:{yaw:58,pitch:24,w:3.2,h:1.95,target:[0,.4,0]},wheels:{yaw:66,pitch:5,w:1.7,h:1,target:[.3,.34,.45]},boost:{yaw:122,pitch:13,w:5.6,h:2.3,target:[0,.55,-1.75]},goal:{yaw:202,pitch:9,w:7.1,h:4.6,target:[0,1.25,3.4]}},l2={car:{yaw:42,pitch:12,w:2.95,h:1.6,target:[0,.43,0]},decal:{yaw:52,pitch:27,w:2.8,h:1.7,target:[0,.4,.02]},wheels:{yaw:62,pitch:6,w:1.14,h:1.14,target:[0,0,0]},boost:{yaw:118,pitch:12,w:3.6,h:2,target:[0,.55,-1.75]},goal:{yaw:180,pitch:4,w:6.4,h:4.6,target:[0,1.45,Is.z]}};function Tu(n,e){let t=Math.cos(e.pitch);n.position.set(Math.sin(e.yaw)*t,Math.sin(e.pitch),Math.cos(e.yaw)*t).multiplyScalar(e.dist).add(e.target),n.position.y=Math.max(.12,n.position.y),n.lookAt(e.target)}var wu=(n,e)=>Math.max(n.h,n.w/e)/(2*Math.tan(uc*Us/2)),Ev=(n,e)=>{let t=e.lite??!1,i=e.modelUrl??(H=>`/garage/${H}.glb`),s={...e.look},r=e.reducedMotion??!1,o="hero",a=!1,l=new jr({antialias:!1,alpha:!1,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxDpr??(t?1.5:2))),l.toneMapping=Ll,l.toneMappingExposure=1.05,l.autoClear=!1,l.info.autoReset=!1,l.shadowMap.enabled=!0,l.shadowMap.autoUpdate=!1;let c=new Ao(l),h=t?null:new Ro(l,c.type),u=l.domElement;u.style.cssText="display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;outline:none",n.appendChild(u);let f=new Hn,d=new Hn;d.background=new Ue(856866),f.environment=d.environment=lc(l),f.environmentIntensity=d.environmentIntensity=.9;let m=cc(t?1024:2048);f.add(...m),d.add(...cc(1024));let v=new oo(16777215,0,14,1.8),g=v.clone();f.add(v),d.add(g);let p=new Co;p.shadowOf(m[0]),p.u.uMirror.value=h?1:0,h&&(p.u.tMirror.value=h.target.texture,p.u.uMirrorAt.value=h.matrix);let b=new Nt;f.add(p.back,p.floor,p.goal,b);let M=new Dt(uc,1,.1,60),x=new Dt(uc,1,.1,60),P=H=>{let $=document.createElement("canvas");$.width=$.height=H;let _=new Qr($);return _.flipY=!1,_.colorSpace=Ht,_.anisotropy=Math.min(8,l.capabilities.getMaxAnisotropy()),{c:$,t:_}},w=P(t?1024:2048),R=P(512),U=Jh(l),E=new po(w.t,R.t,U.target.texture),S=!0,C="",z=new wo(e.logoUrl??(()=>null),()=>{S=!0,C="",wt()}),k=H=>uo(H.decal)?H.car+H.decal+(H.decal.startsWith("club:")?JSON.stringify(H.club):""):H.primary+H.secondary+H.decal,W=new Map,Q=new Map,Z=new AbortController,re=H=>{let $=W.get(H);return $||($=Qh(i(H),Z.signal),W.set(H,$),$.catch(()=>W.delete(H))),$},G=async H=>{let $=await re(H),_=Q.get(H);return _||Q.set(H,_=new mo($,H,E)),_},pe=H=>{a||e.onError?.(H instanceof Error?H:new Error(String(H)))},oe=null,we=0,$e=!1,ut=H=>{G(H).then($=>{a||s.car!==H||oe===$||(oe&&b.remove(oe.group),oe=$,$.setWheels(s.wheels),$.setPaint(E.paint),b.add($.group),p.u.uCar.value.copy($.half),we=r?0:-.9,Jt(),wt())}).catch(pe)},X=new Nt,ie=!1,Re=!1,me=()=>{ie||(ie=!0,re("ball").then(H=>{if(!a){for(let $ of H.parts){let _=fo(new je($.geometry,$.material==="BodyPaint"?E.ball:E.kit(H,"ball",$.material)));_.position.copy(H.at.get($.node)),_.position.y-=.532,X.add(_)}wt()}}).catch(()=>{ie=!1,Re=!0,wt()}))};X.position.copy(hc),X.scale.setScalar(0),b.add(X);let Ae=null,Ie=10,Je=0,ot=0,Ve=0,lt=0,N=()=>!!Ae&&Ie<ot+Ae.tail+.05,Jt=()=>{oe&&(Ae&&(f.remove(Ae.group),Ae.dispose()),Ae=zn.boost(s.boost,vi(s.boost,s.boostColor),oe.vents),f.add(Ae.group))},_e=null,Oe=-1,De=0,it=0,Ce=-1,T=()=>{_e&&(f.remove(_e.group),_e.dispose()),_e=zn.goal(s.goal,s.goalColor,dr),f.add(_e.group)},y={yaw:0,pitch:0,dist:1,target:new A},F={yaw:0,pitch:0,dist:1,target:new A},K=1,ee=!1,Y=5,Ee=H=>{let $=Eu[o];if(H){for(K=1,y.pitch=$.pitch*Us,y.yaw=$.yaw*Us;y.yaw-F.yaw>Math.PI;)y.yaw-=Math.PI*2;for(;y.yaw-F.yaw<-Math.PI;)y.yaw+=Math.PI*2}y.dist=Math.min(fr-1.5,wu($,M.aspect)*K),y.target.set(...$.target),ee=!1},le=new Map,ye=0,Qe=()=>{let[H,$]=[...le.values()];return Math.hypot(H.x-$.x,H.y-$.y)},ne=H=>{K=Math.min(1.5,Math.max(.55,H)),Ee(!1),wt()},be=H=>{u.setPointerCapture(H.pointerId),le.set(H.pointerId,{x:H.clientX,y:H.clientY}),le.size===2&&(ye=Qe()*K),u.style.cursor="grabbing"},Fe=H=>{let $=le.get(H.pointerId);if(!$)return;let _=H.clientX-$.x,L=H.clientY-$.y;if($.x=H.clientX,$.y=H.clientY,le.size===2){ne(ye/Math.max(20,Qe()));return}if(y.yaw-=_*.0085,y.pitch=Math.min(1.25,Math.max(.03,y.pitch+L*.006)),o==="goal"){let O=Eu.goal.yaw*Us,B=Math.atan2(Math.sin(y.yaw-O),Math.cos(y.yaw-O));y.yaw+=Math.min(.9,Math.max(-.9,B))-B}Y=14,ee=!1,wt()},He=H=>{le.delete(H.pointerId),le.size||(u.style.cursor="grab")},Me=H=>{H.preventDefault(),ne(K*Math.exp(H.deltaY*.001))},et=()=>{Y=5,Ee(!0),wt()};u.addEventListener("pointerdown",be),u.addEventListener("pointermove",Fe),u.addEventListener("pointerup",He),u.addEventListener("pointercancel",He),u.addEventListener("wheel",Me,{passive:!1}),u.addEventListener("dblclick",et);let ke=new Map,ft=new Set,D=(H,$,_)=>{let L=H.getContext("2d");if(!L)return;let O=l.getPixelRatio(),B=Math.min(H.width,u.width),I=Math.min(H.height,u.height),te=l2[$.kind],ce=_.group,ae=null,ge={y:_.group.rotation.y,x:_.group.rotation.x};_.group.rotation.set(0,0,0),_.setWheels(s.wheels);let Be=$.kind==="decal"?$.id:s.decal;if($.kind!=="wheels"&&$.kind!=="goal"){let Te={...s,decal:Be,car:$.kind==="car"?$.id:s.car},tt=k(Te);tt!==C&&(nc(R.c,Te,z.of(Te)),R.t.needsUpdate=!0,C=tt),_.setPaint(E.thumbPaint)}$.kind==="wheels"?(ce=_.sampleWheel($.id),E.setRim(E.rim,E.rimGlow,$.id,vi($.id,s.wheelColor))):$.kind==="boost"?(ae=zn.boost($.id,vi($.id,s.boostColor),_.vents),ae.boostAt(20,0,1e9,1),E.vent.color.set(vi($.id,s.boostColor)??"#ffffff")):$.kind==="goal"&&(ae=zn.goal($.id,s.goalColor,dr),ae.goalAt(ae.still),ce=ae.group);let Ge=ce.parent;d.add(ce),ae&&(ae.group.visible=!0,d.add(ae.group)),x.aspect=B/I,x.updateProjectionMatrix(),Tu(x,{yaw:te.yaw*Us,pitch:te.pitch*Us,dist:wu(te,B/I),target:new A(...te.target)}),l.setScissorTest(!0),l.setViewport(0,0,B/O,I/O),l.setScissor(0,0,B/O,I/O),l.shadowMap.needsUpdate=!0,c.thumb(d,x,B,I),l.setScissorTest(!1),L.drawImage(u,0,u.height-I,B,I,0,0,H.width,H.height),d.remove(ce),ae&&(d.remove(ae.group),ae.dispose()),Ge&&Ge.add(ce),_.group.rotation.set(ge.x,ge.y,0),$.kind!=="wheels"&&$.kind!=="goal"&&_.setPaint(E.paint),go(E,s),H.dataset.drawn="1"},fe=H=>H.kind!=="wheels"&&H.kind!=="goal"&&z.coming({decal:H.kind==="decal"?H.id:s.decal,club:s.club}),V=()=>{for(let[H,$]of ke){if(!H.isConnected){ke.delete(H);continue}let _=$.kind==="car"?Q.get($.id):oe;if(!_){$.kind==="car"&&!ft.has(H)&&(ft.add(H),G($.id).then(wt,()=>ke.delete(H)).finally(()=>ft.delete(H)));continue}if(!fe($)){ke.delete(H),D(H,$,_);return}}},j=()=>[...ke].some(([,H])=>(H.kind==="car"?Q.has(H.id):!!oe)&&!fe(H)),he=0,ue=0,ze=!0,_t=!1,It=0,Xe=0,Wt={calls:0,triangles:0},At=(H,$,_)=>Math.abs(_-$)<1e-4?_:$+(_-$)*H,Ns=H=>{let $=le.size>0;S&&(S=!1,nc(w.c,s,z.of(s)),w.t.needsUpdate=!0);let _=N(),L=_&&Ie<ot;_&&(Ie+=H),Ve=At(1-Math.exp(-H*(L?16:11)),Ve,L?1:0),lt=At(1-Math.exp(-H*(L?4:2.2)),lt,L?1:0),Ae&&(Ae.group.visible=_,_&&Ae.boostAt(Ie,Je,ot,Ve)),$||($=_||Ve>0||lt>0),oe&&(oe.roll(H*lt*24),we=At(1-Math.exp(-H*4.2),we,0),oe.group.rotation.y=we,oe.group.rotation.x=-lt*.014+(r?0:Math.sin(Ie*47)*.0018*lt),$||($=we!==0)),p.u.uScroll.value=(p.u.uScroll.value+H*lt*9)%1e3,p.u.uDrive.value=lt;let O=o==="goal"?1:0;De=At(1-Math.exp(-H*5),De,O),p.showGoal(De);let B=0;if(Oe>=0){Oe+=H;let ae=Oe-Ds;if(ae<0){let ge=Oe/Ds;X.position.lerpVectors(hc,dr,ge),X.position.y+=Math.sin(ge*Math.PI)*.35,X.rotation.x+=H*15,it=1}else it=0,_e&&(_e.group.visible=!0,_e.goalAt(ae),B=_e.glow(ae),ae>_e.time&&(Oe=-1,Ce=r?-1:.9,_e.group.visible=!1));$=!0}else X.position.copy(hc),it=At(1-Math.exp(-H*8),it,O),$||($=it!==O),Ce>=0&&($=!0,(X.children.length>0||Re)&&(Ce-=H),Ce<0&&Gi());X.scale.setScalar(Math.max(1e-4,it)),X.visible=it>.01&&X.children.length>0,$||($=De!==O);let I=Cs(vi(s.boost,s.boostColor)??"#ffffff"),te=Ae?.light??I,ce=r?1:.88+.12*Math.sin(Ie*53)*Math.sin(Ie*31);if(p.u.uGlowA.value.set(te.r*Ve*ce,te.g*Ve*ce,te.b*Ve*ce,1.15),E.vent.color.copy(te).lerp(new Ue(1,1,1),Ve*.6).multiplyScalar(.35+1.9*Ve),_e&&p.u.uGlowB.value.set(_e.light.r*B,_e.light.g*B,_e.light.b*B,3.4),B>.01&&_e?(v.color.setRGB(_e.light.r,_e.light.g,_e.light.b,Ht),v.position.set(0,1.6,Is.z-1.6),v.intensity=95*B):(v.color.setRGB(te.r,te.g,te.b,Ht),v.position.set(0,.75,-1.75),v.intensity=5*Ve*ce),!ee){let ae=r&&!le.size?1:1-Math.exp(-H*Y);F.yaw=At(ae,F.yaw,y.yaw),F.pitch=At(ae,F.pitch,y.pitch),F.dist=At(ae,F.dist,y.dist),F.target.set(At(ae,F.target.x,y.target.x),At(ae,F.target.y,y.target.y),At(ae,F.target.z,y.target.z)),ee=F.yaw===y.yaw&&F.pitch===y.pitch&&F.dist===y.dist&&F.target.equals(y.target),ee&&(Y=5)}if(Tu(M,F),!r){let ge=(Oe>Ds&&_e?Math.exp(-Math.max(0,Oe-Ds-_e.peak)*4)*(Oe-Ds>=_e.peak?.05:.006):0)+lt*.0028;if(ge>1e-4){let Be=Oe>0?Oe:Ie;M.position.x+=Math.sin(Be*71)*ge,M.position.y+=Math.sin(Be*59+1)*ge}}return $||!ee},xi=()=>{l.info.reset(),l.setViewport(0,0,n.clientWidth||1,n.clientHeight||1),c.jitter(M,Xe),p.u.uTurn.value=Xe*2.4,Xe||(l.shadowMap.needsUpdate=!0),h&&(p.floor.visible=!1,h.render(f,M),p.floor.visible=!0),c.render(f,M,Xe),It++,Wt.calls=l.info.render.calls,Wt.triangles=l.info.render.triangles},In=H=>{if(he=0,a||!ze)return;let $=ue?H-ue:0,_=ue?Math.min(.05,$/1e3):1/60;ue=H,$&&$<200&&!Xe&&c.pace($);let L=Ns(_);L&&(Xe=0);let O=!le.size&&(Oe<0||Oe>Ds);O&&oe&&V(),xi(),oe&&!$e&&($e=!0,e.onReady?.()),L||Xe++,cancelAnimationFrame(he),he=0,L||Xe<=oc||O&&j()?he=requestAnimationFrame(In):(ue=0,oe&&!_t&&Fs())},Fs=()=>{if(_t=!0,_e||T(),!Ae||!_e)return;let H=zn.boost("flame",null,oe.vents),$=zn.goal("champions",null,dr),_=zn.goal("fireball",null,dr),L=new Hn;for(let O of[H,$,_])O.group.visible=!0,L.add(O.group);l.compileAsync(L,x,f).catch(()=>{}).finally(()=>{H.dispose(),$.dispose(),_.dispose()})};function wt(){Xe=0,!he&&!a&&ze&&(he=requestAnimationFrame(In))}let Os=()=>{let H=Math.max(1,n.clientWidth),$=Math.max(1,n.clientHeight);l.setSize(H,$,!1),c.setSize(u.width,u.height),h?.setSize(u.width,u.height),Xe=0,M.aspect=H/$,M.updateProjectionMatrix(),Ee(!1),F.dist=y.dist,oe&&ze&&xi(),wt()},_i=new ResizeObserver(Os);_i.observe(n);let Bs=new IntersectionObserver(([H])=>{ze=H.isIntersecting,ue=0,wt()});Bs.observe(n);let bi=H=>H.preventDefault(),Hs=()=>{S=!0,C="",f.environment=d.environment=lc(l),U.draw(),wt()};u.addEventListener("webglcontextlost",bi),u.addEventListener("webglcontextrestored",Hs),E.setFinish(s),go(E,s),p.setTeam(s.team),M.aspect=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight),Ee(!0),F.yaw=y.yaw+(r?0:.5),F.pitch=y.pitch,F.dist=y.dist,F.target.copy(y.target),Os(),ut(s.car);let Gi=()=>{_e||T(),_e.group.visible=!1,Oe=0,Ce=-1,wt()},Wi={setLook(H){let $=s;s={...H},k($)!==k(H)&&(S=!0),($.finish!==H.finish||$.decal!==H.decal||$.primary!==H.primary||$.secondary!==H.secondary)&&E.setFinish(H),($.wheels!==H.wheels||$.wheelColor!==H.wheelColor)&&(oe?.setWheels(H.wheels),go(E,H)),($.boost!==H.boost||$.boostColor!==H.boostColor)&&Jt(),_e&&($.goal!==H.goal||$.goalColor!==H.goalColor)&&T(),$.goal!==H.goal&&o==="goal"&&Gi(),$.boost!==H.boost&&o==="boost"&&Wi.boostOn(r?2.2:void 0),$.team!==H.team&&(r||(we=Math.min(we,-.55)),p.setTeam(H.team)),$.car!==H.car&&ut(H.car),wt()},setView(H){H!==o&&(o=H,H==="goal"?(me(),Ce=.75):(Ce=-1,Oe=-1,_e&&(_e.group.visible=!1)),H==="boost"?Wi.boostOn(r?2.2:void 0):ot=Math.min(ot,Ie),Y=5,Ee(!0),wt())},boostOn(H){N()||(Ie=10,Je=10),ot=H?Ie+H:1e9,wt()},boostOff(){ot=Math.min(ot,Ie),wt()},playGoal(){o!=="goal"&&Wi.setView("goal"),Gi()},thumb(H,$){ke.set(H,$),wt()},setReducedMotion(H){r=H,wt()},advance(H){cancelAnimationFrame(he),he=0,ue=0;let $=!0;for(let _=H;_>1e-6;_-=1/60)$=Ns(Math.min(_,1/60));if(oe)for(;j();)V();if(Xe=0,xi(),!$&&H>=.1)for(;Xe<oc;)Xe++,xi();return wt(),u},stats:()=>({frames:It,calls:Wt.calls,triangles:Wt.triangles,programs:l.info.programs?.length??0,scale:c.scale}),dispose(){a=!0,cancelAnimationFrame(he),Z.abort(),z.dispose(),_i.disconnect(),Bs.disconnect(),ke.clear(),u.removeEventListener("webglcontextlost",bi),u.removeEventListener("webglcontextrestored",Hs),Ae?.dispose(),_e?.dispose(),p.dispose(),E.dispose();for(let H of Q.values())H.group.traverse($=>$.geometry?.dispose());X.traverse(H=>H.geometry?.dispose()),c.dispose(),h?.dispose(),U.target.dispose(),w.t.dispose(),R.t.dispose(),f.environment?.dispose(),l.dispose(),l.forceContextLoss(),u.remove()}};return Wi};export{kh as DEFAULT_CONFIG,Ev as createGarage,Wg as parseConfig};
