var wl="170";var Qc=0,eh=1,En=2,cd=0;var _t=2;var Fi=100,Fp=101,zp=102;var Hp=200,kp=201,Vp=202,Gp=203,Tl=204,El=205,Wp=206,qp=207,Xp=208,jp=209,Yp=210,$p=211,Zp=212,Kp=213,Jp=214,Qp=0,ef=1,tf=2,nf=3,rf=4,sf=5,af=6,of=7;var hd=0,ud=1,dd=2,pd=3,so=4;var fd=6,md=7;var gd=300,Mr=301,br=302,Al=303,Rl=304,ao=306,ki=1e3,xs=1001,Cl=1002,bn=1003,lf=1004;var qs=1005;var Yn=1006,ko=1007;var pi=1008;var mi=1009,vd=1010,xd=1011,ys=1012,th=1013,Vi=1014,Un=1015,An=1016,nh=1017,ih=1018,Sr=1020,yd=35902,_d=1021,Md=1022,Dn=1023,bd=1024,Sd=1025,_s=1026,wr=1027,rh=1028,sh=1029,wd=1030,ah=1031;var oh=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Pl=35840,Ll=35841,Il=35842,Ul=35843,Dl=36196,Nl=37492,Ol=37496,Bl=37808,Fl=37809,zl=37810,Hl=37811,kl=37812,Vl=37813,Gl=37814,Wl=37815,ql=37816,Xl=37817,jl=37818,Yl=37819,$l=37820,Zl=37821,La=36492,Kl=36494,Jl=36495,Td=36283,Ql=36284,ec=36285,tc=36286;var Ia=2300,nc=2301,Vo=2302,Yh=2400,$h=2401,Zh=2402;var gr="",pt="srgb",Dr="srgb-linear",oo="linear",it="srgb";var Ji=7680;var cf=512,hf=513,uf=514,df=515,pf=516,ff=517,mf=518,gf=519,ic=35044,Ds=35048;var Kh="300 es",Tr=2e3,Ua=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,xr=Math.PI/180,Ms=180/Math.PI;function Nn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(kt[255&r]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]+"-"+kt[255&e]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[63&t|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[255&n]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function St(r,e,t){return Math.max(e,Math.min(t,r))}function rc(r,e){return(r%e+e)%e}function fs(r,e,t){return(1-t)*r+t*e}function Mn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function st(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Jn={DEG2RAD:xr,RAD2DEG:Ms,generateUUID:Nn,clamp:St,euclideanModulo:rc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:fs,damp:function(r,e,t,n){return fs(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(rc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Jh=r);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*xr},radToDeg:function(r){return r*Ms},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),p=s((n-e)/2),f=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*f,l*p,a*c);break;case"YXY":r.set(l*p,a*h,l*f,a*c);break;case"ZYZ":r.set(l*f,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:st,denormalize:Mn},he=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],v=i[0],m=i[3],g=i[6],x=i[1],y=i[4],_=i[7],M=i[2],b=i[5],L=i[8];return s[0]=o*v+a*x+l*M,s[3]=o*m+a*y+l*b,s[6]=o*g+a*_+l*L,s[1]=c*v+h*x+d*M,s[4]=c*m+h*y+d*b,s[7]=c*g+h*_+d*L,s[2]=u*v+p*x+f*M,s[5]=u*m+p*y+f*b,s[8]=u*g+p*_+f*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,p=c*s-o*l,f=t*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=u*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Go.makeScale(e,t)),this}rotate(e){return this.premultiply(Go.makeRotation(-e)),this}translate(e,t){return this.premultiply(Go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Go=new Ge;function Ed(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Da(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function vf(){let r=Da("canvas");return r.style.display="block",r}var Qh={};function ps(r){r in Qh||(Qh[r]=!0,console.warn(r))}var Je={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===it&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(r.r=yr(r.r),r.g=yr(r.g),r.b=yr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gr?oo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function $n(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function yr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],tu=[.2126,.7152,.0722],nu=[.3127,.329],iu=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Qi;Je.define({[Dr]:{primaries:eu,whitePoint:nu,transfer:oo,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:tu,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:eu,whitePoint:nu,transfer:it,toXYZ:iu,fromXYZ:ru,luminanceCoefficients:tu,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}});var sc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qi===void 0&&(Qi=Da("canvas")),Qi.width=e.width,Qi.height=e.height;let n=Qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=255*$n(s[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*$n(t[n]/255)):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,Na=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Wo(i[o].image)):s.push(Wo(i[o]))}else s=Wo(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Wo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?sc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yf=0,$t=class r extends gi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,o=1008,a=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Nn(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case Cl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case Cl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=gd,$t.DEFAULT_ANISOTROPY=1;var rt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,M=(g+1)/2,b=(h+u)/4,L=(d+v)/4,T=(f+m)/4;return y>_&&y>M?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=L/n):_>M?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=T/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=L/s,i=T/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new $t(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Na(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Oa=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],p=s[o+1],f=s[o+2],v=s[o+3];if(a===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(a===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==f){let m=1-a,g=l*u+c*p+h*f+d*v,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let M=Math.sqrt(y),b=Math.atan2(M,g*x);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let _=a*x;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+v*_,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],p=s[o+2],f=s[o+3];return e[t]=a*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-a*p,e[t+2]=c*f+h*p+a*u-l*d,e[t+3]=h*f-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),p=l(i/2),f=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qo.copy(this).projectOnVector(e),this.sub(qo)}reflect(e){return this.sub(qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new S,su=new vt,wn=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(s,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),js.subVectors(this.max,es),er.subVectors(e.a,es),tr.subVectors(e.b,es),nr.subVectors(e.c,es),oi.subVectors(tr,er),li.subVectors(nr,tr),Li.subVectors(er,nr);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Li.z,Li.y,oi.z,0,-oi.x,li.z,0,-li.x,Li.z,0,-Li.x,-oi.y,oi.x,0,-li.y,li.x,0,-Li.y,Li.x,0];return!!Xo(t,er,tr,nr,js)&&(t=[1,0,0,0,1,0,0,0,1],!!Xo(t,er,tr,nr,js)&&(Ys.crossVectors(oi,li),t=[Ys.x,Ys.y,Ys.z],Xo(t,er,tr,nr,js)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new S,new S,new S,new S,new S,new S,new S,new S],xn=new S,Xs=new wn,er=new S,tr=new S,nr=new S,oi=new S,li=new S,Li=new S,es=new S,js=new S,Ys=new S,Ii=new S;function Xo(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ii.fromArray(r,s);let a=i.x*Math.abs(Ii.x)+i.y*Math.abs(Ii.y)+i.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _f=new wn,ts=new S,jo=new S,en=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_f.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(jo)),this.expandByPoint(ts.copy(e.center).sub(jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new S,Yo=new S,$s=new S,ci=new S,$o=new S,Zs=new S,Zo=new S,Gi=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Yo.copy(e).add(t).multiplyScalar(.5),$s.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Yo);let s=.5*e.distanceTo(t),o=-this.direction.dot($s),a=ci.dot(this.direction),l=-ci.dot($s),c=ci.lengthSq(),h=Math.abs(1-o*o),d,u,p,f;if(h>0)if(d=o*l-a,u=o*a-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Yo).addScaledVector($s,u),p}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>i?null:((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i?null:((a>n||n!=n)&&(n=a),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,i,s){$o.subVectors(t,e),Zs.subVectors(n,e),Zo.crossVectors($o,Zs);let o,a=this.direction.dot(Zo);if(a>0){if(i)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}ci.subVectors(this.origin,e);let l=o*this.direction.dot(Zs.crossVectors(ci,Zs));if(l<0)return null;let c=o*this.direction.dot($o.cross(ci));if(c<0||l+c>a)return null;let h=-o*ci.dot(Zo);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class r{constructor(e,t,n,i,s,o,a,l,c,h,d,u,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,d,u,p,f,v,m)}set(e,t,n,i,s,o,a,l,c,h,d,u,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ir.setFromMatrixColumn(e,0).length(),s=1/ir.setFromMatrixColumn(e,1).length(),o=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,p=o*d,f=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u+v*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,f=a*h,v=a*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,f=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,p=o*c,f=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mf,e,bf)}lookAt(e,t,n){let i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),hi.crossVectors(n,Jt),hi.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),hi.crossVectors(n,Jt)),hi.normalize(),Ks.crossVectors(Jt,hi),i[0]=hi.x,i[4]=Ks.x,i[8]=Jt.x,i[1]=hi.y,i[5]=Ks.y,i[9]=Jt.y,i[2]=hi.z,i[6]=Ks.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],v=n[6],m=n[10],g=n[14],x=n[3],y=n[7],_=n[11],M=n[15],b=i[0],L=i[4],T=i[8],N=i[12],F=i[1],k=i[5],V=i[9],q=i[13],G=i[2],ee=i[6],se=i[10],le=i[14],ae=i[3],ge=i[7],Ae=i[11],oe=i[15];return s[0]=o*b+a*F+l*G+c*ae,s[4]=o*L+a*k+l*ee+c*ge,s[8]=o*T+a*V+l*se+c*Ae,s[12]=o*N+a*q+l*le+c*oe,s[1]=h*b+d*F+u*G+p*ae,s[5]=h*L+d*k+u*ee+p*ge,s[9]=h*T+d*V+u*se+p*Ae,s[13]=h*N+d*q+u*le+p*oe,s[2]=f*b+v*F+m*G+g*ae,s[6]=f*L+v*k+m*ee+g*ge,s[10]=f*T+v*V+m*se+g*Ae,s[14]=f*N+v*q+m*le+g*oe,s[3]=x*b+y*F+_*G+M*ae,s[7]=x*L+y*k+_*ee+M*ge,s[11]=x*T+y*V+_*se+M*Ae,s[15]=x*N+y*q+_*le+M*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*o*u-i*o*p+i*c*h-s*l*h)+e[11]*(+t*c*d-t*a*p-s*o*d+n*o*p+s*a*h-n*c*h)+e[15]*(-i*a*h-t*l*d+t*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],x=d*m*c-v*u*c+v*l*p-a*m*p-d*l*g+a*u*g,y=f*u*c-h*m*c-f*l*p+o*m*p+h*l*g-o*u*g,_=h*v*c-f*d*c+f*a*p-o*v*p-h*a*g+o*d*g,M=f*d*l-h*v*l-f*a*u+o*v*u+h*a*m-o*d*m,b=t*x+n*y+i*_+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/b;return e[0]=x*L,e[1]=(v*u*s-d*m*s-v*i*p+n*m*p+d*i*g-n*u*g)*L,e[2]=(a*m*s-v*l*s+v*i*c-n*m*c-a*i*g+n*l*g)*L,e[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*p-n*l*p)*L,e[4]=y*L,e[5]=(h*m*s-f*u*s+f*i*p-t*m*p-h*i*g+t*u*g)*L,e[6]=(f*l*s-o*m*s-f*i*c+t*m*c+o*i*g-t*l*g)*L,e[7]=(o*u*s-h*l*s+h*i*c-t*u*c-o*i*p+t*l*p)*L,e[8]=_*L,e[9]=(f*d*s-h*v*s-f*n*p+t*v*p+h*n*g-t*d*g)*L,e[10]=(o*v*s-f*a*s+f*n*c-t*v*c-o*n*g+t*a*g)*L,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*p-t*a*p)*L,e[12]=M*L,e[13]=(h*v*i-f*d*i+f*n*u-t*v*u-h*n*m+t*d*m)*L,e[14]=(f*a*i-o*v*i-f*n*l+t*v*l+o*n*m-t*a*m)*L,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*u+t*a*u)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,p=s*h,f=s*d,v=o*h,m=o*d,g=a*d,x=l*c,y=l*h,_=l*d,M=n.x,b=n.y,L=n.z;return i[0]=(1-(v+g))*M,i[1]=(p+_)*M,i[2]=(f-y)*M,i[3]=0,i[4]=(p-_)*b,i[5]=(1-(u+g))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(f+y)*L,i[9]=(m-x)*L,i[10]=(1-(u+v))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ir.set(i[0],i[1],i[2]).length(),o=ir.set(i[4],i[5],i[6]).length(),a=ir.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);let l=1/s,c=1/o,h=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,t.setFromRotationMatrix(yn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,f;if(a===Tr)p=-(o+s)/(o-s),f=-2*o*s/(o-s);else{if(a!==Ua)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);p=-o/(o-s),f=-o*s/(o-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(o-s),u=(t+e)*c,p=(n+i)*h,f,v;if(a===Tr)f=(o+s)*d,v=-2*d;else{if(a!==Ua)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=s*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new S,yn=new ze,Mf=new S(0,0,0),bf=new S(1,1,1),hi=new S,Ks=new S,Jt=new S,au=new ze,ou=new vt,Bt=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Sf=0,lu=new S,rr=new vt,Gn=new ze,Js=new S,ns=new S,wf=new S,Tf=new vt,cu=new S(1,0,0),hu=new S(0,1,0),uu=new S(0,0,1),du={type:"added"},Ef={type:"removed"},sr={type:"childadded",child:null},Ko={type:"childremoved",child:null},Lt=class r extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new Bt,n=new vt,i=new S(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(cu,e)}rotateY(e){return this.rotateOnAxis(hu,e)}rotateZ(e){return this.rotateOnAxis(uu,e)}translateOnAxis(e,t){return lu.copy(e).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cu,e)}translateY(e){return this.translateOnAxis(hu,e)}translateZ(e){return this.translateOnAxis(uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Js.copy(e):Js.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(ns,Js,this.up):Gn.lookAt(Js,ns,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(Gn),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ef),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Tf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Lt.DEFAULT_UP=new S(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new S,Wn=new S,Jo=new S,qn=new S,ar=new S,or=new S,pu=new S,Qo=new S,el=new S,tl=new S,nl=new rt,il=new rt,rl=new rt,jn=class r{constructor(e=new S,t=new S,n=new S){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){_n.subVectors(i,t),Wn.subVectors(n,t),Jo.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Wn),l=_n.dot(Jo),c=Wn.dot(Wn),h=Wn.dot(Jo),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,f=(o*h-a*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return nl.setScalar(0),il.setScalar(0),rl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(nl,s.x),o.addScaledVector(il,s.y),o.addScaledVector(rl,s.z),o}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),Wn.subVectors(e,t),_n.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),.5*_n.cross(Wn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ar.subVectors(i,n),or.subVectors(s,n),Qo.subVectors(e,n);let l=ar.dot(Qo),c=or.dot(Qo);if(l<=0&&c<=0)return t.copy(n);el.subVectors(e,i);let h=ar.dot(el),d=or.dot(el);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ar,o);tl.subVectors(e,s);let p=ar.dot(tl),f=or.dot(tl);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(or,a);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return pu.subVectors(s,i),a=(d-h)/(d-h+(p-f)),t.copy(i).addScaledVector(pu,a);let g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(ar,o).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function sl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Je.workingColorSpace){if(e=rc(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=sl(o,s,e+1/3),this.g=sl(o,s,e),this.b=sl(o,s,e-1/3)}return Je.toWorkingColorSpace(this,i),this}setStyle(e,t=pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=yr(e.r),this.g=yr(e.g),this.b=yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Je.fromWorkingColorSpace(Vt.copy(this),e),65536*Math.round(St(255*Vt.r,0,255))+256*Math.round(St(255*Vt.g,0,255))+Math.round(St(255*Vt.b,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Vt.copy(this),t);let n=Vt.r,i=Vt.g,s=Vt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=pt){Je.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,i=Vt.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Qs);let n=fs(ui.h,Qs.h,t),i=fs(ui.s,Qs.s,t),s=fs(ui.l,Qs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new re;re.NAMES=Ad;var Af=0,On=class extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Nn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=El,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tl&&(n.blendSrc=this.blendSrc),this.blendDst!==El&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wt=class extends On{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dg=Rf();function Rf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}var yt=new S,ea=new he,Ye=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var Ba=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cf=0,hn=new ze,al=new Lt,lr=new S,Qt=new wn,is=new wn,Ct=new S,$e=class r extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?Fa:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];is.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Qt.min,is.min),Qt.expandByPoint(Ct),Ct.addVectors(Qt.max,is.max),Qt.expandByPoint(Ct)):(Qt.expandByPoint(is.min),Qt.expandByPoint(is.max))}Qt.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ct.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ct));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ct.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),Ct.add(lr)),i=Math.max(i,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new S,l[T]=new S;let c=new S,h=new S,d=new S,u=new he,p=new he,f=new he,v=new S,m=new S;function g(T,N,F){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,F),u.fromBufferAttribute(s,T),p.fromBufferAttribute(s,N),f.fromBufferAttribute(s,F),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let k=1/(p.x*f.y-f.x*p.y);isFinite(k)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(k),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(k),a[T].add(v),a[N].add(v),a[F].add(v),l[T].add(m),l[N].add(m),l[F].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,N=x.length;T<N;++T){let F=x[T],k=F.start;for(let V=k,q=k+F.count;V<q;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new S,_=new S,M=new S,b=new S;function L(T){M.fromBufferAttribute(i,T),b.copy(M);let N=a[T];y.copy(N),y.sub(M.multiplyScalar(M.dot(N))).normalize(),_.crossVectors(b,N);let F=_.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,F)}for(let T=0,N=x.length;T<N;++T){let F=x[T],k=F.start;for(let V=k,q=k+F.count;V<q;V+=3)L(e.getX(V+0)),L(e.getX(V+1)),L(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new S,s=new S,o=new S,a=new S,l=new S,c=new S,h=new S,d=new S;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Ye(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=e(i[a],n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fu=new ze,Ui=new Gi,ta=new en,mu=new S,na=new S,ia=new S,ra=new S,ol=new S,sa=new S,gu=new S,aa=new S,be=class extends Lt{constructor(e=new $e,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){sa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(ol.fromBufferAttribute(d,e),o?sa.addScaledVector(ol,h):sa.addScaledVector(ol.sub(t),h))}t.add(sa)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),Ui.copy(e.ray).recast(e.near),ta.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(ta,mu)===null||Ui.origin.distanceToSquared(mu)>(e.far-e.near)**2))return;fu.copy(s).invert(),Ui.copy(e.ray).applyMatrix4(fu),n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Ui)}}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=o[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)i=oa(this,g,e,n,c,h,d,a.getX(x),a.getX(x+1),a.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);f<v;f+=3)i=oa(this,o,e,n,c,h,d,a.getX(f),a.getX(f+1),a.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(o))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=o[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)i=oa(this,g,e,n,c,h,d,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)i=oa(this,o,e,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function oa(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,na),r.getVertexPosition(l,ia),r.getVertexPosition(c,ra);let h=function(d,u,p,f,v,m,g,x){let y;if(y=u.side===1?f.intersectTriangle(g,m,v,!0,x):f.intersectTriangle(v,m,g,u.side===0,x),y===null)return null;aa.copy(x),aa.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(aa);return _<p.near||_>p.far?null:{distance:_,point:aa.clone(),object:d}}(r,e,t,n,na,ia,ra,gu);if(h){let d=new S;jn.getBarycoord(gu,na,ia,ra,d),i&&(h.uv=jn.getInterpolatedAttribute(i,a,l,c,d,new he)),s&&(h.uv1=jn.getInterpolatedAttribute(s,a,l,c,d,new he)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new S,materialIndex:0};jn.getNormal(na,ia,ra,u.normal),h.face=u,h.barycoord=d}return h}var ht=class r extends $e{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;function f(v,m,g,x,y,_,M,b,L,T,N){let F=_/L,k=M/T,V=_/2,q=M/2,G=b/2,ee=L+1,se=T+1,le=0,ae=0,ge=new S;for(let Ae=0;Ae<se;Ae++){let oe=Ae*k-q;for(let ue=0;ue<ee;ue++){let ve=ue*F-V;ge[v]=ve*x,ge[m]=oe*y,ge[g]=G,c.push(ge.x,ge.y,ge.z),ge[v]=0,ge[m]=0,ge[g]=b>0?1:-1,h.push(ge.x,ge.y,ge.z),d.push(ue/L),d.push(1-Ae/T),le+=1}}for(let Ae=0;Ae<T;Ae++)for(let oe=0;oe<L;oe++){let ue=u+oe+ee*Ae,ve=u+oe+ee*(Ae+1),xe=u+(oe+1)+ee*(Ae+1),fe=u+(oe+1)+ee*Ae;l.push(ue,ve,fe),l.push(ve,xe,fe),ae+=6}a.addGroup(p,ae,N),p+=ae,u+=le}f("z","y","x",-1,-1,n,t,e,o,s,0),f("z","y","x",1,-1,n,t,-e,o,s,1),f("x","z","y",1,1,e,n,t,i,o,2),f("x","z","y",1,-1,e,n,-t,i,o,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Er(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(r){let e={};for(let t=0;t<r.length;t++){let n=Er(r[t]);for(let i in n)e[i]=n[i]}return e}function Rd(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Mi={clone:Er,merge:Xt},lt=class extends On{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ss=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new S,vu=new he,xu=new he,Pt=class extends Ss{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ms*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*xr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ms*Math.atan(Math.tan(.5*xr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,vu,xu),t.subVectors(xu,vu)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*xr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cr=-90,lc=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pt(cr,1,e,t);i.layers=this.layers,this.add(i);let s=new Pt(cr,1,e,t);s.layers=this.layers,this.add(s);let o=new Pt(cr,1,e,t);o.layers=this.layers,this.add(o);let a=new Pt(cr,1,e,t);a.layers=this.layers,this.add(a);let l=new Pt(cr,1,e,t);l.layers=this.layers,this.add(l);let c=new Pt(cr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Tr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ua)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},za=class extends $t{constructor(e,t,n,i,s,o,a,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Mr,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new za(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ht(5,5,5),s=new lt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let o=new be(i,s),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=Yn),new lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},ll=new S,Pf=new S,Lf=new Ge,Xn=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ll.subVectors(n,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ll),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lf.getNormalMatrix(e),i=this.coplanarPoint(ll).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new en,la=new S,Ar=class{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,s=new Xn,o=new Xn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],f=i[9],v=i[10],m=i[11],g=i[12],x=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,m-p,_-g).normalize(),n[1].setComponents(l+s,u+c,m+p,_+g).normalize(),n[2].setComponents(l+o,u+h,m+f,_+x).normalize(),n[3].setComponents(l-o,u-h,m-f,_-x).normalize(),n[4].setComponents(l-a,u-d,m-v,_-y).normalize(),t===Tr)n[5].setComponents(l+a,u+d,m+v,_+y).normalize();else{if(t!==Ua)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(a,d,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(la.x=i.normal.x>0?e.max.x:e.min.x,la.y=i.normal.y>0?e.max.y:e.min.y,la.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cd(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function If(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,function(s,o){let a=s.array,l=s.usage,c=a.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(o,h),r.bufferData(o,a,l),s.onUploadCallback(),a instanceof Float32Array)d=r.FLOAT;else if(a instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=r.SHORT;else if(a instanceof Uint32Array)d=r.UNSIGNED_INT;else if(a instanceof Int32Array)d=r.INT;else if(a instanceof Int8Array)d=r.BYTE;else if(a instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}}(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let l=o.array,c=o.updateRanges;if(r.bindBuffer(a,s),c.length===0)r.bufferSubData(a,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Yt=class r extends $e{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*u-o;for(let y=0;y<c;y++){let _=y*d-s;f.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let y=x+c*g,_=x+c*(g+1),M=x+1+c*(g+1),b=x+1+c*g;p.push(y,_,b),p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},qe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Me={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},In={basic:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new re(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Xt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Xt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new re(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Xt([Me.points,Me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Xt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Xt([Me.common,Me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Xt([Me.sprite,Me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Xt([Me.common,Me.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Xt([Me.lights,Me.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};In.physical={uniforms:Xt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var ca={r:0,b:0,g:0},Ni=new Bt,Uf=new ze;function Df(r,e,t,n,i,s,o){let a=new re(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(ca,Rd(r)),n.buffers.color.setClear(ca.r,ca.g,ca.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(m,g=1){a.set(m),h=g,v(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(a,h)},render:function(m){let g=!1,x=f(m);x===null?v(a,h):x&&x.isColor&&(v(x,1),g=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===ao)?(c===void 0&&(c=new be(new ht(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Er(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ni.copy(g.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uf.makeRotationFromEuler(Ni)),c.material.toneMapped=Je.getTransfer(x.colorSpace)!==it,d===x&&u===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new be(new Yt(2,2),new lt({name:"BackgroundMaterial",uniforms:Er(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Je.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Nf(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,o=!1;function a(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let x=[],y=[],_=[];for(let M=0;M<t;M++)x[M]=0,y[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:_,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,y=g.length;x<y;x++)g[x]=0}function d(g){u(g,0)}function u(g,x){let y=s.newAttributes,_=s.enabledAttributes,M=s.attributeDivisors;y[g]=1,_[g]===0&&(r.enableVertexAttribArray(g),_[g]=1),M[g]!==x&&(r.vertexAttribDivisor(g,x),M[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==g[y]&&(r.disableVertexAttribArray(y),x[y]=0)}function f(g,x,y,_,M,b,L){L===!0?r.vertexAttribIPointer(g,x,y,M,b):r.vertexAttribPointer(g,x,y,_,M,b)}function v(){m(),o=!0,s!==i&&(s=i,a(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,x,y,_,M){let b=!1,L=function(T,N,F){let k=F.wireframe===!0,V=n[T.id];V===void 0&&(V={},n[T.id]=V);let q=V[N.id];q===void 0&&(q={},V[N.id]=q);let G=q[k];return G===void 0&&(G=c(r.createVertexArray()),q[k]=G),G}(_,y,x);s!==L&&(s=L,a(s.object)),b=function(T,N,F,k){let V=s.attributes,q=N.attributes,G=0,ee=F.getAttributes();for(let se in ee)if(ee[se].location>=0){let le=V[se],ae=q[se];if(ae===void 0&&(se==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),se==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),le===void 0||le.attribute!==ae||ae&&le.data!==ae.data)return!0;G++}return s.attributesNum!==G||s.index!==k}(g,_,y,M),b&&function(T,N,F,k){let V={},q=N.attributes,G=0,ee=F.getAttributes();for(let se in ee)if(ee[se].location>=0){let le=q[se];le===void 0&&(se==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),se==="instanceColor"&&T.instanceColor&&(le=T.instanceColor));let ae={};ae.attribute=le,le&&le.data&&(ae.data=le.data),V[se]=ae,G++}s.attributes=V,s.attributesNum=G,s.index=k}(g,_,y,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(b||o)&&(o=!1,function(T,N,F,k){h();let V=k.attributes,q=F.getAttributes(),G=N.defaultAttributeValues;for(let ee in q){let se=q[ee];if(se.location>=0){let le=V[ee];if(le===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&(le=T.instanceColor)),le!==void 0){let ae=le.normalized,ge=le.itemSize,Ae=e.get(le);if(Ae===void 0)continue;let oe=Ae.buffer,ue=Ae.type,ve=Ae.bytesPerElement,xe=ue===r.INT||ue===r.UNSIGNED_INT||le.gpuType===th;if(le.isInterleavedBufferAttribute){let fe=le.data,C=fe.stride,A=le.offset;if(fe.isInstancedInterleavedBuffer){for(let z=0;z<se.locationSize;z++)u(se.location+z,fe.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let z=0;z<se.locationSize;z++)d(se.location+z);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let z=0;z<se.locationSize;z++)f(se.location+z,ge/se.locationSize,ue,ae,C*ve,(A+ge/se.locationSize*z)*ve,xe)}else{if(le.isInstancedBufferAttribute){for(let fe=0;fe<se.locationSize;fe++)u(se.location+fe,le.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let fe=0;fe<se.locationSize;fe++)d(se.location+fe);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let fe=0;fe<se.locationSize;fe++)f(se.location+fe,ge/se.locationSize,ue,ae,ge*ve,ge/se.locationSize*fe*ve,xe)}}else if(G!==void 0){let ae=G[ee];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(se.location,ae);break;case 3:r.vertexAttrib3fv(se.location,ae);break;case 4:r.vertexAttrib4fv(se.location,ae);break;default:r.vertexAttrib1fv(se.location,ae)}}}}p()}(g,x,y,_),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let x=n[g];for(let y in x){let _=x[y];for(let M in _)l(_[M].object),delete _[M];delete x[y]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let x=n[g.id];for(let y in x){let _=x[y];for(let M in _)l(_[M].object),delete _[M];delete x[y]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let x in n){let y=n[x];if(y[g.id]===void 0)continue;let _=y[g.id];for(let M in _)l(_[M].object),delete _[M];delete y[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Of(r,e,t){let n;function i(s,o,a){a!==0&&(r.drawArraysInstanced(n,s,o,a),t.update(o,n,a))}this.setMode=function(s){n=s},this.render=function(s,o){r.drawArrays(n,s,o),t.update(o,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,o,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,o,a,l){if(a===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,o,0,l,0,a);let h=0;for(let d=0;d<a;d++)h+=o[d]*l[d];t.update(h,n,1)}}}function Bf(r,e,t,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===Dn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==mi&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Un&&!p)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Ff(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Xn,a=new Ge,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=u+4*f,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,y=u;x!==f;++x,y+=4)o.copy(h[x]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!v)s?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let g=s?0:n,x=4*g,y=m.clippingState||null;l.value=y,y=c(p,d,x,u);for(let _=0;_!==x;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function zf(r){let e=new WeakMap;function t(i,s){return s===Al?i.mapping=Mr:s===Rl&&(i.mapping=br),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Al||s===Rl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let a=new cc(o.height);return a.fromEquirectangularTexture(r,i),e.set(i,a),i.addEventListener("dispose",n),t(a.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Rr=class extends Ss{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yu=[.125,.215,.35,.446,.526,.582],rs=20,cl=new Rr,_u=new re,hl=null,ul=0,dl=0,pl=!1,Bi=(1+Math.sqrt(5))/2,hr=1/Bi,Mu=[new S(-Bi,hr,0),new S(Bi,hr,0),new S(-hr,0,Bi),new S(hr,0,Bi),new S(0,Bi,-hr),new S(0,Bi,hr),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],vi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hl,ul,dl),this._renderer.xr.enabled=pl,e.scissorTest=!1,ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:An,format:Dn,colorSpace:Dr,depthBuffer:!1},i=bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(o){let a=[],l=[],c=[],h=o,d=o-4+1+yu.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>o-4?f=yu[u-o+4-1]:u===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,_=6,M=3,b=2,L=1,T=new Float32Array(M*_*y),N=new Float32Array(b*_*y),F=new Float32Array(L*_*y);for(let V=0;V<y;V++){let q=V%3*2/3-1,G=V>2?0:-1,ee=[q,G,0,q+2/3,G,0,q+2/3,G+1,0,q,G,0,q+2/3,G+1,0,q,G+1,0];T.set(ee,M*_*V),N.set(x,b*_*V);let se=[V,V,V,V,V,V];F.set(se,L*_*V)}let k=new $e;k.setAttribute("position",new Ye(T,M)),k.setAttribute("uv",new Ye(N,b)),k.setAttribute("faceIndex",new Ye(F,L)),a.push(k),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}}(s)),this._blurMaterial=function(o,a,l){let c=new Float32Array(rs),h=new S(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:lh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return i}_compileMaterial(e){let t=new be(this._lodPlanes[0],e);this._renderer.compile(t,cl)}_sceneToCubeUV(e,t,n,i){let s=new Pt(90,1,t,n),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(_u),l.toneMapping=0,l.autoClear=!1;let d=new wt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new be(new ht,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(_u),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,o[v],0),s.lookAt(a[v],0,0)):m===1?(s.up.set(0,0,o[v]),s.lookAt(0,a[v],0)):(s.up.set(0,o[v],0),s.lookAt(0,0,a[v]));let g=this._cubeSize;ha(i,m*g,v>2?g:0,g,g),l.setRenderTarget(i),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Mr||e.mapping===br;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let a=this._cubeSize;ha(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,cl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mu[(i-s-1)%Mu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new be(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):rs;v>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let _=0;_<rs;++_){let M=_/f,b=Math.exp(-M*M/2);m.push(b),_===0?g+=b:_<v&&(g+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;let y=this._sizeLods[i];ha(t,3*y*(i>x-4?i-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,cl)}};function bu(r,e,t){let n=new jt(r,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Su(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function wu(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function Hf(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,o=s===Al||s===Rl,a=s===Mr||s===br;if(o||a){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new vi(r)),l=o?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return o&&h&&h.height>0||a&&h&&function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p}(h)?(t===null&&(t=new vi(r)),l=o?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function kf(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vf(r,e,t,n){let i={},s=new WeakMap;function o(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",o),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],y=v[m+1],_=v[m+2];c.push(x,y,y,_,_,x)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,y=m+1,_=m+2;c.push(x,y,y,_,_,x)}}}let p=new(Ed(c)?Fa:Ba)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",o),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return s.get(l)}}}function Gf(r,e,t){let n,i,s;function o(a,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,a*s,c),t.update(l,n,c))}this.setMode=function(a){n=a},this.setIndex=function(a){i=a.type,s=a.bytesPerElement},this.render=function(a,l){r.drawElements(n,l,i,a*s),t.update(l,n,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,a,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<a.length;u++)o(a[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,i,a,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,n,1)}}}function Wf(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function qf(r,e,t){let n=new WeakMap,i=new rt;return{update:function(s,o,a){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let T=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let y=o.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*_*4*h),b=new Oa(M,y,_,h);b.type=Un,b.needsUpdate=!0;let L=4*x;for(let N=0;N<h;N++){let F=v[N],k=m[N],V=g[N],q=y*_*4*N;for(let G=0;G<F.count;G++){let ee=G*L;u===!0&&(i.fromBufferAttribute(F,G),M[q+ee+0]=i.x,M[q+ee+1]=i.y,M[q+ee+2]=i.z,M[q+ee+3]=0),p===!0&&(i.fromBufferAttribute(k,G),M[q+ee+4]=i.x,M[q+ee+5]=i.y,M[q+ee+6]=i.z,M[q+ee+7]=0),f===!0&&(i.fromBufferAttribute(V,G),M[q+ee+8]=i.x,M[q+ee+9]=i.y,M[q+ee+10]=i.z,M[q+ee+11]=V.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new he(y,_)},n.set(o,d),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(r,"morphTargetBaseInfluence",p),a.getUniforms().setValue(r,"morphTargetInfluences",l)}a.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function Xf(r,e,t,n){let i=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(o){let a=n.render.frame,l=o.geometry,c=e.get(o,l);if(i.get(c)!==a&&(e.update(c),i.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),i.get(o)!==a&&(t.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,r.ARRAY_BUFFER),i.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;i.get(h)!==a&&(h.update(),i.set(h,a))}return c},dispose:function(){i=new WeakMap}}}var Ha=class extends $t{constructor(e,t,n,i,s,o,a,l,c,h=1026){if(h!==_s&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=Vi),n===void 0&&h===wr&&(n=Sr),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pd=new $t,Tu=new Ha(1,1),Ld=new Oa,Id=new oc,Ud=new za,Eu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Nr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Eu[i];if(s===void 0&&(s=new Float32Array(i),Eu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Tt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Et(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function lo(r,e){let t=Au[e];t===void 0&&(t=new Int32Array(e),Au[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jf(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Yf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2fv(this.addr,e),Et(t,e)}}function $f(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;r.uniform3fv(this.addr,e),Et(t,e)}}function Zf(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4fv(this.addr,e),Et(t,e)}}function Kf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Pu.set(n),r.uniformMatrix2fv(this.addr,!1,Pu),Et(t,n)}}function Jf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Cu.set(n),r.uniformMatrix3fv(this.addr,!1,Cu),Et(t,n)}}function Qf(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Tt(t,n))return;Ru.set(n),r.uniformMatrix4fv(this.addr,!1,Ru),Et(t,n)}}function em(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function tm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2iv(this.addr,e),Et(t,e)}}function nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;r.uniform3iv(this.addr,e),Et(t,e)}}function im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4iv(this.addr,e),Et(t,e)}}function rm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function sm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;r.uniform2uiv(this.addr,e),Et(t,e)}}function am(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;r.uniform3uiv(this.addr,e),Et(t,e)}}function om(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;r.uniform4uiv(this.addr,e),Et(t,e)}}function lm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Tu.compareFunction=515,s=Tu):s=Pd,t.setTexture2D(e||s,i)}function cm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Id,i)}function hm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ud,i)}function um(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ld,i)}function dm(r,e){r.uniform1fv(this.addr,e)}function pm(r,e){let t=Nr(e,this.size,2);r.uniform2fv(this.addr,t)}function fm(r,e){let t=Nr(e,this.size,3);r.uniform3fv(this.addr,t)}function mm(r,e){let t=Nr(e,this.size,4);r.uniform4fv(this.addr,t)}function gm(r,e){let t=Nr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function vm(r,e){let t=Nr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function xm(r,e){let t=Nr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ym(r,e){r.uniform1iv(this.addr,e)}function _m(r,e){r.uniform2iv(this.addr,e)}function Mm(r,e){r.uniform3iv(this.addr,e)}function bm(r,e){r.uniform4iv(this.addr,e)}function Sm(r,e){r.uniform1uiv(this.addr,e)}function wm(r,e){r.uniform2uiv(this.addr,e)}function Tm(r,e){r.uniform3uiv(this.addr,e)}function Em(r,e){r.uniform4uiv(this.addr,e)}function Am(r,e,t){let n=this.cache,i=e.length,s=lo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Pd,s[o])}function Rm(r,e,t){let n=this.cache,i=e.length,s=lo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Id,s[o])}function Cm(r,e,t){let n=this.cache,i=e.length,s=lo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ud,s[o])}function Pm(r,e,t){let n=this.cache,i=e.length,s=lo(t,i);Tt(n,s)||(r.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ld,s[o])}var hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return jf;case 35664:return Yf;case 35665:return $f;case 35666:return Zf;case 35674:return Kf;case 35675:return Jf;case 35676:return Qf;case 5124:case 35670:return em;case 35667:case 35671:return tm;case 35668:case 35672:return nm;case 35669:case 35673:return im;case 5125:return rm;case 36294:return sm;case 36295:return am;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}(t.type)}},uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return dm;case 35664:return pm;case 35665:return fm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return ym;case 35667:case 35671:return _m;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return Sm;case 36294:return wm;case 36295:return Tm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}(t.type)}},dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function Lu(r,e){r.seq.push(e),r.map[e.id]=e}function Lm(r,e,t){let n=r.name,i=n.length;for(fl.lastIndex=0;;){let s=fl.exec(n),o=fl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===i){Lu(t,c===void 0?new hc(a,r,e):new uc(a,r,e));break}{let h=t.map[a];h===void 0&&(h=new dc(a),Lu(t,h)),t=h}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Lm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Iu(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Im=0,Uu=new Ge;function Du(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+function(a,l){let c=a.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(e),o)}return i}function Um(r,e){let t=function(n){Je._getMatrix(Uu,Je.workingColorSpace,n);let i=`mat3( ${Uu.elements.map(s=>s.toFixed(4))} )`;switch(Je.getTransfer(n)){case oo:return[i,"LinearTransferOETF"];case it:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}}(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dm(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ua=new S;function Nm(){return Je.getLuminanceCoefficients(ua),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ua.x.toFixed(4)}, ${ua.y.toFixed(4)}, ${ua.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ss(r){return r!==""}function Nu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ou(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(r){return r.replace(Om,Fm)}var Bm=new Map;function Fm(r,e){let t=qe[e];if(t===void 0){let n=Bm.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return pc(t)}var zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(r){return r.replace(zm,Hm)}function Hm(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Fu(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function km(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=function(k){let V="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===1?V="SHADOWMAP_TYPE_PCF":k.shadowMapType===2?V="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===3&&(V="SHADOWMAP_TYPE_VSM"),V}(t),c=function(k){let V="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case Mr:case br:V="ENVMAP_TYPE_CUBE";break;case ao:V="ENVMAP_TYPE_CUBE_UV"}return V}(t),h=function(k){let V="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===br&&(V="ENVMAP_MODE_REFRACTION"),V}(t),d=function(k){let V="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case 0:V="ENVMAP_BLENDING_MULTIPLY";break;case 1:V="ENVMAP_BLENDING_MIX";break;case 2:V="ENVMAP_BLENDING_ADD"}return V}(t),u=function(k){let V=k.envMapCubeUVHeight;if(V===null)return null;let q=Math.log2(V)-2,G=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:G,maxMip:q}}(t),p=function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",k.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}(t),f=function(k){let V=[];for(let q in k){let G=k[q];G!==!1&&V.push("#define "+q+" "+G)}return V.join(`
`)}(s),v=i.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ss).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ss).join(`
`),g.length>0&&(g+=`
`)):(m=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),g=[Fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?qe.tonemapping_pars_fragment:"",t.toneMapping!==0?Dm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Um("linearToOutputTexel",t.outputColorSpace),Nm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ss).join(`
`)),o=pc(o),o=Nu(o,t),o=Ou(o,t),a=pc(a),a=Nu(a,t),a=Ou(a,t),o=Bu(o),a=Bu(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+m+o,_=x+g+a,M=Iu(i,i.VERTEX_SHADER,y),b=Iu(i,i.FRAGMENT_SHADER,_);function L(k){if(r.debug.checkShaderErrors){let V=i.getProgramInfoLog(v).trim(),q=i.getShaderInfoLog(M).trim(),G=i.getShaderInfoLog(b).trim(),ee=!0,se=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(ee=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,M,b);else{let le=Du(i,M,"vertex"),ae=Du(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+V+`
`+le+`
`+ae)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):q!==""&&G!==""||(se=!1);se&&(k.diagnostics={runnable:ee,programLog:V,vertexShader:{log:q,prefix:m},fragmentShader:{log:G,prefix:g}})}i.deleteShader(M),i.deleteShader(b),T=new _r(i,v),N=function(V,q){let G={},ee=V.getProgramParameter(q,V.ACTIVE_ATTRIBUTES);for(let se=0;se<ee;se++){let le=V.getActiveAttrib(q,se),ae=le.name,ge=1;le.type===V.FLOAT_MAT2&&(ge=2),le.type===V.FLOAT_MAT3&&(ge=3),le.type===V.FLOAT_MAT4&&(ge=4),G[ae]={type:le.type,location:V.getAttribLocation(q,ae),locationSize:ge}}return G}(i,v)}let T,N;i.attachShader(v,M),i.attachShader(v,b),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v),this.getUniforms=function(){return T===void 0&&L(this),T},this.getAttributes=function(){return N===void 0&&L(this),N};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(v,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Im++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=b,this}var Vm=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mc(e),t.set(e,n)),n}},mc=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Gm(r,e,t,n,i,s,o){let a=new bs,l=new fc,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,y,_){let M=y.fog,b=_.geometry,L=m.isMeshStandardMaterial?y.environment:null,T=(m.isMeshStandardMaterial?t:e).get(m.envMap||L),N=T&&T.mapping===ao?T.image.height:null,F=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let k=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,V=k!==void 0?k.length:0,q,G,ee,se,le=0;if(b.morphAttributes.position!==void 0&&(le=1),b.morphAttributes.normal!==void 0&&(le=2),b.morphAttributes.color!==void 0&&(le=3),F){let mt=In[F];q=mt.vertexShader,G=mt.fragmentShader}else q=m.vertexShader,G=m.fragmentShader,l.update(m),ee=l.getVertexShaderID(m),se=l.getFragmentShaderID(m);let ae=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),Ae=_.isInstancedMesh===!0,oe=_.isBatchedMesh===!0,ue=!!m.map,ve=!!m.matcap,xe=!!T,fe=!!m.aoMap,C=!!m.lightMap,A=!!m.bumpMap,z=!!m.normalMap,H=!!m.displacementMap,U=!!m.emissiveMap,O=!!m.metalnessMap,w=!!m.roughnessMap,P=m.anisotropy>0,D=m.clearcoat>0,J=m.dispersion>0,B=m.iridescence>0,Q=m.sheen>0,R=m.transmission>0,I=P&&!!m.anisotropyMap,Y=D&&!!m.clearcoatMap,W=D&&!!m.clearcoatNormalMap,K=D&&!!m.clearcoatRoughnessMap,ie=B&&!!m.iridescenceMap,ce=B&&!!m.iridescenceThicknessMap,me=Q&&!!m.sheenColorMap,pe=Q&&!!m.sheenRoughnessMap,Ne=!!m.specularMap,Re=!!m.specularColorMap,Ie=!!m.specularIntensityMap,de=R&&!!m.transmissionMap,Se=R&&!!m.thicknessMap,Le=!!m.gradientMap,He=!!m.alphaMap,ye=m.alphaTest>0,we=!!m.alphaHash,We=!!m.extensions,Qe=0;m.toneMapped&&(ae!==null&&ae.isXRRenderTarget!==!0||(Qe=r.toneMapping));let X={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:G,defines:m.defines,customVertexShaderID:ee,customFragmentShaderID:se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:oe,batchingColor:oe&&_._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&_.instanceColor!==null,instancingMorph:Ae&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ae===null?r.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Dr,alphaToCoverage:!!m.alphaToCoverage,map:ue,matcap:ve,envMap:xe,envMapMode:xe&&T.mapping,envMapCubeUVHeight:N,aoMap:fe,lightMap:C,bumpMap:A,normalMap:z,displacementMap:u&&H,emissiveMap:U,normalMapObjectSpace:z&&m.normalMapType===1,normalMapTangentSpace:z&&m.normalMapType===0,metalnessMap:O,roughnessMap:w,anisotropy:P,anisotropyMap:I,clearcoat:D,clearcoatMap:Y,clearcoatNormalMap:W,clearcoatRoughnessMap:K,dispersion:J,iridescence:B,iridescenceMap:ie,iridescenceThicknessMap:ce,sheen:Q,sheenColorMap:me,sheenRoughnessMap:pe,specularMap:Ne,specularColorMap:Re,specularIntensityMap:Ie,transmission:R,transmissionMap:de,thicknessMap:Se,gradientMap:Le,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:He,alphaTest:ye,alphaHash:we,combine:m.combine,mapUv:ue&&v(m.map.channel),aoMapUv:fe&&v(m.aoMap.channel),lightMapUv:C&&v(m.lightMap.channel),bumpMapUv:A&&v(m.bumpMap.channel),normalMapUv:z&&v(m.normalMap.channel),displacementMapUv:H&&v(m.displacementMap.channel),emissiveMapUv:U&&v(m.emissiveMap.channel),metalnessMapUv:O&&v(m.metalnessMap.channel),roughnessMapUv:w&&v(m.roughnessMap.channel),anisotropyMapUv:I&&v(m.anisotropyMap.channel),clearcoatMapUv:Y&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:W&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:pe&&v(m.sheenRoughnessMap.channel),specularMapUv:Ne&&v(m.specularMap.channel),specularColorMapUv:Re&&v(m.specularColorMap.channel),specularIntensityMapUv:Ie&&v(m.specularIntensityMap.channel),transmissionMapUv:de&&v(m.transmissionMap.channel),thicknessMapUv:Se&&v(m.thicknessMap.channel),alphaMapUv:He&&v(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(z||P),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(ue||He),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ge,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:le,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:Qe,decodeVideoTexture:ue&&m.map.isVideoTexture===!0&&Je.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:U&&m.emissiveMap.isVideoTexture===!0&&Je.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:We&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&m.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&(function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}(g,m),function(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let y=In[g];x=Mi.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let y=0,_=h.length;y<_;y++){let M=h[y];if(M.cacheKey===g){x=M,++x.usedTimes;break}}return x===void 0&&(x=new km(r,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Wm(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function qm(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function zu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Hu(){let r=[],e=0,t=[],n=[],i=[];function s(o,a,l,c,h,d){let u=r[e];return u===void 0?(u={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:d},r[e]=u):(u.id=o.id,u.object=o,u.geometry=a,u.material=l,u.groupOrder=c,u.renderOrder=o.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let o=e,a=r.length;o<a;o++){let l=r[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){t.length>1&&t.sort(o||qm),n.length>1&&n.sort(a||zu),i.length>1&&i.sort(a||zu)}}}function Xm(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Hu,r.set(e,[i])):t>=n.length?(i=new Hu,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function jm(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new re};break;case"SpotLight":t={position:new S,direction:new S,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var Ym=0;function $m(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Zm(r){let e=new jm,t=function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new S);let i=new S,s=new ze,o=new ze;return{setup:function(a){let l=0,c=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,u=0,p=0,f=0,v=0,m=0,g=0,x=0,y=0,_=0,M=0;a.sort($m);for(let L=0,T=a.length;L<T;L++){let N=a[L],F=N.color,k=N.intensity,V=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)l+=F.r*k,c+=F.g*k,h+=F.b*k;else if(N.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(N.sh.coefficients[G],k);M++}else if(N.isDirectionalLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,se=t.get(N);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,n.directionalShadow[d]=se,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=N.shadow.matrix,m++}n.directional[d]=G,d++}else if(N.isSpotLight){let G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(F).multiplyScalar(k),G.distance=V,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,n.spot[p]=G;let ee=N.shadow;if(N.map&&(n.spotLightMap[y]=N.map,y++,ee.updateMatrices(N),N.castShadow&&_++),n.spotLightMatrix[p]=ee.matrix,N.castShadow){let se=t.get(N);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,n.spotShadow[p]=se,n.spotShadowMap[p]=q,x++}p++}else if(N.isRectAreaLight){let G=e.get(N);G.color.copy(F).multiplyScalar(k),G.halfWidth.set(.5*N.width,0,0),G.halfHeight.set(0,.5*N.height,0),n.rectArea[f]=G,f++}else if(N.isPointLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let ee=N.shadow,se=t.get(N);se.shadowIntensity=ee.intensity,se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,se.shadowCameraNear=ee.camera.near,se.shadowCameraFar=ee.camera.far,n.pointShadow[u]=se,n.pointShadowMap[u]=q,n.pointShadowMatrix[u]=N.shadow.matrix,g++}n.point[u]=G,u++}else if(N.isHemisphereLight){let G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(k),G.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[v]=G,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===d&&b.pointLength===u&&b.spotLength===p&&b.rectAreaLength===f&&b.hemiLength===v&&b.numDirectionalShadows===m&&b.numPointShadows===g&&b.numSpotShadows===x&&b.numSpotMaps===y&&b.numLightProbes===M||(n.directional.length=d,n.spot.length=p,n.rectArea.length=f,n.point.length=u,n.hemi.length=v,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=x+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=M,b.directionalLength=d,b.pointLength=u,b.spotLength=p,b.rectAreaLength=f,b.hemiLength=v,b.numDirectionalShadows=m,b.numPointShadows=g,b.numSpotShadows=x,b.numSpotMaps=y,b.numLightProbes=M,n.version=Ym++)},setupView:function(a,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=a.length;v<m;v++){let g=a[v];if(g.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),c++}else if(g.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),d++}else if(g.isRectAreaLight){let x=n.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),o.identity(),s.copy(g.matrixWorld),s.premultiply(f),o.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),u++}else if(g.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function ku(r){let e=new Zm(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function Km(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new ku(r),e.set(t,[s])):n>=i.length?(s=new ku(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var gc=class extends On{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jm(r,e,t){let n=new Ar,i=new he,s=new he,o=new rt,a=new gc({depthPacking:3201}),l=new vc,c={},h=t.maxTextureSize,d={[Qc]:1,[eh]:0,[En]:2},u=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new $e;f.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new be(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(b,L){let T=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jt(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(L,null,T,u,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(L,null,T,p,v,null)}function y(b,L,T,N){let F=null,k=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)F=k;else if(F=T.isPointLight===!0?l:a,r.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let V=F.uuid,q=L.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let ee=G[q];ee===void 0&&(ee=F.clone(),G[q]=ee,L.addEventListener("dispose",M)),F=ee}return F.visible=L.visible,F.wireframe=L.wireframe,F.side=N===3?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:d[L.side],F.alphaMap=L.alphaMap,F.alphaTest=L.alphaTest,F.map=L.map,F.clipShadows=L.clipShadows,F.clippingPlanes=L.clippingPlanes,F.clipIntersection=L.clipIntersection,F.displacementMap=L.displacementMap,F.displacementScale=L.displacementScale,F.displacementBias=L.displacementBias,F.wireframeLinewidth=L.wireframeLinewidth,F.linewidth=L.linewidth,T.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(r.properties.get(F).light=T),F}function _(b,L,T,N,F){if(b.visible===!1)return;if(b.layers.test(L.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let V=e.update(b),q=b.material;if(Array.isArray(q)){let G=V.groups;for(let ee=0,se=G.length;ee<se;ee++){let le=G[ee],ae=q[le.materialIndex];if(ae&&ae.visible){let ge=y(b,ae,N,F);b.onBeforeShadow(r,b,L,T,V,ge,le),r.renderBufferDirect(T,null,V,ge,b,le),b.onAfterShadow(r,b,L,T,V,ge,le)}}}else if(q.visible){let G=y(b,q,N,F);b.onBeforeShadow(r,b,L,T,V,G,null),r.renderBufferDirect(T,null,V,G,b,null),b.onAfterShadow(r,b,L,T,V,G,null)}}let k=b.children;for(let V=0,q=k.length;V<q;V++)_(k[V],L,T,N,F)}function M(b){b.target.removeEventListener("dispose",M);for(let L in c){let T=c[L],N=b.target.uuid;N in T&&(T[N].dispose(),delete T[N])}}this.render=function(b,L,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let N=r.getRenderTarget(),F=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),V=r.state;V.setBlending(0),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let q=g!==3&&this.type===3,G=g===3&&this.type!==3;for(let ee=0,se=b.length;ee<se;ee++){let le=b[ee],ae=le.shadow;if(ae===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(ae.autoUpdate===!1&&ae.needsUpdate===!1)continue;i.copy(ae.mapSize);let ge=ae.getFrameExtents();if(i.multiply(ge),s.copy(ae.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ge.x),i.x=s.x*ge.x,ae.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ge.y),i.y=s.y*ge.y,ae.mapSize.y=s.y)),ae.map===null||q===!0||G===!0){let oe=this.type!==3?{minFilter:bn,magFilter:bn}:{};ae.map!==null&&ae.map.dispose(),ae.map=new jt(i.x,i.y,oe),ae.map.texture.name=le.name+".shadowMap",ae.camera.updateProjectionMatrix()}r.setRenderTarget(ae.map),r.clear();let Ae=ae.getViewportCount();for(let oe=0;oe<Ae;oe++){let ue=ae.getViewport(oe);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),V.viewport(o),ae.updateMatrices(le,oe),n=ae.getFrustum(),_(L,T,ae.camera,le,this.type)}ae.isPointLightShadow!==!0&&this.type===3&&x(ae,T),ae.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(N,F,k)}}var Qm={[Qp]:1,[tf]:6,[rf]:7,[nf]:5,[ef]:0,[af]:2,[of]:4,[sf]:3};function e0(r,e){let t=new function(){let w=!1,P=new rt,D=null,J=new rt(0,0,0,0);return{setMask:function(B){D===B||w||(r.colorMask(B,B,B,B),D=B)},setLocked:function(B){w=B},setClear:function(B,Q,R,I,Y){Y===!0&&(B*=I,Q*=I,R*=I),P.set(B,Q,R,I),J.equals(P)===!1&&(r.clearColor(B,Q,R,I),J.copy(P))},reset:function(){w=!1,D=null,J.set(-1,0,0,0)}}},n=new function(){let w=!1,P=!1,D=null,J=null,B=null;return{setReversed:function(Q){if(P!==Q){let R=e.get("EXT_clip_control");P?R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT):R.clipControlEXT(R.LOWER_LEFT_EXT,R.NEGATIVE_ONE_TO_ONE_EXT);let I=B;B=null,this.setClear(I)}P=Q},getReversed:function(){return P},setTest:function(Q){Q?xe(r.DEPTH_TEST):fe(r.DEPTH_TEST)},setMask:function(Q){D===Q||w||(r.depthMask(Q),D=Q)},setFunc:function(Q){if(P&&(Q=Qm[Q]),J!==Q){switch(Q){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}J=Q}},setLocked:function(Q){w=Q},setClear:function(Q){B!==Q&&(P&&(Q=1-Q),r.clearDepth(Q),B=Q)},reset:function(){w=!1,D=null,J=null,B=null,P=!1}}},i=new function(){let w=!1,P=null,D=null,J=null,B=null,Q=null,R=null,I=null,Y=null;return{setTest:function(W){w||(W?xe(r.STENCIL_TEST):fe(r.STENCIL_TEST))},setMask:function(W){P===W||w||(r.stencilMask(W),P=W)},setFunc:function(W,K,ie){D===W&&J===K&&B===ie||(r.stencilFunc(W,K,ie),D=W,J=K,B=ie)},setOp:function(W,K,ie){Q===W&&R===K&&I===ie||(r.stencilOp(W,K,ie),Q=W,R=K,I=ie)},setLocked:function(W){w=W},setClear:function(W){Y!==W&&(r.clearStencil(W),Y=W)},reset:function(){w=!1,P=null,D=null,J=null,B=null,Q=null,R=null,I=null,Y=null}}},s=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,x=null,y=null,_=new re(0,0,0),M=0,b=!1,L=null,T=null,N=null,F=null,k=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,G=0,ee=r.getParameter(r.VERSION);ee.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(ee)[1]),q=G>=1):ee.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),q=G>=2);let se=null,le={},ae=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),Ae=new rt().fromArray(ae),oe=new rt().fromArray(ge);function ue(w,P,D,J){let B=new Uint8Array(4),Q=r.createTexture();r.bindTexture(w,Q),r.texParameteri(w,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(w,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let R=0;R<D;R++)w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY?r.texImage3D(P,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,B):r.texImage2D(P+R,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,B);return Q}let ve={};function xe(w){a[w]!==!0&&(r.enable(w),a[w]=!0)}function fe(w){a[w]!==!1&&(r.disable(w),a[w]=!1)}ve[r.TEXTURE_2D]=ue(r.TEXTURE_2D,r.TEXTURE_2D,1),ve[r.TEXTURE_CUBE_MAP]=ue(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[r.TEXTURE_2D_ARRAY]=ue(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ve[r.TEXTURE_3D]=ue(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),xe(r.DEPTH_TEST),n.setFunc(3),H(!1),U(1),xe(r.CULL_FACE),z(0);let C={[Fi]:r.FUNC_ADD,[Fp]:r.FUNC_SUBTRACT,[zp]:r.FUNC_REVERSE_SUBTRACT};C[103]=r.MIN,C[104]=r.MAX;let A={[Hp]:r.ZERO,[kp]:r.ONE,[Vp]:r.SRC_COLOR,[Tl]:r.SRC_ALPHA,[Yp]:r.SRC_ALPHA_SATURATE,[Xp]:r.DST_COLOR,[Wp]:r.DST_ALPHA,[Gp]:r.ONE_MINUS_SRC_COLOR,[El]:r.ONE_MINUS_SRC_ALPHA,[jp]:r.ONE_MINUS_DST_COLOR,[qp]:r.ONE_MINUS_DST_ALPHA,[$p]:r.CONSTANT_COLOR,[Zp]:r.ONE_MINUS_CONSTANT_COLOR,[Kp]:r.CONSTANT_ALPHA,[Jp]:r.ONE_MINUS_CONSTANT_ALPHA};function z(w,P,D,J,B,Q,R,I,Y,W){if(w!==0){if(u===!1&&(xe(r.BLEND),u=!0),w===5)B=B||P,Q=Q||D,R=R||J,P===f&&B===g||(r.blendEquationSeparate(C[P],C[B]),f=P,g=B),D===v&&J===m&&Q===x&&R===y||(r.blendFuncSeparate(A[D],A[J],A[Q],A[R]),v=D,m=J,x=Q,y=R),I.equals(_)!==!1&&Y===M||(r.blendColor(I.r,I.g,I.b,Y),_.copy(I),M=Y),p=w,b=!1;else if(w!==p||W!==b){if(f===Fi&&g===Fi||(r.blendEquation(r.FUNC_ADD),f=Fi,g=Fi),W)switch(w){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,m=null,x=null,y=null,_.set(0,0,0),M=0,p=w,b=W}}else u===!0&&(fe(r.BLEND),u=!1)}function H(w){L!==w&&(w?r.frontFace(r.CW):r.frontFace(r.CCW),L=w)}function U(w){w!==0?(xe(r.CULL_FACE),w!==T&&(w===1?r.cullFace(r.BACK):w===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):fe(r.CULL_FACE),T=w}function O(w,P,D){w?(xe(r.POLYGON_OFFSET_FILL),F===P&&k===D||(r.polygonOffset(P,D),F=P,k=D)):fe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:xe,disable:fe,bindFramebuffer:function(w,P){return l[w]!==P&&(r.bindFramebuffer(w,P),l[w]=P,w===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=P),w===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=P),!0)},drawBuffers:function(w,P){let D=h,J=!1;if(w){D=c.get(P),D===void 0&&(D=[],c.set(P,D));let B=w.textures;if(D.length!==B.length||D[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,R=B.length;Q<R;Q++)D[Q]=r.COLOR_ATTACHMENT0+Q;D.length=B.length,J=!0}}else D[0]!==r.BACK&&(D[0]=r.BACK,J=!0);J&&r.drawBuffers(D)},useProgram:function(w){return d!==w&&(r.useProgram(w),d=w,!0)},setBlending:z,setMaterial:function(w,P){w.side===2?fe(r.CULL_FACE):xe(r.CULL_FACE);let D=w.side===1;P&&(D=!D),H(D),w.blending===1&&w.transparent===!1?z(0):z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),n.setFunc(w.depthFunc),n.setTest(w.depthTest),n.setMask(w.depthWrite),t.setMask(w.colorWrite);let J=w.stencilWrite;i.setTest(J),J&&(i.setMask(w.stencilWriteMask),i.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),i.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),O(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):fe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:U,setLineWidth:function(w){w!==N&&(q&&r.lineWidth(w),N=w)},setPolygonOffset:O,setScissorTest:function(w){w?xe(r.SCISSOR_TEST):fe(r.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=r.TEXTURE0+V-1),se!==w&&(r.activeTexture(w),se=w)},bindTexture:function(w,P,D){D===void 0&&(D=se===null?r.TEXTURE0+V-1:se);let J=le[D];J===void 0&&(J={type:void 0,texture:void 0},le[D]=J),J.type===w&&J.texture===P||(se!==D&&(r.activeTexture(D),se=D),r.bindTexture(w,P||ve[w]),J.type=w,J.texture=P)},unbindTexture:function(){let w=le[se];w!==void 0&&w.type!==void 0&&(r.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,P){let D=o.get(P);D===void 0&&(D=new WeakMap,o.set(P,D));let J=D.get(w);J===void 0&&(J=r.getUniformBlockIndex(P,w.name),D.set(w,J))},uniformBlockBinding:function(w,P){let D=o.get(P).get(w);s.get(P)!==D&&(r.uniformBlockBinding(P,D,w.__bindingPointIndex),s.set(P,D))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){Ae.equals(w)===!1&&(r.scissor(w.x,w.y,w.z,w.w),Ae.copy(w))},viewport:function(w){oe.equals(w)===!1&&(r.viewport(w.x,w.y,w.z,w.w),oe.copy(w))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),a={},se=null,le={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,x=null,y=null,_=new re(0,0,0),M=0,b=!1,L=null,T=null,N=null,F=null,k=null,Ae.set(0,0,r.canvas.width,r.canvas.height),oe.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function Vu(r,e,t,n){let i=function(s){switch(s){case mi:case vd:return{byteLength:1,components:1};case ys:case xd:case An:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Vi:case th:case Un:return{byteLength:4,components:1};case yd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(t){case _d:case bd:return r*e;case Sd:return r*e*2;case rh:case sh:return r*e/i.components*i.byteLength;case wd:case ah:return r*e*2/i.components*i.byteLength;case Md:return r*e*3/i.components*i.byteLength;case Dn:case oh:return r*e*4/i.components*i.byteLength;case Aa:case Ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ca:case Pa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Ul:return Math.max(r,16)*Math.max(e,8)/4;case Pl:case Il:return Math.max(r,8)*Math.max(e,8)/2;case Dl:case Nl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Bl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case La:case Kl:case Jl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Td:case Ql:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ec:case tc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t0(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,A){return p?new OffscreenCanvas(C,A):Da("canvas")}function v(C,A,z){let H=1,U=fe(C);if((U.width>z||U.height>z)&&(H=z/Math.max(U.width,U.height)),H<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let O=Math.floor(H*U.width),w=Math.floor(H*U.height);d===void 0&&(d=f(O,w));let P=A?f(O,w):d;return P.width=O,P.height=w,P.getContext("2d").drawImage(C,0,0,O,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+O+"x"+w+")."),P}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),C}return C}function m(C){return C.generateMipmaps}function g(C){r.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(C,A,z,H,U=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let O=A;if(A===r.RED&&(z===r.FLOAT&&(O=r.R32F),z===r.HALF_FLOAT&&(O=r.R16F),z===r.UNSIGNED_BYTE&&(O=r.R8)),A===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(O=r.R8UI),z===r.UNSIGNED_SHORT&&(O=r.R16UI),z===r.UNSIGNED_INT&&(O=r.R32UI),z===r.BYTE&&(O=r.R8I),z===r.SHORT&&(O=r.R16I),z===r.INT&&(O=r.R32I)),A===r.RG&&(z===r.FLOAT&&(O=r.RG32F),z===r.HALF_FLOAT&&(O=r.RG16F),z===r.UNSIGNED_BYTE&&(O=r.RG8)),A===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(O=r.RG8UI),z===r.UNSIGNED_SHORT&&(O=r.RG16UI),z===r.UNSIGNED_INT&&(O=r.RG32UI),z===r.BYTE&&(O=r.RG8I),z===r.SHORT&&(O=r.RG16I),z===r.INT&&(O=r.RG32I)),A===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(O=r.RGB8UI),z===r.UNSIGNED_SHORT&&(O=r.RGB16UI),z===r.UNSIGNED_INT&&(O=r.RGB32UI),z===r.BYTE&&(O=r.RGB8I),z===r.SHORT&&(O=r.RGB16I),z===r.INT&&(O=r.RGB32I)),A===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(O=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(O=r.RGBA16UI),z===r.UNSIGNED_INT&&(O=r.RGBA32UI),z===r.BYTE&&(O=r.RGBA8I),z===r.SHORT&&(O=r.RGBA16I),z===r.INT&&(O=r.RGBA32I)),A===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(O=r.RGB9_E5),A===r.RGBA){let w=U?oo:Je.getTransfer(H);z===r.FLOAT&&(O=r.RGBA32F),z===r.HALF_FLOAT&&(O=r.RGBA16F),z===r.UNSIGNED_BYTE&&(O=w===it?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(O=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(O=r.RGB5_A1)}return O!==r.R16F&&O!==r.R32F&&O!==r.RG16F&&O!==r.RG32F&&O!==r.RGBA16F&&O!==r.RGBA32F||e.get("EXT_color_buffer_float"),O}function _(C,A){let z;return C?A===null||A===Vi||A===Sr?z=r.DEPTH24_STENCIL8:A===Un?z=r.DEPTH32F_STENCIL8:A===ys&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Sr?z=r.DEPTH_COMPONENT24:A===Un?z=r.DEPTH_COMPONENT32F:A===ys&&(z=r.DEPTH_COMPONENT16),z}function M(C,A){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==bn&&C.minFilter!==Yn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function b(C){let A=C.target;A.removeEventListener("dispose",b),function(z){let H=n.get(z);if(H.__webglInit===void 0)return;let U=z.source,O=u.get(U);if(O){let w=O[H.__cacheKey];w.usedTimes--,w.usedTimes===0&&T(z),Object.keys(O).length===0&&u.delete(U)}n.remove(z)}(A),A.isVideoTexture&&h.delete(A)}function L(C){let A=C.target;A.removeEventListener("dispose",L),function(z){let H=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(H.__webglFramebuffer[O]))for(let w=0;w<H.__webglFramebuffer[O].length;w++)r.deleteFramebuffer(H.__webglFramebuffer[O][w]);else r.deleteFramebuffer(H.__webglFramebuffer[O]);H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer[O])}else{if(Array.isArray(H.__webglFramebuffer))for(let O=0;O<H.__webglFramebuffer.length;O++)r.deleteFramebuffer(H.__webglFramebuffer[O]);else r.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&r.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&r.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let O=0;O<H.__webglColorRenderbuffer.length;O++)H.__webglColorRenderbuffer[O]&&r.deleteRenderbuffer(H.__webglColorRenderbuffer[O]);H.__webglDepthRenderbuffer&&r.deleteRenderbuffer(H.__webglDepthRenderbuffer)}let U=z.textures;for(let O=0,w=U.length;O<w;O++){let P=n.get(U[O]);P.__webglTexture&&(r.deleteTexture(P.__webglTexture),o.memory.textures--),n.remove(U[O])}n.remove(z)}(A)}function T(C){let A=n.get(C);r.deleteTexture(A.__webglTexture);let z=C.source;delete u.get(z)[A.__cacheKey],o.memory.textures--}let N=0;function F(C,A){let z=n.get(C);if(C.isVideoTexture&&function(H){let U=o.render.frame;h.get(H)!==U&&(h.set(H,U),H.update())}(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){let H=C.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(H.complete!==!1)return void se(z,C,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+A)}let k={[ki]:r.REPEAT,[xs]:r.CLAMP_TO_EDGE,[Cl]:r.MIRRORED_REPEAT},V={[bn]:r.NEAREST,[lf]:r.NEAREST_MIPMAP_NEAREST,[qs]:r.NEAREST_MIPMAP_LINEAR,[Yn]:r.LINEAR,[ko]:r.LINEAR_MIPMAP_NEAREST,[pi]:r.LINEAR_MIPMAP_LINEAR},q={[cf]:r.NEVER,[gf]:r.ALWAYS,[hf]:r.LESS,[df]:r.LEQUAL,[uf]:r.EQUAL,[mf]:r.GEQUAL,[pf]:r.GREATER,[ff]:r.NOTEQUAL};function G(C,A){if(A.type!==Un||e.has("OES_texture_float_linear")!==!1||A.magFilter!==Yn&&A.magFilter!==ko&&A.magFilter!==qs&&A.magFilter!==pi&&A.minFilter!==Yn&&A.minFilter!==ko&&A.minFilter!==qs&&A.minFilter!==pi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,k[A.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,k[A.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,k[A.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,V[A.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,q[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bn||A.minFilter!==qs&&A.minFilter!==pi||A.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ee(C,A){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",b));let H=A.source,U=u.get(H);U===void 0&&(U={},u.set(H,U));let O=function(w){let P=[];return P.push(w.wrapS),P.push(w.wrapT),P.push(w.wrapR||0),P.push(w.magFilter),P.push(w.minFilter),P.push(w.anisotropy),P.push(w.internalFormat),P.push(w.format),P.push(w.type),P.push(w.generateMipmaps),P.push(w.premultiplyAlpha),P.push(w.flipY),P.push(w.unpackAlignment),P.push(w.colorSpace),P.join()}(A);if(O!==C.__cacheKey){U[O]===void 0&&(U[O]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,z=!0),U[O].usedTimes++;let w=U[C.__cacheKey];w!==void 0&&(U[C.__cacheKey].usedTimes--,w.usedTimes===0&&T(A)),C.__cacheKey=O,C.__webglTexture=U[O].texture}return z}function se(C,A,z){let H=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(H=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(H=r.TEXTURE_3D);let U=ee(C,A),O=A.source;t.bindTexture(H,C.__webglTexture,r.TEXTURE0+z);let w=n.get(O);if(O.version!==w.__version||U===!0){t.activeTexture(r.TEXTURE0+z);let P=Je.getPrimaries(Je.workingColorSpace),D=A.colorSpace===gr?null:Je.getPrimaries(A.colorSpace),J=A.colorSpace===gr||P===D?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let B=v(A.image,!1,i.maxTextureSize);B=xe(A,B);let Q=s.convert(A.format,A.colorSpace),R=s.convert(A.type),I,Y=y(A.internalFormat,Q,R,A.colorSpace,A.isVideoTexture);G(H,A);let W=A.mipmaps,K=A.isVideoTexture!==!0,ie=w.__version===void 0||U===!0,ce=O.dataReady,me=M(A,B);if(A.isDepthTexture)Y=_(A.format===wr,A.type),ie&&(K?t.texStorage2D(r.TEXTURE_2D,1,Y,B.width,B.height):t.texImage2D(r.TEXTURE_2D,0,Y,B.width,B.height,0,Q,R,null));else if(A.isDataTexture)if(W.length>0){K&&ie&&t.texStorage2D(r.TEXTURE_2D,me,Y,W[0].width,W[0].height);for(let pe=0,Ne=W.length;pe<Ne;pe++)I=W[pe],K?ce&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,I.width,I.height,Q,R,I.data):t.texImage2D(r.TEXTURE_2D,pe,Y,I.width,I.height,0,Q,R,I.data);A.generateMipmaps=!1}else K?(ie&&t.texStorage2D(r.TEXTURE_2D,me,Y,B.width,B.height),ce&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,B.width,B.height,Q,R,B.data)):t.texImage2D(r.TEXTURE_2D,0,Y,B.width,B.height,0,Q,R,B.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){K&&ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,Y,W[0].width,W[0].height,B.depth);for(let pe=0,Ne=W.length;pe<Ne;pe++)if(I=W[pe],A.format!==Dn)if(Q!==null)if(K){if(ce)if(A.layerUpdates.size>0){let Re=Vu(I.width,I.height,A.format,A.type);for(let Ie of A.layerUpdates){let de=I.data.subarray(Ie*Re/I.data.BYTES_PER_ELEMENT,(Ie+1)*Re/I.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,Ie,I.width,I.height,1,Q,de)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,0,I.width,I.height,B.depth,Q,I.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,pe,Y,I.width,I.height,B.depth,0,I.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?ce&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,pe,0,0,0,I.width,I.height,B.depth,Q,R,I.data):t.texImage3D(r.TEXTURE_2D_ARRAY,pe,Y,I.width,I.height,B.depth,0,Q,R,I.data)}else{K&&ie&&t.texStorage2D(r.TEXTURE_2D,me,Y,W[0].width,W[0].height);for(let pe=0,Ne=W.length;pe<Ne;pe++)I=W[pe],A.format!==Dn?Q!==null?K?ce&&t.compressedTexSubImage2D(r.TEXTURE_2D,pe,0,0,I.width,I.height,Q,I.data):t.compressedTexImage2D(r.TEXTURE_2D,pe,Y,I.width,I.height,0,I.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?ce&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,I.width,I.height,Q,R,I.data):t.texImage2D(r.TEXTURE_2D,pe,Y,I.width,I.height,0,Q,R,I.data)}else if(A.isDataArrayTexture)if(K){if(ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,me,Y,B.width,B.height,B.depth),ce)if(A.layerUpdates.size>0){let pe=Vu(B.width,B.height,A.format,A.type);for(let Ne of A.layerUpdates){let Re=B.data.subarray(Ne*pe/B.data.BYTES_PER_ELEMENT,(Ne+1)*pe/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ne,B.width,B.height,1,Q,R,Re)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,Q,R,B.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Y,B.width,B.height,B.depth,0,Q,R,B.data);else if(A.isData3DTexture)K?(ie&&t.texStorage3D(r.TEXTURE_3D,me,Y,B.width,B.height,B.depth),ce&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,Q,R,B.data)):t.texImage3D(r.TEXTURE_3D,0,Y,B.width,B.height,B.depth,0,Q,R,B.data);else if(A.isFramebufferTexture){if(ie)if(K)t.texStorage2D(r.TEXTURE_2D,me,Y,B.width,B.height);else{let pe=B.width,Ne=B.height;for(let Re=0;Re<me;Re++)t.texImage2D(r.TEXTURE_2D,Re,Y,pe,Ne,0,Q,R,null),pe>>=1,Ne>>=1}}else if(W.length>0){if(K&&ie){let pe=fe(W[0]);t.texStorage2D(r.TEXTURE_2D,me,Y,pe.width,pe.height)}for(let pe=0,Ne=W.length;pe<Ne;pe++)I=W[pe],K?ce&&t.texSubImage2D(r.TEXTURE_2D,pe,0,0,Q,R,I):t.texImage2D(r.TEXTURE_2D,pe,Y,Q,R,I);A.generateMipmaps=!1}else if(K){if(ie){let pe=fe(B);t.texStorage2D(r.TEXTURE_2D,me,Y,pe.width,pe.height)}ce&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q,R,B)}else t.texImage2D(r.TEXTURE_2D,0,Y,Q,R,B);m(A)&&g(H),w.__version=O.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function le(C,A,z,H,U,O){let w=s.convert(z.format,z.colorSpace),P=s.convert(z.type),D=y(z.internalFormat,w,P,z.colorSpace),J=n.get(A),B=n.get(z);if(B.__renderTarget=A,!J.__hasExternalTextures){let Q=Math.max(1,A.width>>O),R=Math.max(1,A.height>>O);U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?t.texImage3D(U,O,D,Q,R,A.depth,0,w,P,null):t.texImage2D(U,O,D,Q,R,0,w,P,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),ve(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,H,U,B.__webglTexture,0,ue(A)):(U===r.TEXTURE_2D||U>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,H,U,B.__webglTexture,O),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ae(C,A,z){if(r.bindRenderbuffer(r.RENDERBUFFER,C),A.depthBuffer){let H=A.depthTexture,U=H&&H.isDepthTexture?H.type:null,O=_(A.stencilBuffer,U),w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,P=ue(A);ve(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,P,O,A.width,A.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,P,O,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,O,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,w,r.RENDERBUFFER,C)}else{let H=A.textures;for(let U=0;U<H.length;U++){let O=H[U],w=s.convert(O.format,O.colorSpace),P=s.convert(O.type),D=y(O.internalFormat,w,P,O.colorSpace),J=ue(A);z&&ve(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,D,A.width,A.height):ve(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,D,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,D,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(C){let A=n.get(C),z=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let H=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),H){let U=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,H.removeEventListener("dispose",U)};H.addEventListener("dispose",U),A.__depthDisposeCallback=U}A.__boundDepthTexture=H}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,H),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(U.depthTexture);O.__renderTarget=U,O.__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),F(U.depthTexture,0);let w=O.__webglTexture,P=ue(U);if(U.depthTexture.format===_s)ve(U)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0,P):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,w,0);else{if(U.depthTexture.format!==wr)throw new Error("Unknown depthTexture format");ve(U)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0,P):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,w,0)}})(A.__webglFramebuffer,C)}else if(z){A.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[H]),A.__webglDepthbuffer[H]===void 0)A.__webglDepthbuffer[H]=r.createRenderbuffer(),ae(A.__webglDepthbuffer[H],C,!1);else{let U=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,O=A.__webglDepthbuffer[H];r.bindRenderbuffer(r.RENDERBUFFER,O),r.framebufferRenderbuffer(r.FRAMEBUFFER,U,r.RENDERBUFFER,O)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),ae(A.__webglDepthbuffer,C,!1);else{let H=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,U)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Ae=[],oe=[];function ue(C){return Math.min(i.maxSamples,C.samples)}function ve(C){let A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xe(C,A){let z=C.colorSpace,H=C.format,U=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Dr&&z!==gr&&(Je.getTransfer(z)===it?H===Dn&&U===mi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=N;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),N+=1,C},this.resetTextureUnits=function(){N=0},this.setTexture2D=F,this.setTexture2DArray=function(C,A){let z=n.get(C);C.version>0&&z.__version!==C.version?se(z,C,A):t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+A)},this.setTexture3D=function(C,A){let z=n.get(C);C.version>0&&z.__version!==C.version?se(z,C,A):t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+A)},this.setTextureCube=function(C,A){let z=n.get(C);C.version>0&&z.__version!==C.version?function(H,U,O){if(U.image.length!==6)return;let w=ee(H,U),P=U.source;t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+O);let D=n.get(P);if(P.version!==D.__version||w===!0){t.activeTexture(r.TEXTURE0+O);let J=Je.getPrimaries(Je.workingColorSpace),B=U.colorSpace===gr?null:Je.getPrimaries(U.colorSpace),Q=U.colorSpace===gr||J===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,U.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,U.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let R=U.isCompressedTexture||U.image[0].isCompressedTexture,I=U.image[0]&&U.image[0].isDataTexture,Y=[];for(let de=0;de<6;de++)Y[de]=R||I?I?U.image[de].image:U.image[de]:v(U.image[de],!0,i.maxCubemapSize),Y[de]=xe(U,Y[de]);let W=Y[0],K=s.convert(U.format,U.colorSpace),ie=s.convert(U.type),ce=y(U.internalFormat,K,ie,U.colorSpace),me=U.isVideoTexture!==!0,pe=D.__version===void 0||w===!0,Ne=P.dataReady,Re,Ie=M(U,W);if(G(r.TEXTURE_CUBE_MAP,U),R){me&&pe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ce,W.width,W.height);for(let de=0;de<6;de++){Re=Y[de].mipmaps;for(let Se=0;Se<Re.length;Se++){let Le=Re[Se];U.format!==Dn?K!==null?me?Ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,0,0,Le.width,Le.height,K,Le.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,ce,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?Ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,0,0,Le.width,Le.height,K,ie,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se,ce,Le.width,Le.height,0,K,ie,Le.data)}}}else{if(Re=U.mipmaps,me&&pe){Re.length>0&&Ie++;let de=fe(Y[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ie,ce,de.width,de.height)}for(let de=0;de<6;de++)if(I){me?Ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Y[de].width,Y[de].height,K,ie,Y[de].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ce,Y[de].width,Y[de].height,0,K,ie,Y[de].data);for(let Se=0;Se<Re.length;Se++){let Le=Re[Se].image[de].image;me?Ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,0,0,Le.width,Le.height,K,ie,Le.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,ce,Le.width,Le.height,0,K,ie,Le.data)}}else{me?Ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,K,ie,Y[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ce,K,ie,Y[de]);for(let Se=0;Se<Re.length;Se++){let Le=Re[Se];me?Ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,0,0,K,ie,Le.image[de]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se+1,ce,K,ie,Le.image[de])}}}m(U)&&g(r.TEXTURE_CUBE_MAP),D.__version=P.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}(z,C,A):t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+A)},this.rebindTextures=function(C,A,z){let H=n.get(C);A!==void 0&&le(H.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&ge(C)},this.setupRenderTarget=function(C){let A=C.texture,z=n.get(C),H=n.get(A);C.addEventListener("dispose",L);let U=C.textures,O=C.isWebGLCubeRenderTarget===!0,w=U.length>1;if(w||(H.__webglTexture===void 0&&(H.__webglTexture=r.createTexture()),H.__version=A.version,o.memory.textures++),O){z.__webglFramebuffer=[];for(let P=0;P<6;P++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[P]=[];for(let D=0;D<A.mipmaps.length;D++)z.__webglFramebuffer[P][D]=r.createFramebuffer()}else z.__webglFramebuffer[P]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let P=0;P<A.mipmaps.length;P++)z.__webglFramebuffer[P]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(w)for(let P=0,D=U.length;P<D;P++){let J=n.get(U[P]);J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&ve(C)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let P=0;P<U.length;P++){let D=U[P];z.__webglColorRenderbuffer[P]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[P]);let J=s.convert(D.format,D.colorSpace),B=s.convert(D.type),Q=y(D.internalFormat,J,B,D.colorSpace,C.isXRRenderTarget===!0),R=ue(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,R,Q,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+P,r.RENDERBUFFER,z.__webglColorRenderbuffer[P])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(O){t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture),G(r.TEXTURE_CUBE_MAP,A);for(let P=0;P<6;P++)if(A.mipmaps&&A.mipmaps.length>0)for(let D=0;D<A.mipmaps.length;D++)le(z.__webglFramebuffer[P][D],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,D);else le(z.__webglFramebuffer[P],C,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);m(A)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let P=0,D=U.length;P<D;P++){let J=U[P],B=n.get(J);t.bindTexture(r.TEXTURE_2D,B.__webglTexture),G(r.TEXTURE_2D,J),le(z.__webglFramebuffer,C,J,r.COLOR_ATTACHMENT0+P,r.TEXTURE_2D,0),m(J)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let P=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(P,H.__webglTexture),G(P,A),A.mipmaps&&A.mipmaps.length>0)for(let D=0;D<A.mipmaps.length;D++)le(z.__webglFramebuffer[D],C,A,r.COLOR_ATTACHMENT0,P,D);else le(z.__webglFramebuffer,C,A,r.COLOR_ATTACHMENT0,P,0);m(A)&&g(P),t.unbindTexture()}C.depthBuffer&&ge(C)},this.updateRenderTargetMipmap=function(C){let A=C.textures;for(let z=0,H=A.length;z<H;z++){let U=A[z];if(m(U)){let O=x(C),w=n.get(U).__webglTexture;t.bindTexture(O,w),g(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(ve(C)===!1){let A=C.textures,z=C.width,H=C.height,U=r.COLOR_BUFFER_BIT,O=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,w=n.get(C),P=A.length>1;if(P)for(let D=0;D<A.length;D++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let D=0;D<A.length;D++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(U|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(U|=r.STENCIL_BUFFER_BIT)),P){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,w.__webglColorRenderbuffer[D]);let J=n.get(A[D]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,z,H,0,0,z,H,U,r.NEAREST),l===!0&&(Ae.length=0,oe.length=0,Ae.push(r.COLOR_ATTACHMENT0+D),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ae.push(O),oe.push(O),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,oe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),P)for(let D=0;D<A.length;D++){t.bindFramebuffer(r.FRAMEBUFFER,w.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.RENDERBUFFER,w.__webglColorRenderbuffer[D]);let J=n.get(A[D]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+D,r.TEXTURE_2D,J,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let A=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ve}function n0(r,e){return{convert:function(t,n=""){let i,s=Je.getTransfer(n);if(t===mi)return r.UNSIGNED_BYTE;if(t===nh)return r.UNSIGNED_SHORT_4_4_4_4;if(t===ih)return r.UNSIGNED_SHORT_5_5_5_1;if(t===yd)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===vd)return r.BYTE;if(t===xd)return r.SHORT;if(t===ys)return r.UNSIGNED_SHORT;if(t===th)return r.INT;if(t===Vi)return r.UNSIGNED_INT;if(t===Un)return r.FLOAT;if(t===An)return r.HALF_FLOAT;if(t===_d)return r.ALPHA;if(t===Md)return r.RGB;if(t===Dn)return r.RGBA;if(t===bd)return r.LUMINANCE;if(t===Sd)return r.LUMINANCE_ALPHA;if(t===_s)return r.DEPTH_COMPONENT;if(t===wr)return r.DEPTH_STENCIL;if(t===rh)return r.RED;if(t===sh)return r.RED_INTEGER;if(t===wd)return r.RG;if(t===ah)return r.RG_INTEGER;if(t===oh)return r.RGBA_INTEGER;if(t===Aa||t===Ra||t===Ca||t===Pa)if(s===it){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Aa)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ra)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ca)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Pa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Aa)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ra)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ca)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Pa)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Pl||t===Ll||t===Il||t===Ul){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Pl)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Ll)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Il)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ul)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Dl||t===Nl||t===Ol){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Dl||t===Nl)return s===it?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Ol)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Bl||t===Fl||t===zl||t===Hl||t===kl||t===Vl||t===Gl||t===Wl||t===ql||t===Xl||t===jl||t===Yl||t===$l||t===Zl){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Bl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Fl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===zl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Hl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===kl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Vl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Gl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Wl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ql)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Xl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===jl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Yl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===$l)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Zl)return s===it?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===La||t===Kl||t===Jl){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===La)return s===it?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Kl)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Jl)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Td||t===Ql||t===ec||t===tc){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===La)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Ql)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ec)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===tc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Sr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var xc=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ot=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new $t;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new Yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends gi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,v=new yc,m=t.getContextAttributes(),g=null,x=null,y=[],_=[],M=new he,b=null,L=new Pt;L.viewport=new rt;let T=new Pt;T.viewport=new rt;let N=[L,T],F=new xc,k=null,V=null;function q(oe){let ue=_.indexOf(oe.inputSource);if(ue===-1)return;let ve=y[ue];ve!==void 0&&(ve.update(oe.inputSource,oe.frame,c||o),ve.dispatchEvent({type:oe.type,data:oe.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ee);for(let oe=0;oe<y.length;oe++){let ue=_[oe];ue!==null&&(_[oe]=null,y[oe].disconnect(ue))}k=null,V=null,v.reset(),e.setRenderTarget(g),p=null,u=null,d=null,i=null,x=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}function ee(oe){for(let ue=0;ue<oe.removed.length;ue++){let ve=oe.removed[ue],xe=_.indexOf(ve);xe>=0&&(_[xe]=null,y[xe].disconnect(ve))}for(let ue=0;ue<oe.added.length;ue++){let ve=oe.added[ue],xe=_.indexOf(ve);if(xe===-1){for(let C=0;C<y.length;C++){if(C>=_.length){_.push(ve),xe=C;break}if(_[C]===null){_[C]=ve,xe=C;break}}if(xe===-1)break}let fe=y[xe];fe&&fe.connect(ve)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let ue=y[oe];return ue===void 0&&(ue=new ms,y[oe]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(oe){let ue=y[oe];return ue===void 0&&(ue=new ms,y[oe]=ue),ue.getGripSpace()},this.getHand=function(oe){let ue=y[oe];return ue===void 0&&(ue=new ms,y[oe]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(oe){if(i=oe,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ee),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new jt(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,ve=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?wr:_s,ve=m.stencil?Sr:Vi);let fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(fe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new jt(u.textureWidth,u.textureHeight,{format:Dn,type:mi,depthTexture:new Ha(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let se=new S,le=new S;function ae(oe,ue){ue===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(ue.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(i===null)return;let ue=oe.near,ve=oe.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),F.near=T.near=L.near=ue,F.far=T.far=L.far=ve,k===F.near&&V===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,V=F.far),L.layers.mask=2|oe.layers.mask,T.layers.mask=4|oe.layers.mask,F.layers.mask=L.layers.mask|T.layers.mask;let xe=oe.parent,fe=F.cameras;ae(F,xe);for(let C=0;C<fe.length;C++)ae(fe[C],xe);fe.length===2?function(C,A,z){se.setFromMatrixPosition(A.matrixWorld),le.setFromMatrixPosition(z.matrixWorld);let H=se.distanceTo(le),U=A.projectionMatrix.elements,O=z.projectionMatrix.elements,w=U[14]/(U[10]-1),P=U[14]/(U[10]+1),D=(U[9]+1)/U[5],J=(U[9]-1)/U[5],B=(U[8]-1)/U[0],Q=(O[8]+1)/O[0],R=w*B,I=w*Q,Y=H/(-B+Q),W=Y*-B;if(A.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(W),C.translateZ(Y),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),U[10]===-1)C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let K=w+Y,ie=P+Y,ce=R-W,me=I+(H-W),pe=D*P/ie*K,Ne=J*P/ie*K;C.projectionMatrix.makePerspective(ce,me,pe,Ne,K,ie),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}(F,L,T):F.projectionMatrix.copy(L.projectionMatrix),function(C,A,z){z===null?C.matrix.copy(A.matrixWorld):(C.matrix.copy(z.matrixWorld),C.matrix.invert(),C.matrix.multiply(A.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Ms*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}(oe,F,xe)},this.getCamera=function(){return F},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(oe){l=oe,u!==null&&(u.fixedFoveation=oe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=oe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)};let ge=null,Ae=new Cd;Ae.setAnimationLoop(function(oe,ue){if(h=ue.getViewerPose(c||o),f=ue,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let xe=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,xe=!0);for(let C=0;C<ve.length;C++){let A=ve[C],z=null;if(p!==null)z=p.getViewport(A);else{let U=d.getViewSubImage(u,A);z=U.viewport,C===0&&(e.setRenderTargetTextures(x,U.colorTexture,u.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(x))}let H=N[C];H===void 0&&(H=new Pt,H.layers.enable(C),H.viewport=new rt,N[C]=H),H.matrix.fromArray(A.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(A.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(z.x,z.y,z.width,z.height),C===0&&(F.matrix.copy(H.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),xe===!0&&F.cameras.push(H)}let fe=i.enabledFeatures;if(fe&&fe.includes("depth-sensing")){let C=d.getDepthInformation(ve[0]);C&&C.isValid&&C.texture&&v.init(e,C,i.renderState)}}for(let ve=0;ve<y.length;ve++){let xe=_[ve],fe=y[ve];xe!==null&&fe!==void 0&&fe.update(xe,ue,c||o)}ge&&ge(oe,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),f=null}),this.setAnimationLoop=function(oe){ge=oe},this.dispose=function(){}}},Oi=new Bt,r0=new ze;function s0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let o=e.get(s),a=o.envMap,l=o.envMapRotation;a&&(i.envMap.value=a,Oi.copy(l),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),i.envMapRotation.value.setFromMatrix4(r0.makeRotationFromEuler(Oi)),i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Rd(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,o,a,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(i,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(i,s)):s.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s,o,a):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function a0(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let v=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=o.indexOf(u.__bindingPointIndex);o.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&(function(m){let g=m.uniforms,x=0,y=16;for(let M=0,b=g.length;M<b;M++){let L=Array.isArray(g[M])?g[M]:[g[M]];for(let T=0,N=L.length;T<N;T++){let F=L[T],k=Array.isArray(F.value)?F.value:[F.value];for(let V=0,q=k.length;V<q;V++){let G=c(k[V]),ee=x%y,se=ee%G.boundary,le=ee+se;x+=se,le!==0&&y-le<G.storage&&(x+=y-le),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=G.storage}}}let _=x%y;_>0&&(x+=y-_),m.__size=x,m.__cache={}}(d),p=function(m){let g=function(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=g;let x=r.createBuffer(),y=m.__size,_=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,y,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x}(d),i[d.id]=p,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let v=e.render.frame;s[d.id]!==v&&(function(m){let g=i[m.id],x=m.uniforms,y=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let _=0,M=x.length;_<M;_++){let b=Array.isArray(x[_])?x[_]:[x[_]];for(let L=0,T=b.length;L<T;L++){let N=b[L];if(l(N,_,L,y)===!0){let F=N.__offset,k=Array.isArray(N.value)?N.value:[N.value],V=0;for(let q=0;q<k.length;q++){let G=k[q],ee=c(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,F+V,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,V),V+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(d),s[d.id]=v)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);o=[],i={},s={}}}}var Cr=class{constructor(e={}){let{canvas:t=vf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=0,this.toneMappingExposure=1;let _=this,M=!1,b=0,L=0,T=null,N=-1,F=null,k=new rt,V=new rt,q=null,G=new re(0),ee=0,se=t.width,le=t.height,ae=1,ge=null,Ae=null,oe=new rt(0,0,se,le),ue=new rt(0,0,se,le),ve=!1,xe=new Ar,fe=!1,C=!1,A=new ze,z=new ze,H=new S,U=new rt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function P(){return T===null?ae:1}let D,J,B,Q,R,I,Y,W,K,ie,ce,me,pe,Ne,Re,Ie,de,Se,Le,He,ye,we,We,Qe,X=n;function mt(E,Z){return t.getContext(E,Z)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",ln,!1),t.addEventListener("webglcontextrestored",Ht,!1),t.addEventListener("webglcontextcreationerror",Kt,!1),X===null){let Z="webgl2";if(X=mt(Z,E),X===null)throw mt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function on(){D=new kf(X),D.init(),we=new n0(X,D),J=new Bf(X,D,e,we),B=new e0(X,D),J.reverseDepthBuffer&&u&&B.buffers.depth.setReversed(!0),Q=new Wf(X),R=new Wm,I=new t0(X,D,B,R,J,we,Q),Y=new zf(_),W=new Hf(_),K=new If(X),We=new Nf(X,K),ie=new Vf(X,K,Q,We),ce=new Xf(X,ie,K,Q),Le=new qf(X,J,I),Ie=new Ff(R),me=new Gm(_,Y,W,D,J,We,Ie),pe=new s0(_,R),Ne=new Xm,Re=new Km(D),Se=new Df(_,Y,W,B,ce,p,l),de=new Jm(_,ce,J),Qe=new a0(X,Q,J,B),He=new Of(X,D,Q),ye=new Gf(X,D,Q),Q.programs=me.programs,_.capabilities=J,_.extensions=D,_.properties=R,_.renderLists=Ne,_.shadowMap=de,_.state=B,_.info=Q}on();let et=new _c(_,X);function ln(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=Q.autoReset,Z=de.enabled,te=de.autoUpdate,$=de.needsUpdate,j=de.type;on(),Q.autoReset=E,de.enabled=Z,de.autoUpdate=te,de.needsUpdate=$,de.type=j}function Kt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Hn(E){let Z=E.target;Z.removeEventListener("dispose",Hn),function(te){(function($){let j=R.get($).programs;j!==void 0&&(j.forEach(function(ne){me.releaseProgram(ne)}),$.isShaderMaterial&&me.releaseShaderCache($))})(te),R.remove(te)}(Z)}function ri(E,Z,te){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Ri(E,Z,te),E.side=0,E.needsUpdate=!0,Ri(E,Z,te),E.side=2):Ri(E,Z,te)}this.xr=et,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let E=D.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=D.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(se,le,!1))},this.getSize=function(E){return E.set(se,le)},this.setSize=function(E,Z,te=!0){et.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(se=E,le=Z,t.width=Math.floor(E*ae),t.height=Math.floor(Z*ae),te===!0&&(t.style.width=E+"px",t.style.height=Z+"px"),this.setViewport(0,0,E,Z))},this.getDrawingBufferSize=function(E){return E.set(se*ae,le*ae).floor()},this.setDrawingBufferSize=function(E,Z,te){se=E,le=Z,ae=te,t.width=Math.floor(E*te),t.height=Math.floor(Z*te),this.setViewport(0,0,E,Z)},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(oe)},this.setViewport=function(E,Z,te,$){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,Z,te,$),B.viewport(k.copy(oe).multiplyScalar(ae).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,Z,te,$){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,Z,te,$),B.scissor(V.copy(ue).multiplyScalar(ae).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){B.setScissorTest(ve=E)},this.setOpaqueSort=function(E){ge=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(E=!0,Z=!0,te=!0){let $=0;if(E){let j=!1;if(T!==null){let ne=T.texture.format;j=ne===oh||ne===ah||ne===sh}if(j){let ne=T.texture.type,_e=ne===mi||ne===Vi||ne===ys||ne===Sr||ne===nh||ne===ih,Ce=Se.getClearColor(),Pe=Se.getClearAlpha(),Oe=Ce.r,Te=Ce.g,Ee=Ce.b;_e?(f[0]=Oe,f[1]=Te,f[2]=Ee,f[3]=Pe,X.clearBufferuiv(X.COLOR,0,f)):(v[0]=Oe,v[1]=Te,v[2]=Ee,v[3]=Pe,X.clearBufferiv(X.COLOR,0,v))}else $|=X.COLOR_BUFFER_BIT}Z&&($|=X.DEPTH_BUFFER_BIT),te&&($|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ln,!1),t.removeEventListener("webglcontextrestored",Ht,!1),t.removeEventListener("webglcontextcreationerror",Kt,!1),Ne.dispose(),Re.dispose(),R.dispose(),Y.dispose(),W.dispose(),ce.dispose(),We.dispose(),Qe.dispose(),me.dispose(),et.dispose(),et.removeEventListener("sessionstart",$i),et.removeEventListener("sessionend",Xr),Nt.stop()},this.renderBufferDirect=function(E,Z,te,$,j,ne){Z===null&&(Z=O);let _e=j.isMesh&&j.matrixWorld.determinant()<0,Ce=function(Ke,Wt,Ot,Xe,Ve){Wt.isScene!==!0&&(Wt=O),I.resetTextureUnits();let mn=Wt.fog,No=Xe.isMeshStandardMaterial?Wt.environment:null,Jr=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Dr,Ki=(Xe.isMeshStandardMaterial?W:Y).get(Xe.envMap||No),Oo=Xe.vertexColors===!0&&!!Ot.attributes.color&&Ot.attributes.color.itemSize===4,Bo=!!Ot.attributes.tangent&&(!!Xe.normalMap||Xe.anisotropy>0),Fo=!!Ot.morphAttributes.position,si=!!Ot.morphAttributes.normal,Np=!!Ot.morphAttributes.color,Wh=0;Xe.toneMapped&&(T!==null&&T.isXRRenderTarget!==!0||(Wh=_.toneMapping));let qh=Ot.morphAttributes.position||Ot.morphAttributes.normal||Ot.morphAttributes.color,Op=qh!==void 0?qh.length:0,Ze=R.get(Xe),Bp=g.state.lights;if(fe===!0&&(C===!0||Ke!==F)){let cn=Ke===F&&Xe.id===N;Ie.setState(Xe,Ke,cn)}let gn=!1;Xe.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Bp.state.version||Ze.outputColorSpace!==Jr||Ve.isBatchedMesh&&Ze.batching===!1?gn=!0:Ve.isBatchedMesh||Ze.batching!==!0?Ve.isBatchedMesh&&Ze.batchingColor===!0&&Ve.colorTexture===null||Ve.isBatchedMesh&&Ze.batchingColor===!1&&Ve.colorTexture!==null||Ve.isInstancedMesh&&Ze.instancing===!1?gn=!0:Ve.isInstancedMesh||Ze.instancing!==!0?Ve.isSkinnedMesh&&Ze.skinning===!1?gn=!0:Ve.isSkinnedMesh||Ze.skinning!==!0?Ve.isInstancedMesh&&Ze.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&Ze.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&Ze.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&Ze.instancingMorph===!1&&Ve.morphTexture!==null||Ze.envMap!==Ki||Xe.fog===!0&&Ze.fog!==mn?gn=!0:Ze.numClippingPlanes===void 0||Ze.numClippingPlanes===Ie.numPlanes&&Ze.numIntersection===Ie.numIntersection?(Ze.vertexAlphas!==Oo||Ze.vertexTangents!==Bo||Ze.morphTargets!==Fo||Ze.morphNormals!==si||Ze.morphColors!==Np||Ze.toneMapping!==Wh||Ze.morphTargetsCount!==Op)&&(gn=!0):gn=!0:gn=!0:gn=!0:gn=!0:(gn=!0,Ze.__version=Xe.version);let Ci=Ze.currentProgram;gn===!0&&(Ci=Ri(Xe,Wt,Ve));let Xh=!1,Qr=!1,zo=!1,gt=Ci.getUniforms(),ai=Ze.uniforms;if(B.useProgram(Ci.program)&&(Xh=!0,Qr=!0,zo=!0),Xe.id!==N&&(N=Xe.id,Qr=!0),Xh||F!==Ke){B.buffers.depth.getReversed()?(A.copy(Ke.projectionMatrix),function(Pi){let ut=Pi.elements;ut[2]=.5*ut[2]+.5*ut[3],ut[6]=.5*ut[6]+.5*ut[7],ut[10]=.5*ut[10]+.5*ut[11],ut[14]=.5*ut[14]+.5*ut[15]}(A),function(Pi){let ut=Pi.elements;ut[11]===-1?(ut[10]=-ut[10]-1,ut[14]=-ut[14]):(ut[10]=-ut[10],ut[14]=1-ut[14])}(A),gt.setValue(X,"projectionMatrix",A)):gt.setValue(X,"projectionMatrix",Ke.projectionMatrix),gt.setValue(X,"viewMatrix",Ke.matrixWorldInverse);let cn=gt.map.cameraPosition;cn!==void 0&&cn.setValue(X,H.setFromMatrixPosition(Ke.matrixWorld)),J.logarithmicDepthBuffer&&gt.setValue(X,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Xe.isMeshPhongMaterial||Xe.isMeshToonMaterial||Xe.isMeshLambertMaterial||Xe.isMeshBasicMaterial||Xe.isMeshStandardMaterial||Xe.isShaderMaterial)&&gt.setValue(X,"isOrthographic",Ke.isOrthographicCamera===!0),F!==Ke&&(F=Ke,Qr=!0,zo=!0)}if(Ve.isSkinnedMesh){gt.setOptional(X,Ve,"bindMatrix"),gt.setOptional(X,Ve,"bindMatrixInverse");let cn=Ve.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),gt.setValue(X,"boneTexture",cn.boneTexture,I))}Ve.isBatchedMesh&&(gt.setOptional(X,Ve,"batchingTexture"),gt.setValue(X,"batchingTexture",Ve._matricesTexture,I),gt.setOptional(X,Ve,"batchingIdTexture"),gt.setValue(X,"batchingIdTexture",Ve._indirectTexture,I),gt.setOptional(X,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&gt.setValue(X,"batchingColorTexture",Ve._colorsTexture,I));let Ho=Ot.morphAttributes;Ho.position===void 0&&Ho.normal===void 0&&Ho.color===void 0||Le.update(Ve,Ot,Ci),(Qr||Ze.receiveShadow!==Ve.receiveShadow)&&(Ze.receiveShadow=Ve.receiveShadow,gt.setValue(X,"receiveShadow",Ve.receiveShadow)),Xe.isMeshGouraudMaterial&&Xe.envMap!==null&&(ai.envMap.value=Ki,ai.flipEnvMap.value=Ki.isCubeTexture&&Ki.isRenderTargetTexture===!1?-1:1),Xe.isMeshStandardMaterial&&Xe.envMap===null&&Wt.environment!==null&&(ai.envMapIntensity.value=Wt.environmentIntensity),Qr&&(gt.setValue(X,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&(vn=zo,(Ln=ai).ambientLightColor.needsUpdate=vn,Ln.lightProbe.needsUpdate=vn,Ln.directionalLights.needsUpdate=vn,Ln.directionalLightShadows.needsUpdate=vn,Ln.pointLights.needsUpdate=vn,Ln.pointLightShadows.needsUpdate=vn,Ln.spotLights.needsUpdate=vn,Ln.spotLightShadows.needsUpdate=vn,Ln.rectAreaLights.needsUpdate=vn,Ln.hemisphereLights.needsUpdate=vn),mn&&Xe.fog===!0&&pe.refreshFogUniforms(ai,mn),pe.refreshMaterialUniforms(ai,Xe,ae,le,g.state.transmissionRenderTarget[Ke.id]),_r.upload(X,Zr(Ze),ai,I));var Ln,vn;if(Xe.isShaderMaterial&&Xe.uniformsNeedUpdate===!0&&(_r.upload(X,Zr(Ze),ai,I),Xe.uniformsNeedUpdate=!1),Xe.isSpriteMaterial&&gt.setValue(X,"center",Ve.center),gt.setValue(X,"modelViewMatrix",Ve.modelViewMatrix),gt.setValue(X,"normalMatrix",Ve.normalMatrix),gt.setValue(X,"modelMatrix",Ve.matrixWorld),Xe.isShaderMaterial||Xe.isRawShaderMaterial){let cn=Xe.uniformsGroups;for(let Pi=0,ut=cn.length;Pi<ut;Pi++){let jh=cn[Pi];Qe.update(jh,Ci),Qe.bind(jh,Ci)}}return Ci}(E,Z,te,$,j);B.setMaterial($,_e);let Pe=te.index,Oe=1;if($.wireframe===!0){if(Pe=ie.getWireframeAttribute(te),Pe===void 0)return;Oe=2}let Te=te.drawRange,Ee=te.attributes.position,ke=Te.start*Oe,at=(Te.start+Te.count)*Oe;ne!==null&&(ke=Math.max(ke,ne.start*Oe),at=Math.min(at,(ne.start+ne.count)*Oe)),Pe!==null?(ke=Math.max(ke,0),at=Math.min(at,Pe.count)):Ee!=null&&(ke=Math.max(ke,0),at=Math.min(at,Ee.count));let nt=at-ke;if(nt<0||nt===1/0)return;let bt;We.setup(j,$,Ce,te,Pe);let ct=He;if(Pe!==null&&(bt=K.get(Pe),ct=ye,ct.setIndex(bt)),j.isMesh)$.wireframe===!0?(B.setLineWidth($.wireframeLinewidth*P()),ct.setMode(X.LINES)):ct.setMode(X.TRIANGLES);else if(j.isLine){let Ke=$.linewidth;Ke===void 0&&(Ke=1),B.setLineWidth(Ke*P()),j.isLineSegments?ct.setMode(X.LINES):j.isLineLoop?ct.setMode(X.LINE_LOOP):ct.setMode(X.LINE_STRIP)}else j.isPoints?ct.setMode(X.POINTS):j.isSprite&&ct.setMode(X.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ct.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))ct.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ke=j._multiDrawStarts,Wt=j._multiDrawCounts,Ot=j._multiDrawCount,Xe=Pe?K.get(Pe).bytesPerElement:1,Ve=R.get($).currentProgram.getUniforms();for(let mn=0;mn<Ot;mn++)Ve.setValue(X,"_gl_DrawID",mn),ct.render(Ke[mn]/Xe,Wt[mn])}else if(j.isInstancedMesh)ct.renderInstances(ke,nt,j.count);else if(te.isInstancedBufferGeometry){let Ke=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Wt=Math.min(te.instanceCount,Ke);ct.renderInstances(ke,nt,Wt)}else ct.render(ke,nt)},this.compile=function(E,Z,te=null){te===null&&(te=E),g=Re.get(te),g.init(Z),y.push(g),te.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),E!==te&&E.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights();let $=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ne=j.material;if(ne)if(Array.isArray(ne))for(let _e=0;_e<ne.length;_e++){let Ce=ne[_e];ri(Ce,te,j),$.add(Ce)}else ri(ne,te,j),$.add(ne)}),y.pop(),g=null,$},this.compileAsync=function(E,Z,te=null){let $=this.compile(E,Z,te);return new Promise(j=>{function ne(){$.forEach(function(_e){R.get(_e).currentProgram.isReady()&&$.delete(_e)}),$.size!==0?setTimeout(ne,10):j(E)}D.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Yi=null;function $i(){Nt.stop()}function Xr(){Nt.start()}let Nt=new Cd;function jr(E,Z,te,$){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||xe.intersectsSprite(E)){$&&U.setFromMatrixPosition(E.matrixWorld).applyMatrix4(z);let ne=ce.update(E),_e=E.material;_e.visible&&m.push(E,ne,_e,te,U.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||xe.intersectsObject(E))){let ne=ce.update(E),_e=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),U.copy(E.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),U.copy(ne.boundingSphere.center)),U.applyMatrix4(E.matrixWorld).applyMatrix4(z)),Array.isArray(_e)){let Ce=ne.groups;for(let Pe=0,Oe=Ce.length;Pe<Oe;Pe++){let Te=Ce[Pe],Ee=_e[Te.materialIndex];Ee&&Ee.visible&&m.push(E,ne,Ee,te,U.z,Te)}}else _e.visible&&m.push(E,ne,_e,te,U.z,null)}}let j=E.children;for(let ne=0,_e=j.length;ne<_e;ne++)jr(j[ne],Z,te,$)}function Ws(E,Z,te,$){let j=E.opaque,ne=E.transmissive,_e=E.transparent;g.setupLightsView(te),fe===!0&&Ie.setGlobalState(_.clippingPlanes,te),$&&B.viewport(k.copy($)),j.length>0&&Zi(j,Z,te),ne.length>0&&Zi(ne,Z,te),_e.length>0&&Zi(_e,Z,te),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Yr(E,Z,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new jt(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?An:mi,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let j=g.state.transmissionRenderTarget[$.id],ne=$.viewport||k;j.setSize(ne.z,ne.w);let _e=_.getRenderTarget();_.setRenderTarget(j),_.getClearColor(G),ee=_.getClearAlpha(),ee<1&&_.setClearColor(16777215,.5),_.clear(),w&&Se.render(te);let Ce=_.toneMapping;_.toneMapping=0;let Pe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),fe===!0&&Ie.setGlobalState(_.clippingPlanes,$),Zi(E,te,$),I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j),D.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Te=0,Ee=Z.length;Te<Ee;Te++){let ke=Z[Te],at=ke.object,nt=ke.geometry,bt=ke.material,ct=ke.group;if(bt.side===2&&at.layers.test($.layers)){let Ke=bt.side;bt.side=1,bt.needsUpdate=!0,$r(at,te,$,nt,bt,ct),bt.side=Ke,bt.needsUpdate=!0,Oe=!0}}Oe===!0&&(I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j))}_.setRenderTarget(_e),_.setClearColor(G,ee),Pe!==void 0&&($.viewport=Pe),_.toneMapping=Ce}function Zi(E,Z,te){let $=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,ne=E.length;j<ne;j++){let _e=E[j],Ce=_e.object,Pe=_e.geometry,Oe=$===null?_e.material:$,Te=_e.group;Ce.layers.test(te.layers)&&$r(Ce,Z,te,Pe,Oe,Te)}}function $r(E,Z,te,$,j,ne){E.onBeforeRender(_,Z,te,$,j,ne),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(_,Z,te,$,E,ne),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=1,j.needsUpdate=!0,_.renderBufferDirect(te,Z,$,j,E,ne),j.side=0,j.needsUpdate=!0,_.renderBufferDirect(te,Z,$,j,E,ne),j.side=2):_.renderBufferDirect(te,Z,$,j,E,ne),E.onAfterRender(_,Z,te,$,j,ne)}function Ri(E,Z,te){Z.isScene!==!0&&(Z=O);let $=R.get(E),j=g.state.lights,ne=g.state.shadowsArray,_e=j.state.version,Ce=me.getParameters(E,j.state,ne,Z,te),Pe=me.getProgramCacheKey(Ce),Oe=$.programs;$.environment=E.isMeshStandardMaterial?Z.environment:null,$.fog=Z.fog,$.envMap=(E.isMeshStandardMaterial?W:Y).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",Hn),Oe=new Map,$.programs=Oe);let Te=Oe.get(Pe);if(Te!==void 0){if($.currentProgram===Te&&$.lightsStateVersion===_e)return Kr(E,Ce),Te}else Ce.uniforms=me.getUniforms(E),E.onBeforeCompile(Ce,_),Te=me.acquireProgram(Ce,Pe),Oe.set(Pe,Te),$.uniforms=Ce.uniforms;let Ee=$.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Ee.clippingPlanes=Ie.uniform),Kr(E,Ce),$.needsLights=function(ke){return ke.isMeshLambertMaterial||ke.isMeshToonMaterial||ke.isMeshPhongMaterial||ke.isMeshStandardMaterial||ke.isShadowMaterial||ke.isShaderMaterial&&ke.lights===!0}(E),$.lightsStateVersion=_e,$.needsLights&&(Ee.ambientLightColor.value=j.state.ambient,Ee.lightProbe.value=j.state.probe,Ee.directionalLights.value=j.state.directional,Ee.directionalLightShadows.value=j.state.directionalShadow,Ee.spotLights.value=j.state.spot,Ee.spotLightShadows.value=j.state.spotShadow,Ee.rectAreaLights.value=j.state.rectArea,Ee.ltc_1.value=j.state.rectAreaLTC1,Ee.ltc_2.value=j.state.rectAreaLTC2,Ee.pointLights.value=j.state.point,Ee.pointLightShadows.value=j.state.pointShadow,Ee.hemisphereLights.value=j.state.hemi,Ee.directionalShadowMap.value=j.state.directionalShadowMap,Ee.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ee.spotShadowMap.value=j.state.spotShadowMap,Ee.spotLightMatrix.value=j.state.spotLightMatrix,Ee.spotLightMap.value=j.state.spotLightMap,Ee.pointShadowMap.value=j.state.pointShadowMap,Ee.pointShadowMatrix.value=j.state.pointShadowMatrix),$.currentProgram=Te,$.uniformsList=null,Te}function Zr(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=_r.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Kr(E,Z){let te=R.get(E);te.outputColorSpace=Z.outputColorSpace,te.batching=Z.batching,te.batchingColor=Z.batchingColor,te.instancing=Z.instancing,te.instancingColor=Z.instancingColor,te.instancingMorph=Z.instancingMorph,te.skinning=Z.skinning,te.morphTargets=Z.morphTargets,te.morphNormals=Z.morphNormals,te.morphColors=Z.morphColors,te.morphTargetsCount=Z.morphTargetsCount,te.numClippingPlanes=Z.numClippingPlanes,te.numIntersection=Z.numClipIntersection,te.vertexAlphas=Z.vertexAlphas,te.vertexTangents=Z.vertexTangents,te.toneMapping=Z.toneMapping}Nt.setAnimationLoop(function(E){Yi&&Yi(E)}),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(E){Yi=E,et.setAnimationLoop(E),E===null?Nt.stop():Nt.start()},et.addEventListener("sessionstart",$i),et.addEventListener("sessionend",Xr),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(Z),Z=et.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,Z,T),g=Re.get(E,y.length),g.init(Z),y.push(g),z.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),xe.setFromProjectionMatrix(z),C=this.localClippingEnabled,fe=Ie.init(this.clippingPlanes,C),m=Ne.get(E,x.length),m.init(),x.push(m),et.enabled===!0&&et.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&jr(ne,Z,-1/0,_.sortObjects)}jr(E,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ge,Ae),w=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,w&&Se.addToRenderList(m,E),this.info.render.frame++,fe===!0&&Ie.beginShadows();let te=g.state.shadowsArray;de.render(te,E,Z),fe===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,j=m.transmissive;if(g.setupLights(),Z.isArrayCamera){let ne=Z.cameras;if(j.length>0)for(let _e=0,Ce=ne.length;_e<Ce;_e++)Yr($,j,E,ne[_e]);w&&Se.render(E);for(let _e=0,Ce=ne.length;_e<Ce;_e++){let Pe=ne[_e];Ws(m,E,Pe,Pe.viewport)}}else j.length>0&&Yr($,j,E,Z),w&&Se.render(E),Ws(m,E,Z);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,Z),We.resetDefaultState(),N=-1,F=null,y.pop(),y.length>0?(g=y[y.length-1],fe===!0&&Ie.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,Z,te){R.get(E.texture).__webglTexture=Z,R.get(E.depthTexture).__webglTexture=te;let $=R.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=te===void 0,$.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Z){let te=R.get(E);te.__webglFramebuffer=Z,te.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,te=0){T=E,b=Z,L=te;let $=!0,j=null,ne=!1,_e=!1;if(E){let Ce=R.get(E);if(Ce.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(X.FRAMEBUFFER,null),$=!1;else if(Ce.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Ce.__hasExternalTextures)I.rebindTextures(E,R.get(E.texture).__webglTexture,R.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Te=E.depthTexture;if(Ce.__boundDepthTexture!==Te){if(Te!==null&&R.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(_e=!0);let Oe=R.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(j=Array.isArray(Oe[Z])?Oe[Z][te]:Oe[Z],ne=!0):j=E.samples>0&&I.useMultisampledRTT(E)===!1?R.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[te]:Oe,k.copy(E.viewport),V.copy(E.scissor),q=E.scissorTest}else k.copy(oe).multiplyScalar(ae).floor(),V.copy(ue).multiplyScalar(ae).floor(),q=ve;if(B.bindFramebuffer(X.FRAMEBUFFER,j)&&$&&B.drawBuffers(E,j),B.viewport(k),B.scissor(V),B.setScissorTest(q),ne){let Ce=R.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce.__webglTexture,te)}else if(_e){let Ce=R.get(E.texture),Pe=Z||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ce.__webglTexture,te||0,Pe)}N=-1},this.readRenderTargetPixels=function(E,Z,te,$,j,ne,_e){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=R.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ce=Ce[_e]),Ce){B.bindFramebuffer(X.FRAMEBUFFER,Ce);try{let Pe=E.texture,Oe=Pe.format,Te=Pe.type;if(!J.textureFormatReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Te))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=E.width-$&&te>=0&&te<=E.height-j&&X.readPixels(Z,te,$,j,we.convert(Oe),we.convert(Te),ne)}finally{let Pe=T!==null?R.get(T).__webglFramebuffer:null;B.bindFramebuffer(X.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,Z,te,$,j,ne,_e){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=R.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(Ce=Ce[_e]),Ce){let Pe=E.texture,Oe=Pe.format,Te=Pe.type;if(!J.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=E.width-$&&te>=0&&te<=E.height-j){B.bindFramebuffer(X.FRAMEBUFFER,Ce);let Ee=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.bufferData(X.PIXEL_PACK_BUFFER,ne.byteLength,X.STREAM_READ),X.readPixels(Z,te,$,j,we.convert(Oe),we.convert(Te),0);let ke=T!==null?R.get(T).__webglFramebuffer:null;B.bindFramebuffer(X.FRAMEBUFFER,ke);let at=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await function(nt,bt,ct){return new Promise(function(Ke,Wt){setTimeout(function Ot(){switch(nt.clientWaitSync(bt,nt.SYNC_FLUSH_COMMANDS_BIT,0)){case nt.WAIT_FAILED:Wt();break;case nt.TIMEOUT_EXPIRED:setTimeout(Ot,ct);break;default:Ke()}},ct)})}(X,at,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ee),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ne),X.deleteBuffer(Ee),X.deleteSync(at),ne}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Z=null,te=0){E.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1]);let $=Math.pow(2,-te),j=Math.floor(E.image.width*$),ne=Math.floor(E.image.height*$),_e=Z!==null?Z.x:0,Ce=Z!==null?Z.y:0;I.setTexture2D(E,0),X.copyTexSubImage2D(X.TEXTURE_2D,te,0,0,_e,Ce,j,ne),B.unbindTexture()},this.copyTextureToTexture=function(E,Z,te=null,$=null,j=0){let ne,_e,Ce,Pe,Oe,Te,Ee,ke,at;E.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],Z=arguments[2],j=arguments[3]||0,te=null);let nt=E.isCompressedTexture?E.mipmaps[j]:E.image;te!==null?(ne=te.max.x-te.min.x,_e=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,Pe=te.min.x,Oe=te.min.y,Te=te.isBox3?te.min.z:0):(ne=nt.width,_e=nt.height,Ce=nt.depth||1,Pe=0,Oe=0,Te=0),$!==null?(Ee=$.x,ke=$.y,at=$.z):(Ee=0,ke=0,at=0);let bt=we.convert(Z.format),ct=we.convert(Z.type),Ke;Z.isData3DTexture?(I.setTexture3D(Z,0),Ke=X.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(I.setTexture2DArray(Z,0),Ke=X.TEXTURE_2D_ARRAY):(I.setTexture2D(Z,0),Ke=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment);let Wt=X.getParameter(X.UNPACK_ROW_LENGTH),Ot=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Xe=X.getParameter(X.UNPACK_SKIP_PIXELS),Ve=X.getParameter(X.UNPACK_SKIP_ROWS),mn=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,nt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,nt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Pe),X.pixelStorei(X.UNPACK_SKIP_ROWS,Oe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Te);let No=E.isDataArrayTexture||E.isData3DTexture,Jr=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ki=R.get(E),Oo=R.get(Z),Bo=R.get(Ki.__renderTarget),Fo=R.get(Oo.__renderTarget);B.bindFramebuffer(X.READ_FRAMEBUFFER,Bo.__webglFramebuffer),B.bindFramebuffer(X.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let si=0;si<Ce;si++)No&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,R.get(E).__webglTexture,j,Te+si),E.isDepthTexture?(Jr&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,R.get(Z).__webglTexture,j,at+si),X.blitFramebuffer(Pe,Oe,ne,_e,Ee,ke,ne,_e,X.DEPTH_BUFFER_BIT,X.NEAREST)):Jr?X.copyTexSubImage3D(Ke,j,Ee,ke,at+si,Pe,Oe,ne,_e):X.copyTexSubImage2D(Ke,j,Ee,ke,at+si,Pe,Oe,ne,_e);B.bindFramebuffer(X.READ_FRAMEBUFFER,null),B.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Jr?E.isDataTexture||E.isData3DTexture?X.texSubImage3D(Ke,j,Ee,ke,at,ne,_e,Ce,bt,ct,nt.data):Z.isCompressedArrayTexture?X.compressedTexSubImage3D(Ke,j,Ee,ke,at,ne,_e,Ce,bt,nt.data):X.texSubImage3D(Ke,j,Ee,ke,at,ne,_e,Ce,bt,ct,nt):E.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,j,Ee,ke,ne,_e,bt,ct,nt.data):E.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,j,Ee,ke,nt.width,nt.height,bt,nt.data):X.texSubImage2D(X.TEXTURE_2D,j,Ee,ke,ne,_e,bt,ct,nt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Wt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ot),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Xe),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ve),X.pixelStorei(X.UNPACK_SKIP_IMAGES,mn),j===0&&Z.generateMipmaps&&X.generateMipmap(Ke),B.unbindTexture()},this.copyTextureToTexture3D=function(E,Z,te=null,$=null,j=0){return E.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,$=arguments[1]||null,E=arguments[2],Z=arguments[3],j=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Z,te,$,j)},this.initRenderTarget=function(E){R.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),B.unbindTexture()},this.resetState=function(){b=0,L=0,T=null,B.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var Zn=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qt=new S,ka=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ye(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Kn=class extends On{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ur,as=new S,dr=new S,pr=new S,fr=new he,os=new he,Dd=new ze,da=new S,ls=new S,pa=new S,Gu=new he,ml=new he,Wu=new he,xi=class extends Lt{constructor(e=new Kn){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mc(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new ka(n,3,0,!1)),ur.setAttribute("uv",new ka(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Dd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;fa(da.set(-.5,-.5,0),pr,o,dr,i,s),fa(ls.set(.5,-.5,0),pr,o,dr,i,s),fa(pa.set(.5,.5,0),pr,o,dr,i,s),Gu.set(0,0),ml.set(1,0),Wu.set(1,1);let a=e.ray.intersectTriangle(da,ls,pa,!1,as);if(a===null&&(fa(ls.set(-.5,.5,0),pr,o,dr,i,s),ml.set(0,1),a=e.ray.intersectTriangle(da,pa,ls,!1,as),a===null))return;let l=e.ray.origin.distanceTo(as);l<e.near||l>e.far||t.push({distance:l,point:as.clone(),uv:jn.getInterpolation(as,da,ls,pa,Gu,ml,Wu,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fa(r,e,t,n,i,s){fr.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(os.x=s*fr.x-i*fr.y,os.y=i*fr.x+s*fr.y):os.copy(fr),r.copy(e),r.x+=os.x,r.y+=os.y,r.applyMatrix4(Dd)}var Ng=new S,Og=new S;var Bg=new S,Fg=new rt,zg=new rt,Hg=new S,kg=new ze,Vg=new S,Gg=new en,Wg=new ze,qg=new Gi;var bc=class extends $t{constructor(e=null,t=1,n=1,i,s,o,a,l,c=1003,h=1003,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xg=new ze,jg=new ze;var Va=class extends Ye{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mr=new ze,qu=new ze,ma=[],Xu=new wn,o0=new ze,cs=new be,hs=new en,Bn=class extends be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Va(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,o0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),Xu.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new en),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),hs.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=i[s+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(cs.geometry=this.geometry,cs.material=this.material,cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hs.copy(this.boundingSphere),hs.applyMatrix4(n),e.ray.intersectsSphere(hs)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,mr),qu.multiplyMatrices(n,mr),cs.matrixWorld=qu,cs.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=s,l.object=this,t.push(l)}ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Va(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(i*this.count),i,this.count,rh,Un));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Sc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Yg=new ze,$g=new re(1,1,1),Zg=new Ar,Kg=new wn,Jg=new en,Qg=new S,ev=new S,tv=new S,nv=new Sc,iv=new be;var ws=class extends On{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new S,Wa=new S,ju=new ze,us=new Gi,ga=new en,gl=new S,Yu=new S,qa=class extends Lt{constructor(e=new $e,t=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ga.fromBufferAttribute(t,i-1),Wa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ga.distanceTo(Wa);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ga.radius+=s,e.ray.intersectsSphere(ga)===!1)return;ju.copy(i).invert(),us.copy(e.ray).applyMatrix4(ju);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=u,v=p-1;f<v;f+=c){let m=h.getX(f),g=h.getX(f+1),x=va(this,e,us,l,m,g);x&&t.push(x)}if(this.isLineLoop){let f=h.getX(p-1),v=h.getX(u),m=va(this,e,us,l,f,v);m&&t.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let f=u,v=p-1;f<v;f+=c){let m=va(this,e,us,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=va(this,e,us,l,p-1,u);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function va(r,e,t,n,i,s){let o=r.geometry.attributes.position;if(Ga.fromBufferAttribute(o,i),Wa.fromBufferAttribute(o,s),t.distanceSqToSegment(Ga,Wa,gl,Yu)>n)return;gl.applyMatrix4(r.matrixWorld);let a=e.ray.origin.distanceTo(gl);return a<e.near||a>e.far?void 0:{distance:a,point:Yu.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var rv=new S,sv=new S;var Ts=class extends On{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new ze,wc=new Gi,xa=new en,ya=new S,Fn=class extends Lt{constructor(e=new $e,t=new Ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(i),xa.radius+=s,e.ray.intersectsSphere(xa)===!1)return;$u.copy(i).invert(),wc.copy(e.ray).applyMatrix4($u);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);d<u;d++){let p=c.getX(d);ya.fromBufferAttribute(h,p),Zu(ya,p,l,i,e,t,this)}else for(let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);d<u;d++)ya.fromBufferAttribute(h,d),Zu(ya,d,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Zu(r,e,t,n,i,s,o){let a=wc.distanceSqToPoint(r);if(a<t){let l=new S;wc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var It=class extends $t{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;o=t||e*n[s-1];let a,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),a=n[i]-o,a<0)l=i+1;else{if(!(a>0)){c=i;break}c=i-1}if(i=c,n[i]===o)return i/(s-1);let h=n[i];return(i+(o-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new he:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new S,i=[],s=[],o=[],a=new S,l=new ze;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new S)}s[0]=new S,o[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(St(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(St(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),o[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends un{constructor(e=0,t=0,n=1,i=1,s=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=o?0:i),this.aClockwise!==!0||o||(s===i?s=-i:s-=i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends Es{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ch(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,i(o,a,u,p)},calc:function(s){let o=s*s;return r+e*s+t*o+n*(o*s)}}}var _a=new S,vl=new ch,xl=new ch,yl=new ch,yi=class extends un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new S){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?a=i[(c-1)%s]:(_a.subVectors(i[0],i[1]).add(i[0]),a=_a);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(_a.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),vl.initNonuniformCatmullRom(a.x,d.x,u.x,l.x,f,v,m),xl.initNonuniformCatmullRom(a.y,d.y,u.y,l.y,f,v,m),yl.initNonuniformCatmullRom(a.z,d.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(a.x,d.x,u.x,l.x,this.tension),xl.initCatmullRom(a.y,d.y,u.y,l.y,this.tension),yl.initCatmullRom(a.z,d.z,u.z,l.z,this.tension));return n.set(vl.calc(h),xl.calc(h),yl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new S().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ku(r,e,t,n,i){let s=.5*(n-e),o=.5*(i-t),a=r*r;return(2*t-2*n+s+o)*(r*a)+(-3*t+3*n-2*s-o)*a+s*r+t}function gs(r,e,t,n){return function(i,s){let o=1-i;return o*o*s}(r,e)+function(i,s){return 2*(1-i)*i*s}(r,t)+function(i,s){return i*i*s}(r,n)}function vs(r,e,t,n,i){return function(s,o){let a=1-s;return a*a*a*o}(r,e)+function(s,o){let a=1-s;return 3*a*a*s*o}(r,t)+function(s,o){return 3*(1-s)*s*s*o}(r,n)+function(s,o){return s*s*s*o}(r,i)}var Xa=class extends un{constructor(e=new he,t=new he,n=new he,i=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vs(e,i.x,s.x,o.x,a.x),vs(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends un{constructor(e=new S,t=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(vs(e,i.x,s.x,o.x,a.x),vs(e,i.y,s.y,o.y,a.y),vs(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends un{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends un{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends un{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(gs(e,i.x,s.x,o.x),gs(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends un{constructor(e=new S,t=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new S){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(gs(e,i.x,s.x,o.x),gs(e,i.y,s.y,o.y),gs(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Ku(a,l.x,c.x,h.x,d.x),Ku(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new he().fromArray(i))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:yi,CubicBezierCurve:Xa,CubicBezierCurve3:Ec,EllipseCurve:Es,LineCurve:ja,LineCurve3:Ac,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:$a,SplineCurve:Za}),Rc=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ka[i.type]().fromJSON(i))}return this}},As=class extends Rc{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ja(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ya(this.currentPoint.clone(),new he(e,t),new he(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Xa(this.currentPoint.clone(),new he(e,t),new he(n,i),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Es(e,t,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class r extends $e{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=St(i,0,2*Math.PI);let s=[],o=[],a=[],l=[],c=[],h=1/t,d=new S,u=new he,p=new S,f=new S,v=new S,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let y=n+x*h*i,_=Math.sin(y),M=Math.cos(y);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*_,d.y=e[b].y,d.z=e[b].x*M,o.push(d.x,d.y,d.z),u.x=x/t,u.y=b/(e.length-1),a.push(u.x,u.y);let L=l[3*b+0]*_,T=l[3*b+1],N=l[3*b+0]*M;c.push(L,T,N)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,M=_,b=_+e.length,L=_+e.length+1,T=_+1;s.push(M,b,T),s.push(L,T,b)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Cc=class r extends Pr{constructor(e=1,t=1,n=4,i=8){let s=new As;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Pc=class r extends $e{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new S,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gt=class r extends $e{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,v=[],m=n/2,g=0;function x(y){let _=f,M=new he,b=new S,L=0,T=y===!0?e:t,N=y===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,m*N,0),u.push(0,N,0),p.push(.5,.5),f++;let F=f;for(let k=0;k<=i;k++){let V=k/i*l+a,q=Math.cos(V),G=Math.sin(V);b.x=T*G,b.y=m*N,b.z=T*q,d.push(b.x,b.y,b.z),u.push(0,N,0),M.x=.5*q+.5,M.y=.5*G*N+.5,p.push(M.x,M.y),f++}for(let k=0;k<i;k++){let V=_+k,q=F+k;y===!0?h.push(q,q+1,V):h.push(q+1,q,V),L+=3}c.addGroup(g,L,y===!0?1:2),g+=L}(function(){let y=new S,_=new S,M=0,b=(t-e)/n;for(let L=0;L<=s;L++){let T=[],N=L/s,F=N*(t-e)+e;for(let k=0;k<=i;k++){let V=k/i,q=V*l+a,G=Math.sin(q),ee=Math.cos(q);_.x=F*G,_.y=-N*n+m,_.z=F*ee,d.push(_.x,_.y,_.z),y.set(G,b,ee).normalize(),u.push(y.x,y.y,y.z),p.push(V,1-N),T.push(f++)}v.push(T)}for(let L=0;L<i;L++)for(let T=0;T<s;T++){let N=v[T][L],F=v[T+1][L],k=v[T+1][L+1],V=v[T][L+1];(e>0||T!==0)&&(h.push(N,F,V),M+=3),(t>0||T!==s-1)&&(h.push(F,k,V),M+=3)}c.addGroup(g,M,0),g+=M})(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lc=class r extends Gt{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=2*Math.PI){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class r extends $e{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];function a(u,p,f,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let y=u.clone().lerp(f,x/m),_=p.clone().lerp(f,x/m),M=m-x;for(let b=0;b<=M;b++)g[x][b]=b===0&&x===m?y:y.clone().lerp(_,b/M)}for(let x=0;x<m;x++)for(let y=0;y<2*(m-x)-1;y++){let _=Math.floor(y/2);y%2==0?(l(g[x][_+1]),l(g[x+1][_]),l(g[x][_])):(l(g[x][_+1]),l(g[x+1][_+1]),l(g[x+1][_]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,v){v<0&&u.x===1&&(o[p]=u.x-1),f.x===0&&f.z===0&&(o[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new S,f=new S,v=new S;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),a(p,f,v,u)})(i),function(u){let p=new S;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z}(n),function(){let u=new S;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let v=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(v,1-m)}var p;(function(){let f=new S,v=new S,m=new S,g=new S,x=new he,y=new he,_=new he;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),x.set(o[b+0],o[b+1]),y.set(o[b+2],o[b+3]),_.set(o[b+4],o[b+5]),g.copy(f).add(v).add(m).divideScalar(3);let L=d(g);h(x,b+0,f,L),h(y,b+2,v,L),h(_,b+4,m,L)}})(),function(){for(let f=0;f<o.length;f+=6){let v=o[f+0],m=o[f+2],g=o[f+4],x=Math.max(v,m,g),y=Math.min(v,m,g);x>.9&&y<.1&&(v<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),g<.2&&(o[f+4]+=1))}}()}(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ic=class r extends Wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ma=new S,ba=new S,_l=new S,Sa=new jn,Uc=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(xr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=Sa;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Sa.getNormal(_l),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=d[x],M=d[y],b=Sa[h[x]],L=Sa[h[y]],T=`${_}_${M}`,N=`${M}_${_}`;N in u&&u[N]?(_l.dot(u[N].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(L.x,L.y,L.z)),u[N]=null):T in u||(u[T]={index0:c[x],index1:c[y],normal:_l.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];Ma.fromBufferAttribute(a,v),ba.fromBufferAttribute(a,m),p.push(Ma.x,Ma.y,Ma.z),p.push(ba.x,ba.y,ba.z)}this.setAttribute("position",new De(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ft=class extends As{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new As().fromJSON(i))}return this}},l0=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Ju(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,p;if(n&&(s=function(f,v,m,g){let x=[],y,_,M,b,L;for(y=0,_=v.length;y<_;y++)M=v[y]*g,b=y<_-1?v[y+1]*g:f.length,L=Ju(f,M,b,g,!1),L===L.next&&(L.steiner=!0),x.push(g0(L));for(x.sort(p0),y=0;y<x.length;y++)m=f0(x[y],m);return m}(r,e,s,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)d=r[f],u=r[f+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Rs(s,o,t,a,l,p,0),o};function Ju(r,e,t,n,i){let s,o;if(i===function(a,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return d}(r,e,t,n)>0)for(s=e;s<t;s+=n)o=Qu(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=Qu(s,r[s],r[s+1],o);return o&&co(o,o.next)&&(Ps(o),o=o.next),o}function qi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!co(n,n.next)&&ft(n.prev,n,n.next)!==0)n=n.next;else{if(Ps(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Rs(r,e,t,n,i,s,o){if(!r)return;!o&&s&&function(h,d,u,p){let f=h;do f.z===0&&(f.z=Dc(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(v){let m,g,x,y,_,M,b,L,T=1;do{for(g=v,v=null,_=null,M=0;g;){for(M++,x=g,b=0,m=0;m<T&&(b++,x=x.nextZ,x);m++);for(L=T;b>0||L>0&&x;)b!==0&&(L===0||!x||g.z<=x.z)?(y=g,g=g.nextZ,b--):(y=x,x=x.nextZ,L--),_?_.nextZ=y:v=y,y.prevZ=_,_=y;g=x}_.nextZ=null,T*=2}while(M>1)}(f)}(r,n,i,s);let a,l,c=r;for(;r.prev!==r.next;)if(a=r.prev,l=r.next,s?h0(r,n,i,s):c0(r))e.push(a.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ps(r),r=l.next,c=l.next;else if((r=l)===c){o?o===1?Rs(r=u0(qi(r),e,t),e,t,n,i,s,2):o===2&&d0(r,e,t,n,i,s):Rs(qi(r),e,t,n,i,s,1);break}}function c0(r){let e=r.prev,t=r,n=r.next;if(ft(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,u=i>s?i>o?i:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&vr(i,a,s,l,o,c,f.x,f.y)&&ft(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function h0(r,e,t,n){let i=r.prev,s=r,o=r.next;if(ft(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,d=s.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,g=Dc(p,f,e,t,n),x=Dc(v,m,e,t,n),y=r.prevZ,_=r.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&vr(a,h,l,d,c,u,y.x,y.y)&&ft(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==o&&vr(a,h,l,d,c,u,_.x,_.y)&&ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&vr(a,h,l,d,c,u,y.x,y.y)&&ft(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==i&&_!==o&&vr(a,h,l,d,c,u,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function u0(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!co(i,s)&&Nd(i,n,n.next,s)&&Cs(i,s)&&Cs(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ps(n),Ps(n.next),n=r=s),n=n.next}while(n!==r);return qi(n)}function d0(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&v0(o,a)){let l=Od(o,a);return o=qi(o,o.next),l=qi(l,l.next),Rs(o,e,t,n,i,s,0),void Rs(l,e,t,n,i,s,0)}a=a.next}o=o.next}while(o!==r)}function p0(r,e){return r.x-e.x}function f0(r,e){let t=function(i,s){let o,a=s,l=-1/0,c=i.x,h=i.y;do{if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let m=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=c&&m>l&&(l=m,o=a.x<a.next.x?a:a.next,m===c))return o}a=a.next}while(a!==s);if(!o)return null;let d=o,u=o.x,p=o.y,f,v=1/0;a=o;do c>=a.x&&a.x>=u&&c!==a.x&&vr(h<p?c:l,h,u,p,h<p?l:c,h,a.x,a.y)&&(f=Math.abs(h-a.y)/(c-a.x),Cs(a,i)&&(f<v||f===v&&(a.x>o.x||a.x===o.x&&m0(o,a)))&&(o=a,v=f)),a=a.next;while(a!==d);return o}(r,e);if(!t)return e;let n=Od(t,r);return qi(n,n.next),qi(t,t.next)}function m0(r,e){return ft(r.prev,r,e.prev)<0&&ft(e.next,r,r.next)<0}function Dc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function g0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function vr(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function v0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Nd(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&(Cs(r,e)&&Cs(e,r)&&function(t,n){let i=t,s=!1,o=(t.x+n.x)/2,a=(t.y+n.y)/2;do i.y>a!=i.next.y>a&&i.next.y!==i.y&&o<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s}(r,e)&&(ft(r.prev,r,e.prev)||ft(r,e.prev,e))||co(r,e)&&ft(r.prev,r,r.next)>0&&ft(e.prev,e,e.next)>0)}function ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function co(r,e){return r.x===e.x&&r.y===e.y}function Nd(r,e,t,n){let i=Ta(ft(r,e,t)),s=Ta(ft(r,e,n)),o=Ta(ft(t,n,r)),a=Ta(ft(t,n,e));return i!==s&&o!==a||!(i!==0||!wa(r,t,e))||!(s!==0||!wa(r,n,e))||!(o!==0||!wa(t,r,n))||!(a!==0||!wa(t,e,n))}function wa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Ta(r){return r>0?1:r<0?-1:0}function Cs(r,e){return ft(r.prev,r,r.next)<0?ft(r,e,r.next)>=0&&ft(r,r.prev,e)>=0:ft(r,e,r.prev)<0||ft(r,r.next,e)<0}function Od(r,e){let t=new Nc(r.i,r.x,r.y),n=new Nc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qu(r,e,t,n){let i=new Nc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ps(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Nc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var fi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];ed(e),td(n,e);let o=e.length;t.forEach(ed);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,td(n,t[l]);let a=l0(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ed(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function td(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Tn=class r extends $e{constructor(e=new Ft([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:x0,y,_,M,b,L,T=!1;g&&(y=g.getSpacedPoints(h),T=!0,u=!1,_=g.computeFrenetFrames(h,!1),M=new S,b=new S,L=new S),u||(m=0,p=0,f=0,v=0);let N=a.extractPoints(c),F=N.shape,k=N.holes;if(!fi.isClockWise(F)){F=F.reverse();for(let H=0,U=k.length;H<U;H++){let O=k[H];fi.isClockWise(O)&&(k[H]=O.reverse())}}let V=fi.triangulateShape(F,k),q=F;for(let H=0,U=k.length;H<U;H++){let O=k[H];F=F.concat(O)}function G(H,U,O){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(U,O)}let ee=F.length,se=V.length;function le(H,U,O){let w,P,D,J=H.x-U.x,B=H.y-U.y,Q=O.x-H.x,R=O.y-H.y,I=J*J+B*B,Y=J*R-B*Q;if(Math.abs(Y)>Number.EPSILON){let W=Math.sqrt(I),K=Math.sqrt(Q*Q+R*R),ie=U.x-B/W,ce=U.y+J/W,me=((O.x-R/K-ie)*R-(O.y+Q/K-ce)*Q)/(J*R-B*Q);w=ie+J*me-H.x,P=ce+B*me-H.y;let pe=w*w+P*P;if(pe<=2)return new he(w,P);D=Math.sqrt(pe/2)}else{let W=!1;J>Number.EPSILON?Q>Number.EPSILON&&(W=!0):J<-Number.EPSILON?Q<-Number.EPSILON&&(W=!0):Math.sign(B)===Math.sign(R)&&(W=!0),W?(w=-B,P=J,D=Math.sqrt(I)):(w=J,P=B,D=Math.sqrt(I/2))}return new he(w/D,P/D)}let ae=[];for(let H=0,U=q.length,O=U-1,w=H+1;H<U;H++,O++,w++)O===U&&(O=0),w===U&&(w=0),ae[H]=le(q[H],q[O],q[w]);let ge=[],Ae,oe=ae.concat();for(let H=0,U=k.length;H<U;H++){let O=k[H];Ae=[];for(let w=0,P=O.length,D=P-1,J=w+1;w<P;w++,D++,J++)D===P&&(D=0),J===P&&(J=0),Ae[w]=le(O[w],O[D],O[J]);ge.push(Ae),oe=oe.concat(Ae)}for(let H=0;H<m;H++){let U=H/m,O=p*Math.cos(U*Math.PI/2),w=f*Math.sin(U*Math.PI/2)+v;for(let P=0,D=q.length;P<D;P++){let J=G(q[P],ae[P],w);xe(J.x,J.y,-O)}for(let P=0,D=k.length;P<D;P++){let J=k[P];Ae=ge[P];for(let B=0,Q=J.length;B<Q;B++){let R=G(J[B],Ae[B],w);xe(R.x,R.y,-O)}}}let ue=f+v;for(let H=0;H<ee;H++){let U=u?G(F[H],oe[H],ue):F[H];T?(b.copy(_.normals[0]).multiplyScalar(U.x),M.copy(_.binormals[0]).multiplyScalar(U.y),L.copy(y[0]).add(b).add(M),xe(L.x,L.y,L.z)):xe(U.x,U.y,0)}for(let H=1;H<=h;H++)for(let U=0;U<ee;U++){let O=u?G(F[U],oe[U],ue):F[U];T?(b.copy(_.normals[H]).multiplyScalar(O.x),M.copy(_.binormals[H]).multiplyScalar(O.y),L.copy(y[H]).add(b).add(M),xe(L.x,L.y,L.z)):xe(O.x,O.y,d/h*H)}for(let H=m-1;H>=0;H--){let U=H/m,O=p*Math.cos(U*Math.PI/2),w=f*Math.sin(U*Math.PI/2)+v;for(let P=0,D=q.length;P<D;P++){let J=G(q[P],ae[P],w);xe(J.x,J.y,d+O)}for(let P=0,D=k.length;P<D;P++){let J=k[P];Ae=ge[P];for(let B=0,Q=J.length;B<Q;B++){let R=G(J[B],Ae[B],w);T?xe(R.x,R.y+y[h-1].y,y[h-1].x+O):xe(R.x,R.y,d+O)}}}function ve(H,U){let O=H.length;for(;--O>=0;){let w=O,P=O-1;P<0&&(P=H.length-1);for(let D=0,J=h+2*m;D<J;D++){let B=ee*D,Q=ee*(D+1);C(U+w+B,U+P+B,U+P+Q,U+w+Q)}}}function xe(H,U,O){l.push(H),l.push(U),l.push(O)}function fe(H,U,O){A(H),A(U),A(O);let w=i.length/3,P=x.generateTopUV(n,i,w-3,w-2,w-1);z(P[0]),z(P[1]),z(P[2])}function C(H,U,O,w){A(H),A(U),A(w),A(U),A(O),A(w);let P=i.length/3,D=x.generateSideWallUV(n,i,P-6,P-3,P-2,P-1);z(D[0]),z(D[1]),z(D[3]),z(D[1]),z(D[2]),z(D[3])}function A(H){i.push(l[3*H+0]),i.push(l[3*H+1]),i.push(l[3*H+2])}function z(H){s.push(H.x),s.push(H.y)}(function(){let H=i.length/3;if(u){let U=0,O=ee*U;for(let w=0;w<se;w++){let P=V[w];fe(P[2]+O,P[1]+O,P[0]+O)}U=h+2*m,O=ee*U;for(let w=0;w<se;w++){let P=V[w];fe(P[0]+O,P[1]+O,P[2]+O)}}else{for(let U=0;U<se;U++){let O=V[U];fe(O[2],O[1],O[0])}for(let U=0;U<se;U++){let O=V[U];fe(O[0]+ee*h,O[1]+ee*h,O[2]+ee*h)}}n.addGroup(H,i.length/3-H,0)})(),function(){let H=i.length/3,U=0;ve(q,U),U+=q.length;for(let O=0,w=k.length;O<w;O++){let P=k[O];ve(P,U),U+=P.length}n.addGroup(H,i.length/3-H,1)}()}this.setAttribute("position",new De(i,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ka[i.type]().fromJSON(i)),new r(n,e.options)}},x0={generateTopUV:function(r,e,t,n,i){let s=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new he(s,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],f=e[3*i+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-d),new he(u,1-f),new he(v,1-g)]:[new he(a,1-l),new he(h,1-d),new he(p,1-f),new he(m,1-g)]}},Oc=class r extends Wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Lr=class r extends Wi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ls=class r extends $e{constructor(e=.5,t=1,n=32,i=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new S,f=new he;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=s+m/n*o;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let x=g+m,y=x,_=x+n+1,M=x+n+2,b=x+1;a.push(y,_,b),a.push(_,M,b)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bc=class r extends $e{constructor(e=new Ft([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;fi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];fi.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=fi.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];i.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],y=x[0]+d,_=x[1]+d,M=x[2]+d;n.push(y,_,M),l+=3}}this.setIndex(n),this.setAttribute("position",new De(i,3)),this.setAttribute("normal",new De(s,3)),this.setAttribute("uv",new De(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let o=t[i];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}},tn=class r extends $e{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new S,u=new S,p=[],f=[],v=[],m=[];for(let g=0;g<=n;g++){let x=[],y=g/n,_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let b=M/t;d.x=-e*Math.cos(i+b*s)*Math.sin(o+y*a),d.y=e*Math.cos(o+y*a),d.z=e*Math.sin(i+b*s)*Math.sin(o+y*a),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(b+_,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let y=h[g][x+1],_=h[g][x],M=h[g+1][x],b=h[g+1][x+1];(g!==0||o>0)&&p.push(y,_,b),(g!==n-1||l<Math.PI)&&p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fc=class r extends Wi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},zn=class r extends $e{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new S,d=new S,u=new S;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let v=f/i*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let v=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,g=(i+1)*(p-1)+f,x=(i+1)*p+f;o.push(v,m,x),o.push(m,g,x)}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},zc=class r extends $e{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new S,u=new S,p=new S,f=new S,v=new S,m=new S,g=new S;for(let y=0;y<=n;++y){let _=y/n*s*Math.PI*2;x(_,s,o,e,p),x(_+.01,s,o,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,L=-t*Math.cos(b),T=t*Math.sin(b);d.x=p.x+(L*g.x+T*v.x),d.y=p.y+(L*g.y+T*v.y),d.z=p.z+(L*g.z+T*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(M/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){let M=(i+1)*(y-1)+(_-1),b=(i+1)*y+(_-1),L=(i+1)*y+_,T=(i+1)*(y-1)+_;a.push(M,b,T),a.push(b,L,T)}function x(y,_,M,b,L){let T=Math.cos(y),N=Math.sin(y),F=M/_*y,k=Math.cos(F);L.x=b*(2+k)*.5*T,L.y=b*(2+k)*N*.5,L.z=b*Math.sin(F)*.5}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Is=class r extends $e{constructor(e=new $a(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,l=new S,c=new he,h=new S,d=[],u=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=o.normals[m],x=o.binormals[m];for(let y=0;y<=i;y++){let _=y/i*Math.PI*2,M=Math.sin(_),b=-Math.cos(_);l.x=b*g.x+M*x.x,l.y=b*g.y+M*x.y,l.z=b*g.z+M*x.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let x=(i+1)*(m-1)+(g-1),y=(i+1)*m+(g-1),_=(i+1)*m+g,M=(i+1)*(m-1)+g;f.push(x,y,M),f.push(y,_,M)}}()})(),this.setIndex(f),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Hc=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new S,s=new S;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let m=a.getX(p+v),g=a.getX(p+(v+1)%3);i.fromBufferAttribute(o,m),s.fromBufferAttribute(o,g),nd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,d),nd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function nd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var av=Object.freeze({__proto__:null,BoxGeometry:ht,CapsuleGeometry:Cc,CircleGeometry:Pc,ConeGeometry:Lc,CylinderGeometry:Gt,DodecahedronGeometry:Ic,EdgesGeometry:Uc,ExtrudeGeometry:Tn,IcosahedronGeometry:Oc,LatheGeometry:Pr,OctahedronGeometry:Lr,PlaneGeometry:Yt,PolyhedronGeometry:Wi,RingGeometry:Ls,ShapeGeometry:Bc,SphereGeometry:tn,TetrahedronGeometry:Fc,TorusGeometry:zn,TorusKnotGeometry:zc,TubeGeometry:Is,WireframeGeometry:Hc});var Ja=class extends lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},tt=class extends On{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xi=class extends tt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ea(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function y0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ir=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break n}if(e>=s)break t;{let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0}}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kc=class extends Ir{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:s=e,a=2*t-n;break;case Zh:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=e,l=2*n-t;break;case Zh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),v=f*f,m=v*f,g=-u*m+2*u*v-u*f,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,y=(-1-p)*m+(1.5+p)*v+.5*f,_=p*m-p*v;for(let M=0;M!==a;++M)s[M]=g*o[h+M]+x*o[c+M]+y*o[l+M]+_*o[d+M];return s}},Vc=class extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Gc=class extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&y0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Sn.prototype.TimeBufferType=Float32Array,Sn.prototype.ValueBufferType=Float32Array,Sn.prototype.DefaultInterpolation=nc;var zi=class extends Sn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=Ia,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Sn{};Wc.prototype.ValueTypeName="color";var qc=class extends Sn{};qc.prototype.ValueTypeName="number";var Xc=class extends Ir{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)vt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qa=class extends Sn{InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};Qa.prototype.ValueTypeName="quaternion",Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string",Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=Ia,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Sn{};jc.prototype.ValueTypeName="vector";var Yc=class{constructor(e,t,n){let i=this,s,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,o===!1&&i.onStart!==void 0&&i.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},_0=new Yc,$c=class{constructor(e){this.manager=e!==void 0?e:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},eo=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ml=new ze,id=new S,rd=new S,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;id.setFromMatrixPosition(e.matrixWorld),t.position.copy(id),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sd=new ze,ds=new S,bl=new S,Zc=class extends to{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ds.setFromMatrixPosition(e.matrixWorld),n.position.copy(ds),bl.copy(n.position),bl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bl),n.updateMatrixWorld(),i.makeTranslation(-ds.x,-ds.y,-ds.z),sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd)}},_i=class extends Ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kc=class extends to{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},no=class extends Ur{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var ov=new ze,lv=new ze,cv=new ze;var io=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ad(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ad();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ad(){return performance.now()}var hv=new S,uv=new vt,dv=new S,pv=new S;var fv=new S,mv=new vt,gv=new S,vv=new S;var hh="\\[\\]\\.:\\/",M0=new RegExp("["+hh+"]","g"),Sl="[^"+hh+"]",b0="[^"+hh.replace("\\.","")+"]",S0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Sl)+/(WCOD+)?/.source.replace("WCOD",b0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl)+"$"),w0=["material","materials","bones","map"],dt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);w0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(r,e,t){let n=t||dt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var od=new ze,ro=class{constructor(e,t,n=0,i=1/0){this.ray=new Gi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(od),this}intersectObject(e,t=!0,n=[]){return Jc(e,this,n,t),n.sort(ld),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Jc(e[i],this,n,t);return n.sort(ld),n}};function ld(r,e){return r.distance-e.distance}function Jc(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Jc(s[o],e,t,!0)}}var yv=new he;var _v=new S,Mv=new S;var bv=new S;var Sv=new S,wv=new ze,Tv=new ze;var Ev=new S,Av=new re,Rv=new re;var Cv=new S,Pv=new S,Lv=new S;var Iv=new S,Uv=new Ss;var Dv=new wn;var Nv=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);var ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},T0=new Rr(-1,1,1,-1,0,1),uh=class extends $e{constructor(){super(),this.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new De([0,2,0,0,2,0],2))}},E0=new uh,bi=class{constructor(e){this._mesh=new be(E0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,T0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var uo=class extends nn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mi.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ns=class extends nn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},po=class extends nn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uo(ho),this.copyPass.material.blending=cd,this.clock=new io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ns!==void 0&&(o instanceof Ns?n=!0:o instanceof po&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Os=class extends nn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new re}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Fd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Or=class r extends nn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new re(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(s,o,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new jt(s,o,{type:An});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new jt(s,o,{type:An});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}let a=Fd;this.highPassUniforms=Mi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new he(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ho;this.copyUniforms=Mi.clone(h.uniforms),this.blendMaterial=new lt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_t,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new re,this.oldClearAlpha=1,this.basic=new wt,this.fsQuad=new bi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new he(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Or.BlurDirectionX=new he(1,0);Or.BlurDirectionY=new he(0,1);var zd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var mo=class extends nn{constructor(){super();let e=zd;this.uniforms=Mi.clone(e.uniforms),this.material=new Ja({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Je.getTransfer(this._outputColorSpace)===it&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ud?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===so?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===md&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fr=class extends Zn{constructor(){super();let e=new ht;e.deleteAttribute("uv");let t=new tt({side:eh}),n=new tt,i=new _i(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new be(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new be(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new be(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new be(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new be(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new be(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new be(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new be(e,Br(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new be(e,Br(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let f=new be(e,Br(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let v=new be(e,Br(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new be(e,Br(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new be(e,Br(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Br(r){let e=new wt;return e.color.setScalar(r),e}var A0="photos",R0="media";var fx={[A0]:new Map,[R0]:new Map};function Hd(r,e,t,n,i,s={}){let o=P0(r,e,t,n,i),a=o.canvas.getContext("2d"),l=o.canvas.width-46,c=t==="gold"?58:46;for(let h of[s.voice&&"voice",s.back&&"back"].filter(Boolean))a.save(),a.shadowColor="rgba(0,0,0,.35)",a.shadowBlur=8,a.fillStyle=h==="voice"?"rgba(255,90,106,.95)":"rgba(255,211,107,.95)",a.beginPath(),a.arc(l,c,22,0,Math.PI*2),a.fill(),a.restore(),a.strokeStyle="#fff",a.fillStyle="#fff",a.lineWidth=3.2,a.lineCap="round",a.lineJoin="round",h==="voice"?(a.beginPath(),a.moveTo(l-10,c-5),a.lineTo(l-5,c-5),a.lineTo(l+1,c-11),a.lineTo(l+1,c+11),a.lineTo(l-5,c+5),a.lineTo(l-10,c+5),a.closePath(),a.fill(),a.beginPath(),a.arc(l+3,c,7,-.9,.9),a.stroke(),a.beginPath(),a.arc(l+3,c,12,-.9,.9),a.stroke()):(a.beginPath(),a.arc(l,c,9,-2.6,1.6),a.stroke(),a.beginPath(),a.moveTo(l-13,c-9),a.lineTo(l-8,c-2),a.lineTo(l-2,c-9),a.stroke()),l-=52;return o}function kd(r,e,t,n){let i=r.width,s=r.height,o=document.createElement("canvas");o.width=i,o.height=s;let a=o.getContext("2d"),l=e&&e.type==="photo"&&e.image?"photo":e&&e.type==="text"&&e.text?"text":"none",c=`${n}, "Kaiti SC", "STKaiti", "KaiTi", cursive`,h=(v,m,g,x,y="#fbf6ea")=>{a.fillStyle=y,a.fillRect(v,m,g,x);for(let _=0;_<g*x/220;_++)a.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,a.fillRect(v+Math.random()*g,m+Math.random()*x,1.5,1.5)},d,u,p,f;if(t==="polaroid"){h(0,0,i,s,"#f6f1e4");let v=r.__img||{x:30,y:30,w:i-60,h:i-60};d=v.x,u=v.y,p=v.w,f=v.h}else if(t==="gold"){let v=a.createLinearGradient(0,0,i,s);v.addColorStop(0,"#6e4a12"),v.addColorStop(.3,"#e9c76d"),v.addColorStop(.6,"#9a6b1c"),v.addColorStop(1,"#f2d98f"),a.fillStyle=v,a.fillRect(0,0,i,s),d=34,u=34,p=i-68,f=s-68}else a.beginPath(),a.roundRect?a.roundRect(0,0,i,s,28):a.rect(0,0,i,s),a.clip(),d=0,u=0,p=i,f=s;if(l==="photo"){let v=Math.max(p/e.image.width,f/e.image.height),m=p/v,g=f/v;if(a.drawImage(e.image,(e.image.width-m)/2,(e.image.height-g)/2,m,g,d,u,p,f),e.text){let x=a.createLinearGradient(0,u+f-120,0,u+f);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(1,"rgba(0,0,0,.6)"),a.fillStyle=x,a.fillRect(d,u+f-120,p,120),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",go(a,e.text,p-50,40,c),a.fillText(e.text,d+p/2,u+f-42)}t==="polaroid"&&(a.strokeStyle="rgba(0,0,0,.12)",a.lineWidth=2,a.strokeRect(d,u,p,f))}else{t==="polaroid"&&(d=0,u=0,p=i,f=s),t!=="polaroid"&&h(d,u,p,f);let v=()=>{a.save(),a.translate(d+p-92,u+82),a.rotate(.18),a.strokeStyle="rgba(180,60,60,.5)",a.lineWidth=3,a.beginPath(),a.arc(0,0,46,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(0,0,37,0,Math.PI*2),a.stroke(),a.fillStyle="rgba(180,60,60,.58)",a.font="600 14px Georgia, serif",a.textAlign="center",a.fillText("MERRY",0,-5),a.fillText("XMAS",0,14),a.restore()};if(l==="text"){let m=p-76,g=f-210,x=String(e.text).split(`
`).length,y=66,_,M;do a.font=`${y}px ${c}`,_=C0(a,e.text,m),M=y*1.55,y-=2;while((_.length*M>g||_.length>x&&y>34)&&y>18);let b=_.length<=4,L=_.length*M,T=b?u+60+(f-60-L)/2+M*.7:u+150+y;a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;let N=T+y*.3;for(let F=N-Math.floor((N-u-40)/M)*M;F<u+f-30;F+=M)a.beginPath(),a.moveTo(d+34,F),a.lineTo(d+p-34,F),a.stroke();v(),a.fillStyle="#3a2a22",a.textBaseline="alphabetic",a.textAlign=b?"center":"left",_.forEach((F,k)=>a.fillText(F,b?d+p/2:d+50,T+k*M)),a.fillStyle="rgba(180,70,70,.7)",a.textAlign="right",a.font=`${Math.round(y*.6)}px ${c}`,a.fillText("\u2661",d+p-50,Math.min(u+f-40,T+(_.length-1)*M+M*.95))}else{a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;for(let m=u+70;m<u+f-30;m+=54)a.beginPath(),a.moveTo(d+34,m),a.lineTo(d+p-34,m),a.stroke();v(),a.fillStyle="rgba(120,90,70,.45)",a.textAlign="center",a.font=`34px ${c}`,a.fillText("\u2661",d+p/2,u+f*.6)}}return o}function C0(r,e,t){let n=[];for(let i of String(e).split(`
`)){let s="";for(let o of i)r.measureText(s+o).width>t&&s?(n.push(s),s=o):s+=o;n.push(s)}return n}function P0(r,e,t,n,i){let s=r.width,o=r.height,a=document.createElement("canvas"),l=a.getContext("2d");if(t==="polaroid"){let h=n?120:70,d=520,u=Math.min(1.6,Math.max(.62,s/o)),p=u>=1?d:Math.round(d*u),f=u>=1?Math.round(d/u):d,v=p+30*2;a.width=v,a.height=30+f+h,a.__img={x:30,y:30,w:p,h:f},l.fillStyle="#fbf8f1",l.fillRect(0,0,a.width,a.height);for(let m=0;m<1400;m++)l.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,l.fillRect(Math.random()*a.width,Math.random()*a.height,1.5,1.5);dh(l,r,s,o,30,30,p,f),l.strokeStyle="rgba(0,0,0,0.12)",l.lineWidth=2,l.strokeRect(30,30,p,f),n&&e&&(l.fillStyle="#3a2f28",l.textAlign="center",l.textBaseline="middle",go(l,e,v-60,52,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(e,v/2,30+f+h/2+4))}else if(t==="gold"){let h=s/o,d=h>=1?560:Math.round(560*h),u=h>=1?Math.round(560/h):560,p=34;a.width=d+p*2,a.height=u+p*2+(n&&e?64:0);let f=l.createLinearGradient(0,0,a.width,a.height);f.addColorStop(0,"#7a5214"),f.addColorStop(.25,"#f7dc8a"),f.addColorStop(.5,"#a8741e"),f.addColorStop(.75,"#ffe9a8"),f.addColorStop(1,"#6e4a12"),l.fillStyle=f,l.fillRect(0,0,a.width,a.height),l.strokeStyle="rgba(60,35,5,0.6)",l.lineWidth=3,l.strokeRect(p*.35,p*.35,a.width-p*.7,a.height-p*.7),l.fillStyle="#1a1208",l.fillRect(p-6,p-6,d+12,u+12),dh(l,r,s,o,p,p,d,u),n&&e&&(l.fillStyle="#3b2606",l.textAlign="center",l.textBaseline="middle",go(l,e,a.width-60,40,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(e,a.width/2,u+p*2+22))}else{let h=s/o;a.width=h>=1?600:Math.round(600*h),a.height=h>=1?Math.round(600/h):600;let d=28;if(l.beginPath(),l.roundRect?l.roundRect(0,0,a.width,a.height,d):l.rect(0,0,a.width,a.height),l.clip(),dh(l,r,s,o,0,0,a.width,a.height),n&&e){let u=l.createLinearGradient(0,a.height-110,0,a.height);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.6)"),l.fillStyle=u,l.fillRect(0,a.height-110,a.width,110),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",go(l,e,a.width-60,44,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(e,a.width/2,a.height-42)}}return{canvas:a,aspect:a.width/a.height}}function dh(r,e,t,n,i,s,o,a){let l=Math.max(o/t,a/n),c=o/l,h=a/l;r.drawImage(e,(t-c)/2,(n-h)/2,c,h,i,s,o,a)}function go(r,e,t,n,i){let s=n;do r.font=`${s}px ${i}`,s-=2;while(r.measureText(e).width>t&&s>14)}var Rn=null,vo=null,ph=new Set;function Gd(r){vo=r}function mh(r){return ph.add(r),()=>ph.delete(r)}var fh=()=>ph.forEach(r=>{try{r(Rn?Rn.key:null)}catch{}});function xo(r,e=r){if(Hr(),!r)return Promise.resolve();let t=new Audio(r);return t.playsInline=!0,Rn={a:t,key:e},vo?.duck?.(!0),fh(),new Promise(n=>{let i=()=>{Rn&&Rn.a===t&&(Rn=null,vo?.duck?.(!1),fh()),n()};t.onended=i,t.onerror=i,t.play().catch(i)})}function Hr(){if(!Rn)return;let{a:r}=Rn;Rn=null;try{r.pause()}catch{}vo?.duck?.(!1),fh()}var Fs=r=>!!Rn&&(r==null||Rn.key===r),Bs;function zs(){if(!Bs){let r=window.AudioContext||window.webkitAudioContext;if(!r)return null;Bs=new r}return Bs.state==="suspended"&&Bs.resume(),Bs}function zt(r=880,e=.18,t=1.6){let n=zs();if(!n)return;let i=n.currentTime,s=n.createGain();s.gain.value=e,s.connect(n.destination),[[1,1],[2.76,.45],[5.4,.22],[8.93,.1]].forEach(([o,a])=>{let l=n.createOscillator(),c=n.createGain();l.type="sine",l.frequency.value=r*o,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(a,i+.004),c.gain.exponentialRampToValueAtTime(5e-4,i+t/Math.sqrt(o)),l.connect(c),c.connect(s),l.start(i),l.stop(i+t+.1)})}function Wd(r=1){let e=zs();if(!e)return;let t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle",n.frequency.setValueAtTime(260*r,t),n.frequency.exponentialRampToValueAtTime(620*r,t+.08),i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.22,t+.01),i.gain.exponentialRampToValueAtTime(1e-4,t+.22),n.connect(i),i.connect(e.destination),n.start(t),n.stop(t+.25),zt(1046*r,.06,.9)}function xt(r=784){[0,4,7,12,16].forEach((e,t)=>setTimeout(()=>zt(r*Math.pow(2,e/12),.1,1.8),t*70))}function qd(){let r=zs();if(!r)return;let e=r.currentTime,t=r.createOscillator(),n=r.createGain();t.type="sine",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(60,e+.15),n.gain.setValueAtTime(.25,e),n.gain.exponentialRampToValueAtTime(1e-4,e+.2),t.connect(n),n.connect(r.destination),t.start(e),t.stop(e+.22)}var Qn;function kr(r=.5){let e=zs();if(!e)return;if(!Qn){Qn=e.createBuffer(1,e.sampleRate*.6,e.sampleRate);let s=Qn.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=Math.random()*2-1}let t=e.currentTime,n=e.createGain();n.gain.value=r,n.connect(e.destination);let i=(s,o,a,l,c,h=.9)=>{let d=e.createBufferSource();d.buffer=Qn;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=h,u.frequency.setValueAtTime(a,t+s),u.frequency.exponentialRampToValueAtTime(l,t+s+o);let p=e.createBiquadFilter();p.type="highpass",p.frequency.value=700;let f=e.createGain();f.gain.setValueAtTime(1e-4,t+s),f.gain.exponentialRampToValueAtTime(c,t+s+o*.35),f.gain.exponentialRampToValueAtTime(1e-4,t+s+o),d.connect(u),u.connect(p),p.connect(f),f.connect(n),d.start(t+s,Math.random()*.2,o+.05)};i(0,.28,1400,4200,.35),i(.05,.22,2600,6e3,.12,1.6);for(let s=0;s<5;s++)i(.03+Math.random()*.2,.025+Math.random()*.03,3e3+Math.random()*3e3,5e3+Math.random()*3e3,.08+Math.random()*.08,3);i(.27,.06,900,600,.12,1.2)}var zr=.8,Xd=!0;function jd(r,e=.8){Xd=r,zr=e}function Vr(r,e){let t=r.createGain();return t.gain.value=e*zr,t.connect(r.destination),t}function Yd(r){if(!Qn){Qn=r.createBuffer(1,r.sampleRate*.6,r.sampleRate);let t=Qn.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}let e=r.createBufferSource();return e.buffer=Qn,e.loop=!0,e}var ei=()=>Xd&&zs();function ti(r=.9,e=!0,t=.35){let n=ei();if(!n)return;let i=n.currentTime,s=Vr(n,t),o=Yd(n),a=n.createBiquadFilter(),l=n.createGain();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(e?300:3e3,i),a.frequency.exponentialRampToValueAtTime(e?3200:260,i+r),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(1,i+r*.45),l.gain.exponentialRampToValueAtTime(1e-4,i+r),o.connect(a),a.connect(l),l.connect(s),o.start(i),o.stop(i+r+.05)}function Gr(r=1.5,e=14,t=.05){if(!ei())return;let n=Math.round(r*e),i=[1568,1760,2093,2349,2637,3136,3520];for(let s=0;s<n;s++)setTimeout(()=>zt(i[Math.floor(Math.random()*i.length)],t*zr*(.5+Math.random()*.6),.8),s/n*r*1e3+Math.random()*60)}function gh(r=2,e=.12){let t=ei();if(!t)return;let n=t.currentTime,i=Vr(t,e);[0,7,12].forEach((s,o)=>{let a=t.createOscillator(),l=t.createGain();a.type=o?"sine":"triangle",a.frequency.setValueAtTime(110*Math.pow(2,s/12),n),a.frequency.exponentialRampToValueAtTime(440*Math.pow(2,s/12),n+r),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(o?.35:.6,n+r*.9),l.gain.exponentialRampToValueAtTime(1e-4,n+r+.15),a.connect(l),l.connect(i),a.start(n),a.stop(n+r+.2)}),ti(r,!0,e*1.6)}var Vd=0;function $d(r=1){let e=ei();if(!e||performance.now()-Vd<110)return;Vd=performance.now();let t=e.currentTime,n=Vr(e,.32*Math.min(1.4,r)),i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(90+Math.random()*30,t),i.frequency.exponentialRampToValueAtTime(38,t+.45),s.gain.setValueAtTime(1,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.6),i.connect(s),s.connect(n),i.start(t),i.stop(t+.65);let o=Yd(e),a=e.createBiquadFilter(),l=e.createGain();a.type="lowpass",a.frequency.setValueAtTime(2400,t),a.frequency.exponentialRampToValueAtTime(300,t+.5),l.gain.setValueAtTime(.7,t),l.gain.exponentialRampToValueAtTime(1e-4,t+.55),o.connect(a),a.connect(l),l.connect(n),o.start(t),o.stop(t+.6);for(let c=0;c<10;c++){let h=e.createBufferSource(),d=e.createBiquadFilter(),u=e.createGain(),p=t+.25+Math.random()*.9;h.buffer=Qn,d.type="highpass",d.frequency.value=3e3+Math.random()*3e3,u.gain.setValueAtTime(1e-4,p),u.gain.exponentialRampToValueAtTime(.25+Math.random()*.3,p+.004),u.gain.exponentialRampToValueAtTime(1e-4,p+.04),h.connect(d),d.connect(u),u.connect(n),h.start(p,Math.random()*.4,.06)}}function Zd(r=.8){let e=ei();if(!e)return;let t=e.currentTime,n=Vr(e,.08),i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(700,t),i.frequency.exponentialRampToValueAtTime(2400,t+r),s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(1,t+.08),s.gain.exponentialRampToValueAtTime(1e-4,t+r),i.connect(s),s.connect(n),i.start(t),i.stop(t+r+.05),ti(r,!0,.12)}function Kd(r=!1){let e=ei();if(!e)return;let t=e.currentTime,n=Vr(e,.18),i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.value=r?1320:880,s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(1,t+.01),s.gain.exponentialRampToValueAtTime(1e-4,t+(r?.6:.25)),i.connect(s),s.connect(n),i.start(t),i.stop(t+.7)}function Jd(r=1){ei()&&(zt(2093,.12*r*zr,2.2),setTimeout(()=>zt(3136,.07*r*zr,1.8),60),Gr(.8,18,.035*r))}function Si(r=3,e=.09){let t=ei();if(!t)return;let n=t.currentTime,i=Vr(t,e);[262,330,392,523,659].forEach((s,o)=>{let a=t.createOscillator(),l=t.createGain();a.type="sine",a.frequency.value=s,a.detune.value=(Math.random()-.5)*12,l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.5/(1+o*.3),n+r*.5),l.gain.exponentialRampToValueAtTime(1e-4,n+r),a.connect(l),l.connect(i),a.start(n),a.stop(n+r+.1)})}function Qd(){ei()&&[0,4,7,11,14,19].forEach((r,e)=>setTimeout(()=>zt(784*Math.pow(2,r/12),.09*zr,2),e*90))}var yo=.35,Be=Math.PI*2,Mt=r=>r<0?0:r>1?1:r,Wr=r=>r*r*(3-2*r),ep=r=>{let t=r-1;return 1+(1.5+1)*t*t*t+1.5*t*t},tp=["swirl","burst","spiral","wave","rain"],L0=[.35,.3,.5,.5,.45],I0={crane:[{t:0,d:.34,el:.02,az:-.5,look:.04,w:1},{t:.55,d:.42,el:-.1,az:.35,look:.8,w:1},{t:.72,d:.55,el:-.14,az:.45,look:1,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],orbit:[{t:0,d:.8,el:.3,az:-2.2,look:.45,w:1},{t:.78,d:.9,el:.12,az:.15,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],dolly:[{t:0,d:2.3,el:.42,az:.25,look:.55,w:1},{t:.75,d:1.05,el:.12,az:0,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],swoop:[{t:0,d:1.5,el:1.3,az:.9,look:.35,w:1},{t:.55,d:.7,el:.05,az:-.35,look:.45,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}]},U0=new Set(["model","pine","cedar","holly"]),_o=new Set(["heart","text","star","snowflake"]),je=()=>{let r=0,e=0;for(;r===0;)r=Math.random();for(;e===0;)e=Math.random();return Math.sqrt(-2*Math.log(r))*Math.cos(Be*e)},D0={low:1,medium:1.5,high:2};function N0(r){let e=[],t=[];for(let i of r){let s=i.index?i.toNonIndexed():i;e.push(...s.attributes.position.array),t.push(...s.attributes.normal.array)}let n=new $e;return n.setAttribute("position",new De(e,3)),n.setAttribute("normal",new De(t,3)),n}var O0=`
  attribute vec3 aScatter;
  attribute vec3 color;
  attribute float aSize;
  attribute float aRand;
  attribute float aKind;
  attribute float aT;
  attribute float aOrder;
  uniform float uTime, uMix, uSize, uPR, uTwinkle, uSpread, uSwirl, uStyle, uDir, uBaseY, uH, uLift, uHQ;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpark;
  float backOut(float x) { float c1 = 1.5; float y = x - 1.0; return 1.0 + (c1 + 1.0) * y * y * y + c1 * y * y; }
  void main() {
    // \u4E0D\u540C\u53D8\u5F62\u65B9\u5F0F\uFF1A\u7C92\u5B50\u51FA\u53D1\u7684\u5148\u540E\u987A\u5E8F\u4E0D\u540C
    float hgt = clamp((position.y - uBaseY) / uH, 0.0, 1.0);
    float ord = aOrder;
    if (uStyle > 0.5) {
      if (uStyle < 1.5) ord = aRand * 0.25;
      else if (uStyle < 2.5) ord = 1.0 - hgt * 0.92 - aRand * 0.08;
      else if (uStyle < 3.5) ord = hgt * 0.9 + aRand * 0.1;
      else ord = aRand;
    }
    float m = clamp((uMix - ord * uSpread) / (1.0 - uSpread), 0.0, 1.0);
    float e = m * m * (3.0 - 2.0 * m);
    float bell = sin(e * 3.14159);
    vec3 a = position, b = aScatter, p;
    if (uStyle < 0.5) {
      // \u65CB\u6DA1\uFF1A\u8FB9\u8F6C\u8FB9\u5411\u4E0A\u626C\u8D77
      p = mix(a, b, e);
      float sw = bell * (1.2 + aRand * 2.2) * uSwirl;
      float c = cos(sw), s = sin(sw);
      p.xz = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
      p.y += bell * (0.3 + aRand * 1.1) * uLift;
    } else if (uStyle < 1.5) {
      // \u7206\u6563\uFF1A\u51B2\u8FC7\u5934\u518D\u5F39\u56DE\uFF1B\u805A\u5408\u65F6\u5411\u5185\u6536\u7F29\u518D\u5F39\u5F00
      float f = uDir > 0.0 ? backOut(m) : 1.0 - backOut(1.0 - m);
      p = mix(a, b, f);
      vec3 out0 = vec3(a.x, a.y - uBaseY - uH * 0.45, a.z);
      p += normalize(out0 + vec3(0.0001)) * bell * (1.0 + aRand * 1.5);
    } else if (uStyle < 2.5) {
      // \u87BA\u65CB\uFF1A\u7ED5\u7740\u4E2D\u5FC3\u8F6C\u4E00\u5708
      float ra = length(a.xz), rb = length(b.xz);
      float aa = atan(a.z, a.x), ab = atan(b.z, b.x);
      float d = mod(ab - aa + 3.14159, 6.28318) - 3.14159 + 6.28318 * uDir;
      float ang = aa + d * e;
      float r = mix(ra, rb, e) + bell * (0.8 + aRand);
      p = vec3(cos(ang) * r, mix(a.y, b.y, e) + bell * 1.6, sin(ang) * r);
    } else if (uStyle < 3.5) {
      // \u6CE2\u6D6A\uFF1A\u4E00\u5C42\u5C42\u8361\u5F00
      p = mix(a, b, e);
      p.y += bell * sin(hgt * 12.0 + e * 8.0 + aRand * 2.0) * 1.3;
      p.xz *= 1.0 + bell * 0.35;
    } else {
      // \u6D41\u661F\u96E8\uFF1A\u7ECF\u8FC7\u9AD8\u7A7A\u843D\u4E0B
      vec3 c = mix(a, b, 0.5) + vec3(0.0, 9.0 + aRand * 8.0, 0.0);
      p = mix(mix(a, c, e), mix(c, b, e), e);
    }
    m = e;
    // \u6563\u5F00\u72B6\u6001\u4E0B\u7F13\u6162\u6F02\u6D6E
    p += vec3(sin(uTime * 0.55 + aRand * 40.0), cos(uTime * 0.45 + aRand * 31.0), sin(uTime * 0.38 + aRand * 23.0)) * 0.22 * m;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 1.0 + uTwinkle * 0.55 * sin(uTime * (1.5 + aRand * 4.0) + aRand * 120.0);
    float glow = 1.0;
    if (aKind > 0.5 && aKind < 1.5) {
      // \u4E1D\u5E26\uFF1A\u6D41\u52A8\u7684\u5149
      glow = 0.55 + 1.3 * pow(0.5 + 0.5 * sin(aT * 60.0 - uTime * 3.2), 6.0);
    } else if (aKind > 1.5 && aKind < 2.5) {
      glow = 0.6 + 0.9 * pow(0.5 + 0.5 * sin(aT * 6.2832 * 4.0 + uTime * 1.6), 4.0);
    }
    // \u9AD8\u753B\u8D28\uFF1A\u5C11\u6570\u7C92\u5B50\u5076\u5C14\u95EA\u51FA\u5341\u5B57\u661F\u8292\uFF1B\u8FDC\u5904\u7684\u7C92\u5B50\u7A0D\u6697\uFF0C\u5C42\u6B21\u66F4\u5206\u660E
    float spark = uHQ * step(0.86, fract(aRand * 7.31)) * pow(max(0.0, sin(uTime * (0.5 + aRand * 1.2) + aRand * 57.0)), 8.0);
    vSpark = spark;
    gl_PointSize = uSize * aSize * tw * uPR * (64.0 / -mv.z) * (1.0 + spark * 4.0);
    float fog = 1.0 - uHQ * 0.32 * clamp((-mv.z - 14.0) / 30.0, 0.0, 1.0);
    vColor = color * glow * fog;
    vAlpha = clamp(0.55 + 0.45 * tw, 0.0, 1.0);
    // \u53EA\u5728\u6563\u5F00\u65F6\u51FA\u73B0\u7684\u7C92\u5B50\uFF08\u5EFA\u6A21\u6811\uFF09\uFF1A\u6210\u6811\u65F6\u85CF\u8D77\u6765
    if (aKind > 2.5) { float sh = smoothstep(0.2, 0.75, m); vAlpha *= sh; gl_PointSize *= sh; }
  }
`,B0=`
  uniform float uFade, uHQ;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpark;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    if (vSpark > 0.01) {
      // \u5341\u5B57\u661F\u8292\uFF1A\u7EC6\u957F\u7684\u5149\u7EBF + \u767D\u8272\u7684\u82AF
      float rays = exp(-abs(uv.y) * 46.0) * (1.0 - abs(uv.x) * 2.0) + exp(-abs(uv.x) * 46.0) * (1.0 - abs(uv.y) * 2.0);
      float c = exp(-d * d * 60.0);
      float a = clamp(rays * 0.9 + c, 0.0, 1.0) * uFade;
      gl_FragColor = vec4(mix(vColor, vec3(1.0), 0.55) * (rays + c * 1.4) * (0.4 + vSpark), a);
      return;
    }
    float core = smoothstep(0.5, 0.0, d);
    float a = pow(core, 1.6) * vAlpha * uFade;
    // \u9AD8\u753B\u8D28\uFF1A\u66F4\u4EAE\u7684\u767D\u82AF + \u67D4\u548C\u7684\u5F69\u8272\u5149\u6655\uFF0C\u50CF\u771F\u7684\u5C0F\u706F\u73E0
    vec3 col = vColor * (0.45 + 0.9 * pow(core, 5.0));
    col += uHQ * vec3(1.0) * pow(core, 10.0) * 0.35 * dot(vColor, vec3(0.33));
    gl_FragColor = vec4(col, a);
  }
`,F0=`
  attribute float aRand;
  uniform float uTime, uH, uPR, uSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y = mod(p.y - uTime * (0.6 + aRand * 0.9) + uH * 0.5, uH) - uH * 0.5;
    p.x += sin(uTime * 0.7 + aRand * 30.0) * 0.6;
    p.z += cos(uTime * 0.5 + aRand * 20.0) * 0.6;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.5 + aRand) * uPR * (20.0 / -mv.z);
    vAlpha = 0.25 + 0.55 * aRand;
  }
`,z0=`
  attribute float aRand;
  uniform float uTime, uPR;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aRand * 2.2) * uPR;
    vAlpha = 0.25 + 0.6 * (0.5 + 0.5 * sin(uTime * (0.5 + aRand * 2.0) + aRand * 80.0));
  }
`,np=`
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.05, d) * vAlpha);
  }
`,Mo=class{constructor(e,t){this.cfg=t,this.canvas=e,this.renderer=new Cr({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=hd,this.scene=new Zn,this.camera=new Pt(45,1,.1,400);let n=new vi(this.renderer);this.scene.environment=n.fromScene(new Fr,.04).texture,n.dispose(),this.scene.add(new no(16777215,.35)),this.starLight=new _i(16765562,8,14,1.6),this.scene.add(this.starLight),this.group=new ot,this.group.position.y=-.3,this.scene.add(this.group),this.composer=new fo(this.renderer),this.composer.addPass(new Os(this.scene,this.camera)),this.bloom=new Or(new he(256,256),t.bloom,.42,.68),this.composer.addPass(this.bloom),this.overlayScene=new Zn,this.overlayGroup=new ot,this.overlayScene.add(this.overlayGroup);let i=new Os(this.overlayScene,this.camera);i.clear=!1,i.clearDepth=!0,this.composer.addPass(i),this.composer.addPass(new mo),this.state="tree",this.mix=0,this.mixTarget=0,this.time=0,this.snowTime=0,this.rotVel=0,this.rotTarget=0,this.spin=0,this.tilt=.08,this.tiltTarget=.08,this.zoom=1,this.focusIdx=-1,this.photos=[],this.photoSources=[],this.spread=yo,this.mixSpeed=null,this.intro=null,this.starAppear=1,this.starDrop=0,this.fx=[],this.rotScale=1,this._q=new vt,this._q2=new vt,this._v=new S,this._v2=new S,this._m=new ze,this._m2=new ze,this._e=new Bt,this._q2=new vt,this._e2=new Bt,this._s=new S,this.raycaster=new ro,this._yAxis=new S(0,1,0),this._qf=new vt,this.notes=[],this._seed=Math.random()*4294967296>>>0;for(let s of["buildParticles","buildOrnaments","buildStar","buildBaseGifts"]){let o=this[s].bind(this),a=0;for(let l of s)a=a*31+l.charCodeAt(0)>>>0;this[s]=(...l)=>this.seeded(a,()=>o(...l))}this.buildAll(),this.buildFx(),this.resize()}get H(){return this.cfg.height}get R(){return this.cfg.width}get baseY(){return-this.cfg.height/2}get isFir(){return U0.has(this.cfg.treeStyle)}get isModel(){return this.isFir||this.cfg.treeStyle==="lowpoly"}modelLayer(e){let t=Math.max(3,Math.round(this.cfg.layers)),n=e/t,i=(e+1)/t,s=this.R*Math.pow(1-n,.95)*1.02+.08,o=e===t-1?0:this.R*Math.pow(1-i,.95)*.42;return{L:t,f0:n,f1:i,rb:s,rt:o}}modelRadius(e){let t=Math.max(3,Math.round(this.cfg.layers)),n=Math.min(t-1,Math.floor(e*t)),{f0:i,f1:s,rb:o,rt:a}=this.modelLayer(n);return o+(a-o)*((e-i)/(s-i))}radiusAt(e){let t=this.R;if(this.isFir)return this.firEnvelope(e)*.9;if(this.isModel)return this.modelRadius(e);switch(this.cfg.treeStyle){case"tiered":{let n=Math.max(2,Math.round(this.cfg.layers)),i=e*n%1;return t*Math.pow(1-e,.95)*(1-.42*i)+.05}case"plump":return t*Math.pow(1-e,.72);case"slim":return t*.7*(1-e);default:return t*(1-e)}}envelopeAt(e){let t=this.R;if(this.isFir)return this.firEnvelope(e);if(this.isModel)return t*Math.pow(1-e,.95)*.95+.1;switch(this.cfg.treeStyle){case"plump":return t*Math.pow(1-e,.72);case"slim":return t*.7*(1-e);case"tiered":return t*Math.pow(1-e,.95)*.9;default:return t*(1-e)}}scatterPoint(e,t,n){let i=this.cfg.scatterShape,s=11*this.cfg.scatterRange*(i==="text"?.52:_o.has(i)?.64:1);switch(this.cfg.scatterShape){case"galaxy":{let a=t%3,l=s*1.15*Math.pow(Math.random(),.65)+.6,c=a*Be/3+l*.42+je()*.35/(.4+l*.08);e.set(Math.cos(c)*l,je()*.45*(1.2-l/(s*1.5)),Math.sin(c)*l),e.applyAxisAngle(new S(1,0,0),.38);break}case"heart":{let o=Math.random()*Be,a=Math.pow(Math.random(),.45),l=s/17,c=16*Math.pow(Math.sin(o),3),h=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);e.set(c*l*a,h*l*a+s*.12,je()*s*.12*(1.1-a*.6));break}case"shell":{let o=Math.random()*2-1,a=Math.random()*Be,l=s*(.85+Math.random()*.15),c=Math.sqrt(1-o*o);e.set(Math.cos(a)*c*l,o*l*.85,Math.sin(a)*c*l);break}case"star":{let o=Math.floor(Math.random()*10),a=u=>{let p=u%2?s*.36:s*.86,f=Math.PI/2+u*Math.PI/5;return[Math.cos(f)*p,Math.sin(f)*p]},[l,c]=a(o),[h,d]=a(o+1);if(Math.random()<.45){let u=Math.random();e.set(l+(h-l)*u+je()*.08,c+(d-c)*u+je()*.08,je()*.15)}else{let u=Math.random(),p=Math.random();u+p>1&&(u=1-u,p=1-p),e.set(l*u+h*p,c*u+d*p,je()*s*.05)}e.y+=s*.05;break}case"snowflake":{let o=Math.floor(Math.random()*6)*Math.PI/3+Math.PI/2,a=s*.9,l,c,h=Math.random();if(h<.5){let d=Math.pow(Math.random(),.8);l=Math.cos(o)*a*d,c=Math.sin(o)*a*d}else if(h<.92){let d=Math.random()<.5?.42:.7,u=Math.random()<.5?1:-1,p=a*(d<.5?.3:.2)*Math.random(),f=o+u*Math.PI/3;l=Math.cos(o)*a*d+Math.cos(f)*p,c=Math.sin(o)*a*d+Math.sin(f)*p}else{let d=Math.random()*Be,u=a*.16;l=Math.cos(d)*u,c=Math.sin(d)*u}e.set(l+je()*.07,c+je()*.07+s*.05,je()*.12);break}case"text":{let o=this.textPoints();if(!o.length){e.set(je()*s*.3,je()*s*.3,je());break}let a=Math.floor(Math.random()*o.length/2)*2;e.set(o[a]*s+je()*.05,o[a+1]*s+je()*.05+s*.05,je()*.18);break}case"ring":{let o=Math.random()*Be,a=s*(.7+je()*.12);e.set(Math.cos(o)*a,je()*.6,Math.sin(o)*a),e.applyAxisAngle(new S(1,0,0),.3);break}default:{let o=Math.random()*2-1,a=Math.random()*Be,l=s*(.22+.78*Math.cbrt(Math.random())),c=Math.sqrt(1-o*o);e.set(Math.cos(a)*c*l,o*l*.75,Math.sin(a)*c*l)}}return e}behindFlat(e){return _o.has(this.cfg.scatterShape)&&(e.z=-3.5-Math.abs(e.z)*.5,e.x*=1.15),e}textPoints(){let e=(this.cfg.scatterText||this.cfg.toName||"LOVE").trim().slice(0,8)||"LOVE";if(this._textKey===e)return this._textPts;let t=512,n=256,i=document.createElement("canvas");i.width=t,i.height=n;let s=i.getContext("2d"),o=200,a=h=>`900 ${h}px -apple-system, 'PingFang SC', 'Microsoft YaHei', 'Arial Black', sans-serif`;for(s.font=a(o);o>30&&s.measureText(e).width>t*.92;)o-=6,s.font=a(o);s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.fillText(e,t/2,n/2+o*.04);let l=s.getImageData(0,0,t,n).data,c=[];for(let h=0;h<n;h+=2)for(let d=0;d<t;d+=2)l[(h*t+d)*4+3]>128&&c.push((d-t/2)/(t/2)*1.05,-(h-n/2)/(t/2)*1.05);return this._textKey=e,this._textPts=c,c}seeded(e,t){let n=Math.random,i=(this._seed^e)>>>0;Math.random=()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};try{return t()}finally{Math.random=n}}buildAll(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar(),this.buildBaseGifts(),this.buildSnow(),this.buildStarfield(),this.layoutPhotos()}buildBackground(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=new re(this.cfg.bg),i=n.clone().lerp(new re("#ffffff"),.06),s=n.clone().multiplyScalar(.45),o=t.createRadialGradient(256,210,10,256,256,380);o.addColorStop(0,"#"+i.getHexString()),o.addColorStop(.55,"#"+n.getHexString()),o.addColorStop(1,"#"+s.getHexString()),t.fillStyle=o,t.fillRect(0,0,512,512),this.scene.background&&this.scene.background.dispose&&this.scene.background.dispose();let a=new It(e);a.colorSpace=pt,this.scene.background=a}buildParticles(){let e=this.cfg;this.introKind&&(this.introKind=null,this.introShrink=!1,this.spread=yo,this.mixSpeed=null,this.mix=this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0),this.points&&(this.group.remove(this.points),this.points.geometry.dispose());let t=Math.round(e.particles),n=this.ribbonStyle==="light"?Math.round(t*.08):0,i=e.showBaseRing?Math.round(t*.06):0,s=Math.round((t-n-i)*(this.isFir?.22:this.isModel?.4:1)),o=this.isModel?Math.round((t-n-i-s)*.9):0;t=s+n+i+o;let a=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t*3),h=new Float32Array(t),d=new Float32Array(t),u=new Float32Array(t),p=new Float32Array(t),f=new re(e.foliageA),v=new re(e.foliageB),m=new re(e.sparkle),g=new re(e.ribbon),x=new re,y=new S,_=this.H,M=this.baseY,b=e.treeStyle==="spiral",L=4,T=0;for(;T<s;T++){let F=1-Math.sqrt(1-Math.random()*.995),k,V;if(b&&Math.random()<.88){let se=Math.floor(Math.random()*L);k=F*e.spiralTurns*Be*.5+se*Be/L+je()*.11,V=.86+Math.random()*.14}else this.isModel?(k=Math.random()*Be,V=1+Math.random()*.07):(k=Math.random()*Be,V=Math.pow(Math.random(),.35));let q=this.radiusAt(F)*V,G=M+F*_+je()*.06;a[T*3]=Math.cos(k)*q,a[T*3+1]=G,a[T*3+2]=Math.sin(k)*q,Math.random()<(this.isModel?.12:.045)?(x.copy(m),h[T]=1+Math.random()*.8):this.isModel?(x.copy(v).lerp(m,Math.random()*.5),h[T]=.4+Math.random()*.5):(x.copy(f).lerp(v,Math.pow(Math.random(),1.2)*.85+V*.15),h[T]=.55+Math.random()*.7),c[T*3]=x.r,c[T*3+1]=x.g,c[T*3+2]=x.b,d[T]=Math.random(),u[T]=0,p[T]=F,this.scatterPoint(y,T,t),l[T*3]=y.x,l[T*3+1]=y.y,l[T*3+2]=y.z}for(let F=0;F<n;F++,T++){let k=F/n,V=k*.96,q=k*e.spiralTurns*Be,G=this.envelopeAt(V)+.18+Math.abs(je())*.04;a[T*3]=Math.cos(q)*G+je()*.03,a[T*3+1]=this.baseY+V*_+je()*.05,a[T*3+2]=Math.sin(q)*G+je()*.03,x.copy(g).lerp(m,Math.random()*.3),c[T*3]=x.r,c[T*3+1]=x.g,c[T*3+2]=x.b,h[T]=.9+Math.random()*.6,d[T]=Math.random(),u[T]=1,p[T]=k,this.scatterPoint(y,T,t),l[T*3]=y.x,l[T*3+1]=y.y,l[T*3+2]=y.z}for(let F=0;F<i;F++,T++){let k=Math.random()*Be,V=this.R*1.2+je()*.35+Math.random()*.6;a[T*3]=Math.cos(k)*V,a[T*3+1]=this.baseY-.35+je()*.05,a[T*3+2]=Math.sin(k)*V,x.copy(g).lerp(m,Math.random()),c[T*3]=x.r,c[T*3+1]=x.g,c[T*3+2]=x.b,h[T]=.5+Math.random()*.8,d[T]=Math.random(),u[T]=2,p[T]=k/Be,this.scatterPoint(y,T,t),l[T*3]=y.x,l[T*3+1]=y.y,l[T*3+2]=y.z}for(let F=0;F<o;F++,T++){let k=1-Math.sqrt(1-Math.random()*.995),V=Math.random()*Be,q=this.radiusAt(k)*(.2+Math.random()*.6);a[T*3]=Math.cos(V)*q,a[T*3+1]=M+k*_,a[T*3+2]=Math.sin(V)*q,Math.random()<.07?(x.copy(m),h[T]=.9+Math.random()*.7):(x.copy(f).lerp(v,Math.random()).lerp(m,Math.random()*.55),h[T]=.45+Math.random()*.6),c[T*3]=x.r,c[T*3+1]=x.g,c[T*3+2]=x.b,d[T]=Math.random(),u[T]=3,p[T]=k,this.scatterPoint(y,T,t),l[T*3]=y.x,l[T*3+1]=y.y,l[T*3+2]=y.z}let N=new $e;N.setAttribute("position",new Ye(a,3)),N.setAttribute("aScatter",new Ye(l,3)),N.setAttribute("color",new Ye(c,3)),N.setAttribute("aSize",new Ye(h,1)),N.setAttribute("aRand",new Ye(d,1)),N.setAttribute("aKind",new Ye(u,1)),N.setAttribute("aT",new Ye(p,1)),N.setAttribute("aOrder",new Ye(d.slice(),1)),this.scatterBase=l.slice(),this.introKind=null,N.boundingSphere=new en(new S,40),this.particleMat||(this.particleMat=new lt({vertexShader:O0,fragmentShader:B0,uniforms:{uTime:{value:0},uMix:{value:0},uSize:{value:1},uPR:{value:1},uTwinkle:{value:.7},uSpread:{value:yo},uSwirl:{value:1},uStyle:{value:0},uDir:{value:1},uBaseY:{value:this.baseY||0},uH:{value:this.H||1},uLift:{value:1},uFade:{value:1},uHQ:{value:0}},transparent:!0,depthWrite:!1,blending:_t})),this.particleMat.uniforms.uHQ.value=this.cfg.quality==="high"?1:0,this.points=new Fn(N,this.particleMat),this.points.frustumCulled=!1,this.group.add(this.points),this.buildModel(),this.buildWrap()}get ribbonStyle(){let e=this.cfg.ribbonStyle;return this.cfg.showRibbon===!1&&(!e||e==="light")?"none":e||"light"}buildWrap(){this.wrap&&(this.group.remove(this.wrap),this.wrap.traverse(d=>{d.geometry?.dispose(),d.material?.dispose()}),this.wrap=null),this.wrapLights=null;let e=this.ribbonStyle;if(e==="none"||e==="light")return;let t=this.cfg,n=this.H,i=this.baseY,s=t.quality==="high",o=Math.max(1.5,t.spiralTurns*.55),a=new ot,l=(d,u=.22,p=0)=>{let f=.02+d*.9,v=d*o*Be,m=this.envelopeAt(f)+u*(1-f*.5),g=i+f*n-p;return new S(Math.cos(v)*m,g,Math.sin(v)*m)},c=new re(t.ribbon),h=new re("#e9c46a");if(e==="satin"){let d=s?900:520,u=.34*(this.R/4)+.12,p=[],f=[],v=[],m=[],g=new S,x=new S,y=new S,_=new S,M=[-.5,-.42,.42,.5];for(let L=0;L<=d;L++){let T=L/d,N=l(T,.2);g.subVectors(l(Math.min(1,T+.002),.2),l(Math.max(0,T-.002),.2)).normalize(),x.set(N.x,0,N.z).normalize(),y.crossVectors(g,x).normalize();let F=Math.sin(T*o*9)*.35;y.applyAxisAngle(g,F),_.crossVectors(y,g).normalize(),_.dot(x)<0&&_.negate();let k=u*(1-T*.45);for(let V of M){let q=N.clone().addScaledVector(y,V*k).addScaledVector(_,Math.cos(V*Math.PI)*.03);p.push(q.x,q.y,q.z),f.push(_.x,_.y,_.z);let G=Math.abs(V)>.45?h:c;v.push(G.r,G.g,G.b)}if(L<d)for(let V=0;V<3;V++){let q=L*4+V,G=q+4;m.push(q,G,q+1,q+1,G,G+1)}}let b=new $e;b.setAttribute("position",new De(p,3)),b.setAttribute("normal",new De(f,3)),b.setAttribute("color",new De(v,3)),b.setIndex(m),a.add(new be(b,new tt({vertexColors:!0,roughness:.32,metalness:.25,side:En,envMapIntensity:1.3,transparent:!0})))}else if(e==="beads"||e==="lights"){let d=e==="lights",u=o*7,p=Math.round((d?24:s?70:52)*o),f=[];for(let M=0;M<p;M++){let b=M/p,L=b*u%1;f.push(l(b,d?.32:.3,Math.sin(L*Math.PI)*.26*(1-b*.6)))}let v=(d?.13:.08)*(this.R/4*.6+.4),m=new tn(v,s?16:10,s?12:8),g=d?new wt({transparent:!0}):new tt({color:h,roughness:.18,metalness:.9,envMapIntensity:1.6,transparent:!0}),x=new Bn(m,g,f.length),y=new ze,_=[t.orn1,t.orn2,"#ff5a5a","#7fd4ff","#9cff8a","#ffd36b"].map(M=>new re(M).multiplyScalar(1.6));if(f.forEach((M,b)=>{y.makeTranslation(M.x,M.y,M.z),d&&y.multiply(new ze().makeScale(.8,1.15,.8)),x.setMatrixAt(b,y),d&&x.setColorAt(b,_[b%_.length])}),a.add(x),d){let M=new yi(f);a.add(new be(new Is(M,f.length*4,.012,4,!1),new tt({color:"#1d3a22",roughness:.8,transparent:!0}))),this.wrapLights=x}}else if(e==="tinsel"){let d=s?5200:2800,u=new Yt(.025,.16),p=new tt({color:h.clone().lerp(c,.25),roughness:.12,metalness:1,envMapIntensity:2.2,side:En,transparent:!0}),f=new Bn(u,p,d),v=new ze,m=new vt,g=new Bt,x=new S(1,1,1);for(let y=0;y<d;y++){let _=Math.random(),M=l(_,.2),b=.13*Math.sqrt(Math.random()),L=Math.random()*Be;M.x+=Math.cos(L)*b,M.y+=Math.sin(L)*b,M.z+=(Math.random()-.5)*b*2,g.set(Math.random()*Be,Math.random()*Be,Math.random()*Be),m.setFromEuler(g),x.setScalar(.7+Math.random()*.6),v.compose(M,m,x),f.setMatrixAt(y,v)}a.add(f)}this.wrap=a,this.group.add(a)}updateWrap(){if(!this.wrap)return;let t=1-this.ease(this.introKind?.75:.3);if(this.wrap.visible=t>.01,this.wrap.scale.set(Math.max(.001,.6+.4*t),1,Math.max(.001,.6+.4*t)),this.wrap.traverse(n=>{n.material&&(n.material.opacity=Math.min(1,t*1.3))}),this.wrapLights){let n=.75+.25*Math.sin(this.time*2.2);this.wrapLights.material.color.setScalar(n)}}buildOrnaments(){let e=this.cfg;for(let d of[this.balls,this.gifts,this.giftRibbons,this.ballCaps])d&&(this.group.remove(d),d.geometry.dispose(),d.material.dispose(),d.dispose());this.ballCaps=null;let t=Math.round(e.ornaments),n=Math.round(t*e.giftRatio),i=t-n,s=[e.orn1,e.orn2,e.orn3].map(d=>new re(d).multiplyScalar(.78)),o=(d,u,p,f)=>{let v=new S;for(let m=0;m<d;m++){let g=.04+.86*(1-Math.sqrt(1-(m+Math.random())/d*.98)),x=m*2.39996+Math.random()*.6,y=this.radiusAt(g)*(.92+Math.random()*.1)+.08,_=new S(Math.cos(x)*y,this.baseY+g*this.H,Math.sin(x)*y),M=this.scatterPoint(v,m,d).clone().multiplyScalar(.92);if(e.scatterShape==="text"){let L=Math.random()*Be,T=11*e.scatterRange*(.45+Math.random()*.4);M=new S(Math.cos(L)*T,Math.sin(L)*T*.8,-4-Math.random()*4)}let b=(u+Math.random()*(p-u))*e.ornamentSize*(1.15-.4*g);f.push({tree:_,sc:M,s:b,rand:Math.random(),rot:new Bt(Math.random()*Be,Math.random()*Be,Math.random()*Be),spin:(Math.random()-.5)*1.6})}};this.ballData=[],o(i,.11,.22,this.ballData);let a=e.quality==="high",l=a?new Xi({metalness:.7,roughness:.3,clearcoat:.8,clearcoatRoughness:.08,envMapIntensity:.32}):new tt({metalness:.75,roughness:.3,envMapIntensity:.38});this.balls=new Bn(new tn(1,a?40:28,a?28:18),l,Math.max(1,i)),this.balls.count=i,this.ballData.forEach((d,u)=>this.balls.setColorAt(u,s[u%3])),this.balls.instanceColor&&(this.balls.instanceColor.needsUpdate=!0),this.giftData=[],o(n,.16,.26,this.giftData);let c=new tt({metalness:.2,roughness:.55,envMapIntensity:.45});this.gifts=new Bn(new ht(1.4,1.4,1.4),c,Math.max(1,n)),this.gifts.count=n,this.giftData.forEach((d,u)=>this.gifts.setColorAt(u,s[(u+1)%3])),this.gifts.instanceColor&&(this.gifts.instanceColor.needsUpdate=!0);let h=new tt({color:new re(e.ribbon),metalness:.8,roughness:.3,envMapIntensity:.6,emissive:new re(e.ribbon),emissiveIntensity:.1});if(this.giftRibbons=new Bn(new ht(1.45,1.45,1.45),h,Math.max(1,n*2)),this.giftRibbons.count=n*2,this.ribA=new ze().makeScale(1,1.02,.22),this.ribB=new ze().makeScale(.22,1.02,1),e.quality==="high"&&i){let d=new Gt(.26,.3,.26,16);d.translate(0,1.04,0);let u=new zn(.12,.035,8,16);u.translate(0,1.26,0);let p=N0([d,u]);this.ballCaps=new Bn(p,new tt({color:"#d9c38a",metalness:.95,roughness:.28,envMapIntensity:.8}),i),this.ballCaps.count=i}for(let d of[this.balls,this.gifts,this.giftRibbons,this.ballCaps].filter(Boolean))d.frustumCulled=!1,d.instanceMatrix.setUsage(Ds),this.group.add(d);this.updateOrnaments(0)}buildTopperShape(e,t){let n=new ot,i=(a,l=.12,c=.06)=>{let h=new Tn(a,{depth:l,bevelEnabled:!0,bevelThickness:c,bevelSize:c*.7,bevelSegments:3,curveSegments:28});return h.center(),h},s=(a,l=0,c=0,h=0,d=0,u=t)=>{let p=new be(a,u);return p.position.set(l,c,h),p.rotation.z=d,n.add(p),p},o=(a,l,c,h=Math.PI/2)=>{let d=new Ft;for(let u=0;u<a*2;u++){let p=u%2?c:l,f=h+u*Math.PI/a;u===0?d.moveTo(Math.cos(f)*p,Math.sin(f)*p):d.lineTo(Math.cos(f)*p,Math.sin(f)*p)}return d.closePath(),d};switch(e){case"sparkle":{let a=new Ft;for(let c=0;c<=4;c++){let h=Math.PI/2+c*Math.PI/2,d=c%2?.5:.72,u=Math.cos(h)*d,p=Math.sin(h)*d;if(c===0)a.moveTo(u,p);else{let f=h-Math.PI/4;a.quadraticCurveTo(Math.cos(f)*.07,Math.sin(f)*.07,u,p)}}s(i(a,.1,.07));let l=new Ft;for(let c=0;c<=4;c++){let h=c*Math.PI/2,d=Math.cos(h)*.2,u=Math.sin(h)*.2;if(c===0)l.moveTo(d,u);else{let p=h-Math.PI/4;l.quadraticCurveTo(Math.cos(p)*.02,Math.sin(p)*.02,d,u)}}s(i(l,.05,.03),.48,.42,.05),s(i(l,.05,.03),-.42,-.38,.05,.4).scale.setScalar(.7);break}case"heart":{let a=new Ft;a.moveTo(0,-.58),a.bezierCurveTo(-.16,-.42,-.68,-.12,-.64,.22),a.bezierCurveTo(-.6,.52,-.24,.64,0,.36),a.bezierCurveTo(.24,.64,.6,.52,.64,.22),a.bezierCurveTo(.68,-.12,.16,-.42,0,-.58),s(i(a,.16,.1));break}case"snowflake":{let a=new ht(.075,.66,.07);a.translate(0,.33,0);let l=new ht(.055,.2,.06);l.translate(0,.1,0);for(let c=0;c<6;c++){let h=c*Math.PI/3;s(a,0,0,0,h);for(let[u,p]of[[.3,1],[.48,.7]])for(let f of[-1,1]){let v=s(l,-Math.sin(h)*u,Math.cos(h)*u,0,h+f*.75);v.scale.y=p}let d=s(new Lr(.06),-Math.sin(h)*.68,Math.cos(h)*.68,0,h);d.scale.y=1.5}s(new Gt(.15,.15,.09,6).rotateX(Math.PI/2));break}case"moon":{let h=.33999999999999997,d=Math.sqrt(Math.max(0,.62*.62-h*h)),u=new Ft,p=Math.atan2(d,h),f=Math.atan2(-d,h);u.absarc(0,0,.62,p,f+Math.PI*2,!1),u.absarc(.3,0,.52,Math.atan2(-d,h-.3),Math.atan2(d,h-.3),!0);let v=s(i(u,.14,.07));v.rotation.z=.5;let m=o(5,.16,.07);s(i(m,.05,.03),.28,.08,.04);break}case"crown":{let a=new Ft,l=[[-.6,.42],[-.3,.3],[0,.56],[.3,.3],[.6,.42]];a.moveTo(-.52,-.36),a.lineTo(.52,-.36),a.lineTo(.6,.42);for(let u=l.length-2;u>=0;u--){let[p]=l[u+1],[f,v]=l[u];a.lineTo((p+f)/2,.02),a.lineTo(f,v)}a.closePath(),s(i(a,.12,.05));let c=new tn(.065,16,12);for(let[u,p]of l)s(c,u,p+.06,.02);let h=new ht(1.08,.12,.26);s(h,0,-.26,0);let d=new Lr(.09);for(let u of[-.32,0,.32])s(d,u,-.26,.14);break}case"bell":{let a=[[.001,.5],[.1,.5],[.17,.44],[.22,.28],[.25,.06],[.3,-.14],[.42,-.32],[.5,-.4],[.47,-.45],[.3,-.42],[.001,-.42]].map(([c,h])=>new he(c,h));s(new Pr(a,40)),s(new tn(.1,16,12),0,-.48,0),s(new zn(.09,.03,10,24),0,.57,0);let l=new zn(.1,.035,8,20);s(l,-.12,.47,.05).scale.set(1.3,.7,1),s(l,.12,.47,.05).scale.set(1.3,.7,1);break}case"bow":{let a=h=>{let d=h?-1:1,u=new Ft;return u.moveTo(0,0),u.bezierCurveTo(.18*d,.5,.7*d,.5,.64*d,.08),u.bezierCurveTo(.62*d,-.3,.2*d,-.2,0,0),u},l=h=>{let d=h?-1:1,u=new Ft;return u.moveTo(.02*d,-.02),u.lineTo(.16*d,-.06),u.lineTo(.42*d,-.66),u.lineTo(.3*d,-.6),u.lineTo(.22*d,-.72),u.lineTo(0,-.08),u.closePath(),u};for(let h of[!1,!0]){let d=new Tn(a(h),{depth:.12,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:3,curveSegments:24});s(d,0,.05,-.06);let u=new Tn(l(h),{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});s(u,0,0,-.04)}s(new tn(.13,20,16),0,.04,.04).scale.set(1,1.15,.9);break}case"gem":{let a=t.clone();a.flatShading=!0,a.metalness=.3,a.roughness=.08,a.emissiveIntensity=.35,s(new Gt(.56,.001,.62,10,1),0,-.14,0,0,a),s(new Gt(.34,.56,.24,10,1),0,.3,0,0,a);break}default:s(i(o(5,.62,.26),.12,.08))}return n}buildBaseGifts(){this.baseG&&(this.group.remove(this.baseG),this.baseG.traverse(s=>{s.geometry?.dispose(),s.material?.dispose()}),this.baseG=null),this.baseGifts=[];let e=this.cfg;if(!e.baseGifts&&!e.basePlatform)return;let t=new ot,n=this.R,i=this.baseY;if(e.basePlatform){let s=new be(new Gt(n*1.55,n*1.62,.16,64),new tt({color:new re(e.bg).lerp(new re("#2a3550"),.55),metalness:.5,roughness:.35}));s.position.y=i-.1,t.add(s);let o=new tt({color:new re(e.ribbon).multiplyScalar(.7),emissive:new re(e.ribbon),emissiveIntensity:.06,metalness:.9,roughness:.35});for(let[a,l]of[[n*1.6,.07],[n*1.28,.03]]){let c=new be(new zn(a,l,12,96),o);c.rotation.x=Math.PI/2,c.position.y=i-.01,t.add(c)}}if(e.baseGifts){let s=Math.round(e.baseGiftCount),o=[e.giftColor,e.orn1,e.orn2,"#2f5fa8","#cdb48a",e.foliageA],a=[e.giftRibbon,e.ribbon,"#ffffff","#c8102e"],l=Math.max(.6,n/4),c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let d=0;d<s;d++){let u=d/s*Be+h()*.5+.3,p=n*(.82+h()*.5),f=(.55+h()*.55)*l,v=(.45+h()*.6)*l,m=(.55+h()*.5)*l,g=new ot,x=new re(o[d%o.length]).multiplyScalar(.72),y=new be(new ht(f,v,m),new tt({color:x,metalness:.15,roughness:.55}));y.position.y=v/2;let _=new re(a[(d+1)%a.length]).multiplyScalar(.85),M=new tt({color:_,emissive:_,emissiveIntensity:.05,metalness:.75,roughness:.3}),b=new be(new ht(f*1.02,v*1.02,m*.16),M);b.position.y=v/2;let L=new be(new ht(f*.16,v*1.02,m*1.02),M);L.position.y=v/2,g.add(y,b,L);let T=new zn(.11*l,.035*l,8,20);for(let F of[-1,1]){let k=new be(T,M);k.position.set(F*.1*l,v+.07*l,0),k.rotation.set(0,F*.5,F*.6),g.add(k)}let N=new be(new tn(.05*l,10,8),M);if(N.position.y=v+.03*l,g.add(N),g.position.set(Math.cos(u)*p,i,Math.sin(u)*p),g.rotation.y=h()*Be,t.add(g),this.baseGifts.push({g,h:v,hop:0,vy:0,y0:i,order:h()*.5}),h()<.3&&v<.8*l){let F=g.clone(!0);F.scale.setScalar(.55),F.position.y=i+v,F.rotation.y+=.7,t.add(F),this.baseGifts.push({g:F,h:v*.55,hop:0,vy:0,y0:i+v,order:.5+h()*.3})}}}this.baseG=t,this.group.add(t)}giftRain(e=40){let t=this.cfg;if(!this.rain){let l=new ht(1,1,1),c=new ht(1.03,1.03,.18),h=new zn(.16,.055,8,18),d=new Ft;d.moveTo(0,-.5),d.bezierCurveTo(-.14,-.36,-.58,-.1,-.55,.19),d.bezierCurveTo(-.52,.45,-.2,.55,0,.31),d.bezierCurveTo(.2,.55,.52,.45,.55,.19),d.bezierCurveTo(.58,-.1,.14,-.36,0,-.5);let u=new Tn(d,{depth:.22,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3,curveSegments:18});u.center();let p=new Ft;for(let v=0;v<10;v++){let m=v%2?.24:.56,g=Math.PI/2+v*Math.PI/5;v?p.lineTo(Math.cos(g)*m,Math.sin(g)*m):p.moveTo(Math.cos(g)*m,Math.sin(g)*m)}let f=new Tn(p,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.04,bevelSegments:2});f.center(),this.rain={geo:{box:l,rib:c,loop:h,heart:u,star:f},items:[]}}let n=this.rain.geo,i=[t.giftColor,t.orn1,t.orn2,"#2f5fa8","#cdb48a","#e0457f",t.foliageA,"#7a5cff"],s=[t.giftRibbon,t.ribbon,"#ffffff","#ffd36b"],o=Math.max(.6,this.R/4),a=this.baseY+this.H+5;for(let l=0;l<e;l++){let c=l%7===3?"heart":l%7===6?"star":"gift",h=new ot,d=new re(c==="heart"?"#ff3d6e":c==="star"?t.star:i[l%i.length]).multiplyScalar(.8),u=new tt({color:d,metalness:c==="gift"?.2:.6,roughness:c==="gift"?.5:.25,emissive:d,emissiveIntensity:c==="gift"?.08:.35,transparent:!0}),p=[u],f=o*(.45+Math.random()*.45);if(c==="gift"){let v=.8+Math.random()*.5,m=.6+Math.random()*.6,g=.8+Math.random()*.4,x=new be(n.box,u);x.scale.set(v,m,g),h.add(x);let y=new re(s[l%s.length]),_=new tt({color:y,emissive:y,emissiveIntensity:.1,metalness:.8,roughness:.3,transparent:!0});p.push(_);let M=new be(n.rib,_);M.scale.set(v,m,1),h.add(M);let b=new be(n.rib,_);b.rotation.y=Math.PI/2,b.scale.set(g,m,1),h.add(b);for(let L of[-1,1]){let T=new be(n.loop,_);T.position.set(L*.15,m/2+.1,0),T.rotation.set(0,L*.4,L*.7),h.add(T)}}else h.add(new be(c==="heart"?n.heart:n.star,u));h.scale.setScalar(f),h.position.set((Math.random()-.5)*this.R*5,a+Math.random()*10,(Math.random()-.5)*this.R*2.5+1),h.rotation.set(Math.random()*Be,Math.random()*Be,Math.random()*Be),this.scene.add(h),this.rain.items.push({g:h,mats:p,vy:-2-Math.random()*3,vx:(Math.random()-.5)*.6,spin:new S((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),r:f*.45,life:0,max:6+Math.random()*2,bounces:0})}}updateRain(e){if(!this.rain||!this.rain.items.length)return;let t=this.baseY+this.group.position.y;this.rain.items=this.rain.items.filter(n=>{n.life+=e;let i=n.g;n.vy-=9.5*e,i.position.y+=n.vy*e,i.position.x+=n.vx*e,i.rotation.x+=n.spin.x*e,i.rotation.y+=n.spin.y*e,i.rotation.z+=n.spin.z*e,i.position.y-n.r<t&&n.vy<0&&(i.position.y=t+n.r,n.bounces++,n.vy=-n.vy*(n.bounces<3?.42:0),n.vx*=.6,n.spin.multiplyScalar(.45),n.bounces===1&&Math.random()<.3&&this.sparkAt(this.group.worldToLocal(this._v.copy(i.position)),this.cfg.ribbon,8,.8));let s=Mt((n.max-n.life)/1.2);for(let o of n.mats)o.opacity=s;if(n.life>n.max){this.scene.remove(i);for(let o of n.mats)o.dispose();return!1}return!0})}spinKick(e){this.spin=Math.sign(e)===Math.sign(this.spin)?Math.max(-14,Math.min(14,this.spin+e*.7)):e,this.bloomKick=Math.max(this.bloomKick||0,this.state==="tree"?.15:.35),this.cfg.introSfx!==!1&&(ti(.7,e>0,.22),this.state!=="tree"&&Gr(.9,10,.04))}pickBaseGift(e,t){if(!this.baseGifts||!this.baseGifts.length||this.mix>.3)return-1;this.raycaster.setFromCamera({x:e,y:t},this.camera);let n=this.raycaster.intersectObjects(this.baseGifts.map(o=>o.g),!0)[0];if(!n)return-1;let i=n.object,s=this.baseGifts.findIndex(o=>{let a=i;for(;a;){if(a===o.g)return!0;a=a.parent}return!1});if(s>=0){let o=this.baseGifts[s];o.hop<=0&&(o.vy=4.2,o.hop=1),o.g.getWorldPosition(this._v),this.firework(this._v.x,this._v.y+o.h,this._v.z,this.cfg.ribbon,70,2)}return s}updateBaseGifts(e){if(!this.baseG)return;let t=this.mix;for(let n of this.baseGifts){let i=Mt((1-t-n.order*.5)/.5),s=i>=1?1:1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),o=n.g.userData.s??(n.g.userData.s=n.g.scale.x);n.g.scale.setScalar(Math.max(1e-4,o*s)),n.hop>0?(n.vy-=14*e,n.hop+=n.vy*e,n.hop<=1&&n.vy<0&&(n.hop=0,n.vy=0),n.g.position.y=n.y0+Math.max(0,n.hop-1)*.6+(n.hop>0,0),n.g.rotation.z=n.hop>1?Math.sin(this.time*20)*.08:0):n.g.position.y=n.y0}this.baseG.visible=t<.98}buildStar(){this.star&&(this.group.remove(this.star),this.star.traverse(h=>{h.geometry?.dispose(),h.material?.map?.dispose(),h.material?.dispose()}));let e=new re(this.cfg.star),t={star:.9,sparkle:.8,heart:.32,snowflake:.55,moon:.35,crown:.22,bell:.18,bow:.25,gem:.3},n=new tt({color:e,emissive:e,emissiveIntensity:t[this.cfg.topper]??.9,metalness:.65,roughness:.28}),i=new ot;i.add(this.buildTopperShape(this.cfg.topper,n));let s=document.createElement("canvas");s.width=s.height=128;let o=s.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(.2,"rgba(255,255,255,0.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new It(s),c=new xi(new Kn({map:l,color:e,opacity:["star","sparkle"].includes(this.cfg.topper)?.55:.3,blending:_t,depthWrite:!1,transparent:!0}));c.scale.setScalar(2.8),i.add(c),this.star=i,this.star.visible=this.cfg.showStar,this.starLight.color.copy(e),this.group.add(i)}buildSnow(){this.snow&&(this.scene.remove(this.snow),this.snow.geometry.dispose());let e=Math.round(this.cfg.snow),t=new Float32Array(Math.max(1,e)*3),n=new Float32Array(Math.max(1,e)),i=40,s=30;for(let a=0;a<e;a++)t[a*3]=(Math.random()-.5)*i,t[a*3+1]=(Math.random()-.5)*s,t[a*3+2]=(Math.random()-.5)*i*.8,n[a]=Math.random();let o=new $e;o.setAttribute("position",new Ye(t,3)),o.setAttribute("aRand",new Ye(n,1)),o.setDrawRange(0,e),this.snowMat||(this.snowMat=new lt({vertexShader:F0,fragmentShader:np,uniforms:{uTime:{value:0},uH:{value:s},uPR:{value:1},uSize:{value:1.3},uColor:{value:new re(16777215)}},transparent:!0,depthWrite:!1,blending:_t})),this.snow=new Fn(o,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=e>0,this.scene.add(this.snow)}buildStarfield(){if(this.starfield)return;let e=1400,t=new Float32Array(e*3),n=new Float32Array(e);for(let s=0;s<e;s++){let o=Math.random()*2-1,a=Math.random()*Be,l=70+Math.random()*60,c=Math.sqrt(1-o*o);t[s*3]=Math.cos(a)*c*l,t[s*3+1]=o*l,t[s*3+2]=Math.sin(a)*c*l,n[s]=Math.random()}let i=new $e;i.setAttribute("position",new Ye(t,3)),i.setAttribute("aRand",new Ye(n,1)),this.starfieldMat=new lt({vertexShader:z0,fragmentShader:np,uniforms:{uTime:{value:0},uPR:{value:1},uColor:{value:new re(14674175)}},transparent:!0,depthWrite:!1,blending:_t}),this.starfield=new Fn(i,this.starfieldMat),this.starfield.frustumCulled=!1,this.scene.add(this.starfield)}setPhotoSources(e,t){this.photoSources=e,this.photoFont=t,this.rebuildPhotoMeshes()}rebuildPhotoMeshes(){for(let n of this.photos)n.mesh.removeFromParent(),n.mesh.traverse(i=>{i.material&&(i.material.map?.dispose(),i.material.dispose()),i.geometry?.dispose()});this.photos=[];let e=this.cfg;this.photoSources.slice(0,40).forEach((n,i)=>{let s=!!(n.back&&(n.back.type==="photo"&&n.back.image||n.back.type==="text"&&n.back.text)),{canvas:o,aspect:a}=Hd(n.image,n.caption,e.frameStyle,e.showCaptions,this.photoFont,{voice:!!n.voice,back:s}),l=kd(o,n.back,e.frameStyle,this.photoFont),c=new It(l);c.colorSpace=pt,c.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let h=new It(o);h.colorSpace=pt,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.generateMipmaps=!0,h.minFilter=pi;let d=new Yt(a,1),u=new be(d,new wt({map:h,transparent:e.frameStyle==="none",color:new re(.5,.5,.5)})),p=new be(d,new wt({map:c,transparent:e.frameStyle==="none",color:new re(.5,.5,.5)}));p.rotation.y=Math.PI;let f=new ot;f.add(u,p),f.userData.index=i,u.userData.index=i,p.userData.index=i,this.group.add(f),this.photos.push({mesh:f,front:u,back:p,aspect:a,focus:0,rand:Math.random(),caption:n.caption,id:n.id,hasBack:s,hasVoice:!!n.voice,flip:0,flipV:0,flipTarget:0})}),this.layoutPhotos(),this.focusIdx>=this.photos.length&&(this.focusIdx=-1)}reshapeScatter(){let e=new S;if(this.points){let i=this.points.geometry,s=i.attributes.aScatter.array,o=s.length/3;for(let a=0;a<o;a++)this.scatterPoint(e,a,o),s[a*3]=e.x,s[a*3+1]=e.y,s[a*3+2]=e.z;this.scatterBase=s.slice(),i.attributes.aScatter.needsUpdate=!0}for(let i of[this.ballData,this.giftData])(i||[]).forEach((s,o)=>{if(this.cfg.scatterShape==="text"){let a=Math.random()*Be,l=11*this.cfg.scatterRange*(.45+Math.random()*.4);s.sc=new S(Math.cos(a)*l,Math.sin(a)*l*.8,-4-Math.random()*4)}else s.sc=this.scatterPoint(e,o,i.length).clone().multiplyScalar(.92)});let t=this.photos.length,n=11*this.cfg.scatterRange;this.photos.forEach((i,s)=>{let o=s/Math.max(1,t)*Be+Math.random()*.3,a=n*(.45+Math.random()*.25);i.scPos=this.behindFlat(new S(Math.sin(o)*a,(Math.random()-.5)*n*.55,Math.cos(o)*a))})}layoutPhotos(){let e=this.photos.length,t=11*this.cfg.scatterRange;this.photos.forEach((n,i)=>{let s=.1+.68*(i+.5)/Math.max(1,e),o=i*2.39996+.4,a=this.envelopeAt(s)+.35;n.treePos=new S(Math.sin(o)*a,this.baseY+s*this.H,Math.cos(o)*a),n.treeQuat=new vt().setFromEuler(new Bt(-.12,o,(Math.random()-.5)*.3,"YXZ")),n.treeScale=1.3*this.cfg.photoSize*(1.15-.5*s);let l=i/Math.max(1,e)*Be+Math.random()*.3,c=t*(.45+Math.random()*.25);n.scPos=this.behindFlat(new S(Math.sin(l)*c,(Math.random()-.5)*t*.55,Math.cos(l)*c)),n.scScale=1.7*this.cfg.photoSize}),this.notes&&this.notes.length&&this.layoutNotes()}setState(e){let t=this.focusIdx,n=this.mixTarget;e==="tree"?(this.state="tree",this.mixTarget=0,this.focusIdx=-1):e==="scatter"&&(this.state="scatter",this.mixTarget=1,this.focusIdx=-1),n!==this.mixTarget&&!this.introKind&&this.morphFx(this.mixTarget>n?1:-1),t!==this.focusIdx&&this.focusChanged()}focus(e){return this.photos.length?(this.focusIdx=(e%this.photos.length+this.photos.length)%this.photos.length,this.state="focus",this.mixTarget=1,this.focusChanged(),!0):!1}unfocus(){this.focusIdx>=0&&(this.focusIdx=-1,this.state="scatter",this.mixTarget=1,this.focusChanged())}focusChanged(){for(let e=0;e<this.photos.length;e++)e!==this.focusIdx&&(this.photos[e].flipTarget=0);this.onFocusChange&&this.onFocusChange(this.focusIdx)}flipFocused(e){let t=this.photos[this.focusIdx];return t?(t.flipTarget=e==null?t.flipTarget?0:1:e?1:0,t.flipV+=t.flipTarget?2.5:-2.5,!!t.flipTarget):!1}pickStar(e,t){if(!this.star||!this.star.visible)return!1;this.raycaster.setFromCamera({x:e,y:t},this.camera),this.star.getWorldPosition(this._v);let n=.9*this.star.scale.x;return this.raycaster.ray.distanceSqToPoint(this._v)<n*n}starBurst(){this.starKick=this.time,this.star.getWorldPosition(this._v);let e=this.cfg.star;this.firework(this._v.x,this._v.y,this._v.z,e,220,4.5),setTimeout(()=>this.firework(this._v.x,this._v.y+.2,this._v.z,"#ffffff",120,2.6),160)}pickOrnament(e,t){this.raycaster.setFromCamera({x:e,y:t},this.camera);let n=[this.balls,this.gifts].filter(Boolean),i=this.raycaster.intersectObjects(n,!1)[0];return!i||i.instanceId==null?null:{kind:i.object===this.balls?"ball":"gift",index:i.instanceId,point:i.point}}ringOrnament(e){let t=(e.kind==="ball"?this.ballData:this.giftData)[e.index];if(!t)return;t.hitT=this.time;let n=e.kind==="ball"?this.balls:this.gifts,i=new re;n.getColorAt(e.index,i),this.firework(e.point.x,e.point.y,e.point.z,"#"+i.clone().multiplyScalar(1.3).getHexString(),50,1.6)}setNotes(e){for(let i of this.notes||[])i.mesh.removeFromParent(),i.mesh.traverse(s=>{s.geometry?.dispose(),s.material?.map?.dispose(),s.material?.dispose()});if(this.notes=[],!e||!e.length)return;let t=this.envelopeTextures(),n=new Yt(1.4,1);e.forEach((i,s)=>{let o=new be(n,new wt({map:t.front,transparent:!0,color:new re(.62,.62,.62)})),a=new be(n,new wt({map:t.back,transparent:!0,color:new re(.62,.62,.62)}));a.rotation.y=Math.PI;let l=new ot;l.add(o,a),o.userData.note=a.userData.note=s,this.group.add(l),this.notes.push({mesh:l,id:i.id,rand:Math.random(),front:o,back:a})}),this.layoutNotes()}layoutNotes(){let e=(this.notes||[]).length,t=11*this.cfg.scatterRange;this.notes.forEach((n,i)=>{let s=.2+.6*(i+.5)/e,o=i*2.39996+2.1,a=this.envelopeAt(s)+.3;n.treePos=new S(Math.sin(o)*a,this.baseY+s*this.H,Math.cos(o)*a),n.treeQuat=new vt().setFromEuler(new Bt(-.1,o,(Math.random()-.5)*.4,"YXZ"));let l=i/e*Be+1+Math.random()*.3,c=t*(.35+Math.random()*.2);n.scPos=this.behindFlat(new S(Math.sin(l)*c,(Math.random()-.3)*t*.4,Math.cos(l)*c)),n.scale=.6*(1.1-.4*s)})}envelopeTextures(){if(this._envTex)return this._envTex;let e=s=>{let o=document.createElement("canvas");o.width=280,o.height=200;let a=o.getContext("2d");s(a);let l=new It(o);return l.colorSpace=pt,l},t=s=>{let o=s.createLinearGradient(0,0,0,200);o.addColorStop(0,"#fff6e6"),o.addColorStop(1,"#efdcc0"),s.fillStyle=o,s.beginPath(),s.roundRect?s.roundRect(4,4,272,192,14):s.rect(4,4,272,192),s.fill(),s.strokeStyle="rgba(140,100,60,.35)",s.lineWidth=3,s.stroke()},n=e(s=>{t(s),s.strokeStyle="rgba(150,110,70,.45)",s.lineWidth=3,s.beginPath(),s.moveTo(8,10),s.lineTo(140,112),s.lineTo(272,10),s.stroke(),s.beginPath(),s.moveTo(8,192),s.lineTo(110,100),s.moveTo(272,192),s.lineTo(170,100),s.stroke(),s.fillStyle="#c8243a",s.beginPath(),s.arc(140,112,30,0,Be),s.fill(),s.fillStyle="#e9576a",s.beginPath();for(let o=0;o<=Be+.01;o+=.1){let a=16*Math.sin(o)**3,l=-(13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o));s.lineTo(140+a*1.15,112+l*1.15)}s.fill()}),i=e(s=>{t(s),s.fillStyle="rgba(120,80,50,.55)",s.font="italic 30px Georgia, serif",s.textAlign="center",s.fillText("for you \u2661",140,112)});return this._envTex={front:n,back:i},this._envTex}pickNote(e,t){if(!this.notes||!this.notes.length)return-1;this.raycaster.setFromCamera({x:e,y:t},this.camera);let n=this.raycaster.intersectObjects(this.notes.flatMap(i=>[i.front,i.back]),!1)[0];return n?n.object.userData.note:-1}noteKick(e){let t=this.notes[e];t&&(t.kick=this.time)}updateNotes(){if(!this.notes||!this.notes.length)return;let e=this._q2.copy(this.group.quaternion).invert(),t=new vt().multiplyQuaternions(e,this.camera.quaternion),n=this.time;this.notes.forEach(i=>{let s=this.morphTo(i.mesh.position,i.treePos,i.scPos,i.order??i.rand*.6,i.rand);i.mesh.position.y+=Math.sin(n*.8+i.rand*9)*(.04+.3*s),i.mesh.quaternion.slerpQuaternions(i.treeQuat,t,s);let o=Math.sin(n*1.6+i.rand*7)*.12,a=0;if(i.kick!=null){let c=n-i.kick;a=Math.exp(-c*4)*Math.sin(c*22)}i.mesh.rotateZ(o+a*.5);let l=i.scale*(this.introShrink?1-.97*s:1+.3*s)*(1+a*.25);i.mesh.scale.setScalar(Math.max(.001,l))})}frontPhotoIndex(){let e=-1,t=1/0,n=this.camera.position;return this.photos.forEach((i,s)=>{if(s===this.focusIdx)return;i.mesh.getWorldPosition(this._v);let o=this._v.distanceToSquared(n);o<t&&(t=o,e=s)}),e}pickPhoto(e,t){this.raycaster.setFromCamera({x:e,y:t},this.camera);let n=this.photos.flatMap(s=>[s.front,s.back]),i=this.raycaster.intersectObjects(n,!1)[0];return i?i.object.userData.index:-1}update(e){let t=this.cfg;this.time+=e,this.snowTime+=e*t.snowSpeed;let n=this.mixSpeed??.55*t.morphSpeed;this.mix<this.mixTarget?(this.mix=Math.min(this.mixTarget,this.mix+e*n),this.dir=1):this.mix>this.mixTarget&&(this.mix=Math.max(this.mixTarget,this.mix-e*n),this.dir=-1),this.styleIdx=this.introKind||tp.indexOf(t.morphStyle)<0?0:tp.indexOf(t.morphStyle),this.introKind||(this.spread=L0[this.styleIdx]),this.bloomKick=Math.max(0,(this.bloomKick||0)-e*1.6);let i=this.state==="scatter"&&this.focusIdx<0&&!this.introKind&&!this.shot&&this.scatterZoomTarget||1;this.scatterZoom=(this.scatterZoom||1)+(i-(this.scatterZoom||1))*(1-Math.exp(-e*1.6)),this.rotVel*=Math.pow(.12,e),this.spin*=Math.pow(this.state==="tree"?.32:.45,e),Math.abs(this.spin)<.01&&(this.spin=0);let s=t.autoRotate*(this.focusIdx>=0?.15:1);if(_o.has(t.scatterShape)&&!this.introKind&&this.mix>.6&&this.focusIdx<0&&this.state!=="tree"){let d=this.group.rotation.y,u=Math.round(d/Be)*Be;this.group.rotation.y+=(this.rotVel+this.rotTarget+this.spin)*e,Math.abs(this.rotVel)+Math.abs(this.rotTarget)+Math.abs(this.spin)<.05&&(this.group.rotation.y+=(u-d)*Math.min(1,e*1.8))}else this.group.rotation.y+=(s*this.rotScale+this.rotVel+this.rotTarget+this.spin)*e;this.tilt+=(this.tiltTarget-this.tilt)*Math.min(1,e*3);let a=this.shiftTarget||0,l=this.shiftYTarget||0,c=Math.min(1,e*6);this.zoomMul=(this.zoomMul||1)+((this.zoomMulTarget||1)-(this.zoomMul||1))*c,(Math.abs((this.shift||0)-a)>.3||Math.abs((this.shiftY||0)-l)>.3)&&(this.shift=(this.shift||0)+(a-(this.shift||0))*c,this.shiftY=(this.shiftY||0)+(l-(this.shiftY||0))*c,this.applyShift()),this.shot&&(this.shot.t+=e),this.updateCamera(),this.overlayGroup.position.copy(this.group.position),this.overlayGroup.quaternion.copy(this.group.quaternion);let h=this.particleMat.uniforms;h.uTime.value=this.time,h.uMix.value=this.mix,h.uTwinkle.value=t.twinkle,h.uSpread.value=this.spread,h.uStyle.value=this.styleIdx,h.uDir.value=this.dir||1,h.uBaseY.value=this.baseY,h.uH.value=this.H,this.updateFx(e),h.uSize.value=t.particleSize,this.snowMat.uniforms.uTime.value=this.snowTime,this.starfieldMat.uniforms.uTime.value=this.time,this.starfield.visible=t.showStarfield,this.bloom.strength=t.bloom*(1+.9*this.bloomKick)*(1-.55*(this.shotClose||0)),this.updateOrnaments(e),this.updateModel(),this.updateWrap(),this.updateNotes(),this.updateStar(e),this.updateBaseGifts(e),this.updateRain(e),this.updatePhotos(e),this.composer.render()}updateCamera(){let e=this.width,t=this.height,n=e/t,i=Math.tan(Jn.degToRad(this.camera.fov/2)),s=(this.H/2+.9)/(i*(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.57:.62)),o=(this.R+1.4)/(i*n*.92),a=Math.max(s,o)*this.zoom*(this.zoomMul||1);{let d=this.cfg.scatterShape,u=11*this.cfg.scatterRange*(d==="text"?.58:_o.has(d)?.72:.82),p=Math.max(u/(i*n*.95),u/(i*.85))*this.zoom;this.scatterZoomTarget=Math.min(2.4,Math.max(1,p/a)),a*=this.scatterZoom||1}let l=this.tilt,c=(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.1:.06)*a*i;this.camera.position.set(0,Math.sin(l)*a+c,Math.cos(l)*a),this.camDist=a,this.shotClose=0;let h=this.shot&&this.shotPose(a);h?(this.camera.position.lerp(h.pos,h.w),this._look.set(0,c,0).lerp(h.look,h.w),this.camera.lookAt(this._look)):this.camera.lookAt(0,c,0)}camShot(e,t){let n=I0[e];if(!n||t<=0){this.shot=null;return}this.shot={keys:n,t:0,dur:t}}shotPose(e){let t=this.shot,n=Math.min(1,t.t/t.dur),i=t.keys,s=0;for(;s<i.length-2&&n>i[s+1].t;)s++;let o=i[s],a=i[s+1],l=Wr(Mt((n-o.t)/Math.max(1e-4,a.t-o.t))),c=(m,g)=>{let x=o[m]??g,y=a[m]??x;return x+(y-x)*l};this.shotClose=Mt((1-c("d",1))*1.6)*c("w",1);let h=c("d",1)*e,d=c("el",.1),u=c("az",0),p=c("look",.5),f=c("w",1);this._look||(this._look=new S,this._shotPos=new S,this._shotLook=new S);let v=this.baseY+p*this.H+this.group.position.y;return this._shotLook.set(0,v,0),this._shotPos.set(Math.sin(u)*Math.cos(d)*h,v+Math.sin(d)*h,Math.cos(u)*Math.cos(d)*h),n>=1&&(this.shot=null),{pos:this._shotPos,look:this._shotLook,w:f}}updateOrnaments(e){let t=this._m,n=this._q,i=this._s,s=this._v,o=this._e,a=this.time,l=(c,h,d)=>{h.forEach((u,p)=>{let f=this.morphTo(s,u.tree,u.sc,u.order??u.rand,u.rand);f>0&&(s.x+=Math.sin(a*.5+u.rand*40)*.25*f,s.y+=Math.cos(a*.4+u.rand*30)*.25*f);let v=0,m=0;if(u.hitT!=null){let g=a-u.hitT;g<2.5?(v=Math.exp(-g*4.5)*Math.sin(g*26),m=Math.exp(-g*3)*Math.sin(g*9)*.35):u.hitT=null}s.y+=m*u.s,o.set(u.rot.x+a*u.spin*(.25+f)+v*.8,u.rot.y+a*u.spin*.6,u.rot.z+v*.5),n.setFromEuler(o),i.setScalar(u.s*(this.introShrink?1-.97*f:1+.25*f)*(1+v*.4)),v&&(i.y*=1-v*.25),t.compose(s,n,i),c.setMatrixAt(p,t),c===this.balls&&this.ballCaps&&(this._q2.setFromEuler(this._e2.set(Math.sin(a*1.3+u.rand*20)*.08+v*.4,u.rand*Be,Math.cos(a*1.1+u.rand*9)*.08)),this.ballCaps.setMatrixAt(p,this._m2.compose(s,this._q2,i))),d&&(d.setMatrixAt(p*2,this._m2.multiplyMatrices(t,this.ribA)),d.setMatrixAt(p*2+1,this._m2.multiplyMatrices(t,this.ribB)))}),c.instanceMatrix.needsUpdate=!0,d&&(d.instanceMatrix.needsUpdate=!0)};l(this.balls,this.ballData),this.ballCaps&&(this.ballCaps.instanceMatrix.needsUpdate=!0),l(this.gifts,this.giftData,this.giftRibbons)}updateStar(e){if(!this.star)return;let t=Wr(this.mix),n=this.baseY+this.H+.45+((this.cfg.topperSize||1)-1)*.5,i=11*this.cfg.scatterRange;this.star.position.set(0,Jn.lerp(n,i*.55,t)+Math.sin(this.time*1.2)*.08,0);let s=this.cfg.topperSpin;this.star.children[0].rotation.y=s==="spin"?this.time*1.4:s==="still"?0:Math.sin(this.time*.8)*.55;let o=1+Math.sin(this.time*2.2)*.06;this.star.children[1].scale.setScalar((this.cfg.topper==="star"||this.cfg.topper==="sparkle"?2.8:2.1)*o*(1+t*.6));let a=0;if(this.starKick!=null){let l=this.time-this.starKick;a=Math.exp(-l*3.5)*Math.sin(l*18),this.star.children[0].rotation.y+=Math.exp(-l*2)*l*14}this.star.scale.setScalar((1+t*.4)*this.starAppear*(1+a*.45)*(this.cfg.topperSize||1)),this.star.position.y+=this.starDrop,this.star.visible=this.cfg.showStar,this.star.getWorldPosition(this.starLight.position),this.starLight.position.z-=.9*(this.cfg.topperSize||1),this.starLight.intensity=this.cfg.showStar?8*Math.min(1,this.starAppear):0}updatePhotos(e){if(!this.photos.length)return;let t=this.camera.quaternion,n=this._q2.copy(this.group.quaternion).invert(),i=new vt().multiplyQuaternions(n,t),s=Jn.degToRad(this.camera.fov),o=9,a=2*o*Math.tan(s/2),l=a*this.camera.aspect,c=new S(0,0,-1).applyQuaternion(t),h=new S(0,1,0).applyQuaternion(t),d=this.camera.position.clone().addScaledVector(c,o).addScaledVector(h,-a*.035),u=this.group.worldToLocal(d.clone()),p=new S,f=new vt;this.photos.forEach((v,m)=>{let g=m===this.focusIdx?1:0;v.focus+=(g-v.focus)*Math.min(1,e*4.5);let x=this.morphTo(p,v.treePos,v.scPos,v.order??v.rand*.6,v.rand);x>0&&(p.y+=Math.sin(this.time*.6+v.rand*10)*.3*x),f.slerpQuaternions(v.treeQuat,i,x);let y=this.introShrink?v.treeScale*(1-.97*x):Jn.lerp(v.treeScale,v.scScale,x);if(v.flipV+=((v.flipTarget-v.flip)*120-v.flipV*14)*e,v.flip+=v.flipV*e,v.focus>.001){let L=Wr(Mt(v.focus)),T=Math.min(a*.54,l*.82/v.aspect);p.lerp(u,L),f.slerp(i,L),y=Jn.lerp(y,T,L)}Math.abs(v.flip)>5e-4&&(this._qf.setFromAxisAngle(this._yAxis,Math.PI*v.flip),f.multiply(this._qf),y*=1+.08*Math.sin(Math.PI*Mt(v.flip))),v.mesh.position.copy(p),v.mesh.quaternion.copy(f),v.mesh.scale.setScalar(y);let _=v.focus>.25,M=_?this.overlayGroup:this.group;v.mesh.parent!==M&&M.add(v.mesh);let b=_?.5+.5*Wr(Mt((v.focus-.25)/.75)):.5;v.front.material.color.setRGB(b,b,b),v.back.material.color.setRGB(b,b,b)})}sprigTexture(e="model",t=!1){this._sprigTexs=this._sprigTexs||{};let n=e+(t?":hq":"");if(this._sprigTexs[n])return this._sprigTexs[n];let i=t?1.5:1,s=Math.round(192*i),o=Math.round(384*i),a=document.createElement("canvas");a.width=s,a.height=o;let l=a.getContext("2d");l.lineCap="round";let c=s/2;if(e!=="model")this.drawSprig(l,e,s,o,i);else{l.strokeStyle="rgb(120,96,70)",l.lineWidth=3.5*i,l.beginPath(),l.moveTo(c,o-2),l.quadraticCurveTo(c+3,o/2,c,6),l.stroke();for(let d=o-6;d>10;d-=3.2/(t?1.25:1)){let u=1-d/o,p=s*.46*(.55+.45*Math.sin(Math.min(1,u*1.25)*Math.PI*.85))*(1-u*.35);for(let f of[-1,1]){let v=(.55+Math.random()*.3)*f,m=p*(.8+Math.random()*.3),g=c+Math.sin(v)*m,x=d-Math.cos(v)*m,y=150+Math.random()*105;l.strokeStyle=`rgb(${y},${y},${y})`,l.lineWidth=(1.5+Math.random()*.7)*(t?1.2:1),l.beginPath(),l.moveTo(c+f*1.2,d),l.quadraticCurveTo(c+Math.sin(v)*m*.55,d-Math.cos(v)*m*.4,g,x),l.stroke()}}l.fillStyle="rgb(255,255,255)",l.beginPath(),l.ellipse(c,14,4*i,11*i,0,0,Be),l.fill()}let h=new It(a);return h.colorSpace=pt,h.anisotropy=Math.min(t?16:8,this.renderer.capabilities.getMaxAnisotropy()),this._sprigTexs[n]=h,h}drawSprig(e,t,n,i,s){let o=n/2,a=(l,c)=>{e.strokeStyle=`rgb(${l},${l},${l})`,e.lineWidth=c};if(t==="pine"){a(115,4*s),e.beginPath(),e.moveTo(o,i-2),e.lineTo(o,i*.55),e.stroke();for(let l=0;l<5;l++){let c=i-6-l*i*.1,h=.75-l*.08;for(let d=0;d<46;d++){let u=(Math.random()-.5)*2*h,p=i*(.38+Math.random()*.5)*(1-l*.06),f=o+Math.sin(u)*p,v=c-Math.cos(u)*p;v<4||f<2||f>n-2||(a(140+Math.random()*115,(1+Math.random()*.6)*s),e.beginPath(),e.moveTo(o,c),e.quadraticCurveTo(o+Math.sin(u)*p*.5+(Math.random()-.5)*6,c-Math.cos(u)*p*.55,f,v),e.stroke())}}}else if(t==="cedar"){a(120,3*s),e.beginPath(),e.moveTo(o,i-2),e.quadraticCurveTo(o-4,i/2,o,8),e.stroke();for(let l=i-10;l>14;l-=9*s){let c=1-l/i,h=n*.45*(.5+.5*Math.sin(Math.min(1,c*1.2)*Math.PI*.85));for(let d of[-1,1]){let u=(.9+Math.random()*.25)*d,p=o+Math.sin(u)*h,f=l-Math.cos(u)*h;a(170,2.2*s),e.beginPath(),e.moveTo(o,l),e.lineTo(p,f),e.stroke();for(let v=.15;v<1;v+=.07){let m=o+Math.sin(u)*h*v,g=l-Math.cos(u)*h*v,x=170+Math.random()*85;e.fillStyle=`rgb(${x},${x},${x})`;for(let y of[-1,1])e.beginPath(),e.ellipse(m+y*3*s,g-2*s,2.6*s*(1.1-v*.5),5*s*(1.1-v*.5),u+y*.7,0,Be),e.fill()}}}}else if(t==="holly"){a(110,3.5*s),e.beginPath(),e.moveTo(o,i-2),e.lineTo(o,i*.2),e.stroke();let l=(d,u,p,f,v)=>{e.save(),e.translate(d,u),e.rotate(p);let m=6,g=[];for(let y=0;y<=m;y++){let _=y/m,M=Math.sin(_*Math.PI)*v;g.push([M*(y%2?1.25:.85),-_*f])}let x=175+Math.random()*40;e.fillStyle=`rgb(${x},${x},${x})`,e.beginPath(),e.moveTo(0,0);for(let[y,_]of g)e.lineTo(y,_);for(let y=g.length-1;y>=0;y--)e.lineTo(-g[y][0],g[y][1]);e.closePath(),e.fill(),e.strokeStyle="rgb(240,240,240)",e.lineWidth=1.6*s,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-f*.92),e.stroke(),e.restore()},c=i*.36,h=n*.17;l(o,i*.32,0,c,h);for(let[d,u]of[[.55,-.85],[.6,.9],[.82,-.7],[.86,.75]])l(o,i*d,u+(Math.random()-.5)*.2,c*.92,h*.95)}}makeBerries(e,t,n){let i=e.length/3,s=3,o=new tn(.055*t,n?14:8,n?10:6),a=new tt({color:"#c3121e",roughness:.25,metalness:.05,emissive:new re("#3a0204"),envMapIntensity:1.2}),l=new Bn(o,a,i*s),c=new ze;for(let h=0;h<i;h++)for(let d=0;d<s;d++){let u=d/s*Be+h;c.makeTranslation(e[h*3]+Math.cos(u)*.06*t,e[h*3+1]+(d===2?.05*t:0),e[h*3+2]+Math.sin(u)*.06*t),l.setMatrixAt(h*s+d,c)}return l}makeBulbs(e){let t=e.length/3,n=new Float32Array(t*3),i=new Float32Array(t),s=new re("#ffd49a"),o=new re,a=[this.cfg.orn1,this.cfg.orn2,this.cfg.star||"#ffd36b"].map(d=>new re(d));for(let d=0;d<t;d++)o.copy(Math.random()<.72?s:a[d%3]).lerp(new re("#ffffff"),.15),n.set([o.r,o.g,o.b],d*3),i[d]=Math.random();let l=new $e;l.setAttribute("position",new De(e,3)),l.setAttribute("color",new Ye(n,3)),l.setAttribute("aRand",new Ye(i,1));let c=new lt({uniforms:{uTime:{value:0},uPR:{value:this.renderer.getPixelRatio()},uOpacity:{value:1}},vertexShader:`attribute vec3 color; attribute float aRand; uniform float uTime, uPR; varying vec3 vC; varying float vB;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          vB = 0.55 + 0.45 * sin(uTime * (0.9 + aRand * 1.6) + aRand * 40.0);
          vC = color; gl_PointSize = (11.0 + 7.0 * vB) * uPR * (12.0 / -mv.z); }`,fragmentShader:`uniform float uOpacity; varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          float core = exp(-d * d * 70.0), halo = exp(-d * d * 12.0) * 0.45;
          gl_FragColor = vec4(vC * (core * 1.6 + halo) * (0.5 + vB), (core + halo) * uOpacity); }`,transparent:!0,depthWrite:!1,blending:_t}),h=new Fn(l,c);return h.userData.bulb=!0,h.frustumCulled=!1,(this.bulbMats||=[]).push(c),h}firEnvelope(e){return this.R*Math.pow(1-e,.92)*1+.06}buildFir(e){let t=this.cfg,n=this.H,i=this.R,s=this.baseY,o=new re(t.foliageA),a=new re(t.foliageB),l=new re("#e6eef8"),c=new re("#0b2414").lerp(o,.2),h=new re("#285530").lerp(a,.22),d=new re("#6f9a45").lerp(a,.3),u=new re("#3b2615"),p=new re("#6b4a2c"),f=new re("#6a4122"),v=new re("#8a5a32"),m=i/4,g=t.quality==="high",x=t.treeStyle,y={model:{step:.16,droop:-.42,tipUp:.55,size:.48,asp:.62,side:1,rough:.8,whorl:1,roll:1.3},pine:{step:.26,droop:-.05,tipUp:.75,size:.78,asp:.9,side:.35,rough:.72,whorl:.62,roll:2.2,tuft:!0},cedar:{step:.14,droop:-.18,tipUp:-.42,size:.58,asp:.9,side:1.2,rough:.85,whorl:.55,roll:.35,flat:!0},holly:{step:.15,droop:-.3,tipUp:.4,size:.44,asp:.8,side:.8,rough:.55,whorl:.95,roll:1.6,berries:!0}}[x]||null,_=y||{step:.16,droop:-.42,tipUp:.55,size:.48,asp:.62,side:1,rough:.8,whorl:1,roll:1.3};x==="pine"&&(c.lerp(new re("#0d2a22"),.5),h.lerp(new re("#2f6a4e"),.45)),x==="cedar"&&(c.lerp(new re("#14261a"),.4),h.lerp(new re("#5b7a4a"),.45),d.lerp(new re("#9fb27a"),.4)),x==="holly"&&(c.set("#041a0b").lerp(o,.1),h.set("#14491f").lerp(a,.12),d.set("#24672c"));let M=_.step*(g?.8:1),b=this.sprigTexture(y?x:"model",g),L=new tt({map:b,alphaTest:.42,vertexColors:!0,roughness:g?_.rough:_.rough+.08,metalness:0,envMapIntensity:(g?.22:.15)*(x==="holly"?.9:1),side:Qc,emissive:g?new re("#3a2a08"):new re("#000000"),emissiveIntensity:g?.35:0}),T=new tt({vertexColors:!0,roughness:.95,metalness:0,envMapIntensity:.2}),N=[],F=(P,D)=>{let J={y:P,f:D,leaf:{p:[],n:[],c:[],uv:[],i:[]},bark:{p:[],n:[],c:[],i:[]},bulbs:[],berries:[]};return N.push(J),J},k=new S(0,1,0),V=new re,q=new S,G=new S,ee=new S,se=new S,le=(P,D,J,B,Q,R,I,Y)=>{let W=P.leaf;G.copy(J).normalize(),q.copy(B).normalize().multiplyScalar(R/2),ee.copy(G).multiplyScalar(Q),se.crossVectors(q,G).normalize(),se.dot(Y)<0&&se.negate(),se.multiplyScalar(.35).add(Y).normalize();let K=P.y;for(let ie of[0,1]){let ce=W.p.length/3,me=[[D.x-q.x,D.y-q.y-K,D.z-q.z,0,0],[D.x+q.x,D.y+q.y-K,D.z+q.z,1,0],[D.x+q.x+ee.x,D.y+q.y+ee.y-K,D.z+q.z+ee.z,1,1],[D.x-q.x+ee.x,D.y-q.y+ee.y-K,D.z-q.z+ee.z,0,1]];for(let pe of me)W.p.push(pe[0],pe[1],pe[2]),W.uv.push(pe[3],pe[4]),W.n.push(se.x,se.y,se.z),W.c.push(I.r,I.g,I.b);ie?W.i.push(ce,ce+2,ce+1,ce,ce+3,ce+2):W.i.push(ce,ce+1,ce+2,ce,ce+2,ce+3)}},ae=g?8:6,ge=(P,D,J,B,Q,R)=>{let I=P.bark;G.subVectors(J,D);let Y=G.length();if(Y<1e-4)return;G.divideScalar(Y),q.set(0,1,0),Math.abs(G.y)>.9&&q.set(1,0,0),ee.crossVectors(G,q).normalize(),q.crossVectors(ee,G).normalize();let W=I.p.length/3;for(let K=0;K<2;K++){let ie=K?J:D,ce=K?Q:B;for(let me=0;me<ae;me++){let pe=me/ae*Be,Ne=Math.cos(pe),Re=Math.sin(pe),Ie=q.x*Ne+ee.x*Re,de=q.y*Ne+ee.y*Re,Se=q.z*Ne+ee.z*Re;I.p.push(ie.x+Ie*ce,ie.y+de*ce-P.y,ie.z+Se*ce),I.n.push(Ie,de,Se),I.c.push(R.r,R.g,R.b)}}for(let K=0;K<ae;K++){let ie=(K+1)%ae;I.i.push(W+K,W+ae+K,W+ie,W+ie,W+ae+K,W+ae+ie)}},Ae=(P,D,J,B)=>(V.copy(c).lerp(h,.2+.6*D+(Math.random()-.5)*.3),V.multiplyScalar(.55+.45*(1-P)+Math.random()*.1),D>.88&&Math.random()<.6&&V.lerp(d,.5),B&&V.lerp(l.clone().multiplyScalar(.62),.85),V.clone()),oe=(P,D,J,B,Q,R)=>{let I=new S,Y=new S,W=new S,K=Math.max(4,Math.round(B/(M*m))),ie=R?.05:_.droop*(1-Q)+.12*Q,ce=ie+_.tipUp,me=new S(Math.cos(J),0,Math.sin(J)),pe=new S(-Math.sin(J),0,Math.cos(J));I.copy(D);let Ne=B/K,Re=(R?.018:.045)*m*(.6+.6*(1-Q));for(let Ie=0;Ie<K;Ie++){let de=(Ie+.5)/K,Se=ie+(ce-ie)*de*de+(Math.random()-.5)*.08;W.copy(me).multiplyScalar(Math.cos(Se)).addScaledVector(k,Math.sin(Se)),Y.copy(I).addScaledVector(W,Ne/Math.cos(Se*.6));let Le=Re*(1-Ie/K*.85),He=Re*(1-(Ie+1)/K*.85);de<.85&&ge(P,I,Y,Le,He,p);let ye=1-de,we=me.clone().multiplyScalar(.75).addScaledVector(k,.65).normalize();if(!R&&de>.1&&de<.9)for(let Qe of[-1,1]){if(Math.random()<1-(1-(g?.08:.3))*Math.min(1,_.side))continue;let X=J+Qe*(.75+Math.random()*.25),mt=Math.min(.7*m,B*(.18+.3*ye))*(.75+Math.random()*.4);oe(P,Y,X,mt,Q,1)}let We=R?g&&Math.random()<.7?2:1:g?4:2;for(let Qe=0;Qe<We;Qe++){let X=Qe%2?1:-1,mt=Qe>=2?(Math.random()-.5)*(Qe===3?1.1:.3):(R?.35:.55)*X+(Math.random()-.5)*.4,on=W.clone().applyAxisAngle(k,mt);on.y+=_.flat?Math.random()*.06:Qe===2?.35+Math.random()*.2:Qe===3?-.1+Math.random()*.15:.12+Math.random()*.12,on.normalize();let et=new S().crossVectors(k,on).normalize(),ln=(Math.random()-.5)*_.roll;et.applyAxisAngle(on,ln);let Ht=(R?.4:.48)/.48*_.size*m*(.75+.35*ye)*(1-Q*.35)*(.85+Math.random()*.3)*(Qe===3?.8:1),Kt=t.modelSnow&&Math.abs(ln)<.45&&Math.random()<.75-Q*.2,Hn=R?.35:Math.max(0,.6-de);le(P,Y,on,et,Ht,Ht*_.asp,Ae(Hn,R?de*.8:de,Q,Kt),we),_.berries&&!R&&Qe===0&&Math.random()<(g?.22:.14)&&P.berries.push(Y.x,Y.y-P.y+.02*m,Y.z)}I.copy(Y)}if(!R){let Ie=W.clone();Ie.y+=.1,Ie.normalize();let de=new S().crossVectors(k,Ie).normalize(),Se=.5/.48*_.size*m*(1-Q*.3);if(_.tuft)for(let Le=0;Le<(g?6:4);Le++){let He=Le/(g?6:4)*Be,ye=Ie.clone().addScaledVector(pe,Math.cos(He)*.55).addScaledVector(k,.25+Math.sin(He)*.45).normalize(),we=new S().crossVectors(k,ye).normalize().applyAxisAngle(ye,He);le(P,I,ye,we,Se*.85,Se*.85*_.asp,Ae(.1,.9,Q,t.modelSnow&&Le===1),me.clone().addScaledVector(k,.5).normalize())}if(le(P,I,Ie,de,Se,Se*_.asp,Ae(0,1,Q,t.modelSnow&&Math.random()<.5),me.clone().addScaledVector(k,.5).normalize()),Math.random()<(g?.8:.45)&&P.bulbs.push(I.x*.9,I.y-P.y-.06*m,I.z*.9),g&&B>1.2*m&&Math.random()<.6){let Le=.55+Math.random()*.2;P.bulbs.push(I.x*Le,I.y-P.y-.1*m,I.z*Le)}if(g&&Q<.8&&Math.random()<.13){let Le=I.clone().addScaledVector(me,-.12*m);Le.y-=.03*m;let He=5,ye=.3*m*(.8+Math.random()*.4),we=[.25,.75,1,.85,.5,.15];for(let We=0;We<He;We++){let Qe=Le.clone(),X=Le.clone();Qe.y-=ye*We/He,X.y-=ye*(We+1)/He,ge(P,Qe,X,.075*m*we[We],.075*m*we[We+1],We%2?f:v)}}}},ue=F(s,0),ve=s+n*.93,xe=s-1.05,fe=10;for(let P=0;P<fe;P++){let D=new S(0,xe+(ve-xe)*P/fe,0),J=new S(0,xe+(ve-xe)*(P+1)/fe,0);ge(ue,D,J,.17*m*(1-P/fe*.85),.17*m*(1-(P+1)/fe*.85),u)}let C=Math.max(7,Math.round((t.layers*2.4+n*.4)*_.whorl)),A=Math.random()*Be;for(let P=0;P<C;P++){let D=.02+.9*Math.pow(P/C,.92),J=s+D*n,B=F(J,D),Q=this.firEnvelope(D),R=Math.round((5+3*(1-D)+Math.random())*(g?1.2:1));A+=2.39996;for(let I=0;I<R;I++){let Y=A+I/R*Be+(Math.random()-.5)*.35,W=Q*(.8+Math.random()*.15);oe(B,new S(0,J,0),Y,W,D,0)}if(P<C-2){let I=D+.45/C,Y=s+I*n,W=Math.round(3+2*(1-D));for(let K=0;K<W;K++){let ie=Math.random()*Be;oe(B,new S(0,Y,0),ie,this.firEnvelope(I)*(.55+Math.random()*.2),I,0)}}}let z=F(s+n*.93,.97);for(let P=0;P<6;P++){let D=s+n*(.9+P*.017);for(let J=0;J<3;J++){let B=Math.random()*Be,Q=new S(Math.cos(B)*.5,1,Math.sin(B)*.5).normalize(),R=new S(-Math.sin(B),0,Math.cos(B));le(z,new S(0,D,0),Q,R,.4*m,.26*m,Ae(.2,.8,.95,t.modelSnow&&J===0),Q)}}let H=(P,D,J)=>{if(!P.i.length)return null;let B=new $e;return B.setAttribute("position",new De(P.p,3)),B.setAttribute("normal",new De(P.n,3)),B.setAttribute("color",new De(P.c,3)),J&&B.setAttribute("uv",new De(P.uv,2)),B.setIndex(P.i),new be(B,D.clone())},U=0;for(let P of N){let D=new ot;D.position.y=P.y,D.userData.f=P.f;let J=H(P.leaf,L,!0),B=H(P.bark,T,!1);J&&(D.add(J),U+=P.leaf.i.length/12),B&&D.add(B),P.bulbs.length&&D.add(this.makeBulbs(P.bulbs)),P.berries.length&&D.add(this.makeBerries(P.berries,m,g)),e.add(D),this.modelLayers.push(D)}this.modelStats={cards:U,tiers:N.length},L.dispose(),T.dispose();let O=new be(new Gt(i*.5,i*.72,.14,48),new tt({color:new re(t.orn1).multiplyScalar(.8),roughness:.6,metalness:.1})),w=new ot;w.position.y=s-1,w.userData.f=0,w.add(O),e.add(w),this.modelLayers.push(w)}needleTexture(){if(this._needleTex)return this._needleTex;let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#9a9a9a",t.fillRect(0,0,256,256);for(let i=0;i<2600;i++){let s=Math.random()*256,o=Math.random()*256,a=6+Math.random()*12,l=Math.PI/2+(Math.random()-.5)*1.1,c=90+Math.random()*130;t.strokeStyle=`rgba(${c},${c},${c},${.35+Math.random()*.5})`,t.lineWidth=1+Math.random()*1.2,t.beginPath(),t.moveTo(s,o),t.lineTo(s+Math.cos(l)*a,o+Math.sin(l)*a),t.stroke()}let n=new It(e);return n.wrapS=n.wrapT=ki,n.repeat.set(6,1.5),n.anisotropy=4,this._needleTex=n,n}buildModel(){if(this.model&&(this.group.remove(this.model),this.model.traverse(m=>{m.geometry?.dispose(),m.material&&m.material!==this._modelMat&&m.material.dispose()}),this.model=null),this.bulbMats=[],!this.isModel)return;let e=this.cfg,t=e.treeStyle==="lowpoly",n=new ot;if(this.modelLayers=[],!t){this.buildFir(n),this.model=n,this.group.add(n);return}let i=new re(e.foliageA),s=new re(e.foliageB),o=new re("#f4f8ff"),a=new tt({vertexColors:!0,roughness:t?.8:.92,metalness:0,flatShading:t,side:En,envMapIntensity:.28,map:t?null:this.needleTexture(),bumpMap:t?null:this.needleTexture(),bumpScale:1.2});this.modelLayers=[];let{L:l}=this.modelLayer(0),c=t?9:64,h=t?2:6,d=t?9:11+Math.round(this.R),u=new re;for(let m=0;m<l;m++){let{f0:g,f1:x,rb:y,rt:_}=this.modelLayer(m),M=(x-g)*this.H,b=m===l-1,L=b?0:.45,T=M*(1+L)+M*.18,N=b?0:Math.max(.02,_+(_-y)*L),F=new Gt(N,y,T,c,h,!0),k=F.attributes.position,V=new Float32Array(k.count*3),q=Math.random()*Be,G=Array.from({length:c},()=>Math.random());for(let le=0;le<k.count;le++){let ae=le%(c+1),ge=Math.floor(le/(c+1)),Ae=ge/h,oe=ae%c/c*Be,ue=k.getX(le),ve=k.getY(le),xe=k.getZ(le),fe=Math.pow(Math.max(0,Math.sin(oe*d/2+q)),t?1:3),C=Ae*Ae,A=1+C*(.16*fe-.04+(t?(G[ae%c]-.5)*.25:(G[ae%c]-.5)*.06));if(ue*=A,xe*=A,ve-=C*M*.22*fe,t&&ge>0&&ge<h&&(ue*=1+(G[(ae+3)%c]-.5)*.18,xe*=1+(G[(ae+3)%c]-.5)*.18),k.setXYZ(le,ue,ve,xe),u.copy(i).lerp(s,Math.min(1,Ae*.45+fe*C*.3)).multiplyScalar(.56),e.modelSnow){let z=Math.max(0,(1-Ae)*.9-.15)*(.6+.4*Math.sin(oe*5+q))+(Ae>.8?fe*.5:0);u.lerp(o.clone().multiplyScalar(.8),Math.min(.92,z*1.3))}V[le*3]=u.r,V[le*3+1]=u.g,V[le*3+2]=u.b}F.setAttribute("color",new Ye(V,3)),F.computeVertexNormals();let ee=new be(F,a.clone()),se=this.baseY+g*this.H-M*.18;ee.position.y=se+T/2,ee.userData.f=(g+x)/2,n.add(ee),this.modelLayers.push(ee)}let p=1.2,f=new be(new Gt(this.R*.07,this.R*.1,p+this.H*.3,t?7:20),new tt({color:"#5a3a22",roughness:.9,flatShading:t,transparent:!0}));f.position.y=this.baseY-p/2+this.H*.15,f.userData.f=0,n.add(f),this.modelLayers.push(f);let v=new be(new Gt(this.R*.55,this.R*.78,.18,t?10:48),new tt({color:e.orn1,roughness:.6,metalness:.1,flatShading:t,transparent:!0}));v.position.y=this.baseY-p+.09,v.userData.f=0,n.add(v),this.modelLayers.push(v),this._modelMat=a,this.model=n,this.group.add(n)}updateModel(){if(this.model)for(let e of this.modelLayers){let t=e.userData.f,n=this.introKind?this.introShrink?.88*t+.06:.5:.15+.6*t,s=1-this.ease(n);e.scale.set(Math.max(.001,s),Math.max(.001,Math.pow(s,.6)),Math.max(.001,s));let o=Math.min(1,s*1.4);for(let a of e.isGroup?e.children:[e]){if(a.userData.bulb){a.material.uniforms.uOpacity.value=o,a.material.uniforms.uTime.value=this.time;continue}a.material.opacity=o,a.material.transparent=o<.999}e.visible=s>.01}}ease(e){return Wr(Mt((this.mix-e*this.spread)/(1-this.spread)))}morphTo(e,t,n,i,s){if(this.introKind){let p=this.ease(i);return e.lerpVectors(t,n,p),p}let o=this.styleIdx||0,a=this.dir||1,l=Mt((t.y-this.baseY)/this.H),c=i;o===1?c=s*.25:o===2?c=1-l*.92-s*.08:o===3?c=l*.9+s*.1:o===4&&(c=s);let h=Mt((this.mix-c*this.spread)/(1-this.spread)),d=Wr(h),u=Math.sin(d*Math.PI);switch(o){case 1:{let p=a>0?ep(h):1-ep(1-h);e.lerpVectors(t,n,p);let f=this._v2.set(t.x,t.y-this.baseY-this.H*.45,t.z).normalize();e.addScaledVector(f,u*(1+s*1.5));break}case 2:{let p=Math.hypot(t.x,t.z),f=Math.hypot(n.x,n.z),v=Math.atan2(t.z,t.x),g=Math.atan2(n.z,n.x)-v+Math.PI;g=g-Be*Math.floor(g/Be)-Math.PI+Be*a;let x=v+g*d,y=p+(f-p)*d+u*(.8+s);e.set(Math.cos(x)*y,t.y+(n.y-t.y)*d+u*1.6,Math.sin(x)*y);break}case 3:e.lerpVectors(t,n,d),e.y+=u*Math.sin(l*12+d*8+s*2)*1.3,e.x*=1+u*.35,e.z*=1+u*.35;break;case 4:{let p=this._v2.lerpVectors(t,n,.5);p.y+=9+s*8;let f=1-d;e.set(f*f*t.x+2*f*d*p.x+d*d*n.x,f*f*t.y+2*f*d*p.y+d*d*n.y,f*f*t.z+2*f*d*p.z+d*d*n.z);break}default:{e.lerpVectors(t,n,d);let p=u*(1.2+s*2.2),f=Math.cos(p),v=Math.sin(p),m=e.x,g=e.z;e.x=f*m-v*g,e.z=v*m+f*g,e.y+=u*(.3+s*1.1)}}return d}morphFx(e){this.cfg.introSfx!==!1&&!this.introKind&&ti(.9,e<0,.25);let t=new re(this.cfg.star||"#ffd27a"),n=()=>{let o=new be(new Ls(.86,1,96),new wt({color:t,transparent:!0,opacity:0,blending:_t,depthWrite:!1,side:En}));return o.rotation.x=-Math.PI/2,this.group.add(o),o},i=o=>{this.group.remove(o),o.geometry.dispose(),o.material.dispose()},s=1/Math.max(.1,.55*this.cfg.morphSpeed);if(e>0){this.bloomKick=this.cfg.morphStyle==="burst"?1.2:.8;let o=11*this.cfg.scatterRange;[0,.12].forEach((a,l)=>{let c=n();c.position.y=this.baseY+this.H*.4,this.tween(.9+a+l*.2,h=>{let d=Mt((h*(.9+a+l*.2)-a)/(.9+l*.2)),u=1-Math.pow(1-d,3);c.scale.setScalar(.5+u*o*(1.1-l*.25)),c.material.opacity=d>0?(1-d)*(.75-l*.3):0}).then(()=>i(c))})}else{let o=n();this.tween(s*1.15,a=>{let l=Mt(a*1.08);o.position.y=this.baseY+l*this.H,o.scale.setScalar(this.radiusAt(l)*1.12+.15),o.material.opacity=Math.sin(a*Math.PI)*.8}).then(()=>{i(o),this.starKick=this.time,this.bloomKick=.6})}}beginIntro(e){this._bursts=null;let t=this.points.geometry,n=t.attributes.position.array,i=t.attributes.aScatter.array,s=t.attributes.aOrder.array,o=t.attributes.aRand.array,a=o.length,l=new S,c=this.baseY+this.H+.45+((this.cfg.topperSize||1)-1)*.5,h=this.introLayout(e,c);for(let u=0;u<a;u++){let p=Mt((n[u*3+1]-this.baseY)/this.H),f=h(l,p,o[u],u,n[u*3],n[u*3+2]);i[u*3]=l.x,i[u*3+1]=l.y,i[u*3+2]=l.z,s[u]=f}t.attributes.aScatter.needsUpdate=!0,t.attributes.aOrder.needsUpdate=!0;let d=new S;for(let u of[...this.ballData,...this.giftData]){let p=Mt((u.tree.y-this.baseY)/this.H);u.scSaved=u.scSaved||u.sc,u.order=h(d,p,u.rand,0,u.tree.x,u.tree.z),u.sc=d.clone()}this.photos.forEach(u=>{let p=Mt((u.treePos.y-this.baseY)/this.H);u.scSaved=u.scSaved||u.scPos,u.order=Math.min(1,h(d,p,u.rand,0,u.treePos.x,u.treePos.z)+.15),u.scPos=d.clone()}),this.introKind=e,this.introShrink=["comet","grow","heart","trail","fireworks","vortex","ribbon"].includes(e),this.spread={comet:.8,grow:.85,countdown:.45,heart:.55,nebula:.5,trail:.82,fireworks:.5,vortex:.72,ribbon:.9}[e]??.5,this.particleMat.uniforms.uSwirl.value={comet:2.2,grow:1.6,trail:2,vortex:3.6,fireworks:1.2,ribbon:.4}[e]??1,this.particleMat.uniforms.uFade.value=["trail","fireworks","ribbon"].includes(e)?0:1,this.focusIdx=-1,this.state="intro",this.mix=1,this.mixTarget=1,this.mixSpeed=null}introLayout(e,t){switch(e){case"comet":{let i=new S(-26,-16,14);return(s,o,a)=>(s.set(i.x+je()*2.5,i.y+je()*2.5,i.z+je()*2.5),Mt(.88*o+.12*a))}case"grow":return(i,s,o)=>(i.set(je()*.15,t+je()*.15,je()*.15),Mt(.9*s+.1*o));case"countdown":return(i,s,o)=>(i.set((Math.random()-.5)*50,(Math.random()-.5)*30,(Math.random()-.5)*24),o);case"heart":return(i,s,o)=>{let a=Math.random()*Be,l=Math.pow(Math.random(),.4),c=6.6/17,h=16*Math.pow(Math.sin(a),3),d=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return i.set(h*c*l,d*c*l+1.2,je()*.8*(1.1-l*.6)),i.applyAxisAngle(new S(0,1,0),-this.group.rotation.y),o};case"ribbon":return(i,s,o)=>{let a=Math.PI/2+s*3.3*Be+(o-.5)*.5,l=this.radiusAt(Math.min(s,.98))*1.15+.3;return i.set(Math.cos(a)*l+je()*.15,this.baseY-.2+s*(this.H+.5)+je()*.15,Math.sin(a)*l+je()*.15),Mt(.92*(1-s)+.08*o)};case"trail":return(i,s,o)=>{let a=Math.random()*Be,l=this.R*1.8*Math.sqrt(Math.random())+.2;return i.set(Math.cos(a)*l,this.baseY-.25+je()*.12*(1+l*.1),Math.sin(a)*l),Mt(.88*(1-s)+.12*o)};case"fireworks":{let i=this.burstCenters();return(s,o,a,l)=>{let c=i[(l||Math.floor(Math.random()*997))%i.length],h=Math.random()*2-1,d=Math.random()*Be,u=Math.sqrt(1-h*h),p=.4+Math.pow(Math.random(),.6)*3.2;return s.set(c.x+Math.cos(d)*u*p,c.y+h*p,c.z+Math.sin(d)*u*p),a}}case"vortex":{let s=new S(1,0,0);return(o,a,l,c)=>{let h=(c||0)%4,d=11*Math.pow(Math.random(),.75)+.6,u=h*Be/4+d*.5+je()*.28;return o.set(Math.cos(u)*d,je()*.25*(1.3-d/11),Math.sin(u)*d),o.applyAxisAngle(s,.75),o.y+=this.baseY+this.H*.55,Mt(.82*(d/11)+.18*l)}}default:return(i,s,o,a)=>(this.scatterPoint(i,a,1),i.multiplyScalar(1.1),o)}}burstCenters(){if(!this._bursts){let e=this.H,t=this.baseY;this._bursts=[new S(-this.R*1.5,t+e*.75,-1.5),new S(this.R*1.6,t+e*.95,-2.5),new S(-this.R*.4,t+e*1.25,1),new S(this.R*.7,t+e*.45,2),new S(-this.R*1.1,t+e*.3,1.8)]}return this._bursts}glowTexture(){if(this._glowTex)return this._glowTex;let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.55)"),n.addColorStop(.45,"rgba(255,255,255,0.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),this._glowTex=new It(e)}makeOrb(e,t=1.6){let n=new re(e),i=(o,a,l)=>{let c=new xi(new Kn({map:this.glowTexture(),color:o,opacity:l,blending:_t,depthWrite:!1,transparent:!0}));return c.scale.setScalar(a),c},s=new ot;return s.add(i(n,t*2.4,.55),i(n,t,1),i(new re("#ffffff"),t*.35,1)),this.group.add(s),s.dispose=()=>{this.group.remove(s),s.children.forEach(o=>o.material.dispose())},s}sparkAt(e,t,n,i){let s=this.group.localToWorld(this._v2.copy(e));this.firework(s.x,s.y,s.z,t,n,i)}lightTrail(e,t,n=!1){this.cfg.introSfx!==!1&&(ti(Math.min(2.5,e*.6),!0,.3),Gr(e,10,.03));let i=new re(t),s=this.makeOrb(i,1.3),o=360,a=3.3,l=Math.PI/2,c=new S(this.R*2.6,this.baseY-1.2,this.R*3.2),h=(m,g)=>{if(n&&(m=.12+m*.88),m<.12){let M=m/.12,b=1-Math.pow(1-M,2),L=this.radiusAt(0)*1.15+.3;return g.set(c.x+(Math.cos(l)*L-c.x)*b,c.y+(this.baseY-.2-c.y)*b+Math.sin(M*Math.PI)*1.2,c.z+(Math.sin(l)*L-c.z)*b)}let x=(m-.12)/.88,y=this.radiusAt(Math.min(x,.98))*1.15+.3,_=l+x*a*Be;return g.set(Math.cos(_)*y,this.baseY-.2+x*(this.H+.5),Math.sin(_)*y)},d=new Float32Array(o*3),u=new S;for(let m=0;m<o;m++)h(m/(o-1),u),d.set([u.x,u.y,u.z],m*3);let p=new $e;p.setAttribute("position",new Ye(d,3)),p.setDrawRange(0,0);let f=new qa(p,new ws({color:i,transparent:!0,opacity:.9,blending:_t,depthWrite:!1}));this.group.add(f);let v=0;return this.tween(e,m=>{let g=m<.5?2*m*m:1-Math.pow(-2*m+2,2)/2;h(g,s.position),s.children[0].scale.setScalar(3.1*(1+Math.sin(this.time*18)*.08)),p.setDrawRange(0,Math.floor(g*o)),this.time-v>.016&&(v=this.time,this.sparkAt(s.position,i,5,.35))}).then(()=>{this.sparkAt(s.position,i,n?260:520,n?4:6),this.sparkAt(s.position,"#ffffff",n?60:160,3.5),this.bloomKick=n?.4:1.3,s.dispose(),this.tween(1.4,m=>{f.material.opacity=.9*(1-m)}).then(()=>{this.group.remove(f),p.dispose(),f.material.dispose()})})}rocket(e,t,n=.85){this.cfg.introSfx!==!1&&Zd(n);let i=new re(t),s=this.makeOrb(i,.55),o=new S(e.x*.6,this.baseY-2.5,e.z*.6+1.5),a=0;return this.tween(n,l=>{let c=1-Math.pow(1-l,2.2);s.position.lerpVectors(o,e,c),s.position.x+=Math.sin(l*9)*.08*(1-l),this.time-a>.016&&(a=this.time,this.sparkAt(s.position,"#ffd9a0",3,.5))}).then(()=>{s.dispose(),this.sparkAt(e,i,460,6.5),this.sparkAt(e,"#ffffff",120,3),this.bloomKick=Math.max(this.bloomKick||0,.5)})}fadeInParticles(e=.8){let t=this.particleMat.uniforms.uFade,n=t.value;return this.tween(e,i=>{t.value=n+(1-n)*i})}release(e){this.mixTarget=0,this.mixSpeed=1/Math.max(.3,e)}endIntro(){if(!this.introKind)return;let e=this.points.geometry;e.attributes.aScatter.array.set(this.scatterBase),e.attributes.aOrder.array.set(e.attributes.aRand.array),e.attributes.aScatter.needsUpdate=!0,e.attributes.aOrder.needsUpdate=!0;for(let t of[...this.ballData,...this.giftData])t.scSaved&&(t.sc=t.scSaved),delete t.scSaved,delete t.order;this.photos.forEach(t=>{t.scSaved&&(t.scPos=t.scSaved),delete t.scSaved,delete t.order}),this.introKind=null,this.introShrink=!1,this.spread=yo,this.mixSpeed=null,this.particleMat.uniforms.uSwirl.value=1,this.particleMat.uniforms.uFade.value=1,this.mix=0,this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0,this.group.visible=!0}tween(e,t){return new Promise(n=>this.fx.push({t:0,dur:e,fn:t,done:n}))}starFlare(e){if(!this.star)return;let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),i=n.createRadialGradient(128,128,0,128,128,128);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.08,"rgba(255,255,255,.8)"),i.addColorStop(.3,"rgba(255,255,255,.15)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.globalCompositeOperation="lighter";for(let a=0;a<8;a++){n.save(),n.translate(128,128),n.rotate(a*Math.PI/4+(a%2?.2:0));let l=a%2?70:125,c=n.createLinearGradient(0,0,l,0);c.addColorStop(0,"rgba(255,255,255,.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.beginPath(),n.moveTo(0,-3),n.lineTo(l,0),n.lineTo(0,3),n.fill(),n.restore()}let s=new It(t),o=new xi(new Kn({map:s,color:new re(e||this.cfg.star),blending:_t,depthWrite:!1,transparent:!0}));return this.star.getWorldPosition(o.position),this.scene.add(o),this.bloomKick=Math.max(this.bloomKick||0,.5),this.tween(2.2,a=>{let l=a<.15?a/.15:1;o.scale.setScalar((2+14*Math.sin(Math.min(1,a*1.6)*Math.PI/2))*(1-.6*a)),o.material.opacity=l*(1-a)*1.2,o.material.rotation=a*.6,this.star.getWorldPosition(o.position)}).then(()=>{this.scene.remove(o),s.dispose(),o.material.dispose()})}starPop(){return this.cfg.introSfx!==!1&&setTimeout(()=>Jd(),250),this.starAppear=0,this.tween(.9,e=>{this.starAppear=e>=1?1:1+(1.7+1)*Math.pow(e-1,3)+1.7*Math.pow(e-1,2)})}dropStar(e=1.3){return this.starAppear=1,this.tween(e,t=>{this.starDrop=22*Math.pow(1-t,2.2)})}buildFx(){let e=new lt({uniforms:{uOpacity:{value:0},uColor:{value:new re(this.cfg.ribbon)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv;
        void main(){ float d = abs(length(vUv - 0.5) * 2.0 - 0.92); float a = smoothstep(0.08, 0.0, d) + 0.25 * smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * 1.6, a * uOpacity); }`,transparent:!0,depthWrite:!1,blending:_t,side:En});this.ring=new be(new Yt(2,2),e),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.group.add(this.ring);let t=4e3;this.fw={n:t,next:0,pos:new Float32Array(t*3),vel:new Float32Array(t*3),col:new Float32Array(t*3),life:new Float32Array(t),max:new Float32Array(t)};let n=new $e;n.setAttribute("position",new Ye(this.fw.pos,3).setUsage(Ds)),n.setAttribute("color",new Ye(this.fw.col,3).setUsage(Ds)),n.setAttribute("aLife",new Ye(this.fw.life,1).setUsage(Ds)),this.fwMat=new lt({uniforms:{uPR:{value:1}},vertexShader:`attribute float aLife; attribute vec3 color; uniform float uPR; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (aLife > 0.0 ? 1.0 : 0.0) * uPR * (70.0 / -mv.z) * (0.4 + aLife); vC = color; vA = clamp(aLife * 1.4, 0.0, 1.0); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        gl_FragColor = vec4(vC * (0.6 + 1.4 * pow(1.0 - d * 2.0, 3.0)), smoothstep(0.5, 0.0, d) * vA); }`,transparent:!0,depthWrite:!1,blending:_t}),this.fwPoints=new Fn(n,this.fwMat),this.fwPoints.frustumCulled=!1,this.scene.add(this.fwPoints),this.fwActive=0,this.scene.add(this.camera),this.auroraMat=new lt({uniforms:{uTime:{value:0},uA:{value:new re(this.cfg.auroraColor||"#38f2b0")},uB:{value:new re("#7a5cff")},uOpacity:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uOpacity; uniform vec3 uA, uB; varying vec2 vUv;
        float wave(float x, float t){ return 0.07 * sin(x * 2.3 + t * 0.21) + 0.045 * sin(x * 5.1 - t * 0.33) + 0.025 * sin(x * 11.0 + t * 0.5); }
        void main(){
          float x = vUv.x * 3.0, t = uTime;
          float c = 0.62 + wave(x, t);
          float h = vUv.y - c;
          float curtain = smoothstep(-0.03, 0.02, h) * exp(-max(h, 0.0) * 5.5);
          float rays = 0.55 + 0.45 * sin(x * 34.0 + sin(x * 6.0 + t * 0.4) * 4.0);
          rays *= 0.7 + 0.3 * sin(x * 9.0 - t * 0.7);
          float fade = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
          vec3 col = mix(uA, uB, clamp(h * 3.0, 0.0, 1.0));
          float a = curtain * rays * fade * uOpacity;
          gl_FragColor = vec4(col * a * 0.9, a);
        }`,transparent:!0,depthWrite:!1,blending:_t}),this.aurora=new be(new Yt(1,1),this.auroraMat),this.aurora.position.z=-150,this.aurora.renderOrder=-1,this.camera.add(this.aurora)}sweepRing(){return this.ring.visible=!0,this.ring.material.uniforms.uColor.value.set(this.cfg.ribbon),this.tween(2.2,e=>{let t=Math.min(1,e*1.25),n=this.baseY+t*this.H*.82,i=this.envelopeAt(t*.82)+.6+Math.max(0,e-.8)*30;this.ring.position.y=n,this.ring.scale.setScalar(i),this.ring.material.uniforms.uOpacity.value=Math.sin(Math.PI*Math.min(1,e*1.05))*.9,e>=1&&(this.ring.visible=!1)})}firework(e,t,n,i,s=260,o=null){this.cfg.introSfx!==!1&&s>=150&&$d(s/300);let a=this.fw,l=new re(i||["#ffd36b","#ff5a7a","#7fd8ff","#b48cff","#9dff9a","#ffffff"][Math.floor(Math.random()*6)]),c=new re("#ffffff"),h=o??5+Math.random()*3;for(let d=0;d<s;d++){let u=a.next;a.next=(a.next+1)%a.n;let p=Math.random()*2-1,f=Math.random()*Be,v=Math.sqrt(1-p*p),m=h*(.75+Math.random()*.25);a.pos[u*3]=e,a.pos[u*3+1]=t,a.pos[u*3+2]=n,a.vel[u*3]=Math.cos(f)*v*m,a.vel[u*3+1]=p*m,a.vel[u*3+2]=Math.sin(f)*v*m;let g=Math.random()<.2?c:l;a.col[u*3]=g.r,a.col[u*3+1]=g.g,a.col[u*3+2]=g.b,a.max[u]=a.life[u]=1.2+Math.random()*.8}this.fwActive=3}fireworksShow(e=5,t=.35){let n=9+this.R;for(let i=0;i<e;i++)setTimeout(()=>this.firework((Math.random()-.5)*n*2,2+Math.random()*5,-4-Math.random()*6),i*t*1e3)}updateFx(e){for(let i=this.fx.length-1;i>=0;i--){let s=this.fx[i];s.t+=e/s.dur;let o=Math.min(1,s.t);s.fn(o),o>=1&&(this.fx.splice(i,1),s.done())}if(this.fwActive>0){let i=this.fw,s=Math.pow(.35,e),o=0;for(let l=0;l<i.n;l++)i.life[l]<=0||(o++,i.life[l]-=e*.8,i.life[l]<0&&(i.life[l]=0),i.vel[l*3]*=s,i.vel[l*3+1]=i.vel[l*3+1]*s-2.2*e,i.vel[l*3+2]*=s,i.pos[l*3]+=i.vel[l*3]*e,i.pos[l*3+1]+=i.vel[l*3+1]*e,i.pos[l*3+2]+=i.vel[l*3+2]*e);let a=this.fwPoints.geometry.attributes;a.position.needsUpdate=a.aLife.needsUpdate=a.color.needsUpdate=!0,o||(this.fwActive-=e)}let t=this.cfg.showAurora,n=this.auroraMat.uniforms.uOpacity;if(n.value+=((t?1:0)-n.value)*Math.min(1,e*1.5),this.aurora.visible=n.value>.01,this.aurora.visible){this.auroraMat.uniforms.uTime.value=this.time,this.auroraMat.uniforms.uA.value.set(this.cfg.auroraColor||"#38f2b0");let i=2*150*Math.tan(Jn.degToRad(this.camera.fov/2));this.aurora.scale.set(i*this.camera.aspect*1.3,i,1)}}applyColors(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar()}setQuality(){let e=Math.min(window.devicePixelRatio||1,D0[this.cfg.quality]||1.5);this.pr=e,this.renderer.setPixelRatio(e),this.composer.setPixelRatio(e),this.particleMat.uniforms.uPR.value=e,this.snowMat.uniforms.uPR.value=e,this.starfieldMat.uniforms.uPR.value=e,this.fwMat&&(this.fwMat.uniforms.uPR.value=e),this.resize()}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;if(this.width=e,this.height=t,!this.pr){this.setQuality();return}this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.bloom.resolution.set(e/2,t/2),this.camera.aspect=e/t,this.applyShift()}setShift(e,t=0,n=1){this.shiftTarget=e,this.shiftYTarget=t,this.zoomMulTarget=n}applyShift(){let e=this.shift||0,t=this.shiftY||0;Math.abs(e)<.5&&Math.abs(t)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(this.width,this.height,e,t,this.width,this.height),this.camera.updateProjectionMatrix()}snapshot(){return this.composer.render(),this.canvas.toDataURL("image/png")}};var H0={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2},vh=r=>{let e=r.match(/^([A-G])(#?)(\d)$/),t=H0[e[1]]+(e[2]?1:0)+(parseInt(e[3],10)-4)*12;return 440*Math.pow(2,t/12)},ip="E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 G5:1 G5:1 F5:1 D5:1 C5:4".split(" ").map(r=>{let[e,t]=r.split(":");return[e,parseFloat(t)]}),rp=["C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","C3","G3","D3","G3","C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","G3","G3","C3","C3"],bo=class{constructor(e={}){this.opts=e,this.ducked=!1,this.playing=!1,this.volume=.5,this.source="builtin",this.audioEl=new Audio,this.audioEl.loop=!0,this.customURL=null}ensureCtx(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=this.opts.ctx||new e,this.master=this.ctx.createGain(),this.master.gain.value=this.gainValue();let t=this.ctx.createDelay();t.delayTime.value=.28;let n=this.ctx.createGain();n.gain.value=.28;let i=this.ctx.createGain();i.gain.value=.35;for(let s of this.opts.outputs||[this.ctx.destination])this.master.connect(s),i.connect(s);this.master.connect(t),t.connect(n),n.connect(t),t.connect(i)}return this.ctx}setCustom(e){this.customURL&&URL.revokeObjectURL(this.customURL),this.customURL=e?URL.createObjectURL(e):null,this.audioEl.src=this.customURL||""}gainValue(){return this.volume*.5*(this.ducked?.18:1)}elVolume(){return Math.min(1,this.volume*(this.ducked?.18:1))}setVolume(e){this.volume=e,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.05),this.audioEl.volume=this.elVolume()}duck(e){this.ducked=e,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.25);let t=this.audioEl.volume,n=this.elVolume(),i=0;clearInterval(this._duckT),this._duckT=setInterval(()=>{i++,this.audioEl.volume=t+(n-t)*Math.min(1,i/8),i>=8&&clearInterval(this._duckT)},40)}setSource(e){let t=this.playing;t&&this.stop(),this.source=e,t&&this.play()}play(){if(this.playing)return;if(this.playing=!0,this.source==="custom"&&this.customURL){this.audioEl.volume=this.elVolume(),this.audioEl.play().catch(()=>{this.playing=!1});return}let e=this.ensureCtx();e.state==="suspended"&&e.resume(),this.beat=.36,this.noteIdx=0,this.nextTime=e.currentTime+.1,this.beatPos=0,this.timer=setInterval(()=>this.schedule(),50),this.schedule()}stop(){this.playing=!1,clearInterval(this.timer),this.audioEl.pause()}toggle(){return this.playing?this.stop():this.play(),this.playing}schedule(){let e=this.ctx;for(;this.nextTime<e.currentTime+.4;){let[t,n]=ip[this.noteIdx];this.pluck(vh(t),this.nextTime,.5,1.6),this.pluck(vh(t)*2,this.nextTime,.08,.8);let i=this.beatPos,s=this.beatPos+n;for(let o=Math.ceil(i/2)*2;o<s;o+=2){let a=o/2%rp.length;this.pluck(vh(rp[a]),this.nextTime+(o-i)*this.beat,.22,1.2,"triangle")}this.beatPos=s,this.nextTime+=n*this.beat,this.noteIdx++,this.noteIdx>=ip.length&&(this.noteIdx=0,this.beatPos=0,this.nextTime+=this.beat*2)}}pluck(e,t,n,i,s="sine"){let o=this.ctx,a=o.createOscillator(),l=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.value=e,l.type="sine",l.frequency.value=e*3.01;let h=o.createGain();h.gain.value=.12,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(n,t+.005),c.gain.exponentialRampToValueAtTime(8e-4,t+i),a.connect(c),l.connect(h),h.connect(c),c.connect(this.master),a.start(t),l.start(t),a.stop(t+i+.05),l.stop(t+i+.05)}};var So=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600,wi={classic:{name:"\u7ECF\u5178\u7EA2\u7EFF",foliageA:"#0b6b34",foliageB:"#2fd16a",sparkle:"#fff1c2",ribbon:"#ffd36b",orn1:"#e3262f",orn2:"#ffc93c",orn3:"#f4f4f4",star:"#ffd75e",bg:"#04070d",textColor:"#ffe3a1"},gold:{name:"\u9999\u69DF\u91D1",foliageA:"#8a5a12",foliageB:"#ffd27a",sparkle:"#fff6e0",ribbon:"#fff3cf",orn1:"#ffcc33",orn2:"#fff1c1",orn3:"#c9c9c9",star:"#fff0a8",bg:"#080502",textColor:"#ffe9b8"},ice:{name:"\u51B0\u96EA\u84DD",foliageA:"#1f5fd0",foliageB:"#8fdcff",sparkle:"#ffffff",ribbon:"#d4f2ff",orn1:"#ffffff",orn2:"#9ad7ff",orn3:"#c3b5ff",star:"#e9f8ff",bg:"#02050d",textColor:"#dff4ff"},sakura:{name:"\u6A31\u82B1\u7C89",foliageA:"#e0457f",foliageB:"#ffc0da",sparkle:"#fff5fa",ribbon:"#ffe3ef",orn1:"#ff3d7f",orn2:"#fff0f6",orn3:"#ffd36b",star:"#ffe1ef",bg:"#0d0308",textColor:"#ffd6e7"},aurora:{name:"\u6781\u5149",foliageA:"#0fbf92",foliageB:"#7a5cff",sparkle:"#d0fff3",ribbon:"#ff8bd9",orn1:"#7a5cff",orn2:"#19e6b0",orn3:"#ffffff",star:"#c4fff2",bg:"#020711",textColor:"#c9fff0"},midnight:{name:"\u5348\u591C\u7D2B\u91D1",foliageA:"#4a22b8",foliageB:"#b48cff",sparkle:"#ffe7a6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#b48cff",orn3:"#ffffff",star:"#ffd36b",bg:"#05020d",textColor:"#ffe2a0"},ruby:{name:"\u9152\u7EA2\u4E1D\u7ED2",foliageA:"#6e0f24",foliageB:"#ff5c7a",sparkle:"#ffe8d6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#ff6b81",orn3:"#fff4e6",star:"#ffd36b",bg:"#0a0205",textColor:"#ffd9c2"},mint:{name:"\u8584\u8377\u5976\u6CB9",foliageA:"#0f8a6e",foliageB:"#a6f5d6",sparkle:"#fffbe8",ribbon:"#fff1c9",orn1:"#ff8fa3",orn2:"#fff6dc",orn3:"#7fe0c0",star:"#fff3c4",bg:"#020907",textColor:"#d8fff0"},silver:{name:"\u661F\u7A7A\u94F6",foliageA:"#6a7486",foliageB:"#eef3fb",sparkle:"#ffffff",ribbon:"#cfd8e6",orn1:"#ffffff",orn2:"#aeb8c8",orn3:"#8ec9ff",star:"#ffffff",bg:"#03050a",textColor:"#eef3ff"},sunset:{name:"\u843D\u65E5\u6A59",foliageA:"#b8430f",foliageB:"#ffb347",sparkle:"#fff0d6",ribbon:"#ff7a59",orn1:"#ff5e3a",orn2:"#ffd36b",orn3:"#fff1e0",star:"#ffc46b",bg:"#0b0402",textColor:"#ffd9b0"},ocean:{name:"\u6DF1\u6D77",foliageA:"#06708e",foliageB:"#46eee6",sparkle:"#e6fffd",ribbon:"#7fd9ff",orn1:"#46eee6",orn2:"#ffffff",orn3:"#3a86ff",star:"#c8fbff",bg:"#010509",textColor:"#cffaff"},blackgold:{name:"\u9ED1\u91D1",foliageA:"#2a2418",foliageB:"#8a7338",sparkle:"#ffe3a1",ribbon:"#e0b23c",orn1:"#e0b23c",orn2:"#f6dc8f",orn3:"#fff4d6",star:"#ffd36b",bg:"#030303",textColor:"#f3d27a"},candy:{name:"\u7CD6\u679C\u5F69\u8679",foliageA:"#ff4f9a",foliageB:"#59d2ff",sparkle:"#fffde8",ribbon:"#ffe066",orn1:"#ffe066",orn2:"#7cff9b",orn3:"#b388ff",star:"#fff2a8",bg:"#07030a",textColor:"#ffe6f6"}},wo={none:"\u65E0",tree:"\u805A\u5408\u6210\u6811",scatter:"\u6563\u5F00\u661F\u4E91",toggle:"\u6811 / \u661F\u4E91 \u5207\u6362",focus:"\u6293\u53D6\u7167\u7247 / \u4E0B\u4E00\u5F20",next:"\u4E0B\u4E00\u5F20\u7167\u7247",prev:"\u4E0A\u4E00\u5F20\u7167\u7247",flip:"\u7167\u7247\u7FFB\u9762",theme:"\u5207\u6362\u4E3B\u9898",music:"\u64AD\u653E / \u6682\u505C\u97F3\u4E50",shot:"\u622A\u56FE\u4FDD\u5B58",fireworks:"\u653E\u70DF\u82B1"};var Hs={fist:{icon:"\u270A",name:"\u63E1\u62F3"},open:{icon:"\u{1F590}",name:"\u5F20\u5F00\u624B\u638C"},pinch:{icon:"\u{1F90F}",name:"\u634F\u5408"},victory:{icon:"\u270C\uFE0F",name:"\u526A\u5200\u624B"},point:{icon:"\u261D\uFE0F",name:"\u98DF\u6307"},thumb:{icon:"\u{1F44D}",name:"\u70B9\u8D5E"}},Ti={theme:"classic",...k0(wi.classic),themePool:[],treeStyle:"cone",modelSnow:!1,particles:So?16e3:26e3,height:10,width:4,layers:6,spiralTurns:6,ornaments:So?110:160,ornamentSize:1,giftRatio:.2,showRibbon:!0,ribbonStyle:"light",showStar:!0,topper:"star",topperSize:1,topperSpin:"sway",showBaseRing:!0,scatterShape:"nebula",scatterText:"",morphStyle:"swirl",scatterRange:1,morphSpeed:1,bloom:.9,twinkle:.7,particleSize:1,snow:So?900:1600,snowSpeed:1,autoRotate:.25,quality:So?"medium":"high",showStarfield:!0,photoSize:1,frameStyle:"polaroid",showCaptions:!0,photoCount:12,showText:!0,title:"Merry Christmas",subtitle:"\u613F\u4F60\u88AB\u6E29\u67D4\u4E0E\u661F\u5149\u73AF\u7ED5",font:"great-vibes",textPos:"top",showPreview:!0,sensitivity:1,handRotate:1,waveSpin:1,gFist:"tree",gOpen:"scatter",gPinch:"focus",gVictory:"next",gPoint:"flip",gThumb:"theme",intro:"comet",introSpeed:1,titleAnim:!0,showAurora:!1,auroraColor:"#38f2b0",introCode:!0,introCamera:"auto",introSfx:!0,sfxVolume:.8,giftEnabled:!0,exportGestures:!0,selfPhotos:"",passcode:"",passHint:"",wmOn:!0,wmName:"\u767D\u6E7E",wmXhs:!0,wmDy:!0,wmPos:"tl",giftTaps:3,giftColor:"#c8102e",giftRibbon:"#ffd36b",toName:"",fromName:"",message:"",letterStyle:"envelope",letterTitle:"\u5723\u8BDE\u5FEB\u4E50",letterButton:"\u6536\u4E0B\u8FD9\u4EFD\u5FC3\u610F",baseGifts:!0,baseGiftCount:7,basePlatform:!0,giftPattern:"stars",giftShape:"cube",counterOn:!1,counterLabel:"\u6211\u4EEC\u5728\u4E00\u8D77\u5DF2\u7ECF",counterDate:"",counterTime:"",counterStyle:"full",counterUnit:"\u5929",eggStar:!0,eggStarText:"",eggBells:!0,eggNotes:!1,notes:[],eggWish:!0,eggWishReply:"",eggFortune:!0,fortunes:"",eggHearts:!0,eggCoupon:!1,eggTone:"love",eggFunny:!1,couponTitle:"",coupons:"",eggScratch:!1,scratchTitle:"\u5723\u8BDE\u522E\u522E\u4E50",scratchText:"",scratchTip:"\u622A\u56FE\u53D1\u7ED9 ta \u5151\u5956\u5427 \u{1F4F8}",eggQuiz:!1,quiz:[],quizGate:!1,quizReward:"",eggWords:!1,words:"",wordsDensity:1,eggShake:!1,shakeText:"\u5723\u8BDE\u5FEB\u4E50\uFF01\u793C\u7269\u96E8\u6765\u5566 \u{1F381}",unlockOn:!1,unlockDate:"",unlockTime:"00:00",unlockText:"\u5723\u8BDE\u793C\u7269\u8FD8\u5728\u8DEF\u4E0A\uFF0C\u5230\u65F6\u95F4\u624D\u80FD\u62C6\u5F00\u54E6",musicOn:!1,musicVolume:.5,musicSource:"builtin"};function k0(r){let{name:e,...t}=r;return t}var xh={star:"\u661F\u661F",sparkle:"\u95EA\u661F",heart:"\u7231\u5FC3",snowflake:"\u96EA\u82B1",moon:"\u6708\u4EAE",crown:"\u7687\u51A0",bell:"\u94C3\u94DB",bow:"\u8774\u8776\u7ED3",gem:"\u94BB\u77F3"},qr={love:{name:"\u604B\u4EBA",couponTitle:"\u604B\u7231\u5151\u6362\u5238",pop:"\u2665",coupons:["\u62B1\u62B1\u5238","\u4EB2\u4EB2\u5238","\u966A\u4F60\u770B\u7535\u5F71\u5238","\u8BF7\u4F60\u5403\u5927\u9910\u5238","\u4E0D\u8BB8\u751F\u6C14\u5238","\u542C\u4F60\u7684\u5238","\u65E9\u9910\u9001\u5230\u5E8A\u8FB9\u5238","\u539F\u8C05\u6211\u4E00\u6B21\u5238","\u966A\u4F60\u901B\u8857\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u548C ta \u7684\u6BCF\u4E00\u5929\u90FD\u95EA\u95EA\u53D1\u5149 \u2728","\u4ECA\u5E74\u4E5F\u4F1A\u88AB ta \u504F\u7231","\u4E00\u8D77\u5403\u5F88\u591A\u5F88\u591A\u987F\u597D\u5403\u7684","\u60F3\u53BB\u7684\u5730\u65B9\uFF0C\u90FD\u6709\u4EBA\u966A","\u5435\u67B6\u4E0D\u8FC7\u591C\uFF0C\u62E5\u62B1\u4E0D\u6253\u70CA","\u5C81\u5C81\u5E74\u5E74\uFF0C\u671D\u671D\u66AE\u66AE","\u4F60\u7684\u624B\uFF0C\u4ECA\u5E74\u4E5F\u6709\u4EBA\u7275","\u7231\u4F60\u7684\u4EBA\u4E00\u76F4\u5728\u8EAB\u8FB9","\u4E00\u8D77\u770B\u4E0B\u4E00\u573A\u521D\u96EA \u2744\uFE0F","\u4F59\u751F\u8BF7\u591A\u6307\u6559"],funnyFortunes:["\u4ECA\u5E74\u7684\u996D ta \u4E70\u5355 \u{1F4B0}","\u5435\u67B6\u5FC5\u8D62\u7B7E\uFF08\u9650\u4E00\u6B21\uFF09","ta \u4ECA\u5E74\u4F1A\u53D8\u5F97\u66F4\u7C98\u4F60","\u94B1\u5305\u5F52\u4F60\u7BA1\uFF0Cta \u53EA\u7BA1\u7231\u4F60","\u6E38\u620F\u53EF\u4EE5\u6253\uFF0C\u4F46\u8981\u5148\u54C4\u4F60","\u4ECA\u5E74\u80D6\u4E86\u4E5F\u662F ta \u5582\u7684","\u6492\u5A07\u6210\u529F\u7387 100%","\u606D\u559C\u83B7\u5F97\u7EC8\u8EAB\u996D\u7968\u4E00\u5F20"],stamps:["\u5929\u751F\u4E00\u5BF9","\u60C5\u6BD4\u91D1\u575A","\u4E0A\u4E0A\u7B7E","\u6069\u7231\u7B7E","\u5927\u5409"],wishes:["\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}","\u4F60\u8BB8\u7684\u613F\uFF0C\u6211\u6765\u5E2E\u4F60\u5B9E\u73B0","\u613F\u671B\u6536\u5230\uFF0C\u4F59\u751F\u90FD\u966A\u4F60","\u6709\u6211\u5728\uFF0C\u613F\u671B\u90FD\u4F1A\u6210\u771F \u2661"],funnyWishes:["\u613F\u671B\u5DF2\u6536\u5230\uFF0C\u5956\u52B1\u4F60\u4E00\u4E2A\u4EB2\u4EB2","\u8BB8\u613F\u53EF\u4EE5\uFF0C\u5148\u53EB\u58F0\u8001\u516C/\u8001\u5A46\u542C\u542C","\u6536\u5230\uFF01\u4F46\u5148\u628A\u6211\u54C4\u5F00\u5FC3\u4E86\u518D\u8BF4"],starTexts:["\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728","\u4ECA\u5E74\u6700\u597D\u7684\u793C\u7269\uFF0C\u662F\u9047\u89C1\u4F60","\u60F3\u548C\u4F60\u8FC7\u5F88\u591A\u5F88\u591A\u4E2A\u5723\u8BDE\u8282","\u4F60\u7B11\u8D77\u6765\uFF0C\u6BD4\u661F\u661F\u8FD8\u597D\u770B"],notes:["\u7B2C\u4E00\u6B21\u89C1\u4F60\uFF0C\u6211\u5C31\u60F3\u597D\u4E86\u8981\u548C\u4F60\u8FC7\u5723\u8BDE","\u8C22\u8C22\u4F60\u51FA\u73B0\u5728\u6211\u7684\u751F\u6D3B\u91CC\uFF0C\u4EE5\u540E\u7684\u8DEF\u4E00\u8D77\u8D70","\u4E0D\u7BA1\u591A\u5FD9\uFF0C\u8BB0\u5F97\u4F60\u662F\u6211\u6700\u91CD\u8981\u7684\u4EBA","\u4E0B\u4E00\u4E2A\u51AC\u5929\uFF0C\u4E5F\u8981\u7275\u7740\u4F60\u7684\u624B","\u4F60\u4E0D\u7528\u5F88\u5389\u5BB3\uFF0C\u6709\u6211\u5BA0\u7740\u5C31\u597D"],funnyLetters:["\u606D\u559C\u4F60\u627E\u5230\u4E86\u9690\u85CF\u7684\u79D8\u5BC6\uFF1A\u6211\u8D85\u7231\u4F60\uFF0C\u5C31\u8FD9\u6837","\u4F60\u662F\u732A\uFF0C\u4F46\u662F\u662F\u6211\u7684\u732A \u{1F437}","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u4ECA\u5929\u4F60\u6700\u597D\u770B\uFF08\u6BCF\u5929\u90FD\u662F\uFF09"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u4E2A\u5927\u5927\u7684\u62E5\u62B1 \u{1F917}",quizPrize:"\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF0C\u5956\u52B1\u4E00\u4E2A\u4EB2\u4EB2 \u{1F618}",words:["\u5723\u8BDE\u5FEB\u4E50","\u60F3\u4F60\u4E86","\u4F60\u6700\u53EF\u7231","\u6C38\u8FDC\u7231\u4F60","\u65B0\u5E74\u5FEB\u4E50","\u6BD4\u5FC3 \u2661","\u6709\u4F60\u771F\u597D","\u62B1\u62B1","\u5E73\u5B89\u559C\u4E50","\u4E00\u76F4\u5728","Merry Christmas","\u4F60\u662F\u793C\u7269"],funnyCoupons:["\u6253\u6E38\u620F\u4E0D\u8BB8\u50AC\u5238","\u5269\u4E0B\u7684\u996D\u6211\u5403\u5238","\u5435\u67B6\u5148\u8BA4\u9519\u5238","\u67E5\u624B\u673A\u514D\u68C0\u5238","\u5916\u5356\u4F60\u70B9\u6211\u4ED8\u5238","\u7761\u61D2\u89C9\u4E0D\u53EB\u9192\u5238","\u5E2E\u4F60\u6324\u75D8\u75D8\u5238","\u966A\u4F60\u71AC\u591C\u8FFD\u5267\u5238"],funnyWords:["\u4F60\u662F\u732A \u{1F437}","\u672C\u5B9D\u5B9D\u997F\u4E86","\u4E0D\u8BB8\u770B\u522B\u4EBA","\u518D\u51F6\u6211\u5C31\u54ED","\u4F60\u6B20\u6211\u4E00\u4E2A\u4EB2\u4EB2","\u6211\u7684\u4EBA \u76D6\u7AE0 \u2705","\u4ECA\u5929\u4E5F\u60F3\u4F60\u4E00\u767E\u904D","\u7B28\u86CB\uFF0C\u5723\u8BDE\u5FEB\u4E50"]},friend:{name:"\u5144\u5F1F",couponTitle:"\u5144\u5F1F\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u8BF7\u4F60\u559D\u5976\u8336\u5238","\u706B\u9505\u6211\u4E70\u5355\u5238","\u5F00\u9ED1\u5E26\u98DE\u5238","\u6DF1\u591C\u966A\u804A\u5238","\u5E2E\u4F60\u6321\u9152\u5238","\u4EE3\u53D6\u5FEB\u9012\u5238","\u65E0\u6761\u4EF6\u7AD9\u4F60\u8FD9\u8FB9\u5238","\u8BF4\u8D70\u5C31\u8D70\u65C5\u884C\u5238","\u501F\u4F60\u80A9\u8180\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u65B0\u7684\u4E00\u5E74\uFF0C\u5144\u5F1F\u53D1\u5927\u8D22 \u{1F4B0}","\u60F3\u53BB\u7684\u5730\u65B9\uFF0C\u8BF4\u8D70\u5C31\u8D70","\u4E07\u4E8B\u987A\u610F\uFF0C\u4E8B\u4E1A\u9AD8\u5347","\u8EAB\u4F53\u500D\u68D2\uFF0C\u5403\u561B\u561B\u9999","\u597D\u8FD0\u5E38\u5728\uFF0C\u70E6\u607C\u8D70\u5F00","\u5144\u5F1F\u4E00\u573A\uFF0C\u4E00\u8DEF\u540C\u884C","\u4ECA\u5E74\u6240\u6709\u7684\u5C40\u90FD\u6709\u4F60","\u8003\u7684\u5168\u8FC7\uFF0C\u5E72\u7684\u5168\u6210","\u5347\u804C\u52A0\u85AA\uFF0C\u5E73\u6B65\u9752\u4E91","\u6C38\u8FDC\u5E74\u8F7B\uFF0C\u6C38\u8FDC\u70ED\u6CEA\u76C8\u7736"],funnyFortunes:["\u4ECA\u5E74\u7EC8\u4E8E\u8131\u5355\u4E86\uFF08\u5927\u6982\uFF09","\u6E38\u620F\u8FDE\u80DC\uFF0C\u4E0D\u518D\u5F53\u6DF7\u5B50","\u5934\u53D1\u4FDD\u4F4F\u4E86 \u{1F468}\u200D\u{1F9B2}","\u4ECA\u5E74\u8BF7\u5BA2\u7684\u90FD\u662F\u4F60","\u9152\u91CF +1\uFF0C\u725B\u76AE +10","\u8FD0\u6C14\u597D\u5230\u53EF\u4EE5\u53BB\u4E70\u5F69\u7968","\u4ECA\u5E74\u4E0D\u80CC\u9505\uFF08\u9664\u975E\u4F60\u771F\u83DC\uFF09","\u53EB\u58F0\u7238\u7238\uFF0C\u4FDD\u4F60\u4E00\u5E74\u987A"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u53D1\u8D22\u7B7E","\u5144\u5F1F\u7B7E","\u987A\u98CE\u987A\u6C34"],wishes:["\u5144\u5F1F\u7684\u613F\u671B\uFF0C\u6211\u5E2E\u4F60\u625B","\u613F\u671B\u6536\u5230\uFF0C\u795D\u4F60\u5FC3\u60F3\u4E8B\u6210","\u51B2\uFF01\u4F60\u7684\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0","\u6709\u5144\u5F1F\u5728\uFF0C\u6CA1\u6709\u8FC7\u4E0D\u53BB\u7684\u574E"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u8BB0\u5F97\u8BF7\u6211\u5403\u996D","\u8BB8\u613F\u53EF\u4EE5\uFF0C\u5148\u53EB\u58F0\u7238\u7238","\u5929\u4E0A\u7684\u661F\u661F\u8BF4\uFF1A\u5148\u628A\u6B20\u6211\u7684\u94B1\u8FD8\u4E86"],starTexts:["\u5144\u5F1F\uFF0C\u8BA4\u8BC6\u4F60\u662F\u6211\u7684\u798F\u6C14","\u8FD9\u4E48\u591A\u5E74\uFF0C\u6709\u4F60\u771F\u597D","\u4E0D\u7BA1\u8D70\u591A\u8FDC\uFF0C\u5144\u5F1F\u6C38\u8FDC\u5728","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E00\u8D77\u53D8\u5F97\u66F4\u597D"],notes:["\u8FD9\u4E9B\u5E74\u4E00\u8D77\u71AC\u8FC7\u7684\u591C\u3001\u559D\u8FC7\u7684\u9152\uFF0C\u6211\u90FD\u8BB0\u5F97","\u6709\u4E8B\u8BF4\u4E00\u58F0\uFF0C\u5144\u5F1F\u968F\u53EB\u968F\u5230","\u613F\u4F60\u6240\u6709\u7684\u52AA\u529B\u90FD\u6709\u56DE\u62A5\uFF0C\u6240\u6709\u7684\u68A6\u90FD\u80FD\u5B9E\u73B0","\u4E0B\u6B21\u89C1\u9762\uFF0C\u8001\u5730\u65B9\uFF0C\u6211\u8BF7"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u6211\u662F\u4F60\u7239","\u522B\u627E\u4E86\uFF0C\u8FD9\u5C01\u4FE1\u91CC\u6CA1\u6709\u94B1","\u5144\u5F1F\uFF0C\u4ECA\u5E74\u8BB0\u5F97\u8131\u5355\uFF0C\u6211\u7B49\u7740\u5403\u5E2D"],scratchPrize:"\u4E0B\u987F\u996D\u6211\u8BF7\uFF0C\u968F\u4FBF\u70B9 \u{1F356}",quizPrize:"\u4E0D\u6127\u662F\u6211\u5144\u5F1F\uFF0C\u61C2\u6211\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u597D\u5144\u5F1F\u4E00\u8F88\u5B50","\u53CB\u8C0A\u4E07\u5C81","\u65B0\u5E74\u66B4\u5BCC","\u51B2\u51B2\u51B2","\u6C38\u8FDC\u7AD9\u4F60\u8FD9\u8FB9","\u4E0B\u6B21\u706B\u9505\u8D70\u8D77","\u6709\u4F60\u771F\u597D","\u5E73\u5B89\u559C\u4E50","\u5929\u5929\u5F00\u5FC3","Merry Christmas","\u5E72\u676F \u{1F37B}"],funnyCoupons:["\u53EB\u7238\u7238\u514D\u5355\u5238","\u6E38\u620F\u80CC\u9505\u5238","\u9ED1\u5386\u53F2\u4FDD\u5BC6\u5238","\u5E2E\u4F60\u8FFD\u5973\u751F\u5238","\u5206\u624B\u966A\u559D\u5238","\u5439\u725B\u5E2E\u5706\u5238","\u501F\u94B1\u4E0D\u50AC\u5238","\u4E00\u8D77\u6328\u9A82\u5238"],funnyWords:["\u53EB\u7238\u7238","\u513F\u5B50\u5723\u8BDE\u5FEB\u4E50","\u4ECA\u5E74\u8131\u5355\u4E86\u5417","\u522B\u83DC\u4E86\u5144\u5F1F","\u4E0A\u53F7\uFF01","\u4F60\u7684\u5934\u53D1\u8FD8\u597D\u5417","\u6211\u6C38\u8FDC\u662F\u4F60\u7239","\u5BCC\u8D35\u4E86\u522B\u5FD8\u4E86\u6211"]},bestie:{name:"\u59D0\u59B9\xB7\u95FA\u871C",couponTitle:"\u95FA\u871C\u5151\u6362\u5238",pop:"\u2665\u2726",coupons:["\u966A\u4F60\u901B\u8857\u5238","\u4E0B\u5348\u8336\u6211\u8BF7\u5238","\u5E2E\u4F60\u62CD\u7F8E\u7167\u5238","\u6DF1\u591C\u6811\u6D1E\u5238","\u4E00\u8D77\u8FFD\u5267\u5238","\u966A\u4F60\u5410\u69FD\u5238","\u5403\u4E0D\u80D6\u751C\u54C1\u5238","\u5E2E\u4F60\u9009\u8863\u670D\u5238","\u59D0\u59B9\u65C5\u884C\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u59D0\u59B9\u4ECA\u5E74\u7F8E\u7FFB\u5168\u573A \u{1F484}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u94B1\u5305\u9F13\u9F13\uFF0C\u5FEB\u4E50\u591A\u591A","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u60F3\u8981\u7684\u90FD\u4F1A\u62E5\u6709","\u5403\u4E0D\u80D6\uFF0C\u7761\u5F97\u9999","\u4E00\u8D77\u53BB\u770B\u66F4\u5927\u7684\u4E16\u754C","\u597D\u8FD0\u548C\u6843\u82B1\u90FD\u6765\u627E\u4F60","\u6C38\u8FDC\u505A\u81EA\u5DF1\u7684\u5973\u4E3B\u89D2","\u59D0\u59B9\u4E00\u8D77\u53D8\u6210\u5BCC\u5A46"],funnyFortunes:["\u6843\u82B1\u6735\u6735\u5F00\uFF0C\u6E23\u7537\u5168\u8D70\u5F00","\u4ECA\u5E74\u51CF\u80A5\u6210\u529F\uFF08\u660E\u5929\u5F00\u59CB\uFF09","\u66B4\u5BCC\u7B7E\uFF1A\u94B1\u591A\u5230\u82B1\u4E0D\u5B8C","\u7D20\u989C\u4E5F\u662F\u5929\u82B1\u677F","\u5976\u8336\u559D\u4E0D\u80D6\u7B7E","\u4ECA\u5E74\u4E70\u4E70\u4E70\u90FD\u4E0D\u5FC3\u75BC","\u524D\u4EFB\u5168\u90FD\u8FC7\u5F97\u4E0D\u5982\u4F60","\u81EA\u62CD\u5F20\u5F20\u90FD\u662F\u795E\u56FE"],stamps:["\u4E0A\u4E0A\u7B7E","\u6843\u82B1\u7B7E","\u66B4\u5BCC\u7B7E","\u7F8E\u8C8C\u7B7E","\u5927\u5409"],wishes:["\u59D0\u59B9\u7684\u613F\u671B\uFF0C\u5B87\u5B99\u90FD\u542C\u89C1\u4E86 \u2728","\u613F\u671B\u6536\u5230\uFF0C\u4F60\u503C\u5F97\u6240\u6709\u7684\u597D","\u8BB8\u7684\u613F\u90FD\u4F1A\u5B9E\u73B0\uFF0C\u6211\u4FDD\u8BC1","\u59D0\u59B9\u966A\u4F60\u4E00\u8D77\u7B49\u5B83\u6210\u771F"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u66B4\u5BCC\u4E86\u5E26\u6211\u4E00\u4E2A","\u613F\u671B\u5DF2\u63A5\u6536\uFF0C\u6E23\u7537\u5DF2\u62C9\u9ED1","\u5B9E\u73B0\u4E86\u8BB0\u5F97\u8BF7\u6211\u559D\u5976\u8336"],starTexts:["\u59D0\u59B9\uFF0C\u9047\u89C1\u4F60\u771F\u597D \u2661","\u4F60\u6C38\u8FDC\u662F\u6211\u6700\u60F3\u5206\u4EAB\u4E00\u5207\u7684\u4EBA","\u6709\u4F60\u5728\uFF0C\u4EC0\u4E48\u90FD\u4E0D\u6015","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u4EEC\u90FD\u8981\u95EA\u95EA\u53D1\u5149"],notes:["\u8C22\u8C22\u4F60\u542C\u6211\u8BF4\u4E86\u90A3\u4E48\u591A\u5E9F\u8BDD\uFF0C\u8FD8\u966A\u6211\u54ED\u966A\u6211\u7B11","\u4E0D\u7BA1\u53D1\u751F\u4EC0\u4E48\uFF0C\u6211\u90FD\u7AD9\u4F60\u8FD9\u8FB9","\u613F\u4F60\u88AB\u8FD9\u4E2A\u4E16\u754C\u6E29\u67D4\u4EE5\u5F85","\u7B49\u6211\u4EEC\u90FD\u53D8\u6210\u5BCC\u5A46\uFF0C\u4E00\u8D77\u53BB\u73AF\u6E38\u4E16\u754C"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u4F60\u7684\u4E11\u7167\u6211\u8FD8\u5B58\u7740 \u{1F4F8}","\u7537\u4EBA\u4F1A\u53D8\u5FC3\uFF0C\u59D0\u59B9\u4E0D\u4F1A","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u4F60\u662F\u6211\u89C1\u8FC7\u6700\u53EF\u7231\u7684\u7B28\u86CB"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u676F\u5976\u8336 + \u4E00\u6B21\u901B\u8857 \u{1F9CB}",quizPrize:"\u4E0D\u6127\u662F\u6211\u7684\u597D\u59D0\u59B9\uFF0C\u6700\u61C2\u6211\u4E86 \u2661",words:["\u5723\u8BDE\u5FEB\u4E50","\u59D0\u59B9\u4E00\u751F\u63A8","\u6C38\u8FDC\u7F8E\u4E3D","\u65B0\u5E74\u66B4\u5BCC","\u6700\u7231\u4F60\u4E86\u5B9D","\u8D34\u8D34","\u4F60\u6700\u597D\u770B","\u6709\u4F60\u771F\u597D","\u5C81\u5C81\u5E73\u5B89","\u4E00\u8D77\u53D8\u8001","Merry Christmas","\u5E72\u676F \u{1F942}"],funnyCoupons:["\u4E11\u7167\u6C38\u4E0D\u5916\u4F20\u5238","\u4E00\u8D77\u9A82\u6E23\u7537\u5238","\u5E2E\u4F60P\u56FE\u5238","\u51CF\u80A5\u76D1\u7763\uFF08\u968F\u65F6\u4F5C\u5E9F\uFF09\u5238","\u5E2E\u4F60\u8003\u5BDF\u7537\u670B\u53CB\u5238","\u5976\u8336\u7B2C\u4E8C\u676F\u534A\u4EF7\u5238","\u5E2E\u4F60\u56DE\u524D\u4EFB\u6D88\u606F\uFF08\u4E0D\u56DE\uFF09\u5238","\u516B\u5366\u4F18\u5148\u542C\u5238"],funnyWords:["\u5BCC\u5A46\u59D0\u59B9","\u4ECA\u5929\u4E5F\u7F8E\u7FFB\u4E86","\u6E23\u7537\u9000\u6563","\u59D0\u59B9\u4F60\u80D6\u4E86\uFF08\u5047\u7684\uFF09","\u66B4\u5BCC\u66B4\u7F8E","\u4F60\u7684\u4E11\u7167\u6211\u8FD8\u7559\u7740","\u7537\u4EBA\u54EA\u6709\u59D0\u59B9\u9999","\u4E00\u8D77\u5F53\u5BCC\u5A46"]},classmate:{name:"\u540C\u5B66",couponTitle:"\u540C\u5B66\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u6284\u4F5C\u4E1A\u5238","\u5360\u5EA7\u5238","\u501F\u7B14\u8BB0\u5238","\u5E2E\u4F60\u5E26\u996D\u5238","\u8003\u524D\u5212\u91CD\u70B9\u5238","\u4E00\u8D77\u81EA\u4E60\u5238","\u4EE3\u7B7E\u5230\uFF08\u5047\u7684\uFF09\u5238","\u8BF7\u4F60\u559D\u5976\u8336\u5238","\u6BD5\u4E1A\u65C5\u884C\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u9022\u8003\u5FC5\u8FC7\uFF0C\u95E8\u95E8\u9AD8\u5206 \u{1F4DA}","\u5B66\u4E1A\u6709\u6210\uFF0C\u524D\u7A0B\u4F3C\u9526","\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u60F3\u53BB\u7684\u5B66\u6821\uFF0C\u90FD\u80FD\u8003\u4E0A","\u4F5C\u4E1A\u5C11\u4E00\u70B9\uFF0C\u5FEB\u4E50\u591A\u4E00\u70B9","\u65E9\u516B\u4E0D\u8FDF\u5230\uFF0C\u671F\u672B\u4E0D\u71AC\u591C","\u540C\u684C\u6C38\u8FDC\u662F\u597D\u670B\u53CB","\u68A6\u60F3\u6210\u771F\uFF0C\u91D1\u699C\u9898\u540D","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4E00\u8D77\u5954\u5411\u66F4\u597D\u7684\u672A\u6765"],funnyFortunes:["\u8003\u7684\u5168\u4F1A\uFF0C\u8499\u7684\u5168\u5BF9","\u8001\u5E08\u70B9\u540D\u6C38\u8FDC\u70B9\u4E0D\u5230\u4F60","\u671F\u672B\u5468\u4E0D\u6302\u79D1\u7B7E","\u5C0F\u7EC4\u4F5C\u4E1A\u9047\u5230\u5927\u795E","\u65E9\u516B\u6709\u4EBA\u5E2E\u4F60\u5360\u5EA7","\u98DF\u5802\u4ECA\u5929\u6709\u4F60\u7231\u5403\u7684","\u8BBA\u6587\u4E00\u7A3F\u5C31\u8FC7\u7B7E","\u4E0A\u8BFE\u7761\u89C9\u8001\u5E08\u770B\u4E0D\u89C1"],stamps:["\u4E0A\u4E0A\u7B7E","\u5B66\u9738\u7B7E","\u9AD8\u5206\u7B7E","\u4E0D\u6302\u79D1","\u5927\u5409"],wishes:["\u613F\u671B\u6536\u5230\uFF0C\u9022\u8003\u5FC5\u8FC7\uFF01","\u4F60\u7684\u52AA\u529B\uFF0C\u661F\u661F\u90FD\u770B\u89C1\u4E86","\u613F\u4F60\u524D\u7A0B\u4F3C\u9526\uFF0C\u68A6\u60F3\u6210\u771F","\u4E00\u8D77\u52A0\u6CB9\uFF0C\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u4F46\u4F5C\u4E1A\u8FD8\u662F\u8981\u5199\u7684","\u8001\u5929\u8BF4\uFF1A\u5148\u628A\u65E9\u516B\u8D77\u6765\u518D\u8BF4","\u613F\u671B\u5DF2\u63D0\u4EA4\uFF0C\u7B49\u5F85\u8001\u5E08\u6279\u6539"],starTexts:["\u540C\u5B66\u4E00\u573A\uFF0C\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60","\u8C22\u8C22\u4F60\u4E00\u8DEF\u7684\u966A\u4F34\u548C\u5E2E\u5FD9","\u613F\u4F60\u524D\u7A0B\u4F3C\u9526\uFF0C\u68A6\u60F3\u6210\u771F","\u4E0D\u7BA1\u4EE5\u540E\u53BB\u54EA\uFF0C\u90FD\u8981\u5E38\u8054\u7CFB"],notes:["\u4E00\u8D77\u4E0A\u8FC7\u7684\u8BFE\u3001\u71AC\u8FC7\u7684\u591C\u3001\u5403\u8FC7\u7684\u98DF\u5802\uFF0C\u90FD\u662F\u6700\u597D\u7684\u56DE\u5FC6","\u8003\u8BD5\u52A0\u6CB9\uFF0C\u4F60\u4E00\u5B9A\u53EF\u4EE5\u7684","\u613F\u4F60\u8003\u4E0A\u60F3\u53BB\u7684\u5B66\u6821\uFF0C\u89C1\u5230\u66F4\u5927\u7684\u4E16\u754C","\u4EE5\u540E\u7684\u65E5\u5B50\uFF0C\u4E5F\u8BF7\u591A\u591A\u5173\u7167"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u4F5C\u4E1A\u501F\u6211\u6284\u4E00\u4E0B","\u8001\u5E08\u8BF4\uFF1A\u8FD9\u5C01\u4FE1\u4E0D\u7B97\u5E73\u65F6\u5206","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u671F\u672B\u4E0D\u4F1A\u6302\u7684\uFF08\u5927\u6982\uFF09"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u676F\u5976\u8336\uFF0C\u8003\u8BD5\u52A0\u6CB9 \u{1F9CB}",quizPrize:"\u5B66\u9738\u5C31\u662F\u4F60\uFF0C\u5956\u52B1\u4E00\u676F\u5976\u8336\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u9022\u8003\u5FC5\u8FC7","\u53CB\u8C0A\u957F\u5B58","\u524D\u7A0B\u4F3C\u9526","\u65B0\u5E74\u5FEB\u4E50","\u5B66\u4E1A\u6709\u6210","\u5929\u5929\u5F00\u5FC3","\u4E0D\u6302\u79D1","\u5E73\u5B89\u559C\u4E50","\u9AD8\u5206\u98D8\u8FC7","Merry Christmas","\u4E00\u8D77\u52A0\u6CB9"],funnyCoupons:["\u4E0A\u8BFE\u53EB\u9192\u5238","\u8001\u5E08\u70B9\u540D\u66FF\u4F60\u7B54\u5230\u5238","\u4F5C\u4E1A\u501F\u4F60\u6284\uFF08\u4E0D\u4FDD\u5BF9\uFF09\u5238","\u65E9\u516B\u5E2E\u4F60\u5360\u5EA7\u5238","\u5C0F\u7EC4\u4F5C\u4E1A\u6211\u8EBA\u5238","\u8003\u8BD5\u4F20\u7EB8\u6761\uFF08\u4E0D\u884C\uFF09\u5238","\u98DF\u5802\u63D2\u961F\u5238","\u671F\u672B\u4E00\u8D77\u54ED\u5238"],funnyWords:["\u4F5C\u4E1A\u5199\u5B8C\u4E86\u5417","\u65E9\u516B\u51B2\u51B2\u51B2","\u522B\u6302\u79D1","\u8001\u5E08\u6765\u4E86\uFF01","\u671F\u672B\u52A0\u6CB9\u9E2D","\u5B66\u9738\u5E26\u5E26\u6211","\u4ECA\u5929\u53C8\u8FDF\u5230\u4E86\u5427","\u8003\u7684\u5168\u4F1A \u8499\u7684\u5168\u5BF9"]},family:{name:"\u5BB6\u4EBA",couponTitle:"\u5B5D\u5FC3\u5151\u6362\u5238",pop:"\u2726\u2665",coupons:["\u966A\u60A8\u6563\u6B65\u5238","\u6D17\u7897\u5168\u5305\u5238","\u6376\u80CC\u6309\u6469\u5238","\u505A\u4E00\u987F\u996D\u5238","\u966A\u60A8\u804A\u5929\u4E00\u5C0F\u65F6\u5238","\u5E26\u60A8\u53BB\u65C5\u884C\u5238","\u542C\u60A8\u5520\u53E8\u5238","\u65E9\u70B9\u56DE\u5BB6\u5238","\u5E2E\u60A8\u62CD\u7167\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u8EAB\u4F53\u5065\u5EB7\uFF0C\u5E73\u5B89\u559C\u4E50","\u5BB6\u548C\u4E07\u4E8B\u5174","\u798F\u5982\u4E1C\u6D77\uFF0C\u5BFF\u6BD4\u5357\u5C71","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E07\u4E8B\u5982\u610F","\u7B11\u53E3\u5E38\u5F00\uFF0C\u597D\u8FD0\u5E38\u5728","\u4E00\u5BB6\u4EBA\u6574\u6574\u9F50\u9F50","\u5403\u5F97\u9999\uFF0C\u7761\u5F97\u597D","\u5C81\u5C81\u5E73\u5B89\uFF0C\u5E74\u5E74\u6709\u4F59","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u798F\u6C14\u6EE1\u6EE1","\u5E78\u798F\u5B89\u5EB7\uFF0C\u9616\u5BB6\u56E2\u5706"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u798F\u7B7E","\u5E73\u5B89\u7B7E","\u5409\u7965\u5982\u610F"],wishes:["\u613F\u671B\u6536\u5230\uFF0C\u795D\u60A8\u8EAB\u4F53\u5065\u5EB7","\u60A8\u7684\u5FC3\u613F\uFF0C\u6211\u4EEC\u4E00\u8D77\u5B9E\u73B0","\u613F\u5BB6\u91CC\u5E73\u5E73\u5B89\u5B89\uFF0C\u5C81\u5C81\u56E2\u5706","\u8C22\u8C22\u60A8\uFF0C\u613F\u671B\u4E00\u5B9A\u4F1A\u6210\u771F"],starTexts:["\u8C22\u8C22\u4F60\u4EEC\u4E00\u76F4\u4EE5\u6765\u7684\u7167\u987E","\u613F\u4F60\u4EEC\u8EAB\u4F53\u5065\u5EB7\uFF0C\u5E73\u5B89\u559C\u4E50","\u5BB6\u6C38\u8FDC\u662F\u6700\u6E29\u6696\u7684\u5730\u65B9","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u4F1A\u591A\u966A\u966A\u4F60\u4EEC"],notes:["\u5C0F\u65F6\u5019\u4F60\u4EEC\u966A\u6211\u957F\u5927\uFF0C\u73B0\u5728\u6362\u6211\u966A\u4F60\u4EEC\u53D8\u8001","\u4E0D\u7BA1\u8D70\u591A\u8FDC\uFF0C\u5BB6\u91CC\u6C38\u8FDC\u662F\u6211\u6700\u60F3\u56DE\u7684\u5730\u65B9","\u8981\u597D\u597D\u7167\u987E\u81EA\u5DF1\uFF0C\u6309\u65F6\u5403\u996D\uFF0C\u65E9\u70B9\u4F11\u606F","\u6211\u7231\u4F60\u4EEC\uFF0C\u53EA\u662F\u5E73\u65F6\u4E0D\u597D\u610F\u601D\u8BF4"],scratchPrize:"\u5956\u52B1\u4E00\u6B21\u5168\u5BB6\u51FA\u6E38 \u{1F9F3}",quizPrize:"\u4F60\u4EEC\u6700\u61C2\u6211\u4E86\uFF0C\u7231\u4F60\u4EEC \u2661",words:["\u5723\u8BDE\u5FEB\u4E50","\u8EAB\u4F53\u5065\u5EB7","\u5E73\u5B89\u559C\u4E50","\u6C38\u8FDC\u7231\u4F60\u4EEC","\u65B0\u5E74\u5FEB\u4E50","\u8F9B\u82E6\u5566","\u4E07\u4E8B\u5982\u610F","\u7B11\u53E3\u5E38\u5F00","\u5BB6\u548C\u4E07\u4E8B\u5174","\u6709\u4F60\u4EEC\u771F\u597D","Merry Christmas","\u5C81\u5C81\u5E73\u5B89"]},general:{name:"\u901A\u7528",couponTitle:"\u4E13\u5C5E\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u8BF7\u4F60\u5403\u996D\u5238","\u5976\u8336\u4E00\u676F\u5238","\u5E2E\u5FD9\u4E00\u6B21\u5238","\u966A\u4F60\u804A\u5929\u5238","\u4E00\u8D77\u770B\u7535\u5F71\u5238","\u8BB8\u613F\u4E00\u6B21\u5238","\u597D\u8FD0\u52A0\u500D\u5238","\u5F00\u5FC3\u4E00\u6574\u5929\u5238","\u968F\u53EB\u968F\u5230\u5238","\u60CA\u559C\u4E00\u4EFD\u5238"],fortunes:["\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u5065\u5EB7\u5E73\u5B89\uFF0C\u559C\u4E50\u5E38\u4F34","\u94B1\u5305\u9F13\u9F13\uFF0C\u70E6\u607C\u7A7A\u7A7A \u{1F4B0}","\u60F3\u89C1\u7684\u4EBA\uFF0C\u90FD\u4F1A\u518D\u89C1","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4F1A\u9047\u5230\u5F88\u591A\u6E29\u67D4\u7684\u77AC\u95F4","\u4F60\u503C\u5F97\u4E16\u754C\u4E0A\u6240\u6709\u7684\u597D"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u4E0A\u5409","\u5409","\u5FC3\u60F3\u4E8B\u6210"],wishes:["\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}","\u613F\u671B\u5DF2\u9001\u8FBE\uFF0C\u9759\u5019\u597D\u8FD0","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u661F\u661F\u6536\u5230\u4E86\u4F60\u7684\u613F\u671B"],starTexts:["\u613F\u4F60\u88AB\u8FD9\u4E2A\u4E16\u754C\u6E29\u67D4\u4EE5\u5F85 \u2728","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E07\u4E8B\u80DC\u610F","\u8C22\u8C22\u4F60\u7684\u51FA\u73B0","\u613F\u4F60\u6240\u6C42\u7686\u5982\u613F"],notes:["\u613F\u4F60\u6BCF\u5929\u90FD\u6709\u597D\u5FC3\u60C5","\u65B0\u7684\u4E00\u5E74\uFF0C\u613F\u4F60\u5E73\u5B89\u559C\u4E50","\u8C22\u8C22\u4F60\uFF0C\u8BA9\u8FD9\u4E00\u5E74\u53D8\u5F97\u66F4\u597D","\u613F\u6240\u6709\u7F8E\u597D\u90FD\u5982\u671F\u800C\u81F3"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u4EFD\u5C0F\u60CA\u559C \u{1F381}",quizPrize:"\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u65B0\u5E74\u5FEB\u4E50","\u5E73\u5B89\u559C\u4E50","\u5929\u5929\u5F00\u5FC3","\u4E07\u4E8B\u80DC\u610F","\u597D\u8FD0\u8FDE\u8FDE","\u5FC3\u60F3\u4E8B\u6210","\u8EAB\u4F53\u5065\u5EB7","\u66B4\u5BCC\u66B4\u7F8E","\u5C81\u5C81\u5E73\u5B89","Merry Christmas","\u4F60\u662F\u6700\u68D2\u7684"]}},dn=r=>{let e=qr[r.eggTone]||qr.love;return!r.eggFunny||!e.funnyCoupons?e:{...e,coupons:[...e.funnyCoupons.slice(0,5),...e.coupons.slice(0,5)],words:[...e.funnyWords,...e.words.slice(0,6)],fortunes:[...e.funnyFortunes,...e.fortunes.slice(0,6)],wishes:[...e.funnyWishes,...e.wishes.slice(0,2)],starTexts:[...e.funnyLetters,...e.starTexts.slice(0,2)],notes:[e.funnyLetters[0],...e.notes.slice(0,2),e.funnyLetters[1],...e.notes.slice(2),e.funnyLetters[2]]}},Ex=qr.love.coupons,Ax=qr.love.words,Rx=qr.general.fortunes,V0=Object.values(qr).map(r=>r.couponTitle),sp=r=>{let e=String(r.eggWishReply||"").trim();if(e&&e!=="\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}")return e;let t=dn(r).wishes;return t[Math.floor(Math.random()*t.length)]},ap=r=>{let e=String(r.eggStarText||"").trim();if(e&&e!=="\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728")return e;let t=dn(r).starTexts;return t[Math.floor(Math.random()*t.length)]},op=r=>{let e=dn(r).notes,t=r.notes||[];return t.length?t.map((n,i)=>n.text&&n.text.trim()?n:{...n,text:e[i%e.length],builtin:!0}):e.slice(0,3).map((n,i)=>({id:"tone"+i,text:n,builtin:!0}))},lp=r=>{let e=String(r.scratchText||"").trim();return e&&e!=="\u5956\u52B1\u4F60\u4E00\u4E2A\u5927\u5927\u7684\u62E5\u62B1 \u{1F917}"?e:dn(r).scratchPrize},cp=r=>{let e=String(r.quizReward||"").trim();return e&&e!=="\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF0C\u5956\u52B1\u4E00\u4E2A\u4EB2\u4EB2 \u{1F618}"?e:dn(r).quizPrize},yh=r=>r.couponTitle&&!V0.includes(r.couponTitle)?r.couponTitle:dn(r).couponTitle;var _h=globalThis.XMAS_ROOT?new URL(globalThis.XMAS_ROOT,location.href):new URL("../",import.meta.url),G0=new URL("vendor/mediapipe/vision_bundle.mjs",_h).href,W0=new URL("vendor/mediapipe/wasm",_h).href,q0=new URL("models/hand_landmarker.task",_h).href,X0="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs",j0="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",Y0="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",$0=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]],To=class{constructor({video:e,overlay:t,onGesture:n,onStatus:i,assets:s}){this.assets=s,this.lastDetect=0,this.video=e,this.overlay=t,this.ctx=t.getContext("2d"),this.onGesture=n,this.onStatus=i||(()=>{}),this.running=!1,this.sensitivity=1,this.stableFrames=5,this.raw=null,this.rawCount=0,this.current=null,this.hand={present:!1,x:.5,y:.5,gesture:null,swipe:null,speed:0},this.trail=[],this.lastSwipe=0,this.lastVideoTime=-1,this.color="#ffd36b"}async start(){if(!this.running){if(this.onStatus("loading","\u6B63\u5728\u52A0\u8F7D\u624B\u52BF\u6A21\u578B\u2026"),!this.landmarker){let e,t,n;this.assets&&({vision:e,fileset:t,models:n}=await this.assets()),e||(e=await import(G0).catch(()=>import(X0)),t=await e.FilesetResolver.forVisionTasks(W0).catch(()=>e.FilesetResolver.forVisionTasks(j0)),n=[{modelAssetPath:q0},{modelAssetPath:Y0}]);let{HandLandmarker:i}=e,s=(l,c)=>i.createFromOptions(t,{baseOptions:l.modelAssetBuffer?{modelAssetBuffer:l.modelAssetBuffer.slice(),delegate:c}:{modelAssetPath:l.modelAssetPath,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),o=n.flatMap(l=>[[l,"GPU"],[l,"CPU"]]),a;for(let[l,c]of o)try{this.landmarker=await s(l,c);break}catch(h){a=h}if(!this.landmarker)throw a||new Error("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25")}this.onStatus("camera","\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.running=!0,this.onStatus("running","\u624B\u52BF\u5DF2\u5F00\u542F")}}stop(){this.running=!1,this.stream&&this.stream.getTracks().forEach(e=>e.stop()),this.stream=null,this.video.srcObject=null,this.hand.present=!1,this.current=null,this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),this.onStatus("stopped","\u624B\u52BF\u5DF2\u5173\u95ED")}update(e){if(!this.running||this.video.readyState<2)return this.hand;if(this.video.currentTime===this.lastVideoTime)return this.hand;if(e-this.lastDetect<32)return this.hand;this.lastDetect=e,this.lastVideoTime=this.video.currentTime;let t;try{t=this.landmarker.detectForVideo(this.video,e)}catch{return this.hand}let n=t&&t.landmarks&&t.landmarks[0];if(this.draw(n),!n)return this.hand.present=!1,this.trail.length=0,this.feed(null),this.hand;let i=0,s=0;for(let u of[0,5,9,13,17])i+=n[u].x,s+=n[u].y;i/=5,s/=5;let o=1-i;for(this.hand.present=!0,this.hand.x+=(o-this.hand.x)*.5,this.hand.y+=(s-this.hand.y)*.5,this.hand.tipX=1-n[8].x,this.hand.tipY=n[8].y,this.trail.push({t:e,x:o,y:s});this.trail.length&&e-this.trail[0].t>250;)this.trail.shift();let a=this.trail[0],l=(e-a.t)/1e3,c=o-a.x,h=s-a.y,d=l>.05?c/l:0;return this.hand.speed=l>.05?Math.hypot(c,h)/l:0,Math.abs(d)>1.3&&Math.abs(c)>.16&&Math.abs(c)>Math.abs(h)*1.4&&e-this.lastSwipe>450&&(this.lastSwipe=e,this.hand.swipe={dir:Math.sign(d),v:d,t:e},this.trail.length=0),this.hand.speed<1.1&&this.feed(Z0(n,this.sensitivity,this.current)),this.hand.gesture=this.current,this.hand}feed(e){if(e===this.raw?this.rawCount++:(this.raw=e,this.rawCount=1),this.rawCount===this.stableFrames&&e!==this.current){let t=this.current;this.current=e,e&&this.onGesture(e,t)}e===null&&this.rawCount>=this.stableFrames&&(this.current=null)}draw(e){let t=this.overlay,n=this.ctx,i=this.video.videoWidth||640,s=this.video.videoHeight||480;if(t.width!==i&&(t.width=i,t.height=s),n.clearRect(0,0,i,s),!!e){n.lineWidth=3,n.strokeStyle=this.color,n.globalAlpha=.85,n.beginPath();for(let[o,a]of $0)n.moveTo(e[o].x*i,e[o].y*s),n.lineTo(e[a].x*i,e[a].y*s);n.stroke(),n.fillStyle="#fff";for(let o of e)n.beginPath(),n.arc(o.x*i,o.y*s,3.5,0,7),n.fill();n.globalAlpha=1}}},ni=(r,e)=>Math.hypot(r.x-e.x,r.y-e.y,(r.z-e.z)*.5);function Z0(r,e=1,t=null){let n=r[0],i=ni(n,r[9])||.001,s=(v,m)=>ni(r[v],n)>ni(r[m],n)*1.12,o=(v,m)=>ni(r[v],n)<ni(r[m],n)*1.25,a=s(8,6),l=s(12,10),c=s(16,14),h=s(20,18),d=a+l+c+h,u=ni(r[4],r[8])/i,p=(t==="pinch"?.42:.3)*e,f=ni(r[8],n)>ni(r[5],n)*1.1;if(u<p&&f&&(l||c||h||d<=1))return"pinch";if(d>=4)return"open";if(d===0||o(8,5)&&o(12,9)&&o(16,13)&&o(20,17)){let v=ni(r[4],r[5])/i>.6*Math.min(1.2,e),m=r[4].y<r[3].y&&r[3].y<r[2].y&&r[4].y<r[5].y-i*.35;return v&&m?"thumb":"fist"}return a&&l&&!c&&!h?"victory":a&&!l&&!c&&!h?"point":d===3&&t==="open"?"open":null}function hp({scene:r,cfg:e,doAction:t,toast:n,onChange:i=()=>{},assets:s}){let o=u=>document.querySelector(u),a=null,l=null;function c(){return a||(a=new To({video:o("#video"),overlay:o("#cam-overlay"),assets:s,onGesture:u=>{let p=e["g"+u[0].toUpperCase()+u.slice(1)]||"none",f=Hs[u];o("#cam-label").textContent=`${f.icon} ${f.name}`,p!=="none"&&(t(p),n(`${f.icon} ${f.name} \xB7 ${wo[p].replace(/ \/ .*/,"")}`,{low:!0,ms:1200}))},onStatus:(u,p)=>{o("#cam-label").textContent=p,(u==="loading"||u==="camera")&&n(p,{low:!0,ms:8e3}),i()}}),a)}async function h(u){let p=c();if(p.color=e.textColor,p.sensitivity=e.sensitivity,!(u??!p.running)){p.stop(),o("#cam").classList.add("hidden"),o("#hand-cursor").classList.remove("on"),i();return}if(!window.isSecureContext){n("\u624B\u52BF\u9700\u8981 HTTPS \u624D\u80FD\u4F7F\u7528\u6444\u50CF\u5934",{low:!0,ms:3e3});return}try{o("#cam").classList.toggle("hidden",!e.showPreview),await p.start(),n("\u{1F590} \u624B\u52BF\u5DF2\u5F00\u542F\uFF0C\u5F20\u5F00\u624B\u638C\u8BD5\u8BD5",{low:!0,ms:2200})}catch(v){console.warn(v),o("#cam").classList.add("hidden");let m=v&&(v.name==="NotAllowedError"||v.name==="SecurityError");n(m?"\u6CA1\u6709\u6444\u50CF\u5934\u6743\u9650\uFF0C\u53EF\u4EE5\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u91CC\u5141\u8BB8":"\u624B\u52BF\u542F\u52A8\u5931\u8D25\uFF1A"+(v.message||v.name||v),{low:!0,ms:3500})}i()}function d(u,p){let f=a&&a.running?a.update(u):null,v=o("#hand-cursor");if(!f||!f.present){r.rotTarget*=Math.pow(.05,p),v.classList.remove("on"),a&&a.running&&l!=="none"&&(o("#cam-label").textContent="\u628A\u624B\u653E\u5230\u955C\u5934\u524D",l="none");return}if(l=f.gesture,f.swipe&&r.focusIdx<0&&(e.waveSpin??1)>0){let y=f.swipe;f.swipe=null;let _=e.waveSpin??1,M=Math.min(2.4,Math.abs(y.v))/1.3;r.spinKick(y.dir*M*5.5*_),v.classList.remove("swipe"),v.offsetWidth,v.classList.add("swipe"),o("#cam-label").textContent=y.dir>0?"\u{1F44B} \u5411\u53F3\u7529":"\u{1F44B} \u5411\u5DE6\u7529"}else f.swipe&&(f.swipe=null);let m=f.gesture==="point"||f.gesture==="pinch",g=m?f.tipX:f.x,x=m?f.tipY:f.y;if(v.classList.add("on"),v.classList.toggle("pinch",f.gesture==="pinch"),v.style.transform=`translate(${g*innerWidth}px, ${x*innerHeight}px)`,r.focusIdx<0&&e.handRotate>0){let y=f.x-.5,_=Math.abs(y)<.08?0:(y-Math.sign(y)*.08)/.42;r.rotTarget+=(_*2.2*e.handRotate-r.rotTarget)*Math.min(1,p*5),r.tiltTarget=Math.max(-.25,Math.min(.6,.08+(f.y-.5)*.8*e.handRotate))}else r.rotTarget*=Math.pow(.05,p)}return{toggle:h,update:d,get running(){return!!(a&&a.running)},get controller(){return a}}}function up(r,e,{onToggle:t,onChange:n,onPointerDown:i,onPick:s,onFocusedTap:o,onLongPress:a}={}){let l=new Map,c=null,h=null,d=0,u=0,p=!1,f=()=>{clearTimeout(u),u=0};e.addEventListener("contextmenu",g=>g.preventDefault()),e.addEventListener("selectstart",g=>g.preventDefault()),e.addEventListener("pointerdown",g=>{if(e.setPointerCapture(g.pointerId),l.set(g.pointerId,{x:g.clientX,y:g.clientY}),l.size===1){if(c={x:g.clientX,y:g.clientY,t:performance.now(),moved:0},p=!1,a){let x=g.clientX,y=g.clientY;u=setTimeout(()=>{u=0,c&&c.moved<12&&(p=!0,a(x,y))},550)}}else f();if(l.size===2){let[x,y]=[...l.values()];h={d:Math.hypot(x.x-y.x,x.y-y.y),zoom:r.zoom},c=null}i&&i(g)}),e.addEventListener("pointermove",g=>{if(!l.has(g.pointerId))return;if(l.set(g.pointerId,{x:g.clientX,y:g.clientY}),l.size===2&&h){let[_,M]=[...l.values()],b=Math.hypot(_.x-M.x,_.y-M.y);r.zoom=Math.max(.45,Math.min(1.9,h.zoom*h.d/b));return}if(!c)return;let x=g.clientX-c.x,y=g.clientY-c.y;c.x=g.clientX,c.y=g.clientY,c.moved+=Math.abs(x)+Math.abs(y),c.moved>12&&f(),!p&&(r.group.rotation.y+=x*.006,r.rotVel=x*.35,r.tiltTarget=Math.max(-.3,Math.min(.75,r.tiltTarget+y*.003)))});let v=g=>{if(l.delete(g.pointerId),f(),p){c=null,l.size===0&&(p=!1);return}l.size<2&&(h=null),c&&l.size===0&&(performance.now()-c.t<350&&c.moved<10&&m(g.clientX,g.clientY),c=null)};e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v),e.addEventListener("wheel",g=>{g.preventDefault(),r.zoom=Math.max(.45,Math.min(1.9,r.zoom*(1+g.deltaY*.0012)))},{passive:!1});function m(g,x){let y=performance.now(),_=g/innerWidth*2-1,M=-(x/innerHeight)*2+1,b=r.pickPhoto(_,M);b>=0?(b===r.focusIdx?o?o(b):r.unfocus():r.focus(b),d=0):r.focusIdx<0&&s&&s(_,M)?d=0:r.focusIdx>=0?(r.unfocus(),d=0):y-d<320?(t&&t(),d=0):d=y,n&&n()}}var K0={comet:["dolly",6.5],grow:["crane",7],countdown:["orbit",6],heart:["dolly",7],trail:["orbit",9.5],fireworks:["swoop",7.5],vortex:["swoop",7],nebula:["dolly",4],ribbon:["crane",8.5]},Ei=null;function J0(){let r=document.getElementById("intro-layer");return r||(r=document.createElement("div"),r.id="intro-layer",document.body.appendChild(r)),r}function bh(){Ei&&Ei.cancel()}function Eo(){return!!Ei}function Sh(){let r=document.getElementById("greeting");r&&(r.classList.remove("reveal","reveal-fade"),r.classList.add("pre"))}function Mh(r){let e=document.getElementById("greeting");e&&(e.classList.remove("pre","reveal","reveal-fade"),e.offsetWidth,e.classList.add(r.titleAnim?"reveal":"reveal-fade"))}async function dp(r,e,t={}){Ei&&Ei.cancel();let n=e.intro||"comet",i=Math.max(.3,e.introSpeed||1),s=!1,o=new Set,a=J0();a.innerHTML="",a.className="";let l=_=>new Promise(M=>{if(s)return M();let b=setTimeout(()=>{o.delete(b),M()},_/i*1e3);o.add(b),o.add({res:M})}),c={cancel(){if(!s){s=!0;for(let _ of o)_.res?_.res():clearTimeout(_);o.clear()}}};Ei=c,document.querySelectorAll(".intro-code").forEach(_=>_.remove()),r.endIntro(),r.setState("tree"),jd(e.introSfx!==!1,e.sfxVolume??.8);let h=K0[n],d=!h||e.introCamera==="none"?null:e.introCamera&&e.introCamera!=="auto"?e.introCamera:h[0];r.camShot(d,h?h[1]/i:0),Sh(),r.group.visible=!0;let u=(_,M)=>{let b=document.createElement("div");return b.className="intro-text "+(M||""),b.innerHTML=_,a.appendChild(b),requestAnimationFrame(()=>b.classList.add("in")),b},p=_=>String(_).replace(/[&<>"']/g,M=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[M]),f=null,v=()=>{let _=document.createElement("pre");return _.className="intro-code",_.innerHTML='<div class="ic-tab">merry.js</div><div class="ic-body"></div>',document.body.appendChild(_),requestAnimationFrame(()=>_.classList.add("in")),{el:_,body:_.querySelector(".ic-body"),n:0}},m=_=>p(_).replace(/(\/\/.*)$/,'<i class="c">$1</i>').replace(/(&quot;.*?&quot;)/g,'<i class="s">$1</i>').replace(/\b(const|await|new|for|of)\b/g,'<i class="k">$1</i>').replace(/\.(\w+)\(/g,'.<i class="f">$1</i>('),g=async(_,M=55)=>{if(!f||s)return;let b=document.createElement("div");b.className="ic-line typing",b.innerHTML=`<b>${++f.n}</b><span></span>`,f.body.appendChild(b);let L=b.querySelector("span");for(let T=1;T<=_.length&&!s;T++)L.textContent=_.slice(0,T),await new Promise(N=>setTimeout(N,1e3/M/i));L.innerHTML=m(_),b.classList.remove("typing")},x=async _=>{for(let M of _)await g(M)},y=async(_,M=0)=>{r.release(_/i),await l(_+M)};try{if(n==="none"){Mh({...e,titleAnim:!1});return}if(r.beginIntro(n),n==="comet")r.starAppear=0,gh(1.6),await l(.5),Si(4.5),setTimeout(()=>!s&&r.starPop(),600/i),await y(4.6,-.6),s||r.sweepRing(),await l(.9);else if(n==="grow")r.starAppear=1,r.starDrop=22,await l(.3),ti(1.3/i,!1,.35),s||await r.dropStar(1.3/i),Si(4.5),s||r.firework(0,r.baseY+r.H+.2+r.group.position.y,0,e.star),await y(4.4,-.5),s||r.sweepRing(),await l(.8);else if(n==="countdown"){r.starAppear=0,r.rotScale=.3,a.className="dim";for(let _ of[3,2,1]){if(s)break;let M=u(String(_),"count");Kd(_===1),await l(1),M.classList.add("out"),setTimeout(()=>M.remove(),600)}a.className="",r.rotScale=1,setTimeout(()=>!s&&r.starPop(),900/i),r.release(1.6/i),await l(1.1),s||r.fireworksShow(7,.32/i),await l(1.2)}else if(n==="heart"){r.starAppear=0,r.rotScale=0;let _=e.toName?p(e.toName):"For You",M=u(`<span class="heart-to">${_}</span>`,"heart");Gr(2.5,12,.04),await l(3.4),M.classList.add("out"),r.rotScale=1,Si(3.5),setTimeout(()=>!s&&r.starPop(),1800/i),await y(3.2,-.4),setTimeout(()=>M.remove(),800)}else if(n==="trail"){r.starAppear=0,r.rotScale=.35;let _=e.toName?e.toName:"\u4F60";e.introCode&&(f=v());let M=x([`// \u5723\u8BDE\u5FEB\u4E50 \xB7 \u7ED9${_}`,"const tree = new Pine();","const light = gift.open();","await light.spiral(tree);"]);await l(.6),s||await r.lightTrail(3.4/i,e.ribbon||e.star),await M,s||r.fadeInParticles(.9/i);let b=x(["const dust = light.scatter();","await tree.growFrom(dust);"]);await l(.5),setTimeout(()=>!s&&r.starPop(),3300/i),Si(4),await y(3.8,-.3),await b,s||r.sweepRing(),r.rotScale=1,await x(["tree.top = new Star();",`write("Merry Christmas, ${_}");`]),await l(.4)}else if(n==="fireworks"){r.starAppear=0,r.rotScale=.25,a.className="dim";let _=r.burstCenters(),M=["#ff5a7a","#ffd36b","#7fd8ff","#b48cff","#9dff9a"],b=!0;for(let L=0;L<_.length&&!s;L++)r.rocket(_[L],M[L%M.length],.85/i).then(()=>{b&&!s&&(b=!1,r.fadeInParticles(1.6/i))}),await l(.42);if(await l(1),a.className="",r.rotScale=1,await y(3,-.6),!s){let L=new r.star.position.constructor(0,r.baseY+r.H+.5,0);await r.rocket(L.clone().setY(L.y+1.5),e.star,.7/i),r.starPop(),r.sweepRing(),r.fireworksShow(4,.25/i)}await l(.8)}else if(n==="vortex"){r.starAppear=0,r.rotScale=.6,gh(2.6/i);let _=r.tween(2.6/i,M=>{r.rotScale=.6+7*M*M});await l(2.2),r.bloomKick=.9,ti(2,!0,.4),Si(3.5),setTimeout(()=>!s&&r.starPop(),2600/i),r.release(3.4/i),await _,r.tween(2.4/i,M=>{r.rotScale=7.6-6.6*(1-Math.pow(1-M,3))}),await l(3),s||(r.sweepRing(),r.firework(0,r.baseY+r.H+.3+r.group.position.y,0,e.star,380)),await l(.8)}else if(n==="ribbon"){r.starAppear=0,r.rotScale=.15,r.fadeInParticles(4.5/i),await l(.4);let _=r.lightTrail(5/i,e.ribbon||e.star,!0);r.release(5.2/i),Si(6),await _,s||(r.starPop(),r.starFlare()),r.rotScale=1,await l(1.6),s||r.sweepRing(),await l(.5)}else Si(3.5),r.starAppear=0,await l(.4),setTimeout(()=>!s&&r.starPop(),1500/i),await y(2.8,-.3);Mh(e),s||setTimeout(Qd,300);for(let _=0;_<60&&r.mix>.001&&!s;_++)await l(.1*i)}finally{let _=Ei!==c;if(s&&!_&&(a.innerHTML="",a.className="",Mh({...e,titleAnim:!1})),f){let M=f.el,b=s?0:innerWidth<700?1200:4500;setTimeout(()=>M.classList.add("out"),b),setTimeout(()=>M.remove(),b+900)}_||(s&&r.camShot(null),r.endIntro(),r.rotScale=1,Ei=null),t.onFinish&&!_&&t.onFinish()}}var Q0=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ao=Math.PI*2,wh=r=>r<0?0:r>1?1:r,pn=class{constructor(e=180,t=12,n=0){this.k=e,this.c=t,this.x=n,this.v=0,this.target=n}step(e){let t=Math.ceil(e/.004166666666666667),n=e/t;for(let i=0;i<t;i++)this.v+=(this.k*(this.target-this.x)-this.c*this.v)*n,this.x+=this.v*n;return this.x}};function pp(r,e,t,n){n=Math.min(n,r/2-.01,e/2-.01,t/2-.01);let i=new Ft,s=-r/2+n,o=-e/2+n,a=r-2*n,l=e-2*n;i.moveTo(s,o),i.lineTo(s+a,o),i.lineTo(s+a,o+l),i.lineTo(s,o+l),i.lineTo(s,o);let c=new Tn(i,{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:5,curveSegments:4,steps:1});c.translate(0,0,-(t-2*n)/2);let h=c.attributes.position,d=c.attributes.normal,u=new Float32Array(h.count*2);for(let p=0;p<h.count;p++){let f=Math.abs(d.getX(p)),v=Math.abs(d.getY(p)),m=f>.6?h.getZ(p):h.getX(p),g=v>.6?h.getZ(p):h.getY(p);u[p*2]=m*.45+.5,u[p*2+1]=g*.45+.5}return c.setAttribute("uv",new Ye(u,2)),c.computeVertexNormals(),c}function fp(r,e,t,n,i=s=>1){let s=[],o=[],a=[],l=[],c=new S,h=new S,d=new S;for(let p=0;p<=t;p++){let f=p/t,v=r.getPointAt(f);r.getTangentAt(f,c),n(f,h,v,c),h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(c,h).normalize();let m=e*i(f)/2;if(s.push(v.x-h.x*m,v.y-h.y*m,v.z-h.z*m,v.x+h.x*m,v.y+h.y*m,v.z+h.z*m),o.push(d.x,d.y,d.z,d.x,d.y,d.z),a.push(0,f,1,f),p<t){let g=p*2;l.push(g,g+1,g+2,g+1,g+3,g+2)}}let u=new $e;return u.setAttribute("position",new De(s,3)),u.setAttribute("normal",new De(o,3)),u.setAttribute("uv",new De(a,2)),u.setIndex(l),u}function eg(r,e,t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle=r,i.fillRect(0,0,512,512);for(let a=0;a<5e3;a++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.04})`,i.fillRect(Math.random()*512,Math.random()*512,2,2);i.fillStyle=e,i.strokeStyle=e;let s=(a,l,c)=>{i.beginPath();for(let h=0;h<10;h++){let d=h%2?c*.42:c,u=-Math.PI/2+h*Math.PI/5;i.lineTo(a+Math.cos(u)*d,l+Math.sin(u)*d)}i.closePath(),i.fill()};if(i.globalAlpha=.85,t==="stars")for(let a=0;a<8;a++)for(let l=0;l<8;l++)s(l*64+a%2*32+16,a*64+32,9+(l*7+a*3)%3*2);else if(t==="dots")for(let a=0;a<10;a++)for(let l=0;l<10;l++)i.beginPath(),i.arc(l*51.2+a%2*25.6,a*51.2+25,8,0,Ao),i.fill();else if(t==="stripes"){i.lineWidth=22;for(let a=-512;a<1024;a+=72)i.beginPath(),i.moveTo(a,0),i.lineTo(a+512,512),i.stroke()}else if(t==="snow"){i.lineWidth=3,i.lineCap="round";for(let a=0;a<18;a++){let l=a*137%512,c=a*211%512,h=14+a%3*6;for(let d=0;d<6;d++){let u=d*Math.PI/3;i.beginPath(),i.moveTo(l,c),i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),i.stroke(),i.beginPath(),i.moveTo(l+Math.cos(u)*h*.6,c+Math.sin(u)*h*.6),i.lineTo(l+Math.cos(u+.5)*h*.85,c+Math.sin(u+.5)*h*.85),i.stroke()}}}i.globalAlpha=1;let o=new It(n);return o.colorSpace=pt,o.wrapS=o.wrapT=ki,o.anisotropy=8,o}function tg(){let r=document.createElement("canvas");r.width=64,r.height=4;let e=r.getContext("2d"),t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"#bbb"),t.addColorStop(.08,"#fff"),t.addColorStop(.5,"#eee"),t.addColorStop(.92,"#fff"),t.addColorStop(1,"#bbb"),e.fillStyle=t,e.fillRect(0,0,64,4);let n=new It(r);return n.colorSpace=pt,n}function ng(r,e){let t=document.createElement("canvas");t.width=360,t.height=220;let n=t.getContext("2d");n.fillStyle="#fbf4e4",n.beginPath(),n.moveTo(60,10),n.lineTo(350,10),n.lineTo(350,210),n.lineTo(60,210),n.lineTo(10,110),n.closePath(),n.fill(),n.strokeStyle="rgba(160,120,70,.5)",n.lineWidth=3,n.setLineDash([8,6]),n.beginPath(),n.moveTo(66,22),n.lineTo(338,22),n.lineTo(338,198),n.lineTo(66,198),n.lineTo(24,110),n.closePath(),n.stroke(),n.setLineDash([]),n.fillStyle="#c9b89a",n.beginPath(),n.arc(46,110,10,0,Ao),n.fill(),n.fillStyle="#5a2a1a",n.textAlign="center",n.textBaseline="middle";let i=(o,a,l)=>{let c=a;do n.font=`${c}px 'Dancing Script', 'Kaiti SC', 'STKaiti', 'KaiTi', cursive`,c-=2;while(n.measureText(o).width>250&&c>14);n.fillText(o,205,l)};i(`To ${r}`,54,e?90:110),e&&(n.globalAlpha=.7,i(`From ${e}`,34,155),n.globalAlpha=1);let s=new It(t);return s.colorSpace=pt,s}function Th(){let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new It(r)}function ig(){let r=document.createElement("canvas");r.width=64,r.height=256;let e=r.getContext("2d"),t=e.createLinearGradient(0,256,0,0);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,256),e.globalCompositeOperation="destination-in";let n=e.createLinearGradient(0,0,64,0);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.5,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,256),new It(r)}var mp={cube:[2,1.7,2],tall:[1.6,2.3,1.6],wide:[2.6,1.25,1.9]};function Eh(r,e={}){return new Promise(t=>{let n=Math.max(1,Math.round(r.giftTaps||1)),i=0,s=document.createElement("div");s.id="gift",s.style.setProperty("--rib",r.giftRibbon);let o=r.toName?`${Q0(r.toName)}\uFF0C`:"";s.innerHTML=`
      <div class="gift-sky"></div>
      <canvas class="gift-canvas" aria-label="\u793C\u7269\u76D2\uFF0C\u8F7B\u70B9\u62C6\u5F00" role="button" tabindex="0"></canvas>
      <div class="gift-head">
        <p class="gift-kicker">Merry Christmas</p>
        <h2>${o}\u4F60\u6709\u4E00\u4EFD\u5723\u8BDE\u793C\u7269</h2>
      </div>
      <p class="gift-hint">\u8F7B\u70B9\u793C\u7269\u62C6\u5F00${n>1?` \xB7 \u8FD8\u8981 <b>${n}</b> \u4E0B`:""}</p>
      <div class="gift-flash"></div>
      ${e.preview?'<button class="gift-skip">\u8DF3\u8FC7\u9884\u89C8</button>':""}`,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("show"));let a=s.querySelector(".gift-canvas"),l=s.querySelector(".gift-hint"),c;try{c=new Cr({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{a.onclick=()=>{e.onFirstTap?.(),s.classList.add("gone"),setTimeout(()=>s.remove(),900),t()};return}c.setPixelRatio(Math.min(2,devicePixelRatio||1)),c.outputColorSpace=pt,c.toneMapping=so,c.toneMappingExposure=.9;let h=new Zn,d=new Pt(32,1,.1,100),u=new vi(c);h.environment=u.fromScene(new Fr,.03).texture,u.dispose(),h.add(new eo(16773597,2232344,.6));let p=new Us(16773336,2.2);p.position.set(3,6,5),h.add(p);let f=new Us(10470655,1.4);f.position.set(-5,3,-4),h.add(f);let v=new _i(new re(r.giftRibbon),0,8,1.5);h.add(v);let[m,g,x]=mp[r.giftShape]||mp.cube,y=.34,_=.07,M=new re(r.giftColor),b=new re(r.giftRibbon),L="#"+b.clone().lerp(new re("#ffffff"),.25).getHexString(),T=eg("#"+M.getHexString(),L,r.giftPattern||"stars"),N=new Xi({map:T,color:13684944,roughness:.62,metalness:0,sheen:.5,sheenColor:M.clone().lerp(new re("#fff"),.35),sheenRoughness:.6,clearcoat:.2,clearcoatRoughness:.5,envMapIntensity:.55}),F=tg(),k=new Xi({color:b,map:F,roughness:.3,metalness:.55,sheen:1,sheenColor:b,sheenRoughness:.35,clearcoat:.5,envMapIntensity:.9,side:En}),V=new ot;h.add(V);let q=new ot;V.add(q);let G=new be(pp(m,g,x,.09),N);G.position.y=g/2,q.add(G);let ee=new be(new ht(.34,g+.01,x+.014),k);ee.position.y=g/2;let se=new be(new ht(m+.014,g+.01,.34),k);se.position.y=g/2,q.add(ee,se);let le=new wt({color:b.clone().lerp(new re("#fff"),.5),transparent:!0,opacity:0,blending:_t,depthWrite:!1}),ae=new be(new ht(m+.05,.06,x+.05),le);ae.position.y=g-.02,q.add(ae);let ge=new ot;ge.position.y=g-.05,q.add(ge);let Ae=new be(pp(m+_*2,y,x+_*2,.07),N);Ae.position.y=y/2;let oe=new be(new ht(.34,y+.012,x+_*2+.014),k);oe.position.y=y/2;let ue=new be(new ht(m+_*2+.014,y+.012,.34),k);ue.position.y=y/2,ge.add(Ae,oe,ue);let ve=new ot;ve.position.y=y+.02,ge.add(ve);let xe=Math.min(m,x)*.5,fe=($,j,ne,_e)=>{let Ce=[[0,0,0],[.25,.12,0],[.62,.34,0],[.98,.36,0],[1.08,.18,0],[.9,.02,0],[.5,.02,0],[.12,.01,0],[0,0,0]].map(([Ee,ke,at])=>new S(Ee*$,ke*j,at)),Pe=new yi(Ce,!1,"catmullrom",.5),Oe=fp(Pe,.3,60,(Ee,ke)=>ke.set(0,Math.sin(Ee*Ao)*.15,1),Ee=>.75+.35*Math.sin(Ee*Math.PI)),Te=new be(Oe,k);return Te.rotation.set(0,ne,_e),Te};ve.add(fe(xe,xe,.35,.18),fe(xe,xe,Math.PI+.35,.18),fe(xe*.78,xe*.85,Math.PI/2+.35,.28),fe(xe*.78,xe*.85,-Math.PI/2+.35,.28));let C=$=>{let j=(m/2+_)*.95,ne=[[0,0,0],[.25,-.01,.18],[.55,-.02,.36],[j*.8,-.03,.5],[j*1.02,-.22,.56],[j*1.08,-.6,.6]].map(([Pe,Oe,Te])=>new S(Pe*$,Oe,Te)),_e=new yi(ne);return new be(fp(_e,.26,40,(Pe,Oe,Te,Ee)=>Oe.set(0,1,0).cross(Ee),Pe=>1-Pe*.15),k)};ve.add(C(1),C(-1));let A=new be(new tn(.17,24,16),k);A.scale.set(1,.75,1.1),A.position.y=.05,ve.add(A);let z=null;if(r.toName||r.fromName){z=new ot,z.position.set(m*.28,y*.5,x/2+_+.02);let $=new be(new Yt(.9,.55),new tt({map:ng(r.toName||"\u4F60",r.fromName),roughness:.8,transparent:!0,side:En}));$.position.set(.05,-.55,.02),$.rotation.z=-.12;let j=new be(new Gt(.008,.008,.32,6),new tt({color:b}));j.position.set(0,-.14,.02),z.add($,j),ge.add(z)}let H=new wt({map:Th(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),U=new be(new Yt(1,1),H);U.rotation.x=-Math.PI/2,U.position.y=.005,h.add(U);let O=new ot;O.position.y=g;let w=new wt({map:ig(),color:b.clone().lerp(new re("#fff"),.5),transparent:!0,opacity:0,blending:_t,depthWrite:!1,side:En});for(let $=0;$<14;$++){let j=new be(new Yt(.5+Math.random()*.4,7),w);j.geometry.translate(0,3.5,0),j.rotation.set((Math.random()-.5)*.9,$/14*Math.PI,(Math.random()-.5)*.9),O.add(j)}O.scale.setScalar(.001),q.add(O);let P=new Kn({map:Th(),color:b.clone().lerp(new re("#fff"),.6),transparent:!0,opacity:0,blending:_t,depthWrite:!1}),D=new xi(P);D.position.y=g,q.add(D);let J=900,B=new Float32Array(J*3),Q=new Float32Array(J*3),R=new Float32Array(J),I=new Float32Array(J*3),Y=new $e;Y.setAttribute("position",new Ye(B,3)),Y.setAttribute("color",new Ye(I,3));let W=new Ts({size:.12,map:Th(),vertexColors:!0,transparent:!0,blending:_t,depthWrite:!1}),K=new Fn(Y,W);K.frustumCulled=!1,h.add(K);let ie=0,ce=b.clone().lerp(new re("#fff"),.3),me=new re("#ffffff"),pe=M.clone().lerp(new re("#fff"),.4),Ne=($,j,ne,_e,Ce)=>{for(let Pe=0;Pe<$;Pe++){let Oe=ie;ie=(ie+1)%J;let Te=Math.random()*Ao,Ee=Math.random()*2-1,ke=Math.sqrt(1-Ee*Ee);B[Oe*3]=j.x+Math.cos(Te)*ne*Math.random(),B[Oe*3+1]=j.y+Math.random()*.2,B[Oe*3+2]=j.z+Math.sin(Te)*ne*Math.random();let at=Ce*(.4+Math.random()*.8);Q[Oe*3]=Math.cos(Te)*ke*at,Q[Oe*3+1]=_e*(.5+Math.random())+Ee*at*.4,Q[Oe*3+2]=Math.sin(Te)*ke*at,R[Oe]=1+Math.random()*1.2;let nt=[ce,me,pe][Math.floor(Math.random()*3)];I[Oe*3]=nt.r,I[Oe*3+1]=nt.g,I[Oe*3+2]=nt.b}},Re=new pn(260,9),Ie=new pn(320,9),de=new pn(200,7),Se=new pn(160,5),Le=new pn(160,5),He=new pn(60,2.2),ye=new pn(90,11),we=new pn(90,11),We=new pn(40,9,-.55),Qe=new pn(30,10),X=0,mt=0,on=0,et=0,ln=!1,Ht=!1,Kt=0,Hn=0,ri=0,Yi=-28,$i=()=>{let $=s.clientWidth||innerWidth,j=s.clientHeight||innerHeight;c.setSize($,j,!1),d.aspect=$/j;let ne=Math.max(m,x)*.95,_e=Math.tan(Jn.degToRad(d.fov/2)),Ce=d.aspect>1.05,Pe=Math.max(ne/(_e*d.aspect),(g+1.2)/_e*(Ce?.98:.72));d.position.set(0,Pe*.32,Pe),d.lookAt(0,g*(Ce?.86:.62),0),d.updateProjectionMatrix(),Xr=d.position.clone()},Xr;$i(),addEventListener("resize",$i);let Nt=null,jr=$=>{let j=a.getBoundingClientRect();return{x:($.clientX-j.left)/j.width*2-1,y:-(($.clientY-j.top)/j.height)*2+1}};a.addEventListener("pointerdown",$=>{Ht||(Nt={x:$.clientX,y:$.clientY,moved:0,t:performance.now()},ln=!0,Re.target=-.16-et*.06,de.v+=(Math.random()-.5)*2,a.setPointerCapture?.($.pointerId))}),a.addEventListener("pointermove",$=>{let j=jr($);if(!Nt){ye.target=-j.y*.12,we.target=-j.x*.1;return}let ne=$.clientX-Nt.x;Nt.moved+=Math.abs($.movementX||0)+Math.abs($.movementY||0),Math.abs(ne)>6&&(on=ne*.012,We.x+=($.movementX||0)*.012,We.target=We.x)});let Ws=()=>{if(!Nt)return;let $=Nt.moved<14;Nt=null,ln=!1,Re.target=0,$?Yr():Re.v+=2};a.addEventListener("pointerup",Ws),a.addEventListener("pointercancel",()=>{Nt=null,ln=!1,Re.target=0}),a.addEventListener("pointerleave",()=>{ye.target=0,we.target=0}),a.addEventListener("keydown",$=>{($.key==="Enter"||$.key===" ")&&($.preventDefault(),Yr())});function Yr(){if(Ht)return;i===0&&e.onFirstTap&&e.onFirstTap(),i++,et=i/n,Hn=0;let $=i>=n;if(Re.v+=7+et*4,mt=4.2+et*2.2,Ie.v+=3.5+et*3,de.v+=(i%2?1:-1)*(5+et*6),Se.v+=(Math.random()-.5)*14,Le.v+=(i%2?1:-1)*12,He.v+=(Math.random()<.5?-1:1)*6,we.v+=(i%2?1:-1)*3.5,We.v+=(i%2?1:-1)*2.5,Qe.target=et*.85,Ne(30+i*14,new S(0,g*.7,0),Math.max(m,x)*.7,2.5,3+et*2),Wd(1+i*.12),navigator.vibrate)try{navigator.vibrate($?[20,30,40]:15)}catch{}l.classList.remove("bump"),l.offsetWidth,l.classList.add("bump");let j=n-i;$?Zi():l.innerHTML=j===1?"\u6700\u540E\u4E00\u4E0B\uFF01":`\u8FD8\u8981 <b>${j}</b> \u4E0B`}function Zi(){Ht=!0,Kt=0,l.innerHTML="&nbsp;",s.classList.add("opening")}let $r=!1,Ri=()=>{$r||($r=!0,s.classList.add("gone"),t(),setTimeout(()=>{cancelAnimationFrame(E),removeEventListener("resize",$i),h.traverse($=>{$.geometry?.dispose(),$.material&&($.material.map?.dispose(),$.material.dispose())}),c.dispose(),c.forceContextLoss?.(),s.remove()},950))},Zr=s.querySelector(".gift-skip");Zr&&(Zr.onclick=$=>{$.stopPropagation(),Ht||(Ht=!0,Ri())});let Kr=performance.now(),E,Z=new S;function te($){let j=($-Kr)/1e3,ne=Math.min(.033,j);Kr=$,ri+=ne,Hn+=ne,(!Ht||Kt<.25)&&(mt+=Yi*ne,X+=mt*ne,X<0&&(mt<-2.5&&(Re.v+=mt*.55,Ie.v+=mt*-.25,Se.v+=mt*.6,mt<-4&&qd()),X=0,mt=Math.abs(mt)>2.5?-mt*.28:0));let _e=Math.sin(ri*2.1)*.012;!Ht&&!ln&&Hn>3.2&&X===0&&(Hn=0,mt=2.4,Re.v+=4,Ie.v+=2,Le.v+=6,He.v+=3),Re.step(ne),Ie.step(ne),de.step(ne),Se.step(ne),Le.step(ne),He.step(ne),ye.step(ne),we.step(ne),We.step(ne),Qe.step(ne),Nt||(on*=Math.pow(.05,ne),We.target+=on*ne*8),Ht||(We.target+=ne*.12);let Ce=Math.max(-.45,Math.min(.5,Re.x+_e));q.scale.set(1-Ce*.55,1+Ce,1-Ce*.55);let Pe=ln?.01+et*.025:0;V.position.set((Math.random()-.5)*Pe,X+Math.sin(ri*1.3)*.03,(Math.random()-.5)*Pe),V.rotation.set(ye.x,We.x,we.x*.35+(ln?(Math.random()-.5)*Pe*3:0)),ge.position.y=g-.05+Math.max(-.02,Ie.x*.12),ge.rotation.z=de.x*.03,ge.rotation.x=de.x*.015,ve.rotation.x=Se.x*.04,ve.rotation.z=Le.x*.04,ve.scale.setScalar(1+Math.max(-.2,-Re.x*.15)),z&&(z.rotation.z=Math.sin(ri*1.4)*.08+He.x*.06);let Oe=wh(Qe.x)*(.75+.25*Math.sin(ri*9));if(le.opacity=Oe,v.position.set(0,g+.2+X,0),v.intensity=Oe*6,U.scale.set(Math.max(m,x)*1.9*(1-X*.12),Math.max(m,x)*1.9*(1-X*.12),1),H.opacity=.55/(1+X*.6),Ht)if(Kt+=Math.min(.1,j),Kt<.28)Re.target=-.3,Qe.target=1.2,V.position.x+=(Math.random()-.5)*.05;else{if(!ge.userData.flying&&(ge.userData.flying=!0,ge.userData.v=new S(-1.2,10.5,2.2),ge.userData.w=new S(-3.2,1.5,2.6),Re.target=0,Re.v+=12,Ne(420,new S(0,g,0),Math.min(m,x)*.4,9,2.6),xt(784),setTimeout(()=>zt(1568,.1,2.2),260),setTimeout(()=>s.classList.add("flash"),650),navigator.vibrate))try{navigator.vibrate([30,40,60])}catch{}let Te=ge.userData;Te.v.y+=Yi*.55*ne,ge.position.addScaledVector(Te.v,ne),ge.rotation.x+=Te.w.x*ne,ge.rotation.y+=Te.w.y*ne,ge.rotation.z+=Te.w.z*ne;let Ee=wh((Kt-.28)/.9);O.scale.setScalar(.001+Ee*1.3),O.rotation.y+=ne*.8,w.opacity=Math.min(1,Ee*2)*(1-wh((Kt-1.3)/.6)),D.scale.setScalar(1+Ee*Ee*22),P.opacity=Math.min(1,Ee*1.6),Kt<1.1&&Ne(8,new S(0,g,0),Math.min(m,x)*.3,7,1.5),Z.copy(Xr).lerp(new S(0,g+1.5,3),Ee*Ee*.55),d.position.copy(Z),d.lookAt(0,g*.62+Ee*1.2,0),Kt>1.35&&Ri()}for(let Te=0;Te<J;Te++){if(R[Te]<=0){B[Te*3+1]=-999;continue}R[Te]-=ne,Q[Te*3+1]-=3.2*ne;let Ee=Math.pow(.35,ne);Q[Te*3]*=Ee,Q[Te*3+2]*=Ee,B[Te*3]+=Q[Te*3]*ne,B[Te*3+1]+=Q[Te*3+1]*ne,B[Te*3+2]+=Q[Te*3+2]*ne}!Ht&&Math.random()<ne*(6+et*25)&&Ne(1,new S(0,g*.4,0),Math.max(m,x)*.9,.6,.6),Y.attributes.position.needsUpdate=!0,Y.attributes.color.needsUpdate=!0,c.render(h,d),E=requestAnimationFrame(te)}E=requestAnimationFrame(te)})}var Zt=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),rg={flip:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',voice:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',prev:'<path d="m15 18-6-6 6-6"/>',next:'<path d="m9 18 6-6-6-6"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>'},rn=r=>`<svg viewBox="0 0 24 24">${rg[r]}</svg>`;function gp(r){let{scene:e,cfg:t}=r,n=document.body,i=document.getElementById("counter");i||(i=document.createElement("div"),i.id="counter",i.innerHTML='<span class="c-label"></span><span class="c-main"><b class="c-num"></b><span class="c-unit"></span></span><span class="c-clock"></span>',(document.getElementById("greeting")||n).appendChild(i));let s="";function o(){if(!t.counterOn||!t.counterDate)return null;let R=new Date(`${t.counterDate}T${t.counterTime||"00:00"}:00`);if(isNaN(R))return null;let I=new Date,Y=R>I,W=Y?I:R,K=Y?R:I,ie=K-W,ce=Math.floor(ie/864e5),me=ie-ce*864e5,pe=Math.floor(me/36e5),Ne=Math.floor(me/6e4)%60,Re=Math.floor(me/1e3)%60,Ie=Se=>String(Se).padStart(2,"0");if(t.counterStyle==="ymd"){let Se=K.getFullYear()-W.getFullYear(),Le=K.getMonth()-W.getMonth(),He=K.getDate()-W.getDate();He<0&&(Le--,He+=new Date(K.getFullYear(),K.getMonth(),0).getDate()),Le<0&&(Se--,Le+=12);let ye=[];return Se&&ye.push(`<b class="c-num">${Se}</b><span class="c-unit">\u5E74</span>`),(Se||Le)&&ye.push(`<b class="c-num">${Le}</b><span class="c-unit">\u4E2A\u6708</span>`),ye.push(`<b class="c-num">${He}</b><span class="c-unit">\u5929</span>`),{html:ye.join(""),clock:"",future:Y}}return{num:ce.toLocaleString("en-US"),unit:t.counterUnit||"\u5929",future:Y,clock:t.counterStyle==="full"?`${Ie(pe)} \u65F6 ${Ie(Ne)} \u5206 ${Ie(Re)} \u79D2`:""}}function a(){let R=o();if(i.classList.toggle("on",!!R),!R)return;i.querySelector(".c-label").textContent=t.counterLabel||"";let I=i.querySelector(".c-main");if(R.html)I.innerHTML!==R.html&&(I.innerHTML=R.html);else{(!I.querySelector(".c-num")||I.children.length!==2)&&(I.innerHTML='<b class="c-num"></b><span class="c-unit"></span>');let Y=I.querySelector(".c-num");Y.textContent!==R.num&&(Y.textContent=R.num,s&&(Y.classList.remove("tick"),Y.offsetWidth,Y.classList.add("tick")),s=R.num),I.querySelector(".c-unit").textContent=R.unit}i.querySelector(".c-clock").textContent=R.clock}a(),setInterval(a,1e3);let l=document.createElement("div");l.id="photo-hud",l.innerHTML=`
    <button data-h="prev" title="\u4E0A\u4E00\u5F20">${rn("prev")}</button>
    <button data-h="flip" class="pill">${rn("flip")}<span>\u7FFB\u9762</span></button>
    <button data-h="voice" class="pill voice">${rn("voice")}<span>\u542C\u8BED\u97F3</span></button>
    <button data-h="next" title="\u4E0B\u4E00\u5F20">${rn("next")}</button>
    ${r.onEditPhoto?`<button data-h="edit" class="pill edit">${rn("edit")}<span>\u80CC\u9762\xB7\u8BED\u97F3</span></button>`:""}
    <button data-h="close" title="\u6536\u8D77">${rn("close")}</button>`,n.appendChild(l);let c=l.querySelector("[data-h=voice]"),h;async function d(R){let I=e.photos[R];if(!I||!I.hasVoice)return;let Y=await r.getVoice("photo:"+I.id);Y&&e.focusIdx===R&&xo(Y,"photo:"+I.id)}function u(){let R=e.focusIdx,I=e.photos[R];if(l.classList.toggle("on",!!I),!I)return;l.querySelector("[data-h=flip] span").textContent=I.flipTarget?"\u7FFB\u56DE\u6B63\u9762":I.hasBack?"\u770B\u80CC\u9762":"\u7FFB\u9762",l.querySelector("[data-h=flip]").classList.toggle("has",I.hasBack&&!I.flipTarget),c.hidden=!I.hasVoice,c.classList.toggle("playing",Fs("photo:"+I.id));let Y=e.photos.length>1;l.querySelector("[data-h=prev]").hidden=l.querySelector("[data-h=next]").hidden=!Y}mh(u);let p=e.onFocusChange;e.onFocusChange=R=>{p&&p(R),clearTimeout(h),Hr(),u(),R>=0&&e.photos[R]&&e.photos[R].hasVoice&&(h=setTimeout(()=>d(R),650)),r.onChange&&r.onChange()},l.addEventListener("click",R=>{let I=R.target.closest("button");if(!I)return;let Y=e.focusIdx;switch(I.dataset.h){case"flip":f();break;case"voice":{let W=e.photos[Y];W&&Fs("photo:"+W.id)?Hr():d(Y);break}case"prev":e.focus(Y-1);break;case"next":e.focus(Y+1);break;case"edit":r.onEditPhoto(Y);break;case"close":e.unfocus();break}u(),r.onChange&&r.onChange()});function f(){let R=e.flipFocused(),I=e.photos[e.focusIdx];kr(.55),R&&I&&!I.hasBack&&!I.toldEmpty&&(I.toldEmpty=!0),u()}function v(R,I,{lock:Y=!1}={}){let W=document.createElement("div");W.className="modal egg-modal "+R,W.innerHTML=I,n.appendChild(W),requestAnimationFrame(()=>requestAnimationFrame(()=>W.classList.add("show")));let K=()=>{Hr(),W.classList.remove("show"),setTimeout(()=>W.remove(),400)};return W.addEventListener("click",ie=>{(ie.target.closest("[data-x]")||!Y&&ie.target===W)&&K()}),{m:W,close:K}}async function m({title:R,text:I,voiceKey:Y,seal:W="\u2661"}){let K=Y?await r.getVoice(Y):null,{m:ie}=v("note",`
      <div class="env-wrap">
        <div class="env">
          <div class="env-back"></div>
          <div class="env-paper">
            <p class="np-title">${Zt(R)}</p>
            ${I?`<p class="np-text">${Zt(I)}</p>`:""}
            ${K?`<button class="np-voice">${rn("voice")}<span>\u542C ta \u8BF4</span></button>`:""}
          </div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
          <div class="env-seal">${W}</div>
        </div>
      </div>
      <button class="egg-x" data-x>${rn("close")}</button>`),ce=ie.querySelector(".np-voice");if(ce){let me=Y,Ne=mh(()=>ce.classList.toggle("playing",Fs(me)));ce.onclick=Re=>{Re.stopPropagation(),Fs(me)?Hr():xo(K,me)},setTimeout(()=>{ie.isConnected&&xo(K,me)},1500),new MutationObserver(()=>{ie.isConnected||Ne()}).observe(n,{childList:!0})}setTimeout(()=>ie.classList.add("opened"),450),xt(880)}function g(R,I){if(t.eggStar&&e.pickStar(R,I))return e.starBurst(),setTimeout(()=>m({title:`\u2728 \u4F60\u53D1\u73B0\u4E86${xh[t.topper]||"\u661F\u661F"}\u7684\u79D8\u5BC6`,text:ap(t),voiceKey:r.hasVoice?.("star")?"star":null,seal:"\u2605"}),650),!0;let Y=e.pickNote(R,I);if(Y>=0){let K=J[Y];return e.noteKick(Y),K&&setTimeout(()=>m({title:K.title||"\u7ED9\u4F60\u7684\u5C0F\u7EB8\u6761",text:K.text,voiceKey:r.hasVoice?.("note:"+K.id)?"note:"+K.id:null}),380),!0}let W=e.pickBaseGift(R,I);if(W>=0){if(zt([523,659,784,1046][W%4],.14,1.4),xt(1318),navigator.vibrate)try{navigator.vibrate(12)}catch{}return!0}if(t.eggBells){let K=e.pickOrnament(R,I);if(K){e.ringOrnament(K);let ie=[523,587,659,784,880,1046,1175,1318];if(zt(ie[K.index%ie.length]*(K.kind==="gift"?.5:1),.16,1.8),navigator.vibrate)try{navigator.vibrate(8)}catch{}return!0}}return!1}function x(R,I){if(!t.eggHearts)return;let Y=["#ff4d6d","#ff8fa3","#ffd36b","#ffffff","#ff6b9a",t.textColor];for(let W=0;W<26;W++){let K=document.createElement("i");K.className="heart-fly",K.textContent=Math.random()<.8?"\u2665":"\u2726",K.style.left=R+"px",K.style.top=I+"px",K.style.color=Y[W%Y.length],K.style.fontSize=14+Math.random()*26+"px",K.style.setProperty("--dx",(Math.random()-.5)*260+"px"),K.style.setProperty("--dy",-(140+Math.random()*320)+"px"),K.style.setProperty("--r",(Math.random()-.5)*80+"deg"),K.style.animationDelay=Math.random()*.25+"s",K.style.animationDuration=1.4+Math.random()*1.2+"s",n.appendChild(K),setTimeout(()=>K.remove(),3e3)}if(t.toName){let W=document.createElement("div");W.className="heart-name",W.textContent=`\u2661 ${t.toName} \u2661`,W.style.left=R+"px",W.style.top=I+"px",n.appendChild(W),setTimeout(()=>W.remove(),2400)}if(xt(1046),navigator.vibrate)try{navigator.vibrate([10,40,10])}catch{}}function y(){let{m:R,close:I}=v("wish",`
      <div class="card wish-card">
        <h2>\u{1F3EE} \u8BB8\u4E2A\u613F\u5427</h2>
        <p class="hint">\u5199\u4E0B\u4F60\u7684\u5FC3\u613F\uFF0C\u70B9\u4EAE\u4E00\u76CF\u706F\uFF0C\u8BA9\u5B83\u98DE\u5411\u661F\u7A7A</p>
        <textarea maxlength="60" placeholder="\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u5E0C\u671B\u2026\u2026"></textarea>
        <button class="btn primary block" data-go>\u70B9\u4EAE\u8BB8\u613F\u706F</button>
        <button class="btn ghost block" data-x>\u53D6\u6D88</button>
      </div>`),Y=R.querySelector("textarea");setTimeout(()=>Y.focus(),300),R.querySelector("[data-go]").onclick=()=>{let W=Y.value.trim()||"\u613F\u671B";I(),_(W)}}function _(R){let I=document.createElement("div");I.className="lantern",I.innerHTML=`<div class="ln-body"><span>${Zt(R.slice(0,16))}</span></div><div class="ln-glow"></div>`,I.style.left=40+Math.random()*20+"%",n.appendChild(I);for(let Y=0;Y<6;Y++){let W=document.createElement("div");W.className="lantern small",W.innerHTML='<div class="ln-body"></div><div class="ln-glow"></div>',W.style.left=8+Math.random()*84+"%",W.style.animationDelay=.6+Math.random()*2.5+"s",W.style.setProperty("--s",.35+Math.random()*.3),n.appendChild(W),setTimeout(()=>W.remove(),12e3)}setTimeout(()=>I.remove(),11e3),xt(659),setTimeout(()=>{e.fireworksShow(3,.4)},3800);{let Y=sp(t);setTimeout(()=>r.toast(Y,3600),4500)}}function M(){let R=String(t.fortunes||"").split(`
`).map(I=>I.trim()).filter(Boolean);return R.length?R:dn(t).fortunes}function b(){let R=M(),I=ye=>{let we="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";return ye<10?we[ye]:ye<20?"\u5341"+(ye%10?we[ye%10]:""):we[Math.floor(ye/10)]+"\u5341"+(ye%10?we[ye%10]:"")},Y=Array.from({length:11},(ye,we)=>`<i style="--x:${(we-5)*9}px;--h:${150+we*37%5*9}px;--r:${(we-5)*1.6}deg;--d:${we%4*.05}s"></i>`).join(""),{m:W}=v("fortune ft",`
      <div class="ft-wrap">
        <p class="ft-tip">\u70B9\u4E00\u4E0B\u5C4F\u5E55\uFF0C\u6447\u52A8\u7B7E\u7B52</p>
        <div class="ft-stage">
          <div class="ft-tube">
            <div class="ft-back"></div>
            <div class="ft-sticks">${Y}</div>
            <div class="ft-front"><span class="ft-band top"></span><b>\u7B7E</b><small>\u65B0\u5E74\u597D\u8FD0</small><span class="ft-band bot"></span></div>
          </div>
          <div class="ft-pick"><span></span></div>
          <div class="ft-dots"><i></i><i></i><i></i></div>
        </div>
        <div class="ft-slip">
          <div class="ft-slip-in">
            <span class="ft-no"></span>
            <p class="ft-text"></p>
            <span class="ft-stamp"></span>
            <small>\u2014 ${Zt(t.fromName?t.fromName+" \u4E3A\u4F60\u6C42\u5F97":"\u65B0\u5E74\u7B7E")} \u2014</small>
          </div>
        </div>
        <div class="ft-btns"><button class="btn" data-again>\u518D\u62BD\u4E00\u652F</button><button class="btn ghost" data-x>\u6536\u4E0B\u4E86</button></div>
      </div>
      <button class="egg-x" data-x>${rn("close")}</button>`,{lock:!0}),K=W.querySelector(".ft-tube"),ie=W.querySelector(".ft-tip"),ce=W.querySelectorAll(".ft-dots i"),me=3,pe=0,Ne=!1,Re=!1,Ie=()=>{for(let ye=0;ye<6;ye++)setTimeout(()=>zt(900+Math.random()*700,.035,.06),ye*55+Math.random()*20)},de=()=>{if(!(Ne||Re)){if(Ne=!0,pe++,ce.forEach((ye,we)=>ye.classList.toggle("on",we<pe)),K.classList.remove("shake"),K.offsetWidth,K.classList.add("shake"),Ie(),navigator.vibrate)try{navigator.vibrate([15,40,15,40,15])}catch{}ie.textContent=pe<me?`\u518D\u6447 ${me-pe} \u4E0B`:"\u6709\u4E00\u652F\u7B7E\u6389\u51FA\u6765\u4E86\uFF01",setTimeout(()=>{Ne=!1,pe>=me&&Se()},560)}},Se=()=>{Re=!0;let ye=1+Math.floor(Math.random()*64);W.querySelector(".ft-no").textContent=`\u7B2C${I(ye)}\u7B7E`,W.querySelector(".ft-text").textContent=R[Math.floor(Math.random()*R.length)],W.querySelector(".ft-stamp").textContent=(we=>we[Math.floor(Math.random()*we.length)])(dn(t).stamps),W.querySelector(".ft-pick span").textContent=`\u7B2C${I(ye)}\u7B7E`,W.classList.add("tilt"),zt(700,.06,.3),setTimeout(()=>{W.classList.add("out"),zt(1046,.1,.8)},450),setTimeout(()=>{W.classList.add("slip"),kr(.5),xt(784),setTimeout(()=>xt(1046),160)},1500)},Le=()=>{W.classList.remove("tilt","out","slip"),pe=0,Re=!1,ce.forEach(ye=>ye.classList.remove("on")),ie.textContent="\u70B9\u4E00\u4E0B\u5C4F\u5E55\uFF0C\u6447\u52A8\u7B7E\u7B52"};W.addEventListener("pointerdown",ye=>{ye.target.closest("button")||W.classList.contains("slip")||de()}),W.querySelector("[data-again]").onclick=ye=>{ye.stopPropagation(),Le()};let He=ye=>{let we=ye.accelerationIncludingGravity;!we||we.x==null||(He.l&&Math.abs(we.x-He.l.x)+Math.abs(we.y-He.l.y)+Math.abs(we.z-He.l.z)>28&&de(),He.l={x:we.x,y:we.y,z:we.z})};addEventListener("devicemotion",He),new MutationObserver((ye,we)=>{W.isConnected||(removeEventListener("devicemotion",He),we.disconnect())}).observe(n,{childList:!0})}let L=(()=>{let R=0,I=`${t.toName}|${t.couponTitle}|${t.coupons}`;for(let Y=0;Y<I.length;Y++)R=R*31+I.charCodeAt(Y)|0;return(R>>>0).toString(36)})();function T(R,I,Y=18,W="\u2665\u2726"){let K=["#ff4d6d","#ffd36b","#ffffff","#ff8fa3",t.textColor];for(let ie=0;ie<Y;ie++){let ce=document.createElement("i");ce.className="heart-fly",ce.textContent=W[Math.floor(Math.random()*W.length)],ce.style.left=R+"px",ce.style.top=I+"px",ce.style.color=K[ie%K.length],ce.style.fontSize=12+Math.random()*20+"px",ce.style.setProperty("--dx",(Math.random()-.5)*240+"px"),ce.style.setProperty("--dy",-(60+Math.random()*220)+"px"),ce.style.setProperty("--r",(Math.random()-.5)*90+"deg"),ce.style.animationDuration=1+Math.random()*.9+"s",n.appendChild(ce),setTimeout(()=>ce.remove(),2200)}}function N(){let R=String(t.coupons||"").split(`
`).map(I=>I.trim()).filter(Boolean);return R.length?R:dn(t).coupons}function F(){let R=N(),I="coupons-used-"+L,Y={};try{Y=JSON.parse(localStorage.getItem(I)||"{}")}catch{}let{m:W}=v("coupons",`
      <div class="cp-wrap">
        <h2 class="cp-title">${Zt(yh(t))}</h2>
        <p class="cp-sub">${t.fromName?`\u7531 ${Zt(t.fromName)} \u65E0\u9650\u671F\u5151\u73B0`:"\u51ED\u5238\u627E\u6211\u5151\u6362\uFF0C\u6C38\u4E45\u6709\u6548"} \xB7 \u70B9\u4E00\u5F20\u4F7F\u7528</p>
        <div class="cp-list">${R.map((ie,ce)=>`
          <button class="cp" data-i="${ce}" style="--d:${ce*.06}s">
            <span class="cp-no">No.${String(ce+1).padStart(3,"0")}</span>
            <b>${Zt(ie)}</b>
            <small>${t.toName?`\u4EC5\u9650 ${Zt(t.toName)} \u4F7F\u7528`:"\u4EC5\u9650\u4F60\u4F7F\u7528"}</small>
            <span class="cp-stamp">\u5DF2\u5151\u6362<em></em></span>
          </button>`).join("")}
        </div>
      </div>
      <button class="egg-x" data-x>${rn("close")}</button>`),K=()=>W.querySelectorAll(".cp").forEach(ie=>{let ce=Y[ie.dataset.i];ie.classList.toggle("used",!!ce),ie.querySelector(".cp-stamp em").textContent=ce||""});K(),setTimeout(()=>W.querySelectorAll(".cp").forEach(ie=>ie.classList.add("shown")),600+R.length*60),W.querySelectorAll(".cp").forEach(ie=>ie.onclick=ce=>{ce.stopPropagation();let me=ie.dataset.i;if(Y[me]){r.toast("\u8FD9\u5F20\u5DF2\u7ECF\u7528\u8FC7\u5566\uFF0C\u622A\u56FE\u7ED9 ta \u770B\u770B\u5427",2200);return}if(!ie.classList.contains("arm")){W.querySelectorAll(".cp.arm").forEach(Re=>Re.classList.remove("arm")),ie.classList.add("arm"),zt(880,.05,.3);return}ie.classList.remove("arm");let pe=new Date;Y[me]=`${pe.getMonth()+1}/${pe.getDate()}`;try{localStorage.setItem(I,JSON.stringify(Y))}catch{}K(),ie.classList.add("stamping"),setTimeout(()=>ie.classList.remove("stamping"),700);let Ne=ie.getBoundingClientRect();if(setTimeout(()=>T(Ne.left+Ne.width/2,Ne.top+Ne.height/2,20),250),xt(784),navigator.vibrate)try{navigator.vibrate([20,60,30])}catch{}r.toast(`\u300C${R[me]}\u300D\u5DF2\u5151\u6362\uFF01\u622A\u56FE\u53D1\u7ED9 ta \u5151\u73B0\u5427 \u{1F4F8}`,3200)})}async function k(){let R=r.hasVoice?.("img:scratch")?await r.getVoice("img:scratch"):null,{m:I}=v("scratch"+(R?" has-img":""),`
      <div class="sc-wrap">
        <p class="sc-title">${Zt(t.scratchTitle||"\u5723\u8BDE\u522E\u522E\u4E50")}</p>
        <div class="sc-card">
          <div class="sc-prize">${R?`<img src="${R}" alt="">`:""}<small>\u{1F389} \u606D\u559C\u4F60\u522E\u4E2D</small><b>${Zt(lp(t))}</b></div>
          <canvas></canvas>
        </div>
        <p class="sc-tip">\u7528\u624B\u6307\u522E\u5F00\u94F6\u8272\u6D82\u5C42</p>
      </div>
      <button class="egg-x" data-x>${rn("close")}</button>`),Y=I.querySelector(".sc-card"),W=I.querySelector("canvas"),K=I.querySelector(".sc-tip"),ie,ce,me,pe=!1,Ne=0,Re=null;setTimeout(()=>{let ye=Y.getBoundingClientRect(),we=Math.min(2,devicePixelRatio||1);ce=W.width=Math.round(ye.width*we),me=W.height=Math.round(ye.height*we),ie=W.getContext("2d",{willReadFrequently:!0});let We=ie.createLinearGradient(0,0,ce,me);We.addColorStop(0,"#c9ccd3"),We.addColorStop(.45,"#f4f5f8"),We.addColorStop(.55,"#b5b8c0"),We.addColorStop(1,"#e3e5ea"),ie.fillStyle=We,ie.fillRect(0,0,ce,me),ie.fillStyle="rgba(120,125,135,.35)";for(let Qe=0;Qe<260;Qe++)ie.fillRect(Math.random()*ce,Math.random()*me,2*we,2*we);ie.fillStyle="rgba(90,95,105,.75)",ie.font=`600 ${Math.round(Math.min(me*.16,ce*.1))}px -apple-system, 'PingFang SC', sans-serif`,ie.textAlign="center",ie.textBaseline="middle",ie.fillText("\u522E \u5F00 \u6709 \u60CA \u559C",ce/2,me/2),ie.globalCompositeOperation="destination-out",ie.lineCap=ie.lineJoin="round",ie.lineWidth=Math.round(me*.2)},60);let de=ye=>{let we=W.getBoundingClientRect();return[(ye.clientX-we.left)*ce/we.width,(ye.clientY-we.top)*me/we.height]},Se=()=>{let ye=ie.getImageData(0,0,ce,me).data,we=0,We=0;for(let Qe=3;Qe<ye.length;Qe+=4*37)We++,ye[Qe]<40&&we++;return we/We},Le=()=>{if(pe)return;pe=!0,W.classList.add("gone"),Y.classList.add("won"),K.textContent=t.scratchTip||"\u622A\u56FE\u53D1\u7ED9 ta \u5151\u5956\u5427 \u{1F4F8}";let ye=Y.getBoundingClientRect();T(ye.left+ye.width/2,ye.top+ye.height/2,34,"\u2665\u2726\u2605"),xt(1046),setTimeout(()=>xt(1318),160),e.fireworksShow(2,.3)};W.addEventListener("pointerdown",ye=>{ye.stopPropagation(),W.setPointerCapture(ye.pointerId),Re=de(ye),He(ye)}),W.addEventListener("pointermove",ye=>{Re&&He(ye)}),W.addEventListener("pointerup",()=>{Re=null,!pe&&Se()>.5&&Le()});function He(ye){if(!ie||pe)return;let we=de(ye);if(ie.beginPath(),ie.moveTo(Re[0],Re[1]),ie.lineTo(we[0],we[1]),ie.stroke(),Re=we,++Ne%6===0&&navigator.vibrate)try{navigator.vibrate(3)}catch{}Ne%25===0&&Se()>.5&&Le()}}function V(){return(t.quiz||[]).filter(R=>R&&R.q&&(R.opts||[]).filter(Boolean).length>=2)}async function q({gate:R=!1}={}){let I=V();if(!I.length)return;let Y=r.hasVoice?.("img:quiz")?await r.getVoice("img:quiz"):null;return new Promise(W=>{let{m:K,close:ie}=v("quiz"+(R?" gate":""),`
        <div class="card qz-card">
          <div class="qz-top"><span class="qz-step"></span><div class="qz-bar"><i></i></div></div>
          <h2 class="qz-q"></h2>
          <div class="qz-opts"></div>
          <p class="qz-msg"></p>
        </div>
        ${R?"":`<button class="egg-x" data-x>${rn("close")}</button>`}`,{lock:R}),ce=K.querySelector(".qz-card"),me=0,pe=0,Ne=()=>{let Ie=I[me];K.querySelector(".qz-step").textContent=`${R?"\u5148\u7B54\u5BF9\u624D\u80FD\u62C6\u793C\u7269 \xB7 ":""}\u7B2C ${me+1} / ${I.length} \u9898`,K.querySelector(".qz-bar i").style.width=`${me/I.length*100}%`,K.querySelector(".qz-q").textContent=Ie.q,K.querySelector(".qz-msg").textContent="";let de=K.querySelector(".qz-opts");de.innerHTML="",Ie.opts.forEach((Se,Le)=>{if(!Se)return;let He=document.createElement("button");He.className="qz-opt",He.innerHTML=`<i>${"ABCD"[Le]}</i><span>${Zt(Se)}</span>`,He.onclick=ye=>{if(ye.stopPropagation(),!ce.classList.contains("busy")){if(Le===(Ie.a||0)){He.classList.add("right"),ce.classList.add("busy"),xt(880+me*60);let we=He.getBoundingClientRect();T(we.left+we.width/2,we.top,10),setTimeout(()=>{ce.classList.remove("busy"),me++,me<I.length?(ce.classList.add("next"),setTimeout(()=>{ce.classList.remove("next"),Ne()},220)):Re()},750)}else if(pe++,He.classList.add("wrong"),He.disabled=!0,ce.classList.remove("shake"),ce.offsetWidth,ce.classList.add("shake"),K.querySelector(".qz-msg").textContent=["\u4E0D\u5BF9\u54E6\uFF0C\u518D\u60F3\u60F3\uFF5E","\u54FC\uFF0C\u8FD9\u90FD\u80FD\u9519\uFF01","\u518D\u7ED9\u4F60\u4E00\u6B21\u673A\u4F1A \u{1F624}","\u8BA4\u771F\u60F3\u60F3\u6211\u4EEC\u7684\u4E8B\uFF01"][Math.min(pe-1,3)],zt(220,.08,.4),navigator.vibrate)try{navigator.vibrate(80)}catch{}}},de.appendChild(He)})},Re=()=>{K.querySelector(".qz-bar i").style.width="100%",ce.innerHTML=`<div class="qz-done"><div class="qz-medal">${pe?"\u{1F497}":"\u{1F4AF}"}</div>
          <h2>${pe?"\u5168\u90E8\u7B54\u5BF9\u5566":"\u6EE1\u5206\uFF01\u4E00\u9898\u90FD\u6CA1\u9519"}</h2>
          <p>${Zt(cp(t))}</p>
          ${Y?`<div class="qz-gift"><img src="${Y}" alt=""><span>\u8F7B\u70B9\u63ED\u5F00</span></div>`:""}
          <button class="btn primary block" data-ok>${R?"\u53BB\u62C6\u793C\u7269 \u{1F381}":"\u6536\u4E0B\u4E86"}</button></div>`;let Ie=ce.getBoundingClientRect();T(Ie.left+Ie.width/2,Ie.top+Ie.height/3,40,"\u2665\u2726\u2605"),xt(1046),setTimeout(()=>xt(1318),180),setTimeout(()=>xt(1568),360),ce.querySelector("[data-ok]").onclick=Se=>{Se.stopPropagation(),ie(),W()};let de=ce.querySelector(".qz-gift");de&&(de.onclick=Se=>{if(Se.stopPropagation(),de.classList.contains("open"))return;de.classList.add("open"),xt(1046);let Le=de.getBoundingClientRect();T(Le.left+Le.width/2,Le.top+Le.height/2,30,"\u2665\u2726\u2605")})};Ne(),R||K.addEventListener("click",Ie=>{(Ie.target===K||Ie.target.closest("[data-x]"))&&W()})})}let G=null,ee=0,se=!1,le=!!r.editor;function ae(){let R=String(t.words||"").split(`
`).map(I=>I.trim()).filter(Boolean);return R.length?R:dn(t).words}function ge(){if(!G||document.hidden||n.querySelector(".egg-modal")||e.focusIdx>=0)return;let R=ae(),I=document.createElement("span");I.className="fw-word",I.textContent=R[Math.floor(Math.random()*R.length)],Math.random()<.5?I.style.left=3+Math.random()*22+"%":I.style.right=3+Math.random()*22+"%",I.style.setProperty("--sway",(Math.random()-.5)*60+"px"),I.style.setProperty("--sz",(.85+Math.random()*.5).toFixed(2)),I.style.animationDuration=9+Math.random()*5+"s",I.onpointerdown=Y=>{if(Y.stopPropagation(),I.classList.contains("pop"))return;let W=I.getBoundingClientRect();I.classList.add("pop"),T(W.left+W.width/2,W.top+W.height/2,12,dn(t).pop),zt(1046+Math.random()*400,.1,.9),setTimeout(()=>I.remove(),500)},I.addEventListener("animationend",()=>I.remove()),G.appendChild(I)}function Ae(){let R=t.eggWords&&le;if(R===se&&(!R||ee)){R&&oe();return}if(se=R,clearInterval(ee),ee=0,!R){G?.remove(),G=null;return}G||(G=document.createElement("div"),G.id="float-words",n.appendChild(G)),oe(),ge()}function oe(){clearInterval(ee),ee=setInterval(ge,2600/Math.max(.3,t.wordsDensity||1))}function ue(R=!0){le=R,Ae()}let ve=!1,xe=0,fe=null;function C(R){let I=R.accelerationIncludingGravity;!I||I.x==null||(fe&&Math.abs(I.x-fe.x)+Math.abs(I.y-fe.y)+Math.abs(I.z-fe.z)>32&&performance.now()-xe>3500&&(xe=performance.now(),z()),fe={x:I.x,y:I.y,z:I.z})}async function A(){if(!(!t.eggShake||ve||typeof DeviceMotionEvent>"u")){ve=!0;try{if(typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",C)}}function z(){if(e.giftRain(innerWidth<600?32:46),setTimeout(()=>e.fireworksShow(3,.3),1800),xt(988),setTimeout(()=>xt(1318),200),navigator.vibrate)try{navigator.vibrate([30,50,30,50,60])}catch{}t.shakeText&&setTimeout(()=>r.toast(t.shakeText,3400),600)}function H(){let R=[];return t.eggWish&&R.push(["wish","\u{1F3EE}","\u8BB8\u613F\u706F","\u5199\u4E0B\u5FC3\u613F\u653E\u98DE\u4E00\u76CF\u706F",y]),t.eggFortune&&R.push(["fortune","\u{1F38B}","\u65B0\u5E74\u7B7E","\u6447\u4E00\u6447\u7B7E\u7B52\u62BD\u4E00\u652F",b]),t.eggCoupon&&R.push(["coupon","\u{1F39F}\uFE0F",yh(t),"\u70B9\u4E00\u5F20\uFF0C\u627E ta \u5151\u73B0",F]),t.eggScratch&&R.push(["scratch","\u{1FA99}",t.scratchTitle||"\u522E\u522E\u4E50","\u522E\u5F00\u6709\u60CA\u559C",k]),t.eggQuiz&&V().length&&!t.quizGate&&R.push(["quiz","\u{1F4AF}","\u9ED8\u5951\u95EE\u7B54",`${V().length} \u9053\u9898\uFF0C\u770B\u770B\u4F60\u591A\u61C2\u6211`,()=>q()]),t.eggShake&&R.push(["shake","\u{1F4F3}","\u793C\u7269\u96E8","\u6447\u4E00\u6447\u624B\u673A\uFF08\u6216\u70B9\u8FD9\u91CC\uFF09",()=>{A(),z()}]),R}function U(){let R=H(),{m:I,close:Y}=v("games",`
      <div class="gm-wrap">
        <h2>\u{1F381} \u5F69\u86CB\u5C0F\u6E38\u620F</h2>
        <div class="gm-grid">${R.map(([W,K,ie,ce],me)=>`<button data-g="${W}" style="--d:${me*.05}s"><span class="gm-ic">${K}</span><b>${Zt(ie)}</b><small>${Zt(ce)}</small></button>`).join("")}</div>
      </div>
      <button class="egg-x" data-x>${rn("close")}</button>`);I.querySelectorAll("[data-g]").forEach(W=>W.onclick=K=>{K.stopPropagation();let ie=R.find(ce=>ce[0]===W.dataset.g);Y(),setTimeout(()=>ie[4](),300)})}let O=document.createElement("button");O.id="ui-restore",O.title="\u663E\u793A\u754C\u9762",O.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8z"/><circle cx="12" cy="12" r="3"/></svg>',O.onclick=R=>{R.stopPropagation(),w(!1)},n.appendChild(O);function w(R){n.classList.toggle("ui-hidden",R),R&&(O.classList.add("wake"),setTimeout(()=>O.classList.remove("wake"),2200)),r.onChange&&r.onChange()}function P(){let R=[];return t.eggStar&&t.showStar&&R.push(`\u70B9\u4E00\u70B9\u6811\u9876\u7684${xh[t.topper]||"\u661F\u661F"}`),t.eggNotes&&R.push("\u6811\u4E0A\u6302\u7740\u5C0F\u4FE1\u5C01"),t.eggBells&&R.push("\u88C5\u9970\u7403\u4F1A\u54CD"),t.eggHearts&&R.push("\u957F\u6309\u5C4F\u5E55"),t.baseGifts&&R.push("\u70B9\u6811\u4E0B\u7684\u793C\u7269"),t.eggWords&&R.push("\u70B9\u98D8\u8FC7\u7684\u5B57"),t.eggShake&&R.push("\u6447\u4E00\u6447\u624B\u673A"),H().length&&R.push("\u5E95\u90E8\u300C\u5F69\u86CB\u300D\u91CC\u6709\u5C0F\u6E38\u620F"),R}function D(){let R=P();R.length&&r.toast(`\u{1F381} \u6811\u4E0A\u85CF\u7740\u5F69\u86CB\uFF1A${R.join(" \xB7 ")}`,4200)}let J=[];function B(){a(),J=t.eggNotes?op(t):[],e.setNotes(J),u(),Ae()}B();function Q(){if(e.focusIdx>=0)return f(),!0;let R=e.frontPhotoIndex();return R<0||!e.photos.length?!1:(e.focus(R),u(),r.onChange&&r.onChange(),setTimeout(()=>{e.focusIdx===R&&f()},900),!0)}return{hideUI:w,flipOrFocus:Q,openCoupons:F,openScratch:k,openQuiz:q,openGames:U,gameList:H,quizList:V,allowWords:ue,armShake:A,giftRain:z,onPick:g,onFocusedTap:()=>f(),onLongPress:x,openWish:y,openFortune:b,announce:D,refresh:B,syncHud:u,renderCounter:a}}var sg=new TextEncoder,Rh=new TextDecoder;function ag(r,e){let t=r.length,n=new Uint8Array(t+3&-4);n.set(r);let i=new Uint32Array(n.buffer),s=new Uint32Array(e.slice(0,16).buffer),o=s[0]|1,a=s[1]|0,l=s[2]|0,c=s[3]|0;for(let h=0;h<i.length;h++){let d=c,u=o;c=l,l=a,a=u,d^=d<<11,d^=d>>>8,o=d^u^u>>>19,i[h]^=o}return n.subarray(0,t)}var ks=async r=>new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+r)).arrayBuffer());var og=r=>r.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((r.length+3)%4);async function vp(){let r=document.getElementById("xmas-data");if(r)return JSON.parse(r.textContent);let e=document.getElementById("xmas-enc");if(!e)throw new Error("\u6587\u4EF6\u91CC\u6CA1\u6709\u793C\u7269\u6570\u636E");let t=await ks(e.textContent.trim());if(e.dataset.m==="x")return JSON.parse(Rh.decode(ag(t,await ks(e.dataset.k))));let n=location.hash.replace(/^#(k=)?/,"");if(!n)throw new Error("NOKEY");if(!crypto.subtle)throw new Error("\u8BF7\u7528 https \u94FE\u63A5\u6253\u5F00");let i=await crypto.subtle.importKey("raw",await ks(og(n)),"AES-GCM",!1,["decrypt"]),s;try{s=await crypto.subtle.decrypt({name:"AES-GCM",iv:await ks(e.dataset.iv)},i,t)}catch{throw new Error("NOKEY")}return JSON.parse(Rh.decode(s))}var Ch=r=>String(r||"").normalize("NFKC").toLowerCase().replace(/[\s\-_/\\.,，。、:：'"年月日号]/g,""),lg=15e4,cg=r=>btoa(Array.from(r,e=>String.fromCharCode(e)).join("")),Ah=r=>Uint8Array.from(atob(r),e=>e.charCodeAt(0));async function hg(r,e){let t=await crypto.subtle.importKey("raw",sg.encode(Ch(r)),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:e,iterations:lg,hash:"SHA-256"},t,256))}async function Ph(r,e,t){let n=t?Ah(t):await hg(e,Ah(r.salt)),i=await crypto.subtle.importKey("raw",n,"AES-GCM",!1,["decrypt"]),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:Ah(r.iv)},i,await ks(r.ct));return{data:JSON.parse(Rh.decode(s)),raw:cg(n)}}var ug=async(r,e)=>(await fetch(`data:${e};base64,${r}`)).blob();function dg(r){return!!_p(r)}async function xp(r,e,t="application/octet-stream"){let n=_p(r);if(n)return ug(n.textContent.trim(),t);let i=await fetch(new URL(r,e));if(!i.ok)throw new Error(`${r}: ${i.status}`);return i.blob()}var ii={bundle:"vendor/mediapipe/vision_bundle.mjs",loader:"vendor/mediapipe/wasm/vision_wasm_internal.js",wasm:"vendor/mediapipe/wasm/vision_wasm_internal.wasm",model:"models/hand_landmarker.task"},yp={[ii.bundle]:"mp-bundle",[ii.loader]:"mp-loader",[ii.wasm]:"mp-wasm",[ii.model]:"mp-model"};function _p(r){return document.querySelector(`script[data-asset="${r}"]`)||yp[r]&&document.getElementById(yp[r])}function Mp(){if(!dg(ii.model))return;let r=async(e,t)=>URL.createObjectURL(await xp(e,location.href,t));return async()=>{let e=await import(await r(ii.bundle,"text/javascript")),t={wasmLoaderPath:await r(ii.loader,"text/javascript"),wasmBinaryPath:await r(ii.wasm,"application/wasm")},n=new Uint8Array(await(await xp(ii.model,location.href)).arrayBuffer());return{vision:e,fileset:t,models:[{modelAssetBuffer:n}]}}}var pg=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#ff2442"/><text x="12" y="15.4" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff" font-family="-apple-system,'PingFang SC','Microsoft YaHei',sans-serif">\u5C0F\u7EA2\u4E66</text></svg>`,fg="M13.2 4.5v10.3a3.1 3.1 0 1 1-2.4-3",mg="M13.2 4.5c.5 2.1 2 3.4 4.2 3.6",Lh=(r,e,t)=>`<g transform="translate(${r} ${e})" stroke="${t}"><path d="${fg}"/><path d="${mg}"/></g>`,gg=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#111"/><g fill="none" stroke-width="2.3" stroke-linecap="round">${Lh(-.7,-.7,"#25f4ee")}${Lh(.7,.7,"#fe2c55")}${Lh(0,0,"#fff")}</g></svg>`;function bp(r){let e=document.getElementById("wm");if(!(r.wmOn&&(r.wmName||r.wmXhs||r.wmDy))){e?.remove();return}if(e||(e=document.createElement("div"),e.id="wm",document.body.appendChild(e)),e.className="wm-"+(r.wmPos||"tl"),e.innerHTML=(r.wmXhs?pg:"")+(r.wmDy?gg:""),r.wmName){let n=document.createElement("span");n.textContent=r.wmName,e.appendChild(n)}e.title=`${r.wmXhs?"\u5C0F\u7EA2\u4E66":""}${r.wmXhs&&r.wmDy?" / ":""}${r.wmDy?"\u6296\u97F3":""}${r.wmName?"\uFF1A"+r.wmName:""}`}var Vs=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Sp(r){let{cfg:e,scene:t}=r,n=null,i=!1,s=[],o=(_,M)=>s.push(setTimeout(_,M)),a=()=>{s.forEach(clearTimeout),s=[]},l=()=>!!(e.message||e.toName||e.fromName),c=()=>!!n&&n.classList.contains("show");function h(){let _=new Date,M=_.getMonth()===11&&(_.getDate()===24||_.getDate()===25);return`${_.getFullYear()} \u5E74 ${_.getMonth()+1} \u6708 ${_.getDate()} \u65E5${M?_.getDate()===24?" \xB7 \u5E73\u5B89\u591C":" \xB7 \u5723\u8BDE\u8282":""}`}function d(_,M,{speed:b,done:L}={}){let T=b||Math.max(22,Math.min(80,6e3/Math.max(1,M.length)));_.textContent="",_.classList.add("typing");let N=0,F=()=>{if(!n)return;if(N>=M.length){_.classList.remove("typing"),L&&L();return}_.textContent=M.slice(0,++N);let k=_.closest(".lt-scroll");k&&(k.scrollTop=k.scrollHeight),o(F,/[，。！？、,.!?\n…]/.test(M[N-1])?T*4:T)};F()}function u(){if(!n||!n.classList.contains("lt-text"))return;let _=innerWidth>innerHeight*1.05;if(n.classList.toggle("land",_),n.classList.toggle("port",!_),!(r.canShift&&!r.canShift()))if(_){let M=n.offsetWidth+innerWidth*.05;t.setShift(M/2,0,1),document.documentElement.style.setProperty("--shift",M+"px")}else{let M=innerHeight*.42;t.setShift(0,M/2,innerHeight/Math.max(120,innerHeight-M)*.92),document.documentElement.style.setProperty("--shift","0px")}}function p(){r.canShift&&!r.canShift()||(t.setShift(0,0,1),document.documentElement.style.setProperty("--shift","0px"))}addEventListener("resize",()=>{c()&&u()});function f(){n=document.createElement("section"),n.className="lt-root lt-text",n.innerHTML=`
      <button class="lt-x" title="\u6536\u8D77">\xD7</button>
      ${e.toName?'<p class="lt-to"></p>':""}
      <div class="lt-scroll"><p class="lt-msg"></p></div>
      ${e.fromName?'<p class="lt-sign"></p>':""}`,document.body.appendChild(n),n.querySelector(".lt-x").onclick=g,u(),requestAnimationFrame(()=>n&&n.classList.add("show"));let _=n.querySelector(".lt-to"),M=n.querySelector(".lt-msg"),b=n.querySelector(".lt-sign"),L=()=>{_&&(_.textContent=`To ${e.toName}\uFF1A`),M.textContent=e.message||"",b&&(b.textContent=`\u2014\u2014 ${e.fromName}`,b.classList.add("on"))};if(i){L(),u();return}i=!0;let T=()=>{b&&(b.textContent=`\u2014\u2014 ${e.fromName}`,b.classList.add("on"))},N=()=>e.message?d(M,e.message,{done:()=>o(T,300)}):T();o(()=>_?d(_,`To ${e.toName}\uFF1A`,{speed:90,done:()=>o(N,350)}):N(),500)}function v(_){n=document.createElement("div"),n.className="lt-root lt-modal"+(_?" with-env":"");let M=new Date().getFullYear();n.innerHTML=`
      <div class="lt-stage">
        ${_?'<div class="lt-env lt-env-b"><div class="lt-env-back"></div><div class="lt-env-flap"></div></div>':""}
        <article class="lt-paper">
          <i class="lt-corner tl"></i><i class="lt-corner tr"></i><i class="lt-corner bl"></i><i class="lt-corner br"></i>
          <p class="lt-orn"><span></span>\u2726<span></span></p>
          <p class="lt-kicker">MERRY CHRISTMAS \xB7 ${M}</p>
          <h2 class="lt-title">${Vs(e.letterTitle||"\u5723\u8BDE\u5FEB\u4E50")}</h2>
          <div class="lt-scroll">
            ${e.toName?`<p class="lt-to">\u4EB2\u7231\u7684 ${Vs(e.toName)}\uFF1A</p>`:""}
            <p class="lt-msg"></p>
          </div>
          <div class="lt-sign">${e.fromName?`<b>${Vs(e.fromName)} \xB7 \u656C\u4E0A</b>`:""}<small>${h()}</small></div>
          <button class="lt-ok">${Vs(e.letterButton||"\u6536\u4E0B\u8FD9\u4EFD\u5FC3\u610F")} \u2726</button>
        </article>
        ${_?`<div class="lt-env lt-env-f"><div class="lt-env-front"></div>
          <button class="lt-seal" title="\u62C6\u5F00">${Vs((e.toName||"\u2665").slice(0,1))}</button><p class="lt-env-tip">\u8F7B\u70B9\u706B\u6F06\uFF0C\u62C6\u5F00\u8FD9\u5C01\u4FE1</p></div>`:""}
      </div>`,document.body.appendChild(n);let b=n.querySelector(".lt-msg");n.querySelector(".lt-ok").onclick=g,n.addEventListener("click",F=>{F.target===n&&n.classList.contains("free")&&g()});let L=()=>{if(i||!e.message){b.textContent=e.message||"",n.querySelector(".lt-sign").classList.add("on"),n.querySelector(".lt-ok").classList.add("on");return}i=!0,d(b,e.message,{done:()=>{n.querySelector(".lt-sign").classList.add("on"),o(()=>n&&n.querySelector(".lt-ok").classList.add("on"),400)}})};if(requestAnimationFrame(()=>requestAnimationFrame(()=>n&&n.classList.add("show"))),!_){n.classList.add("free"),kr(.4),o(L,700);return}let T=!1,N=()=>{T||!n||(T=!0,n.classList.add("open"),kr(.5),o(()=>n&&n.classList.add("rise"),650),o(()=>{n&&(n.classList.add("free"),xt(988))},1500),o(L,2300))};n.querySelector(".lt-seal").onclick=F=>{F.stopPropagation(),N()},n.querySelector(".lt-env-f").onclick=N,o(N,3200)}function m(){l()&&(c()||(a(),n?.remove(),e.letterStyle==="text"?f():v(e.letterStyle!=="card"),r.onChange&&r.onChange()))}function g(){if(!n)return;let _=n;a(),_.classList.remove("show"),_.classList.add("closing"),_.classList.contains("lt-text")&&p(),setTimeout(()=>_.remove(),600),n=null,r.onChange&&r.onChange()}function x(){c()?g():m()}function y(){g(),i=!1}return{open:m,close:g,toggle:x,isOpen:c,reset:y,has:l}}var Ai=r=>`${(+r).toFixed(1)}\xD7`,wp=r=>`${Math.round(r*100)}%`,Ut=(r,e,t,n,i,s)=>({type:"range",key:r,label:e,min:t,max:n,step:i,fmt:s}),Ih=(r,e)=>({type:"toggle",key:r,label:e}),vg=(r,e)=>({type:"color",key:r,label:e}),Ro=r=>({type:"sec",title:r}),Co={gesture:{name:"\u624B\u52BF",items:[Ut("sensitivity","\u634F\u5408\u7075\u654F\u5EA6",.6,1.6,.05,Ai),Ut("handRotate","\u79FB\u52A8\u624B\u638C\u65CB\u8F6C\uFF080 = \u5173\u95ED\uFF09",0,3,.1,Ai),Ut("waveSpin","\u5DE6\u53F3\u6446\u624B\u7529\u52A8\uFF080 = \u5173\u95ED\uFF09",0,3,.1,Ai),Ih("showPreview","\u663E\u793A\u6444\u50CF\u5934\u5C0F\u7A97"),Ro("\u624B\u52BF \u2192 \u52A8\u4F5C"),{type:"mapping"}]},fx:{name:"\u7279\u6548",items:[Ut("scatterRange","\u6563\u5F00\u8303\u56F4",.6,1.8,.05,Ai),Ut("morphSpeed","\u53D8\u5F62\u901F\u5EA6",.3,3,.1,Ai),Ro("\u5149\u6548"),Ut("bloom","\u8F89\u5149\u5F3A\u5EA6",0,3,.05,r=>(+r).toFixed(2)),Ut("twinkle","\u95EA\u70C1",0,1.5,.05,wp),Ut("particleSize","\u7C92\u5B50\u5927\u5C0F",.4,2.5,.05,Ai),Ut("autoRotate","\u81EA\u52A8\u65CB\u8F6C\uFF08\u8D1F\u6570\u53CD\u5411\uFF09",-1,1,.05,r=>(+r).toFixed(2)),Ro("\u6C1B\u56F4"),Ut("snow","\u96EA\u82B1\u6570\u91CF",0,5e3,100,r=>r),Ut("snowSpeed","\u4E0B\u96EA\u901F\u5EA6",0,3,.1,Ai),Ih("showStarfield","\u8FDC\u5904\u661F\u7A7A"),Ih("showAurora","\u6781\u5149"),vg("auroraColor","\u6781\u5149\u989C\u8272")]},shape:{name:"\u6811\u578B",items:[Ut("height","\u9AD8\u5EA6",6,14,.5,r=>r),Ut("width","\u5BBD\u5EA6",2.5,6,.1,r=>(+r).toFixed(1)),Ut("particles","\u7C92\u5B50\u6570\u91CF",4e3,6e4,1e3,r=>`${Math.round(r/1e3)}k`),Ut("layers","\u5C42\u6570\uFF08\u5C42\u53E0 / \u5EFA\u6A21\u6811\uFF09",3,10,1,r=>r),Ro("\u88C5\u9970"),Ut("ornaments","\u88C5\u9970\u6570\u91CF",0,400,5,r=>r),Ut("ornamentSize","\u88C5\u9970\u5927\u5C0F",.4,2,.05,Ai),Ut("giftRatio","\u793C\u7269\u76D2\u6BD4\u4F8B",0,.7,.05,wp)]}},Tp=r=>"g"+r[0].toUpperCase()+r.slice(1),Ep={particles:"P",layers:"POL",height:"POL",width:"POL",ornaments:"O",ornamentSize:"O",giftRatio:"O",scatterRange:"X",snow:"N",quality:"QPO"};function Ap(r){let e=[];for(let t of r)for(let n of Co[t].items)if(n.key&&e.push(n.key),n.type==="mapping")for(let i of Object.keys(Hs))e.push(Tp(i));return e}var At=(r,e={},...t)=>{let n=document.createElement(r);for(let[i,s]of Object.entries(e))s!=null&&(i==="class"?n.className=s:i.startsWith("on")?n[i]=s:n.setAttribute(i,s));for(let i of t)i!=null&&n.append(i);return n};function Rp(r,e,t){let n=document.createDocumentFragment();for(let i of Co[r].items){if(i.type==="sec"){n.append(At("div",{class:"sec-title"},i.title));continue}if(i.type==="range"){let s=e[i.key]??Ti[i.key],o=At("span",{class:"val"},String(i.fmt(s))),a=At("input",{type:"range",min:i.min,max:i.max,step:i.step});a.value=s;let l=()=>a.style.setProperty("--p",`${(a.value-i.min)/(i.max-i.min)*100}%`);l(),a.oninput=()=>{let c=parseFloat(a.value);o.textContent=i.fmt(c),l(),t(i.key,c)},n.append(At("div",{class:"ctl"},At("label",{},i.label),o,a))}else if(i.type==="toggle"){let s=At("input",{type:"checkbox"});s.checked=!!(e[i.key]??Ti[i.key]),s.onchange=()=>t(i.key,s.checked),n.append(At("div",{class:"ctl"},At("label",{},i.label),At("label",{class:"switch"},s,At("span"))))}else if(i.type==="color"){let s=At("input",{type:"color"});s.value=e[i.key]??Ti[i.key],s.oninput=()=>t(i.key,s.value),n.append(At("div",{class:"ctl"},At("label",{},i.label),At("div",{class:"color"},s)))}else if(i.type==="mapping")for(let[s,o]of Object.entries(Hs)){let a=Tp(s),l=At("select");for(let[c,h]of Object.entries(wo))l.append(At("option",{value:c},h));l.value=e[a]??Ti[a],l.onchange=()=>t(a,l.value),n.append(At("div",{class:"map-row"},At("span",{class:"emo"},o.icon),At("span",{},o.name),l))}}return n}async function xg(r){let e="gift-pass-"+r.salt,t=localStorage.getItem(e);if(t)try{return(await Ph(r,null,t)).data}catch{localStorage.removeItem(e)}let n=document.getElementById("boot");n.innerHTML="";let i=document.createElement("form");i.className="pass-lock",i.innerHTML=`<div class="pl-ic">\u{1F381}</div><h2>\u6709\u4E00\u4EFD\u793C\u7269\u5728\u7B49\u4F60</h2><p class="pl-hint"></p>
    <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="\u8F93\u5165\u53E3\u4EE4" required>
    <button>\u6253\u5F00\u793C\u7269</button><p class="pl-err"></p>`,i.querySelector(".pl-hint").textContent=r.hint?"\u63D0\u793A\uFF1A"+r.hint:"\u8BF7\u8F93\u5165\u9001\u793C\u4EBA\u544A\u8BC9\u4F60\u7684\u53E3\u4EE4",n.appendChild(i);let s=i.querySelector("input"),o=i.querySelector(".pl-err"),a=i.querySelector("button");return setTimeout(()=>s.focus(),300),new Promise(l=>{i.onsubmit=async c=>{if(c.preventDefault(),!!Ch(s.value)){a.disabled=!0,o.textContent="";try{let{data:h,raw:d}=await Ph(r,s.value);try{localStorage.setItem(e,d)}catch{}i.classList.add("ok"),setTimeout(()=>{n.innerHTML="\u6B63\u5728\u6253\u5F00\u793C\u7269\u2026",l(h)},450)}catch{o.textContent="\u53E3\u4EE4\u4E0D\u5BF9\uFF0C\u518D\u60F3\u60F3\uFF5E",i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake"),navigator.vibrate&&navigator.vibrate(60),a.disabled=!1,s.select()}}}})}var an;try{an=await vp()}catch(r){let e=document.getElementById("boot");throw e&&(e.innerHTML=r.message==="NOKEY"?'<div style="text-align:center;line-height:2;letter-spacing:.1em">\u{1F381}<br>\u94FE\u63A5\u4E0D\u5B8C\u6574\uFF0C\u6253\u4E0D\u5F00\u8FD9\u4EFD\u793C\u7269<br><small style="opacity:.6">\u8BF7\u590D\u5236\u5B8C\u6574\u7684\u94FE\u63A5\uFF08\u5305\u62EC # \u540E\u9762\u7684\u90E8\u5206\uFF09\u518D\u6253\u5F00</small></div>':`<div style="text-align:center;line-height:2">\u{1F381}<br>\u793C\u7269\u6253\u4E0D\u5F00\u4E86\uFF1A${String(r.message||r).replace(/</g,"&lt;")}</div>`),r}an.locked&&(an=await xg(an.locked));var Ue={...Ti,...an.cfg},Hh=Ue.exportGestures?["gesture","fx"]:["fx"],yg=new Set(Ap(Hh)),Bh="gift-tune-"+[...JSON.stringify(an.cfg)].reduce((r,e)=>r*31+e.charCodeAt(0)|0,7).toString(36),ji={};try{ji=JSON.parse(localStorage.getItem(Bh)||"{}")}catch{ji={}}for(let[r,e]of Object.entries(ji))yg.has(r)&&(Ue[r]=e);document.title=(Ue.toName?`\u9001\u7ED9${Ue.toName}\u7684\u5723\u8BDE\u793C\u7269`:"\u4E00\u4EFD\u5723\u8BDE\u793C\u7269")+" \u{1F381}";var Dt=r=>document.querySelector(r),_g={toggle:'<path d="M12 2l3.5 6h-2l3.5 6h-2.5l3.5 6H6l3.5-6H7l3.5-6h-2z"/><path d="M12 20v2"/>',fireworks:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',letter:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',wish:'<path d="M8 4h8l2 5-2 9H8L6 9z"/><path d="M6 9h12M12 18v3M10 21h4"/>',games:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8c-1.5-3-5-4-5.5-2S9 8 12 8zM12 8c1.5-3 5-4 5.5-2S15 8 12 8z"/>',fortune:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',gesture:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',tune:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',hide:'<path d="M9.9 4.24A9 9 0 0 1 12 4c7 0 10 8 10 8a13.2 13.2 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.39-1.61"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24M2 2l20 20"/>',replay:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',theme:'<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'},sn=(r,e)=>`<button data-act="${r}" title="${e}"><svg viewBox="0 0 24 24">${_g[r]}</svg><span>${e}</span></button>`,Fh=!!(Ue.message||Ue.toName||Ue.fromName),Mg=Object.keys(wi.classic).filter(r=>r!=="name"),bg=Object.fromEntries(Mg.map(r=>[r,Ue[r]])),Lo=[{key:Ue.theme,colors:bg,name:wi[Ue.theme]?.name||"\u539F\u6765\u7684\u914D\u8272"},...(Ue.themePool||[]).filter(r=>wi[r]&&r!==Ue.theme).map(r=>{let{name:e,...t}=wi[r];return{key:r,colors:t,name:e}})],Uh=0;function Sg(){let r=[Ue.eggWish,Ue.eggFortune,Ue.eggCoupon,Ue.eggScratch,Ue.eggQuiz&&!Ue.quizGate&&(Ue.quiz||[]).length,Ue.eggShake].filter(Boolean).length;return r?r===1&&Ue.eggWish?sn("wish","\u8BB8\u613F"):r===1&&Ue.eggFortune?sn("fortune","\u62BD\u7B7E"):sn("games","\u5F69\u86CB"):""}function wg(){if(!Ue.unlockOn||!Ue.unlockDate)return Promise.resolve();let r=new Date(`${Ue.unlockDate}T${Ue.unlockTime||"00:00"}:00`);if(isNaN(r)||r<=new Date)return Promise.resolve();let e=document.createElement("div");e.className="time-lock";let t=n=>String(n).padStart(2,"0");return e.innerHTML=`<div class="tl-gift">\u{1F381}</div><p class="tl-to"></p><h2></h2>
    <div class="tl-cd"><span><b data-u="d">0</b><small>\u5929</small></span><span><b data-u="h">00</b><small>\u65F6</small></span><span><b data-u="m">00</b><small>\u5206</small></span><span><b data-u="s">00</b><small>\u79D2</small></span></div>
    <p class="tl-at"></p>`,e.querySelector("h2").textContent=Ue.unlockText||"\u793C\u7269\u8FD8\u5728\u8DEF\u4E0A\uFF0C\u5230\u65F6\u95F4\u624D\u80FD\u62C6\u5F00\u54E6",e.querySelector(".tl-to").textContent=Ue.toName?`To ${Ue.toName}`:"",e.querySelector(".tl-at").textContent=`${r.getMonth()+1} \u6708 ${r.getDate()} \u65E5 ${t(r.getHours())}:${t(r.getMinutes())} \u51C6\u65F6\u5F00\u542F`,document.body.appendChild(e),document.getElementById("boot")?.remove(),e.querySelector(".tl-gift").onclick=n=>{let i=n.currentTarget;i.classList.remove("wig"),i.offsetWidth,i.classList.add("wig")},new Promise(n=>{let i=()=>{let o=r-new Date;if(o<=0){clearInterval(s),e.classList.add("open"),setTimeout(()=>{e.remove(),n()},900);return}let a=Math.floor(o/864e5),l=Math.floor(o/36e5)%24,c=Math.floor(o/6e4)%60,h=Math.floor(o/1e3)%60;e.querySelector("[data-u=d]").textContent=a,e.querySelector("[data-u=h]").textContent=t(l),e.querySelector("[data-u=m]").textContent=t(c),e.querySelector("[data-u=s]").textContent=t(h)},s=setInterval(i,1e3);i()})}document.body.insertAdjacentHTML("afterbegin",`
  <canvas id="scene" aria-label="3D \u5723\u8BDE\u6811"></canvas>
  <div id="vignette"></div>
  <header id="greeting" class="pos-${Ue.textPos} pre"><h1 id="title"></h1><p id="subtitle"></p></header>
  <div id="toast" role="status"></div>
  <div id="hand-cursor"></div>
  <div id="cam" class="hidden"><video id="video" playsinline muted></video><canvas id="cam-overlay"></canvas><div id="cam-label">\u7B49\u5F85\u624B\u52BF\u2026</div></div>
  <nav id="dock" aria-label="\u5DE5\u5177\u680F" style="opacity:0">
    ${sn("toggle","\u6563\u5F00")}${Ue.exportGestures?sn("gesture","\u624B\u52BF"):""}${sn("fireworks","\u70DF\u82B1")}${Lo.length>1?sn("theme","\u6362\u8272"):""}${Sg()}${sn("music","\u97F3\u4E50")}${Fh?sn("letter","\u4FE1"):""}${sn("tune","\u8C03\u8282")}${sn("hide","\u9690\u85CF")}${sn("replay","\u91CD\u64AD")}${document.fullscreenEnabled||document.webkitFullscreenEnabled?sn("fullscreen","\u5168\u5C4F"):""}
  </nav>`);bp(Ue);Dt("#title").textContent=Ue.title;Dt("#subtitle").textContent=Ue.subtitle;Ue.showText||(Dt("#greeting").style.display="none");var Cp={"great-vibes":"'Great Vibes', cursive",dancing:"'Dancing Script', cursive",cinzel:"'Cinzel', serif",kai:"'Kaiti SC','STKaiti','KaiTi','\u6977\u4F53',serif",song:"'Songti SC','STSong','SimSun',serif",sans:"-apple-system,'PingFang SC','Microsoft YaHei',sans-serif"},zh=Cp[Ue.font]||Cp["great-vibes"];document.documentElement.style.setProperty("--title-font",zh);document.documentElement.style.setProperty("--accent",Ue.textColor);Ue.font==="cinzel"&&document.body.classList.add("font-cinzel");var Fe=new Mo(Dt("#scene"),Ue);window.__gift={scene:Fe,get extras(){return Rt},get music(){return Cn},doAction:r=>Vh(r),get letter(){return Gs}};var Gs=Sp({cfg:Ue,scene:Fe,onChange:()=>Pn()}),Tg=()=>Gs.open();Fe.group.visible=!1;var Cn=new bo;Cn.setVolume(Ue.musicVolume);Gd(Cn);var Dh=new Map,Up=r=>{if(r.startsWith("photo:")){let e=+r.slice(6);return(an.photos||[])[e]?.voice||null}return(an.voices||{})[r]||null},Eg=r=>!!Up(r);async function Ag(r){if(Dh.has(r))return Dh.get(r);let e=Up(r);if(!e)return null;let t=e;try{t=URL.createObjectURL(await(await fetch(e)).blob())}catch{}return Dh.set(r,t),t}async function Rg(){if(an.music)try{Cn.setCustom(await(await fetch(an.music)).blob()),Cn.source="custom"}catch{}}async function Cg(){let r=[],e=an.photos||[];for(let n=0;n<e.length;n++){let i=e[n],s=new Image;s.src=i.src;try{await s.decode()}catch{continue}let o={type:"none"};if(i.back&&i.back.type==="photo"){let a=new Image;a.src=i.back.src;try{await a.decode(),o={type:"photo",text:i.back.text||"",image:a}}catch{}}else i.back&&(o={type:i.back.type,text:i.back.text});r.push({image:s,caption:i.caption,id:String(n),back:o,voice:!!i.voice})}try{await document.fonts.load(`40px ${zh}`)}catch{}let t=r;Fe.setPhotoSources(t,zh)}var Pp;function kh(r,e=1600){let t=Dt("#toast");t.textContent=r,t.classList.add("low","show"),clearTimeout(Pp),Pp=setTimeout(()=>t.classList.remove("show"),e)}var Do=hp({scene:Fe,cfg:Ue,toast:r=>kh(r),onChange:()=>Pn(),doAction:r=>Vh(r),assets:Mp()}),Nh=Object.keys(wi);function Vh(r){if(Eo()&&["tree","scatter","toggle","focus","next","prev","flip"].includes(r)){bh();return}switch(r){case"tree":Fe.setState("tree");break;case"scatter":Fe.setState("scatter");break;case"toggle":Fe.setState(Fe.state==="tree"?"scatter":"tree");break;case"focus":Fe.focus(Fe.focusIdx>=0?Fe.focusIdx+1:Fe.frontPhotoIndex());break;case"next":Fe.focus(Fe.focusIdx>=0?Fe.focusIdx+1:Fe.frontPhotoIndex());break;case"prev":Fe.focus(Fe.focusIdx>=0?Fe.focusIdx-1:Fe.frontPhotoIndex());break;case"music":Cn.toggle();break;case"fireworks":Fe.fireworksShow(5,.3);break;case"flip":Rt.flipOrFocus();break;case"theme":{let e,t,n;Lo.length>1?(Uh=(Uh+1)%Lo.length,{key:n,colors:t,name:e}=Lo[Uh]):(n=Nh[(Nh.indexOf(Ue.theme)+1)%Nh.length],{name:e,...t}=wi[n]),Object.assign(Ue,t,{theme:n}),Fe.buildBackground(),Fe.buildParticles(),Fe.buildOrnaments(),Fe.buildStar(),Fe.buildBaseGifts(),Fe.bloomKick=Math.max(Fe.bloomKick||0,.35),Fe.sweepRing?.(),document.documentElement.style.setProperty("--accent",Ue.textColor),kh(`\u4E3B\u9898\uFF1A${e}`);break}}Pn()}function Lp(r){let e=Ep[r]||"";e.includes("P")&&Fe.buildParticles(),e.includes("O")&&(Fe.buildOrnaments(),Fe.buildBaseGifts()),e.includes("N")&&Fe.buildSnow(),e.includes("X")&&!e.includes("P")&&Fe.reshapeScatter(),(e.includes("P")||e.includes("L"))&&Fe.layoutPhotos(),r==="showPreview"&&Do.running&&Dt("#cam").classList.toggle("hidden",!Ue.showPreview)}var Po=Hh[0];function Pg(){let r=Dt("#panel");r||(document.body.insertAdjacentHTML("beforeend",`<aside id="panel" class="tune-panel" aria-label="\u8C03\u8282">
      <div class="panel-head"><div class="grab"></div><h2>\u8C03\u8282</h2><button class="icon-btn" data-close title="\u5173\u95ED"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
      <div class="tabs" role="tablist"></div><div class="panel-body"></div></aside>`),r=Dt("#panel"),r.querySelector("[data-close]").onclick=()=>r.classList.remove("open"));let e=r.querySelector(".tabs"),t=r.querySelector(".panel-body"),n=()=>{e.innerHTML="";for(let o of Hh){let a=document.createElement("button");a.textContent=Co[o].name,a.className=o===Po?"on":"",a.onclick=()=>{Po=o,n()},e.append(a)}t.innerHTML="";let i=document.createElement("p");i.className="hint",i.textContent=Po==="gesture"?"\u6253\u5F00\u300C\u624B\u52BF\u300D\u540E\uFF0C\u5BF9\u7740\u6444\u50CF\u5934\u505A\u52A8\u4F5C\u3002\u6BCF\u4E2A\u624B\u52BF\u505A\u4EC0\u4E48\uFF0C\u90FD\u53EF\u4EE5\u81EA\u5DF1\u6362\u3002":"\u8C03\u6210\u4F60\u559C\u6B22\u7684\u6837\u5B50\uFF0C\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002",t.append(i,Rp(Po,Ue,(o,a)=>{Ue[o]=a,ji[o]=a;try{localStorage.setItem(Bh,JSON.stringify(ji))}catch{}Lp(o)}));let s=document.createElement("button");s.className="btn block",s.textContent="\u6062\u590D\u539F\u6837",s.style.marginTop="16px",s.onclick=()=>{let o=Object.keys(ji);ji={};try{localStorage.removeItem(Bh)}catch{}for(let a of o)Ue[a]=a in an.cfg?an.cfg[a]:Ti[a],Lp(a);n()},t.append(s)};n(),requestAnimationFrame(()=>r.classList.add("open"))}function Pn(){let r=Dt("[data-act=gesture]");r&&r.classList.toggle("on",Do.running),Dt("[data-act=toggle] span").textContent=Fe.state==="scatter"||Fe.state==="focus"?"\u6210\u6811":"\u6563\u5F00",Dt("[data-act=music]").classList.toggle("on",Cn.playing),Dt("#vignette").classList.toggle("on",Fe.focusIdx>=0);let e=Dt("[data-act=letter]");e&&e.classList.toggle("on",Gs.isOpen())}function Gh(){if(Eo()){bh();return}Fe.setState(Fe.state==="tree"?"scatter":"tree"),Pn()}Dt("#dock").addEventListener("click",r=>{let e=r.target.closest("button");if(e)switch(e.dataset.act){case"toggle":Gh();break;case"fireworks":Fe.fireworksShow(5,.3);break;case"theme":Vh("theme");break;case"music":Cn.toggle(),Pn();break;case"letter":Gs.toggle();break;case"hide":Rt.hideUI(!0);break;case"tune":Pg();break;case"wish":Rt.openWish();break;case"fortune":Rt.openFortune();break;case"games":Rt.openGames();break;case"gesture":Do.toggle();break;case"replay":Ug();break;case"fullscreen":{let t=document,n=t.documentElement;try{!t.fullscreenElement&&!t.webkitFullscreenElement?(n.requestFullscreen||n.webkitRequestFullscreen)?.call(n)?.catch?.(()=>{}):(t.exitFullscreen||t.webkitExitFullscreen)?.call(t)}catch{}break}}});var Rt=gp({scene:Fe,cfg:Ue,getVoice:Ag,hasVoice:Eg,toast:(r,e=2600)=>kh(r,e),onChange:()=>Pn()});up(Fe,Dt("#scene"),{onToggle:Gh,onChange:Pn,onPick:(r,e)=>!Eo()&&Rt.onPick(r,e),onFocusedTap:()=>Rt.onFocusedTap(),onLongPress:(r,e)=>Rt.onLongPress(r,e)});addEventListener("resize",()=>Fe.resize());addEventListener("keydown",r=>{r.target.matches&&r.target.matches("input, textarea, select")||(r.key===" "&&(r.preventDefault(),Gh()),r.key==="ArrowRight"&&Fe.focus(Fe.focusIdx>=0?Fe.focusIdx+1:Fe.frontPhotoIndex()),r.key==="ArrowLeft"&&Fe.focus(Fe.focusIdx>=0?Fe.focusIdx-1:Fe.frontPhotoIndex()),r.key==="Escape"&&(Fe.unfocus(),Rt.hideUI(!1)),(r.key==="h"||r.key==="H")&&Rt.hideUI(!document.body.classList.contains("ui-hidden")),Pn())});var fn=null;function Lg(){fn||(fn={t:0,n:0,wait:1.5})}var Oh=["high","medium","low"];function Ig(r){if(!fn||document.hidden||window.__noAutoQuality)return;if(fn.wait>0){fn.wait-=r;return}if(fn.t+=r,fn.n++,fn.t<3)return;let e=fn.n/fn.t,t=Oh.indexOf(Ue.quality);e<32&&t>=0&&t<Oh.length-1?(Ue.quality=Oh[t+1],Fe.setQuality(),Ue.quality==="low"&&Ue.snow>600&&(Ue.snow=600,Fe.buildSnow()),fn={t:0,n:0,wait:1}):fn={done:!0,wait:1e9}}var Uo=performance.now();function Io(r){let e=Math.min(.05,(r-Uo)/1e3);Uo=r,Ig((r-(Io.prev||r))/1e3),Io.prev=r,Do.update(r,e),Fe.update(e),requestAnimationFrame(Io)}document.addEventListener("visibilitychange",()=>{Uo=performance.now()});async function Dp(){Dt("#dock").style.opacity="0",Gs.close(),await dp(Fe,Ue),Dt("#dock").style.transition="opacity .8s",Dt("#dock").style.opacity="1",Pn(),Fh&&setTimeout(Tg,1500),Rt.allowWords(!0),Lg(),Ip||(Ip=!0,setTimeout(()=>Rt.announce(),Fh?5e3:2e3))}var Ip=!1;async function Ug(){Sh(),Rt.allowWords(!1),Fe.group.visible=!1,await Eh(Ue,{onFirstTap:()=>Rt.armShake()}),Dp()}(async function(){if(await Promise.all([Cg(),Rg()]),requestAnimationFrame(e=>{Uo=e,Io(e)}),await wg(),document.getElementById("boot")?.remove(),Ue.eggQuiz&&Ue.quizGate&&Rt.quizList().length&&await Rt.openQuiz({gate:!0}),Ue.giftEnabled)await Eh(Ue,{onFirstTap:()=>{Rt.armShake(),Ue.musicOn&&(Cn.play(),Pn())}});else{let e=()=>{Rt.armShake(),Ue.musicOn&&!Cn.playing&&(Cn.play(),Pn()),removeEventListener("pointerdown",e)};addEventListener("pointerdown",e)}Dp()})();
