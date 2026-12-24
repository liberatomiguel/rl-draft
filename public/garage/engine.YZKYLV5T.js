var Pu=Object.defineProperty;var Lu=(n,e,t)=>e in n?Pu(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var se=(n,e,t)=>Lu(n,typeof e!="symbol"?e+"":e,t);var Iu=0,gc=1,Du=2;var xh=1,Uu=2,$n=3,Fn=0,Xt=1,Nt=2,mn=0,ls=1,fs=2,vc=3,yc=4,Cn=5,Ci=100,Nu=101,Fu=102,Ou=103,Bu=104,ku=200,ei=201,Hu=202,zu=203,ua=204,En=205,Vu=206,Gu=207,Wu=208,Xu=209,qu=210,Zu=211,Yu=212,Il=213,Dl=214,fa=0,da=1,pa=2,ds=3,ma=4,ga=5,va=6,ya=7,_h=0,$u=1,Ju=2,gi=0,Ku=1,ju=2,Qu=3,ef=4,Ul=5,tf=6,nf=7;var bh=300,ps=301,ms=302,xa=303,_a=304,ao=306,gs=1e3,Ii=1001,ba=1002,Sn=1003,sf=1004;var dr=1005;var un=1006,Po=1007;var bn=1008;var Tn=1009,Mh=1010,Sh=1011,Js=1012,Nl=1013,Di=1014,Kn=1015,Oi=1016,Fl=1017,Ol=1018,vs=1020,Eh=35902,Th=1021,wh=1022,Mn=1023,Ah=1024,Rh=1025,cs=1026,ys=1027,Ch=1028,Bl=1029,Ph=1030,kl=1031;var Hl=1033,Fr=33776,Or=33777,Br=33778,kr=33779,Ma=35840,Sa=35841,Ea=35842,Ta=35843,wa=36196,Aa=37492,Ra=37496,Ca=37808,Pa=37809,La=37810,Ia=37811,Da=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,Ba=37817,ka=37818,Ha=37819,za=37820,Va=37821,Hr=36492,Ga=36494,Wa=36495,Lh=36283,Xa=36284,qa=36285,Za=36286;var zr=2300,Ya=2301,Lo=2302,xc=2400,_c=2401,bc=2402;var rf=3200,of=3201;var Ih=0,af=1,mi="",Ht="srgb",As="srgb-linear",lo="linear",mt="srgb";var Zi=7680;var Mc=519,lf=512,cf=513,hf=514,Dh=515,uf=516,ff=517,df=518,pf=519,Sc=35044;var Ec="300 es",jn=2e3,Vr=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Io=Math.PI/180,$a=180/Math.PI;function sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function mf(n,e){return(n%e+e)%e}function Do(n,e,t){return(1-t)*n+t*e}function ks(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],b=s[1],_=s[4],y=s[7],L=s[2],w=s[5],R=s[8];return r[0]=o*v+a*b+l*L,r[3]=o*g+a*_+l*w,r[6]=o*p+a*y+l*R,r[1]=c*v+h*b+f*L,r[4]=c*g+h*_+f*w,r[7]=c*p+h*y+f*R,r[2]=u*v+d*b+m*L,r[5]=u*g+d*_+m*w,r[8]=u*p+d*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uo.makeScale(e,t)),this}rotate(e){return this.premultiply(Uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uo=new Je;function Uh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gf(){let n=Gr("canvas");return n.style.display="block",n}var Tc={};function Xs(n){n in Tc||(Tc[n]=!0,console.warn(n))}function vf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function yf(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:As,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(n.r=Qn(n.r),n.g=Qn(n.g),n.b=Qn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?lo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wc=[.64,.33,.3,.6,.15,.06],Ac=[.2126,.7152,.0722],Rc=[.3127,.329],Cc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[As]:{primaries:wc,whitePoint:Rc,transfer:lo,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:Ac,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:wc,whitePoint:Rc,transfer:mt,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:Ac,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});var Yi,Ja=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yi===void 0&&(Yi=Gr("canvas")),Yi.width=e.width,Yi.height=e.height;let i=Yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qn(t[i]/255)*255):t[i]=Qn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_f=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(No(s[o].image)):r.push(No(s[o]))}else r=No(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,fn=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=un,o=bn,a=Mn,l=Tn,c=n.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=sr(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=bh;fn.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,L=(p+1)/2,w=(h+u)/4,R=(f+v)/4,D=(m+g)/4;return _>y&&_>L?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=R/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=w/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=R/r,s=D/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Ka{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xr=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(f!==v||l!==u||c!==d||h!==m){let g=1-a,p=l*u+c*d+h*m+f*v,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let L=Math.sqrt(_),w=Math.atan2(L,p*b);g=Math.sin(g*w)/L,a=Math.sin(a*w)/L}let y=a*b;if(l=l*g+u*y,c=c*g+d*y,h=h*g+m*y,f=f*g+v*y,g===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fo.copy(this).projectOnVector(e),this.sub(Fo)}reflect(e){return this.sub(Fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new A,Lc=new On,wn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pr.copy(i.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),mr.subVectors(this.max,Hs),$i.subVectors(e.a,Hs),Ji.subVectors(e.b,Hs),Ki.subVectors(e.c,Hs),ci.subVectors(Ji,$i),hi.subVectors(Ki,Ji),Mi.subVectors($i,Ki);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Mi.z,Mi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Mi.z,0,-Mi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Mi.y,Mi.x,0];return!Oo(t,$i,Ji,Ki,mr)||(t=[1,0,0,0,1,0,0,0,1],!Oo(t,$i,Ji,Ki,mr))?!1:(gr.crossVectors(ci,hi),t=[gr.x,gr.y,gr.z],Oo(t,$i,Ji,Ki,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Wn=[new A,new A,new A,new A,new A,new A,new A,new A],yn=new A,pr=new wn,$i=new A,Ji=new A,Ki=new A,ci=new A,hi=new A,Mi=new A,Hs=new A,mr=new A,gr=new A,Si=new A;function Oo(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Si.fromArray(n,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Mf=new wn,zs=new A,Bo=new A,Ks=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Mf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Bo)),this.expandByPoint(zs.copy(e.center).sub(Bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new A,ko=new A,vr=new A,ui=new A,Ho=new A,yr=new A,zo=new A,Qa=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ko.copy(e).add(t).multiplyScalar(.5),vr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vr),a=ui.dot(this.direction),l=-ui.dot(vr),c=ui.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ko).addScaledVector(vr,u),d}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);let i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,s,r){Ho.subVectors(t,e),yr.subVectors(i,e),zo.crossVectors(Ho,yr);let o=this.direction.dot(zo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let l=a*this.direction.dot(yr.crossVectors(ui,yr));if(l<0)return null;let c=a*this.direction.dot(Ho.cross(ui));if(c<0||l+c>o)return null;let h=-a*ui.dot(zo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,v,g)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sf,e,Ef)}lookAt(e,t,i){let s=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),fi.crossVectors(i,cn),fi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),fi.crossVectors(i,cn)),fi.normalize(),xr.crossVectors(cn,fi),s[0]=fi.x,s[4]=xr.x,s[8]=cn.x,s[1]=fi.y,s[5]=xr.y,s[9]=cn.y,s[2]=fi.z,s[6]=xr.z,s[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],b=i[3],_=i[7],y=i[11],L=i[15],w=s[0],R=s[4],D=s[8],E=s[12],S=s[1],P=s[5],G=s[9],k=s[13],X=s[2],te=s[6],Y=s[10],ie=s[14],Z=s[3],ue=s[7],xe=s[11],Le=s[15];return r[0]=o*w+a*S+l*X+c*Z,r[4]=o*R+a*P+l*te+c*ue,r[8]=o*D+a*G+l*Y+c*xe,r[12]=o*E+a*k+l*ie+c*Le,r[1]=h*w+f*S+u*X+d*Z,r[5]=h*R+f*P+u*te+d*ue,r[9]=h*D+f*G+u*Y+d*xe,r[13]=h*E+f*k+u*ie+d*Le,r[2]=m*w+v*S+g*X+p*Z,r[6]=m*R+v*P+g*te+p*ue,r[10]=m*D+v*G+g*Y+p*xe,r[14]=m*E+v*k+g*ie+p*Le,r[3]=b*w+_*S+y*X+L*Z,r[7]=b*R+_*P+y*te+L*ue,r[11]=b*D+_*G+y*Y+L*xe,r[15]=b*E+_*k+y*ie+L*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+v*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+t*c*f-t*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*f+t*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],b=f*g*c-v*u*c+v*l*d-a*g*d-f*l*p+a*u*p,_=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,y=h*v*c-m*f*c+m*a*d-o*v*d-h*a*p+o*f*p,L=m*f*l-h*v*l-m*a*u+o*v*u+h*a*g-o*f*g,w=t*b+i*_+s*y+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=b*R,e[1]=(v*u*r-f*g*r-v*s*d+i*g*d+f*s*p-i*u*p)*R,e[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*p+i*l*p)*R,e[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*R,e[4]=_*R,e[5]=(h*g*r-m*u*r+m*s*d-t*g*d-h*s*p+t*u*p)*R,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*R,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*d+t*l*d)*R,e[8]=y*R,e[9]=(m*f*r-h*v*r-m*i*d+t*v*d+h*i*p-t*f*p)*R,e[10]=(o*v*r-m*a*r+m*i*c-t*v*c-o*i*p+t*a*p)*R,e[11]=(h*a*r-o*f*r-h*i*c+t*f*c+o*i*d-t*a*d)*R,e[12]=L*R,e[13]=(h*v*s-m*f*s+m*i*u-t*v*u-h*i*g+t*f*g)*R,e[14]=(m*a*s-o*v*s-m*i*l+t*v*l+o*i*g-t*a*g)*R,e[15]=(o*f*s-h*a*s+h*i*l-t*f*l-o*i*u+t*a*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,v=o*h,g=o*f,p=a*f,b=l*c,_=l*h,y=l*f,L=i.x,w=i.y,R=i.z;return s[0]=(1-(v+p))*L,s[1]=(d+y)*L,s[2]=(m-_)*L,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+_)*R,s[9]=(g-b)*R,s[10]=(1-(u+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);let c=1/r,h=1/o,f=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=jn){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,m;if(a===jn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Vr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=jn){let l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(o-r),u=(t+e)*c,d=(i+s)*h,m,v;if(a===jn)m=(o+r)*f,v=-2*f;else if(a===Vr)m=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ji=new A,xn=new gt,Sf=new A(0,0,0),Ef=new A(1,1,1),fi=new A,xr=new A,cn=new A,Ic=new gt,Dc=new On,Bn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tf=0,Uc=new A,Qi=new On,qn=new gt,_r=new A,Vs=new A,wf=new A,Af=new On,Nc=new A(1,0,0),Fc=new A(0,1,0),Oc=new A(0,0,1),Bc={type:"added"},Rf={type:"removed"},es={type:"childadded",child:null},Vo={type:"childremoved",child:null},en=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Bn,i=new On,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Je}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Fc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Fc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_r.copy(e):_r.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Vs,_r,this.up):qn.lookAt(_r,Vs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(qn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bc),es.child=e,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rf),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bc),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new A(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new A,Zn=new A,Go=new A,Yn=new A,ts=new A,ns=new A,kc=new A,Wo=new A,Xo=new A,qo=new A,Zo=new ft,Yo=new ft,$o=new ft,Pi=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),Zn.subVectors(i,t),Go.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Zn),l=_n.dot(Go),c=Zn.dot(Zn),h=Zn.dot(Go),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zo.setScalar(0),Yo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(e,t),Yo.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(Yo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),Zn.subVectors(e,t),_n.cross(Zn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),_n.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ts.subVectors(s,i),ns.subVectors(r,i),Wo.subVectors(e,i);let l=ts.dot(Wo),c=ns.dot(Wo);if(l<=0&&c<=0)return t.copy(i);Xo.subVectors(e,s);let h=ts.dot(Xo),f=ns.dot(Xo);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(ts,o);qo.subVectors(e,r);let d=ts.dot(qo),m=ns.dot(qo);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(ns,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return kc.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(kc,a);let p=1/(g+v+u);return o=v*p,a=u*p,t.copy(i).addScaledVector(ts,o).addScaledVector(ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},br={h:0,s:0,l:0};function Jo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=mf(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Jo(o,r,e+1/3),this.g=Jo(o,r,e),this.b=Jo(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Nh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ct.fromWorkingColorSpace($t.copy(this),e),Math.round(zt($t.r*255,0,255))*65536+Math.round(zt($t.g*255,0,255))*256+Math.round(zt($t.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace($t.copy(this),t);let i=$t.r,s=$t.g,r=$t.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ht){ct.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,s=$t.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(br);let i=Do(di.h,br.h,t),s=Do(di.s,br.s,t),r=Do(di.l,br.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Ie;Ie.NAMES=Nh;var Cf=0,Ui=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=sr(),this.name="",this.blending=ls,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=En,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ua&&(i.blendSrc=this.blendSrc),this.blendDst!==En&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gn=class extends Ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new A,Mr=new ye,Rt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sc,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXY(t,Mr.x,Mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ks(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ks(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ks(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ks(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ks(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sc&&(e.usage=this.usage),e}};var Zr=class extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yr=class extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ht=class extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pf=0,pn=new gt,Ko=new en,is=new A,hn=new wn,Gs=new wn,kt=new A,Ct=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uh(e)?Yr:Zr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return Ko.lookAt(e),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(hn.min,Gs.min),hn.expandByPoint(kt),kt.addVectors(hn.max,Gs.max),hn.expandByPoint(kt)):(hn.expandByPoint(Gs.min),hn.expandByPoint(Gs.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(e,c),kt.add(is)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new A,l[D]=new A;let c=new A,h=new A,f=new A,u=new ye,d=new ye,m=new ye,v=new A,g=new A;function p(D,E,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[D].add(v),a[E].add(v),a[S].add(v),l[D].add(g),l[E].add(g),l[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,E=b.length;D<E;++D){let S=b[D],P=S.start,G=S.count;for(let k=P,X=P+G;k<X;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new A,y=new A,L=new A,w=new A;function R(D){L.fromBufferAttribute(s,D),w.copy(L);let E=a[D];_.copy(E),_.sub(L.multiplyScalar(L.dot(E))).normalize(),y.crossVectors(w,E);let P=y.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,P)}for(let D=0,E=b.length;D<E;++D){let S=b[D],P=S.start,G=S.count;for(let k=P,X=P+G;k<X;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,f=new A;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Rt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new gt,Ei=new Qa,Sr=new Ks,zc=new A,Er=new A,Tr=new A,wr=new A,jo=new A,Ar=new A,Vc=new A,Rr=new A,it=class extends en{constructor(e=new Ct,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(jo.fromBufferAttribute(f,e),o?Ar.addScaledVector(jo,h):Ar.addScaledVector(jo.sub(t),h))}t.add(Ar)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(Sr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Sr,zc)===null||Ei.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Hc.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(Hc),!(i.boundingBox!==null&&Ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,L=_;y<L;y+=3){let w=a.getX(y),R=a.getX(y+1),D=a.getX(y+2);s=Cr(this,p,e,i,c,h,f,w,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Cr(this,o,e,i,c,h,f,b,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,L=_;y<L;y+=3){let w=y,R=y+1,D=y+2;s=Cr(this,p,e,i,c,h,f,w,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=g,_=g+1,y=g+2;s=Cr(this,o,e,i,c,h,f,b,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lf(n,e,t,i,s,r,o,a){let l;if(e.side===Xt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Fn,a),l===null)return null;Rr.copy(a),Rr.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:n}}function Cr(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Er),n.getVertexPosition(l,Tr),n.getVertexPosition(c,wr);let h=Lf(n,e,t,i,Er,Tr,wr,Vc);if(h){let f=new A;Pi.getBarycoord(Vc,Er,Tr,wr,f),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,f,new ye)),r&&(h.uv1=Pi.getInterpolatedAttribute(r,a,l,c,f,new ye)),o&&(h.normal=Pi.getInterpolatedAttribute(o,a,l,c,f,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new A,materialIndex:0};Pi.getNormal(Er,Tr,wr,u.normal),h.face=u,h.barycoord=f}return h}var kn=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function m(v,g,p,b,_,y,L,w,R,D,E){let S=y/R,P=L/D,G=y/2,k=L/2,X=w/2,te=R+1,Y=D+1,ie=0,Z=0,ue=new A;for(let xe=0;xe<Y;xe++){let Le=xe*P-k;for(let Re=0;Re<te;Re++){let rt=Re*S-G;ue[v]=rt*b,ue[g]=Le*_,ue[p]=X,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[g]=0,ue[p]=w>0?1:-1,h.push(ue.x,ue.y,ue.z),f.push(Re/R),f.push(1-xe/D),ie+=1}}for(let xe=0;xe<D;xe++)for(let Le=0;Le<R;Le++){let Re=u+Le+te*xe,rt=u+Le+te*(xe+1),K=u+(Le+1)+te*(xe+1),oe=u+(Le+1)+te*xe;l.push(Re,rt,oe),l.push(rt,K,oe),Z+=6}a.addGroup(d,Z,E),d+=Z,u+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=xs(n[t]);for(let s in i)e[s]=i[s]}return e}function If(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Df={clone:xs,merge:Qt},Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_s=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new A,Gc=new ye,Wc=new ye,Ut=class extends _s{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Wc),t.subVectors(Wc,Gc)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ss=-90,rs=1,el=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ss,rs,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ss,rs,e,t);r.layers=this.layers,this.add(r);let o=new Ut(ss,rs,e,t);o.layers=this.layers,this.add(o);let a=new Ut(ss,rs,e,t);a.layers=this.layers,this.add(a);let l=new Ut(ss,rs,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$r=class extends fn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $r(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:mn});r.uniforms.tEquirect.value=t;let o=new it(s,r),a=t.minFilter;return t.minFilter===bn&&(t.minFilter=un),new el(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Qo=new A,Ff=new A,Of=new Je,Jn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qo.subVectors(i,t).cross(Ff.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Qo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Of.getNormalMatrix(e),s=this.coplanarPoint(Qo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ti=new Ks,Pr=new A,js=class{constructor(e=new Jn,t=new Jn,i=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],b=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,g-d,y-p).normalize(),i[1].setComponents(l+r,u+c,g+d,y+p).normalize(),i[2].setComponents(l+o,u+h,g+m,y+b).normalize(),i[3].setComponents(l-o,u-h,g-m,y-b).normalize(),i[4].setComponents(l-a,u-f,g-v,y-_).normalize(),t===jn)i[5].setComponents(l+a,u+f,g+v,y+_).normalize();else if(t===Vr)i[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pr.x=s.normal.x>0?e.max.x:e.min.x,Pr.y=s.normal.y>0?e.max.y:e.min.y,Pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Oh(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Bf(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jt=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*u-o;for(let _=0;_<c;_++){let y=_*f-r;m.push(y,-b,0),v.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,y=b+c*(p+1),L=b+1+c*(p+1),w=b+1+c*p;d.push(_,y,w),d.push(y,L,w)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},kf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hd=`vec3 transformedNormal = objectNormal;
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
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fd=`PhysicalMaterial material;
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
#endif`,Od=`struct PhysicalMaterial {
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
}`,Bd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yd=`#if defined( USE_POINTS_UV )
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
#endif`,$d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,w0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,Z0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ep=`#define LAMBERT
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
}`,tp=`#define LAMBERT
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
}`,np=`#define MATCAP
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
}`,ip=`#define MATCAP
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
}`,sp=`#define NORMAL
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
}`,rp=`#define NORMAL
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
}`,op=`#define PHONG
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
}`,ap=`#define PHONG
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
}`,lp=`#define STANDARD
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
}`,cp=`#define STANDARD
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
}`,hp=`#define TOON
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
}`,up=`#define TOON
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
}`,fp=`uniform float size;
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
}`,dp=`uniform vec3 diffuse;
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
}`,pp=`#include <common>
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
}`,mp=`uniform vec3 color;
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
}`,gp=`uniform float rotation;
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
}`,vp=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:kf,alphahash_pars_fragment:Hf,alphamap_fragment:zf,alphamap_pars_fragment:Vf,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:Xf,aomap_pars_fragment:qf,batching_pars_vertex:Zf,batching_vertex:Yf,begin_vertex:$f,beginnormal_vertex:Jf,bsdfs:Kf,iridescence_fragment:jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:ed,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:sd,color_pars_fragment:rd,color_pars_vertex:od,color_vertex:ad,common:ld,cube_uv_reflection_fragment:cd,defaultnormal_vertex:hd,displacementmap_pars_vertex:ud,displacementmap_vertex:fd,emissivemap_fragment:dd,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:vd,envmap_common_pars_fragment:yd,envmap_pars_fragment:xd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Ld,envmap_vertex:bd,fog_vertex:Md,fog_pars_vertex:Sd,fog_fragment:Ed,fog_pars_fragment:Td,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Ad,lights_lambert_fragment:Rd,lights_lambert_pars_fragment:Cd,lights_pars_begin:Pd,lights_toon_fragment:Id,lights_toon_pars_fragment:Dd,lights_phong_fragment:Ud,lights_phong_pars_fragment:Nd,lights_physical_fragment:Fd,lights_physical_pars_fragment:Od,lights_fragment_begin:Bd,lights_fragment_maps:kd,lights_fragment_end:Hd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Gd,logdepthbuf_vertex:Wd,map_fragment:Xd,map_pars_fragment:qd,map_particle_fragment:Zd,map_particle_pars_fragment:Yd,metalnessmap_fragment:$d,metalnessmap_pars_fragment:Jd,morphinstance_vertex:Kd,morphcolor_vertex:jd,morphnormal_vertex:Qd,morphtarget_pars_vertex:e0,morphtarget_vertex:t0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:o0,normalmap_pars_fragment:a0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:d0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:v0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:b0,shadowmap_vertex:M0,shadowmask_pars_fragment:S0,skinbase_vertex:E0,skinning_pars_vertex:T0,skinning_vertex:w0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:I0,transmission_pars_fragment:D0,uv_pars_fragment:U0,uv_pars_vertex:N0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:k0,backgroundCube_vert:H0,backgroundCube_frag:z0,cube_vert:V0,cube_frag:G0,depth_vert:W0,depth_frag:X0,distanceRGBA_vert:q0,distanceRGBA_frag:Z0,equirect_vert:Y0,equirect_frag:$0,linedashed_vert:J0,linedashed_frag:K0,meshbasic_vert:j0,meshbasic_frag:Q0,meshlambert_vert:ep,meshlambert_frag:tp,meshmatcap_vert:np,meshmatcap_frag:ip,meshnormal_vert:sp,meshnormal_frag:rp,meshphong_vert:op,meshphong_frag:ap,meshphysical_vert:lp,meshphysical_frag:cp,meshtoon_vert:hp,meshtoon_frag:up,points_vert:fp,points_frag:dp,shadow_vert:pp,shadow_frag:mp,sprite_vert:gp,sprite_frag:vp},he={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Nn={basic:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ie(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Qt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Qt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ie(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Qt([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Qt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Qt([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Qt([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Qt([he.common,he.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Qt([he.lights,he.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Nn.physical={uniforms:Qt([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Lr={r:0,b:0,g:0},wi=new Bn,yp=new gt;function xp(n,e,t,i,s,r,o){let a=new Ie(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1,y=m(b);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===ao)?(h===void 0&&(h=new it(new kn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:xs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(_.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yp.makeRotationFromEuler(wi)),h.material.toneMapped=ct.getTransfer(y.colorSpace)!==mt,(f!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new it(new Jt(2,2),new yt({name:"BackgroundMaterial",uniforms:xs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ct.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,_){b.getRGB(Lr,Fh(n)),i.buffers.color.setClear(Lr.r,Lr.g,Lr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:v,addToRenderList:g}}function _p(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,P,G,k,X){let te=!1,Y=f(k,G,P);r!==Y&&(r=Y,c(r.object)),te=d(S,k,G,X),te&&m(S,k,G,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,y(S,P,G,k),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,P,G){let k=G.wireframe===!0,X=i[S.id];X===void 0&&(X={},i[S.id]=X);let te=X[P.id];te===void 0&&(te={},X[P.id]=te);let Y=te[k];return Y===void 0&&(Y=u(l()),te[k]=Y),Y}function u(S){let P=[],G=[],k=[];for(let X=0;X<t;X++)P[X]=0,G[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:k,object:S,attributes:{},index:null}}function d(S,P,G,k){let X=r.attributes,te=P.attributes,Y=0,ie=G.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let xe=X[Z],Le=te[Z];if(Le===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(Le=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(Le=S.instanceColor)),xe===void 0||xe.attribute!==Le||Le&&xe.data!==Le.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function m(S,P,G,k){let X={},te=P.attributes,Y=0,ie=G.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let xe=te[Z];xe===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor));let Le={};Le.attribute=xe,xe&&xe.data&&(Le.data=xe.data),X[Z]=Le,Y++}r.attributes=X,r.attributesNum=Y,r.index=k}function v(){let S=r.newAttributes;for(let P=0,G=S.length;P<G;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){let G=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;G[S]=1,k[S]===0&&(n.enableVertexAttribArray(S),k[S]=1),X[S]!==P&&(n.vertexAttribDivisor(S,P),X[S]=P)}function b(){let S=r.newAttributes,P=r.enabledAttributes;for(let G=0,k=P.length;G<k;G++)P[G]!==S[G]&&(n.disableVertexAttribArray(G),P[G]=0)}function _(S,P,G,k,X,te,Y){Y===!0?n.vertexAttribIPointer(S,P,G,X,te):n.vertexAttribPointer(S,P,G,k,X,te)}function y(S,P,G,k){v();let X=k.attributes,te=G.getAttributes(),Y=P.defaultAttributeValues;for(let ie in te){let Z=te[ie];if(Z.location>=0){let ue=X[ie];if(ue===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let xe=ue.normalized,Le=ue.itemSize,Re=e.get(ue);if(Re===void 0)continue;let rt=Re.buffer,K=Re.type,oe=Re.bytesPerElement,Ae=K===n.INT||K===n.UNSIGNED_INT||ue.gpuType===Nl;if(ue.isInterleavedBufferAttribute){let ae=ue.data,Ne=ae.stride,He=ue.offset;if(ae.isInstancedInterleavedBuffer){for(let je=0;je<Z.locationSize;je++)p(Z.location+je,ae.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let je=0;je<Z.locationSize;je++)g(Z.location+je);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let je=0;je<Z.locationSize;je++)_(Z.location+je,Le/Z.locationSize,K,xe,Ne*oe,(He+Le/Z.locationSize*je)*oe,Ae)}else{if(ue.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae,ue.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ae=0;ae<Z.locationSize;ae++)g(Z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let ae=0;ae<Z.locationSize;ae++)_(Z.location+ae,Le/Z.locationSize,K,xe,Le*oe,Le/Z.locationSize*ae*oe,Ae)}}else if(Y!==void 0){let xe=Y[ie];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Z.location,xe);break;case 3:n.vertexAttrib3fv(Z.location,xe);break;case 4:n.vertexAttrib4fv(Z.location,xe);break;default:n.vertexAttrib1fv(Z.location,xe)}}}}b()}function L(){D();for(let S in i){let P=i[S];for(let G in P){let k=P[G];for(let X in k)h(k[X].object),delete k[X];delete P[G]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let G in P){let k=P[G];for(let X in k)h(k[X].object),delete k[X];delete P[G]}delete i[S.id]}function R(S){for(let P in i){let G=i[P];if(G[S.id]===void 0)continue;let k=G[S.id];for(let X in k)h(k[X].object),delete k[X];delete G[S.id]}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function bp(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v]*u[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Mn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Tn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Kn&&!D)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:w}}function Sp(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Jn,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,_=b*4,y=p.clippingState||null;l.value=y,y=h(m,u,_,d);for(let L=0;L!==_;++L)y[L]=t[L];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(f[_]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ep(n){let e=new WeakMap;function t(o,a){return a===xa?o.mapping=ps:a===_a&&(o.mapping=ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===_a)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tl(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var bs=class extends _s{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},as=4,Xc=[.125,.215,.35,.446,.526,.582],Li=20,ea=new bs,qc=new Ie,ta=null,na=0,ia=0,sa=!1,Ri=(1+Math.sqrt(5))/2,os=1/Ri,Zc=[new A(-Ri,os,0),new A(Ri,os,0),new A(-os,0,Ri),new A(os,0,Ri),new A(0,Ri,-os),new A(0,Ri,os),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ta=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ta,na,ia),this._renderer.xr.enabled=sa,e.scissorTest=!1,Ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ta=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:un,minFilter:un,generateMipmaps:!1,type:Oi,format:Mn,colorSpace:As,depthBuffer:!1},s=Yc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tp(r)),this._blurMaterial=wp(r,e,t)}return s}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,ea)}_sceneToCubeUV(e,t,i,s){let a=new Ut(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(qc),h.toneMapping=gi,h.autoClear=!1;let d=new gn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new it(new kn,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(qc),v=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Ir(s,b*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ps||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Ir(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ea)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zc[(s-r-1)%Zc.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new it(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Li-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);let p=[],b=0;for(let R=0;R<Li;++R){let D=R/v,E=Math.exp(-D*D/2);p.push(E),R===0?b+=E:R<g&&(b+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-i;let y=this._sizeLods[s],L=3*y*(s>_-as?s-_+as:0),w=4*(this._cubeSize-y);Ir(t,L,w,3*y,2*y),l.setRenderTarget(t),l.render(f,ea)}};function Tp(n){let e=[],t=[],i=[],s=n,r=n-as+1+Xc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-as?l=Xc[o-n+as-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let w=0;w<d;w++){let R=w%3*2/3-1,D=w>2?0:-1,E=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];b.set(E,v*m*w),_.set(u,g*m*w);let S=[w,w,w,w,w,w];y.set(S,p*m*w)}let L=new Ct;L.setAttribute("position",new Rt(b,v)),L.setAttribute("uv",new Rt(_,g)),L.setAttribute("faceIndex",new Rt(y,p)),e.push(L),s>as&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yc(n,e,t){let i=new rn(n,e,t);return i.texture.mapping=ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ir(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function wp(n,e,t){let i=new Float32Array(Li),s=new A(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function $c(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:mn,depthTest:!1,depthWrite:!1})}function Jc(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mn,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Ap(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xa||l===_a,h=l===ps||l===ms;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Ms(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ms(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Rp(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cp(n,e,t,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);for(let m in u.morphAttributes){let v=u.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)e.update(u[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let _=0,y=b.length;_<y;_+=3){let L=b[_+0],w=b[_+1],R=b[_+2];u.push(L,w,w,R,R,L)}}else if(m!==void 0){let b=m.array;v=m.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let L=_+0,w=_+1,R=_+2;u.push(L,w,w,R,R,L)}}else return;let g=new(Uh(u)?Yr:Zr)(u,1);g.version=v;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Pp(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),t.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),t.update(d,i,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function f(u,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Lp(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ip(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*L*4*f),R=new Xr(w,y,L,f);R.type=Kn,R.needsUpdate=!0;let D=_*4;for(let S=0;S<f;S++){let P=g[S],G=p[S],k=b[S],X=y*L*4*S;for(let te=0;te<P.count;te++){let Y=te*D;d===!0&&(s.fromBufferAttribute(P,te),w[X+Y+0]=s.x,w[X+Y+1]=s.y,w[X+Y+2]=s.z,w[X+Y+3]=0),m===!0&&(s.fromBufferAttribute(G,te),w[X+Y+4]=s.x,w[X+Y+5]=s.y,w[X+Y+6]=s.z,w[X+Y+7]=0),v===!0&&(s.fromBufferAttribute(k,te),w[X+Y+8]=s.x,w[X+Y+9]=s.y,w[X+Y+10]=s.z,w[X+Y+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new ye(y,L)},i.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Dp(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Jr=class extends fn{constructor(e,t,i,s,r,o,a,l,c,h=cs){if(h!==cs&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===cs&&(i=Di),i===void 0&&h===ys&&(i=vs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bh=new fn,Kc=new Jr(1,1),kh=new Xr,Hh=new ja,zh=new $r,jc=[],Qc=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Rs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function co(n,e){let t=Qc[e];t===void 0&&(t=new Int32Array(e),Qc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Up(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Np(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function Fp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Op(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Bp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;nh.set(i),n.uniformMatrix2fv(this.addr,!1,nh),Bt(t,i)}}function kp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;th.set(i),n.uniformMatrix3fv(this.addr,!1,th),Bt(t,i)}}function Hp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,i))return;eh.set(i),n.uniformMatrix4fv(this.addr,!1,eh),Bt(t,i)}}function zp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Gp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function Wp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Xp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function qp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Zp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Yp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function $p(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kc.compareFunction=Dh,r=Kc):r=Bh,t.setTexture2D(e||r,s)}function Jp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Hh,s)}function Kp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||zh,s)}function jp(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kh,s)}function Qp(n){switch(n){case 5126:return Up;case 35664:return Np;case 35665:return Fp;case 35666:return Op;case 35674:return Bp;case 35675:return kp;case 35676:return Hp;case 5124:case 35670:return zp;case 35667:case 35671:return Vp;case 35668:case 35672:return Gp;case 35669:case 35673:return Wp;case 5125:return Xp;case 36294:return qp;case 36295:return Zp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return jp}}function em(n,e){n.uniform1fv(this.addr,e)}function tm(n,e){let t=Rs(e,this.size,2);n.uniform2fv(this.addr,t)}function nm(n,e){let t=Rs(e,this.size,3);n.uniform3fv(this.addr,t)}function im(n,e){let t=Rs(e,this.size,4);n.uniform4fv(this.addr,t)}function sm(n,e){let t=Rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function rm(n,e){let t=Rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function om(n,e){let t=Rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function am(n,e){n.uniform1iv(this.addr,e)}function lm(n,e){n.uniform2iv(this.addr,e)}function cm(n,e){n.uniform3iv(this.addr,e)}function hm(n,e){n.uniform4iv(this.addr,e)}function um(n,e){n.uniform1uiv(this.addr,e)}function fm(n,e){n.uniform2uiv(this.addr,e)}function dm(n,e){n.uniform3uiv(this.addr,e)}function pm(n,e){n.uniform4uiv(this.addr,e)}function mm(n,e,t){let i=this.cache,s=e.length,r=co(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bh,r[o])}function gm(n,e,t){let i=this.cache,s=e.length,r=co(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hh,r[o])}function vm(n,e,t){let i=this.cache,s=e.length,r=co(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||zh,r[o])}function ym(n,e,t){let i=this.cache,s=e.length,r=co(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kh,r[o])}function xm(n){switch(n){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return om;case 5124:case 35670:return am;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return ym}}var nl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Qp(t.type)}},il=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xm(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},ra=/(\w+)(\])?(\[|\.)?/g;function ih(n,e){n.seq.push(e),n.map[e.id]=e}function _m(n,e,t){let i=n.name,s=i.length;for(ra.lastIndex=0;;){let r=ra.exec(i),o=ra.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ih(t,c===void 0?new nl(a,n,e):new il(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new sl(a),ih(t,f)),t=f}}}var us=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_m(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function sh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bm=37297,Mm=0;function Sm(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var rh=new Je;function Em(n){ct._getMatrix(rh,ct.workingColorSpace,n);let e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case lo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function oh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Sm(n.getShaderSource(e),o)}else return s}function Tm(n,e){let t=Em(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wm(n,e){let t;switch(e){case Ku:t="Linear";break;case ju:t="Reinhard";break;case Qu:t="Cineon";break;case ef:t="ACESFilmic";break;case tf:t="AgX";break;case nf:t="Neutral";break;case Ul:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dr=new A;function Am(){ct.getLuminanceCoefficients(Dr);let n=Dr.x.toFixed(4),e=Dr.y.toFixed(4),t=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Cm(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pm(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qs(n){return n!==""}function ah(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(n){return n.replace(Lm,Dm)}var Im=new Map;function Dm(n,e){let t=qe[e];if(t===void 0){let i=Im.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rl(t)}var Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(Um,Nm)}function Nm(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Fm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function Om(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bm(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function km(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case $u:e="ENVMAP_BLENDING_MIX";break;case Ju:e="ENVMAP_BLENDING_ADD";break}return e}function Hm(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zm(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fm(t),c=Om(t),h=Bm(t),f=km(t),u=Hm(t),d=Rm(t),m=Cm(r),v=s.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(g=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?qe.tonemapping_pars_fragment:"",t.toneMapping!==gi?wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Tm("linearToOutputTexel",t.outputColorSpace),Am(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),o=rl(o),o=ah(o,t),o=lh(o,t),a=rl(a),a=ah(a,t),a=lh(a,t),o=ch(o),a=ch(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+g+o,y=b+p+a,L=sh(s,s.VERTEX_SHADER,_),w=sh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,L),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(P){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(L).trim(),X=s.getShaderInfoLog(w).trim(),te=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,w);else{let ie=oh(s,L,"vertex"),Z=oh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+ie+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||X==="")&&(Y=!1);Y&&(P.diagnostics={runnable:te,programLog:G,vertexShader:{log:k,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(L),s.deleteShader(w),D=new us(s,v),E=Pm(s,v)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,bm)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=w,this}var Vm=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new al(e),t.set(e,i)),i}},al=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Gm(n,e,t,i,s,r,o){let a=new qr,l=new ol,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,P,G,k){let X=G.fog,te=k.geometry,Y=E.isMeshStandardMaterial?G.environment:null,ie=(E.isMeshStandardMaterial?t:e).get(E.envMap||Y),Z=ie&&ie.mapping===ao?ie.image.height:null,ue=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let xe=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Le=xe!==void 0?xe.length:0,Re=0;te.morphAttributes.position!==void 0&&(Re=1),te.morphAttributes.normal!==void 0&&(Re=2),te.morphAttributes.color!==void 0&&(Re=3);let rt,K,oe,Ae;if(ue){let Qe=Nn[ue];rt=Qe.vertexShader,K=Qe.fragmentShader}else rt=E.vertexShader,K=E.fragmentShader,l.update(E),oe=l.getVertexShaderID(E),Ae=l.getFragmentShaderID(E);let ae=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),He=k.isInstancedMesh===!0,je=k.isBatchedMesh===!0,tt=!!E.map,ke=!!E.matcap,bt=!!ie,N=!!E.aoMap,Et=!!E.lightMap,Ve=!!E.bumpMap,nt=!!E.normalMap,Ue=!!E.displacementMap,Pe=!!E.emissiveMap,Me=!!E.metalnessMap,T=!!E.roughnessMap,x=E.anisotropy>0,B=E.clearcoat>0,Q=E.dispersion>0,q=E.iridescence>0,V=E.sheen>0,Te=E.transmission>0,le=x&&!!E.anisotropyMap,ge=B&&!!E.clearcoatMap,ot=B&&!!E.clearcoatNormalMap,ne=B&&!!E.clearcoatRoughnessMap,ce=q&&!!E.iridescenceMap,Fe=q&&!!E.iridescenceThicknessMap,Be=V&&!!E.sheenColorMap,_e=V&&!!E.sheenRoughnessMap,st=!!E.specularMap,Ye=!!E.specularColorMap,pt=!!E.specularIntensityMap,U=Te&&!!E.transmissionMap,fe=Te&&!!E.thicknessMap,W=!!E.gradientMap,ee=!!E.alphaMap,de=E.alphaTest>0,me=!!E.alphaHash,Ge=!!E.extensions,xt=gi;E.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(xt=n.toneMapping);let It={shaderID:ue,shaderType:E.type,shaderName:E.name,vertexShader:rt,fragmentShader:K,defines:E.defines,customVertexShaderID:oe,customFragmentShaderID:Ae,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:je,batchingColor:je&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:As,alphaToCoverage:!!E.alphaToCoverage,map:tt,matcap:ke,envMap:bt,envMapMode:bt&&ie.mapping,envMapCubeUVHeight:Z,aoMap:N,lightMap:Et,bumpMap:Ve,normalMap:nt,displacementMap:u&&Ue,emissiveMap:Pe,normalMapObjectSpace:nt&&E.normalMapType===af,normalMapTangentSpace:nt&&E.normalMapType===Ih,metalnessMap:Me,roughnessMap:T,anisotropy:x,anisotropyMap:le,clearcoat:B,clearcoatMap:ge,clearcoatNormalMap:ot,clearcoatRoughnessMap:ne,dispersion:Q,iridescence:q,iridescenceMap:ce,iridescenceThicknessMap:Fe,sheen:V,sheenColorMap:Be,sheenRoughnessMap:_e,specularMap:st,specularColorMap:Ye,specularIntensityMap:pt,transmission:Te,transmissionMap:U,thicknessMap:fe,gradientMap:W,opaque:E.transparent===!1&&E.blending===ls&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:de,alphaHash:me,combine:E.combine,mapUv:tt&&v(E.map.channel),aoMapUv:N&&v(E.aoMap.channel),lightMapUv:Et&&v(E.lightMap.channel),bumpMapUv:Ve&&v(E.bumpMap.channel),normalMapUv:nt&&v(E.normalMap.channel),displacementMapUv:Ue&&v(E.displacementMap.channel),emissiveMapUv:Pe&&v(E.emissiveMap.channel),metalnessMapUv:Me&&v(E.metalnessMap.channel),roughnessMapUv:T&&v(E.roughnessMap.channel),anisotropyMapUv:le&&v(E.anisotropyMap.channel),clearcoatMapUv:ge&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(E.sheenRoughnessMap.channel),specularMapUv:st&&v(E.specularMap.channel),specularColorMapUv:Ye&&v(E.specularColorMap.channel),specularIntensityMapUv:pt&&v(E.specularIntensityMap.channel),transmissionMapUv:U&&v(E.transmissionMap.channel),thicknessMapUv:fe&&v(E.thicknessMap.channel),alphaMapUv:ee&&v(E.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(nt||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!te.attributes.uv&&(tt||ee),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ne,skinning:k.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:tt&&E.map.isVideoTexture===!0&&ct.getTransfer(E.map.colorSpace)===mt,decodeVideoTextureEmissive:Pe&&E.emissiveMap.isVideoTexture===!0&&ct.getTransfer(E.emissiveMap.colorSpace)===mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Nt,flipSided:E.side===Xt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ge&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&E.extensions.multiDraw===!0||je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(b(S,E),_(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function b(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let S=m[E.type],P;if(S){let G=Nn[S];P=Df.clone(G.uniforms)}else P=E.uniforms;return P}function L(E,S){let P;for(let G=0,k=h.length;G<k;G++){let X=h[G];if(X.cacheKey===S){P=X,++P.usedTimes;break}}return P===void 0&&(P=new zm(n,S,E,r),h.push(P)),P}function w(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:D}}function Wm(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,d,m,v,g){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:g},n[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=v,p.group=g),e++,p}function a(f,u,d,m,v,g){let p=o(f,u,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,m,v,g){let p=o(f,u,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||Xm),i.length>1&&i.sort(u||uh),s.length>1&&s.sort(u||uh)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function qm(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new fh,n.set(i,[o])):s>=r.length?(o=new fh,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zm(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ie};break;case"SpotLight":t={position:new A,direction:new A,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function Ym(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $m=0;function Jm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Km(n){let e=new Zm,t=Ym(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let s=new A,r=new gt,o=new gt;function a(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,_=0,y=0,L=0,w=0,R=0;c.sort(Jm);for(let E=0,S=c.length;E<S;E++){let P=c[E],G=P.color,k=P.intensity,X=P.distance,te=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=G.r*k,f+=G.g*k,u+=G.b*k;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],k);R++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ie=P.shadow,Z=t.get(P);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize=ie.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=te,i.directionalShadowMatrix[d]=P.shadow.matrix,b++}i.directional[d]=Y,d++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(G).multiplyScalar(k),Y.distance=X,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[v]=Y;let ie=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,ie.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[v]=ie.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize=ie.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=te,y++}v++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(G).multiplyScalar(k),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=Y,g++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ie=P.shadow,Z=t.get(P);Z.shadowIntensity=ie.intensity,Z.shadowBias=ie.bias,Z.shadowNormalBias=ie.normalBias,Z.shadowRadius=ie.radius,Z.shadowMapSize=ie.mapSize,Z.shadowCameraNear=ie.camera.near,Z.shadowCameraFar=ie.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=te,i.pointShadowMatrix[m]=P.shadow.matrix,_++}i.point[m]=Y,m++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(k),Y.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[p]=Y,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==_||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-w,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,D.directionalLength=d,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=_,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=R,i.version=$m++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function dh(n){let e=new Km(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jm(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dh(n),e.set(s,[a])):r>=o.length?(a=new dh(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ll=class extends Ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function tg(n,e,t){let i=new js,s=new ye,r=new ye,o=new ft,a=new ll({depthPacking:of}),l=new cl,c={},h=t.maxTextureSize,f={[Fn]:Xt,[Xt]:Fn,[Nt]:Nt},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Qm,fragmentShader:eg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new it(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let p=this.type;this.render=function(w,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),G=n.state;G.setBlending(mn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=p!==$n&&this.type===$n,X=p===$n&&this.type!==$n;for(let te=0,Y=w.length;te<Y;te++){let ie=w[te],Z=ie.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ue=Z.getFrameExtents();if(s.multiply(ue),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Z.mapSize.y=r.y)),Z.map===null||k===!0||X===!0){let Le=this.type!==$n?{minFilter:Sn,magFilter:Sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new rn(s.x,s.y,Le),Z.map.texture.name=ie.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xe=Z.getViewportCount();for(let Le=0;Le<xe;Le++){let Re=Z.getViewport(Le);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),G.viewport(o),Z.updateMatrices(ie,Le),i=Z.getFrustum(),y(R,D,Z.camera,ie,this.type)}Z.isPointLightShadow!==!0&&this.type===$n&&b(Z,D),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,S,P)};function b(w,R){let D=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new rn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,D,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,D,d,v,null)}function _(w,R,D,E){let S=null,P=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=S.uuid,k=R.uuid,X=c[G];X===void 0&&(X={},c[G]=X);let te=X[k];te===void 0&&(te=S.clone(),X[k]=te,R.addEventListener("dispose",L)),S=te}if(S.visible=R.visible,S.wireframe=R.wireframe,E===$n?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:f[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=n.properties.get(S);G.light=D}return S}function y(w,R,D,E,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===$n)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let k=e.update(w),X=w.material;if(Array.isArray(X)){let te=k.groups;for(let Y=0,ie=te.length;Y<ie;Y++){let Z=te[Y],ue=X[Z.materialIndex];if(ue&&ue.visible){let xe=_(w,ue,E,S);w.onBeforeShadow(n,w,R,D,k,xe,Z),n.renderBufferDirect(D,null,k,xe,w,Z),w.onAfterShadow(n,w,R,D,k,xe,Z)}}}else if(X.visible){let te=_(w,X,E,S);w.onBeforeShadow(n,w,R,D,k,te,null),n.renderBufferDirect(D,null,k,te,w,null),w.onAfterShadow(n,w,R,D,k,te,null)}}let G=w.children;for(let k=0,X=G.length;k<X;k++)y(G[k],R,D,E,S)}function L(w){w.target.removeEventListener("dispose",L);for(let D in c){let E=c[D],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var ng={[fa]:da,[pa]:va,[ma]:ya,[ds]:ga,[da]:fa,[va]:pa,[ya]:ma,[ga]:ds};function ig(n,e){function t(){let U=!1,fe=new ft,W=null,ee=new ft(0,0,0,0);return{setMask:function(de){W!==de&&!U&&(n.colorMask(de,de,de,de),W=de)},setLocked:function(de){U=de},setClear:function(de,me,Ge,xt,It){It===!0&&(de*=xt,me*=xt,Ge*=xt),fe.set(de,me,Ge,xt),ee.equals(fe)===!1&&(n.clearColor(de,me,Ge,xt),ee.copy(fe))},reset:function(){U=!1,W=null,ee.set(-1,0,0,0)}}}function i(){let U=!1,fe=!1,W=null,ee=null,de=null;return{setReversed:function(me){if(fe!==me){let Ge=e.get("EXT_clip_control");fe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let xt=de;de=null,this.setClear(xt)}fe=me},getReversed:function(){return fe},setTest:function(me){me?ae(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(me){W!==me&&!U&&(n.depthMask(me),W=me)},setFunc:function(me){if(fe&&(me=ng[me]),ee!==me){switch(me){case fa:n.depthFunc(n.NEVER);break;case da:n.depthFunc(n.ALWAYS);break;case pa:n.depthFunc(n.LESS);break;case ds:n.depthFunc(n.LEQUAL);break;case ma:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case va:n.depthFunc(n.GREATER);break;case ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=me}},setLocked:function(me){U=me},setClear:function(me){de!==me&&(fe&&(me=1-me),n.clearDepth(me),de=me)},reset:function(){U=!1,W=null,ee=null,de=null,fe=!1}}}function s(){let U=!1,fe=null,W=null,ee=null,de=null,me=null,Ge=null,xt=null,It=null;return{setTest:function(Qe){U||(Qe?ae(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Qe){fe!==Qe&&!U&&(n.stencilMask(Qe),fe=Qe)},setFunc:function(Qe,Dt,nn){(W!==Qe||ee!==Dt||de!==nn)&&(n.stencilFunc(Qe,Dt,nn),W=Qe,ee=Dt,de=nn)},setOp:function(Qe,Dt,nn){(me!==Qe||Ge!==Dt||xt!==nn)&&(n.stencilOp(Qe,Dt,nn),me=Qe,Ge=Dt,xt=nn)},setLocked:function(Qe){U=Qe},setClear:function(Qe){It!==Qe&&(n.clearStencil(Qe),It=Qe)},reset:function(){U=!1,fe=null,W=null,ee=null,de=null,me=null,Ge=null,xt=null,It=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,_=null,y=null,L=null,w=null,R=new Ie(0,0,0),D=0,E=!1,S=null,P=null,G=null,k=null,X=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ie=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=ie>=1):Z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=ie>=2);let ue=null,xe={},Le=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),rt=new ft().fromArray(Le),K=new ft().fromArray(Re);function oe(U,fe,W,ee){let de=new Uint8Array(4),me=n.createTexture();n.bindTexture(U,me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<W;Ge++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(fe+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return me}let Ae={};Ae[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(ds),Ve(!1),nt(gc),ae(n.CULL_FACE),N(mn);function ae(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Ne(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function He(U,fe){return f[U]!==fe?(n.bindFramebuffer(U,fe),f[U]=fe,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function je(U,fe){let W=d,ee=!1;if(U){W=u.get(fe),W===void 0&&(W=[],u.set(fe,W));let de=U.textures;if(W.length!==de.length||W[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ge=de.length;me<Ge;me++)W[me]=n.COLOR_ATTACHMENT0+me;W.length=de.length,ee=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,ee=!0);ee&&n.drawBuffers(W)}function tt(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let ke={[Ci]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};ke[Ou]=n.MIN,ke[Bu]=n.MAX;let bt={[ku]:n.ZERO,[ei]:n.ONE,[Hu]:n.SRC_COLOR,[ua]:n.SRC_ALPHA,[qu]:n.SRC_ALPHA_SATURATE,[Wu]:n.DST_COLOR,[Vu]:n.DST_ALPHA,[zu]:n.ONE_MINUS_SRC_COLOR,[En]:n.ONE_MINUS_SRC_ALPHA,[Xu]:n.ONE_MINUS_DST_COLOR,[Gu]:n.ONE_MINUS_DST_ALPHA,[Zu]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[Il]:n.CONSTANT_ALPHA,[Dl]:n.ONE_MINUS_CONSTANT_ALPHA};function N(U,fe,W,ee,de,me,Ge,xt,It,Qe){if(U===mn){v===!0&&(Ne(n.BLEND),v=!1);return}if(v===!1&&(ae(n.BLEND),v=!0),U!==Cn){if(U!==g||Qe!==E){if((p!==Ci||y!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,y=Ci),Qe)switch(U){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.ONE,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,_=null,L=null,w=null,R.set(0,0,0),D=0,g=U,E=Qe}return}de=de||fe,me=me||W,Ge=Ge||ee,(fe!==p||de!==y)&&(n.blendEquationSeparate(ke[fe],ke[de]),p=fe,y=de),(W!==b||ee!==_||me!==L||Ge!==w)&&(n.blendFuncSeparate(bt[W],bt[ee],bt[me],bt[Ge]),b=W,_=ee,L=me,w=Ge),(xt.equals(R)===!1||It!==D)&&(n.blendColor(xt.r,xt.g,xt.b,It),R.copy(xt),D=It),g=U,E=!1}function Et(U,fe){U.side===Nt?Ne(n.CULL_FACE):ae(n.CULL_FACE);let W=U.side===Xt;fe&&(W=!W),Ve(W),U.blending===ls&&U.transparent===!1?N(mn):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ee=U.stencilWrite;a.setTest(ee),ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function nt(U){U!==Iu?(ae(n.CULL_FACE),U!==P&&(U===gc?n.cullFace(n.BACK):U===Du?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),P=U}function Ue(U){U!==G&&(Y&&n.lineWidth(U),G=U)}function Pe(U,fe,W){U?(ae(n.POLYGON_OFFSET_FILL),(k!==fe||X!==W)&&(n.polygonOffset(fe,W),k=fe,X=W)):Ne(n.POLYGON_OFFSET_FILL)}function Me(U){U?ae(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function T(U){U===void 0&&(U=n.TEXTURE0+te-1),ue!==U&&(n.activeTexture(U),ue=U)}function x(U,fe,W){W===void 0&&(ue===null?W=n.TEXTURE0+te-1:W=ue);let ee=xe[W];ee===void 0&&(ee={type:void 0,texture:void 0},xe[W]=ee),(ee.type!==U||ee.texture!==fe)&&(ue!==W&&(n.activeTexture(W),ue=W),n.bindTexture(U,fe||Ae[U]),ee.type=U,ee.texture=fe)}function B(){let U=xe[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){rt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),rt.copy(U))}function _e(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function st(U,fe){let W=c.get(fe);W===void 0&&(W=new WeakMap,c.set(fe,W));let ee=W.get(U);ee===void 0&&(ee=n.getUniformBlockIndex(fe,U.name),W.set(U,ee))}function Ye(U,fe){let ee=c.get(fe).get(U);l.get(fe)!==ee&&(n.uniformBlockBinding(fe,ee,U.__bindingPointIndex),l.set(fe,ee))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,xe={},f={},u=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,_=null,y=null,L=null,w=null,R=new Ie(0,0,0),D=0,E=!1,S=null,P=null,G=null,k=null,X=null,rt.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Ne,bindFramebuffer:He,drawBuffers:je,useProgram:tt,setBlending:N,setMaterial:Et,setFlipSided:Ve,setCullFace:nt,setLineWidth:Ue,setPolygonOffset:Pe,setScissorTest:Me,activeTexture:T,bindTexture:x,unbindTexture:B,compressedTexImage2D:Q,compressedTexImage3D:q,texImage2D:ce,texImage3D:Fe,updateUBOMapping:st,uniformBlockBinding:Ye,texStorage2D:ot,texStorage3D:ne,texSubImage2D:V,texSubImage3D:Te,compressedTexSubImage2D:le,compressedTexSubImage3D:ge,scissor:Be,viewport:_e,reset:pt}}function ph(n,e,t,i){let s=sg(i);switch(t){case Th:return n*e;case Ah:return n*e;case Rh:return n*e*2;case Ch:return n*e/s.components*s.byteLength;case Bl:return n*e/s.components*s.byteLength;case Ph:return n*e*2/s.components*s.byteLength;case kl:return n*e*2/s.components*s.byteLength;case wh:return n*e*3/s.components*s.byteLength;case Mn:return n*e*4/s.components*s.byteLength;case Hl:return n*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sa:case Ta:return Math.max(n,16)*Math.max(e,8)/4;case Ma:case Ea:return Math.max(n,8)*Math.max(e,8)/2;case wa:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Na:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hr:case Ga:case Wa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lh:case Xa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qa:case Za:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(n){switch(n){case Tn:case Mh:return{byteLength:1,components:1};case Js:case Sh:case Oi:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case Di:case Nl:case Kn:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function rg(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return d?new OffscreenCanvas(T,x):Gr("canvas")}function v(T,x,B){let Q=1,q=Me(T);if((q.width>B||q.height>B)&&(Q=B/Math.max(q.width,q.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let V=Math.floor(Q*q.width),Te=Math.floor(Q*q.height);f===void 0&&(f=m(V,Te));let le=x?m(V,Te):f;return le.width=V,le.height=Te,le.getContext("2d").drawImage(T,0,0,V,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+V+"x"+Te+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,x,B,Q,q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let V=x;if(x===n.RED&&(B===n.FLOAT&&(V=n.R32F),B===n.HALF_FLOAT&&(V=n.R16F),B===n.UNSIGNED_BYTE&&(V=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.R8UI),B===n.UNSIGNED_SHORT&&(V=n.R16UI),B===n.UNSIGNED_INT&&(V=n.R32UI),B===n.BYTE&&(V=n.R8I),B===n.SHORT&&(V=n.R16I),B===n.INT&&(V=n.R32I)),x===n.RG&&(B===n.FLOAT&&(V=n.RG32F),B===n.HALF_FLOAT&&(V=n.RG16F),B===n.UNSIGNED_BYTE&&(V=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RG8UI),B===n.UNSIGNED_SHORT&&(V=n.RG16UI),B===n.UNSIGNED_INT&&(V=n.RG32UI),B===n.BYTE&&(V=n.RG8I),B===n.SHORT&&(V=n.RG16I),B===n.INT&&(V=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RGB8UI),B===n.UNSIGNED_SHORT&&(V=n.RGB16UI),B===n.UNSIGNED_INT&&(V=n.RGB32UI),B===n.BYTE&&(V=n.RGB8I),B===n.SHORT&&(V=n.RGB16I),B===n.INT&&(V=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),B===n.UNSIGNED_INT&&(V=n.RGBA32UI),B===n.BYTE&&(V=n.RGBA8I),B===n.SHORT&&(V=n.RGBA16I),B===n.INT&&(V=n.RGBA32I)),x===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),x===n.RGBA){let Te=q?lo:ct.getTransfer(Q);B===n.FLOAT&&(V=n.RGBA32F),B===n.HALF_FLOAT&&(V=n.RGBA16F),B===n.UNSIGNED_BYTE&&(V=Te===mt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function y(T,x){let B;return T?x===null||x===Di||x===vs?B=n.DEPTH24_STENCIL8:x===Kn?B=n.DEPTH32F_STENCIL8:x===Js&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Di||x===vs?B=n.DEPTH_COMPONENT24:x===Kn?B=n.DEPTH_COMPONENT32F:x===Js&&(B=n.DEPTH_COMPONENT16),B}function L(T,x){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Sn&&T.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function w(T){let x=T.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&h.delete(x)}function R(T){let x=T.target;x.removeEventListener("dispose",R),S(x)}function D(T){let x=i.get(T);if(x.__webglInit===void 0)return;let B=T.source,Q=u.get(B);if(Q){let q=Q[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&E(T),Object.keys(Q).length===0&&u.delete(B)}i.remove(T)}function E(T){let x=i.get(T);n.deleteTexture(x.__webglTexture);let B=T.source,Q=u.get(B);delete Q[x.__cacheKey],o.memory.textures--}function S(T){let x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let q=0;q<x.__webglFramebuffer[Q].length;q++)n.deleteFramebuffer(x.__webglFramebuffer[Q][q]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=T.textures;for(let Q=0,q=B.length;Q<q;Q++){let V=i.get(B[Q]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(B[Q])}i.remove(T)}let P=0;function G(){P=0}function k(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function X(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function te(T,x){let B=i.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,T,x);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function Y(T,x){let B=i.get(T);if(T.version>0&&B.__version!==T.version){K(B,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function ie(T,x){let B=i.get(T);if(T.version>0&&B.__version!==T.version){K(B,T,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function Z(T,x){let B=i.get(T);if(T.version>0&&B.__version!==T.version){oe(B,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let ue={[gs]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},xe={[Sn]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[dr]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Po]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},Le={[lf]:n.NEVER,[pf]:n.ALWAYS,[cf]:n.LESS,[Dh]:n.LEQUAL,[hf]:n.EQUAL,[df]:n.GEQUAL,[uf]:n.GREATER,[ff]:n.NOTEQUAL};function Re(T,x){if(x.type===Kn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===Po||x.magFilter===dr||x.magFilter===bn||x.minFilter===un||x.minFilter===Po||x.minFilter===dr||x.minFilter===bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ue[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ue[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ue[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,xe[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,xe[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Sn||x.minFilter!==dr&&x.minFilter!==bn||x.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function rt(T,x){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",w));let Q=x.source,q=u.get(Q);q===void 0&&(q={},u.set(Q,q));let V=X(x);if(V!==T.__cacheKey){q[V]===void 0&&(q[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),q[V].usedTimes++;let Te=q[T.__cacheKey];Te!==void 0&&(q[T.__cacheKey].usedTimes--,Te.usedTimes===0&&E(x)),T.__cacheKey=V,T.__webglTexture=q[V].texture}return B}function K(T,x,B){let Q=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=n.TEXTURE_3D);let q=rt(T,x),V=x.source;t.bindTexture(Q,T.__webglTexture,n.TEXTURE0+B);let Te=i.get(V);if(V.version!==Te.__version||q===!0){t.activeTexture(n.TEXTURE0+B);let le=ct.getPrimaries(ct.workingColorSpace),ge=x.colorSpace===mi?null:ct.getPrimaries(x.colorSpace),ot=x.colorSpace===mi||le===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ne=v(x.image,!1,s.maxTextureSize);ne=Pe(x,ne);let ce=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),Be=_(x.internalFormat,ce,Fe,x.colorSpace,x.isVideoTexture);Re(Q,x);let _e,st=x.mipmaps,Ye=x.isVideoTexture!==!0,pt=Te.__version===void 0||q===!0,U=V.dataReady,fe=L(x,ne);if(x.isDepthTexture)Be=y(x.format===ys,x.type),pt&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Be,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Be,ne.width,ne.height,0,ce,Fe,null));else if(x.isDataTexture)if(st.length>0){Ye&&pt&&t.texStorage2D(n.TEXTURE_2D,fe,Be,st[0].width,st[0].height);for(let W=0,ee=st.length;W<ee;W++)_e=st[W],Ye?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,_e.width,_e.height,ce,Fe,_e.data):t.texImage2D(n.TEXTURE_2D,W,Be,_e.width,_e.height,0,ce,Fe,_e.data);x.generateMipmaps=!1}else Ye?(pt&&t.texStorage2D(n.TEXTURE_2D,fe,Be,ne.width,ne.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ce,Fe,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Be,ne.width,ne.height,0,ce,Fe,ne.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ye&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Be,st[0].width,st[0].height,ne.depth);for(let W=0,ee=st.length;W<ee;W++)if(_e=st[W],x.format!==Mn)if(ce!==null)if(Ye){if(U)if(x.layerUpdates.size>0){let de=ph(_e.width,_e.height,x.format,x.type);for(let me of x.layerUpdates){let Ge=_e.data.subarray(me*de/_e.data.BYTES_PER_ELEMENT,(me+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,me,_e.width,_e.height,1,ce,Ge)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,_e.width,_e.height,ne.depth,ce,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Be,_e.width,_e.height,ne.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,_e.width,_e.height,ne.depth,ce,Fe,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,Be,_e.width,_e.height,ne.depth,0,ce,Fe,_e.data)}else{Ye&&pt&&t.texStorage2D(n.TEXTURE_2D,fe,Be,st[0].width,st[0].height);for(let W=0,ee=st.length;W<ee;W++)_e=st[W],x.format!==Mn?ce!==null?Ye?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,_e.width,_e.height,ce,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,W,Be,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,_e.width,_e.height,ce,Fe,_e.data):t.texImage2D(n.TEXTURE_2D,W,Be,_e.width,_e.height,0,ce,Fe,_e.data)}else if(x.isDataArrayTexture)if(Ye){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Be,ne.width,ne.height,ne.depth),U)if(x.layerUpdates.size>0){let W=ph(ne.width,ne.height,x.format,x.type);for(let ee of x.layerUpdates){let de=ne.data.subarray(ee*W/ne.data.BYTES_PER_ELEMENT,(ee+1)*W/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,ce,Fe,de)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ce,Fe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ne.width,ne.height,ne.depth,0,ce,Fe,ne.data);else if(x.isData3DTexture)Ye?(pt&&t.texStorage3D(n.TEXTURE_3D,fe,Be,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ce,Fe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ne.width,ne.height,ne.depth,0,ce,Fe,ne.data);else if(x.isFramebufferTexture){if(pt)if(Ye)t.texStorage2D(n.TEXTURE_2D,fe,Be,ne.width,ne.height);else{let W=ne.width,ee=ne.height;for(let de=0;de<fe;de++)t.texImage2D(n.TEXTURE_2D,de,Be,W,ee,0,ce,Fe,null),W>>=1,ee>>=1}}else if(st.length>0){if(Ye&&pt){let W=Me(st[0]);t.texStorage2D(n.TEXTURE_2D,fe,Be,W.width,W.height)}for(let W=0,ee=st.length;W<ee;W++)_e=st[W],Ye?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ce,Fe,_e):t.texImage2D(n.TEXTURE_2D,W,Be,ce,Fe,_e);x.generateMipmaps=!1}else if(Ye){if(pt){let W=Me(ne);t.texStorage2D(n.TEXTURE_2D,fe,Be,W.width,W.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Fe,ne)}else t.texImage2D(n.TEXTURE_2D,0,Be,ce,Fe,ne);g(x)&&p(Q),Te.__version=V.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function oe(T,x,B){if(x.image.length!==6)return;let Q=rt(T,x),q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);let V=i.get(q);if(q.version!==V.__version||Q===!0){t.activeTexture(n.TEXTURE0+B);let Te=ct.getPrimaries(ct.workingColorSpace),le=x.colorSpace===mi?null:ct.getPrimaries(x.colorSpace),ge=x.colorSpace===mi||Te===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ot=x.isCompressedTexture||x.image[0].isCompressedTexture,ne=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let ee=0;ee<6;ee++)!ot&&!ne?ce[ee]=v(x.image[ee],!0,s.maxCubemapSize):ce[ee]=ne?x.image[ee].image:x.image[ee],ce[ee]=Pe(x,ce[ee]);let Fe=ce[0],Be=r.convert(x.format,x.colorSpace),_e=r.convert(x.type),st=_(x.internalFormat,Be,_e,x.colorSpace),Ye=x.isVideoTexture!==!0,pt=V.__version===void 0||Q===!0,U=q.dataReady,fe=L(x,Fe);Re(n.TEXTURE_CUBE_MAP,x);let W;if(ot){Ye&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,st,Fe.width,Fe.height);for(let ee=0;ee<6;ee++){W=ce[ee].mipmaps;for(let de=0;de<W.length;de++){let me=W[de];x.format!==Mn?Be!==null?Ye?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de,0,0,me.width,me.height,Be,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de,st,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de,0,0,me.width,me.height,Be,_e,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de,st,me.width,me.height,0,Be,_e,me.data)}}}else{if(W=x.mipmaps,Ye&&pt){W.length>0&&fe++;let ee=Me(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,st,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){Ye?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ce[ee].width,ce[ee].height,Be,_e,ce[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,ce[ee].width,ce[ee].height,0,Be,_e,ce[ee].data);for(let de=0;de<W.length;de++){let Ge=W[de].image[ee].image;Ye?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de+1,0,0,Ge.width,Ge.height,Be,_e,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de+1,st,Ge.width,Ge.height,0,Be,_e,Ge.data)}}else{Ye?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Be,_e,ce[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,Be,_e,ce[ee]);for(let de=0;de<W.length;de++){let me=W[de];Ye?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de+1,0,0,Be,_e,me.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,de+1,st,Be,_e,me.image[ee])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),V.__version=q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ae(T,x,B,Q,q,V){let Te=r.convert(B.format,B.colorSpace),le=r.convert(B.type),ge=_(B.internalFormat,Te,le,B.colorSpace),ot=i.get(x),ne=i.get(B);if(ne.__renderTarget=x,!ot.__hasExternalTextures){let ce=Math.max(1,x.width>>V),Fe=Math.max(1,x.height>>V);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,V,ge,ce,Fe,x.depth,0,Te,le,null):t.texImage2D(q,V,ge,ce,Fe,0,Te,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),nt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,q,ne.__webglTexture,0,Ve(x)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,q,ne.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){let Q=x.depthTexture,q=Q&&Q.isDepthTexture?Q.type:null,V=y(x.stencilBuffer,q),Te=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=Ve(x);nt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,V,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,V,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,V,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,T)}else{let Q=x.textures;for(let q=0;q<Q.length;q++){let V=Q[q],Te=r.convert(V.format,V.colorSpace),le=r.convert(V.type),ge=_(V.internalFormat,Te,le,V.colorSpace),ot=Ve(x);B&&nt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,ge,x.width,x.height):nt(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,ge,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ge,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(x.depthTexture);Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),te(x.depthTexture,0);let q=Q.__webglTexture,V=Ve(x);if(x.depthTexture.format===cs)nt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(x.depthTexture.format===ys)nt(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function He(T){let x=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){let q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",q)};Q.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=Q}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ne(x.__webglFramebuffer,T)}else if(B){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=n.createRenderbuffer(),ae(x.__webglDepthbuffer[Q],T,!1);else{let q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,V)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ae(x.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(T,x,B){let Q=i.get(T);x!==void 0&&Ae(Q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&He(T)}function tt(T){let x=T.texture,B=i.get(T),Q=i.get(x);T.addEventListener("dispose",R);let q=T.textures,V=T.isWebGLCubeRenderTarget===!0,Te=q.length>1;if(Te||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=x.version,o.memory.textures++),V){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let ge=0;ge<x.mipmaps.length;ge++)B.__webglFramebuffer[le][ge]=n.createFramebuffer()}else B.__webglFramebuffer[le]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)B.__webglFramebuffer[le]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Te)for(let le=0,ge=q.length;le<ge;le++){let ot=i.get(q[le]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&nt(T)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<q.length;le++){let ge=q[le];B.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[le]);let ot=r.convert(ge.format,ge.colorSpace),ne=r.convert(ge.type),ce=_(ge.internalFormat,ot,ne,ge.colorSpace,T.isXRRenderTarget===!0),Fe=Ve(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ce,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,B.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Re(n.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)Ae(B.__webglFramebuffer[le][ge],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ge);else Ae(B.__webglFramebuffer[le],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let le=0,ge=q.length;le<ge;le++){let ot=q[le],ne=i.get(ot);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),Re(n.TEXTURE_2D,ot),Ae(B.__webglFramebuffer,T,ot,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,0),g(ot)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,Q.__webglTexture),Re(le,x),x.mipmaps&&x.mipmaps.length>0)for(let ge=0;ge<x.mipmaps.length;ge++)Ae(B.__webglFramebuffer[ge],T,x,n.COLOR_ATTACHMENT0,le,ge);else Ae(B.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,le,0);g(x)&&p(le),t.unbindTexture()}T.depthBuffer&&He(T)}function ke(T){let x=T.textures;for(let B=0,Q=x.length;B<Q;B++){let q=x[B];if(g(q)){let V=b(T),Te=i.get(q).__webglTexture;t.bindTexture(V,Te),p(V),t.unbindTexture()}}}let bt=[],N=[];function Et(T){if(T.samples>0){if(nt(T)===!1){let x=T.textures,B=T.width,Q=T.height,q=n.COLOR_BUFFER_BIT,V=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(T),le=x.length>1;if(le)for(let ge=0;ge<x.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let ot=i.get(x[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,B,Q,0,0,B,Q,q,n.NEAREST),l===!0&&(bt.length=0,N.length=0,bt.push(n.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(bt.push(V),N.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let ge=0;ge<x.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ge]);let ot=i.get(x[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,ot,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Ve(T){return Math.min(s.maxSamples,T.samples)}function nt(T){let x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ue(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Pe(T,x){let B=T.colorSpace,Q=T.format,q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==As&&B!==mi&&(ct.getTransfer(B)===mt?(Q!==Mn||q!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=te,this.setTexture2DArray=Y,this.setTexture3D=ie,this.setTextureCube=Z,this.rebindTextures=je,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=nt}function og(n,e){function t(i,s=mi){let r,o=ct.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mh)return n.BYTE;if(i===Sh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===Kn)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===Th)return n.ALPHA;if(i===wh)return n.RGB;if(i===Mn)return n.RGBA;if(i===Ah)return n.LUMINANCE;if(i===Rh)return n.LUMINANCE_ALPHA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===Ch)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===Ph)return n.RG;if(i===kl)return n.RG_INTEGER;if(i===Hl)return n.RGBA_INTEGER;if(i===Fr||i===Or||i===Br||i===kr)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ma||i===Sa||i===Ea||i===Ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wa||i===Aa||i===Ra)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wa||i===Aa)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ra)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ca||i===Pa||i===La||i===Ia||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===ka||i===Ha||i===za||i===Va)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ca)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ia)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ua)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Na)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oa)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ba)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ka)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ha)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===za)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Va)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hr||i===Ga||i===Wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Hr)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lh||i===Xa||i===qa||i===Za)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hl=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fl=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=new ul,g=t.getContextAttributes(),p=null,b=null,_=[],y=[],L=new ye,w=null,R=new Ut;R.viewport=new ft;let D=new Ut;D.viewport=new ft;let E=[R,D],S=new hl,P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=_[K];return oe===void 0&&(oe=new Zs,_[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=_[K];return oe===void 0&&(oe=new Zs,_[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=_[K];return oe===void 0&&(oe=new Zs,_[K]=oe),oe.getHandSpace()};function k(K){let oe=y.indexOf(K.inputSource);if(oe===-1)return;let Ae=_[oe];Ae!==void 0&&(Ae.update(K.inputSource,K.frame,c||o),Ae.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",te);for(let K=0;K<_.length;K++){let oe=y[K];oe!==null&&(y[K]=null,_[K].disconnect(oe))}P=null,G=null,v.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,rt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",X),s.addEventListener("inputsourceschange",te),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new rn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,Ae=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?ys:cs,Ae=g.stencil?vs:Di);let Ne={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new rn(u.textureWidth,u.textureHeight,{format:Mn,type:Tn,depthTexture:new Jr(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function te(K){for(let oe=0;oe<K.removed.length;oe++){let Ae=K.removed[oe],ae=y.indexOf(Ae);ae>=0&&(y[ae]=null,_[ae].disconnect(Ae))}for(let oe=0;oe<K.added.length;oe++){let Ae=K.added[oe],ae=y.indexOf(Ae);if(ae===-1){for(let He=0;He<_.length;He++)if(He>=y.length){y.push(Ae),ae=He;break}else if(y[He]===null){y[He]=Ae,ae=He;break}if(ae===-1)break}let Ne=_[ae];Ne&&Ne.connect(Ae)}}let Y=new A,ie=new A;function Z(K,oe,Ae){Y.setFromMatrixPosition(oe.matrixWorld),ie.setFromMatrixPosition(Ae.matrixWorld);let ae=Y.distanceTo(ie),Ne=oe.projectionMatrix.elements,He=Ae.projectionMatrix.elements,je=Ne[14]/(Ne[10]-1),tt=Ne[14]/(Ne[10]+1),ke=(Ne[9]+1)/Ne[5],bt=(Ne[9]-1)/Ne[5],N=(Ne[8]-1)/Ne[0],Et=(He[8]+1)/He[0],Ve=je*N,nt=je*Et,Ue=ae/(-N+Et),Pe=Ue*-N;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Pe),K.translateZ(Ue),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ne[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Me=je+Ue,T=tt+Ue,x=Ve-Pe,B=nt+(ae-Pe),Q=ke*tt/T*Me,q=bt*tt/T*Me;K.projectionMatrix.makePerspective(x,B,Q,q,Me,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let oe=K.near,Ae=K.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(Ae=v.depthFar)),S.near=D.near=R.near=oe,S.far=D.far=R.far=Ae,(P!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,G=S.far),R.layers.mask=K.layers.mask|2,D.layers.mask=K.layers.mask|4,S.layers.mask=R.layers.mask|D.layers.mask;let ae=K.parent,Ne=S.cameras;ue(S,ae);for(let He=0;He<Ne.length;He++)ue(Ne[He],ae);Ne.length===2?Z(S,R,D):S.projectionMatrix.copy(R.projectionMatrix),xe(K,S,ae)};function xe(K,oe,Ae){Ae===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(Ae.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$a*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Le=null;function Re(K,oe){if(h=oe.getViewerPose(c||o),m=oe,h!==null){let Ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ae=!1;Ae.length!==S.cameras.length&&(S.cameras.length=0,ae=!0);for(let He=0;He<Ae.length;He++){let je=Ae[He],tt=null;if(d!==null)tt=d.getViewport(je);else{let bt=f.getViewSubImage(u,je);tt=bt.viewport,He===0&&(e.setRenderTargetTextures(b,bt.colorTexture,u.ignoreDepthValues?void 0:bt.depthStencilTexture),e.setRenderTarget(b))}let ke=E[He];ke===void 0&&(ke=new Ut,ke.layers.enable(He),ke.viewport=new ft,E[He]=ke),ke.matrix.fromArray(je.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(je.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(tt.x,tt.y,tt.width,tt.height),He===0&&(S.matrix.copy(ke.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ae===!0&&S.cameras.push(ke)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let He=f.getDepthInformation(Ae[0]);He&&He.isValid&&He.texture&&v.init(e,He,s.renderState)}}for(let Ae=0;Ae<_.length;Ae++){let ae=y[Ae],Ne=_[Ae];ae!==null&&Ne!==void 0&&Ne.update(ae,oe,c||o)}Le&&Le(K,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let rt=new Oh;rt.setAnimationLoop(Re),this.setAnimationLoop=function(K){Le=K},this.dispose=function(){}}},Ai=new Bn,hg=new gt;function ug(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Fh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(g.envMap.value=_,Ai.copy(y),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),g.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Ai)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fg(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let y=_.program;i.uniformBlockBinding(b,y)}function c(b,_){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let L=_.program;i.updateUBOMapping(b,L);let w=e.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function h(b){let _=f();b.__bindingPointIndex=_;let y=n.createBuffer(),L=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let _=s[b.id],y=b.uniforms,L=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,R=y.length;w<R;w++){let D=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,S=D.length;E<S;E++){let P=D[E];if(d(P,w,E,L)===!0){let G=P.__offset,k=Array.isArray(P.value)?P.value:[P.value],X=0;for(let te=0;te<k.length;te++){let Y=k[te],ie=v(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,G+X,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,X),X+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,_,y,L){let w=b.value,R=_+"_"+y;if(L[R]===void 0)return typeof w=="number"||typeof w=="boolean"?L[R]=w:L[R]=w.clone(),!0;{let D=L[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return L[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function m(b){let _=b.uniforms,y=0,L=16;for(let R=0,D=_.length;R<D;R++){let E=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,P=E.length;S<P;S++){let G=E[S],k=Array.isArray(G.value)?G.value:[G.value];for(let X=0,te=k.length;X<te;X++){let Y=k[X],ie=v(Y),Z=y%L,ue=Z%ie.boundary,xe=Z+ue;y+=ue,xe!==0&&L-xe<ie.storage&&(y+=L-xe),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=ie.storage}}}let w=y%L;return w>0&&(y+=L-w),b.__size=y,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Kr=class{constructor(e={}){let{canvas:t=gf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=gi,this.toneMappingExposure=1;let y=this,L=!1,w=0,R=0,D=null,E=-1,S=null,P=new ft,G=new ft,k=null,X=new Ie(0),te=0,Y=t.width,ie=t.height,Z=1,ue=null,xe=null,Le=new ft(0,0,Y,ie),Re=new ft(0,0,Y,ie),rt=!1,K=new js,oe=!1,Ae=!1,ae=new gt,Ne=new gt,He=new A,je=new ft,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function bt(){return D===null?Z:1}let N=i;function Et(M,I){return t.getContext(M,I)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",me,!1),N===null){let I="webgl2";if(N=Et(I,M),N===null)throw Et(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ve,nt,Ue,Pe,Me,T,x,B,Q,q,V,Te,le,ge,ot,ne,ce,Fe,Be,_e,st,Ye,pt,U;function fe(){Ve=new Rp(N),Ve.init(),Ye=new og(N,Ve),nt=new Mp(N,Ve,e,Ye),Ue=new ig(N,Ve),nt.reverseDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),Pe=new Lp(N),Me=new Wm,T=new rg(N,Ve,Ue,Me,nt,Ye,Pe),x=new Ep(y),B=new Ap(y),Q=new Bf(N),pt=new _p(N,Q),q=new Cp(N,Q,Pe,pt),V=new Dp(N,q,Q,Pe),Be=new Ip(N,nt,T),ne=new Sp(Me),Te=new Gm(y,x,B,Ve,nt,pt,ne),le=new ug(y,Me),ge=new qm,ot=new jm(Ve),Fe=new xp(y,x,B,Ue,V,d,l),ce=new tg(y,V,nt),U=new fg(N,Pe,nt,Ue),_e=new bp(N,Ve,Pe),st=new Pp(N,Ve,Pe),Pe.programs=Te.programs,y.capabilities=nt,y.extensions=Ve,y.properties=Me,y.renderLists=ge,y.shadowMap=ce,y.state=Ue,y.info=Pe}fe();let W=new fl(y,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(M){M!==void 0&&(Z=M,this.setSize(Y,ie,!1))},this.getSize=function(M){return M.set(Y,ie)},this.setSize=function(M,I,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,ie=I,t.width=Math.floor(M*Z),t.height=Math.floor(I*Z),H===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(Y*Z,ie*Z).floor()},this.setDrawingBufferSize=function(M,I,H){Y=M,ie=I,Z=H,t.width=Math.floor(M*H),t.height=Math.floor(I*H),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(Le)},this.setViewport=function(M,I,H,z){M.isVector4?Le.set(M.x,M.y,M.z,M.w):Le.set(M,I,H,z),Ue.viewport(P.copy(Le).multiplyScalar(Z).round())},this.getScissor=function(M){return M.copy(Re)},this.setScissor=function(M,I,H,z){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,I,H,z),Ue.scissor(G.copy(Re).multiplyScalar(Z).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(M){Ue.setScissorTest(rt=M)},this.setOpaqueSort=function(M){ue=M},this.setTransparentSort=function(M){xe=M},this.getClearColor=function(M){return M.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(M=!0,I=!0,H=!0){let z=0;if(M){let F=!1;if(D!==null){let re=D.texture.format;F=re===Hl||re===kl||re===Bl}if(F){let re=D.texture.type,pe=re===Tn||re===Di||re===Js||re===vs||re===Fl||re===Ol,we=Fe.getClearColor(),Se=Fe.getClearAlpha(),C=we.r,O=we.g,j=we.b;pe?(m[0]=C,m[1]=O,m[2]=j,m[3]=Se,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=C,v[1]=O,v[2]=j,v[3]=Se,N.clearBufferiv(N.COLOR,0,v))}else z|=N.COLOR_BUFFER_BIT}I&&(z|=N.DEPTH_BUFFER_BIT),H&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ge.dispose(),ot.dispose(),Me.dispose(),x.dispose(),B.dispose(),V.dispose(),pt.dispose(),U.dispose(),Te.dispose(),W.dispose(),W.removeEventListener("sessionstart",Fs),W.removeEventListener("sessionend",Os),At.stop()};function ee(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let M=Pe.autoReset,I=ce.enabled,H=ce.autoUpdate,z=ce.needsUpdate,F=ce.type;fe(),Pe.autoReset=M,ce.enabled=I,ce.autoUpdate=H,ce.needsUpdate=z,ce.type=F}function me(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ge(M){let I=M.target;I.removeEventListener("dispose",Ge),xt(I)}function xt(M){It(M),Me.remove(M)}function It(M){let I=Me.get(M).programs;I!==void 0&&(I.forEach(function(H){Te.releaseProgram(H)}),M.isShaderMaterial&&Te.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,H,z,F,re){I===null&&(I=tt);let pe=F.isMesh&&F.matrixWorld.determinant()<0,we=ur(M,I,H,z,F);Ue.setMaterial(z,pe);let Se=H.index,C=1;if(z.wireframe===!0){if(Se=q.getWireframeAttribute(H),Se===void 0)return;C=2}let O=H.drawRange,j=H.attributes.position,Oe=O.start*C,ze=(O.start+O.count)*C;re!==null&&(Oe=Math.max(Oe,re.start*C),ze=Math.min(ze,(re.start+re.count)*C)),Se!==null?(Oe=Math.max(Oe,0),ze=Math.min(ze,Se.count)):j!=null&&(Oe=Math.max(Oe,0),ze=Math.min(ze,j.count));let $e=ze-Oe;if($e<0||$e===1/0)return;pt.setup(F,z,we,H,Se);let Mt,Xe=_e;if(Se!==null&&(Mt=Q.get(Se),Xe=st,Xe.setIndex(Mt)),F.isMesh)z.wireframe===!0?(Ue.setLineWidth(z.wireframeLinewidth*bt()),Xe.setMode(N.LINES)):Xe.setMode(N.TRIANGLES);else if(F.isLine){let ve=z.linewidth;ve===void 0&&(ve=1),Ue.setLineWidth(ve*bt()),F.isLineSegments?Xe.setMode(N.LINES):F.isLineLoop?Xe.setMode(N.LINE_LOOP):Xe.setMode(N.LINE_STRIP)}else F.isPoints?Xe.setMode(N.POINTS):F.isSprite&&Xe.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Xe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Xe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let ve=F._multiDrawStarts,at=F._multiDrawCounts,Ke=F._multiDrawCount,Zt=Se?Q.get(Se).bytesPerElement:1,Gn=Me.get(z).currentProgram.getUniforms();for(let Wt=0;Wt<Ke;Wt++)Gn.setValue(N,"_gl_DrawID",Wt),Xe.render(ve[Wt]/Zt,at[Wt])}else if(F.isInstancedMesh)Xe.renderInstances(Oe,$e,F.count);else if(H.isInstancedBufferGeometry){let ve=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,at=Math.min(H.instanceCount,ve);Xe.renderInstances(Oe,$e,at)}else Xe.render(Oe,$e)};function Qe(M,I,H){M.transparent===!0&&M.side===Nt&&M.forceSinglePass===!1?(M.side=Xt,M.needsUpdate=!0,Dn(M,I,H),M.side=Fn,M.needsUpdate=!0,Dn(M,I,H),M.side=Nt):Dn(M,I,H)}this.compile=function(M,I,H=null){H===null&&(H=M),p=ot.get(H),p.init(I),_.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==H&&M.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let z=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let re=F.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){let we=re[pe];Qe(we,H,F),z.add(we)}else Qe(re,H,F),z.add(re)}),_.pop(),p=null,z},this.compileAsync=function(M,I,H=null){let z=this.compile(M,I,H);return new Promise(F=>{function re(){if(z.forEach(function(pe){Me.get(pe).currentProgram.isReady()&&z.delete(pe)}),z.size===0){F(M);return}setTimeout(re,10)}Ve.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Dt=null;function nn(M){Dt&&Dt(M)}function Fs(){At.stop()}function Os(){At.start()}let At=new Oh;At.setAnimationLoop(nn),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(M){Dt=M,W.setAnimationLoop(M),M===null?At.stop():At.start()},W.addEventListener("sessionstart",Fs),W.addEventListener("sessionend",Os),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(I),I=W.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,I,D),p=ot.get(M,_.length),p.init(I),_.push(p),Ne.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(Ne),Ae=this.localClippingEnabled,oe=ne.init(this.clippingPlanes,Ae),g=ge.get(M,b.length),g.init(),b.push(g),W.enabled===!0&&W.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&ri(re,I,-1/0,y.sortObjects)}ri(M,I,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ue,xe),ke=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ke&&Fe.addToRenderList(g,M),this.info.render.frame++,oe===!0&&ne.beginShadows();let H=p.state.shadowsArray;ce.render(H,M,I),oe===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,F=g.transmissive;if(p.setupLights(),I.isArrayCamera){let re=I.cameras;if(F.length>0)for(let pe=0,we=re.length;pe<we;pe++){let Se=re[pe];Gi(z,F,M,Se)}ke&&Fe.render(M);for(let pe=0,we=re.length;pe<we;pe++){let Se=re[pe];qt(g,M,Se,Se.viewport)}}else F.length>0&&Gi(z,F,M,I),ke&&Fe.render(M),qt(g,M,I);D!==null&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(y,M,I),pt.resetDefaultState(),E=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],oe===!0&&ne.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ri(M,I,H,z){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||K.intersectsSprite(M)){z&&je.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ne);let pe=V.update(M),we=M.material;we.visible&&g.push(M,pe,we,H,je.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||K.intersectsObject(M))){let pe=V.update(M),we=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),je.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),je.copy(pe.boundingSphere.center)),je.applyMatrix4(M.matrixWorld).applyMatrix4(Ne)),Array.isArray(we)){let Se=pe.groups;for(let C=0,O=Se.length;C<O;C++){let j=Se[C],Oe=we[j.materialIndex];Oe&&Oe.visible&&g.push(M,pe,Oe,H,je.z,j)}}else we.visible&&g.push(M,pe,we,H,je.z,null)}}let re=M.children;for(let pe=0,we=re.length;pe<we;pe++)ri(re[pe],I,H,z)}function qt(M,I,H,z){let F=M.opaque,re=M.transmissive,pe=M.transparent;p.setupLightsView(H),oe===!0&&ne.setGlobalState(y.clippingPlanes,H),z&&Ue.viewport(P.copy(z)),F.length>0&&ln(F,I,H),re.length>0&&ln(re,I,H),pe.length>0&&ln(pe,I,H),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Gi(M,I,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new rn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Oi:Tn,minFilter:bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let re=p.state.transmissionRenderTarget[z.id],pe=z.viewport||P;re.setSize(pe.z,pe.w);let we=y.getRenderTarget();y.setRenderTarget(re),y.getClearColor(X),te=y.getClearAlpha(),te<1&&y.setClearColor(16777215,.5),y.clear(),ke&&Fe.render(H);let Se=y.toneMapping;y.toneMapping=gi;let C=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),oe===!0&&ne.setGlobalState(y.clippingPlanes,z),ln(M,H,z),T.updateMultisampleRenderTarget(re),T.updateRenderTargetMipmap(re),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let O=!1;for(let j=0,Oe=I.length;j<Oe;j++){let ze=I[j],$e=ze.object,Mt=ze.geometry,Xe=ze.material,ve=ze.group;if(Xe.side===Nt&&$e.layers.test(z.layers)){let at=Xe.side;Xe.side=Xt,Xe.needsUpdate=!0,Wi($e,H,z,Mt,Xe,ve),Xe.side=at,Xe.needsUpdate=!0,O=!0}}O===!0&&(T.updateMultisampleRenderTarget(re),T.updateRenderTargetMipmap(re))}y.setRenderTarget(we),y.setClearColor(X,te),C!==void 0&&(z.viewport=C),y.toneMapping=Se}function ln(M,I,H){let z=I.isScene===!0?I.overrideMaterial:null;for(let F=0,re=M.length;F<re;F++){let pe=M[F],we=pe.object,Se=pe.geometry,C=z===null?pe.material:z,O=pe.group;we.layers.test(H.layers)&&Wi(we,I,H,Se,C,O)}}function Wi(M,I,H,z,F,re){M.onBeforeRender(y,I,H,z,F,re),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(y,I,H,z,M,re),F.transparent===!0&&F.side===Nt&&F.forceSinglePass===!1?(F.side=Xt,F.needsUpdate=!0,y.renderBufferDirect(H,I,z,F,M,re),F.side=Fn,F.needsUpdate=!0,y.renderBufferDirect(H,I,z,F,M,re),F.side=Nt):y.renderBufferDirect(H,I,z,F,M,re),M.onAfterRender(y,I,H,z,F,re)}function Dn(M,I,H){I.isScene!==!0&&(I=tt);let z=Me.get(M),F=p.state.lights,re=p.state.shadowsArray,pe=F.state.version,we=Te.getParameters(M,F.state,re,I,H),Se=Te.getProgramCacheKey(we),C=z.programs;z.environment=M.isMeshStandardMaterial?I.environment:null,z.fog=I.fog,z.envMap=(M.isMeshStandardMaterial?B:x).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,C===void 0&&(M.addEventListener("dispose",Ge),C=new Map,z.programs=C);let O=C.get(Se);if(O!==void 0){if(z.currentProgram===O&&z.lightsStateVersion===pe)return hr(M,we),O}else we.uniforms=Te.getUniforms(M),M.onBeforeCompile(we,y),O=Te.acquireProgram(we,Se),C.set(Se,O),z.uniforms=we.uniforms;let j=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(j.clippingPlanes=ne.uniform),hr(M,we),z.needsLights=fr(M),z.lightsStateVersion=pe,z.needsLights&&(j.ambientLightColor.value=F.state.ambient,j.lightProbe.value=F.state.probe,j.directionalLights.value=F.state.directional,j.directionalLightShadows.value=F.state.directionalShadow,j.spotLights.value=F.state.spot,j.spotLightShadows.value=F.state.spotShadow,j.rectAreaLights.value=F.state.rectArea,j.ltc_1.value=F.state.rectAreaLTC1,j.ltc_2.value=F.state.rectAreaLTC2,j.pointLights.value=F.state.point,j.pointLightShadows.value=F.state.pointShadow,j.hemisphereLights.value=F.state.hemi,j.directionalShadowMap.value=F.state.directionalShadowMap,j.directionalShadowMatrix.value=F.state.directionalShadowMatrix,j.spotShadowMap.value=F.state.spotShadowMap,j.spotLightMatrix.value=F.state.spotLightMatrix,j.spotLightMap.value=F.state.spotLightMap,j.pointShadowMap.value=F.state.pointShadowMap,j.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=O,z.uniformsList=null,O}function Xi(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=us.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function hr(M,I){let H=Me.get(M);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function ur(M,I,H,z,F){I.isScene!==!0&&(I=tt),T.resetTextureUnits();let re=I.fog,pe=z.isMeshStandardMaterial?I.environment:null,we=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:As,Se=(z.isMeshStandardMaterial?B:x).get(z.envMap||pe),C=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,O=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),j=!!H.morphAttributes.position,Oe=!!H.morphAttributes.normal,ze=!!H.morphAttributes.color,$e=gi;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&($e=y.toneMapping);let Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Xe=Mt!==void 0?Mt.length:0,ve=Me.get(z),at=p.state.lights;if(oe===!0&&(Ae===!0||M!==S)){let dn=M===S&&z.id===E;ne.setState(z,M,dn)}let Ke=!1;z.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==at.state.version||ve.outputColorSpace!==we||F.isBatchedMesh&&ve.batching===!1||!F.isBatchedMesh&&ve.batching===!0||F.isBatchedMesh&&ve.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&ve.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&ve.instancing===!1||!F.isInstancedMesh&&ve.instancing===!0||F.isSkinnedMesh&&ve.skinning===!1||!F.isSkinnedMesh&&ve.skinning===!0||F.isInstancedMesh&&ve.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ve.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ve.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ve.instancingMorph===!1&&F.morphTexture!==null||ve.envMap!==Se||z.fog===!0&&ve.fog!==re||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==ne.numPlanes||ve.numIntersection!==ne.numIntersection)||ve.vertexAlphas!==C||ve.vertexTangents!==O||ve.morphTargets!==j||ve.morphNormals!==Oe||ve.morphColors!==ze||ve.toneMapping!==$e||ve.morphTargetsCount!==Xe)&&(Ke=!0):(Ke=!0,ve.__version=z.version);let Zt=ve.currentProgram;Ke===!0&&(Zt=Dn(z,I,F));let Gn=!1,Wt=!1,oi=!1,_t=Zt.getUniforms(),Un=ve.uniforms;if(Ue.useProgram(Zt.program)&&(Gn=!0,Wt=!0,oi=!0),z.id!==E&&(E=z.id,Wt=!0),Gn||S!==M){Ue.buffers.depth.getReversed()?(ae.copy(M.projectionMatrix),yf(ae),xf(ae),_t.setValue(N,"projectionMatrix",ae)):_t.setValue(N,"projectionMatrix",M.projectionMatrix),_t.setValue(N,"viewMatrix",M.matrixWorldInverse);let ai=_t.map.cameraPosition;ai!==void 0&&ai.setValue(N,He.setFromMatrixPosition(M.matrixWorld)),nt.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_t.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,Wt=!0,oi=!0)}if(F.isSkinnedMesh){_t.setOptional(N,F,"bindMatrix"),_t.setOptional(N,F,"bindMatrixInverse");let dn=F.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),_t.setValue(N,"boneTexture",dn.boneTexture,T))}F.isBatchedMesh&&(_t.setOptional(N,F,"batchingTexture"),_t.setValue(N,"batchingTexture",F._matricesTexture,T),_t.setOptional(N,F,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",F._indirectTexture,T),_t.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",F._colorsTexture,T));let Bs=H.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&Be.update(F,H,Zt),(Wt||ve.receiveShadow!==F.receiveShadow)&&(ve.receiveShadow=F.receiveShadow,_t.setValue(N,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Un.envMap.value=Se,Un.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&I.environment!==null&&(Un.envMapIntensity.value=I.environmentIntensity),Wt&&(_t.setValue(N,"toneMappingExposure",y.toneMappingExposure),ve.needsLights&&qi(Un,oi),re&&z.fog===!0&&le.refreshFogUniforms(Un,re),le.refreshMaterialUniforms(Un,z,Z,ie,p.state.transmissionRenderTarget[M.id]),us.upload(N,Xi(ve),Un,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(us.upload(N,Xi(ve),Un,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_t.setValue(N,"center",F.center),_t.setValue(N,"modelViewMatrix",F.modelViewMatrix),_t.setValue(N,"normalMatrix",F.normalMatrix),_t.setValue(N,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let dn=z.uniformsGroups;for(let ai=0,li=dn.length;ai<li;ai++){let mc=dn[ai];U.update(mc,Zt),U.bind(mc,Zt)}}return Zt}function qi(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function fr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,I,H){Me.get(M.texture).__webglTexture=I,Me.get(M.depthTexture).__webglTexture=H;let z=Me.get(M);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=H===void 0,z.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){let H=Me.get(M);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,H=0){D=M,w=I,R=H;let z=!0,F=null,re=!1,pe=!1;if(M){let Se=Me.get(M);if(Se.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(Se.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(Se.__hasExternalTextures)T.rebindTextures(M,Me.get(M.texture).__webglTexture,Me.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let j=M.depthTexture;if(Se.__boundDepthTexture!==j){if(j!==null&&Me.has(j)&&(M.width!==j.image.width||M.height!==j.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}let C=M.texture;(C.isData3DTexture||C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pe=!0);let O=Me.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(O[I])?F=O[I][H]:F=O[I],re=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?F=Me.get(M).__webglMultisampledFramebuffer:Array.isArray(O)?F=O[H]:F=O,P.copy(M.viewport),G.copy(M.scissor),k=M.scissorTest}else P.copy(Le).multiplyScalar(Z).floor(),G.copy(Re).multiplyScalar(Z).floor(),k=rt;if(Ue.bindFramebuffer(N.FRAMEBUFFER,F)&&z&&Ue.drawBuffers(M,F),Ue.viewport(P),Ue.scissor(G),Ue.setScissorTest(k),re){let Se=Me.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,H)}else if(pe){let Se=Me.get(M.texture),C=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Se.__webglTexture,H||0,C)}E=-1},this.readRenderTargetPixels=function(M,I,H,z,F,re,pe){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Me.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){Ue.bindFramebuffer(N.FRAMEBUFFER,we);try{let Se=M.texture,C=Se.format,O=Se.type;if(!nt.textureFormatReadable(C)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(O)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-z&&H>=0&&H<=M.height-F&&N.readPixels(I,H,z,F,Ye.convert(C),Ye.convert(O),re)}finally{let Se=D!==null?Me.get(D).__webglFramebuffer:null;Ue.bindFramebuffer(N.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(M,I,H,z,F,re,pe){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Me.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(we=we[pe]),we){let Se=M.texture,C=Se.format,O=Se.type;if(!nt.textureFormatReadable(C))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(O))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-z&&H>=0&&H<=M.height-F){Ue.bindFramebuffer(N.FRAMEBUFFER,we);let j=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,j),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),N.readPixels(I,H,z,F,Ye.convert(C),Ye.convert(O),0);let Oe=D!==null?Me.get(D).__webglFramebuffer:null;Ue.bindFramebuffer(N.FRAMEBUFFER,Oe);let ze=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await vf(N,ze,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,j),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.deleteBuffer(j),N.deleteSync(ze),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,H=0){M.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);let z=Math.pow(2,-H),F=Math.floor(M.image.width*z),re=Math.floor(M.image.height*z),pe=I!==null?I.x:0,we=I!==null?I.y:0;T.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,pe,we,F,re),Ue.unbindTexture()},this.copyTextureToTexture=function(M,I,H=null,z=null,F=0){M.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,M=arguments[1],I=arguments[2],F=arguments[3]||0,H=null);let re,pe,we,Se,C,O,j,Oe,ze,$e=M.isCompressedTexture?M.mipmaps[F]:M.image;H!==null?(re=H.max.x-H.min.x,pe=H.max.y-H.min.y,we=H.isBox3?H.max.z-H.min.z:1,Se=H.min.x,C=H.min.y,O=H.isBox3?H.min.z:0):(re=$e.width,pe=$e.height,we=$e.depth||1,Se=0,C=0,O=0),z!==null?(j=z.x,Oe=z.y,ze=z.z):(j=0,Oe=0,ze=0);let Mt=Ye.convert(I.format),Xe=Ye.convert(I.type),ve;I.isData3DTexture?(T.setTexture3D(I,0),ve=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(T.setTexture2DArray(I,0),ve=N.TEXTURE_2D_ARRAY):(T.setTexture2D(I,0),ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);let at=N.getParameter(N.UNPACK_ROW_LENGTH),Ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zt=N.getParameter(N.UNPACK_SKIP_PIXELS),Gn=N.getParameter(N.UNPACK_SKIP_ROWS),Wt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,$e.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$e.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Se),N.pixelStorei(N.UNPACK_SKIP_ROWS,C),N.pixelStorei(N.UNPACK_SKIP_IMAGES,O);let oi=M.isDataArrayTexture||M.isData3DTexture,_t=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Un=Me.get(M),Bs=Me.get(I),dn=Me.get(Un.__renderTarget),ai=Me.get(Bs.__renderTarget);Ue.bindFramebuffer(N.READ_FRAMEBUFFER,dn.__webglFramebuffer),Ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let li=0;li<we;li++)oi&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.get(M).__webglTexture,F,O+li),M.isDepthTexture?(_t&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.get(I).__webglTexture,F,ze+li),N.blitFramebuffer(Se,C,re,pe,j,Oe,re,pe,N.DEPTH_BUFFER_BIT,N.NEAREST)):_t?N.copyTexSubImage3D(ve,F,j,Oe,ze+li,Se,C,re,pe):N.copyTexSubImage2D(ve,F,j,Oe,ze+li,Se,C,re,pe);Ue.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else _t?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(ve,F,j,Oe,ze,re,pe,we,Mt,Xe,$e.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(ve,F,j,Oe,ze,re,pe,we,Mt,$e.data):N.texSubImage3D(ve,F,j,Oe,ze,re,pe,we,Mt,Xe,$e):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,F,j,Oe,re,pe,Mt,Xe,$e.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,F,j,Oe,$e.width,$e.height,Mt,$e.data):N.texSubImage2D(N.TEXTURE_2D,F,j,Oe,re,pe,Mt,Xe,$e);N.pixelStorei(N.UNPACK_ROW_LENGTH,at),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Gn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wt),F===0&&I.generateMipmaps&&N.generateMipmap(ve),Ue.unbindTexture()},this.copyTextureToTexture3D=function(M,I,H=null,z=null,F=0){return M.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,z=arguments[1]||null,M=arguments[2],I=arguments[3],F=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,H,z,F)},this.initRenderTarget=function(M){Me.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),Ue.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,Ue.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Hn=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ss=class extends Rt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var jr=class extends fn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ye:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,s=[],r=[],o=[],a=new A,l=new gt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(zt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(zt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qr=class extends An{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends Qr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vl(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ur=new A,oa=new Vl,aa=new Vl,la=new Vl,Es=class extends An{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ur.subVectors(s[0],s[1]).add(s[0]),c=Ur);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ur),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),oa.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),aa.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),la.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),aa.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),la.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(oa.calc(l),aa.calc(l),la.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mh(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function dg(n,e){let t=1-n;return t*t*e}function pg(n,e){return 2*(1-n)*n*e}function mg(n,e){return n*n*e}function Ys(n,e,t,i){return dg(n,e)+pg(n,t)+mg(n,i)}function gg(n,e){let t=1-n;return t*t*t*e}function vg(n,e){let t=1-n;return 3*t*t*n*e}function yg(n,e){return 3*(1-n)*n*n*e}function xg(n,e){return n*n*n*e}function $s(n,e,t,i,s){return gg(n,e)+vg(n,t)+yg(n,i)+xg(n,s)}var pl=class extends An{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($s(e,s.x,r.x,o.x,a.x),$s(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends An{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($s(e,s.x,r.x,o.x,a.x),$s(e,s.y,r.y,o.y,a.y),$s(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends An{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends An{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends An{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ys(e,s.x,r.x,o.x),Ys(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends An{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ys(e,s.x,r.x,o.x),Ys(e,s.y,r.y,o.y),Ys(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(mh(a,l.x,c.x,h.x,f.x),mh(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},_g=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Es,CubicBezierCurve:pl,CubicBezierCurve3:ml,EllipseCurve:Qr,LineCurve:gl,LineCurve3:vl,QuadraticBezierCurve:yl,QuadraticBezierCurve3:eo,SplineCurve:xl});var Qs=class n extends Ct{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new A,u=new ye,d=new A,m=new A,v=new A,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let b=0;b<=t;b++){let _=i+b*h*s,y=Math.sin(_),L=Math.cos(_);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*L,o.push(f.x,f.y,f.z),u.x=b/t,u.y=w/(e.length-1),a.push(u.x,u.y);let R=l[3*w+0]*y,D=l[3*w+1],E=l[3*w+0]*L;c.push(R,D,E)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,L=y,w=y+e.length,R=y+e.length+1,D=y+1;r.push(L,w,D),r.push(R,D,w)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var to=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,h=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ts=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],g=i/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function b(){let y=new A,L=new A,w=0,R=(t-e)/i;for(let D=0;D<=r;D++){let E=[],S=D/r,P=S*(t-e)+e;for(let G=0;G<=s;G++){let k=G/s,X=k*l+a,te=Math.sin(X),Y=Math.cos(X);L.x=P*te,L.y=-S*i+g,L.z=P*Y,f.push(L.x,L.y,L.z),y.set(te,R,Y).normalize(),u.push(y.x,y.y,y.z),d.push(k,1-S),E.push(m++)}v.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let S=v[E][D],P=v[E+1][D],G=v[E+1][D+1],k=v[E][D+1];(e>0||E!==0)&&(h.push(S,P,k),w+=3),(t>0||E!==r-1)&&(h.push(P,G,k),w+=3)}c.addGroup(p,w,0),p+=w}function _(y){let L=m,w=new ye,R=new A,D=0,E=y===!0?e:t,S=y===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,g*S,0),u.push(0,S,0),d.push(.5,.5),m++;let P=m;for(let G=0;G<=s;G++){let X=G/s*l+a,te=Math.cos(X),Y=Math.sin(X);R.x=E*Y,R.y=g*S,R.z=E*te,f.push(R.x,R.y,R.z),u.push(0,S,0),w.x=te*.5+.5,w.y=Y*.5*S+.5,d.push(w.x,w.y),m++}for(let G=0;G<s;G++){let k=L+G,X=P+G;y===!0?h.push(X,X+1,k):h.push(X+1,X,k),D+=3}c.addGroup(p,D,y===!0?1:2),p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yi=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new A,u=new A,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let b=[],_=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let w=L/t;f.x=-e*Math.cos(s+w*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(s+w*r)*Math.sin(o+_*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(w+y,1-_),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let _=h[p][b+1],y=h[p][b],L=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&d.push(_,y,w),(p!==i-1||l<Math.PI)&&d.push(y,L,w)}this.setIndex(d),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(v,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var er=class n extends Ct{constructor(e=new eo(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new ye,h=new A,f=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(d,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),b(),p()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],L=o.binormals[_];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,D=Math.sin(R),E=-Math.cos(R);l.x=E*y.x+D*L.x,l.y=E*y.y+D*L.y,l.z=E*y.z+D*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let L=(s+1)*(_-1)+(y-1),w=(s+1)*_+(y-1),R=(s+1)*_+y,D=(s+1)*(_-1)+y;m.push(L,w,D),m.push(w,R,D)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new _g[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xi=class extends Ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tr=class extends xi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Nr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=e,a=2*t-i;break;case bc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=e,l=2*i-t;break;case bc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,b=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,_=(-1-d)*g+(1.5+d)*v+.5*m,y=d*g-d*v;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+b*o[c+L]+_*o[l+L]+y*o[f+L];return r}},bl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ml=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let v=t[f+m];if(v!==t[u+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ya;var Ni=class extends Rn{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=zr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Rn{};Sl.prototype.ValueTypeName="color";var El=class extends Rn{};El.prototype.ValueTypeName="number";var Tl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends Rn{InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Rn{constructor(e,t,i){super(e,t,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=zr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Rn{};wl.prototype.ValueTypeName="vector";var Al=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Mg=new Al,Rl=class{constructor(e){this.manager=e!==void 0?e:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ca=new gt,gh=new A,vh=new A,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yh=new gt,Ws=new A,ha=new A,Cl=class extends so{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ws),ha.copy(i.position),ha.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ha),i.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),yh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh)}},ro=class extends nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pl=class extends so{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oo=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Gl="\\[\\]\\.:\\/",Sg=new RegExp("["+Gl+"]","g"),Wl="[^"+Gl+"]",Eg="[^"+Gl.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",Wl),wg=/(WCOD+)?/.source.replace("WCOD",Eg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),Cg=new RegExp("^"+Tg+wg+Ag+Rg+"$"),Pg=["material","materials","bones","map"],Ll=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ll;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Lg=["octane","fennec","dominus"],Ig=["clean","rocketdraft","stripes","hardline","ombre","esports_split","flames","dune_racer","yorebands","shisa","huntress","nebula","tiger","contour","scales","camo","halftone","hazard","tide","glitch","splinter"],Dg={"karmine-corp":"Karmine Corp","team-vitality":"Team Vitality","gentle-mates-alpine":"Gentle Mates","ninjas-in-pyjamas":"Ninjas in Pyjamas","geekay-esports":"Geekay Esports","manchester-city-esports":"Manchester City","team-heretics":"Team Heretics","all-gamers-global":"All Gamers Global","nrg-esports":"NRG","spacestation-gaming":"Spacestation","gen-g-mobil1-racing":"Gen.G","shopify-rebellion":"Shopify Rebellion","faze-clan":"FaZe Clan","fut-esports-na":"FUT Esports",m80:"M80",furia:"FURIA",mibr:"MIBR","team-falcons":"Team Falcons","twisted-minds":"Twisted Minds",pwr:"PWR",wildcard:"Wildcard","wolves-esports":"Wolves Esports"},Ug={"team-bds":"Team BDS","g2-esports":"G2 Esports",dignitas:"Dignitas",cloud9:"Cloud9",tsm:"TSM","team-secret":"Team Secret","complexity-gaming":"Complexity","oxygen-esports":"Oxygen Esports","moist-esports":"Moist Esports",version1:"Version1","team-liquid":"Team Liquid","endpoint-cex":"Endpoint","optic-gaming":"OpTic Gaming",rogue:"Rogue","ghost-gaming":"Ghost Gaming","evil-geniuses":"Evil Geniuses","team-envy":"Team Envy","psg-esports":"PSG Esports","fc-barcelona":"FC Barcelona","kru-esports":"KR\xDC Esports",elevate:"Elevate","pioneers-oce":"Pioneers","ground-zero-gaming":"Ground Zero",renegades:"Renegades","chiefs-esports-club":"Chiefs","gale-force-esports":"Gale Force","northern-gaming":"Northern Gaming","flipsid3-tactics":"Flipsid3 Tactics",ibuypower:"iBUYPOWER"},Ng={...Dg,...Ug},Fg=Object.keys(Ng),Og=["club:sash","club:hoops","club:halves","club:pennant","club:emblem","club:monogram","club:letters","club:shards","club:checker","club:tracer","club:rays","club:crown"],Bg=["gloss","matte","metallic","pearl"],kg=["stock","alpha","striker","blade","turbine","mesh","aero","trident","halo","gear","star","vinyl","reactor","shuriken","web","wire","hive","orbit","petal"],Hg=["alpha","ultraviolet","aqua","teal","flame","ion","plasma","sparks","vapor","voxel","hexa","stardust","thunder","frost","magma","blossom","fizz","encore","binary","paint","prism","glitch","cards"],zg=["fireball","dragons","shockwave","fireworks","confetti","singularity","storm","hexdome","draft","walkout","champions","glacier","meteor","portal","bassdrop","twister","arcade","bloom","splash"],Vg=new Set(["alpha","ultraviolet","aqua","teal"]),_i=(n,e)=>Vg.has(n)?null:e;var Gg={blue:["#a7f3c6","#99f0e4","#a5e8ff","#a9c8ff","#bdbcff","#d5bfff","#4ade80","#2dd4bf","#38bdf8","#6ea0ff","#8b87ff","#b18cff","#17b26a","#12b8ac","#0ea5e9","#2f6bff","#5b4bff","#8b45f5","#0d8050","#0c8079","#0a6fae","#1d4ed8","#3f2fd0","#6a26cf","#0a4a34","#0b4a4c","#0b3f66","#152f86","#241a80","#3f1780"],orange:["#fff0a3","#ffdda0","#ffc7a3","#ffb3ab","#ffb8cf","#e8cdb0","#ffe14d","#ffc04d","#ff9a5c","#ff7a70","#ff7fac","#c99a6b","#f9c80e","#ffa51f","#ff6a1a","#ef3030","#ec3f83","#a5693a","#c99a06","#c9780c","#c94a0c","#b81d24","#b51f5e","#774624","#7a5c05","#7a4606","#7d2c08","#6b1018","#6e1039","#45281a"]},Wg=[...Ig,...Fg.map(n=>`org:${n}`),...Og],ho=n=>n.includes(":");var Gh={car:"octane",blue:{primary:"#2f6bff",secondary:"#0e1525"},orange:{primary:"#ff6a1a",secondary:"#0e1525"},finish:"gloss",decal:"rocketdraft",wheels:"stock",wheelColor:null,boost:"flame",boostColor:null,goal:"fireball",goalColor:null};var Vh=/^#[0-9a-f]{6}$/i;function Xg(n,e=Gh){let t=n&&typeof n=="object"?n:{},i=(a,l,c)=>a.includes(l)?l:c,s=(a,l)=>typeof a=="string"&&Vh.test(a)?a.toLowerCase():l,r=a=>{let l=t[a]&&typeof t[a]=="object"?t[a]:{},c=s(l.primary,e[a].primary);return{primary:Gg[a].includes(c)?c:e[a].primary,secondary:s(l.secondary,e[a].secondary)}},o=(a,l)=>a===null?null:typeof a=="string"&&Vh.test(a)?a.toLowerCase():l;return{car:i(Lg,t.car,e.car),blue:r("blue"),orange:r("orange"),finish:i(Bg,t.finish,e.finish),decal:i(Wg,t.decal,e.decal),wheels:i(kg,t.wheels,e.wheels),wheelColor:o(t.wheelColor,e.wheelColor),boost:i(Hg,t.boost,e.boost),boostColor:o(t.boostColor,e.boostColor),goal:i(zg,t.goal,e.goal),goalColor:o(t.goalColor,e.goalColor)}}var Ze=Math.PI*2,Cs=class{constructor(){se(this,"pos",[]);se(this,"nor",[])}tri(e,t,i,s,r=s,o=s){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]];c[0]*(s[0]+r[0]+o[0])+c[1]*(s[1]+r[1]+o[1])+c[2]*(s[2]+r[2]+o[2])>=0?(this.pos.push(...e,...t,...i),this.nor.push(...s,...r,...o)):(this.pos.push(...e,...i,...t),this.nor.push(...s,...o,...r))}lathe(e,t,i=1){for(let s=0;s+1<e.length;s++){let[r,o]=e[s],[a,l]=e[s+1],c=Math.hypot(a-r,l-o)||1,h=-(l-o)/c*i,f=(a-r)/c*i;for(let u=0;u<t;u++){let d=u/t*Ze,m=(u+1)/t*Ze,v=(b,_,y)=>[b,Math.cos(y)*_,Math.sin(y)*_],g=[h,Math.cos(d)*f,Math.sin(d)*f],p=[h,Math.cos(m)*f,Math.sin(m)*f];o>0&&this.tri(v(r,o,d),v(r,o,m),v(a,l,m),g,p,p),l>0&&this.tri(v(r,o,d),v(a,l,m),v(a,l,d),g,p,g)}}}block(e,t,i,s){let r=e.length,o=e.reduce((f,u)=>f+u[0],0)/r,a=e.reduce((f,u)=>f+u[1],0)/r,l=e.map(([f,u],d)=>{let m=Math.hypot(f-o,u-a)||1,v=Math.max(0,1-s/m);return[typeof i=="number"?i:i[d],o+(f-o)*v,a+(u-a)*v]}),c=e.map(([f,u])=>[t,f,u]),h=(f,u,d,m)=>{let v=new A(...u).sub(new A(...f)).cross(new A(...d).sub(new A(...f))).normalize();return v.dot(new A(...m))<0&&v.negate(),[v.x,v.y,v.z]};for(let f=1;f+1<r;f++)this.tri(l[0],l[f],l[f+1],h(l[0],l[f],l[f+1],[1,0,0]));for(let f=0;f<r;f++){let u=(f+1)%r,d=[0,(e[f][0]+e[u][0])/2-o,(e[f][1]+e[u][1])/2-a],m=h(c[f],c[u],l[u],d);this.tri(c[f],c[u],l[u],m),this.tri(c[f],l[u],l[f],m)}}spoke(e,t,i,s,r,o,a,l,c=.35,h=.02){let f=[Math.cos(e)*t,Math.sin(e)*t],u=[Math.cos(s)*r,Math.sin(s)*r],d=Math.hypot(u[0]-f[0],u[1]-f[1])||1,m=-(u[1]-f[1])/d,v=(u[0]-f[0])/d;this.block([[f[0]+m*i/2,f[1]+v*i/2],[u[0]+m*o/2,u[1]+v*o/2],[u[0]-m*o/2,u[1]-v*o/2],[f[0]-m*i/2,f[1]-v*i/2]],c,[a,l,l,a],h)}slice(e,t,i,s,r,o,a,l=.35){for(let c=0;c<a;c++){let h=e+(t-e)*c/a,f=e+(t-e)*(c+1)/a,u=(d,m)=>[Math.cos(m)*d,Math.sin(m)*d];this.block([u(i,h),u(s,h),u(s,f),u(i,f)],l,[r,o,o,r],0)}}bar(e,t,i,s,r=.6,o=.008){let a=u=>[Math.atan2(u[1],u[0]),Math.hypot(u[0],u[1])],[l,c]=a(e),[h,f]=a(t);this.spoke(l,c,i,h,f,i,s,s,r,o)}puck(e,t,i,s,r=.6,o=10,a=i*.35){this.block(Array.from({length:o},(l,c)=>[e+Math.cos(c/o*Ze)*i,t+Math.sin(c/o*Ze)*i]),r,s,a)}build(){let e=new Ct;return e.setAttribute("position",new ht(this.pos,3)),e.setAttribute("normal",new ht(this.nor,3)),e}},Kt=32,dt=.7;function qg(n){n.lathe([[-.9,dt],[-1,.78],[-1,.87],[-.8,.965],[-.5,1],[-.3,1],[-.26,.97],[-.18,.97],[-.14,1],[.14,1],[.18,.97],[.26,.97],[.3,1],[.5,1],[.8,.965],[1,.87],[1,.78],[.9,dt]],Kt)}function Zg(n){n.lathe([[.9,dt],[.2,dt-.03]],Kt,1),n.lathe([[.2,dt],[.2,0]],Kt),n.lathe([[-.9,0],[-.9,dt]],Kt)}function tn(n,e=.06){n.lathe([[.88,dt+.015],[1,dt-.01],[1,dt-e],[.4,dt-e-.02]],Kt)}var ti=(n,e,t,i=.35)=>n.lathe([[i,e],[t,e*.86],[t,0]],6),Xh={alpha:"#ffb52e",striker:"#aeb6c4",blade:"#c3cad6",turbine:"#d7dbe2",mesh:"#c9a45c",aero:"#e6e9ef",trident:"#3a4254",halo:"#4fc3ff",gear:"#8b94a6",star:"#ffc94d",vinyl:"#ff6a1a",reactor:"#aab6cc",shuriken:"#aeb8c8",web:"#e9edf5",wire:"#dfe4ec",hive:"#f0b43c",orbit:"#cfd6e4",petal:"#ff9fc2"},Xl={alpha:"#ffb347",halo:"#4fc3ff",reactor:"#5fe0ff",orbit:"#b98cff"},Yg={alpha(n,e,t){n.lathe([[.86,dt+.035],[1.02,dt+.012],[1.04,dt-.02],[.97,dt-.045]],Kt),t.lathe([[.97,dt-.045],[.955,dt-.062]],Kt),n.lathe([[.955,dt-.062],[.99,dt-.075],[.95,dt-.105]],Kt),e.lathe([[.95,dt-.105],[.4,dt-.12]],Kt);let i=5;for(let s=0;s<20;s++){let r=Math.floor(s/2)*(Ze/10),o=s%2?1:-1,a=Array.from({length:i+1},(l,c)=>{let h=c/i,f=.19+h*.42,u=r+.42*Math.pow(h,1.35)+o*(.08+.06*h),d=(.02+.028*h)/f,m=.76+.2*h-.05*Math.sin(h*Math.PI),v=(g,p)=>[p,Math.cos(g)*f,Math.sin(g)*f];return[v(u-d,.42),v(u-d,m-.055),v(u,m),v(u+d,m-.055),v(u+d,.42)]});for(let l=0;l<i;l++)for(let c=0;c<4;c++){let[h,f,u,d]=[a[l][c],a[l+1][c],a[l+1][c+1],a[l][c+1]],m=c===1||c===2,v=new A(...u).sub(new A(...h)).cross(new A(...d).sub(new A(...f))).normalize(),g=a[l][2];(m?v.x:v.y*(h[1]-g[1])+v.z*(h[2]-g[2]))<0&&v.negate();let p=[v.x,v.y,v.z];(m?n:e).tri(h,f,u,p),(m?n:e).tri(h,u,d,p)}}n.lathe([[.4,.23],[.8,.222],[.84,.2],[.82,.115]],30),e.lathe([[.82,.12],[.8,.1],[.8,0]],24);for(let s=0;s<5;s++)e.puck(Math.cos(s/5*Ze)*.162,Math.sin(s/5*Ze)*.162,.018,.86,.8,6);n.lathe([[.78,.088],[.9,.07],[.95,0]],6)},striker(n,e){tn(n,.045);let t=.645;e.lathe([[.6,.66],[.8,t],[.86,.4],[.9,0]],Kt);let i=new A(1,0,0),s=[i.clone(),i.clone().negate()];for(let l of[1,-1])for(let c=0;c<5;c++){let h=(c+(l<0?.5:0))/5*Ze;s.push(new A(l/Math.sqrt(5),Math.cos(h)*2/Math.sqrt(5),Math.sin(h)*2/Math.sqrt(5)))}let r=(l,c)=>l!==c&&l.dot(c)>.4,o=(l,c)=>l.clone().multiplyScalar(2).add(c).normalize(),a=s.map(l=>s.filter(c=>r(l,c)).map(c=>o(l,c)));s.forEach((l,c)=>s.forEach((h,f)=>s.forEach((u,d)=>{c<f&&f<d&&r(l,h)&&r(h,u)&&r(l,u)&&a.push([o(l,h),o(h,l),o(h,u),o(u,h),o(u,l),o(l,u)])})));for(let l of a){if(l.some(u=>u.x<.12))continue;let c=l.map(u=>{let d=Math.acos(Math.min(1,u.x))/1.06*.66,m=Math.hypot(u.y,u.z)||1;return[u.y/m*d,u.z/m*d]}),[h,f]=[0,1].map(u=>c.reduce((d,m)=>d+m[u],0)/c.length);c.sort((u,d)=>Math.atan2(u[1]-f,u[0]-h)-Math.atan2(d[1]-f,d[0]-h)),c=c.map(([u,d])=>{let m=1-.014/Math.hypot(u-h,d-f);return[h+(u-h)*m,f+(d-f)*m]});for(let u=0;u<30&&c.length;u++){let[d,m]=[Math.cos(u/30*Ze),Math.sin(u/30*Ze)],v=g=>g[0]*d+g[1]*m-t;c=c.flatMap((g,p)=>{let b=c[(p+1)%c.length],[_,y]=[v(g),v(b)],L=[g[0]+(b[0]-g[0])*_/(_-y),g[1]+(b[1]-g[1])*_/(_-y)];return _<=0?y>0?[g,L]:[g]:y<=0?[L]:[]})}c.length<3||n.block(c,.78,c.map(([u,d])=>1.02-.34*(u*u+d*d)),.022)}e.lathe([[.98,.085],[1.03,.07],[1.03,.045]],6),n.lathe([[.98,.045],[1.045,.04],[1.045,0]],6)},blade(n,e){tn(n);for(let t=0;t<5;t++){let i=t/5*Ze;for(let s of[-1,1])n.spoke(i+s*.17,.14,.1,i+s*.15,.665,.085,.74,.96)}ti(n,.2,.8),ti(e,.09,.86)},turbine(n,e){tn(n,.05);for(let t=0;t<16;t++){let i=t/16*Ze;n.spoke(i,.2,.035,i+.24,.45,.05,.62,.8,.35,.012),n.spoke(i+.225,.43,.05,i+.36,.67,.07,.8,.95,.35,.012)}n.lathe([[.35,.24],[.72,.22],[.82,.12]],24),e.lathe([[.8,.13],[.86,.1],[.86,0]],24)},mesh(n,e){tn(n,.055);let t=Ze/10;for(let i=0;i<10;i++){let s=i*t;n.spoke(s,.13,.05,s,.42,.05,.7,.82,.4,.012);for(let r of[-1,1])n.spoke(s+r*.02,.4,.045,s+r*t*.42,.665,.042,.82,.95,.4,.01)}ti(n,.17,.78),ti(e,.075,.85)},aero(n,e){tn(n,.04);let t=Ze/6;for(let i=0;i<6;i++){let s=i*t;n.slice(s+.1,s+t-.1,.33,.665,.9,.97,5,.6)}n.lathe([[.6,.35],[.88,.33],[.93,.12]],Kt),e.lathe([[.92,.125],[.95,.1],[.95,0]],24)},trident(n,e){tn(n,.075);for(let t=0;t<3;t++){let i=t/3*Ze+.52;n.spoke(i,.08,.27,i,.4,.24,.78,.88);for(let s of[-1,0,1])n.spoke(i+s*.16,.38,.075,i+s*.42,.665,.09,.88,.96,.35,.015)}ti(n,.22,.84),ti(e,.1,.9)},halo(n,e,t){e.lathe([[.88,dt+.015],[1,dt-.01],[1,dt-.09],[.4,dt-.1]],Kt),t.lathe([[.9,.575],[.95,.56],[.95,.5],[.9,.485]],Kt);for(let i=0;i<9;i++){let s=i/9*Ze;e.spoke(s,.12,.07,s,.63,.045,.7,.88,.35,.012)}ti(e,.18,.8),t.lathe([[.8,.09],[.84,.07],[.84,0]],24)},gear(n,e){n.lathe([[.85,dt+.03],[1,dt],[1,dt-.13],[.4,dt-.15]],Kt);for(let t=0;t<12;t++){let i=t/12*Ze;e.slice(i-.055,i+.055,dt-.1,dt-.035,1.05,1.05,1,.95)}for(let t=0;t<8;t++){let i=t/8*Ze;n.spoke(i,.2,.1,i,.57,.17,.7,.82)}n.lathe([[.35,.27],[.74,.25],[.8,.16]],8),ti(e,.15,.88)},star(n,e){tn(n,.05);for(let t=0;t<5;t++){let i=t/5*Ze,s=(r,o)=>[Math.cos(o)*r,Math.sin(o)*r];for(let r of[-1,1])n.block([[0,0],s(.67,i),s(.27,i+r*Ze/10)],.4,[.98,.94,.7],0)}e.lathe([[.9,.1],[1,.08],[1,0]],5)},vinyl(n,e){tn(n,.03);let t=[[.6,.665],[.9,.66]];for(let i=0;i<8;i++){let s=.64-i*.045;t.push([.925,s],[.9,s-.022])}e.lathe(t,36),n.lathe([[.88,.275],[.945,.265],[.945,.07]],28),e.lathe([[.945,.21],[.955,.205],[.955,.19],[.945,.185]],28),e.lathe([[.94,.075],[.99,.055],[.99,0]],12)},reactor(n,e,t){tn(n,.06),e.lathe([[.7,.64],[.74,.6],[.74,0]],Kt);for(let i=0;i<3;i++){let s=i/3*Ze;t.slice(s+.14,s+Ze/3-.14,.36,.43,.86,.86,7,.7),n.slice(s-.34,s+.34,.24,.62,.86,.96,4,.7)}for(let i=0;i<24;i++){let s=(i+.5)/24*Ze;Math.abs((s/(Ze/3)+.5)%1-.5)>.2&&t.slice(s-.035,s+.035,.51,.58,.84,.84,1,.7)}n.lathe([[.7,.21],[.92,.19],[.92,.135],[.74,.125]],24),t.lathe([[.74,.125],[.88,.1],[.88,0]],20)},shuriken(n,e){tn(e,.05);let t=(i,s)=>[Math.cos(s)*i,Math.sin(s)*i];for(let i=0;i<4;i++){let s=i/4*Ze;n.block([[0,0],t(.3,s-.42),t(.67,s+.12)],.5,[.86,.78,.97],0),n.block([[0,0],t(.67,s+.12),t(.36,s+.6)],.5,[.86,.97,.66],0)}e.lathe([[.7,.13],[.93,.11],[.93,.06],[.86,.05],[.86,0]],20)},web(n,e){tn(n,.04);let t=9,i=(s,r)=>[Math.cos(r/t*Ze)*s,Math.sin(r/t*Ze)*s];for(let s=0;s<t;s++){n.spoke(s/t*Ze,.06,.05,s/t*Ze,.67,.035,.84,.95,.6,.01);for(let[r,o]of[[.24,.026],[.38,.026],[.53,.028]]){let a=[Math.cos((s+.5)/t*Ze)*r*.84,Math.sin((s+.5)/t*Ze)*r*.84];n.bar(i(r,s),a,o,.84+r*.12,.7,.004),n.bar(a,i(r,s+1),o,.84+r*.12,.7,.004)}}ti(e,.09,.93,.7)},wire(n,e){tn(n,.09);for(let t=0;t<24;t++){let i=t/24*Ze;n.spoke(i,.13,.016,i+.42,.63,.016,.95,.72,.6,.003),n.spoke(i,.13,.016,i-.42,.63,.016,.84,.62,.5,.003)}n.lathe([[.5,.17],[.9,.16],[.99,.1]],24),e.lathe([[.985,.105],[1.02,.08],[1.02,0]],3)},hive(n,e){tn(n,.07);let t=.155,i=new Set;for(let s=-3;s<=3;s++)for(let r=-3;r<=3;r++){let o=t*1.5*s,a=t*Math.sqrt(3)*(r+s/2);if(Math.hypot(o,a)>.54)continue;let l=c=>[o+t*Math.cos(c*Ze/6),a+t*Math.sin(c*Ze/6)];for(let c=0;c<6;c++){let[h,f]=[l(c),l(c+1)],u=`${Math.round((h[0]+f[0])*99)},${Math.round((h[1]+f[1])*99)}`;i.has(u)||Math.max(Math.hypot(...h),Math.hypot(...f))>.66||(i.add(u),n.bar(h,f,.032,.92,.6,.006))}(s+2*r+30)%3===0&&n.puck(o,a,t*.72,.84,.6,6,.02)}},orbit(n,e,t){tn(n,.04),e.lathe([[.62,.66],[.66,.6],[.66,0]],Kt);for(let[i,s]of[[.5,.022],[.31,.022]])n.lathe([[.7,i+s],[.9,i+s*.6],[.9,i-s*.6],[.7,i-s]],36);for(let i=0;i<3;i++)e.spoke(i/3*Ze+.4,.1,.05,i/3*Ze+.4,.66,.04,.78,.86,.6,.01);for(let i=0;i<3;i++)t.puck(Math.cos(i/3*Ze)*.5,Math.sin(i/3*Ze)*.5,.072,.98,.7,12);for(let i=0;i<2;i++)t.puck(Math.cos(i/2*Ze+1.2)*.31,Math.sin(i/2*Ze+1.2)*.31,.05,.96,.7,10);n.lathe([[.66,.15],[.9,.12],[.96,.05],[.96,0]],20)},petal(n,e){tn(n,.035);for(let t=0;t<6;t++){let i=t/6*Ze,s=Array.from({length:12},(r,o)=>{let a=o/12*Ze,[l,c]=[.405+Math.cos(a)*.255,Math.sin(a)*.17*(1+.28*Math.cos(a))];return[Math.cos(i)*l-Math.sin(i)*c,Math.sin(i)*l+Math.cos(i)*c]});n.block(s,.5,s.map((r,o)=>.88+.08*Math.cos(o/12*Ze)),.035)}e.lathe([[.6,.16],[.9,.14],[.98,.06],[.98,0]],16)}},Wh=new Map;function qh(n){let e=Wh.get(n);if(!e){let[t,i,s,r]=[new Cs,new Cs,new Cs,new Cs];qg(t),Zg(i),Yg[n](s,i,r),e={tyre:t.build(),dark:i.build()};let[o,a]=[s.build(),r.build()];o.getAttribute("position").count&&(e.rim=o),a.getAttribute("position").count&&(e.glow=a),Wh.set(n,e)}return e}var $g=new Set(["HeadlightGlow","TaillightGlow"]),Jg=2.4;function uo(n){return n.castShadow=n.receiveShadow=!0,n}var Kg={gloss:[.46,.12,.9,.85,0,.1],matte:[.86,.02,0,.6,0,0],metallic:[.3,.72,.9,1.15,0,.22],pearl:[.27,.58,1,1.45,1,.12]},fo=class{constructor(e,t,i){se(this,"tone",{uBody:{value:new Ie},uTone:{value:new Ie},uToneK:{value:0}});se(this,"paint");se(this,"thumbPaint");se(this,"rim",new xi({roughness:.27,metalness:.85,envMapIntensity:1.25}));se(this,"rimGlow",new gn({toneMapped:!1}));se(this,"vent",new gn({toneMapped:!1}));se(this,"ball",new tr({color:"#c4ccd8",roughness:.38,metalness:.35,clearcoat:.4}));se(this,"tyre",new xi({color:1909034,roughness:.78,metalness:0}));se(this,"dark",new xi({color:1711914,roughness:.55,metalness:.4}));se(this,"named",new Map);let s=r=>{let o=new tr({map:r,normalMap:i,clearcoat:.8,clearcoatRoughness:.06});return o.onBeforeCompile=a=>{Object.assign(a.uniforms,this.tone),a.fragmentShader=`uniform vec3 uBody, uTone;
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
          }`)},o};this.paint=s(e),this.thumbPaint=s(t)}setFinish({finish:e,primary:t,secondary:i,decal:s}){let[r,o,a,l,c,h]=Kg[e];for(let f of[this.paint,this.thumbPaint])f.roughness=r,f.metalness=o,f.clearcoat=Math.max(a,.001),f.envMapIntensity=l,f.normalScale.setScalar(h);this.tone.uBody.value.set(t),this.tone.uTone.value.set(i),this.tone.uToneK.value=ho(s)?0:c}setRim(e,t,i,s){e.color.set(s??(i==="stock"?"#bcc4d2":Xh[i])),e.metalness=s?.5:.85,e.roughness=s?.32:.27,t.color.set(s??Xl[i]??Xl.halo).multiplyScalar(1.2)}wheel(e){return e==="tyre"?this.tyre:e==="dark"?this.dark:e==="rim"?this.rim:this.rimGlow}kit(e,t,i){let s=`${t}/${i}`,r=this.named.get(s);if(!r){let o=e.materials.get(i);r=$g.has(i)||t==="ball"&&i.includes("Glow")?new gn({color:o.emissive.clone().multiplyScalar(Jg),toneMapped:!1}):new xi({color:o.color,metalness:o.metalness,roughness:i==="WindowGlass"?.07:o.roughness,envMapIntensity:i==="WindowGlass"?1.6:1}),this.named.set(s,r)}return r}dispose(){for(let e of[this.paint,this.thumbPaint,this.rim,this.rimGlow,this.vent,this.ball,this.tyre,this.dark,...this.named.values()])e.dispose()}},po=class n{constructor(e,t,i){se(this,"mats",i);se(this,"group",new Ft);se(this,"vents");se(this,"half");se(this,"frontHub");se(this,"painted",[]);se(this,"hubs",[]);se(this,"wheels","stock");let s=new wn,r=[new wn,new wn],o=new Map;for(let l of e.parts){let c=e.at.get(l.node),h=l.node.startsWith("wheel_"),f=l.material==="BoostGlow",u=l.material==="BodyPaint"?i.paint:f?i.vent:h&&l.material==="RimAlloy"?i.rim:i.kit(e,t,l.material),d=uo(new it(l.geometry,u));if(h){let m=o.get(l.node);m||(m={node:new Ft,spin:new Ft,radius:0,half:0,stock:[],fitted:[]},m.node.position.copy(c),m.node.add(m.spin),this.group.add(m.node),o.set(l.node,m)),l.material==="TireRubber"&&(l.geometry.computeBoundingBox(),m.radius=l.geometry.boundingBox.max.z,m.half=l.geometry.boundingBox.max.x),m.stock.push(d),m.spin.add(d);continue}if(d.position.copy(c),this.group.add(d),l.material==="BodyPaint"&&(this.painted.push(d),l.geometry.computeBoundingBox(),s.union(l.geometry.boundingBox.clone().translate(c))),f&&l.node==="exhaust"){let m=l.geometry.getAttribute("position"),v=new A;for(let g=0;g<m.count;g++)r[m.getX(g)<0?0:1].expandByPoint(v.fromBufferAttribute(m,g).add(c))}}this.hubs=[...o.values()],this.frontHub=this.hubs.reduce((l,c)=>c.node.position.x>0&&c.node.position.z>l.z?c.node.position:l,new A(0,0,-9));let a=l=>{let c=l.getCenter(new A);return c.z=l.min.z-.01,c};this.vents=[a(r[0]),a(r[1])],this.half=new ye(s.max.x,(s.max.z-s.min.z)/2)}setPaint(e){for(let t of this.painted)t.material=e}setWheels(e){if(e!==this.wheels){this.wheels=e;for(let t of this.hubs){t.spin.remove(...t.stock,...t.fitted),t.fitted=e==="stock"?[]:n.fit(e,this.mats,t.radius,t.half);let i=t.node.position.x<0;t.node.scale.x=i&&e!=="stock"?-1:1,t.spin.add(...e==="stock"?t.stock:t.fitted)}}}static fit(e,t,i,s){return Object.entries(qh(e)).map(([r,o])=>{let a=uo(new it(o,t.wheel(r)));return a.scale.set(s,i,i),a})}sampleWheel(e){let t=new Ft,i=this.hubs.find(s=>s.node.position.x>0);if(e==="stock")for(let s of i.stock)t.add(new it(s.geometry,s.material));else t.add(...n.fit(e,this.mats,i.radius,i.half));return t.scale.setScalar(.5/i.radius),t}roll(e){for(let t of this.hubs)t.spin.rotation.x=(t.spin.rotation.x+e)%(Math.PI*2)}};function mo(n,e){n.setRim(n.rim,n.rimGlow,e.wheels,_i(e.wheels,e.wheelColor))}var Zh={soft:0,flame:1,streak:2,square:3,hex:4,ring:5,smoke:6,star:7,paper:8,card:9,bolt:10,petal:11,note:12,digit:13,bubble:14,flake:15,drop:16,gem:17,rays:18,sprite:19,slab:20,vortex:21},jg={camera:0,travel:1,tumble:2,z:3,floor:4,turn:5},ql=`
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
`,Qg=`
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

${ql}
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
`,e1=`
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
`,go=null,vo=class{constructor(e,t,i,s,r){se(this,"mesh");go??(go={position:new Rt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),index:new Rt(new Uint16Array([0,1,2,0,2,3]),1)});let o=new oo;o.setAttribute("position",go.position),o.setIndex(go.index);let a=new Float32Array(e.n*4),l=new Float32Array(e.n),c=1013+e.n*31+Zh[e.shape]*7;for(let d=0;d<a.length;d++)a[d]=(c=c*48271%2147483647)/2147483647;for(let d=0;d<e.n;d++)l[d]=d/e.n;o.setAttribute("aR",new Ss(a,4)),o.setAttribute("aI",new Ss(l,1)),o.instanceCount=e.n;let h=d=>({value:d}),f=d=>({value:new ye(d[0],d[1])}),u=new yt({vertexShader:Qg,fragmentShader:e1,uniforms:{uT:h(0),uOn:h(e.delay??0),uOff:h(1e9),uBurst:h(t?1:0),uSpread:h(e.spread??0),uCone:h(e.cone),uDrag:h(e.drag??0),uLift:h(e.lift??0),uJit:h(e.jitter??0),uStretch:h(e.stretch??0),uSpin:h(e.spin??0),uFade:h(e.fade??.45),uAlpha:h(e.alpha??1),uGroups:h(e.groups?.[0]??1),uGroupR:h(e.groups?.[1]??0),uSnap:h(e.snap??0),uTwinkle:h(e.twinkle??0),uScale:h(1),uSolid:h(e.solid??0),uPalette:h(e.palette?1:0),uImplode:h(e.implode?1:0),uUp:h(e.up?1:0),uPop:h(e.pop?1:0),uHue:h(e.rainbow&&!r?1:0),uFan:h(e.fan??0),uTrail:h(e.trail?1:0),uVortex:f(e.vortex??[0,0]),uFrom:{value:new A(...e.offset??[0,0,0])},uLife:f(e.life),uSpeed:f(e.speed),uSwirl:f(e.swirl??[0,0]),uSize:f(e.size),uA:{value:new A},uB:{value:new A},uDir:{value:new A(...e.dir??[0,0,-1]).normalize()},uC0:{value:i(e.colors[0])},uC1:{value:i(e.colors[1])},uC2:{value:i(e.colors[2])},uFace:{value:jg[e.face??"camera"]},uShape:{value:Zh[e.shape]}},transparent:!0,depthWrite:!1,side:Nt,blending:Cn,blendSrc:ei,blendDst:En});this.mesh=new it(o,u),this.mesh.frustumCulled=!1,this.mesh.renderOrder=s}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function $h(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct,c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Yh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let m=Yh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Yh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Rt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Zl=Math.PI*2,ni=-1.25;function jt(n,e,t,i){let s=n.index?n.toNonIndexed():n;s.deleteAttribute("uv");let r=s.getAttribute("position").count,o=a=>new ht(Float32Array.from({length:r*a.length},(l,c)=>a[c%a.length]),a.length);return s.setAttribute("aP",o([e.x,e.y,e.z])),s.setAttribute("aD",o([t,i])),s}var t1={crystals(){let n=[],e=new A(0,ni,-.1);for(let t=0;t<40;t++){let i=t*.618034%1,s=.16+.84*Math.sqrt(1-t/40),r=t*2.39996,o=Math.sqrt(1-s*s),a=new A(Math.cos(r)*o*1.25,s,Math.sin(r)*o).normalize(),l=(.9+1.9*s)*(.7+.5*i),c=.1+.13*(i*7%1),h=new Qs([[c*.55,0],[c,l*.72],[0,l]].map(([f,u])=>new ye(f,u)),6).toNonIndexed();h.applyQuaternion(new On().setFromUnitVectors(new A(0,1,0),a)),h.translate(e.x,e.y,e.z),h.computeVertexNormals(),n.push(jt(h,e,.02+(1-s)*.16+i*.05,i))}return n},bars(){return Array.from({length:36},(n,e)=>{let t=e/36*Zl,i=e*.618034%1,s=new kn(.27,1,.13).translate(0,.5,0).rotateY(-t+Math.PI/2),r=new A(Math.cos(t)*2.5,ni,Math.sin(t)*2.5);return s.scale(1,1.1+1.5*(.5+.5*Math.sin(t*3))+.5*i,1).translate(r.x,r.y,r.z),jt(s,r,Math.abs(Math.sin(t/2))*.22,i)})},cup(){let n=[[0,-.95],[.5,-.95],[.5,-.8],[.34,-.76],[.3,-.62],[.12,-.5],[.09,-.3],[.17,-.22],[.09,-.14],[.2,-.04],[.42,.12],[.56,.4],[.6,.78],[.66,.86],[.6,.88],[.52,.78],[.44,.4],[0,.16]].map(([i,s])=>new ye(i,s)),e=new A(0,0,0),t=[jt(new Qs(n,40),e,0,0)];for(let i of[-1,1]){let s=new Es([[.52,.68],[.86,.74],[.95,.46],[.72,.2],[.36,.08]].map(([r,o])=>new A(i*r,o,0)));t.push(jt(new er(s,20,.05,8),e,0,0))}return t},flower(){let n=[];return[[9,2.3,.62,.1],[8,1.65,.52,.55],[6,1,.38,1]].forEach(([e,t,i,s],r)=>{for(let o=0;o<e;o++){let a=new Jt(1,1,4,8),l=a.getAttribute("position");for(let c=0;c<l.count;c++){let h=l.getY(c)+.5,f=l.getX(c)*2,u=i*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(Math.min(.985,h+.02),.8))),.7);l.setXYZ(c,f*u,h*t-.05-.1*t*f*f*h,-s*h*(1.2-.5*h)-.16*f*f*h-r*.03)}a.rotateZ(o/e*Zl+r*.35),a.computeVertexNormals(),n.push(jt(a,new A(0,0,0),r*.13+o%2*.05,o/e))}}),n},dragons(){let n=[],t=l=>.2*Math.pow(Math.sin(Math.PI*Math.min(1,.3+l*.7)),.8)*(1-.3*l)+.008,i=(l,c=12)=>{let h=new Jt(1,1,c,l.length-1),f=h.getAttribute("position");l.forEach(([d,m,v,g],p)=>{for(let b=0;b<=c;b++){let _=b/c*Zl;f.setXYZ(p*(c+1)+b,Math.sin(_)*m,(v+g)/2+Math.cos(_)*(v-g)/2,d)}}),h.computeVertexNormals();let u=h.getAttribute("normal");for(let d=0;d<l.length;d++){let[m,v]=[d*(c+1),d*(c+1)+c],g=new A(u.getX(m)+u.getX(v),u.getY(m)+u.getY(v),u.getZ(m)+u.getZ(v)).normalize();u.setXYZ(m,g.x,g.y,g.z),u.setXYZ(v,g.x,g.y,g.z)}return h},s=(l,c,h=9,f=5)=>{let u=new Es(l.map(([v,g,p])=>new A(v,g,p))),d=new er(u,h,c,f),m=d.getAttribute("position");for(let v=0;v<m.count;v++){let g=Math.floor(v/(f+1))/h,p=u.getPointAt(g),b=1-.93*g;m.setXYZ(v,p.x+(m.getX(v)-p.x)*b,p.y+(m.getY(v)-p.y)*b,p.z+(m.getZ(v)-p.z)*b)}return d},r=(l,c,h)=>{let f=new Jt(1,1,2,l),u=f.getAttribute("position"),d=[];for(let p=0;p<u.count;p++){let b=u.getX(p)+.5,[_,y]=[c(.5-u.getY(p)),h(.5-u.getY(p))];u.setXYZ(p,_[0]+(y[0]-_[0])*b,_[1]+(y[1]-_[1])*b,_[2]+(y[2]-_[2])*b),d.push(b)}f.computeVertexNormals();let m=Array.from(f.index.array,p=>d[p]),v=jt(f,new A(2,0,0),0,0),g=v.getAttribute("aP");return m.forEach((p,b)=>g.setZ(b,p)),v},o=(l,c,h)=>{for(let f=0;f<l.getAttribute("aD").count;f++)l.getAttribute("aD").setY(f,c),h&&l.getAttribute("aP").setY(f,1);n.push(l)},a=new A(0,0,0);for(let l of[0,1]){o(jt(i(Array.from({length:45},(h,f)=>{let u=f/44,d=t(u);return[-u*5.2+.04,d*.84,d,-d*.92]}),8),a,0,l),l,!1);let c=h=>.27+.36*Math.exp(-h*9)+.34*Math.pow(h,6);o(r(52,h=>[0,t(h)*.7,-h*5.2],h=>[0,t(h)*.7+c(h),-h*5.2-.22]),l,!1),o(r(14,h=>[0,-t(.82+h*.18)*.6,-(.82+h*.18)*5.2],h=>[0,-.1-.34*h,-(.82+h*.18)*5.2-.3]),l,!1),o(jt(i([[-.12,.13,.16,-.14],[0,.18,.2,-.14],[.12,.215,.24,-.1],[.23,.21,.255,-.06],[.31,.17,.2,-.045],[.4,.115,.115,-.04],[.55,.095,.085,-.045],[.7,.105,.11,-.06],[.79,.08,.09,-.06],[.84,.01,.02,-.02]]),a,0,l),l,!0),o(jt(i([[-.02,.1,-.02,-.15],[.14,.13,-.06,-.17],[.32,.1,-.1,-.19],[.48,.075,-.13,-.205],[.62,.055,-.15,-.21],[.68,.008,-.165,-.18]],8),a,0,l),l,!0);for(let h of[-1,1]){o(jt(s([[h*.1,.2,.14],[h*.19,.36,0],[h*.25,.42,-.26],[h*.2,.56,-.56]],.045),a,0,l),l,!0),o(jt(s([[h*.09,0,.72],[h*.26,-.03,.62],[h*.4,0,.2],[h*.42,.1,-.3],[h*.55,.02,-.85]],.016),a,0,l),l,!0);for(let[f,u,d,m]of[[.16,.2,-.62,.26],[.07,.3,-.55,.1],[-.03,.31,-.46,-.1],[-.11,.2,-.4,-.27]])o(jt(s([[h*.13,f,.08],[h*(.15+u*.7),(f+m)/2+.03,d*.35],[h*(.13+u),m,d]],.05,6,4),a,0,l),l,!0);o(jt(s([[h*.1,.17,.44],[h*.18,.21,.3],[h*.24,.27,.05]],.035,5,4),a,0,l),l,!0);for(let[f,u,d]of[[.7,-.05,-.1],[.5,-.04,-.07]])o(jt(s([[h*.075,u,f],[h*.08,u+d,f-.02]],.02,2,4),new A(1,0,0),0,l),l,!0);o(jt(new yi(.036,6,5).scale(.7,.8,1.5).rotateX(.35).translate(h*.168,.13,.31),new A(1,0,0),0,l),l,!0)}for(let h of[-.05,0,.05])o(jt(s([[h,-.2,.42],[h*2,-.34,.3],[h*3.2,-.44-(h?0:.08),.02]],.035,6,4),a,0,l),l,!0)}return n},lightning(){let n=[],e=7,t=()=>(e=e*16807%2147483647)/2147483647,i=a=>new A(t()-.5,t()-.5,t()-.5).multiplyScalar(a),s=(a,l,c)=>{let h=[a,l],f=a.distanceTo(l)*.36;for(let u=0;u<c;u++,f*=.54)h=h.flatMap((d,m)=>m?[h[m-1].clone().lerp(d,.4+.2*t()).add(i(f)),d]:[d]);return h},r=(a,l,c,h,f,u)=>{let d=[],m=[],v=[],g=[],p=a.length-1,b=(y,L)=>{let w=a[Math.min(p,y+1)].clone().sub(a[Math.max(0,y-1)]).normalize();d.push(a[y].x,a[y].y,a[y].z),m.push(w.x,w.y,w.z),v.push(L,l*(1-.65*(y/p)),c+(h-c)*(y/p)),g.push(f,u)};for(let y=0;y<p;y++)for(let[L,w]of[[y,-1],[y+1,-1],[y+1,1],[y,-1],[y+1,1],[y,1]])b(L,w);let _=new Ct;for(let[y,L,w]of[["position",d,3],["normal",m,3],["aP",v,3],["aD",g,2]])_.setAttribute(y,new ht(L,w));n.push(_)};return[[-2.3,ni,-.9,0],[2.5,.9,-.5,0],[-1.7,1.7,-.3,.02],[1.2,ni,-1.6,.03],[.5,2.2,-.4,.24],[2.7,ni,-.7,.3],[-2.8,.4,-.8,.46],[-.5,ni,-1.9,.52],[1.9,1.7,-.6,.7],[-1.9,ni,-1.5,.76],[2.9,-.2,-1,.94],[-1.1,2,-.6,1],[.9,ni,-1.9,1.18]].forEach(([a,l,c,h],f)=>{let u=new A(a,l,c),d=s(u.clone().normalize().multiplyScalar(.45),u,5),m=f*.618034%1;r(d,.17,0,1,h,m);for(let v of[9,16,22]){let g=v/32,p=d[v],b=u.clone().sub(p).multiplyScalar(.62+.2*t()),_=p.clone().add(b).add(i(b.length()*1.5));_.y=Math.max(_.y,ni),r(s(p,_,3),.085,g,1,h,m)}}),n}},n1=`
attribute vec3 aP;
attribute vec2 aD;
uniform float uT, uK;
uniform int uKind;
varying vec3 vN, vW, vP;
varying float vH;
varying float vV;
${ql}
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
`,i1=`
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
`,s1={crystals:0,bars:1,cup:2,flower:3,dragons:4,lightning:5},Jh=new Map;function r1(n){let e=Jh.get(n);return e||Jh.set(n,e=$h(t1[n]())),e}var yo=class{constructor(e,t){se(this,"def",e);se(this,"mesh");this.mesh=new it(r1(e.kind),new yt({vertexShader:n1,fragmentShader:i1,uniforms:{uT:{value:0},uK:{value:0},uKind:{value:s1[e.kind]},uHot:{value:t("hot")},uMain:{value:t("main")},uDeep:{value:t("deep")}},side:Nt,transparent:!0,depthWrite:e.kind!=="lightning",blending:Cn,blendSrc:ei,blendDst:En})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=15}at(e){let t=(e-this.def.from)/this.def.time;this.mesh.visible=t>=0&&t<=1,this.mesh.material.uniforms.uT.value=e-this.def.from,this.mesh.material.uniforms.uK.value=t}dispose(){this.mesh.material.dispose()}};var jh=[6.5,8.5],xo=(n,e,t=0,i=.55)=>({colors:n,jet:{len:1.35,r:.085,steady:0},layers:[{n:26,shape:"smoke",life:[.8,1.2],cone:.08,speed:[4,5.5],lift:1,size:[.12,.4],colors:["#2a2f3a","#232833","#1a1e28"],alpha:.2,solid:1,fade:.2},{n:60,shape:"soft",life:[.4,.75],cone:.04,speed:[5.5,7],size:[.16,.34],colors:["main","main","deep"],alpha:.24},{n:190,shape:"flame",life:[.3,.68],cone:.055,speed:jh,size:[.1,.22],colors:["hot","main","deep"],alpha:i,spin:4,fade:.3},{n:80,shape:"streak",face:"travel",life:[.45,1],cone:.17,speed:[4.5,8.5],lift:-2.2,size:[.012,.006],stretch:.024,colors:["hot","main","main"]},{n:e,shape:"star",life:[.4,1],cone:.13,speed:[4,7],drag:.5,size:[.1,.03],colors:["hot","hot","main"],twinkle:14,fade:.6},...t?[{n:t,shape:"soft",life:[.6,1.5],cone:.12,speed:[3,6.5],drag:.7,lift:-.7,jitter:.1,size:[.034,.014],colors:["hot","main","main"],twinkle:9,fade:.7}]:[]]}),o1={alpha:xo({hot:"#ffb540",main:"#dd7a0a",deep:"#87480a"},110,380,.34),ultraviolet:xo({hot:"#e6a8ff",main:"#9a34ff",deep:"#4a1fd6"},34),aqua:xo({hot:"#a8fff4",main:"#12cbe0",deep:"#0a63c4"},34),teal:xo({hot:"#7dffcf",main:"#0cb487",deep:"#04605a"},34),flame:{colors:{hot:"#ffe8b0",main:"#ff8420",deep:"#bd2408"},jet:{len:1,r:.075,steady:0},layers:[{n:26,shape:"smoke",life:[.7,1.1],cone:.09,speed:[4,5.5],lift:1.2,size:[.12,.42],colors:["#2a2f3a","#232833","#1a1e28"],alpha:.26,solid:1,fade:.2},{n:130,shape:"flame",life:[.24,.5],cone:.06,speed:jh,size:[.09,.2],colors:["hot","main","deep"],alpha:.62,spin:4,fade:.3},{n:46,shape:"streak",face:"travel",life:[.4,.9],cone:.2,speed:[4,8],lift:-2.5,size:[.012,.006],stretch:.02,colors:["hot","main","main"]}]},ion:{colors:{hot:"#eafcff",main:"#38c6ff",deep:"#1246d6"},jet:{len:3.4,r:.05,steady:1},layers:[{n:22,shape:"ring",face:"z",life:[.5,.62],cone:0,speed:[6.4,6.6],size:[.09,.3],colors:["hot","main","deep"],alpha:.75,fade:.2},{n:70,shape:"streak",face:"travel",life:[.3,.55],cone:.05,speed:[8,11],jitter:.04,size:[.012,.004],stretch:.045,colors:["hot","main","deep"]}]},plasma:{colors:{hot:"#ffe3ff",main:"#d64bff",deep:"#4a1fd6"},jet:{len:.8,r:.06,steady:.4},layers:[{n:150,shape:"soft",life:[.55,.75],cone:.01,speed:[6,6.4],swirl:[.1,3.2],size:[.1,.13],colors:["hot","main","deep"],alpha:.7,fade:.4},{n:14,shape:"bolt",face:"travel",life:[.12,.28],cone:.06,speed:[5,8],size:[.1,.16],stretch:.05,colors:["hot","main","main"],alpha:.8}]},sparks:{colors:{hot:"#fff7dc",main:"#ffc23d",deep:"#ff5a1f"},jet:{len:.45,r:.05,steady:0},layers:[{n:260,shape:"streak",face:"travel",life:[.35,1],cone:.2,speed:[4,8.5],lift:-6,size:[.011,.006],stretch:.022,colors:["hot","main","deep"],fade:.6},{n:34,shape:"star",life:[.1,.3],cone:.22,speed:[3,7],size:[.12,.03],colors:["hot","hot","main"],spin:6}]},vapor:{colors:{hot:"#ffffff",main:"#cfe0f5",deep:"#7f96bd"},layers:[{n:110,shape:"smoke",life:[.8,1.3],cone:.07,speed:[5,6.5],drag:1.1,lift:.5,size:[.09,.42],colors:["hot","main","deep"],alpha:.4,solid:.9,spin:1.2,fade:.15},{n:24,shape:"ring",face:"z",life:[.6,.8],cone:.02,speed:[4.5,5],size:[.1,.42],colors:["hot","main","main"],alpha:.3,fade:.1}]},voxel:{colors:{hot:"#d9ffe9",main:"#2fe58a",deep:"#0b7f6b"},layers:[{n:170,shape:"square",life:[.45,.95],cone:.09,speed:[4.5,6.5],size:[.085,.02],colors:["hot","main","deep"],alpha:.9,solid:.35,snap:.085,fade:.8}]},hexa:{colors:{hot:"#f2fff0",main:"#9be22d",deep:"#1f8f4a"},jet:{len:.7,r:.05,steady:1},layers:[{n:70,shape:"hex",life:[.5,.85],cone:.07,speed:[5,6.5],size:[.05,.2],colors:["hot","main","deep"],alpha:.8,spin:1.4,fade:.35},{n:60,shape:"hex",life:[.3,.6],cone:.16,speed:[5,8],size:[.03,.02],colors:["hot","hot","main"],alpha:1}]},stardust:{colors:{hot:"#ffffff",main:"#ffd76a",deep:"#ff7fc4"},layers:[{n:90,shape:"soft",life:[.4,.8],cone:.07,speed:[5,6.5],size:[.08,.2],colors:["main","deep","deep"],alpha:.3},{n:190,shape:"star",life:[.6,1.3],cone:.16,speed:[3.5,6],drag:.6,size:[.1,.04],colors:["hot","main","deep"],palette:!0,twinkle:9,spin:1.5,fade:.5}]},thunder:{colors:{hot:"#ffffff",main:"#ffe14a",deep:"#7a5cff"},jet:{len:1.3,r:.045,steady:1},layers:[{n:40,shape:"soft",life:[.3,.6],cone:.05,speed:[5,7],size:[.12,.3],colors:["deep","deep","deep"],alpha:.3},{n:15,shape:"bolt",face:"travel",life:[.16,.5],cone:.09,speed:[5,8.5],size:[.17,.26],stretch:.085,colors:["hot","main","deep"],fade:.75},{n:70,shape:"streak",face:"travel",life:[.25,.6],cone:.28,speed:[4,8],lift:-4,size:[.009,.005],stretch:.02,colors:["hot","main","deep"]}]},frost:{colors:{hot:"#ffffff",main:"#9fe4ff",deep:"#3f8fe0"},jet:{len:.6,r:.05,steady:.8},layers:[{n:60,shape:"smoke",life:[.7,1.2],cone:.08,speed:[4.5,6],drag:1,lift:-.4,size:[.1,.4],colors:["hot","main","deep"],alpha:.2,solid:.4,fade:.15},{n:80,shape:"flake",life:[.7,1.4],cone:.12,speed:[3.4,5.6],drag:.5,lift:-.7,size:[.06,.13],colors:["hot","hot","main"],spin:2.2,fade:.6},{n:60,shape:"star",life:[.3,.8],cone:.18,speed:[4,7],size:[.07,.02],colors:["hot","hot","main"],twinkle:14}]},magma:{colors:{hot:"#ffe08a",main:"#ff5a12",deep:"#7a1206"},jet:{len:.7,r:.08,steady:.2},layers:[{n:34,shape:"smoke",life:[.8,1.3],cone:.1,speed:[3.5,5],lift:1.6,size:[.12,.5],colors:["#3a2a2a","#26222a","#191b24"],alpha:.4,solid:1,fade:.2},{n:60,shape:"flame",life:[.2,.45],cone:.06,speed:[5.5,7.5],size:[.11,.2],colors:["hot","main","deep"],alpha:.5,spin:3},{n:90,shape:"drop",life:[.6,1.2],cone:.12,speed:[3.4,6.4],lift:-4.4,size:[.055,.035],colors:["hot","main","deep"],solid:1,spin:2,fade:.85},{n:60,shape:"soft",life:[.6,1.2],cone:.12,speed:[3.4,6.4],lift:-4.4,size:[.15,.09],colors:["main","main","deep"],alpha:.4,fade:.6}]},blossom:{colors:{hot:"#fff0f5",main:"#ff9ec4",deep:"#e0598f"},layers:[{n:50,shape:"soft",life:[.4,.8],cone:.05,speed:[5,6.5],size:[.1,.22],colors:["hot","main","deep"],alpha:.32},{n:150,shape:"petal",face:"tumble",life:[.9,1.6],cone:.13,speed:[3.4,6],drag:.8,lift:-.8,size:[.07,.07],spin:5,colors:["hot","main","deep"],palette:!0,solid:1,fade:.8}]},fizz:{colors:{hot:"#ffffff",main:"#7fe9ff",deep:"#b48cff"},layers:[{n:46,shape:"bubble",life:[.9,1.6],cone:.12,speed:[2.8,5],drag:.8,lift:1.3,size:[.05,.19],colors:["hot","main","deep"],alpha:.95,fade:.88},{n:110,shape:"bubble",life:[.5,1.2],cone:.11,speed:[4,6],drag:.6,lift:.8,size:[.03,.06],colors:["hot","main","deep"],fade:.85}]},encore:{colors:{hot:"#ffd84d",main:"#ff5fa2",deep:"#4fc3ff"},layers:[{n:90,shape:"soft",life:[.7,.85],cone:.004,speed:[5,5.2],swirl:[.09,1.6],size:[.05,.05],colors:["main","main","deep"],alpha:.5,fade:.4},{n:46,shape:"note",life:[.8,1.4],cone:.11,speed:[3.4,5],drag:.4,lift:.7,size:[.075,.12],colors:["hot","main","deep"],palette:!0,solid:.9,fade:.8},{n:8,shape:"ring",face:"z",life:[.7,.8],cone:0,speed:[4.6,4.8],size:[.08,.42],colors:["hot","main","deep"],alpha:.5,fade:.2}]},binary:{colors:{hot:"#eaffef",main:"#38f06a",deep:"#0a7a3a"},layers:[{n:60,shape:"streak",face:"travel",life:[.25,.5],cone:.05,speed:[7,10],size:[.008,.004],stretch:.05,colors:["main","main","deep"],alpha:.6},{n:150,shape:"digit",life:[.6,1.1],cone:.09,speed:[4.4,5.8],size:[.05,.05],snap:.1,colors:["hot","main","deep"],twinkle:9,fade:.6}]},paint:{colors:{hot:"#ffd400",main:"#ff3d7f",deep:"#18b7ff"},layers:[{n:150,shape:"drop",life:[.6,1.2],cone:.11,speed:[3.8,6.8],lift:-4,size:[.085,.05],colors:["hot","main","deep"],palette:!0,solid:1,spin:1.5,fade:.88},{n:120,shape:"drop",life:[.5,1.1],cone:.2,speed:[4,7.5],lift:-5,size:[.03,.022],colors:["hot","main","deep"],palette:!0,solid:1,fade:.88}]},prism:{colors:{hot:"#ffffff",main:"#b8c6ff",deep:"#7a5cff"},jet:{len:.5,r:.045,steady:1},layers:[{n:420,shape:"streak",face:"travel",life:[.55,.8],cone:0,speed:[6,6.8],fan:.3,size:[.017,.02],stretch:.05,colors:["hot","main","deep"],rainbow:!0,alpha:.75,fade:.5},{n:40,shape:"star",life:[.4,1],cone:.12,speed:[4,6],size:[.09,.03],colors:["#ffffff","#ffffff","#ffffff"],twinkle:12}]},glitch:{colors:{hot:"#ffffff",main:"#19e6ff",deep:"#ff2d8a"},jet:{len:.6,r:.05,steady:1},layers:[{n:130,shape:"slab",life:[.2,.75],cone:.09,speed:[5,8],size:[.17,.08],snap:.06,colors:["hot","main","deep"],palette:!0,twinkle:30,alpha:.9,fade:.85},{n:60,shape:"square",life:[.3,.8],cone:.12,speed:[4,7],size:[.035,.02],snap:.06,colors:["hot","main","deep"],palette:!0,twinkle:22}]},cards:{colors:{hot:"#ffd35c",main:"#c084fc",deep:"#60a5fa"},layers:[{n:50,shape:"soft",life:[.4,.7],cone:.05,speed:[5,6.5],size:[.1,.22],colors:["hot","main","deep"],alpha:.35},{n:90,shape:"star",life:[.4,1.1],cone:.15,speed:[3.5,6],size:[.1,.03],colors:["hot","hot","main"],twinkle:10},{n:26,shape:"card",face:"tumble",life:[.9,1.5],cone:.12,speed:[3,5],drag:.5,lift:-.5,size:[.1,.17],stretch:1.4,spin:3,colors:["hot","main","deep"],palette:!0,solid:1,fade:.86}]}},a1={fireball:{colors:{hot:"#fff3c4",main:"#ff8a1c",deep:"#b3200a"},time:2.8,still:.42,shells:[{style:"rim",from:0,time:.7,r:[.3,6.5],color:"main",gain:.5}],layers:[{n:30,shape:"smoke",life:[1.3,2.6],spread:.25,cone:1,speed:[1.5,4],drag:1.8,lift:.9,size:[.7,1.9],colors:["#3a3340","#2b2d38","#1d212b"],alpha:.5,solid:1,fade:.25},{n:2,shape:"soft",life:[.35,.5],cone:0,speed:[0,0],size:[3.6,6.4],colors:["hot","main","deep"],alpha:.9,fade:.05},{n:120,shape:"flame",life:[.6,1.4],spread:.12,cone:1,speed:[3,12],drag:3.4,lift:.5,size:[.55,1.05],colors:["hot","main","deep"],alpha:.38,spin:1.6,fade:.2},{n:130,shape:"streak",face:"travel",life:[.7,1.7],cone:1,speed:[6,17],drag:1.6,lift:-6,size:[.03,.012],stretch:.035,colors:["hot","main","deep"],fade:.5}]},dragons:{colors:{hot:"#fff0c4",main:"#ff6a14",deep:"#1f8dff"},time:3.9,still:.8,props:[{kind:"dragons",from:0,time:3.4}],shells:[{style:"rim",from:0,time:.7,r:[.3,5.5],color:"main",gain:.5},{style:"rim",from:.12,time:.8,r:[.3,6.5],color:"deep",gain:.5}],layers:[{n:2,shape:"soft",life:[.4,.55],cone:0,speed:[0,0],size:[2.6,4.6],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:110,shape:"flame",life:[.5,1.2],spread:.15,cone:1,speed:[2,9],drag:3.2,lift:.5,size:[.4,.8],colors:["main","main","deep"],palette:!0,alpha:.3,spin:1.6,fade:.2},{n:130,shape:"streak",face:"travel",life:[.5,1.4],cone:1,speed:[6,16],drag:1.8,lift:-4,size:[.03,.012],stretch:.04,colors:["hot","main","deep"],palette:!0},{n:520,shape:"flame",life:[.35,.8],spread:3,trail:!0,jitter:.1,cone:1,speed:[.1,.7],lift:.7,size:[.4,.1],colors:["hot","main","deep"],alpha:.36,spin:2.5,fade:.2},{n:340,shape:"soft",life:[.6,1.4],spread:2.8,trail:!0,jitter:.24,cone:1,speed:[.2,1.3],lift:.5,size:[.045,.012],colors:["hot","main","deep"],twinkle:10,fade:.5}]},shockwave:{colors:{hot:"#f0feff",main:"#35d6ff",deep:"#1450ff"},time:2.2,still:.4,shells:[{style:"rim",from:0,time:.8,r:[.2,5.5],color:"main"},{style:"rim",from:.18,time:.9,r:[.2,7],color:"deep",gain:.8}],layers:[{n:5,shape:"ring",face:"z",life:[.8,.9],spread:.55,cone:0,speed:[0,0],size:[.3,5.4],colors:["hot","main","deep"],fade:.3},{n:3,shape:"ring",face:"floor",life:[.9,1.1],spread:.4,cone:0,speed:[0,0],size:[.4,8],colors:["hot","main","deep"],alpha:.8,fade:.2},{n:170,shape:"streak",face:"travel",life:[.35,.9],spread:.3,cone:1,speed:[9,20],drag:2.2,size:[.035,.012],stretch:.05,colors:["hot","main","deep"]},{n:1,shape:"soft",life:[.5,.5],cone:0,speed:[0,0],size:[3,5],colors:["hot","main","deep"],fade:.05}]},fireworks:{colors:{hot:"#ffd45e",main:"#ff5d8f",deep:"#53b6ff"},time:3.2,still:1.15,layers:[{n:760,shape:"streak",face:"travel",life:[.9,1.6],cone:1,speed:[4.6,7],drag:2,lift:-1.7,size:[.04,.026],stretch:.075,colors:["hot","main","deep"],palette:!0,groups:[8,2.1],fade:.45},{n:260,shape:"star",life:[1.2,1.9],cone:1,speed:[3.2,6.4],drag:2,lift:-1.5,size:[.21,.12],colors:["hot","main","deep"],palette:!0,groups:[8,2.1],twinkle:12,fade:.6},{n:8,shape:"soft",life:[.35,.5],cone:0,speed:[0,0],size:[1.4,3],colors:["hot","main","deep"],palette:!0,groups:[8,2.1],alpha:.85,fade:.05}]},confetti:{colors:{hot:"#ffd23f",main:"#ff6a1a",deep:"#3d8bff"},time:3.6,still:.85,layers:[{n:1,shape:"soft",life:[.35,.35],cone:0,speed:[0,0],size:[2.5,4.5],colors:["#fff3dc","main","main"],alpha:.7,fade:.05},{n:380,shape:"paper",face:"tumble",life:[2.2,3.5],spread:.18,cone:.85,up:!0,speed:[6,17],drag:2.6,lift:-2.1,size:[.085,.085],stretch:1.7,spin:7,colors:["hot","main","deep"],palette:!0,solid:1,fade:.85},{n:60,shape:"paper",face:"tumble",life:[2,3.2],spread:.1,cone:.8,up:!0,speed:[7,15],drag:2.4,lift:-2.4,size:[.035,.035],stretch:9,spin:4,colors:["#f3efe6","hot","main"],palette:!0,solid:1,fade:.85}]},singularity:{colors:{hot:"#fbe9ff",main:"#a64dff",deep:"#2b18c9"},time:3.2,still:.72,peak:.95,shells:[{style:"void",from:0,time:.98,r:[.1,1.15],color:"main"},{style:"rim",from:.95,time:.8,r:[.2,7.5],color:"main"}],layers:[{n:220,shape:"streak",face:"travel",life:[.45,.75],spread:.3,implode:!0,cone:1,speed:[5,9],drag:.6,swirl:[.35,.9],size:[.03,.012],stretch:.05,colors:["deep","main","hot"],fade:.9},{n:3,shape:"ring",face:"z",life:[.7,.95],cone:0,speed:[0,0],size:[3.2,1.2],colors:["deep","main","hot"],fade:.85},{n:1,shape:"soft",delay:.95,life:[.5,.5],cone:0,speed:[0,0],size:[3.5,6.5],colors:["hot","main","deep"],fade:.05},{n:240,shape:"streak",face:"travel",delay:.95,life:[.5,1.5],cone:1,speed:[6,19],drag:2,size:[.035,.014],stretch:.04,colors:["hot","main","deep"]},{n:90,shape:"soft",delay:.95,life:[.8,1.9],cone:1,speed:[2,9],drag:2.4,size:[.5,1.1],colors:["main","main","deep"],alpha:.35}]},storm:{colors:{hot:"#f4fbff",main:"#6fb0ff",deep:"#3a3cff"},time:2.4,still:.34,shells:[{style:"electric",from:0,time:1.9,r:[.35,1.05],color:"main"}],props:[{kind:"lightning",from:0,time:1.9}],layers:[{n:1,shape:"soft",life:[.4,.4],cone:0,speed:[0,0],size:[3,4.6],colors:["hot","main","deep"],alpha:.9,fade:.05},{n:1,shape:"soft",life:[1.8,1.8],cone:0,speed:[0,0],size:[1.5,1.1],colors:["hot","main","deep"],alpha:.5,fade:.4},{n:130,shape:"streak",face:"travel",life:[.4,1.1],spread:.9,cone:1,speed:[5,13],drag:1.8,lift:-5,size:[.024,.01],stretch:.03,colors:["hot","main","deep"]}]},hexdome:{colors:{hot:"#f3ffe8",main:"#7bea3a",deep:"#0f9c6c"},time:2.6,still:.6,shells:[{style:"hex",from:0,time:1.7,r:[.3,3.6],color:"main"},{style:"hex",from:.25,time:1.7,r:[.2,5.6],color:"deep",gain:.6}],layers:[{n:1,shape:"soft",life:[.4,.4],cone:0,speed:[0,0],size:[2.4,4],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:130,shape:"hex",face:"tumble",life:[.8,2.1],spread:.3,cone:1,speed:[4,13],drag:2.4,lift:-.8,size:[.2,.08],spin:3,colors:["hot","main","deep"],alpha:.95}]},draft:{colors:{hot:"#ffd35c",main:"#c084fc",deep:"#60a5fa"},time:3.4,still:.62,shells:[{style:"rim",from:0,time:.7,r:[.3,6],color:"hot",gain:.45}],layers:[{n:1,shape:"soft",life:[.45,.45],cone:0,speed:[0,0],size:[3,5],colors:["#fff6dd","hot","hot"],alpha:.85,fade:.05},{n:110,shape:"star",life:[.8,2.2],spread:.3,cone:1,speed:[3,11],drag:2.2,lift:-1,size:[.16,.05],colors:["hot","hot","main"],twinkle:10},{n:54,shape:"card",face:"tumble",life:[2.2,3.3],spread:.22,cone:.9,up:!0,speed:[5,14],drag:2.5,lift:-2,size:[.27,.27],stretch:1.4,spin:3.4,colors:["hot","main","deep"],palette:!0,solid:1,fade:.86}]},walkout:{colors:{hot:"#fff3c0",main:"#ffc42e",deep:"#a86400"},time:3.4,still:1.15,peak:0,layers:[{n:1,shape:"rays",face:"z",life:[2.5,2.5],cone:0,speed:[0,0],size:[.3,4.6],pop:!0,offset:[0,.35,.5],colors:["main","main","main"],alpha:.85,fade:.85},{n:2,shape:"soft",life:[.4,.6],cone:0,speed:[0,0],size:[2.5,4.4],colors:["hot","main","deep"],alpha:.85,fade:.05},{n:4,shape:"ring",face:"floor",life:[1,1.2],spread:.9,cone:0,speed:[0,0],size:[.4,5.5],colors:["hot","main","deep"],alpha:.7,fade:.2},{n:130,shape:"star",life:[.8,2.4],spread:.8,cone:1,speed:[2,8],drag:1.8,lift:-.6,size:[.2,.06],colors:["hot","hot","main"],twinkle:11},{n:1,shape:"card",face:"turn",life:[2,2],cone:0,speed:[0,0],size:[.2,.92],pop:!0,stretch:1.4,spin:3,offset:[0,.3,-.5],colors:["main","main","main"],solid:1,fade:.97},{n:170,shape:"paper",face:"tumble",life:[1.2,1.7],delay:1.7,cone:1,speed:[4,12],drag:2.4,lift:-2,size:[.05,.05],stretch:1.6,spin:7,colors:["hot","main","deep"],palette:!0,solid:1,offset:[0,.3,-.5],fade:.8}]},champions:{colors:{hot:"#fff6cf",main:"#ffbf24",deep:"#7a4300"},time:3.6,still:1,props:[{kind:"cup",from:.05,time:3.3}],layers:[{n:1,shape:"rays",face:"z",life:[3.3,3.3],cone:0,speed:[0,0],size:[.3,4],pop:!0,offset:[0,.3,.8],colors:["main","main","main"],alpha:.5,fade:.8},{n:2,shape:"soft",life:[.4,.6],cone:0,speed:[0,0],size:[2.4,4.2],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:260,shape:"paper",face:"tumble",life:[2,3.3],spread:.3,cone:.9,up:!0,speed:[5,15],drag:2.5,lift:-2,size:[.06,.06],stretch:1.7,spin:7,colors:["hot","main","#f3efe6"],palette:!0,solid:1,fade:.85},{n:90,shape:"star",life:[.6,1.4],spread:1.9,jitter:1.5,cone:1,speed:[.1,.6],size:[.26,.06],colors:["hot","hot","main"],twinkle:8}]},glacier:{colors:{hot:"#f4fdff",main:"#7fd4ff",deep:"#1b5fb8"},time:3.2,still:.75,props:[{kind:"crystals",from:0,time:2.7}],layers:[{n:2,shape:"ring",face:"floor",life:[.8,1.1],spread:.2,cone:0,speed:[0,0],size:[.4,6.5],colors:["hot","main","deep"],fade:.2},{n:40,shape:"smoke",life:[1.2,2.6],spread:.3,cone:1,speed:[1.5,5],drag:1.8,lift:-.4,size:[.6,1.5],colors:["hot","main","deep"],alpha:.13,solid:.5,fade:.2,offset:[0,-.8,0]},{n:120,shape:"flake",life:[1.2,2.8],spread:.3,cone:1,speed:[2,9],drag:2,lift:-1,size:[.09,.14],spin:2,colors:["hot","hot","main"],fade:.7},{n:90,shape:"gem",face:"tumble",life:[.6,1.5],cone:1,speed:[5,14],drag:2,lift:-6,size:[.07,.05],spin:8,colors:["hot","main","deep"],palette:!0,solid:.9,fade:.8}]},meteor:{colors:{hot:"#fff0b0",main:"#ff7a1a",deep:"#8a1a08"},time:3.4,still:.84,peak:.55,shells:[{style:"rim",from:.55,time:.7,r:[.4,7],color:"main",gain:.6}],layers:[{n:9,shape:"flame",life:[.55,.55],implode:!0,cone:0,dir:[.75,.72,-.3],speed:[21,21],jitter:.16,size:[.55,.75],spin:6,colors:["hot","hot","main"],alpha:.8,fade:.97,offset:[0,-1,0]},{n:90,shape:"flame",life:[.55,.55],spread:.22,implode:!0,cone:.012,dir:[.75,.72,-.3],speed:[21,21],jitter:.2,size:[.3,.42],spin:4,colors:["main","main","hot"],alpha:.5,fade:.97,offset:[0,-1,0]},{n:34,shape:"smoke",delay:.55,life:[1.4,2.6],spread:.2,cone:1,up:!0,speed:[1.5,5],drag:1.6,lift:.7,size:[.6,1.8],colors:["#4a3a3a","#2b2a34","#1c202a"],alpha:.5,solid:1,fade:.25,offset:[0,-1,0]},{n:100,shape:"flame",delay:.55,life:[.5,1.2],spread:.08,cone:1,up:!0,speed:[3,13],drag:3.2,size:[.5,1],spin:1.6,colors:["hot","main","deep"],alpha:.4,fade:.2,offset:[0,-1,0]},{n:3,shape:"ring",face:"floor",delay:.55,life:[.7,1],spread:.15,cone:0,speed:[0,0],size:[.5,8],colors:["hot","main","deep"],fade:.2},{n:46,shape:"gem",face:"tumble",delay:.55,life:[1.1,2.2],cone:.9,up:!0,speed:[5,12],drag:.6,lift:-11,size:[.15,.12],spin:7,colors:["#8a5a4a","#5a4a4a","#3a3a46"],palette:!0,solid:1,fade:.9,offset:[0,-1,0]},{n:130,shape:"streak",face:"travel",delay:.55,life:[.6,1.8],cone:1,up:!0,speed:[6,17],drag:1.4,lift:-7,size:[.028,.012],stretch:.035,colors:["hot","main","deep"],offset:[0,-1,0]}]},portal:{colors:{hot:"#eafff6",main:"#23e6a8",deep:"#3a2bd9"},time:3.2,still:1,peak:2,layers:[{n:1,shape:"vortex",face:"z",life:[2.1,2.1],cone:0,speed:[0,0],size:[.05,2.1],pop:!0,offset:[0,.35,0],colors:["main","main","main"],solid:1,fade:.98},{n:170,shape:"streak",face:"travel",life:[.4,.7],spread:1.35,implode:!0,cone:1,speed:[3,7],swirl:[.5,1.1],size:[.025,.01],stretch:.05,colors:["deep","main","hot"],fade:.9,offset:[0,.35,0]},{n:60,shape:"soft",life:[.7,1.3],spread:.7,cone:.35,speed:[1.5,5],drag:1,size:[.4,.8],colors:["main","deep","deep"],alpha:.24,offset:[0,.35,0]},{n:1,shape:"soft",delay:2,life:[.5,.5],cone:0,speed:[0,0],size:[2.6,5],colors:["hot","main","deep"],fade:.05,offset:[0,.35,0]},{n:2,shape:"ring",face:"z",delay:2,life:[.6,.8],cone:0,speed:[0,0],size:[.3,5],colors:["hot","main","deep"],fade:.2,offset:[0,.35,0]},{n:180,shape:"star",delay:2,life:[.5,1.2],cone:1,speed:[4,13],drag:2.4,size:[.16,.05],colors:["hot","main","deep"],palette:!0,offset:[0,.35,0]}]},bassdrop:{colors:{hot:"#ff5fd2",main:"#8a5cff",deep:"#1fc8ff"},time:3.6,still:.3,props:[{kind:"bars",from:0,time:3.4}],layers:[{n:1,shape:"soft",life:[.45,.45],cone:0,speed:[0,0],size:[2.4,4.4],colors:["hot","main","deep"],alpha:.8,fade:.05},{n:12,shape:"ring",face:"floor",life:[.7,.8],spread:2.4,cone:0,speed:[0,0],size:[.3,5.4],colors:["hot","main","deep"],alpha:.8,fade:.2},{n:60,shape:"note",life:[1.2,2.3],spread:1.1,cone:.8,up:!0,speed:[2.5,7],drag:1.6,lift:.5,size:[.13,.17],colors:["hot","main","deep"],palette:!0,solid:.9,fade:.8},{n:110,shape:"streak",face:"travel",life:[.5,1.2],cone:1,speed:[5,14],drag:2,size:[.03,.012],stretch:.045,colors:["hot","main","deep"],palette:!0}]},twister:{colors:{hot:"#e8f6ff",main:"#8fb4d9",deep:"#46587f"},time:3.6,still:1.25,layers:[{n:420,shape:"smoke",life:[.9,1.4],spread:1.9,cone:0,dir:[0,1,0],speed:[2,3.4],vortex:[.75,1.15],size:[.16,.36],colors:["hot","main","deep"],alpha:.42,solid:.85,fade:.5,offset:[0,-1.2,0]},{n:230,shape:"streak",face:"travel",life:[.8,1.4],spread:2,cone:0,dir:[0,1,0],speed:[1.6,3.4],vortex:[.95,1.25],size:[.022,.016],stretch:.03,colors:["hot","hot","main"],alpha:.75,fade:.6,offset:[0,-1.2,0]},{n:60,shape:"gem",face:"tumble",life:[.9,1.5],spread:1.8,cone:0,dir:[0,1,0],speed:[1.4,3],vortex:[1.35,.9],size:[.09,.07],spin:8,colors:["#ff8a3a","#c9d6ea","#7f8fae"],palette:!0,solid:1,fade:.85,offset:[0,-1.2,0]},{n:9,shape:"bolt",face:"travel",life:[.08,.16],spread:2.4,jitter:.9,cone:.35,dir:[0,1,0],speed:[6,9],size:[.2,.3],stretch:.09,colors:["#ffffff","hot","main"],fade:.7,offset:[0,-.8,0]},{n:5,shape:"ring",face:"floor",life:[.8,1.1],spread:1.9,cone:0,speed:[0,0],size:[.6,3.8],colors:["hot","main","deep"],alpha:.5,fade:.2}]},arcade:{colors:{hot:"#ffe44d",main:"#ff3d6e",deep:"#2fd4ff"},time:3,still:.5,layers:[{n:170,shape:"square",life:[.35,.8],cone:1,speed:[3,10],drag:2.6,size:[.17,.1],snap:.2,colors:["#ffffff","hot","main"],alpha:.95,solid:.6,fade:.85},{n:52,shape:"sprite",life:[1.4,2.7],spread:.2,cone:1,speed:[4.5,11],drag:2,lift:-1.6,size:[.26,.26],snap:.07,colors:["hot","main","deep"],palette:!0,solid:1,fade:.93},{n:120,shape:"square",life:[.8,2],cone:1,speed:[5,13],drag:1.8,lift:-5,size:[.05,.05],snap:.1,colors:["hot","main","deep"],palette:!0,solid:.5,fade:.9}]},bloom:{colors:{hot:"#ffe27a",main:"#ff7db4",deep:"#a32a78"},time:3.4,still:1,props:[{kind:"flower",from:0,time:3}],layers:[{n:1,shape:"soft",life:[.6,.6],cone:0,speed:[0,0],size:[2,4.6],colors:["hot","main","deep"],alpha:.7,fade:.05},{n:1,shape:"soft",life:[2.9,2.9],cone:0,speed:[0,0],size:[.1,.75],pop:!0,offset:[0,0,-.5],colors:["hot","hot","hot"],alpha:.95,fade:.7},{n:170,shape:"petal",face:"tumble",life:[1.6,3],spread:.6,cone:1,speed:[3,9],drag:2.1,lift:-.9,size:[.12,.12],spin:4,colors:["#ffe9f2","main","deep"],palette:!0,solid:1,fade:.85,offset:[0,0,-.6]},{n:90,shape:"star",life:[.7,2],spread:1,cone:1,speed:[1,4],drag:1.2,lift:.3,size:[.14,.05],colors:["hot","hot","main"],twinkle:8,offset:[0,0,-.9]}]},splash:{colors:{hot:"#f2feff",main:"#35c3ff",deep:"#0a56c9"},time:3,still:.5,layers:[{n:5,shape:"ring",face:"floor",life:[.9,1.3],spread:.9,cone:0,speed:[0,0],size:[.4,6],colors:["hot","main","deep"],alpha:.8,fade:.2},{n:170,shape:"streak",face:"travel",life:[.7,1.3],spread:.35,cone:.16,dir:[0,1,0],speed:[7,14],lift:-15,size:[.09,.05],stretch:.05,colors:["hot","main","deep"],alpha:.55,solid:.4,fade:.7,offset:[0,-1.2,0]},{n:260,shape:"drop",life:[.9,1.7],spread:.35,cone:.42,dir:[0,1,0],up:!0,speed:[4,12],lift:-11,size:[.1,.06],colors:["hot","main","deep"],palette:!0,alpha:.85,solid:.8,fade:.85,offset:[0,-1.1,0]},{n:46,shape:"smoke",life:[.6,1.4],spread:.3,cone:.7,up:!0,speed:[1.5,6],drag:1.6,size:[.5,1.1],colors:["hot","main","deep"],alpha:.24,solid:.5,fade:.2,offset:[0,-.9,0]},{n:40,shape:"bubble",life:[1.4,2.6],spread:.3,cone:1,speed:[1.5,5],drag:1.4,lift:.8,size:[.09,.2],colors:["hot","main","main"],fade:.9}]}};function Ps(n){let e=parseInt(n.slice(1),16),t=new Ie;return t.r=(e>>16&255)/255,t.g=(e>>8&255)/255,t.b=(e&255)/255,t}function l1(n,e){let t=Ps(e??n.main),i=e?t.clone().lerp(new Ie(1,1,1),.72):Ps(n.hot),s=e?t.clone().multiplyScalar(.55):Ps(n.deep);return r=>(r==="main"?t:r==="hot"?i:r==="deep"?s:Ps(r)).clone()}var c1=`
varying vec3 vN, vW, vO;
void main() {
  vO = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,h1=`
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
`,u1={rim:0,hex:1,void:2,electric:3},f1=`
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
`,d1=`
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
`,Kh={transparent:!0,depthWrite:!1,side:Nt,blending:Cn,blendSrc:ei,blendDst:En},Yl=null,$l=null,Vn=class n{constructor(e,t,i,s){se(this,"group",new Ft);se(this,"light");se(this,"time");se(this,"still");se(this,"peak");se(this,"layers");se(this,"shells",[]);se(this,"props");se(this,"jets",[]);se(this,"tail");let r=l1(e.colors,i);this.light=r("main"),this.time=e.time??0,this.still=e.still??0,this.peak=e.peak??0,this.tail=Math.max(...e.layers.map(o=>o.life[1])),this.layers=e.layers.map((o,a)=>new vo(o,t,r,20+a,i!==null));for(let o of this.layers)o.mesh.material.uniforms.uA.value.copy(s[0]),o.mesh.material.uniforms.uB.value.copy(s[1]),this.group.add(o.mesh);this.props=(e.props??[]).map(o=>new yo(o,r));for(let o of this.props)o.mesh.position.copy(s[0]),this.group.add(o.mesh);for(let o of e.shells??[]){Yl??(Yl=new yi(1,40,24));let a=new it(Yl,new yt({...Kh,side:o.style==="void"?Fn:Nt,vertexShader:c1,fragmentShader:h1,uniforms:{uColor:{value:r(o.color)},uK:{value:0},uT:{value:0},uGain:{value:o.gain??1},uStyle:{value:u1[o.style]}}}));a.position.copy(s[0]),a.renderOrder=o.style==="void"?40:19,this.shells.push({mesh:a,def:o}),this.group.add(a)}if(e.jet){$l??($l=new Ts(1,1,1,14,6,!0).rotateX(Math.PI/2).translate(0,0,-.5));for(let o of s){let a=new it($l,new yt({...Kh,vertexShader:f1,fragmentShader:d1,uniforms:{uHot:{value:r("hot")},uMain:{value:r("main")},uLen:{value:e.jet.len},uR:{value:e.jet.r},uSteady:{value:e.jet.steady},uOn:{value:0},uT:{value:0}}}));a.position.copy(o),a.frustumCulled=!1,a.renderOrder=30,this.jets.push(a),this.group.add(a)}}this.group.visible=!1}static boost(e,t,i){return new n(o1[e],!1,t,i)}static goal(e,t,i){return new n(a1[e],!0,t,[i,i])}boostAt(e,t,i,s){for(let r of this.layers){let o=r.mesh.material.uniforms;o.uT.value=e,o.uOn.value=t,o.uOff.value=i}for(let r of this.jets)r.material.uniforms.uT.value=e,r.material.uniforms.uOn.value=s,r.visible=s>.01}goalAt(e){for(let t of this.layers)t.mesh.material.uniforms.uT.value=e;for(let t of this.props)t.at(e);for(let{mesh:t,def:i}of this.shells){let s=(e-i.from)/i.time;if(t.visible=s>=0&&s<=1,!t.visible)continue;let r=i.style==="void"?Math.min(1,s*1.6):1-Math.pow(1-s,3),o=i.style==="void"?Math.min(1,(1-s)*9):1;t.scale.setScalar(Math.max(.01,(i.r[0]+(i.r[1]-i.r[0])*r)*o)),t.material.uniforms.uK.value=s,t.material.uniforms.uT.value=e}}glow(e){return e<0?0:e<this.peak?.25*(e/this.peak):Math.exp(-(e-this.peak)*2.6)}dispose(){for(let e of this.layers)e.dispose();for(let e of this.props)e.dispose();for(let e of this.shells)e.mesh.material.dispose();for(let e of this.jets)e.material.dispose()}};var _o=512,p1=`
float h1(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
// Value noise that repeats every n cells.
float tn(vec2 p, float n) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(mod(i, n)), h1(mod(i + vec2(1.0, 0.0), n)), f.x), mix(h1(mod(i + vec2(0.0, 1.0), n)), h1(mod(i + 1.0, n)), f.x), f.y);
}
float height(vec2 u) { return 0.8 * tn(u * 256.0, 256.0) + 0.2 * tn(u * 24.0, 24.0); }
void main() {
  vec2 u = gl_FragCoord.xy / ${_o}.0;
  float e = 1.0 / ${_o}.0, h = height(u);
  vec2 g = vec2(height(u + vec2(e, 0.0)), height(u + vec2(0.0, e))) - h;
  gl_FragColor = vec4(normalize(vec3(-g * 1.6, 1.0)) * 0.5 + 0.5, 1.0);
}
`;function Qh(n){let e=new rn(_o,_o,{depthBuffer:!1,generateMipmaps:!0,minFilter:bn,wrapS:gs,wrapT:gs,anisotropy:4});e.texture.repeat.setScalar(7);let t=()=>{let i=new it(new Jt(2,2),new yt({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:p1,depthTest:!1,blending:mn}));i.frustumCulled=!1,n.setRenderTarget(e),n.render(i,new _s),n.setRenderTarget(null),i.geometry.dispose(),i.material.dispose()};return t(),{target:e,draw:t}}var eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},tu={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv"};async function m1(n){let e=new Uint8Array(n,0,2);return e[0]!==31||e[1]!==139?n:new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function g1(n){let e=new DataView(n);if(e.getUint32(0,!0)!==1179937895)throw new Error("Not a GLB");let t=e.getUint32(12,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,t))),s=20+t+8,r=c=>{let h=i.accessors[c],f=s+(i.bufferViews[h.bufferView].byteOffset??0)+(h.byteOffset??0),u=h.count*eu[h.type];if(h.componentType===5126)return new Float32Array(n.slice(f,f+u*4));if(h.componentType===5123)return new Uint16Array(n.slice(f,f+u*2));if(h.componentType===5125)return new Uint32Array(n.slice(f,f+u*4));throw new Error(`GLB component type ${h.componentType}`)},o=[],a=new Map;for(let c of i.nodes)if(c.mesh!==void 0){a.set(c.name,new A(...c.translation??[0,0,0]));for(let h of i.meshes[c.mesh].primitives){let f=new Ct;for(let[u,d]of Object.entries(h.attributes))tu[u]&&f.setAttribute(tu[u],new Rt(r(d),eu[i.accessors[d].type]));f.setIndex(new Rt(r(h.indices),1)),o.push({node:c.name,material:i.materials[h.material].name,geometry:f})}}let l=new Map;for(let c of i.materials){let h=c.pbrMetallicRoughness;l.set(c.name,{color:new Ie(h.baseColorFactor[0],h.baseColorFactor[1],h.baseColorFactor[2]),emissive:new Ie(...c.emissiveFactor??[0,0,0]),metalness:h.metallicFactor,roughness:h.roughnessFactor})}return{parts:o,at:a,materials:l}}async function nu(n,e){n.endsWith(".gz")&&typeof DecompressionStream>"u"&&(n=n.slice(0,-3));let t=await fetch(n,{signal:e});if(!t.ok)throw new Error(`Model ${n}: HTTP ${t.status}`);return g1(await m1(await t.arrayBuffer()))}var Ce={xMin:-.65,xMax:.65,yMin:.02,yMax:.94,zMin:-1.14,zMax:1.16},De={top:{u0:.02,u1:.49,v0:.05,v1:.9},sidePosX:{u0:.53,u1:.98,v0:.04,v1:.23},sideNegX:{u0:.53,u1:.98,v0:.27,v1:.46},front:{u0:.58,u1:.93,v0:.51,v1:.72},rear:{u0:.58,u1:.93,v0:.76,v1:.97}};function $(n,e,t){let i=(n-Ce.xMin)/(Ce.xMax-Ce.xMin),s=(e-Ce.zMin)/(Ce.zMax-Ce.zMin),r=De.top;return[(r.u0+i*(r.u1-r.u0))*t,(r.v0+s*(r.v1-r.v0))*t]}function J(n,e,t,i){let s=(e-Ce.zMin)/(Ce.zMax-Ce.zMin),r=(Ce.yMax-t)/(Ce.yMax-Ce.yMin),o=n==="pos"?De.sidePosX:De.sideNegX,a=n==="pos"?1-s:s;return[(o.u0+a*(o.u1-o.u0))*i,(o.v0+r*(o.v1-o.v0))*i]}function Lt(n,e,t){let i=(n-Ce.xMin)/(Ce.xMax-Ce.xMin),s=(Ce.yMax-e)/(Ce.yMax-Ce.yMin),r=De.front;return[(r.u0+i*(r.u1-r.u0))*t,(r.v0+s*(r.v1-r.v0))*t]}function vt(n,e,t){let i=(n-Ce.xMin)/(Ce.xMax-Ce.xMin),s=(Ce.yMax-e)/(Ce.yMax-Ce.yMin),r=De.rear;return[(r.u0+(1-i)*(r.u1-r.u0))*t,(r.v0+s*(r.v1-r.v0))*t]}var iu={top:"top",pos:"sidePosX",neg:"sideNegX",front:"front",rear:"rear"};function bo(n){let e=n;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function on(n,e,t){Object.keys(iu).forEach((i,s)=>{let r=De[iu[i]],[o,a,l,c]=[r.u0*e,r.v0*e,(r.u1-r.u0)*e,(r.v1-r.v0)*e],h=e*.012;n.save(),n.beginPath(),n.rect(o-h,a-h,l+h*2,c+h*2),n.clip();let[f,u,d]=[Ce.xMax-Ce.xMin,Ce.yMax-Ce.yMin,Ce.zMax-Ce.zMin],m=11+s*97;if(i==="top")n.transform(0,c/d,l/f,0,o-Ce.xMin*l/f,a-Ce.zMin*c/d),t({zone:i,s0:Ce.zMin,s1:Ce.zMax,t0:Ce.xMin,t1:Ce.xMax,rnd:bo(m)});else{let v=i==="pos"||i==="neg",[g,p]=v?[Ce.zMin,d]:[Ce.xMin,f],b=i==="pos"||i==="rear"?-1:1;n.transform(b*l/p,0,0,-c/u,b>0?o-g*l/p:o+l+g*l/p,a+Ce.yMax*c/u),t({zone:i,s0:g,s1:g+p,t0:Ce.yMin,t1:Ce.yMax,rnd:bo(m)})}n.restore()})}var Mo=n=>n==="pos"||n==="neg",ou=(n,e)=>n.zone==="front"?0:n.zone==="rear"?1:(n.s1-e)/(n.s1-n.s0);function Pn(n){let e=parseInt(n.slice(1),16);return[e>>16&255,e>>8&255,e&255]}function Ee(n,e,t){let[i,s]=[Pn(n),Pn(e)];return`#${i.map((r,o)=>Math.round(r+(s[o]-r)*t).toString(16).padStart(2,"0")).join("")}`}var Tt=(n,e)=>`rgba(${Pn(n).join(",")},${e})`,ki=n=>{let[e,t,i]=Pn(n);return Ee(n,"#ffffff",.299*e+.587*t+.114*i<70?.24:.36)};function Bi(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.closePath()}function Jl(n,e,t,i){n.moveTo(e+i,t),n.arc(e,t,i,0,Math.PI*2)}function vn(n){let e=(i,s)=>{let r=Math.sin(i*127.1+s*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},t=(i,s)=>{let[r,o]=[Math.floor(i),Math.floor(s)],[a,l]=[i-r,s-o].map(c=>c*c*(3-2*c));return(e(r,o)*(1-a)+e(r+1,o)*a)*(1-l)+(e(r,o+1)*(1-a)+e(r+1,o+1)*a)*l};return(i,s)=>t(i,s)*.62+t(i*2.1+9,s*2.1)*.26+t(i*4.3,s*4.3+5)*.12}var v1=(n,e,t,i)=>{on(n,e,s=>{n.fillStyle=i;let r=s.zone==="top"?0:.5,o=Math.round((s.s1-s.s0)/.15);for(let a of[!0,!1])for(let l=0;l<=o;l++){let c=s.s0+(l+(a?0:.5))/o*(s.s1-s.s0)+(s.rnd()-.5)*.05,h=a?s.t1+.02:s.t0-.02,f=(.62+s.rnd()*.42)*Math.abs(h-r)*(s.zone==="top"?.95:.9),u=h+(a?-f:f),d=.038+s.rnd()*.022,m=(s.rnd()-.35)*.16,v=(h+u)/2;n.beginPath(),n.moveTo(c-d,h),n.bezierCurveTo(c-d*1.2+m,v,c-d*.5-m*.4,v,c-m,u),n.bezierCurveTo(c+d*1.3-m*.2,v,c+d*1.5+m,v,c+d,h),n.fill()}})},su=new Map,y1=(n,e,t,i)=>{on(n,e,s=>{let r=su.get(s.zone);if(!r){r=[new Path2D,new Path2D];let o=vn(s.zone.length*3+s.zone.charCodeAt(0)),a=.022,[l,c]=[Math.ceil((s.s1-s.s0)/a),Math.ceil((s.t1-s.t0)/a)],h=Array.from({length:l+1},(f,u)=>Array.from({length:c+1},(d,m)=>o(u*a*2.1,m*a*2.6)*15));for(let f=0;f<l;f++)for(let u=0;u<c;u++){let d=[h[f][u],h[f+1][u],h[f+1][u+1],h[f][u+1]],m=[[f,u],[f+1,u],[f+1,u+1],[f,u+1]];for(let v=Math.ceil(Math.min(...d));v<Math.max(...d);v++){let g=[];for(let b=0;b<4;b++){let[_,y]=[d[b],d[(b+1)%4]];if(_<v==y<v)continue;let L=(v-_)/(y-_),[w,R]=[m[b],m[(b+1)%4]];g.push([s.s0+(w[0]+(R[0]-w[0])*L)*a,s.t0+(w[1]+(R[1]-w[1])*L)*a])}let p=r[v%4===0?1:0];for(let b=0;b+1<g.length;b+=2)p.moveTo(...g[b]),p.lineTo(...g[b+1])}}su.set(s.zone,r)}n.strokeStyle=i,n.lineCap="round",n.lineWidth=.0085,n.stroke(r[0]),n.lineWidth=.02,n.stroke(r[1])})},x1=(n,e,t,i)=>{on(n,e,s=>{let[r,o,a]=[.072,.105,.074],l=0;for(let c=s.s0-r;c<s.s1+r;c+=r,l++){let h=Math.min(1,Math.max(0,ou(s,c)*1.5-.22));for(let f=s.t0-o+l%2*(o/2);f<s.t1+o;f+=o){let u=Math.min(1,Math.max(0,h+(s.rnd()-.5)*.3));n.beginPath(),Jl(n,c,f,a),n.fillStyle=Ee(t,i,u),n.fill(),n.lineWidth=.012,n.strokeStyle=Ee(Ee(t,"#000000",.32),u>.5?ki(i):"#000000",u*.6),n.stroke()}}})},_1=(n,e,t,i)=>{let s=[null,i,Ee(t,i,.5),Ee(t,"#000000",.24)];on(n,e,r=>{let o=vn(r.zone.length+4),a=.15,[l,c]=[Math.ceil((r.s1-r.s0)/a)+2,Math.ceil((r.t1-r.t0)/a)+2],h=Array.from({length:l+1},(f,u)=>Array.from({length:c+1},(d,m)=>[r.s0+(u-1+(r.rnd()-.5)*.8)*a,r.t0+(m-1+(r.rnd()-.5)*.8)*a]));for(let f=0;f<l;f++)for(let u=0;u<c;u++){let[d,m,v,g]=[h[f][u],h[f+1][u],h[f+1][u+1],h[f][u+1]];for(let p of r.rnd()<.5?[[d,m,v],[d,v,g]]:[[d,m,g],[m,v,g]]){let b=o((p[0][0]+p[1][0]+p[2][0])*1.1+7,(p[0][1]+p[1][1]+p[2][1])*1.1+3),_=s[b<.4?0:b<.52?3:b<.6?2:1];_&&(Bi(n,p),n.fillStyle=n.strokeStyle=_,n.lineWidth=.004,n.fill(),n.stroke())}}})},b1=(n,e,t,i)=>{on(n,e,s=>{n.fillStyle=i,n.beginPath();let o=0;for(let a=s.s0;a<s.s1+.056;a+=.056*.866,o++){let l=.0305*Math.min(1,Math.max(0,ou(s,a)*1.35-.16));if(!(l<.003))for(let c=s.t0-.056+o%2*(.056/2);c<s.t1+.056;c+=.056)Jl(n,a,c,l)}n.fill()})},M1=(n,e,t,i)=>{on(n,e,s=>{let r=(o,a,l=s.s0-.1,c=s.s1+.1)=>{n.save(),n.beginPath(),n.rect(l,o,c-l,a-o),n.clip(),n.fillStyle=i,n.fillRect(l,o,c-l,a-o),n.fillStyle=t;let h=a-o;for(let f=Math.floor(l/.16)*.16-.3;f<c+.3;f+=.16)Bi(n,[[f,o],[f+.08,o],[f+.08+h*.8,a],[f+h*.8,a]]),n.fill();n.restore(),n.fillStyle=i;for(let f of[o-.028,a+.012])n.fillRect(l,f,c-l,.016)};s.zone==="top"?(r(.3,.46),r(-.46,-.3)):Mo(s.zone)?(r(.17,.33),n.fillRect(s.s0,.02,s.s1-s.s0,.09)):r(.24,.4)})},S1=(n,e,t,i)=>{let s=[Ee(t,i,.34),Ee(t,i,.67),i];on(n,e,r=>{let o=(a,l,c)=>{s.forEach((h,f)=>{let u=d=>{let m=d*(4.6+f*.7)+c+f*1.9;return a-f*.12+(.62-Math.abs(Math.sin(m+.35*Math.sin(m*2))))*(.15-f*.02)};for(let[d,m]of[[f===2?ki(i):s[f+1],.018],[h,0]]){n.beginPath(),n.moveTo(r.s0-.1,l*-2);for(let v=r.s0-.1;v<=r.s1+.12;v+=.012)n.lineTo(v,l*(u(v)+m));n.lineTo(r.s1+.12,l*-2),n.closePath(),n.fillStyle=d,n.fill()}})};r.zone==="top"?(o(-.3,1,.4),o(-.3,-1,1.7)):o(.55,1,r.zone==="neg"?.8:.2)})},E1=(n,e,t,i)=>{let[s,r]=["#ff2d6f","#19e0ff"];on(n,e,o=>{let a=o.t0;for(;a<o.t1;){let l=.012+Math.pow(o.rnd(),2)*.09,c=o.rnd(),h=(.25+o.rnd()*.95)*(o.zone==="top"||Mo(o.zone)?1:.7),f=o.s0+Math.pow(o.rnd(),1.7)*(o.s1-o.s0)*.7-.12;if(c<.74&&(n.fillStyle=r,n.fillRect(f+h,a,.018+o.rnd()*.05,l),n.fillStyle=s,n.fillRect(f-.03,a,.03,l),n.fillStyle=c<.12?ki(i):c<.2?Ee(t,"#000000",.4):i,n.fillRect(f,a,h,l),o.rnd()<.5)){n.fillStyle=i;for(let u=0;u<5;u++)n.fillRect(f+h+.09+u*.045*(1+o.rnd()),a,.018,Math.min(l,.03))}a+=l+o.rnd()*.03}})},T1=(n,e,t,i)=>{let s=Ee(t,"#05070d",.55);on(n,e,r=>{let[o,a]=[r.t0-.05,r.t1+.05],l=r.zone==="front"||r.zone==="rear"?.24:.27,c=Math.ceil((r.s1-r.s0)/l)+4,h=Array.from({length:c+1},(m,v)=>{let g=r.s0-l*2+v*l+(r.rnd()-.5)*l*.7,p=.2+(r.rnd()-.5)*.36;return[g-p,g+p]}),f=(m,v)=>[h[m][0]+(h[m][1]-h[m][0])*v,o+(a-o)*v],u=[t,i,s,t,Ee(t,i,.35),s,i],d=[];for(let m=0;m<c;m++){let[v,g]=[.22+r.rnd()*.56,.22+r.rnd()*.56],p=Math.floor(r.rnd()*u.length);n.fillStyle=u[p],Bi(n,[f(m,0),f(m+1,0),f(m+1,g),f(m,v)]),n.fill(),n.fillStyle=u[(p+1+Math.floor(r.rnd()*3))%u.length],Bi(n,[f(m,v),f(m+1,g),f(m+1,1),f(m,1)]),n.fill(),d.push([f(m,0),f(m,1)],[f(m,v),f(m+1,g)])}for(let[m,v]of[[Ee(t,"#000000",.72),.02],[ki(i),.005]]){n.strokeStyle=m,n.lineWidth=v,n.beginPath();for(let[g,p]of d)n.moveTo(...g),n.lineTo(...p);n.stroke()}})},w1=(n,e,t,i)=>{let s=Ee(t,"#05070d",.8),r=ki(i);on(n,e,o=>{n.fillStyle=s,n.fillRect(o.s0-.1,o.t0-.1,o.s1-o.s0+.2,o.t1-o.t0+.2);let a=(l,c,h,f,u=1,d=t)=>{let[m,v,g,p]=[l,c,h,f].map(([y,L])=>[y,L*u]),b=y=>{n.beginPath(),n.moveTo(...m),n.quadraticCurveTo(v[0],v[1],g[0],g[1]),n.quadraticCurveTo(y[0],y[1],m[0],m[1]),n.closePath()};if(d){let y=n.createLinearGradient(m[0],0,g[0],0);y.addColorStop(0,d),y.addColorStop(1,Ee(d,s,.75)),b(p),n.fillStyle=y,n.fill()}let _=.032/Math.max(.05,Math.hypot(p[0]-v[0],p[1]-v[1]));b([v[0]+(p[0]-v[0])*_,v[1]+(p[1]-v[1])*_]),n.fillStyle=i,n.shadowColor=i,n.shadowBlur=e*.012,n.fill(),n.shadowBlur=0,b([v[0]+(p[0]-v[0])*_*.45,v[1]+(p[1]-v[1])*_*.45]),n.fillStyle=r,n.fill()};if(o.zone==="top")for(let l of[1,-1]){a([1.14,.05],[.8,.3],[.2,.3],[.7,.06],l),a([1.12,.3],[.7,.62],[-.05,.6],[.6,.4],l),n.fillStyle=r,n.shadowColor=i,n.shadowBlur=e*.02,Bi(n,[[.93,.27*l],[.78,.375*l],[.62,.4*l],[.74,.325*l]]),n.fill(),n.shadowBlur=0;for(let c=0;c<5;c++){let h=.16-c*.25;a([h,0],[h-.1,.27],[h-.42,.56],[h-.2,.14],l,c%2?Ee(t,s,.5):t)}}else if(Mo(o.zone))a([1.12,.5],[.2,.66],[-1.2,.93],[-.1,.42]),a([.86,.4],[.05,.52],[-1.2,.68],[-.2,.27],1,Ee(t,s,.35)),a([.52,.28],[-.15,.37],[-1.2,.46],[-.3,.14]),a([.95,.2],[.2,.2],[-.62,.1],[.1,.06],1,null);else for(let l of[1,-1])for(let c of[.62,.42])Bi(n,[[0,c-.1],[.56*l,c],[.56*l,c-.02],[0,c-.135]]),n.fillStyle=i,n.fill()})},Ls=110,ru=new Map;function A1(n){let e=ru.get(n.zone);if(e)return e;let[t,i]=[Math.ceil((n.s1-n.s0)*Ls),Math.ceil((n.t1-n.t0)*Ls)],s=new Float32Array(t*i*3),[r,o,a]=[vn(3),vn(8),vn(21)];for(let l=0;l<i;l++)for(let c=0;c<t;c++){let[h,f]=[n.s0+(c+.5)/Ls,n.t0+(l+.5)/Ls],[u,d]=[h,f];Mo(n.zone)?d=(n.zone==="pos"?1:-1)*(1.45-f):n.zone!=="top"&&([u,d]=[n.zone==="front"?2-f:f-2,h]),u+=20,d+=20;let[m,v]=[r(u*1.5,d*1.9),o(u*1.5+4,d*1.9)],g=a(u*2.3+m*3.4,d*3+v*3.4)*.8+r(u*9+v*5,d*10+m*5)*.2,p=1-Math.min(1,Math.abs(o(u*3.1+v*2,d*3.6+m*2)-.5)*9),b=(l*t+c)*3;s[b]=Math.min(1,Math.max(0,(g-.4)/.38)),s[b+1]=Math.min(1,Math.max(0,(o(u*1.9+m*2.2,d*2.2+7+v*2.2)-.38)/.24)),s[b+2]=p}return e={w:t,h:i,v:s},ru.set(n.zone,e),e}var R1=(n,e,t,i)=>{let s=Pn(Ee(t,"#03050c",.8)),r=Pn(i),o=Pn(Ee(t,"#ffffff",.08)),a=r[0]+r[1]+r[2]<200?Pn(Ee(t,"#ffffff",.45)):r,l=document.createElement("canvas"),c=l.getContext("2d");on(n,e,h=>{let{w:f,h:u,v:d}=A1(h);l.width=f,l.height=u;let m=c.createImageData(f,u);for(let p=0;p<f*u;p++){let[b,_,y]=[d[p*3],d[p*3+1],d[p*3+2]],L=Math.pow(b,1.15)*(1-.6*y),w=Math.pow(Math.max(0,b-.55)/.45,2)*.6*(1-.7*y);for(let R=0;R<3;R++){let D=o[R]+(a[R]-o[R])*_,E=s[R]+(D-s[R])*L;m.data[p*4+R]=E+(255-E)*w}m.data[p*4+3]=255}c.putImageData(m,0,0),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(l,h.s0,h.t0,f/Ls,u/Ls);let v=()=>[h.s0+h.rnd()*(h.s1-h.s0),h.t0+h.rnd()*(h.t1-h.t0)],g=(h.s1-h.s0)*(h.t1-h.t0);for(let p=0;p<g*85;p++){let[b,_]=v();n.globalAlpha=.3+.7*h.rnd(),n.fillStyle=p%5?"#ffffff":ki(i),n.beginPath(),Jl(n,b,_,.0022+.007*Math.pow(h.rnd(),5)),n.fill()}n.globalAlpha=1;for(let p=0;p<g*3;p++){let[[b,_],y]=[v(),.022+h.rnd()*.034],L=n.createRadialGradient(b,_,0,b,_,y*1.5);L.addColorStop(0,"rgba(255,255,255,0.75)"),L.addColorStop(.25,Tt(`#${a.map(w=>w.toString(16).padStart(2,"0")).join("")}`,.4)),L.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=L,n.fillRect(b-y*1.5,_-y*1.5,y*3,y*3),n.fillStyle="#ffffff",Bi(n,Array.from({length:8},(w,R)=>[b+Math.cos(R*Math.PI/4)*(R%2?y*.12:y),_+Math.sin(R*Math.PI/4)*(R%2?y*.12:y)])),n.fill()}})},au={huntress:w1,nebula:R1,tiger:v1,contour:y1,scales:x1,camo:_1,halftone:b1,hazard:M1,tide:S1,glitch:E1,splinter:T1};var lu={A:"06,02,20,22,42,46 03,43",B:"00,30,41,42,33,03 33,44,45,36,06,00",C:"42,41,30,10,01,05,16,36,45,44",D:"00,30,41,45,36,06,00",E:"40,00,06,46 03,33",F:"40,00,06 03,33",G:"42,41,30,10,01,05,16,36,45,43,23",H:"00,06 40,46 03,43",I:"20,26",J:"40,45,36,16,05,04",K:"00,06 40,13,46",L:"00,06,46",M:"06,00,23,40,46",N:"06,00,46,40",O:"10,30,41,45,36,16,05,01,10",P:"06,00,30,41,43,34,04",Q:"10,30,41,45,36,16,05,01,10 24,46",R:"06,00,30,41,42,33,03 23,46",S:"41,30,10,01,02,13,33,44,45,36,16,05",T:"00,40 20,26",U:"00,05,16,36,45,40",V:"00,02,26,42,40",W:"00,06,23,46,40",X:"00,46 40,06",Y:"00,02,23,42,40 23,26",Z:"00,40,06,46",0:"10,30,41,45,36,16,05,01,10",1:"11,20,26 16,36",2:"01,10,30,41,42,06,46",3:"00,40,23,33,44,45,36,16,05",4:"36,30,04,44",5:"40,00,03,33,44,45,36,06",6:"40,10,01,05,16,36,45,44,33,03",7:"00,40,41,16",8:"10,30,41,42,33,13,02,01,10 13,04,05,16,36,45,44,33",9:"06,36,45,41,30,10,01,02,13,43","&":"46,02,01,10,20,31,04,05,16,26,44","+":"23,25 14,34",".":"26,26","-":"13,33"};function Hi(n,e,t,i,s,r,o=.2){let a=[...e.normalize("NFD").toUpperCase()].filter(u=>Object.hasOwn(lu,u)),l=s/(6+o*6),c=u=>u==="I"||u==="."?0:4,h=1.1+o*6,f=-(a.reduce((u,d)=>u+c(d),0)+h*(a.length-1))/2;n.save(),n.translate(t,i),n.scale(l,l),n.strokeStyle=r,n.lineWidth=o*6,n.lineJoin="miter",n.lineCap="square",n.miterLimit=3,n.beginPath();for(let u of a){let d=f-(u==="I"||u==="."?2:0);for(let m of lu[u].split(" ")){let v=m.split(","),g=v.length>2&&v[0]===v[v.length-1];v.forEach((p,b)=>{g&&b===v.length-1?n.closePath():n[b?"lineTo":"moveTo"](d+ +p[0],+p[1]-3)})}f+=c(u)+h}n.stroke(),n.restore()}var rr=1.35,Kl=1.72,jl=1.89;var Ln=(n,e,t,i,s=32)=>Array.from({length:s+1},(r,o)=>{let[a,l]=[o/s,1-o/s],c=h=>n[h]*l**3+3*e[h]*l*l*a+3*t[h]*l*a*a+i[h]*a**3;return[c(0),c(1)]}),or=class n{constructor(e,t,i,s,r,o,a,l,c){se(this,"ctx",e);se(this,"panel",t);se(this,"s0",i);se(this,"s1",s);se(this,"y0",r);se(this,"y1",o);se(this,"px",a);se(this,"c",l);se(this,"car",c)}get zone(){return this.panel.zone}logo(e){let[t,i]=cu[this.car][e];return e==="door"?[t,rr-i]:[t,0]}rnd(e=1){return bo(e*7919)}fill(e){this.ctx.fillStyle=e,this.ctx.fillRect(this.s0-.1,this.y0-.1,this.s1-this.s0+.2,this.y1-this.y0+.2)}fade(e,t,i,s=1){let r=this.ctx.createLinearGradient(t,0,i,0);for(let o=0;o<=6;o++)r.addColorStop(o/6,Tt(e,s*(o/6)*(o/6)*(3-o/3)));this.fill(r)}blend(e,t,i){let s=this.ctx.createLinearGradient(t[0],t[1],i[0],i[1]);return e.forEach((r,o)=>s.addColorStop(o/(e.length-1),r)),s}path(e,t,i){let{ctx:s}=this;if(s.beginPath(),!i){e.forEach(([l,c],h)=>h?s.lineTo(l,c):s.moveTo(l,c)),t&&s.closePath();return}let r=e.length,o=(l,c)=>[(l[0]+c[0])/2,(l[1]+c[1])/2],a=t?o(e[r-1],e[0]):e[0];s.moveTo(a[0],a[1]);for(let l=t?0:1;l<(t?r:r-1);l++){let c=!t&&l===r-2?e[r-1]:o(e[l],e[(l+1)%r]);s.quadraticCurveTo(e[l][0],e[l][1],c[0],c[1])}t&&s.closePath()}poly(e,...t){this.ctx.fillStyle=e;for(let i of t)this.path(i,!0,!1),this.ctx.fill()}blob(e,t){this.ctx.fillStyle=e,this.path(t,!0,!0),this.ctx.fill()}line(e,t,i,s=!1,r="butt"){let{ctx:o}=this;o.strokeStyle=e,o.lineWidth=t,o.lineCap=r,o.lineJoin=s||r==="round"?"round":"miter",this.path(i,!1,s),o.stroke()}hair(e,t,i,s,r){let{ctx:o}=this,a=Math.hypot(r[0]-i[0],r[1]-i[1])||1,[l,c]=[-(r[1]-i[1])/a*t*.5,(r[0]-i[0])/a*t*.5];o.fillStyle=e,o.beginPath(),o.moveTo(i[0]+l,i[1]+c),o.quadraticCurveTo(s[0]+l*1.1,s[1]+c*1.1,r[0],r[1]),o.quadraticCurveTo(s[0]-l*.7,s[1]-c*.7,i[0]-l,i[1]-c),o.fill()}slash(e,t,i,s){let r=(o,a)=>[t+a-s*o/rr,o];this.poly(e,[r(-.02,0),r(1.5,0),r(1.5,-i),r(-.02,-i)])}ring(e,t,i,s,r,o=0,a=Math.PI*2,l=1){let{ctx:c}=this;c.strokeStyle=e,c.lineWidth=t,c.lineCap="butt",c.beginPath(),c.ellipse(i,s,r,r*l,0,o,a),c.stroke()}ribbon(e,t,i){let[s,r]=[[],[]];i.forEach(([o,a],l)=>{let[c,h]=[i[Math.max(0,l-1)],i[Math.min(i.length-1,l+1)]],f=Math.hypot(h[0]-c[0],h[1]-c[1])||1,u=t/2*Math.sin(l/(i.length-1)*Math.PI)**.8;s.push([o-(h[1]-c[1])/f*u,a+(h[0]-c[0])/f*u]),r.push([o+(h[1]-c[1])/f*u,a-(h[0]-c[0])/f*u])}),this.poly(e,[...s,...r.reverse()])}orbit(e,t,i,s,r,o,a,l,c){let[h,f]=[[],[]];for(let u=0;u<=48;u++){let[d,m]=[l+(c-l)*u/48,Math.sin(u/48*Math.PI)*t*.5];for(let[v,g]of[[h,m],[f,-m]]){let[p,b]=[Math.cos(d)*(r+g),Math.sin(d)*(o+g)];v.push([i+p*Math.cos(a)-b*Math.sin(a),s+p*Math.sin(a)+b*Math.cos(a)])}}this.poly(e,[...h,...f.reverse()])}tail(e,t,i=0){this.poly(e,[[t+i*.02,-.02],[t-i*1.1,1.5],[-2.2,1.5],[-2.2,-.02]])}nose(e,t,i=0){this.poly(e,[[t+i*.02,-.02],[t-i*1.1,1.5],[2,1.5],[2,-.02]])}dot(e,t,i,s){this.ctx.fillStyle=e,this.ctx.beginPath(),this.ctx.arc(t,i,s,0,Math.PI*2),this.ctx.fill()}star(e,t,i,s,r=5,o=.4,a=0){this.poly(e,Array.from({length:r*2},(l,c)=>{let[h,f]=[a+c*Math.PI/r,c%2?s*o:s];return[t+Math.cos(h)*f,i+Math.sin(h)*f]}))}inside(e,t,i=!1){this.ctx.save(),this.path(e,!0,i),this.ctx.clip(),t(),this.ctx.restore()}glow(e,t,i){this.ctx.shadowColor=e,this.ctx.shadowBlur=t*this.px,i(),this.ctx.shadowBlur=0}grid(e,t,i){for(let s=Math.floor(this.s0/e)-1;s*e<this.s1+e;s++)for(let r=Math.floor(this.y0/t)-1;r*t<this.y1+t;r++)i((s+.5)*e,(r+.5)*t,s,r)}static cell(e,t,i=0){let s=Math.sin(e*127.1+t*311.7+i*74.7)*43758.5453;return s-Math.floor(s)}dots(e,t,i,s=.62){this.ctx.fillStyle=e,this.ctx.beginPath(),this.grid(t*.866,t,(r,o,a)=>{let l=a%2?o:o+t/2,c=t*s*i(r,l);c<t*.05||(this.ctx.moveTo(r+c,l),this.ctx.arc(r,l,c,0,7))}),this.ctx.fill()}hexes(e,t){this.grid(e*.866,e,(i,s,r,o)=>{let a=r%2?s:s+e/2;t(i,a,l=>Array.from({length:6},(c,h)=>[i+Math.cos(h*Math.PI/3)*l,a+Math.sin(h*Math.PI/3)*l]),n.cell(r,o))})}tris(e,t){let i=e*.866;this.grid(i,e/2,(s,r,o,a)=>{let l=(a+(o&1))*(e/2),c=o+a&1?1:-1,h=[[s-c*i/2,l-e/2],[s-c*i/2,l+e/2],[s+c*i/2,l]];t(h,s,l,n.cell(o,a,3))})}currents(e,t,i,s,r,o,a=5){let l=this.rnd(a);for(let c=0;c<t;c++){let[h,f]=[-1.9+l()*3.6,l()*1.4],[u,d,m]=[e[Math.floor(l()*e.length)],l(),i*(.4+l())];if(d>o(h,f))continue;let v=[[h,f]];for(let g=0;g<9;g++){let p=r(h,f);h+=Math.cos(p)*s/9,f+=Math.sin(p)*s/9,v.push([h,f])}Math.max(...v.map(g=>g[0]))<this.s0-.1||Math.min(...v.map(g=>g[0]))>this.s1+.1||this.line(u,m,v,!0,"round")}}field(e,t,i,s=.012){let{ctx:r}=this;r.fillStyle=e,r.beginPath();let[o,a]=[Math.ceil((this.s1-this.s0)/s)+2,Math.ceil((this.y1-this.y0)/s)+2],l=Array.from({length:o+1},(c,h)=>Array.from({length:a+1},(f,u)=>t(this.s0+(h-1)*s,this.y0+(u-1)*s)-i));for(let c=0;c<o;c++)for(let h=0;h<a;h++){let f=[l[c][h],l[c+1][h],l[c+1][h+1],l[c][h+1]];if(f.every(m=>m<=0))continue;let u=[[c,h],[c+1,h],[c+1,h+1],[c,h+1]],d=[];for(let m=0;m<4;m++){let[v,g,p,b]=[f[m],f[(m+1)%4],u[m],u[(m+1)%4]];v>0&&d.push(p),v>0!=g>0&&d.push([p[0]+(b[0]-p[0])*(v/(v-g)),p[1]+(b[1]-p[1])*(v/(v-g))])}d.forEach(([m,v],g)=>{let[p,b]=[this.s0+(m-1)*s,this.y0+(v-1)*s],[_,y]=[this.s0+(c-.5)*s,this.y0+(h-.5)*s];r[g?"lineTo":"moveTo"](p+(p-_)*.08,b+(b-y)*.08)}),r.closePath()}r.fill()}};function C1(n,e,t,i,s){let r=e*.85/2.3;on(n,e,o=>{for(let a of[1,-1]){if(o.zone==="pos"&&a<0||o.zone==="neg"&&a>0)continue;n.save();let l=o.zone==="pos"||o.zone==="neg",c;if(l)n.transform(1,0,0,-1,0,rr),c=[o.s0,o.s1,rr-o.t1,rr-o.t0];else if(n.beginPath(),o.zone==="top"?n.rect(o.s0-.1,a>0?-.002:-1,o.s1-o.s0+.2,1.002):n.rect(a>0?-.002:-1,o.t0-.1,1.002,o.t1-o.t0+.2),n.clip(),o.zone==="top")n.transform(1,0,0,a,0,0),c=[o.s0,o.s1,0,o.t1];else{let h=o.zone==="front";n.transform(0,h?-1:1,a,0,0,h?Kl:jl),c=h?[Kl-o.t1,Kl-o.t0,0,o.s1]:[o.t0-jl,o.t1-jl,0,o.s1]}s(new or(n,o,c[0],c[1],c[2],c[3],r,t,i)),n.restore()}})}var P1={hood:["top",.68,0],roof:["top",-.42,0],boot:["top",-.98,0],door:["side",.04,.38],quarter:["side",-.72,.5],wing:["side",.76,.42],tail:["rear",0,.42]},cu={octane:{hood:[.59,0,.42,.62],roof:[.07,0,.26,.34],door:[.04,.4,.3,.42],tail:null},fennec:{hood:[.88,0,.36,.7],roof:[-.42,0,.42,.7],door:[.02,.42,.29,.5],tail:[0,.36,.11,.26]},dominus:{hood:[.76,0,.4,.6],roof:[-.17,0,.28,.6],door:[0,.335,.27,.56],tail:null}},So=()=>document.createElement("canvas"),L1=n=>({get(e="#ffffff"){let t=So();return t.width=170*n.length,t.height=200,Hi(t.getContext("2d"),n,t.width/2,100,190,e,.24),ar(t)}});function I1(n,e,t,i,s){on(n,e,r=>{for(let o of i){let[a,l,c]=P1[o.at],h=r.zone==="pos"||r.zone==="neg";if(a==="side"?!h:a!==r.zone)continue;let f=o.text===void 0?t:o.text?L1(o.text):null,u=o.loose?void 0:cu[s][o.at];if(!f||u===null)continue;let d=f.get(o.tint),m=Math.min(Math.min(o.h,u?.[2]??9)/d.height,Math.min(o.w??o.h*1.5,u?.[3]??9)/d.width),[v,g]=[d.width*m,d.height*m];n.save();let[p,b]=[(u?.[0]??l)+(o.ds??0),(u?.[1]??c)+(o.dt??0)];if(u){let[L,w]=r.zone==="top"?[u[2]-g,u[3]-v]:[u[3]-v,u[2]-g];p=Math.min(u[0]+L/2,Math.max(u[0]-L/2,p)),b=Math.min(u[1]+w/2,Math.max(u[1]-w/2,b))}n.translate(p,b),r.zone==="top"?o.at==="hood"?n.transform(0,1,1,0,0,0):n.transform(0,-1,-1,0,0,0):r.zone==="pos"||r.zone==="rear"?n.scale(-1,-1):n.scale(1,-1),o.turn&&n.rotate(o.turn),n.imageSmoothingQuality="high";let _=o.edge==="auto"?(f.light??1)>.62?Is:"#f5f7fa":o.edge,y=_&&(o.tint||!f.outline?f.get(_):f.outline(_));if(y)for(let L=0;L<12;L++)n.drawImage(y,-v/2+Math.cos(L*Math.PI/6)*.011,-g/2+Math.sin(L*Math.PI/6)*.011,v,g);n.globalAlpha=o.show??1,n.drawImage(d,-v/2,-g/2,v,g),n.restore()}})}function ar(n,e=[0,0,1,1],t=512){let i=So(),[s,r]=[n.width*e[2],n.height*e[3]],o=Math.min(1,t/Math.max(s,r));i.width=Math.max(1,Math.round(s*o)),i.height=Math.max(1,Math.round(r*o));let a=i.getContext("2d",{willReadFrequently:!0});a.imageSmoothingQuality="high",a.drawImage(n,n.width*e[0],n.height*e[1],s,r,0,0,i.width,i.height);let{data:l}=a.getImageData(0,0,i.width,i.height),[c,h,f,u]=[i.width,i.height,0,0];for(let m=0;m<i.height;m++)for(let v=0;v<i.width;v++)l[(m*i.width+v)*4+3]<24||(c=Math.min(c,v),f=Math.max(f,v+1),h=Math.min(h,m),u=Math.max(u,m+1));if(f<=c)return i;let d=So();return d.width=f-c,d.height=u-h,d.getContext("2d").drawImage(i,-c,-h),d}function Ql(n,e){let t=So();t.width=n.width,t.height=n.height;let i=t.getContext("2d");return i.drawImage(n,0,0),i.globalCompositeOperation="source-in",i.fillStyle=e,i.fillRect(0,0,t.width,t.height),t}var Is="#0b0f18";function ec(n,e,t,i,s){let[r,o="#ffffff",a=o]=t.colors,l={a:r,b:o,c:a,ink:Is};n.fillStyle=t.base,n.fillRect(0,0,e,e),C1(n,e,l,s,c=>t.draw(c)),I1(n,e,i,t.marks(l),s)}var Vt=n=>Array.from({length:n},(e,t)=>t),tc=n=>{let[e,t,i]=Pn(n);return e*.3+t*.59+i*.11<110},nc="#f5f7fa",ic=n=>tc(n)?nc:Is,In=(n={})=>[{at:"hood",h:.4,edge:"auto"},{at:"door",h:.36,dt:.01,edge:"auto",...n},{at:"roof",h:.36,edge:"auto"},{at:"tail",h:.24,edge:"auto"}],D1={"club:sash":{base:"a",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=(o,a,l)=>n.poly(o,[[a,-.02],[a-1.25,1.5],[a-1.25-l,1.5],[a-l,-.02]]);n.tail(Ee(e,s,.35),-.3,1.1),r(i,.94,.8),r(t,.9,.72),r(i,-.02,.05),r(t,-.14,.11),r(t,1.12,.05),r(t,1.5,.12)},marks:()=>In({ds:.02})},"club:hoops":{base:"b",draw(n){let{a:e,c:t}=n.c;for(let i of Vt(8))n.slash(e,1.62-i*.44,.24,0),n.slash(t,1.655-i*.44,.02,0),n.slash(t,1.365-i*.44,.02,0)},marks:()=>In()},"club:halves":{base:"b",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=a=>Vt(11).map(l=>[.12+a-l*.045+(l%2?.11:-.04),l*.15-.02]),o=(a,l)=>n.poly(a,[...r(l),[-2.2,1.5],[-2.2,-.02]]);for(let a of Vt(5))o(a%2?t:Ee(t,tc(t)?nc:s,.16),1.35-a*.2);o(t,.36),o(i,.13),o(s,.07),o(e,.045);for(let a of Vt(5))o(a%2?e:Ee(e,s,.28),-.5-a*.16)},marks:()=>In({ds:-.02})},"club:pennant":{base:"b",draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o)=>n.poly(r,[[1.2+o,.46-o*.6],[-1.75-o*5,.94],[.8+o*.6,1.44+o]]);s(i,.05),s(e,0),n.line(t,.016,[[1.08,.54],[-1.4,.94],[.8,1.32]]);for(let r of Vt(16))n.poly(r%2?i:e,[[1.7-r*.22,-.02],[1.5-r*.22,-.02],[1.6-r*.22,.24]])},marks:()=>In({ds:.04,dt:-.02})},"club:emblem":{base:"a",draw(n){let{a:e,b:t,c:i,ink:s}=n.c;n.fade(Ee(e,s,.55),.3,-1.5),n.dots(Tt(s,.25),.05,(r,o)=>Math.min(1,Math.max(0,-r-.5-o*.2))),n.nose(i,1.42,.1),n.nose(t,1.38,.1)},marks:n=>[{at:"door",loose:!0,h:.66,w:.78,ds:-.02,dt:0,turn:-.12,...n.flat(n.b)},{at:"hood",loose:!0,h:.64,w:.76,ds:.02,turn:.12,...n.flat(n.b)},{at:"roof",h:.36,edge:"auto"},{at:"tail",h:.24,edge:"auto"}]},"club:monogram":{base:"a",draw(n){let{b:e,c:t}=n.c;n.nose(t,1.3,.08),n.nose(e,1.26,.08),n.poly(e,[[2,1.12],[-2.2,1.12],[-2.2,1.5],[2,1.5]]),n.line(t,.02,[[1.17,1.11],[-2.2,1.11]])},marks:n=>{let e={h:.115,w:.13,...n.flat(Ee(n.a,n.b,.75))};return[...Vt(12).flatMap(t=>Vt(5).map(i=>({at:"quarter",loose:!0,...e,edge:void 0,ds:1.95-t*.21-i%2*.105,dt:.4-i*.14}))),...Vt(10).flatMap(t=>Vt(7).map(i=>({at:"roof",loose:!0,...e,edge:void 0,ds:1.5-t*.22-i%2*.11,dt:(i-3)*.17}))),...In()]}},"club:letters":{base:"b",draw(n){let{a:e,b:t,c:i}=n.c;n.poly(i,[[1,.6],[.62,1.5],[-2.2,1.5],[-2.2,.44],[-.6,.6]]),n.poly(e,[[.95,.64],[.6,1.5],[-2.2,1.5],[-2.2,.49],[-.6,.64]]);for(let s of Vt(3))n.poly(s===1?i:e,[[1.8,.1+s*.07],[.3-s*.12,.1+s*.07],[.24-s*.12,.14+s*.07],[1.8,.14+s*.07]]);n.tail(e,-.62,0);for(let s of Vt(4))n.poly(t,[[-.7-s*.13,-.02],[-.75-s*.13,-.02],[-.75-s*.13,.42],[-.7-s*.13,.42]])},marks:n=>[{at:"door",text:n.tag,h:.34,w:.64,ds:.02,dt:.01,turn:-.04,tint:ic(n.a),edge:tc(n.a)?Is:nc},...In().filter(e=>e.at!=="door")]},"club:shards":{base:"a",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=n.rnd(31);for(let o of Vt(74)){let[a,l]=[1.75-r()*3.6,r()*1.4],c=.25+r()*.6,h=.05+r()*.17,f=o%7===4?i:o%5===2?s:o%3?t:Ee(e,s,.35);n.poly(f,[[a+c*.55,l-h*.2],[a-c*.1,l-h],[a-c,l+h*.35],[a-c*.2,l+h*.8]])}},marks:()=>In()},"club:checker":{base:"a",draw(n){let{a:e,b:t,c:i}=n.c,s=.115;n.grid(s,s,(r,o,a,l)=>{let c=Math.min(1,Math.max(0,(.5-r-o*.28)/.85));if(a+l&1||c<=0)return;let h=s/2*Math.min(1,.25+c)*1.01;n.poly(t,[[r-h,o-h],[r+h,o-h],[r+h,o+h],[r-h,o+h]])}),n.slash(t,1.34,.12,.1),n.slash(i,1.19,.03,.1),n.poly(i,[[.42,.78],[-.38,.78],[-.48,1.24],[.32,1.24]]),n.poly(e,[[.4,.8],[-.36,.8],[-.45,1.22],[.31,1.22]])},marks:()=>In()},"club:tracer":{base:"ink",draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(17);for(let r of Vt(54)){let o=r/54*1.42,[a,l,c]=[1.6-s()*2,.5+s()*1.3,.012+s()*.045],h=r%9===5?i:r%3===2?t:e;n.hair(h,c*1.5,[a-l,o],[a-l*.5,o],[a,o-.01]),n.poly(h,[[a-l+.01,o-c*.75],[-2.2,o-c*.75],[-2.2,o+c*.75],[a-l+.01,o+c*.75]])}},marks:()=>In()},"club:rays":{base:"a",draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[-1.12,.62];for(let o of Vt(14)){let a=(o+.5)/14*Math.PI*2,l=.11;n.poly(t,[[s,r],[s+Math.cos(a-l)*3.4,r+Math.sin(a-l)*3.4],[s+Math.cos(a+l)*3.4,r+Math.sin(a+l)*3.4]])}n.dot(i,s,r,.46),n.dot(e,s,r,.42),n.ring(t,.03,s,r,.35)},marks:()=>In()},"club:crown":{base:"b",draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=(o,a)=>{let l=[];for(let c of Vt(19))l.push([1.86-c*.21,c%2?.32-a:.66-a]);n.poly(o,[...l,[-2,1.5],[1.9,1.5]])};r(i,.045),r(e,0),n.poly(s,[[2,.86],[-2,.86],[-2,1.06],[2,1.06]]);for(let o of Vt(9))n.dot(i,1.65-o*.42,.32,.036);for(let o of Vt(18))n.poly(o%2?i:t,Vt(4).map(a=>[1.65-o*.21+Math.cos(a*Math.PI/2)*.04,.96+Math.sin(a*Math.PI/2)*.06]))},marks:()=>In()}};function hu(n,e,t){let{base:i,draw:s,marks:r}=D1[n],{primary:o,secondary:a,tertiary:l}=e?.colors??{primary:t,secondary:ic(t),tertiary:void 0};return{base:{a:o,b:a,ink:Is}[i],colors:[o,a,l??ic(a)],draw:s,marks:c=>r({...c,tag:e?.tag??"",flat:h=>e?.org?{edge:"auto"}:{tint:h}})}}var{PI:wt,abs:zi,cos:ut,floor:sc,hypot:U1,max:Vi,min:an,sin:et}=Math,ii=or.cell,be=n=>Array.from({length:n},(e,t)=>t),Gt=(n,e,t,i,s=0)=>[[n,e],[n-t,e],[n-t-s,e+i],[n-s,e+i]];function uu(n,e,t,i,s,r,o){let a=l=>[0,1].map(c=>t[c]*(1-l)**2+2*i[c]*l*(1-l)+s[c]*l*l);n.line(e,r*.09,be(17).map(l=>a(l/16)),!0,"round");for(let l of be(o)){let c=(l+.6)/o,[h,f]=[a(c),a(an(1,c+.02))],u=Math.atan2(f[1]-h[1],f[0]-h[0]),d=r*(1.1-c*.45);for(let m of[-.7,.7]){let v=u+m,[g,p]=[ut(v)*d,et(v)*d];n.blob(e,[h,[h[0]+g*.45-p*.3,h[1]+p*.45+g*.3],[h[0]+g*1.15,h[1]+p*1.15],[h[0]+g*.45+p*.3,h[1]+p*.45-g*.3]])}}}function fu(n,e,t,i,s){let[r,o]=[i[0]-t[0],i[1]-t[1]],a=U1(r,o),l=(c,h)=>[t[0]+r*c-o/a*h*s,t[1]+o*c+r/a*h*s];n.poly(e,[l(0,-.6),l(.42,-.35),l(.36,-1.1),l(1,.1),l(.5,.45),l(.58,1.15),l(0,.6)])}var du={"karmine-corp":{base:"#070b15",colors:["#00b4f0","#ffffff","#070b15"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[Ee(i,"#1746a8",.3),"#0a4fb8"];n.poly(n.blend([s,i],[1.7,0],[.3,.2]),[[1.95,-.05],[.3,-.05],[.62,.3],[1.95,.24]]),n.poly(n.blend([i,s],[.5,.6],[-.3,1.4]),[[.62,.62],[-.32,.62],[-.66,1.5],[.3,1.5]]),n.poly(n.blend(["#4fd8ff",e,r,i],[1.3,0],[-.1,0]),[[1.95,.33],[1.02,.36],[.5,.52],[-.3,.63],[.5,.6],[1.02,.5],[1.95,.5]]),n.poly(n.blend([r,s],[1.2,0],[.2,0]),[[1.95,.53],[1.02,.53],[.52,.63],[.12,.7],[.56,.72],[1.02,.64],[1.95,.66]]),n.line(t,.012,[[1.95,.3],[1,.33],[.46,.49]]);let o=l=>[[-.7-l,-.05],[-.36-l,.6],[-.74-l,1.5]],a=l=>n.blend([i,Ee(i,r,.6*l),Ee(i,e,l),Ee(i,r,.7*l),i],[0,0],[0,1.3]);for(let l of be(6)){let[c,h]=[l*.15,.1-l*.011];n.poly(a(1-l*.13),[...o(c),...o(c+h).reverse()])}n.line(n.blend([Tt(t,0),t,t,Tt(t,0)],[0,.1],[0,1.25]),.013,o(-.03)),n.poly(e,[[.34,1.255],[-.2,1.255],[-.225,1.285],[.315,1.285]])},marks:({a:n,b:e})=>[{at:"hood",h:.4,tint:e},{at:"door",h:.32,tint:e},{at:"roof",h:.36,tint:e},{at:"tail",h:.2,tint:n}]},"team-vitality":{base:"#0b0f18",colors:["#fbe122","#0b0f18"],draw(n){let{a:e,b:t}=n.c;n.tail(t,.02,.25),n.hexes(.135,(i,s,r,o)=>{let a=(.62-i-s*.12)/1.7+(o-.5)*.35;a<.3||n.poly(o>.82?Ee(e,"#ffffff",.45):e,r(.074*an(1,.1+a)))}),n.poly(t,[[1.75,-.02],[1.2,-.02],[.3,.52],[-.35,1.4],[.05,1.4],[.62,.66],[1.75,.3]]),n.poly(e,[[1.75,-.02],[1.32,-.02],[.42,.53],[-.17,1.4],[-.02,1.4],[.55,.62],[1.75,.16]])},marks:({a:n,b:e})=>[{at:"hood",h:.34,ds:-.1,tint:n,edge:e},{at:"door",h:.33,ds:.02,tint:n,edge:e},{at:"roof",h:.38,tint:e,edge:"#fbe122"},{at:"tail",h:.2,tint:e,edge:"#fbe122"}]},"gentle-mates-alpine":{base:"#f8f1f5",colors:["#f5a3d0","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c;n.tail(i,.44,.3),n.inside([[.44,0],[.11,1.5],[-2,1.5],[-2,0]],()=>{for(let s of be(30))n.line(Tt(t,.34),.0045,[[-2,s*.047],[1,s*.047]]);n.poly(e,[[.48,-.02],[.48,.34],[-.2,.62],[-1.9,.72],[-1.9,.46],[-.42,.44],[.05,-.02]]),n.line(t,.012,[[.48,.38],[-.2,.66],[-1.9,.76]])}),n.slash(e,.52,.035,.33),uu(n,t,[-1.35,1.2],[-1.1,.72],[-.36,.72],.12,8),uu(n,e,[1.12,.1],[.98,.52],[.42,.44],.11,8)},marks:({b:n,ink:e})=>[{at:"hood",h:.4,tint:e,ds:.02},{at:"door",h:.32,ds:.02,tint:n},{at:"roof",h:.34,tint:e,ds:-.02},{at:"tail",h:.22,tint:n}]},"ninjas-in-pyjamas":{base:"#0b0f18",colors:["#c8f31d","#6b3fd4"],draw(n){let{a:e,b:t,ink:i}=n.c;n.tail(t,-.05,.5);let s=(r,o,a,l,c)=>{for(let h of be(4)){let f=c+h*wt/2,u=(d,m)=>[o+ut(f+m)*l*d,a+et(f+m)*l*d];n.poly(r,[u(.24,-.5),u(.44,-.42),u(.72,-.2),u(1,.16),u(.66,.24),u(.44,.5),u(.34,.98),u(.2,.6)])}};for(let r of be(4))n.orbit(i,.06,-.62,.78,.5+r*.15,.5+r*.15,r,.4,2.8);n.glow(i,.03,()=>s(e,-.62,.78,.66,.35)),n.dot(t,-.62,.78,.09),s(Tt(i,.9),1.02,.5,.42,.9),s(e,1.02,.5,.3,.9);for(let[r,o]of[[.98,.62],[1.05,.95],[1.12,.5]])n.poly(e,Gt(.55,r,o,.03,-.04))},marks:({a:n,ink:e})=>[{at:"hood",h:.42,tint:n},{at:"door",h:.33,ds:.06,dt:.04,tint:n,edge:e},{at:"roof",h:.4,tint:n,edge:e},{at:"tail",h:.22,tint:n,edge:e}]},"geekay-esports":{base:"#14275f",colors:["#ffe600","#1f3f94","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c;for(let[s,r]of[[1,e],[.84,t],[.6,e],[.5,t]])n.poly(r,[[.74+.72*s,-.02],[.74+.72*s*.55,.62*s],[.72-.62*s,-.02]]);n.tail(t,-.62,.35);for(let[s,r,o]of[[.02,.2,e],[-.24,.13,i],[-.43,.075,e],[-.72,.04,e],[-.8,.02,i]])n.slash(o,s+.3,r,.75);n.tris(.2,(s,r,o,a)=>{r<-.85-o*.1&&a>.55&&n.poly(Tt(e,a>.8?1:.4),s)})},marks:({b:n,c:e})=>[{at:"hood",h:.34,w:.46,ds:.1},{at:"door",h:.3,w:.46,ds:.1,edge:e},{at:"roof",h:.34,w:.46,edge:e},{at:"tail",h:.2,edge:n}]},"manchester-city-esports":{base:"#ffffff",colors:["#6cabdd","#ffffff","#1c2c5b"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l=1.05)=>{let c=h=>be(30).map(f=>[o+h-l*f*.05+et(f*.62+o*3)*.045,f*.05]);n.poly(r,[...c(0),...c(-a).reverse()])};for(let r of[1.5,.62,-.26,-1.05]){s(i,r+.05,.52),s(e,r,.42);for(let o of be(3))s(t,r-.09-o*.1,.028-o*.006)}},marks:()=>[{at:"hood",h:.44,edge:"#ffffff"},{at:"door",h:.36,dt:.02,edge:"#ffffff"},{at:"roof",h:.38,edge:"#ffffff"},{at:"tail",h:.24,edge:"#ffffff"}]},"team-heretics":{base:"#0b0f18",colors:["#c9a45c","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l)=>{let c=[[r+a,o]];for(let h of be(9))c.push([r+a*ut(h/8*wt*.5)**.8,o-l*(.45+.55*et(h/8*wt*.5)**1.3)]);return[...c,...c.slice(0,-1).map(([h,f])=>[2*r-h,f]).reverse()]};n.poly(i,[[.5,.62],[-.05,.5],[-2,.42],[-2,1.5],[.62,1.5]]),n.fade(i,-.35,-.95);for(let[r,o]of[.26,-.13,-.52,-.91,-1.3,-1.69].entries()){n.poly(e,s(o,1.42,.18,.92-zi(r-2)*.07));let a=s(o,1.42,.15,.85-zi(r-2)*.07);n.poly(i,a),r!==1&&n.inside(a,()=>n.tris(.13,(l,c,h,f)=>f>.45&&n.poly(Tt(f>.85?t:e,.25+f*.55*(1.3-h)),l))),n.line(e,.012,[[o,.55],[o,1.42]])}for(let[r,o]of[[1,e],[.93,i],[.72,e],[.68,i]])n.blob(o,[[.36,-.3*r],[.36,.1*r],[.62,.42*r],[1.2,.46*r],[1.9,.3*r],[1.9,-.3*r]])},marks:()=>[{at:"hood",h:.4},{at:"door",h:.36},{at:"roof",h:.4},{at:"tail",h:.23}]},"all-gamers-global":{base:"#0b0f18",colors:["#e01b22","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l)=>n.poly(r,[[o,-.02],[o-.3,l*.45],[o-.36,l],[o-.27,l*1.12],[o-.4-a*.3,l*1.02],[o-.36-a,l*.45],[o-a*1.1,-.02]]);n.tail(i,-.3,.2);for(let r of be(7))s(i,1.52-r*.42,.25,.5+r*.13),s(r%3===2?t:e,1.5-r*.42,r%3===2?.07:.17,.48+r*.13);for(let r of be(4))n.poly(e,Gt(.35-r*.13,1.16+r*.05,1.5,.028,.03))},marks:({b:n,ink:e})=>[{at:"hood",h:.36,ds:-.02,tint:n,edge:e},{at:"door",h:.34,dt:.02,tint:n,edge:e},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.2,tint:n,edge:e}]},"nrg-esports":{base:"#ff5016",colors:["#ff5016","#ffffff"],draw(n){let{a:e,b:t}=n.c;n.poly("#111318",[[.42,-.05],[.5,.5],[1.95,.56],[1.95,1.5],[-2.2,1.5],[-2.2,-.05]]);let[s,r]=[n.blend(["#ff7a30",e],[0,0],[0,1.4]),n.blend(["#8f2207","#c93a0c"],[0,0],[0,1.4])],o=(a,l,c)=>[[a,-.05],[a-c,-.05],[l-c,1.5],[l,1.5]];n.poly(r,o(-.86,-.02,.32),o(-2.1,-1.28,.3)),n.poly(s,o(.62,-.02,.32),o(-.86,-1.28,.32));for(let[a,l]of[[.62,-.02],[-.86,-1.28]])n.line(t,.02,[[a,-.05],[l,1.5]]);n.line(t,.02,[[.47,.515],[1.95,.56]])},marks:({b:n})=>[{at:"hood",h:.22,w:.52,tint:"#111318"},{at:"door",h:.17,w:.42,tint:n,edge:"#111318"},{at:"roof",h:.2,w:.6,tint:n,edge:"#111318"},{at:"tail",h:.1,w:.3,tint:n}]},"spacestation-gaming":{base:"#0e1016",colors:["#f5a81c","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=.055;n.grid(s,s,(o,a,l,c)=>{let[h,f]=[ii(l,c),(.34-o-a*.16)/1.15];f+(h-.5)*.75>.42&&n.poly(ii(l,c,2)>.94?t:f>.42+ii(sc(l/3),sc(c/2),5)*.55?e:i,[[o-s*.52,a-s*.52],[o+s*.52,a-s*.52],[o+s*.52,a+s*.52],[o-s*.52,a+s*.52]])});let r=(o,a,l,c)=>{for(let[h,f]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]])n.poly(c,Gt(o+h*l+l/2,a+f*l-l/2,l,l))};for(let[o,a,l]of[[1.02,.42,.035],[.5,.5,.022],[1.3,.16,.025],[.42,.98,.03],[.94,.72,.022],[.2,.72,.018]])r(o,a,l,l>.03?e:t);n.poly(i,Gt(.38,.8,.72,.4)),n.poly(e,Gt(.38,.77,.72,.03),Gt(.38,1.2,.72,.03))},marks:({ink:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.35,ds:-.02,dt:-.03},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"gen-g-mobil1-racing":{base:"#f6f1e6",colors:["#c9a86a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l)=>n.line(r,l,[[o+.5*a,-.02],[o+.5*a,.5*a],[o-.05*a,.5*a],[o-.6*a,-.02]]);n.poly(i,[[.02,-.02],[.32,.6],[.32,1.5],[-2,1.5],[-2,-.02]]),n.inside([[.02,-.02],[.32,.6],[.32,1.5],[-2,1.5],[-2,-.02]],()=>{for(let r of be(26))n.line(r%2?Tt(t,.35):e,r%2?.005:.013,[[.4-r*.095,-.02],[.4-r*.095,1.5]])});for(let[r,o]of[[.92,.075],[1.2,.02]])s(e,.78,r,o);n.poly(e,[[.52,.72],[-.52,.72],[-.9,.99],[-.52,1.26],[.52,1.26]]),n.poly(i,[[.48,.755],[-.5,.755],[-.83,.99],[-.5,1.225],[.48,1.225]])},marks:({a:n,ink:e})=>[{at:"hood",h:.34,ds:.08,tint:e},{at:"door",h:.34,ds:-.06,dt:-.02,tint:n},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.22,tint:n,edge:e}]},"shopify-rebellion":{base:"#101a4d",colors:["#8fe04a","#1fb6c9","#2b4bd8"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=vn(3);n.field(s,(a,l)=>r(a*1.2,l*1.6)*.5-a*.55-l*.1,.12,.02);let o=(a,l)=>wt+(r(a*1.1+4,l*1.5)-.5)*3.4;n.currents([i,t,Ee(t,i,.4)],210,.045,.75,o,a=>an(1,Vi(.05,.8-a*.7)),5),n.currents([e,Ee(e,t,.35),e,"#ffffff"],120,.028,.6,o,a=>an(1,Vi(.08,.55-a*.45)),8)},marks:({ink:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.38,edge:n},{at:"roof",h:.4,edge:n},{at:"tail",h:.24,edge:n}]},"faze-clan":{base:"#f4f5f7",colors:["#e4142c","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=[.95,.28,-.52,-2.2],r=n.rnd(9),o=[0,.055,-.03,.05],a=be(13).map(c=>({y:c*.112,h:.03+r()*.07,from:1.75-r()*.9*(c%3),color:r()})),l=1.9;for(let[c,h]of s.entries())n.inside([[l,-.05],[l-.34,1.45],[h-.34,1.45],[h,-.05]],()=>{c>1&&n.fill(i);for(let u of a)c===0&&u.color<.45||n.poly(u.color>.86?t:c<2&&u.color>.6?i:e,Gt(u.from+.4,u.y+o[c],4,u.h*(c>1?1.25:1)))}),c<3&&n.slash(c===1?e:i,h+.012,.03,.34*.9),l=h},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.38,tint:e,edge:t},{at:"door",h:.38,ds:.02,tint:e,edge:t},{at:"roof",h:.36,tint:e,edge:n},{at:"tail",h:.2,tint:e,edge:t}]},"fut-esports-na":{base:"#8e0c1d",colors:["#d3122a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,[s,r]=[-.78,.7];for(let a of be(22)){let l=a/22*wt*2+.1,c=3,h=a%4===1?.085:.045;a%2&&n.poly(a%4===1?e:t,[[s,r],[s+ut(l-h)*c,r+et(l-h)*c],[s+ut(l+h)*c,r+et(l+h)*c]])}let o=(a,l,c,h)=>{n.star(i,a,l,c*1.14,5,.45,h);for(let f of be(10)){let u=d=>[a+ut(h+d*wt/5)*c*(d%2?.42:1),l+et(h+d*wt/5)*c*(d%2?.42:1)];n.poly(f%2?t:Ee(t,e,.32),[[a,l],u(f),u(f+1)])}};o(s,r,.62,wt),o(1.02,.5,.2,.5),o(.5,.36,.09,.2)},marks:({ink:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.38,ds:.12,edge:n},{at:"tail",h:.24,edge:n}]},m80:{base:"#c6f50a",colors:["#c6f50a","#00c853"],draw(n){let{a:e,b:t,ink:i}=n.c,s=n.rnd(12),[r,o]=[.1,1.05];for(let[a,l,c]of[[0,i,2.6],[1,t,1.7],[2,e,1.15]]){let h=[];for(let f of be(56)){let[u,d]=[f/56*wt*2,f%2?.3+a*.02:.55+s()*.45],m=.62+.38*ut(u-wt);h.push([r+ut(u)*c*d*m,o+et(u)*c*d*(.72+m*.28)])}n.poly(l,h)}n.poly(i,Gt(.42,.78,.7,.5,0)),n.inside(Gt(.42,.78,.7,.5,0),()=>{for(let a of be(16))n.poly(e,Gt(.6-a*.12,1.2,.06,.1,.08))});for(let a of be(5))n.poly(a%2?t:i,Gt(1.7-a*.13,.3,.075,.34,.2))},marks:({a:n})=>[{at:"hood",h:.46},{at:"door",h:.33,ds:.03,dt:0},{at:"roof",h:.42,edge:n},{at:"tail",h:.24,edge:n}]},furia:{base:"#0b0f18",colors:["#ffffff","#0b0f18","#c8a24a"],draw(n){let{a:e,b:t,c:i}=n.c;n.hexes(.17,(s,r,o,a)=>{let l=an(1,(-s-.35-r*.1)*1.4);if(l<.12)return;let c=.062*(.7+l*.4);for(let h of be(4))n.ring(a>.75?i:Tt(e,.35+l*.4),c*.42,s,r,c,h*1.57+a*6,h*1.57+a*6+1.05)});for(let s of be(4)){let[r,o]=[1.36-s*.05,.03+s*.17];n.hair(t,.13,[r-.3,o+.12],[r-.8,o+.15],[r-1.72+s*.1,o+.56]),n.hair(t,.13,[r-.3,o+.12],[r-.1,o+.08],[r+.24,o-.02]),n.hair(e,.082,[r-.3,o+.12],[r-.8,o+.15],[r-1.58+s*.1,o+.5]),n.hair(e,.082,[r-.3,o+.12],[r-.1,o+.08],[r+.14,o])}},marks:({a:n})=>[{at:"hood",h:.4,edge:n},{at:"door",h:.34,ds:.02,dt:.01,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.22,edge:n}]},mibr:{base:"#f2eee6",colors:["#f2eee6","#0b0f18","#c9a24a"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l)=>{let c=(h,f)=>be(41).map(u=>[o+h-u*.0126+et(u*.42)*l+et(u*.84+.6)*l*.28*f,u*.0375-.02]);n.poly(r,[...c(0,1),...c(-a,-1).reverse()])};n.inside([[.42,-.05],[.3,1.5],[-2,1.5],[-2,-.05]],()=>{n.fill(t);for(let r of be(10))s(e,.5-r*.24,.11,.055)}),s(t,.56,.1,.055),s(i,.61,.022,.055),s(i,1.36,.1,.05),s(t,1.22,.05,.05),n.poly(t,[[.36,.78],[-.36,.78],[-.44,1.2],[.3,1.2]]),n.poly(i,Gt(.36,.765,.72,.016),Gt(.3,1.2,.74,.016))},marks:({a:n,b:e})=>[{at:"hood",h:.24,w:.48,tint:e,edge:n},{at:"door",h:.2,w:.47,dt:-.01,tint:n},{at:"roof",h:.22,w:.6,tint:n,edge:e},{at:"tail",h:.16,w:.5,tint:n,edge:e}]},"team-falcons":{base:"#04452b",colors:["#00b86b","#ffffff","#c8a24a"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c;n.grid(.2,.2,(o,a)=>{if(!(o>.3-a*.2))for(let l of[0,wt/4])n.line(Tt(i,.8),.008,be(5).map(c=>[o+ut(l+c*wt/2)*.105,a+et(l+c*wt/2)*.105]))});let r=(o,a,l,c,h,f)=>n.poly(o,[[a,l],[a-c*.35,l-h*.55+f*.2],[a-c*.85,l-h*.2+f*.75],[a-c,l+h*.35+f],[a-c*.7,l+h*.6+f*.72],[a-c*.25,l+h*.5+f*.22]]);for(let[o,a,l,c,h]of[[0,7,.55,1.25,.15],[1,6,.72,.86,.13],[2,6,.92,.55,.11]])for(let f of be(a)){let[u,d]=[l-f*.1,.3+o*.05+f*.125],[m,v]=[c*(1-f*.07),-.12+f*.045];r(s,u+.02,d+.012,m+.05,h+.045,v),r(o===2?t:o?Ee(e,t,.22):e,u,d,m,h,v),n.line(Tt(s,.35),.006,[[u-.05,d],[u-m*.8,d+v*.7+h*.15]])}n.poly(e,[[1.8,.14],[1.1,.24],[.55,.3],[1.1,.33],[1.8,.32]])},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.42,tint:e,edge:t},{at:"door",h:.36,ds:.03,tint:e,edge:t},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},"twisted-minds":{base:"#1fd6c8",colors:["#ff4d63","#1fd6c8"],draw(n){let{a:e,b:t,ink:i}=n.c,s=vn(8),r=vn(21),o=new Map,a=(h,f,u)=>{let d=Math.round(h*1e4)*1e5+Math.round(f*1e4),m=o.get(d)??u();return o.set(d,m),m},l=(h,f)=>a(h,f,()=>et(s(h*1.7,f*1.7)*34+r(h*3,f*3)*5)),c=(h,f)=>.52-h-f*.2+(r(h*2,f*2)-.5)*.5;n.field(i,c,0,.03),n.field(e,(h,f)=>h>.85?-1:an(l(h,f)+.45,c(h,f)*9-.6),0,.021),n.field(t,(h,f)=>h>.55?-1:an(-l(h,f)-.78,c(h,f)*9-3),0,.021);for(let[h,f]of[[e,0],["#ffffff",.11]])n.line(h,.045,be(18).map(u=>[1.62-u*.075,.42+et(u*.75+f*28)*.075]),!0,"round")},marks:({a:n,ink:e})=>[{at:"hood",h:.4,edge:"#ffffff"},{at:"door",h:.33,w:.46,edge:e,dt:.01},{at:"roof",h:.4,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},pwr:{base:"#3a3f49",colors:["#ffe81a","#0b0f18"],draw(n){let{a:e,b:t}=n.c;for(let i of be(9)){let s=.2-i*.25;n.slash(t,s+.02,.17+i*.008,-.42),n.slash(e,s,.115+i*.012,-.42)}for(let[i,s,r]of[[[1.62,.12],[.2,.5],.13],[[.72,.62],[-1.5,1.05],.13],[[.35,1.28],[-1.7,.72],.06]])fu(n,t,[i[0]+.07,i[1]-.01],[s[0]-.13,s[1]+.01],r*1.55),fu(n,e,i,s,r)},marks:({a:n,b:e})=>[{at:"hood",h:.24,w:.5,ds:.02,tint:n,edge:e},{at:"door",h:.22,w:.47,dt:-.03,tint:e,edge:n},{at:"roof",h:.24,w:.6,tint:e,edge:n},{at:"tail",h:.16,w:.5,tint:e,edge:n}]},wildcard:{base:"#f6f2ea",colors:["#e0122a","#14224f","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[.27,.17];n.grid(s,r,(a,l,c,h)=>{for(let f of[0,1]){let[u,d]=[a+f*s/2,l+f*r/2],m=(.7-u-d*.25)/1.3;if(ii(c,h,f)>m*1.5)continue;let v=f?1:.98;n.poly(f?e:t,[[u-s/2*v,d],[u,d-r/2*v],[u+s/2*v,d],[u,d+r/2*v]]),!f&&ii(c,h,7)>.72&&n.dot(i,u,d,.017)}});let o=(a,l,c,h)=>{n.poly(a,[[l+h*1.05,c],[l+h*.2,c-h*.78],[l-h*.1,c-h*.8],[l+h*.1,c],[l-h*.1,c+h*.8],[l+h*.2,c+h*.78]]),n.dot(a,l-h*.12,c-h*.42,h*.42),n.dot(a,l-h*.12,c+h*.42,h*.42),n.poly(a,[[l+h*.2,c],[l-h*.95,c-h*.34],[l-h*.95,c+h*.34]])};o(t,1,.52,.17),o(i,1,.52,.12),o(t,-.72,.66,.3),o(i,-.72,.66,.23),o(e,-.72,.66,.1)},marks:({a:n,c:e})=>[{at:"hood",h:.4,edge:e},{at:"door",h:.36,edge:e},{at:"roof",h:.4,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},"wolves-esports":{base:"#fdb913",colors:["#fdb913","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(14);for(let r of be(17))for(let o of be(15)){let[a,l]=[-1.75+r*.135+o%2*.06,o*.1+(s()-.5)*.05],c=r/16+(s()-.5)*.18,h=.26+s()*.16;c>.86||n.hair(c<.34?s()>.86?i:t:c<.66?s()>.75?t:Ee(e,i,.4):Ee(e,t,.22+s()*.2),.115*(c>.66?.62:1),[a+h*.4,l-.01],[a,l-.03],[a-h*.75,l+.055])}n.poly(t,[[1.18,.12],[.86,.5],[.56,.62],[.76,.34]]),n.poly(i,[[1.05,.21],[.86,.43],[.7,.49],[.82,.33]])},marks:({a:n,b:e})=>[{at:"hood",h:.3,ds:-.17,edge:n},{at:"door",h:.35,edge:n},{at:"roof",h:.36,edge:n},{at:"tail",h:.22,edge:e}]},"team-bds":{base:"#0e0b16",colors:["#ff0a78","#ffffff","#19c3f0"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c,[r,o,a]=[.17,.115,.05],l=[n.logo("door"),n.logo("roof")],c=(h,f,u,d=0)=>{let[m,v]=[r/2*u,o/2*u];return[[h+m-d,f-v-a*u+d],[h+m-d,f+v-a*u+d],[h-m-d,f+v+a*u+d],[h-m-d,f-v+a*u+d]]};n.grid(r,o,(h,f,u,d)=>{let m=f+(u&1?o/2:0),v=ii(u,d),g=(h+1.5+m*.12)/2.05+(v-.5)*.34;if(h>.5||g<.1||l.some(([_,y])=>zi(h-_)<.25&&zi(m-y)<.2))return;let p=an(.92,.2+g*.85),b=v>.93?i:v>.86?t:Ee(e,"#7a0a5e",Vi(0,.55-g)*1.1);for(let _ of[.03,.02,.01])n.poly(Ee(b,s,.62),c(h,m,p,_));n.poly(b,c(h,m,p))}),n.nose(s,.475,.05),n.nose(e,.5,.05),n.nose(t,1.5,.3),n.nose(i,1.58,.3),n.poly(s,[[1.95,.52],[.85,.52],[.62,.66],[1.95,.66]]),n.poly(t,[[1.95,.505],[.86,.505],[.84,.52],[1.95,.52]])},marks:({b:n,ink:e})=>[{at:"hood",h:.4,tint:n},{at:"door",h:.3,tint:n,edge:e},{at:"roof",h:.36,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"g2-esports":{base:"#f4f5f7",colors:["#e8321c","#ffffff"],draw(n){let{a:e,ink:t}=n.c,[i,s]=[.24,.2],r=[[.34,-.05],[.44,.58],[1.95,.6],[1.95,1.5],[-2.2,1.5],[-2.2,-.05]];n.poly(t,r),n.inside(r,()=>{for(let o=7;o>=0;o--)for(let a of be(18)){let[l,c]=[1.9-a*i-o%2*.12,o*s-.02],h=[[l,c],[l-i,c],[l-i,c+s*.9],[l-i*.86,c+s*1.12],[l-i*.14,c+s*1.12],[l,c+s*.9]];if(n.poly(n.blend(o%4===3?["#f7f8fa","#c9ced8"]:["#343b4a","#12161f"],[0,c],[0,c+s*1.1]),h),n.line(t,.016,[...h,h[0]]),o%2)for(let f of[.38,.62])n.line(e,.022,[[l-i*f,c+s*.3],[l-i*f,c+s*.72]])}}),n.line(t,.075,[[.36,-.05],[.46,.58],[1.95,.6]]),n.line(e,.045,[[.36,-.05],[.46,.58],[1.95,.6]]),n.nose(e,1.55,.25)},marks:({b:n,ink:e})=>[{at:"hood",h:.42,tint:e},{at:"door",h:.32,tint:n,edge:e},{at:"roof",h:.38,tint:n,edge:e},{at:"tail",h:.2,tint:n,edge:e}]},dignitas:{base:"#0b0f18",colors:["#21e6e6","#ff5fa2","#ffffff"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c,r=vn(5),o=.16,a=(l,c)=>[l+(r(l*1.6,c*1.6)-.5)*.55,c+(r(l*1.6+7,c*1.6+3)-.5)*.5];n.grid(o,o,(l,c,h,f)=>{if(l>.42-c*.15)return;let u=o/2,d=[[l-u,c-u],[l,c-u],[l+u,c-u],[l+u,c],[l+u,c+u],[l,c+u],[l-u,c+u],[l-u,c]].map(([m,v])=>a(m,v));n.poly(h+f&1?s:Ee(t,e,an(1,Vi(0,(.5-l)/1.6))),d)});for(let[l,c,h]of[[1.05,.48,.1],[.72,.52,.06],[-.78,.72,.21]])for(let[f,u]of[[s,.09],[l<0?i:e,.048]]){let d=h>.2?1.7:1;n.line(f,u*d,[[l-h,c-h],[l+h,c+h]],!1,"square"),n.line(f,u*d,[[l-h,c+h],[l+h,c-h]],!1,"square")}n.poly(t,Gt(1.8,.15,.62,.035,.05),Gt(1.8,.21,.42,.02,.05))},marks:({c:n})=>[{at:"hood",h:.42,ds:.02},{at:"door",h:.37,edge:n},{at:"roof",h:.4,edge:n},{at:"tail",h:.24,edge:n}]},cloud9:{base:"#ffffff",colors:["#00aeef","#ffffff","#0a2f6b"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l,c)=>{let h=n.rnd(l),f=be(14).map(u=>{let d=-.1+u*.125;return{s:o-a*d+(h()-.5)*.09,y:d,q:c*(.62+h()*.62)}});for(let[u,d]of[[.022,Ee(r,i,.3)],[0,r]]){for(let m of f)n.dot(d,m.s+u,m.y+u*.6,m.q);n.poly(d,[...f.map(m=>[m.s+u,m.y]),[-2.3,1.6],[-2.3,-.1]])}};s("#d5f1fd",.42,-.3,3,.16),s("#8edbf9",.12,-.12,8,.15),s(e,-.3,.05,14,.15),s("#0a7fd0",-.72,.1,21,.14),s(i,-1.08,.12,27,.12),n.nose(e,1.5,.3),n.nose(t,1.56,.3),n.nose(i,1.6,.3)},marks:({a:n,b:e,c:t})=>[{at:"hood",h:.38,w:.52,tint:n},{at:"door",h:.28,w:.42,tint:e,edge:t},{at:"roof",h:.34,tint:e,edge:t},{at:"tail",h:.2,tint:e}]},tsm:{base:"#e9ebee",colors:["#ffffff","#0b0f18","#e5202e"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[-.42,.72],o=[[[2,-.1],[-.04,-.1],[-.04,1.5],[2,1.5]],[[-.2,-.1],[-.62,-.1],[-.62,1.5],[-.2,1.5]],[[-.78,-.1],[-2.2,-.1],[-2.2,1.5],[-.78,1.5]]];for(let[a,l]of o.entries())n.inside(l,()=>{a&&n.dot(t,s,r,a>1?3:.62);for(let c of be(8)){let h=.42+c*.2+(a===1?.1:0);a===0&&c>5||n.ring(c===2?i:a?e:t,c%2?.028:.085,s,r,h)}})},marks:({a:n,b:e})=>[{at:"hood",h:.4,tint:n,edge:e},{at:"door",h:.36,tint:n,edge:e},{at:"roof",h:.4,tint:n,edge:e},{at:"tail",h:.24,tint:n,edge:e}]},"team-secret":{base:"#0e1015",colors:["#ffffff","#0e1015","#2a2f3a"],draw(n){let{a:e,c:t}=n.c;for(let i of be(9))n.line(t,.012,Ln([1.9,.3+i*.13],[.7,.2+i*.14],[-.4,.05+i*.16],[-2,.5+i*.045]));n.ribbon(e,.13,Ln([1.5,.5],[.7,.52],[-.3,.42],[-1.75,.82])),n.ribbon(e,.075,Ln([.7,1.24],[.1,1.38],[-.5,1.24],[-1.75,.86])),n.ribbon(e,.055,Ln([1.45,.05],[1.1,.34],[.7,.42],[.2,.36])),n.ribbon(e,.05,Ln([.36,.26],[-.1,.3],[-.6,.26],[-1.5,.06]))},marks:({a:n,b:e})=>[{at:"hood",h:.3,w:.52,tint:n},{at:"door",h:.24,w:.42,tint:n,edge:e},{at:"roof",h:.28,w:.5,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"complexity-gaming":{base:"#0f5cff",colors:["#0f5cff","#ffffff","#0a1a44"],draw(n){let{a:e,b:t,c:i}=n.c;n.tail(n.blend([i,"#0d2a78"],[.3,0],[-1.6,.4]),.3),n.slash(t,.335,.035,0);let s=(o,a,l,c)=>n.line(c,l,be(11).map(h=>{let[f,u]=[h*wt/5,h%2?a*.45:a];return[o+ut(f)*u,et(f)*u]}));for(let[o,a]of[.42,.56,.72].entries())s(n.logo("hood")[0],a,.03-o*.007,o===1?Ee(e,i,.45):Ee(e,t,.55-o*.12));let r=[[-.17,.045,t,.12],[-.1,.05,e,.02],[-.015,.06,t,-.1],[.07,.05,e,.02],[.14,.045,t,.12]];for(let[o,a,l,c]of r){let h=-.28-c,f=.86+o;n.poly(l,[[h,f+a/2],[h-.12,f],[h-.02,f+a],[-2.2,f+a-.3],[-2.2,f-.3],[h-.12,f]])}n.poly(t,[[.16,.2],[-.02,.235],[-2,.235],[-2,.2]]),n.poly(e,[[.1,.265],[-.08,.31],[-2,.31],[-2,.265]]),n.poly(t,[[.3,1.24],[-2.2,1.24],[-2.2,1.27],[.29,1.27]])},marks:({b:n,c:e})=>[{at:"hood",h:.4,tint:n,edge:e},{at:"door",h:.32,tint:n},{at:"roof",h:.34,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"oxygen-esports":{base:"#f6f9f7",colors:["#12a84a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(a,l,c,h,f)=>{let u=l-h,d=Math.exp(-(((a-c)/(f*1.5))**2));return h+u/2+(u<0?-1:1)*Math.sqrt(u*u/4+f*f*d)},r=Ln([.02,-.05],[-.25,.4],[-.75,.8],[-.3,1.5]);n.poly(n.blend([e,"#0a7a38","#064d26"],[-.2,0],[-1.6,.5]),[...r,[-2.2,1.5],[-2.2,-.05]]);let o=(a,l)=>n.inside(l,()=>{for(let c of be(22)){let h=.03+c*.064,f=be(75).map(u=>{let d=1.9-u*.055;return[d,h<.5?s(d,s(d,h,...n.logo("roof"),.17),n.logo("hood")[0],0,.22):s(d,h,...n.logo("door"),.19)]});n.line(a,c%4===1?.026:.011,f)}});o(n.blend(["#8fe0ac",e],[1.8,0],[0,0]),[...r,[2,1.5],[2,-.05]]),o(n.blend([t,"#7fe0a0",e],[-.1,0],[-1.9,0]),[...r,[-2.2,1.5],[-2.2,-.05]]),n.poly(i,[[2,1.27],[-2.2,1.27],[-2.2,1.5],[2,1.5]])},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.3,w:.48,tint:t,edge:e},{at:"door",h:.26,w:.42,tint:t,edge:e},{at:"roof",h:.26,w:.5,tint:t,edge:e},{at:"tail",h:.2,w:.4,tint:e,edge:n}]},"moist-esports":{base:"#f3f8fb",colors:["#12a4ec","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=n.rnd(22),r=be(24).map(a=>({s:1.5-a*.143,l:.035+s()*.035,y:(a%2?.78:1.02)+(s()-.5)*.42})).map(a=>zi(a.s-.03)<.27?{...a,y:.72}:a),o=(a,l)=>{n.poly(a,[[.36+l,-.05],[.42+l,.3],[.5+l,.56+l],[-2,.62+l],[-2,-.05]]);for(let c of r)c.s>.62||(n.line(a,(c.l+l)*2,[[c.s,.4],[c.s,c.y]],!1,"round"),n.blob(a,[[c.s-c.l*3.2-l,.55],[c.s,.72+l],[c.s+c.l*3.2+l,.55]]),n.dot(a,c.s,c.y,c.l*1.35+l))};o(i,.022),o(e,0);for(let a of r)a.s<=.62&&n.line(Tt(t,.85),a.l*.4,[[a.s+a.l*.4,a.y-.2],[a.s+a.l*.45,a.y-.01]],!1,"round");for(let a of be(38)){let[l,c,h]=[1.7-s()*1.5,s()*1.25,.012+s()*.034];c<.34&&l<1.05||(n.dot(i,l,c,h+.008),n.dot(e,l,c,h),a%2&&n.dot(t,l+h*.3,c-h*.3,h*.3))}},marks:({b:n})=>[{at:"hood",h:.26,w:.54,edge:n},{at:"door",h:.22,w:.47,edge:n,dt:.02},{at:"roof",h:.24,w:.62,edge:n},{at:"tail",h:.16,w:.5,edge:n}]},version1:{base:"#f1ecfb",colors:["#7a35e8","#ffffff"],draw(n){let{a:e,b:t}=n.c,i="#1e0d44",s=n.logo("roof")[0]-.24;n.tail(i,an(-.42,s),.2);let r=(o,a,l,c,h,f)=>{let u=(m,v)=>[o+ut(h)*m*l-et(h)*v*c,a+et(h)*m*l+ut(h)*v*c],d=Ee(e,i,f);n.poly(i,[u(0,-.56),u(.78,-.56),u(1.03,.02),u(.72,.56),u(0,.56)]),n.poly(Ee(d,t,.55-f*.55),[u(0,-.5),u(.78,-.5),u(1,0),u(.7,-.16),u(0,-.16)]),n.poly(d,[u(0,-.16),u(.7,-.16),u(1,0),u(.68,.22),u(0,.22)]),n.poly(Ee(d,i,.45),[u(0,.22),u(.68,.22),u(1,0),u(.72,.5),u(0,.5)])};for(let[o,a,l,c,h,f]of[[-1.9,.02,1.9+an(-.3,s),.36,0,.72],[-1.9,.3,1.8+an(-.15,s),.2,-.05,.3],[-1.9,.62,2.35,.17,-.03,.25],[-1.8,1.32,2.1,.17,0,.3],[-1.8,1.05,1.45,.24,-.02,0],[-1.8,.5,1.2,.2,.1,.35],[-1.7,1.2,1.12,.17,.05,.45],[-1.7,.78,1,.24,-.04,.15],[-1.7,.24,.8,.16,.02,.55]])r(o,a,l,c,h,f);n.poly(e,[[1.95,.4],[1.1,.44],[.62,.56],[1.1,.53],[1.95,.52]]),n.nose(i,1.52,.3)},marks:({a:n,b:e})=>[{at:"hood",h:.36,tint:n},{at:"door",h:.29,tint:n,edge:"#f1ecfb"},{at:"roof",h:.32,tint:n},{at:"tail",h:.2,tint:e}]},"team-liquid":{base:"#f3f6fa",colors:["#0a2a5c","#ffffff","#9fd0f5"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[.55,1.5];for(let[o,a]of be(15).entries()){let l=wt+.02+a*.105,[c,h]=[1.7+a%3*.28,.042],f=[s+ut(l+.05)*c,r+et(l+.05)*c],u=m=>[s+ut(l+m)*c*.62,r+et(l+m)*c*.62],d=m=>[s+ut(l+m)*.42,r+et(l+m)*.42];n.poly(o%5===2?i:o%5===4?t:e,[d(-h*.7),u(-h*1.15),f,u(h*1.05),d(h*.7)])}n.poly(e,[[2,-.02],[1.28,-.02],[.7,.52],[1.2,.52],[2,.34]]),n.line(i,.02,[[1.24,-.02],[.63,.55]]),n.poly(e,[[.5,1.5],[.5,1.16],[-2,1.24],[-2,1.5]]),n.poly(i,[[.5,1.145],[.5,1.125],[-2,1.21],[-2,1.225]])},marks:({b:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.37,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"endpoint-cex":{base:"#7434e4",colors:["#efe3cc","#7434e4","#241047"],draw(n){let{a:e,b:t,c:i}=n.c,s=o=>[[1.95,.47+o],[.62+o*.577,.47+o],[.52+o*.577,.643+o],[-.4+o*.577,.643+o],[-.6+o*.577,.99+o],[-2.2,.99+o]];n.poly(i,[...s(0),[-2.2,1.5],[1.95,1.5]]);let r=(o,a,l)=>be(7).map(c=>[o+ut(c*wt/3)*l,a+et(c*wt/3)*l]);for(let[o,a]of[[.52,.03],[.4,.014],[.28,.008]])n.line(Ee(t,i,.45),a,r(-.92,.3,o));for(let[o,a,l]of[[-.055,e,.034],[0,"#ffffff",.034],[.055,Ee(t,"#ffffff",.45),.034]])n.line(a,l,s(o));n.nose(i,1.5,.3),n.nose(e,1.57,.3)},marks:({a:n,c:e})=>[{at:"hood",h:.4,tint:n,edge:e},{at:"door",h:.31,tint:n},{at:"roof",h:.36,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"optic-gaming":{base:"#15181c",colors:["#8dc63f","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[.25,.1];n.inside([[.1,-.05],[-.2,1.5],[-2,1.5],[-2,-.05]],()=>n.fill(t)),n.grid(s,r,(o,a,l,c)=>{let h=o+(c&1?s/2:0),f=ii(l,c),u=(.75-h-a*.2)/1.1;if(f>u*1.35)return;let[d,m]=[s*.47,r*.42],v=Vi(0,.6-u)*(f-.3)*.16,g=[[h-d,a-m+v],[h+d,a-m-v],[h+d,a+m-v],[h-d,a+m+v]];n.poly(f<.035?i:Ee(e,t,ii(l,c,4)*.42),g),n.poly(Tt(i,.22),[g[0],g[1],[h+d,a-m-v+.012],[h-d,a-m+v+.012]])})},marks:({b:n,c:e})=>[{at:"hood",h:.34,w:.54,edge:e},{at:"door",h:.28,w:.47,edge:e},{at:"roof",h:.34,w:.56,edge:e},{at:"tail",h:.22,edge:n}]},rogue:{base:"#c3ced8",colors:["#2c9fe0","#0b2233","#ff9a2e"],draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(27),r=be(15).map(a=>[.62-a*.18,a%2?.84+s()*.12:1.16+s()*.2]),o=[[.42,-.05],[.66,.42],...r,[-2.1,.9],[-2.1,-.05]];n.poly(e,o.map(([a,l],c)=>c>1&&c<17?[a+.01,l+.045]:c<2?[a+.045,l]:[a,l])),n.poly(t,o),n.inside(o,()=>{for(let a of be(13)){let l=.45-a*.19;n.hair(a%3?Tt(e,.75):e,.1+s()*.06,[l-.1,.02],[l-.02+s()*.1,.5],[l-.1+s()*.2,1.25])}});for(let[a,l,c,h]of[[1.18,.5,.5,.12],[.7,1.02,.46,-.08],[-.95,.7,.55,.1]]){let f=(u,d)=>[a+ut(h)*u*c-et(h)*d,l+et(h)*u*c+ut(h)*d];n.poly(t,[f(.62,0),f(.05,-.055),f(-.5,-.03),f(-.5,.03),f(.05,.055)]),n.poly(i,[f(.55,0),f(.06,-.036),f(.06,.036)]),n.poly(Ee(i,"#ffffff",.55),[f(.55,0),f(.06,-.036),f(.06,0)]),n.poly(i,[f(.05,-.075),f(0,-.075),f(0,.075),f(.05,.075)]),n.poly(e,[f(-.02,-.018),f(-.42,-.018),f(-.42,.018),f(-.02,.018)])}},marks:()=>[{at:"hood",h:.42,edge:"#ffffff"},{at:"door",h:.36,dt:.03,edge:"#ffffff"},{at:"roof",h:.38,edge:"#ffffff"},{at:"tail",h:.24,edge:"#ffffff"}]},"ghost-gaming":{base:"#f5f8f9",colors:["#1fc4be","#ffffff"],draw(n){let{a:e,ink:t}=n.c,i=r=>be(33).map(o=>[r-(o/32*1.55<.67?1.15:.3)*(o/32*1.55-.67)**2,o/32*1.55-.05]);n.poly(t,[...i(-.2),[-2.2,1.5],[-2.2,-.05]]);let s=-.2;for(let r of be(12)){let o=.115*.82**r;s-=.035+r*.0085,n.poly(r%3===1?e:Ee("#f5f8f9",t,an(.9,r*.085)),[...i(s),...i(s-o).reverse()]),s-=o}n.poly(t,[[1.95,.52],[.9,.54],[.56,.64],[.95,.63],[1.95,.7]]),n.poly(e,[[1.95,.5],[.9,.52],[.7,.58],[.9,.54],[1.95,.52]]),n.nose(t,1.5,.3)},marks:({b:n,ink:e})=>[{at:"hood",h:.28,w:.52,tint:e},{at:"door",h:.22,w:.42,tint:e},{at:"roof",h:.26,w:.5,tint:e,edge:n},{at:"tail",h:.18,w:.4,tint:n}]},"evil-geniuses":{base:"#f5f7fb",colors:["#f7a823","#ffffff","#0f1c40"],draw(n){let{a:e,b:t,c:i}=n.c,s=[[.36,-.05],[.44,.5],[1.95,.55]];n.poly(i,[...s,[1.95,1.5],[-2.2,1.5],[-2.2,-.05]]);let r=o=>Ee(i,"#9db8ff",o);n.inside([...s,[1.95,1.5],[-2.2,1.5],[-2.2,-.05]],()=>{for(let l of be(22))n.line(r(l%4?.09:.2),.005,[[.4-l*.12,-.1],[.4-l*.12,1.5]]);for(let l of be(13))n.line(r(l%4?.09:.2),.005,[[1.95,l*.12],[-2.2,l*.12]]);let[o,a]=[-.78,1.02];for(let[l,c,h]of[[.42,.02,.85],[.5,.007,.6],[.66,.012,.75],[.7,.005,.5],[.98,.007,.4]])n.ring(r(h),c,o,a,l);for(let l of be(48)){let c=l*wt/24,[h,f]=[l%4?.63:.58,.66];n.line(l%4?r(.6):e,l%4?.006:.016,[[o+ut(c)*h,a+et(c)*h],[o+ut(c)*f,a+et(c)*f]])}for(let l of[-.6,-1.571,-2.5])n.line(r(.6),.006,[[o,a],[o+ut(l)*1.15,a+et(l)*1.15]])}),n.line(e,.045,s),n.nose(i,1.5,.3),n.nose(e,1.57,.3),n.poly(t,[[.4,1.26],[-2.2,1.26],[-2.2,1.29],[.4,1.29]])},marks:({b:n,c:e})=>[{at:"hood",h:.4,tint:e},{at:"door",h:.32,tint:n,edge:e},{at:"roof",h:.36,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"team-envy":{base:"#eef1f5",colors:["#2d7dff","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=(o,a,l,c,h)=>n.poly(o,[[a,c],[a-l,c],[a-l,h],[a,h]]),r=(o,a,l,c)=>n.poly(o,[[a,-.05],[a-l,-.05],[a-l-c,1.5],[a-c,1.5]]);r(t,.62,.62,1.15),r(e,.55,.12,1.15),r(i,.36,.022,1.15),s(t,-.62,.38,-.05,.86),s(e,-.68,.14,-.05,.86),s(t,-1.12,1,-.05,1.5);for(let o of be(4))s(o===1?i:e,-1.18-o*.12,o===1?.018:.055,-.05,1.5);s(t,.4,.34,.98,1.5),r(t,1.78,.2,1.15),r(e,1.72,.055,1.15)},marks:({a:n,b:e,c:t})=>[{at:"hood",h:.42,tint:e,edge:t},{at:"door",h:.36,tint:t,edge:e},{at:"roof",h:.38,tint:t,edge:e},{at:"tail",h:.24,tint:n,edge:t}]},"psg-esports":{base:"#004170",colors:["#da291c","#004170","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c;n.poly(i,[[2,-.05],[-2,-.05],[-2,.27],[2,.27]]),n.poly(e,[[2,-.05],[-2,-.05],[-2,.22],[2,.22]]),n.inside([[.5,.6],[.2,1.5],[-2,1.5],[-2,.5],[-.4,.5]],()=>{n.fill(t);for(let s of be(16)){let[r,o]=[.5-s*.16,.16];for(let[a,l]of[[.52,.3],[.82,.3],[1.12,.3]])n.line(Tt(i,.7),.012,[[r,a],[r-o,a+l]]),n.line(Tt(i,.7),.012,[[r,a+l],[r-o,a]]);n.line(Tt(i,.4),.008,[[r,.4],[r,1.5]])}for(let s of[.52,.82,1.12])n.line(s===.82?e:i,s===.82?.045:.022,[[1,s],[-2,s]])}),n.line(e,.04,[[.52,.56],[.17,1.5]])},marks:({c:n})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.37,edge:n},{at:"roof",h:.4,edge:n},{at:"tail",h:.24,edge:n}]},"fc-barcelona":{base:"#004d98",colors:["#a50044","#004d98","#edbb00"],draw(n){let{a:e,b:t,c:i}=n.c;(()=>{for(let o of be(20))n.slash(o%2?e:t,1.82-o*.2,.202,.16)})(),n.slash(i,.46,.035,.16);let r=(o,a)=>-.62-o-a*.1;n.tris(.15,(o,a,l,c)=>{if(r(a,l)<(c-.5)*.7)return;let h=.86,f=sc((.42-a-l*.12)/.2)%2?e:t;n.poly("#f3ead2",o),n.poly(c>.8?i:c>.55?Ee(f,"#ffffff",.22):c<.1?"#2aa7a0":f,o.map(([u,d])=>[a+(u-a)*h,l+(d-l)*h]))})},marks:({c:n})=>[{at:"hood",h:.42,edge:"#ffffff"},{at:"door",h:.37,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"kru-esports":{base:"#fbf3f7",colors:["#ff1d8e","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=n.rnd(41);for(let r of be(27)){let o=1.62-r*.125,a=.96-an(.78,Vi(0,(.95-o)*.42))+(s()-.5)*.34;n.poly(i,[[o+.062,a-.075],[o-.062,a+.015],[o-.062,1.5],[o+.062,1.5]]),n.poly(r%6===4?t:e,[[o+.045,a-.03],[o-.045,a+.035],[o-.045,1.5],[o+.045,1.5]]);for(let l of be(4))s()>.45&&n.poly(i,Gt(o+.05,a+.14+l*.17,.1,.022))}for(let[r,o,a]of[[1.16,.4,.06],[.98,.45,.06],[-.6,.12,.09],[-.86,.12,.09]])n.poly(e,[[r+a,o],[r,o-a],[r-a,o],[r,o+a]]);n.slash(e,1.46,.07,.1),n.slash(i,1.35,.02,.1),n.poly(i,Gt(.36,.78,.72,.42))},marks:({a:n,b:e,ink:t})=>[{at:"hood",h:.4,edge:e},{at:"door",h:.33,dt:-.02,tint:n},{at:"roof",h:.38,edge:t},{at:"tail",h:.24,tint:e,edge:t}]},elevate:{base:"#dfe4ea",colors:["#d8232a","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=(r,o,a,l,c,h)=>{let f=n.rnd(o),u=be(Math.ceil(3.9/c)).map(d=>{let m=1.9-d*c;return[m,a-l*Vi(0,1.2-m)-(d%2?.2:0)*(.6+f()*.8)]});if(n.poly(r,[...u,[-2.1,1.5],[1.9,1.5]]),h)for(let[d,[m,v]]of u.entries())d%2&&n.poly(h,[[m,v],[m+c*.4,v+.1],[m+c*.1,v+.07],[m-c*.08,v+.12],[m-c*.4,v+.09]])};s(Ee(e,i,.35),3,.98,.36,.2,t),s(e,5,1.12,.26,.24,t),s(i,9,1.32,.15,.17);for(let r of[1.5,1.33])n.poly(e,[[r,-.02],[r-.12,-.02],[r-.32,.4],[r-.2,.4]])},marks:({b:n,ink:e})=>[{at:"hood",h:.38,edge:e},{at:"door",h:.34,dt:.02,edge:e},{at:"roof",h:.36,edge:e},{at:"tail",h:.22,edge:n}]},"pioneers-oce":{base:"#f4f0e4",colors:["#b9a03f","#ffffff"],draw(n){let{a:e,b:t,ink:i}=n.c,s=vn(11),r=(a,l)=>wt+et(a*2.6+l*1.6)*.42+(s(a,l*2)-.5)*.5;n.field(i,(a,l)=>.1-a-zi(l-.62)*.9+et(l*14)*.07,0,.016);let o=n.rnd(33);for(let a of be(120)){let[l,c]=[.95-o()*2.3,.06+o()*1.24],h=[e,e,t,Ee(e,i,.45),Ee(e,t,.45)][a%5],f=[l,c],u=[];for(let d of be(8)){let m=r(l,c);l+=ut(m)*.09,c+=et(m)*.09,u.push([l,c])}n.hair(h,.035+o()*.055,f,u[3],u[7])}},marks:({ink:n})=>[{at:"hood",h:.4,edge:n},{at:"door",h:.36,w:.46,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"ground-zero-gaming":{base:"#454b55",colors:["#8bdc2a","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,[s,r]=[-.7,.72],o=n.rnd(52),a=be(48).map(()=>o()),l=(c,h,f)=>n.poly(c,be(48).map(u=>{let d=h+(a[u]-.5)*f*(u%2?1:.4);return[s+ut(u*wt/24)*d,r+et(u*wt/24)*d]}));for(let[c,h]of[1.28,1.13,.97,.8,.62,.43].entries())l(c%2?t:e,h,.2);for(let c of be(13)){let h=c*.4833+.2,f=(u,d)=>[s+ut(h+d)*u,r+et(h+d)*u];n.poly(c%3?t:i,[f(.42,-.04),f(.9,.05),f(1.3+o()*.9,0),f(.92,-.01),f(.42,.06)])}l(t,.36,.08),n.ring(e,.03,s,r,.25);for(let c of be(26)){let[h,f,u]=[1.6-o()*1.5,o()*1.3,.015+o()*.04];n.poly(o()>.5?e:t,[[h+u,f],[h,f-u*.8],[h-u*1.2,f+u*.2],[h-u*.1,f+u]])}},marks:({c:n,b:e})=>[{at:"hood",h:.44,edge:e},{at:"door",h:.36,ds:.03,edge:n},{at:"roof",h:.38,edge:e},{at:"tail",h:.24,edge:e}]},renegades:{base:"#e08a3c",colors:["#b5202a","#e08a3c","#f6e7cf"],draw(n){let{a:e,b:t,c:i,ink:s}=n.c;n.poly(Ee(e,s,.55),[[.02,-.05],[-.28,1.5],[-2.1,1.5],[-2.1,-.05]]);let[r,o]=[-.95,.86];for(let[l,c]of[[.62,e],[.48,Ee(e,t,.55)],[.34,t]])n.dot(c,r,o,l);for(let l of be(8))n.poly(Ee(e,s,.55),Gt(.2,.84+l*.075,2.4,.012+l*.006));n.poly(s,[[-.2,1.18],[-.6,1.1],[-.75,1.14],[-1.2,1.02],[-1.35,1.1],[-2.1,.98],[-2.1,1.5],[-.3,1.5]]);let a=[[2,-.05],[.42,-.05],[.72,.36],[.46,.74],[.95,.72],[2,.6]];n.poly(s,a.map(([l,c])=>[l-.03,c+.02])),n.poly(e,a),n.inside(a,()=>{n.hexes(.15,(l,c,h,f)=>{let u=f*6;n.blob(i,[[l+ut(u)*.05,c+et(u)*.05],[l+ut(u+1.6)*.036,c+et(u+1.6)*.036],[l+ut(u+2.9)*.034,c+et(u+2.9)*.034],[l+ut(u+4.4)*.026,c+et(u+4.4)*.026]]),n.dot(e,l-ut(u)*.004,c-et(u)*.004,.01);for(let d of be(3))n.dot(i,l+ut(u+2+d)*.062,c+et(u+2+d)*.062,.006)}),n.line(i,.018,[[.5,-.05],[.8,.36],[.56,.72]])})},marks:({c:n})=>[{at:"hood",h:.42,ds:.04,edge:n},{at:"door",h:.36,edge:n},{at:"roof",h:.38,edge:n},{at:"tail",h:.24,edge:n}]},"chiefs-esports-club":{base:"#eef3f8",colors:["#3f9be8","#ffffff","#0d2140"],draw(n){let{a:e,b:t,c:i}=n.c,s=(r,o,a,l,c,h)=>n.poly(r,[[o,a],[o-c,a-l],[o-c-h,a-l],[o-h,a],[o-c-h,a+l],[o-c,a+l]]);n.tail(i,-.62,-.2);for(let r of be(7)){let o=.72-r*.28;s(i,o+.03,.92,.5,.34,.24),s(r%3===1?t:e,o,.92,.47,.32,.13)}for(let[r,o]of[1.62,1.44,.3,.06,-.18,-.42].entries())s(i,o+.02,0,.44,.3,.15),s(r%2?t:e,o,0,.42,.29,.09)},marks:({b:n,c:e})=>[{at:"hood",h:.4,ds:-.04,edge:e},{at:"door",h:.37,edge:e},{at:"roof",h:.36,edge:e},{at:"tail",h:.24,edge:n}]},"gale-force-esports":{base:"#4cc4a4",colors:["#4cc4a4","#ffffff","#0b2433"],draw(n){let{a:e,b:t,c:i}=n.c,s=Ln([1.95,.5],[.8,.58],[.5,.34],[.2,-.05]);n.poly(i,[...s,[-2.2,-.05],[-2.2,1.5],[1.95,1.5]]);let r=[e,"#2a8f86",t,"#1c5f66","#8fe6cc","#2a8f86",e];for(let[o,a]of r.entries()){let l=o*.055;n.ribbon(a,.1-zi(o-2)*.012,Ln([1.25-o*.12,.6+l*.35],[.4,.56+l*.5],[-.35,.72+l*.7],[-2,-.08+o*.16]))}for(let[o,a]of[e,t,"#2a8f86"].entries())n.ribbon(a,.075-o*.012,Ln([.55-o*.16,1.2+o*.055],[0,1.36+o*.03],[-.6,1.3],[-1.95,.9+o*.17]));for(let[o,a]of[t,e,"#2a8f86"].entries())n.ribbon(a,.06-o*.012,Ln([.34-o*.1,.22+o*.07],[-.2,.34+o*.07],[-.7,.3+o*.03],[-1.6,.02+o*.05]));n.line(t,.016,s.map(([o,a])=>[o+.05,a-.02])),n.nose(i,1.52,.3)},marks:({b:n,c:e})=>[{at:"hood",h:.38,tint:n,edge:e},{at:"door",h:.3,w:.42,tint:n,edge:e},{at:"roof",h:.34,tint:n,edge:e},{at:"tail",h:.2,tint:n}]},"northern-gaming":{base:"#eaf3fc",colors:["#8fb9e8","#12264a","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=n.rnd(64);n.poly(t,[[.34,-.05],[.46,.5],[.06,1.5],[-2.1,1.5],[-2.1,-.05]]);for(let r of be(64)){let o=r/64,[a,l]=[-1.75+o*2.6+(s()-.5)*.35,s()*1.4],c=(.27-o*.15)*(.7+s()*.6),h=s()*6,f=be(5).map(u=>[a+ut(h+u*1.2566+(s()-.5)*.6)*c,l+et(h+u*1.2566+(s()-.5)*.6)*c*.72]);n.poly(t,f.map(([u,d])=>[a+(u-a)*1.13,l+(d-l)*1.13])),n.poly(r%4===0?i:r%4===1?Ee(e,t,.38):e,f),n.poly(Tt(i,.5),[f[0],f[1],[a,l]])}for(let r of be(9))n.hair(r%2?t:e,.05,[1.72-r*.03,.05+r*.065],[1.2,.1+r*.06+et(r)*.03],[.62+r%3*.12,.08+r*.066])},marks:({c:n})=>[{at:"hood",h:.38,edge:n},{at:"door",h:.34,w:.47,edge:n},{at:"roof",h:.36,edge:n},{at:"tail",h:.22,edge:n}]},"flipsid3-tactics":{base:"#d5dae0",colors:["#7ddc1f","#0b0f18","#ffffff"],draw(n){let{a:e,b:t,c:i}=n.c,s=.125;n.grid(s*1.5,s*1.732,(r,o,a,l)=>{let[c,h]=[r,o+(a&1?0:s*.866)],f=.55-c-h*.18,u=ii(a,l);if(f<(u-.3)*.8)return;let d=g=>[c+ut(g*wt/3)*s,h+et(g*wt/3)*s],m=u>.5?3:0,v=u>.9?[i,Ee(i,t,.35),t]:[e,Ee(e,t,.5),t];for(let g of be(3))n.poly(v[g],[[c,h],d(m+g*2),d(m+g*2+1),d(m+g*2+2)])}),n.poly(e,[[1.8,.22],[1.1,.34],[.72,.5],[1,.48],[1.12,.42],[1.8,.32]])},marks:({b:n,c:e})=>[{at:"hood",h:.42,edge:n},{at:"door",h:.36,edge:e},{at:"roof",h:.38,edge:e},{at:"tail",h:.24,edge:n}]},ibuypower:{base:"#eceff3",colors:["#ffffff","#aab3c0","#14171d"],draw(n){let{a:e,b:t,c:i}=n.c,s=[[.36,-.05],[.4,.26],[.54,.36],[.58,.54],[1.95,.58]];n.poly(i,[...s,[1.95,1.5],[-2.2,1.5],[-2.2,-.05]]);let r=(c,h)=>n.blend(["#ffffff",t,"#5d6675"],[0,c],[0,h]),o=(c,h,f,u,d)=>[[c,h],[c-u,h],[c-u-d,f],[c-d,f]],[a,l]=[r(.56,1.2),r(.2,.5)];for(let c of be(13)){let h=-.36-c*.115;n.poly(a,o(h,.56,1.2,.06-c*.002,.2)),n.poly(l,o(h+.02,.26,.48,.06-c*.002,.07))}n.line(t,.014,s.map(([c,h])=>[c-.055,h+.05])),n.poly(t,[[.34,1.25],[-2.2,1.25],[-2.2,1.28],[.33,1.28]]),n.poly(i,[[1.95,.24],[1.1,.24],[1,.31],[1.95,.31]]),n.nose(i,1.5,.2),n.nose(e,1.58,.2)},marks:({a:n,c:e})=>[{at:"hood",h:.32,w:.54,tint:e},{at:"door",h:.27,w:.42,tint:n},{at:"roof",h:.3,tint:n,edge:e},{at:"tail",h:.2,tint:n}]}};function Eo(n){let e=n.replace("#","").trim(),t=e.length===3?e.split("").map(s=>s+s).join(""):e.padEnd(6,"0").slice(0,6),i=parseInt(t,16);return[i>>16&255,i>>8&255,i&255]}function si(n,e,t){let[i,s,r]=Eo(n),[o,a,l]=Eo(e),c=Math.round(i+(o-i)*t),h=Math.round(s+(a-s)*t),f=Math.round(r+(l-r)*t);return`rgb(${c}, ${h}, ${f})`}function N1(n,e){let[t,i,s]=Eo(n);return`rgba(${t}, ${i}, ${s}, ${e})`}function lt(n,e,t,i){let s=t*.012;n.save(),n.beginPath(),n.rect(e.u0*t-s,e.v0*t-s,(e.u1-e.u0)*t+s*2,(e.v1-e.v0)*t+s*2),n.clip(),i(),n.restore()}function We(n,e){if(!(e.length<3)){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath(),n.fill()}}function bi(n,e,t=!1){if(!(e.length<2)){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let i=1;i<e.length;i++)n.lineTo(e[i][0],e[i][1]);t&&n.closePath(),n.stroke()}}function F1(n,e,t,i){n.fillStyle=i,lt(n,De.top,e,()=>{for(let s of[-1,1]){let[r,o]=$(s*.032,Ce.zMin,e),[a,l]=$(s*.165,Ce.zMax,e);n.fillRect(Math.min(r,a),o,Math.abs(a-r),l-o);let[c]=$(s*.195,Ce.zMin,e),[h]=$(s*.222,Ce.zMax,e);n.fillRect(Math.min(c,h),o,Math.abs(h-c),l-o)}});for(let[s,r]of[[De.front,Lt],[De.rear,vt]])lt(n,s,e,()=>{for(let o of[-1,1]){let[a,l]=r(o*.032,Ce.yMax,e),[c,h]=r(o*.165,Ce.yMin,e);n.fillRect(Math.min(a,c),l,Math.abs(c-a),h-l)}});for(let s of["pos","neg"]){let r=s==="pos"?De.sidePosX:De.sideNegX;lt(n,r,e,()=>{let[o,a]=J(s,Ce.zMax,.255,e),[l,c]=J(s,Ce.zMin,.185,e);n.fillRect(Math.min(o,l),a,Math.abs(l-o),c-a);let[,h]=J(s,Ce.zMax,.282,e),[,f]=J(s,Ce.zMin,.268,e);n.fillRect(Math.min(o,l),h,Math.abs(l-o),f-h)})}}function O1(n,e,t,i){let s=si(i,"#FFFFFF",.18);lt(n,De.top,e,()=>{n.strokeStyle=i,n.lineWidth=e*.011;for(let r of[-1,1])bi(n,[$(r*.245,1.09,e),$(r*.245,.3,e)]),bi(n,[$(r*.555,1.04,e),$(r*.555,-.98,e)]);n.fillStyle=i,We(n,[$(-.44,-.82,e),$(.44,-.82,e),$(.44,-1.06,e),$(-.44,-1.06,e)]),n.fillStyle=t,We(n,[$(-.36,-.86,e),$(.36,-.86,e),$(.36,-.92,e),$(-.36,-.92,e)])});for(let r of["pos","neg"]){let o=r==="pos"?De.sidePosX:De.sideNegX;lt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,1.12,.245,e),J(r,-1.08,.275,e),J(r,-1.08,.08,e),J(r,1.12,.08,e)]),We(n,[J(r,1.12,.525,e),J(r,-1.08,.585,e),J(r,-1.08,.545,e),J(r,1.12,.495,e)]),n.fillStyle=s,We(n,[J(r,1.12,.492,e),J(r,-1.08,.542,e),J(r,-1.08,.528,e),J(r,1.12,.478,e)])})}lt(n,De.front,e,()=>{n.fillStyle=i;let[r,o]=Lt(-.62,.365,e),[a,l]=Lt(.62,.325,e);n.fillRect(r,o,a-r,l-o)}),lt(n,De.rear,e,()=>{n.fillStyle=i;let[r,o]=vt(.62,.36,e),[a,l]=vt(-.62,.28,e);n.fillRect(r,o,a-r,l-o)})}function B1(n,e,t,i){lt(n,De.top,e,()=>{let[,s]=$(0,Ce.zMin,e),[,r]=$(0,Ce.zMax,e),o=n.createLinearGradient(0,r,0,s);o.addColorStop(0,t),o.addColorStop(.32,t),o.addColorStop(.86,i),o.addColorStop(1,i),n.fillStyle=o,n.fillRect(0,0,e,e)});for(let s of["pos","neg"]){let r=s==="pos"?De.sidePosX:De.sideNegX;lt(n,r,e,()=>{let[o]=J(s,Ce.zMax,.5,e),[a]=J(s,Ce.zMin,.5,e),l=n.createLinearGradient(o,0,a,0);l.addColorStop(0,t),l.addColorStop(.32,t),l.addColorStop(.86,i),l.addColorStop(1,i),n.fillStyle=l,n.fillRect(0,0,e,e);let[,c]=J(s,0,.85,e),[,h]=J(s,0,.12,e),f=n.createLinearGradient(0,c,0,h);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(.7,"rgba(0,0,0,0)"),f.addColorStop(1,N1(i,.45)),n.fillStyle=f,n.fillRect(0,0,e,e)})}lt(n,De.rear,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e)})}function k1(n,e,t,i){let s=si(i,"#F4F2EA",.25);lt(n,De.top,e,()=>{n.fillStyle=i,We(n,[$(-.62,-1.14,e),$(.62,-1.14,e),$(.62,-.35,e),$(0,-.52,e),$(-.62,-.35,e)]);for(let r of[-1,1])We(n,[$(r*.34,1.12,e),$(r*.62,1.12,e),$(r*.62,.72,e),$(r*.44,.42,e),$(r*.34,.56,e)]),n.fillStyle=s,We(n,[$(r*.29,1.12,e),$(r*.325,1.12,e),$(r*.42,.44,e),$(r*.385,.48,e)]),n.fillStyle=i;n.fillStyle=s,We(n,[$(-.56,-.26,e),$(0,-.43,e),$(.56,-.26,e),$(.56,-.31,e),$(0,-.48,e),$(-.56,-.31,e)])});for(let r of["pos","neg"]){let o=r==="pos"?De.sidePosX:De.sideNegX;lt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,-.26,.1,e),J(r,-1.14,.1,e),J(r,-1.14,.96,e),J(r,-.58,.96,e)]),n.fillStyle=s,We(n,[J(r,-.17,.1,e),J(r,-.22,.1,e),J(r,-.54,.96,e),J(r,-.49,.96,e)]),n.fillStyle=i,We(n,[J(r,1.14,.1,e),J(r,.36,.1,e),J(r,.52,.35,e),J(r,1.14,.38,e)]),We(n,[J(r,.4,.195,e),J(r,-.35,.195,e),J(r,-.35,.1,e),J(r,.4,.1,e)])})}lt(n,De.front,e,()=>{n.fillStyle=i;for(let r of[-1,1])We(n,[Lt(r*.34,.56,e),Lt(r*.62,.56,e),Lt(r*.62,.25,e),Lt(r*.42,.25,e)])}),lt(n,De.rear,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e),n.fillStyle=t;let[r,o]=vt(.42,.385,e),[a,l]=vt(-.42,.345,e);n.fillRect(r,o,a-r,l-o)})}function H1(n,e,t,i){let s=si(t,"#FFFFFF",.35);lt(n,De.top,e,()=>{n.fillStyle=i,We(n,[$(-.65,-1.14,e),$(.65,-1.14,e),$(.65,.45,e),$(-.65,-.25,e)]),n.fillStyle=s,We(n,[$(-.65,-.17,e),$(.65,.53,e),$(.65,.46,e),$(-.65,-.24,e)])});for(let r of["pos","neg"]){let o=r==="pos"?De.sidePosX:De.sideNegX;lt(n,o,e,()=>{n.fillStyle=i;let a=r==="pos"?.32:-.18,l=r==="pos"?-.12:-.58;We(n,[J(r,l,.08,e),J(r,-1.14,.08,e),J(r,-1.14,.92,e),J(r,a,.92,e)]),n.fillStyle=s,We(n,[J(r,l+.07,.08,e),J(r,l,.08,e),J(r,a,.92,e),J(r,a+.07,.92,e)])})}lt(n,De.rear,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e)})}function z1(n,e,t,i){let[s,r,o]=Eo(i),l=(.299*s+.587*r+.114*o)/255<.28?si(i,"#CBD5E1",.22):si(i,"#FFFFFF",.26);lt(n,De.top,e,()=>{for(let[c,h]of[[l,0],[i,.042]]){n.fillStyle=c;for(let f of[-1,1])We(n,[$(f*0,1.14,e),$(f*.62,1.14,e),$(f*.6,.66+h,e),$(f*.45,.86+h,e),$(f*.36,.44+h*1.4,e),$(f*.22,.78+h,e),$(f*.08,.36+h*1.6,e),$(f*0,.74+h,e)])}});for(let c of["pos","neg"]){let h=c==="pos"?De.sidePosX:De.sideNegX;lt(n,h,e,()=>{for(let[f,u]of[[l,0],[i,.065]])n.fillStyle=f,We(n,[J(c,1.14,.56,e),J(c,1.14,.12,e),J(c,.32+u,.14,e),J(c,.52+u,.24,e),J(c,-.24+u*1.6,.24,e),J(c,.14+u,.34,e),J(c,-.42+u*1.8,.4,e),J(c,.18+u,.46,e),J(c,-.1+u*1.4,.54,e)])})}lt(n,De.front,e,()=>{n.fillStyle=i,n.fillRect(0,0,e,e)})}function V1(n,e,t,i){let s=si(i,"#FFFFFF",.32),r=si(t,"#000000",.28);lt(n,De.top,e,()=>{n.fillStyle=i,We(n,[$(-.64,-1.14,e),$(.18,-1.14,e),$(-.14,-.35,e),$(-.46,.34,e),$(-.64,.34,e)]);for(let o of[-1,1])n.fillStyle=i,We(n,[$(o*.3,1.14,e),$(o*.64,1.14,e),$(o*.64,.36,e),$(o*.46,.56,e),$(o*.48,.78,e),$(o*.34,.92,e)]),n.fillStyle=s,We(n,[$(o*.25,1.14,e),$(o*.285,1.14,e),$(o*.44,.52,e),$(o*.405,.55,e)]);n.fillStyle=s,We(n,[$(.24,-1.14,e),$(.32,-1.14,e),$(-.08,-.26,e),$(-.16,-.26,e)])});for(let o of["pos","neg"]){let a=o==="pos"?De.sidePosX:De.sideNegX;lt(n,a,e,()=>{n.fillStyle=r,We(n,[J(o,1.14,.08,e),J(o,-1.14,.08,e),J(o,-1.14,.44,e),J(o,.78,.16,e)]),n.fillStyle=i,We(n,[J(o,1.06,.14,e),J(o,.64,.36,e),J(o,.48,.25,e),J(o,.04,.48,e),J(o,-.14,.36,e),J(o,-.68,.68,e),J(o,-1.14,.58,e),J(o,-1.14,.24,e),J(o,-.58,.38,e),J(o,-.2,.18,e),J(o,.34,.14,e)]),n.strokeStyle=s,n.lineWidth=Math.max(2,e*.0085),bi(n,[J(o,1.1,.21,e),J(o,.65,.43,e),J(o,.48,.32,e),J(o,.04,.55,e),J(o,-.14,.43,e),J(o,-.68,.75,e),J(o,-1.14,.65,e)])})}lt(n,De.front,e,()=>{n.fillStyle=i,We(n,[Lt(-.65,.34,e),Lt(.18,.12,e),Lt(-.65,.02,e)])}),lt(n,De.rear,e,()=>{n.fillStyle=i,We(n,[vt(-.65,.94,e),vt(.24,.94,e),vt(-.22,.02,e),vt(-.65,.02,e)]),n.fillStyle=s,We(n,[vt(.24,.94,e),vt(.32,.94,e),vt(-.14,.02,e),vt(-.22,.02,e)])})}function G1(n,e,t,i){let s=si(i,"#FFFFFF",.32);lt(n,De.top,e,()=>{for(let r of[-1,1])n.fillStyle=i,We(n,[$(r*.32,1.14,e),$(r*.56,1.14,e),$(r*.62,.68,e),$(r*.56,.14,e),$(r*.44,-.54,e),$(r*.62,-1.14,e),$(r*.34,-1.14,e),$(r*.28,-.52,e),$(r*.4,.14,e),$(r*.45,.68,e)]),n.strokeStyle=s,n.lineWidth=Math.max(2,e*.008),bi(n,[$(r*.26,1.14,e),$(r*.39,.68,e),$(r*.34,.14,e),$(r*.22,-.52,e),$(r*.28,-1.14,e)]);n.fillStyle=i,We(n,[$(-.42,-.82,e),$(0,-.94,e),$(.42,-.82,e),$(.42,-1.04,e),$(0,-1.14,e),$(-.42,-1.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?De.sidePosX:De.sideNegX;lt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,1.14,.46,e),J(r,.56,.34,e),J(r,.02,.26,e),J(r,-.48,.36,e),J(r,-1.14,.72,e),J(r,-1.14,.52,e),J(r,-.5,.2,e),J(r,.04,.13,e),J(r,.6,.21,e),J(r,1.14,.31,e)]),n.strokeStyle=s,n.lineWidth=Math.max(2,e*.0075),bi(n,[J(r,1.14,.51,e),J(r,.56,.39,e),J(r,.02,.31,e),J(r,-.48,.42,e),J(r,-1.14,.78,e)]),n.fillStyle=i,We(n,[J(r,1.14,.16,e),J(r,-1.14,.26,e),J(r,-1.14,.08,e),J(r,1.14,.08,e)])})}lt(n,De.front,e,()=>{n.fillStyle=i;let[r,o]=Lt(-.65,.44,e),[a,l]=Lt(.65,.33,e);n.fillRect(r,o,a-r,l-o),n.fillStyle=s;let[,c]=Lt(-.65,.48,e);n.fillRect(r,c,a-r,Math.max(2,o-c))}),lt(n,De.rear,e,()=>{n.fillStyle=i;let[r,o]=vt(.65,.56,e),[a,l]=vt(-.65,.36,e);n.fillRect(r,o,a-r,l-o),n.fillStyle=s;let[,c]=vt(.65,.61,e);n.fillRect(r,c,a-r,Math.max(2,o-c))})}function W1(n,e,t,i){let s=si(i,"#FFFFFF",.28);lt(n,De.top,e,()=>{for(let r of[-1,1])n.fillStyle=i,We(n,[$(r*.04,1.14,e),$(r*.62,1.14,e),$(r*.62,.56,e),$(r*.4,.82,e),$(r*.52,.3,e),$(r*.32,.62,e),$(r*.24,.96,e)]),n.fillStyle=s,We(n,[$(r*.16,1.1,e),$(r*.36,.94,e),$(r*.44,.54,e),$(r*.33,.78,e)]),n.fillStyle=i,We(n,[$(r*.62,-.34,e),$(r*.62,-1.14,e),$(r*.12,-1.14,e),$(r*.34,-.76,e),$(r*.16,-.52,e),$(r*.42,-.58,e)]);n.fillStyle=i,We(n,[$(0,.34,e),$(.16,.04,e),$(0,-.26,e),$(-.16,.04,e)]),n.fillStyle=s,We(n,[$(0,.22,e),$(.075,.04,e),$(0,-.14,e),$(-.075,.04,e)])});for(let r of["pos","neg"]){let o=r==="pos"?De.sidePosX:De.sideNegX;lt(n,o,e,()=>{n.fillStyle=i,We(n,[J(r,-1.14,.68,e),J(r,-.18,.62,e),J(r,-.46,.46,e),J(r,.62,.34,e),J(r,.18,.24,e),J(r,.88,.14,e),J(r,-1.14,.1,e)]),n.fillStyle=s,We(n,[J(r,-.92,.56,e),J(r,-.44,.52,e),J(r,-.64,.42,e),J(r,.24,.32,e),J(r,-.12,.25,e),J(r,-.92,.3,e)]),n.fillStyle=i,We(n,[J(r,1.14,.54,e),J(r,.56,.52,e),J(r,.82,.4,e),J(r,.42,.36,e),J(r,1.14,.24,e)])})}lt(n,De.front,e,()=>{n.fillStyle=i,We(n,[Lt(-.62,.58,e),Lt(0,.26,e),Lt(.62,.58,e),Lt(.62,.34,e),Lt(0,.12,e),Lt(-.62,.34,e)])}),lt(n,De.rear,e,()=>{n.fillStyle=i,We(n,[vt(.62,.72,e),vt(0,.36,e),vt(-.62,.72,e),vt(-.62,.08,e),vt(.62,.08,e)]),n.fillStyle=s,We(n,[vt(.46,.56,e),vt(0,.28,e),vt(-.46,.56,e),vt(-.46,.46,e),vt(0,.18,e),vt(.46,.46,e)])})}var X1={clean:null,rocketdraft:k1,stripes:F1,hardline:O1,ombre:B1,esports_split:H1,flames:z1,dune_racer:V1,yorebands:G1,shisa:W1,...au};function rc(n,e,t=null){let i=n.getContext("2d");if(!i)return;let s=n.width;i.fillStyle=e.primary,i.fillRect(0,0,s,s),e.decal.startsWith("org:")?ec(i,s,du[e.decal.slice(4)],t,e.car):e.decal.startsWith("club:")?ec(i,s,hu(e.decal,e.club,e.secondary),t,e.car):X1[e.decal]?.(i,s,e.primary,e.secondary);let r=s*.0155,o=(a,l,c)=>{i.strokeStyle=l,i.lineWidth=c,i.beginPath();for(let h=a;h<s*2;h+=r)i.moveTo(h,0),i.lineTo(h+s,s);i.stroke()};o(-s,"rgba(255, 255, 255, 0.055)",Math.max(1.2,s*.0042)),o(-s+r*.5,"rgba(0, 0, 0, 0.04)",Math.max(1,s*.0022)),i.strokeStyle="rgba(0, 0, 0, 0.16)",i.lineWidth=Math.max(1.2,s*.0022),lt(i,De.top,s,()=>{bi(i,[$(-.46,1.05,s),$(-.46,.28,s),$(.46,.28,s),$(.46,1.05,s)])});for(let a of["pos","neg"])lt(i,a==="pos"?De.sidePosX:De.sideNegX,s,()=>{bi(i,[J(a,.31,.56,s),J(a,.31,.16,s)]),bi(i,[J(a,-.32,.58,s),J(a,-.32,.16,s)])})}var pu={shapes:{shield:"M32 4 L56 12 V32 C56 46 46 56 32 60 C18 56 8 46 8 32 V12 Z",hex:"M32 4 L54 17 V47 L32 60 L10 47 V17 Z",circle:"M32 6 A26 26 0 1 1 31.99 6 Z",diamond:"M32 4 L58 32 L32 60 L6 32 Z",wing:"M6 44 C14 20 34 8 58 10 C50 22 46 26 44 34 C36 34 24 38 6 44 Z M14 50 C26 44 36 42 46 40 C42 48 34 54 20 56 Z",bolt:"M36 4 L14 36 H28 L24 60 L50 26 H34 Z",star:"M32 4 L39 24 H60 L43 36 L49 58 L32 45 L15 58 L21 36 L4 24 H25 Z",flame:"M32 4 C40 16 50 22 50 38 A18 18 0 0 1 14 38 C14 28 20 24 22 16 C26 22 28 24 32 24 C30 16 30 10 32 4 Z",orbit:"M32 6 A26 26 0 1 1 31.99 6 Z M32 18 A14 14 0 1 0 32.01 18 Z",blade:"M20 4 L44 4 L54 32 L44 60 L20 60 L10 32 Z",crown:"M8 22 L20 32 L32 12 L44 32 L56 22 L52 48 H12 Z",wave:"M6 40 C14 28 22 28 30 36 C38 44 46 44 58 32 L58 48 C46 58 34 58 26 50 C18 42 12 44 6 52 Z",badge:"M14 6 H50 A6 6 0 0 1 56 12 V36 C56 49 46 57 32 60 C18 57 8 49 8 36 V12 A6 6 0 0 1 14 6 Z",banner:"M14 4 H50 V54 L32 45 L14 54 Z",heater:"M8 6 H56 V22 C56 40 46 53 32 60 C18 53 8 40 8 22 Z",notch:"M8 6 H22 L26 11 H38 L42 6 H56 V30 C56 46 45 56 32 60 C19 56 8 46 8 30 Z",squircle:"M32 5 C52 5 59 12 59 32 C59 52 52 59 32 59 C12 59 5 52 5 32 C5 12 12 5 32 5 Z",octagon:"M22 5 H42 L59 22 V42 L42 59 H22 L5 42 V22 Z",pentagon:"M32 4 L59 24 L49 59 H15 L5 24 Z",arch:"M8 59 V30 A24 24 0 0 1 56 30 V59 Z",triangular:"M5 7 H59 V20 L32 60 L5 20 Z",roundshield:"M9 12 Q32 0 55 12 V34 C55 49 45 59 32 60 C19 59 9 49 9 34 Z",tapered:"M12 5 H52 L49 33 Q46 52 32 61 Q18 52 15 33 Z",diamondshield:"M17 5 H47 L58 20 L50 44 L32 60 L14 44 L6 20 Z",laurel:"M10 7 Q20 11 32 5 Q44 11 54 7 L57 20 L53 29 L55 39 Q49 54 32 60 Q15 54 9 39 L11 29 L7 20 Z"},accents:{shield:"M32 10 L50 16 V31 C50 42 42 50 32 53 V10 Z",hex:"M32 10 L48 20 V44 L32 53 Z",circle:"M32 12 A20 20 0 0 1 52 32 L32 32 Z",diamond:"M32 12 L52 32 L32 52 Z",wing:"M24 30 C32 20 42 16 52 14 C46 22 44 26 42 32 C36 32 30 32 24 30 Z",bolt:"M33 10 L22 32 H30 L28 46 L41 28 H32 Z",star:"M32 14 L37 27 H50 L39 35 L43 49 L32 41 Z",flame:"M32 16 C36 24 42 28 42 38 A10 10 0 0 1 32 48 Z",orbit:"M46 14 A6 6 0 1 1 45.9 14 Z",blade:"M24 10 L40 10 L47 32 L40 54 L32 54 L40 32 Z",crown:"M32 20 L40 34 L48 27 L45 44 H32 Z",wave:"M6 48 C14 40 20 40 26 46 C34 52 44 52 58 42 L58 48 C46 58 34 58 26 50 C18 42 12 44 6 52 Z",badge:"M32 12 L50 12 V36 C50 46 43 52 32 55 Z",banner:"M32 10 L44 10 V45 L32 40 Z",heater:"M32 12 L50 12 V23 C50 37 43 48 32 54 Z",notch:"M32 15 H39 L42 12 H50 V30 C50 42 43 50 32 54 Z",squircle:"M32 11 C47 11 53 17 53 32 C53 47 47 53 32 53 Z",octagon:"M32 11 H40 L53 24 V40 L40 53 H32 Z",pentagon:"M32 11 L52 26 L45 53 H32 Z",arch:"M32 12 A18 18 0 0 1 50 30 V53 H32 Z",triangular:"M32 13 H52 V19 L32 49 Z",roundshield:"M32 11 Q43 11 49 16 V34 Q49 48 32 54 Z",tapered:"M32 11 H45 L43 32 Q41 46 32 53 Z",diamondshield:"M32 11 H44 L51 21 L45 41 L32 52 Z",laurel:"M32 12 Q42 17 49 14 L50 21 L47 29 L49 38 Q44 48 32 54 Z"},symbols:{"maltese-cross":["M23 17L32 22L41 17L37 29L49 25L44 34L49 43L37 39L41 51L32 46L23 51L27 39L15 43L20 34L15 25L27 29Z"],rocket:["M32 16.5 C36.6 20.8 38.6 26.2 38.6 32.4 L38.6 41 L25.4 41 L25.4 32.4 C25.4 26.2 27.4 20.8 32 16.5 Z M32 25.2 A3.4 3.4 0 1 1 31.99 25.2 Z M25.4 33.5 L18.6 44.5 L25.4 42.7 Z M38.6 33.5 L45.4 44.5 L38.6 42.7 Z M28.6 43.2 L32 49.5 L35.4 43.2 L32 45.1 Z"],wolf:["M18 17 L28 23 L36 23 L46 17 L43 36 L38 46 L32 51 L26 46 L21 36 Z M23 28 L29 31 L25 34 Z M41 28 L35 31 L39 34 Z M28 39 L36 39 L32 44 Z"],dragon:["M23.5 18.5 C29.8 18.7 34.2 21.8 36.2 26.2 L46.5 30.2 L38.2 32.6 L45 39.2 L35 36.8 L31.6 45.5 L28.8 37.8 L20.5 41 C19.6 35 21 29.8 25 27 C26.2 23.8 25.4 20.8 23.5 18.5 Z M31.2 27.6 L35.4 29.2 L31.6 31.4 Z"],phoenix:["M16 19.5 C24 22.5 29.2 29.5 30.2 40.5 C25 37.2 20.4 33 18.3 27.2 C17.2 24.4 16.3 22 16 19.5 Z M48 19.5 C40 22.5 34.8 29.5 33.8 40.5 C39 37.2 43.6 33 45.7 27.2 C46.8 24.4 47.7 22 48 19.5 Z M32 17.6 A3 3 0 1 1 31.99 17.6 Z","M32 23.5 C34.6 27.8 35.8 32 35.8 36.6 C35.8 41.6 34.4 45.4 32 49.5 C29.6 45.4 28.2 41.6 28.2 36.6 C28.2 32 29.4 27.8 32 23.5 Z"],blade:["M32 15 L35.4 21 L35.4 40.5 L28.6 40.5 L28.6 21 Z M23.4 40.5 L40.6 40.5 L40.6 43.6 L23.4 43.6 Z M30.2 43.6 L33.8 43.6 L33.8 47 L30.2 47 Z","M32 46.4 A2.2 2.2 0 1 1 31.99 46.4 Z"],crown:["M19.5 23 L26.5 31.5 L32 21.5 L37.5 31.5 L44.5 23 L42.4 39.5 L21.6 39.5 Z M21.6 41.7 L42.4 41.7 L42.4 45 L21.6 45 Z"],star:["M32 18.5 L35.4 28.3 L45.8 28.5 L37.5 34.8 L40.5 44.7 L32 38.8 L23.5 44.7 L26.5 34.8 L18.2 28.5 L28.6 28.3 Z"],bolt:["M35.5 15.5 L21.5 35.5 L29.7 35.5 L27 49.5 L42.5 28.8 L33.7 28.8 Z"],flame:["M32 16.5 C36.4 22.4 41.2 26.4 41.2 34.4 A9.2 9.2 0 0 1 22.8 34.4 C22.8 29.2 25.6 26 27.2 21.4 C29 24.6 30.4 26 32.4 26.6 C31.2 22.8 31.2 19.6 32 16.5 Z M32 30 C34 33 36 34.5 36 37.6 A4 4 0 0 1 28 37.6 C28 34.8 30.4 33.2 32 30 Z"],wave:["M17.5 42.5 C17.5 30.5 25.5 22.5 38 22.5 C34 25.6 32.2 28.8 32.8 32.8 C36.4 29.2 42.6 30 45.8 34 C41.6 33.4 38.8 35 37.6 38.8 C35 45.6 26.6 48.4 17.5 42.5 Z"],gear:["M29.1 18.3 L34.9 18.3 L35.2 22.7 L37.1 23.5 L40.4 20.6 L44.4 24.6 L41.5 27.9 L42.3 29.8 L46.7 30.1 L46.7 35.9 L42.3 36.2 L41.5 38.1 L44.4 41.4 L40.4 45.4 L37.1 42.5 L35.2 43.3 L34.9 47.7 L29.1 47.7 L28.8 43.3 L26.9 42.5 L23.6 45.4 L19.6 41.4 L22.5 38.1 L21.7 36.2 L17.3 35.9 L17.3 30.1 L21.7 29.8 L22.5 27.9 L19.6 24.6 L23.6 20.6 L26.9 23.5 L28.8 22.7 Z M32 28.4 A4.6 4.6 0 1 1 31.99 28.4 Z"],falcon:["M23.5 21 C33 17.5 41.5 21.5 44 29 L47.5 32.5 L43.2 33.6 C43.6 39.4 39.8 44.8 32.5 47.5 C35.2 43.2 35.8 39.4 33.6 36.2 C26.8 35.8 22.8 31.2 23.5 21 Z M34.6 24.4 A2 2 0 1 1 34.59 24.4 Z"],orb:["M32 22.5 A10.5 10.5 0 1 1 31.99 22.5 Z","M49.1 27.4 A18 6.2 -18 1 1 14.9 38.6 A18 6.2 -18 1 1 49.1 27.4 Z M45.9 28.5 A14.6 3.4 -18 1 1 18.1 37.5 A14.6 3.4 -18 1 1 45.9 28.5 Z"],arrow:["M32 15.5 L45 31 L37.6 31 L37.6 47 L26.4 47 L26.4 31 L19 31 Z"],lion:["M32 18.5 C36 18.5 38.2 20.6 41.6 21.2 C43.2 24.2 46.6 25.2 46.8 28.8 C48.8 31.4 48.8 36.6 46.8 39.2 C46.6 42.8 43.2 43.8 41.6 46.8 C38.2 47.4 36 49.5 32 49.5 C28 49.5 25.8 47.4 22.4 46.8 C20.8 43.8 17.4 42.8 17.2 39.2 C15.2 36.6 15.2 31.4 17.2 28.8 C17.4 25.2 20.8 24.2 22.4 21.2 C25.8 20.6 28 18.5 32 18.5 Z M32 25.5 A8.5 8.5 0 1 0 32.01 25.5 Z","M28.9 31 A1.9 1.9 0 1 1 28.89 31 Z M37 31 A1.9 1.9 0 1 1 36.99 31 Z M32 34.8 L28.4 38.2 C29.6 40.6 34.4 40.6 35.6 38.2 Z"],comet:["M38.2 31 A7.2 7.2 0 1 1 38.19 31 Z","M31.8 33.8 L14.5 22 L27.9 37.2 Z M35 29.8 L22.5 13.8 L31.7 32 Z M42.2 30 L38.8 14.5 L37.5 30.3 Z"],anchor:["M32 13.4 A4.6 4.6 0 1 1 31.99 13.4 Z M32 15.8 A2.2 2.2 0 1 0 32.01 15.8 Z","M30.4 22.4 L33.6 22.4 L33.6 44.5 L30.4 44.5 Z M24 26.8 L40 26.8 L40 29.8 L24 29.8 Z","M32 49.5 C24.6 49 19.6 44.6 18 37.6 L23 40.6 L22.2 34.8 C24.9 40 27.7 43 30.4 43.9 L33.6 43.9 C36.3 43 39.1 40 41.8 34.8 L41 40.6 L46 37.6 C44.4 44.6 39.4 49 32 49.5 Z"],car:["M11 39.5 C11 36.6 12.8 34.6 15.6 33.8 L23.4 28.2 C25.2 26.9 27.3 26.3 29.6 26.3 L38.4 26.3 C40.8 26.3 42.8 27.3 44.3 29.1 L47.2 32.6 L51.6 33.4 C54.2 33.9 55.8 35.9 55.8 38.4 L55.8 41 L11 41 Z M26.6 31.6 L30.6 28.8 L37.6 28.8 L40.6 32.4 Z","M21 36.4 A5.6 5.6 0 1 1 20.99 36.4 Z M21 39.8 A2.2 2.2 0 1 0 21.01 39.8 Z M46.4 36.4 A5.6 5.6 0 1 1 46.39 36.4 Z M46.4 39.8 A2.2 2.2 0 1 0 46.41 39.8 Z"],ball:["M32 20.5 A13.5 13.5 0 1 1 31.99 20.5 Z M32 23.2 A10.8 10.8 0 1 0 32.01 23.2 Z","M32 28.6 L37.2 32.4 L35.2 38.5 L28.8 38.5 L26.8 32.4 Z M31 23.2 H33 V29.3 H31 Z M36.7 31.5 L42.6 29.7 L43.2 31.6 L37.3 33.4 Z M34.9 37.5 L38.6 42.5 L37 43.7 L33.3 38.7 Z M29.1 37.5 L30.7 38.7 L27 43.7 L25.4 42.5 Z M27.3 31.5 L26.7 33.4 L20.8 31.6 L21.4 29.7 Z"],wheel:["M32 20.5 A13.5 13.5 0 1 1 31.99 20.5 Z M32 23.6 A10.4 10.4 0 1 0 32.01 23.6 Z","M22 32.6 H42 V35.4 H22 Z M35.79 43.36 L37.21 41.96 L28.21 24.64 L26.79 26.04 Z M25.79 41.96 L28.21 43.36 L38.21 26.04 L35.79 24.64 Z","M32 29.6 A4.4 4.4 0 1 1 31.99 29.6 Z"],trophy:["M23 18.5 H41 V27 C41 33 37.2 37 32 37 C26.8 37 23 33 23 27 Z M23 20.6 H19.2 C17 20.6 15.8 22.2 15.8 24.4 C15.8 27.9 18.9 30.2 23.2 30.6 V28 C20.4 27.6 18.6 26.4 18.6 24.6 C18.6 23.8 19 23.4 19.8 23.4 H23 Z M41 20.6 H44.8 C47 20.6 48.2 22.2 48.2 24.4 C48.2 27.9 45.1 30.2 40.8 30.6 V28 C43.6 27.6 45.4 26.4 45.4 24.6 C45.4 23.8 45 23.4 44.2 23.4 H41 Z","M30 36.4 H34 V43 H30 Z M23.5 43 H40.5 V47.6 H23.5 Z"],wings:["M30.6 30.2 C25.2 22.6 17.2 20.4 10.6 22 C13.6 23.8 14.8 25.8 15 27.8 C12.2 28.4 10.2 30 9.2 32.2 C13 32 15.2 33 16.4 34.4 C14.4 35.6 13.2 37.2 13.2 39.4 C19.2 37.4 26 36.4 30.6 38.4 Z M33.4 30.2 C38.8 22.6 46.8 20.4 53.4 22 C50.4 23.8 49.2 25.8 49 27.8 C51.8 28.4 53.8 30 54.8 32.2 C51 32 48.8 33 47.6 34.4 C49.6 35.6 50.8 37.2 50.8 39.4 C44.8 37.4 38 36.4 33.4 38.4 Z","M32 26.6 L35.2 33.4 L32 41.2 L28.8 33.4 Z"],peak:["M11.5 46.5 L25.5 25 L31.5 33 L38.5 21.5 L52.5 46.5 Z M38.5 21.5 L43 29 L40.2 27.6 L38 30.4 L35.6 28.2 L34.2 29 Z"],gem:["M21 26.5 L27 19 H37 L43 26.5 L32 47.5 Z M22.6 26.2 H41.4 L40.4 28 H23.6 Z M30 30 H34 L32 41 Z"],chevrons:["M20 26.5 L32 17.5 L44 26.5 V31.5 L32 22.5 L20 31.5 Z M20 35.5 L32 26.5 L44 35.5 V40.5 L32 31.5 L20 40.5 Z M20 44.5 L32 35.5 L44 44.5 V49.5 L32 40.5 L20 49.5 Z"],bull:["M21 25 C14 25 12 19 13 14 L20 19 L25 20 L32 18 L39 20 L44 19 L51 14 C52 19 50 25 43 25 L43 36 L38 46 L26 46 L21 36 Z M24 29 L29 31 L25 33 Z M40 29 L35 31 L39 33 Z M28 39 H36 V42 H28 Z"],jaguar:["M17 26 L18 17 L27 22 L32 20 L37 22 L46 17 L47 26 L45 37 L38 46 L32 49 L26 46 L19 37 Z M22 29 L29 31 L25 34 Z M42 29 L35 31 L39 34 Z M28 37 H36 L32 41 Z M25 42 L32 44 L39 42 L36 47 H28 Z","M23 24 L25 25 L24 27 L22 26 Z M39 24 L41 25 L40 27 L38 26 Z"],sunburst:["M32 13 L35 22 L41 17 L41 27 L50 26 L44 34 L51 40 L41 42 L42 51 L34 46 L28 54 L26 44 L17 47 L20 38 L12 34 L21 30 L17 22 L27 24 Z M32 27 A7 7 0 1 0 32.01 27 Z"],trident:["M32 13.5 L36.2 20.5 L33.6 20.5 L33.6 32 L30.4 32 L30.4 20.5 L27.8 20.5 Z M22.5 17.5 L26.3 23.8 L24.1 23.8 L24.1 32 L20.9 32 L20.9 23.8 L18.7 23.8 Z M41.5 17.5 L45.3 23.8 L43.1 23.8 L43.1 32 L39.9 32 L39.9 23.8 L37.7 23.8 Z M20.9 32 L43.1 32 L43.1 35 L20.9 35 Z M30.4 35 L33.6 35 L33.6 49.5 L30.4 49.5 Z"]},fit:{shield:{s:.82,cx:32,cy:31.5},hex:{s:.85,cx:32,cy:32.5},circle:{s:.8,cx:32,cy:32.5},diamond:{s:.76,cx:32,cy:32.5},wing:{s:.6,cx:31,cy:31},bolt:{s:.6,cx:32,cy:32},star:{s:.56,cx:32,cy:33.5},flame:{s:.66,cx:32,cy:38},orbit:{s:.6,cx:32,cy:32.5},blade:{s:.8,cx:32,cy:32.5},crown:{s:.62,cx:32,cy:34.5},wave:{s:.6,cx:32,cy:42},badge:{s:.82,cx:32,cy:31.5},banner:{s:.7,cx:32,cy:28.5},heater:{s:.8,cx:32,cy:29.5},notch:{s:.78,cx:32,cy:32.5},squircle:{s:.86,cx:32,cy:32.5},octagon:{s:.84,cx:32,cy:32.5},pentagon:{s:.78,cx:32,cy:35},arch:{s:.82,cx:32,cy:35},triangular:{s:.66,cx:32,cy:28},roundshield:{s:.82,cx:32,cy:32},tapered:{s:.73,cx:32,cy:29},diamondshield:{s:.77,cx:32,cy:30},laurel:{s:.79,cx:32,cy:32}},patterns:{stripes:"M24 -20 L-20 24 L-20 38 L38 -20 Z M50 -20 L-20 50 L-20 64 L64 -20 Z M76 -20 L-20 76 L-20 90 L90 -20 Z",split:"M-2 66 L66 -2 L66 66 Z",chevron:"M-4 34 L32 16 L68 34 L68 45 L32 27 L-4 45 Z M-4 56 L32 38 L68 56 L68 67 L32 49 L-4 67 Z",rays:"M32 32 L-38 32 L-17.5 -17.5 Z M32 32 L32 -38 L81.5 -17.5 Z M32 32 L102 32 L81.5 81.5 Z M32 32 L32 102 L-17.5 81.5 Z",ring:"M32 11 A21 21 0 1 1 31.99 11 Z M32 18 A14 14 0 1 1 31.99 18 Z",sash:"M64 -12 L76 0 L0 76 L-12 64 Z",quarters:"M-2 -2 H32 V32 H-2 Z M32 32 H66 V66 H32 Z",hoops:"M-2 13 H66 V21 H-2 Z M-2 29 H66 V37 H-2 Z M-2 45 H66 V53 H-2 Z",halves:"M32 -2 H66 V66 H32 Z",cross:"M27 -2 H37 V66 H27 Z M-2 27 H66 V37 H-2 Z",border:"","club-hoops":"M-2 10 H66 V20 H-2 Z M-2 30 H66 V40 H-2 Z M-2 50 H66 V60 H-2 Z","club-stripes":"M8 -2 H16 V66 H8 Z M24 -2 H32 V66 H24 Z M40 -2 H48 V66 H40 Z M56 -2 H64 V66 H56 Z",tricolor:"M42 -2 H66 V66 H42 Z",yoke:"M32 21 H66 V66 H32 Z","club-ring":"M-2 22 Q32 39 66 22 V34 Q32 51 -2 34 Z"}};var{shapes:gu,accents:Z1,symbols:vu,fit:Y1,patterns:yu}=pu,$1="#f5f7fa";function J1(n){let e=parseInt(n.slice(1),16),t=i=>i/255<=.04045?i/255/12.92:((i/255+.055)/1.055)**2.4;return .2126*t(e>>16&255)+.7152*t(e>>8&255)+.0722*t(e&255)}var mu=n=>J1(n)>=.16?"#05080f":"#f5f8ff";function xu(n=""){let[e,t,i,s,r]=n.split(":"),o=(a,l)=>l&&Object.hasOwn(a,l)?l:void 0;return{shape:o(gu,e)??"shield",symbol:o(vu,t),pattern:o(yu,i),layout:s,ink:r}}function _u(n,e,t,i,s,r){n.save(),n.translate(t,i),n.scale(s,s),n.translate(-32,-34),n.fillStyle=r;for(let o of vu[e])n.fill(new Path2D(o),"evenodd");n.restore()}function bu(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");i.scale(n/64,n/64);let{shape:s,symbol:r,pattern:o,layout:a,ink:l}=xu(e.crest),{primary:c,secondary:h}=e.colors,f=e.colors.tertiary??$1,u=new Path2D(gu[s]),d=Y1[s],m=a==="band",v=a==="stacked"&&!!r;i.fillStyle=c,i.fill(u);let g=_=>{i.save(),i.translate(32,32),i.scale(.88,.88),i.translate(-32,-32),i.clip(u),i.translate(32,32),i.scale(1/.88,1/.88),i.translate(-32,-32),_(),i.restore()};o?g(()=>{o==="border"?(i.strokeStyle=h,i.lineWidth=7,i.stroke(u)):(i.fillStyle=h,i.fill(new Path2D(yu[o]),"evenodd")),i.fillStyle=f,o==="tricolor"&&i.fillRect(22,-2,20,68),o==="yoke"&&i.fillRect(-2,-2,68,23)}):!r&&!m&&(i.globalAlpha=.55,i.fillStyle=h,i.fill(new Path2D(Z1[s])),i.globalAlpha=1);let p=d.cy+(r?8:-6);m&&(g(()=>{i.fillStyle=h,i.fillRect(-2,p,68,13)}),Hi(i,e.tag,32,p+6.5,7.5,mu(h)));let b=v||m&&!!r;if(r){if(_u(i,r,d.cx,b?d.cy-8:d.cy,b?d.s*.82:d.s,l==="tertiary"?f:l==="primary"?c:h),v){let _=Math.min(52,d.cy+17)-9;i.fillStyle="#05080f",i.fillRect(e.tag.length>3?18:21,_,e.tag.length>3?28:22,12),Hi(i,e.tag,32,_+6,6.5,"#f5f8ff")}}else if(!m){let _=o==="tricolor"?f:o==="club-ring"||o==="club-stripes"?h:c;Hi(i,e.tag,32,32,e.tag.length>3?9:11,mu(_))}return i.strokeStyle="rgba(255,255,255,0.28)",i.lineWidth=2,i.stroke(u),t}function Mu(n,e,t){let i=document.createElement("canvas");i.width=i.height=n;let s=i.getContext("2d"),{symbol:r}=xu(e.crest);return r?_u(s,r,n/2,n/2+n*.02,n/42,t):Hi(s,e.tag,n/2,n/2,n*1.35/Math.max(2,e.tag.length),t),i}var K1={"complexity-gaming":"complexity-gaming@2019"},j1={"ninjas-in-pyjamas":[0,0,1,.61],"endpoint-cex":[0,0,1,.835],"team-secret":[0,0,1,.63],elevate:[0,0,1,.52],"flipsid3-tactics":[0,0,1,.68],ibuypower:[0,0,1,.61],"psg-esports":[0,0,1,.87],"all-gamers-global":[0,0,1,.885],"twisted-minds":[0,.12,1,.68]};function Su(n,e=t=>Ql(n,t)){let t=document.createElement("canvas");t.width=t.height=16;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0,16,16);let{data:s}=i.getImageData(0,0,16,16),[r,o]=[0,0];for(let h=0;h<s.length;h+=4)r+=(s[h]*.3+s[h+1]*.59+s[h+2]*.11)/255*s[h+3],o+=s[h+3];let a=h=>{let f=new Map;return u=>{let d=f.get(u)??h(u);return f.set(u,d),d}},[l,c]=[a(e),a(h=>Ql(n,h))];return{light:o?r/o:1,get:h=>h?l(h):n,outline:c}}var To=class{constructor(e,t){se(this,"url",e);se(this,"onLoad",t);se(this,"orgs",new Map);se(this,"crest",null);se(this,"dead",!1);se(this,"waiting",[])}org(e){let t=this.orgs.get(e);if(t!==void 0)return t==="coming"?null:t;let i=this.url(K1[e]??e);if(this.orgs.set(e,i?"coming":null),i){let s=new Image;s.crossOrigin="anonymous";let r=o=>{if(!this.dead){this.orgs.set(e,o),this.onLoad();for(let a of this.waiting.splice(0))a()}};s.onload=()=>{try{r(Su(ar(s,j1[e])))}catch{r(null)}},s.onerror=()=>r(null),s.src=i}return null}club(e){if(e.org)return this.org(e.org);let t=JSON.stringify(e);return this.crest?.key!==t&&(this.crest={key:t,art:Su(ar(bu(512,e)),i=>ar(Mu(512,e,i)))}),this.crest.art}of({decal:e,club:t}){return e.startsWith("org:")?this.org(e.slice(4)):e.startsWith("club:")&&t?this.club(t):null}coming(e){this.of(e);let t=e.decal.startsWith("org:")?e.decal.slice(4):e.decal.startsWith("club:")?e.club?.org:void 0;return!!t&&this.orgs.get(t)==="coming"}async settled(e){for(;!this.dead&&this.coming(e);)await new Promise(t=>this.waiting.push(t))}dispose(){this.dead=!0;for(let e of this.waiting.splice(0))e()}};var cc=16,oc=5,ac=[1,.85,.7],Q1=90,Eu=240;qe.tonemapping_pars_fragment=qe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float x = min( color.r, min( color.g, color.b ) ); return color - ( x < 0.08 ? x - 6.25 * x * x : 0.04 ); }");var e2=`
uniform float uPart; // how much of the source was drawn
varying vec2 vUv;
void main() { vUv = uv * uPart; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,wu=`
vec3 light(vec3 c) {
  c = max(vec3(0.0), c);
  c = mix(c, 1.0 + 0.9 * (1.0 - exp((1.0 - c) / 0.9)), step(1.0, c));
  return mix(pow((c + 0.055) / 1.055, vec3(2.4)), c / 12.92, step(c, vec3(0.04045)));
}
`,t2=`
uniform sampler2D tSrc;
varying vec2 vUv;
void main() { vec4 c = texture2D(tSrc, vUv); gl_FragColor = vec4(clamp(c.rgb, 0.0, 3.0), c.a); }
`,n2=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
${wu}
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
`,i2=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 o = uTexel * 0.5;
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0 + texture2D(tSrc, vUv - o).rgb + texture2D(tSrc, vUv + o).rgb;
  c += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb;
  gl_FragColor = vec4(c / 8.0, 1.0);
}
`,s2=`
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
`,r2=`
uniform sampler2D tSrc, tBloom;
uniform float uBloom, uVignette, uSharp, uPart, uClear;
uniform vec2 uTexel;
uniform vec2 uAspect;
varying vec2 vUv;
${wu}
// The player's colours pass untouched up to 0.8; a long shoulder takes a lamp from there to white.
vec3 film(vec3 x) { return mix(x, 1.0 - 0.2 * exp((0.8 - x) / 0.2), step(0.8, x)); }
void main() {
  vec2 at = min(vUv, uPart - uTexel * 0.5), screen = vUv / uPart;
  vec4 px = texture2D(tSrc, at);
  vec3 e = px.rgb;
  if (uSharp > 0.0) {
    // Gives back what averaging or enlarging softened, never past the neighbours' range: no halos.
    vec3 n = texture2D(tSrc, at + vec2(0.0, uTexel.y)).rgb, s = texture2D(tSrc, at - vec2(0.0, uTexel.y)).rgb;
    vec3 r = texture2D(tSrc, at + vec2(uTexel.x, 0.0)).rgb, l = texture2D(tSrc, at - vec2(uTexel.x, 0.0)).rgb;
    vec3 lo = min(e, min(min(n, s), min(r, l))), hi = max(e, max(max(n, s), max(r, l)));
    e = clamp(e + (e * 4.0 - n - s - r - l) * uSharp, lo, hi);
  }
  float a = 1.0;
  if (uClear > 0.5) {
    // Nothing behind: the colours come multiplied by their cover, and light that covers nothing (a flame) covers by how bright it is.
    a = clamp(max(px.a, max(e.r, max(e.g, e.b))), 0.0, 1.0);
    e /= max(a, 1e-3);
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
  gl_FragColor = vec4(clamp(c, 0.0, 1.0) * a, a);
}
`,Tu=(n,e)=>{let t=1,i=0;for(let s=n;s>0;s=Math.floor(s/e))i+=(t/=e)*(s%e);return i-.5};function lc(n,e,t=!1){let i=new rn(1,1,{type:n,samples:e,colorSpace:Ht,generateMipmaps:t,magFilter:un,minFilter:t?bn:un});return i.isXRRenderTarget=!0,i}var wo=class{constructor(e,t=!1){se(this,"gl",e);se(this,"bare",t);se(this,"type");se(this,"target");se(this,"small");se(this,"sum");se(this,"mips");se(this,"average");se(this,"bright");se(this,"down");se(this,"up");se(this,"finish");se(this,"quad");se(this,"scene",new Hn);se(this,"cam",new bs(-1,1,1,-1,0,1));se(this,"aspect",new ye(1,1));se(this,"w",1);se(this,"h",1);se(this,"tier",0);se(this,"late",0);se(this,"fine",0);se(this,"patience",Eu);this.type=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float")?Oi:Tn;let i=e.getPixelRatio()>1.5?2:4;this.target=lc(this.type,i),this.small=lc(this.type,4);let s=()=>new rn(1,1,{type:this.type,depthBuffer:!1});this.sum=s(),this.mips=Array.from({length:oc},s);let r=(o,a={},l={blending:mn})=>new yt({vertexShader:e2,fragmentShader:o,uniforms:{tSrc:{value:null},uTexel:{value:new ye},uPart:{value:1},...a},depthTest:!1,depthWrite:!1,...l});this.average=r(t2,{},{transparent:!0,blending:Cn,blendSrc:Il,blendDst:Dl}),this.bright=r(n2),this.down=r(i2),this.up=r(s2,{},{transparent:!0,blending:fs}),this.finish=r(r2,{tBloom:{value:this.mips[0].texture},uBloom:{value:0},uVignette:{value:0},uSharp:{value:0},uClear:{value:0},uAspect:{value:this.aspect}}),this.quad=new it(new Jt(2,2),this.finish),this.quad.frustumCulled=!1,this.scene.add(this.quad)}setSize(e,t){this.w=e,this.h=t,this.target.setSize(e,t),this.sum.setSize(e,t),this.mips.forEach((s,r)=>s.setSize(Math.max(1,e>>r+1),Math.max(1,t>>r+1)));let i=e/t;this.aspect.set(Math.min(1,i),Math.min(1,1/i)).multiplyScalar(1.12)}get scale(){return ac[this.tier]}pace(e){let t=e>28;this.late=Math.max(0,this.late+(t?1:-1)),this.fine=t?0:this.fine+1,this.late>Q1&&this.tier<ac.length-1?(this.tier++,this.late=this.fine=0,this.patience=Math.min(this.patience*2,Eu*16)):this.tier>0&&this.fine>this.patience&&(this.tier--,this.late=this.fine=0)}jitter(e,t){e.updateProjectionMatrix(),t&&(e.projectionMatrix.elements[8]+=2*Tu(t,2)/this.target.width,e.projectionMatrix.elements[9]+=2*Tu(t,3)/this.target.height,e.projectionMatrixInverse.copy(e.projectionMatrix).invert())}pass(e,t,i,s=1){e.uniforms.uPart.value=s,e.uniforms.tSrc.value=t.texture,e.uniforms.uTexel.value.set(1/t.width,1/t.height),this.quad.material=e,this.gl.setRenderTarget(i),this.gl.render(this.scene,this.cam)}render(e,t,i){let{gl:s,target:r,mips:o}=this,a=i?1:ac[this.tier];if(r.viewport.set(0,0,Math.round(this.w*a),Math.round(this.h*a)),s.setRenderTarget(r),s.clear(),s.render(e,t),i&&(this.average.blendAlpha=1/i,this.pass(this.average,r,this.sum)),!this.bare){this.pass(this.bright,r,o[0],a);for(let l=1;l<oc;l++)this.pass(this.down,o[l-1],o[l]);for(let l=oc-1;l>0;l--)this.pass(this.up,o[l],o[l-1])}this.finish.uniforms.uBloom.value=this.bare?0:.07,this.finish.uniforms.uVignette.value=this.bare?0:.22,this.finish.uniforms.uClear.value=this.bare?1:0,this.finish.uniforms.uSharp.value=i?.1:a<1?.16:0,this.pass(this.finish,i?this.sum:r,null,a)}thumb(e,t,i,s,r){let{gl:o,small:a}=this;(a.width!==i||a.height!==s)&&a.setSize(i,s),o.setRenderTarget(a),o.clear(),o.render(e,t),this.finish.uniforms.uBloom.value=0,this.finish.uniforms.uVignette.value=0,this.finish.uniforms.uSharp.value=0,this.finish.uniforms.uClear.value=r?1:0,this.pass(this.finish,a,null)}dispose(){for(let e of[this.target,this.small,this.sum,...this.mips])e.dispose();for(let e of[this.average,this.bright,this.down,this.up,this.finish])e.dispose();this.quad.geometry.dispose()}},Ao=class{constructor(e,t){se(this,"gl",e);se(this,"target");se(this,"matrix",new gt);se(this,"cam",new Ut);se(this,"look",new A);this.target=lc(t,0,!0)}setSize(e,t){this.target.setSize(Math.max(1,Math.round(e*.7)),Math.max(1,Math.round(t*.7)))}render(e,t){let{cam:i,look:s,gl:r}=this;t.updateMatrixWorld(),t.getWorldDirection(s).add(t.position),i.position.copy(t.position),i.position.y*=-1,s.y*=-1,i.up.set(0,-1,0),i.lookAt(s),i.updateMatrixWorld(),i.projectionMatrix.copy(t.projectionMatrix),i.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse),r.setRenderTarget(this.target),r.clear(),r.render(e,i)}dispose(){this.target.dispose()}};var lr=16,Ds={z:6.6,w:5.4,h:2.7,depth:1.3},hc=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,o2=`
#include <packing>
uniform float uScroll, uDrive, uMirror, uTurn, uSpin;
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
// How much the car keeps off the floor: a soft box under it, turned with it, and the key light's shadow.
float under(vec2 p) {
  vec2 t = vec2(p.x * cos(uSpin) - p.y * sin(uSpin), p.x * sin(uSpin) + p.y * cos(uSpin));
  vec2 q = abs(t) - uCar + 0.22;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.22;
}
#ifdef BARE
void main() {
  float shade = 1.0 - smoothstep(-0.42, 0.34, under(vW.xz));
  gl_FragColor = vec4(vec3(0.0), 1.0 - (1.0 - 0.6 * shade) * (1.0 - 0.3 * shadow()));
}
#else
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
  float d = under(p);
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
#endif
`,a2=`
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
`,l2=`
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
`,Ro=class{constructor(e=!1){se(this,"back",new Ft);se(this,"floor");se(this,"goal",new Ft);se(this,"u",{uScroll:{value:0},uDrive:{value:0},uMirror:{value:1},uTurn:{value:0},uSpin:{value:0},tMirror:{value:null},uMirrorAt:{value:new gt},tShadow:{value:null},uShadowAt:{value:new gt},uCar:{value:new ye(.55,1.05)},uGlowA:{value:new ft(0,0,0,1)},uGlowB:{value:new ft(0,0,0,3.4)},uAtA:{value:new A(0,0,-1.6)},uAtB:{value:new A(0,1.2,Ds.z)},uShow:{value:0},uTeam:{value:new Ie}});se(this,"posts");let t=new it(new Ts(lr,lr,8,64,1,!0).translate(0,4,0),new yt({vertexShader:hc,fragmentShader:a2,uniforms:this.u,side:Xt}));this.back.add(t);let i=new kn(.09,.05,4.4),s=new gn({color:new Ie(14674171).multiplyScalar(3),toneMapped:!1});for(let u of[-2.6,0,2.6]){let d=new it(i,s);d.position.set(u,4.3,0),this.back.add(d)}this.floor=new it(new to(lr,64).rotateX(-Math.PI/2),new yt({vertexShader:hc,fragmentShader:o2,uniforms:this.u,depthWrite:!1,...e?{defines:{BARE:1},transparent:!0}:{}})),this.floor.renderOrder=-10,this.posts=new gn({color:13226982,transparent:!0,opacity:0});let r=(u,d,m,v,g,p)=>{let b=new it(new kn(u,d,m),this.posts);b.position.set(v,g,p),this.goal.add(b)},{w:o,h:a,depth:l,z:c}=Ds;r(.11,a,.11,-o/2,a/2,c),r(.11,a,.11,o/2,a/2,c),r(o+.11,.11,.11,0,a,c);let h=new yt({vertexShader:hc,fragmentShader:l2,uniforms:this.u,transparent:!0,depthWrite:!1,side:Nt,blending:Cn,blendSrc:ei,blendDst:En}),f=new it(new Jt(o,a),h);f.position.set(0,a/2,c+l),this.goal.add(f);for(let u of[-1,1]){let d=new it(new Jt(l,a),h);d.rotation.y=Math.PI/2,d.position.set(u*o/2,a/2,c+l/2),this.goal.add(d)}this.goal.visible=!1}shadowOf(e){this.u.uShadowAt.value=e.shadow.matrix,this.floor.onBeforeRender=()=>{this.u.tShadow.value=e.shadow.map?.texture??null}}setTeam(e){e==="blue"?this.u.uTeam.value.setRGB(.23,.51,.96):this.u.uTeam.value.setRGB(1,.42,.1)}showGoal(e){this.goal.visible=e>.005,this.posts.opacity=e,this.u.uShow.value=e}dispose(){for(let e of[this.back,this.goal,this.floor])e.traverse(t=>{let i=t;i.isMesh&&(i.geometry.dispose(),i.material.dispose())})}};function uc(n){let e=new Hn,t=(u,d)=>new Ie(u).multiplyScalar(d),i=new yi(20,24,12),s=i.getAttribute("position"),r=[],[o,a,l]=[t(1317414,1),t(4871272,1),t(1844276,1.2)];for(let u=0;u<s.count;u++){let d=s.getY(u)/20,m=d<0?a.clone().lerp(o,Math.min(1,-d*4)):a.clone().lerp(l,Math.min(1,d*2.2));r.push(m.r,m.g,m.b)}i.setAttribute("color",new ht(r,3)),e.add(new it(i,new gn({vertexColors:!0,side:Xt})));let c=(u,d,m,v,g,p)=>{let b=new it(new Jt(d,m),new yt({vertexShader:"varying vec2 vP; void main() { vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uC; varying vec2 vP; void main() { vec2 e = 1.0 - smoothstep(0.55, 1.0, abs(vP)); vec2 q = vP * vec2(1.0, 1.6); gl_FragColor = vec4(uC * (0.16 + 0.95 * e.x * e.y + 2.4 * exp(-dot(q, q) * 5.0)), 1.0); }",uniforms:{uC:{value:u}},side:Nt,transparent:!0,blending:fs}));b.position.set(v,g,p),b.lookAt(0,0,0),e.add(b)};for(let u of[-5,0,5])c(t(16777215,u?3.4:2),1.3,15,u,9,.01);c(t(16775407,3.4),13,5,12,3.6,7),c(t(16775407,1.7),13,4,4,3,14),c(t(16777215,2.4),12,5,13,1.8,-6),c(t(15397119,2.6),13,3.4,-13,3,1),c(t(15397119,2.6),13,3,2,2.8,-14);let h=new Ms(n),f=h.fromScene(e,.012).texture;return h.dispose(),e.traverse(u=>{let d=u;d.isMesh&&(d.geometry.dispose(),d.material.dispose())}),f}function fc(n){let e=new ir(16775408,1.7);e.position.set(4.5,6,3.5),e.castShadow=!0,e.shadow.mapSize.setScalar(n),e.shadow.radius=2.5,e.shadow.normalBias=.02,e.shadow.intensity=.85;let t=e.shadow.camera;t.left=t.bottom=-3,t.right=t.top=3,t.near=2,t.far=14;let i=new ir(14477055,.55);i.position.set(-4.5,3.2,-4);let s=new io(16054271,2764864,.75);return[e,i,s]}var Ns=Math.PI/180,pc=28,Us=.5,dc=new A(-.75,.532,2.9),cr=new A(0,1.25,Ds.z+.35),Au={hero:{yaw:38,pitch:11,w:3.3,h:1.95,target:[0,.42,0]},paint:{yaw:38,pitch:14,w:3.2,h:1.9,target:[0,.42,0]},decal:{yaw:58,pitch:24,w:3.2,h:1.95,target:[0,.4,0]},wheels:{yaw:66,pitch:5,w:1.7,h:1,target:[.3,.34,.45]},boost:{yaw:122,pitch:13,w:5.6,h:2.3,target:[0,.55,-1.75]},goal:{yaw:202,pitch:9,w:7.1,h:4.6,target:[0,1.25,3.4]}},c2={yaw:40,pitch:9,w:2.9,h:1.68,target:[0,.3,.08]},Co={turn:26,sway:.5,period:16,wait:2.5},h2={car:{yaw:42,pitch:12,w:2.95,h:1.6,target:[0,.43,0]},finish:{yaw:40,pitch:22,w:1.75,h:1,target:[.1,.46,.5]},decal:{yaw:52,pitch:27,w:2.9,h:1.8,target:[0,.42,.02]},wheels:{yaw:62,pitch:6,w:1.14,h:1.14,target:[0,0,0]},boost:{yaw:118,pitch:12,w:3.6,h:2,target:[0,.55,-1.75]},goal:{yaw:180,pitch:4,w:6.4,h:4.6,target:[0,1.45,Ds.z]}};function Ru(n,e){let t=Math.cos(e.pitch);n.position.set(Math.sin(e.yaw)*t,Math.sin(e.pitch),Math.cos(e.yaw)*t).multiplyScalar(e.dist).add(e.target),n.position.y=Math.max(.12,n.position.y),n.lookAt(e.target)}var Cu=(n,e)=>Math.max(n.h,n.w/e)/(2*Math.tan(pc*Ns/2)),wv=(n,e)=>{let t=e.lite??!1,i=e.bare??!1,s=e.modelUrl??(C=>`/garage/${C}.glb`),r={...e.look},o=e.reducedMotion??!1,a="hero",l=!1,c=new Kr({antialias:!1,alpha:!0,powerPreference:"high-performance"});c.setPixelRatio(Math.min(window.devicePixelRatio||1,e.maxDpr??(t?1.5:2))),c.toneMapping=Ul,c.toneMappingExposure=1.05,c.autoClear=!1,c.info.autoReset=!1,c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1;let h=new wo(c,i),f=t||i?null:new Ao(c,h.type),u=c.domElement;u.style.cssText="display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab;outline:none",n.appendChild(u);let d=new Hn,m=new Hn,v=e.thumbBackground===null;v||(m.background=new Ie(e.thumbBackground??"#0d1322")),d.environment=m.environment=uc(c),d.environmentIntensity=m.environmentIntensity=.9;let g=fc(t?1024:2048);d.add(...g),m.add(...fc(1024));let p=new ro(16777215,0,14,1.8),b=p.clone();d.add(p),m.add(b);let _=new Ro(i);_.shadowOf(g[0]),_.u.uMirror.value=f?1:0,f&&(_.u.tMirror.value=f.target.texture,_.u.uMirrorAt.value=f.matrix);let y=new Ft;d.add(...i?[_.floor]:[_.back,_.floor,_.goal],y);let L=new Ut(pc,1,.1,60),w=new Ut(pc,1,.1,60),R=C=>{let O=document.createElement("canvas");O.width=O.height=C;let j=new jr(O);return j.flipY=!1,j.colorSpace=Ht,j.anisotropy=Math.min(8,c.capabilities.getMaxAnisotropy()),{c:O,t:j}},D=R(t?1024:2048),E=R(512),S=Qh(c),P=new fo(D.t,E.t,S.target.texture),G=!0,k="",X=new To(e.logoUrl??(()=>null),()=>{G=!0,k="",I()}),te=C=>ho(C.decal)?C.car+C.decal+(C.decal.startsWith("club:")?JSON.stringify(C.club):""):C.primary+C.secondary+C.decal,Y=new Map,ie=new Map,Z=new AbortController,ue=C=>{let O=Y.get(C);return O||(O=nu(s(C),Z.signal),Y.set(C,O),O.catch(()=>Y.delete(C))),O},xe=async C=>{let O=await ue(C),j=ie.get(C);return j||ie.set(C,j=new po(O,C,P)),j},Le=C=>{l||e.onError?.(C instanceof Error?C:new Error(String(C)))},Re=null,rt=0,K=!1,oe=Promise.resolve(),Ae=C=>{oe=xe(C).then(O=>{l||r.car!==C||Re===O||(Re&&y.remove(Re.group),Re=O,O.setWheels(r.wheels),O.setPaint(P.paint),y.add(O.group),_.u.uCar.value.copy(O.half),rt=o||i?0:-.9,Ue(),I())}).catch(Le)},ae=new Ft,Ne=!1,He=!1,je=()=>{Ne||(Ne=!0,ue("ball").then(C=>{if(!l){for(let O of C.parts){let j=uo(new it(O.geometry,O.material==="BodyPaint"?P.ball:P.kit(C,"ball",O.material)));j.position.copy(C.at.get(O.node)),j.position.y-=.532,ae.add(j)}I()}}).catch(()=>{Ne=!1,He=!0,I()}))};ae.position.copy(dc),ae.scale.setScalar(0),y.add(ae);let tt=null,ke=10,bt=0,N=0,Et=0,Ve=0,nt=()=>!!tt&&ke<N+tt.tail+.05,Ue=()=>{Re&&(tt&&(d.remove(tt.group),tt.dispose()),tt=Vn.boost(r.boost,_i(r.boost,r.boostColor),Re.vents),d.add(tt.group))},Pe=null,Me=-1,T=0,x=0,B=-1,Q=()=>{Pe&&(d.remove(Pe.group),Pe.dispose()),Pe=Vn.goal(r.goal,r.goalColor,cr),d.add(Pe.group)},q={yaw:0,pitch:0,dist:1,target:new A},V={yaw:0,pitch:0,dist:1,target:new A},Te=1,le=!1,ge=5,ot=()=>i?c2:Au[a],ne=C=>{let O=ot();if(C){for(Te=1,q.pitch=O.pitch*Ns,q.yaw=O.yaw*Ns;q.yaw-V.yaw>Math.PI;)q.yaw-=Math.PI*2;for(;q.yaw-V.yaw<-Math.PI;)q.yaw+=Math.PI*2}q.dist=Math.min(lr-1.5,Cu(O,L.aspect)*Te),q.target.set(...O.target),le=!1},ce=new Map,Fe=0,Be=()=>{let[C,O]=[...ce.values()];return Math.hypot(C.x-O.x,C.y-O.y)},_e=C=>{Te=Math.min(1.5,Math.max(.55,C)),ne(!1),I()},st=C=>{u.setPointerCapture(C.pointerId),ce.set(C.pointerId,{x:C.clientX,y:C.clientY}),ce.size===2&&(Fe=Be()*Te),u.style.cursor="grabbing"},Ye=C=>{let O=ce.get(C.pointerId);if(!O)return;let j=C.clientX-O.x,Oe=C.clientY-O.y;if(O.x=C.clientX,O.y=C.clientY,ce.size===2){_e(Fe/Math.max(20,Be()));return}if(q.yaw-=j*.0085,q.pitch=Math.min(1.25,Math.max(.03,q.pitch+Oe*.006)),a==="goal"){let ze=Au.goal.yaw*Ns,$e=Math.atan2(Math.sin(q.yaw-ze),Math.cos(q.yaw-ze));q.yaw+=Math.min(.9,Math.max(-.9,$e))-$e}ge=14,le=!1,I()},pt=C=>{ce.delete(C.pointerId),ce.size||(u.style.cursor="grab")},U=C=>{C.preventDefault(),_e(Te*Math.exp(C.deltaY*.001))},fe=()=>{ge=5,ne(!0),I()};u.addEventListener("pointerdown",st),u.addEventListener("pointermove",Ye),u.addEventListener("pointerup",pt),u.addEventListener("pointercancel",pt),(e.wheelZoom??!0)&&u.addEventListener("wheel",U,{passive:!1}),u.addEventListener("dblclick",fe);let W=new Map,ee=new WeakMap,de=new Set,me=(C,O,j)=>{let Oe=C.getContext("2d");if(!Oe)return;let ze=c.getPixelRatio(),$e=Math.min(C.width,u.width),Mt=Math.min(C.height,u.height),Xe=h2[O.kind],ve=j.group,at=null,Ke={y:j.group.rotation.y,x:j.group.rotation.x};j.group.rotation.set(0,0,0),j.setWheels(r.wheels);let Zt=O.kind==="decal"?O.id:r.decal;if(O.kind!=="wheels"&&O.kind!=="goal"){let Wt={...r,decal:Zt,car:O.kind==="car"?O.id:r.car},oi=te(Wt);oi!==k&&(rc(E.c,Wt,X.of(Wt)),E.t.needsUpdate=!0,k=oi),j.setPaint(P.thumbPaint)}O.kind==="finish"?P.setFinish({...r,finish:O.id}):O.kind==="wheels"?(ve=j.sampleWheel(O.id),P.setRim(P.rim,P.rimGlow,O.id,_i(O.id,r.wheelColor))):O.kind==="boost"?(at=Vn.boost(O.id,_i(O.id,r.boostColor),j.vents),at.boostAt(20,0,1e9,1),P.vent.color.set(_i(O.id,r.boostColor)??"#ffffff")):O.kind==="goal"&&(at=Vn.goal(O.id,r.goalColor,cr),at.goalAt(at.still),ve=at.group);let Gn=ve.parent;m.add(ve),at&&(at.group.visible=!0,m.add(at.group)),w.aspect=$e/Mt,w.updateProjectionMatrix(),Ru(w,{yaw:Xe.yaw*Ns,pitch:Xe.pitch*Ns,dist:Cu(Xe,$e/Mt),target:new A(...Xe.target)}),c.setScissorTest(!0),c.setViewport(0,0,$e/ze,Mt/ze),c.setScissor(0,0,$e/ze,Mt/ze),c.shadowMap.needsUpdate=!0,h.thumb(m,w,$e,Mt,v),c.setScissorTest(!1),Oe.clearRect(0,0,C.width,C.height),Oe.drawImage(u,0,u.height-Mt,$e,Mt,0,0,C.width,C.height),m.remove(ve),at&&(m.remove(at.group),at.dispose()),Gn&&Gn.add(ve),O.kind==="finish"&&P.setFinish(r),j.group.rotation.set(Ke.x,Ke.y,0),O.kind!=="wheels"&&O.kind!=="goal"&&j.setPaint(P.paint),mo(P,r),C.dataset.drawn="1",ee.get(C)?.()},Ge=C=>C.kind!=="wheels"&&C.kind!=="goal"&&X.coming({decal:C.kind==="decal"?C.id:r.decal,club:r.club}),xt=()=>{for(let[C,O]of W){if(!C.isConnected){W.delete(C);continue}let j=O.kind==="car"?ie.get(O.id):Re;if(!j){O.kind==="car"&&!de.has(C)&&(de.add(C),xe(O.id).then(I,()=>W.delete(C)).finally(()=>de.delete(C)));continue}if(!Ge(O)){W.delete(C),me(C,O,j);return}}},It=()=>[...W].some(([,C])=>(C.kind==="car"?ie.has(C.id):!!Re)&&!Ge(C)),Qe=0,Dt=0,nn=!0,Fs=!1,Os=0,At=0,ri={calls:0,triangles:0},qt=(C,O,j)=>Math.abs(j-O)<1e-4?j:O+(j-O)*C,Gi=e.spin??null,ln=0,Wi=0,Dn=0,Xi=0,hr=C=>{if(a!=="hero"||!Gi){let O=Math.round(ln/(Math.PI*2))*Math.PI*2;return ln=qt(1-Math.exp(-C*5),ln,O),Wi=Dn=0,ln!==O}return o?!1:(Xi=ce.size?Co.wait:Math.max(0,Xi-C),Dn=qt(1-Math.exp(-C*1.6),Dn,Xi?0:1),Gi==="turn"?ln=(ln+C*Dn*Math.PI*2/Co.turn)%(Math.PI*2):(Wi+=C*Dn*Math.PI*2/Co.period,ln=Co.sway*Math.sin(Wi)),!0)},ur=C=>{let O=ce.size>0;G&&(G=!1,rc(D.c,r,X.of(r)),D.t.needsUpdate=!0);let j=nt(),Oe=j&&ke<N;j&&(ke+=C),Et=qt(1-Math.exp(-C*(Oe?16:11)),Et,Oe?1:0),Ve=qt(1-Math.exp(-C*(Oe?4:2.2)),Ve,Oe?1:0),tt&&(tt.group.visible=j,j&&tt.boostAt(ke,bt,N,Et)),O||(O=j||Et>0||Ve>0),Re&&(Re.roll(C*Ve*24),rt=qt(1-Math.exp(-C*4.2),rt,0),hr(C)&&(O=!0),Re.group.rotation.y=_.u.uSpin.value=rt+ln,Re.group.rotation.x=-Ve*.014+(o?0:Math.sin(ke*47)*.0018*Ve),O||(O=rt!==0)),_.u.uScroll.value=(_.u.uScroll.value+C*Ve*9)%1e3,_.u.uDrive.value=Ve;let ze=a==="goal"?1:0;T=qt(1-Math.exp(-C*5),T,ze),_.showGoal(T);let $e=0;if(Me>=0){Me+=C;let at=Me-Us;if(at<0){let Ke=Me/Us;ae.position.lerpVectors(dc,cr,Ke),ae.position.y+=Math.sin(Ke*Math.PI)*.35,ae.rotation.x+=C*15,x=1}else x=0,Pe&&(Pe.group.visible=!0,Pe.goalAt(at),$e=Pe.glow(at),at>Pe.time&&(Me=-1,B=o?-1:.9,Pe.group.visible=!1));O=!0}else ae.position.copy(dc),x=qt(1-Math.exp(-C*8),x,ze),O||(O=x!==ze),B>=0&&(O=!0,(ae.children.length>0||He)&&(B-=C),B<0&&we());ae.scale.setScalar(Math.max(1e-4,x)),ae.visible=x>.01&&ae.children.length>0,O||(O=T!==ze);let Mt=Ps(_i(r.boost,r.boostColor)??"#ffffff"),Xe=tt?.light??Mt,ve=o?1:.88+.12*Math.sin(ke*53)*Math.sin(ke*31);if(_.u.uGlowA.value.set(Xe.r*Et*ve,Xe.g*Et*ve,Xe.b*Et*ve,1.15),P.vent.color.copy(Xe).lerp(new Ie(1,1,1),Et*.6).multiplyScalar(.35+1.9*Et),Pe&&_.u.uGlowB.value.set(Pe.light.r*$e,Pe.light.g*$e,Pe.light.b*$e,3.4),$e>.01&&Pe?(p.color.setRGB(Pe.light.r,Pe.light.g,Pe.light.b,Ht),p.position.set(0,1.6,Ds.z-1.6),p.intensity=95*$e):(p.color.setRGB(Xe.r,Xe.g,Xe.b,Ht),p.position.set(0,.75,-1.75),p.intensity=5*Et*ve),!le){let at=o&&!ce.size?1:1-Math.exp(-C*ge);V.yaw=qt(at,V.yaw,q.yaw),V.pitch=qt(at,V.pitch,q.pitch),V.dist=qt(at,V.dist,q.dist),V.target.set(qt(at,V.target.x,q.target.x),qt(at,V.target.y,q.target.y),qt(at,V.target.z,q.target.z)),le=V.yaw===q.yaw&&V.pitch===q.pitch&&V.dist===q.dist&&V.target.equals(q.target),le&&(ge=5)}if(Ru(L,V),!o){let Ke=(Me>Us&&Pe?Math.exp(-Math.max(0,Me-Us-Pe.peak)*4)*(Me-Us>=Pe.peak?.05:.006):0)+Ve*.0028;if(Ke>1e-4){let Zt=Me>0?Me:ke;L.position.x+=Math.sin(Zt*71)*Ke,L.position.y+=Math.sin(Zt*59+1)*Ke}}return O||!le},qi=()=>{c.info.reset(),c.setViewport(0,0,n.clientWidth||1,n.clientHeight||1),h.jitter(L,At),_.u.uTurn.value=At*2.4,At||(c.shadowMap.needsUpdate=!0),f&&(_.floor.visible=!1,f.render(d,L),_.floor.visible=!0),h.render(d,L,At),Os++,ri.calls=c.info.render.calls,ri.triangles=c.info.render.triangles},fr=C=>{if(Qe=0,l||!nn)return;let O=Dt?C-Dt:0,j=Dt?Math.min(.05,O/1e3):1/60;Dt=C,O&&O<200&&!At&&h.pace(O);let Oe=ur(j);Oe&&(At=0);let ze=!ce.size&&(Me<0||Me>Us);ze&&Re&&xt(),qi(),Re&&!K&&(K=!0,e.onReady?.()),Oe||At++,cancelAnimationFrame(Qe),Qe=0,Oe||At<=cc||ze&&It()?Qe=requestAnimationFrame(fr):(Dt=0,Re&&!Fs&&M())},M=()=>{if(Fs=!0,i||(Pe||Q(),!tt||!Pe))return;let C=Vn.boost("flame",null,Re.vents),O=Vn.goal("champions",null,cr),j=Vn.goal("fireball",null,cr),Oe=new Hn;for(let ze of[C,O,j])ze.group.visible=!0,Oe.add(ze.group);c.compileAsync(Oe,w,d).catch(()=>{}).finally(()=>{C.dispose(),O.dispose(),j.dispose()})};function I(){At=0,!Qe&&!l&&nn&&(Qe=requestAnimationFrame(fr))}let H=()=>{let C=Math.max(1,n.clientWidth),O=Math.max(1,n.clientHeight);c.setSize(C,O,!1),h.setSize(u.width,u.height),f?.setSize(u.width,u.height),At=0,L.aspect=C/O,L.updateProjectionMatrix(),ne(!1),V.dist=q.dist,Re&&nn&&qi(),I()},z=new ResizeObserver(H);z.observe(n);let F=new IntersectionObserver(([C])=>{nn=C.isIntersecting,Dt=0,I()});F.observe(n);let re=C=>C.preventDefault(),pe=()=>{G=!0,k="",d.environment=m.environment=uc(c),S.draw(),I()};u.addEventListener("webglcontextlost",re),u.addEventListener("webglcontextrestored",pe),P.setFinish(r),mo(P,r),_.setTeam(r.team),L.aspect=Math.max(1,n.clientWidth)/Math.max(1,n.clientHeight),ne(!0),V.yaw=q.yaw+(o||i?0:.5),V.pitch=q.pitch,V.dist=q.dist,V.target.copy(q.target),H(),Ae(r.car);let we=()=>{Pe||Q(),Pe.group.visible=!1,Me=0,B=-1,I()},Se={setLook(C){let O=r;r={...C},te(O)!==te(C)&&(G=!0),(O.finish!==C.finish||O.decal!==C.decal||O.primary!==C.primary||O.secondary!==C.secondary)&&P.setFinish(C),(O.wheels!==C.wheels||O.wheelColor!==C.wheelColor)&&(Re?.setWheels(C.wheels),mo(P,C)),(O.boost!==C.boost||O.boostColor!==C.boostColor)&&Ue(),Pe&&(O.goal!==C.goal||O.goalColor!==C.goalColor)&&Q(),O.goal!==C.goal&&a==="goal"&&we(),O.boost!==C.boost&&a==="boost"&&Se.boostOn(o?2.2:void 0),O.team!==C.team&&(!o&&!i&&(rt=Math.min(rt,-.55)),_.setTeam(C.team)),O.car!==C.car&&Ae(C.car),I()},setView(C){C!==a&&(a=C,C==="goal"?(je(),B=.75):(B=-1,Me=-1,Pe&&(Pe.group.visible=!1)),C==="boost"?Se.boostOn(o?2.2:void 0):N=Math.min(N,ke),ge=5,ne(!0),I())},boostOn(C){nt()||(ke=10,bt=10),N=C?ke+C:1e9,I()},boostOff(){N=Math.min(N,ke),I()},playGoal(){a!=="goal"&&Se.setView("goal"),we()},thumb(C,O,j){W.set(C,O),j?ee.set(C,j):ee.delete(C),I()},setSpin(C){Gi=C,I()},async still(C){if(Se.setLook(C),await oe,await X.settled(C),l||!Re)throw new Error("no picture");let O=Se.advance(.2),j=document.createElement("canvas");return j.width=O.width,j.height=O.height,j.getContext("2d")?.drawImage(O,0,0),j},setReducedMotion(C){o=C,I()},advance(C){cancelAnimationFrame(Qe),Qe=0,Dt=0;let O=!0;for(let j=C;j>1e-6;j-=1/60)O=ur(Math.min(j,1/60));if(Re)for(;It();)xt();if(At=0,qi(),!O&&C>=.1)for(;At<cc;)At++,qi();return I(),u},stats:()=>({frames:Os,calls:ri.calls,triangles:ri.triangles,programs:c.info.programs?.length??0,scale:h.scale}),dispose(){l=!0,cancelAnimationFrame(Qe),Z.abort(),X.dispose(),z.disconnect(),F.disconnect(),W.clear(),u.removeEventListener("webglcontextlost",re),u.removeEventListener("webglcontextrestored",pe),tt?.dispose(),Pe?.dispose(),_.dispose(),P.dispose();for(let C of ie.values())C.group.traverse(O=>O.geometry?.dispose());ae.traverse(C=>C.geometry?.dispose()),h.dispose(),f?.dispose(),S.target.dispose(),D.t.dispose(),E.t.dispose(),d.environment?.dispose(),c.dispose(),c.forceContextLoss(),u.remove()}};return Se};export{Gh as DEFAULT_CONFIG,wv as createGarage,Xg as parseConfig};
