var Ho="170";var _c=0,yc=1,$i=2,vu=0;var Nt=2;var fn=100,Rd=101,Cd=102;var Pd=200,Id=201,Ld=202,Ud=203,ko=204,Vo=205,Dd=206,Nd=207,Od=208,Fd=209,Bd=210,zd=211,Hd=212,kd=213,Vd=214,Gd=0,Wd=1,Xd=2,jd=3,qd=4,Yd=5,Zd=6,Jd=7;var xu=0,_u=1,yu=2,Mu=3,Ta=4;var Su=6,bu=7;var Tu=300,ir=301,nr=302,Go=303,Wo=304,wa=306,vn=1e3,Yr=1001,Xo=1002,ri=1003,$d=1004;var fs=1005;var wi=1006,no=1007;var Wi=1008;var ji=1009,wu=1010,Eu=1011,Zr=1012,Mc=1013,xn=1014,di=1015,li=1016,Sc=1017,bc=1018,rr=1020,Au=35902,Ru=1021,Cu=1022,pi=1023,Pu=1024,Iu=1025,Jr=1026,sr=1027,Tc=1028,wc=1029,Lu=1030,Ec=1031;var Ac=1033,Ys=33776,Zs=33777,Js=33778,$s=33779,jo=35840,qo=35841,Yo=35842,Zo=35843,Jo=36196,$o=37492,Ko=37496,Qo=37808,el=37809,tl=37810,il=37811,nl=37812,rl=37813,sl=37814,al=37815,ol=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,Ks=36492,pl=36494,fl=36495,Uu=36283,ml=36284,gl=36285,vl=36286;var Qs=2300,xl=2301,ro=2302,rh=2400,sh=2401,ah=2402;var $n="",rt="srgb",gr="srgb-linear",Ea="linear",Ze="srgb";var Un=7680;var Kd=512,Qd=513,ep=514,tp=515,ip=516,np=517,rp=518,sp=519,_l=35044,ls=35048;var oh="300 es",ar=2e3,ea=2001,qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lh=1234567,Qn=Math.PI/180,$r=180/Math.PI;function fi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(At[255&r]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]+"-"+At[255&e]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[63&t|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[255&i]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function yl(r,e){return(r%e+e)%e}function Wr(r,e,t){return(1-t)*r+t*e}function ni(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ke(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Pi={DEG2RAD:Qn,RAD2DEG:$r,generateUUID:fi,clamp:ft,euclideanModulo:yl,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Wr,damp:function(r,e,t,i){return Wr(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(yl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(lh=r);let e=lh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Qn},radToDeg:function(r){return r*$r},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),h=o((e+i)/2),d=s((e-i)/2),u=o((e-i)/2),p=s((i-e)/2),f=o((i-e)/2);switch(n){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*f,l*p,a*c);break;case"YXY":r.set(l*p,a*h,l*f,a*c);break;case"ZYZ":r.set(l*f,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Ke,denormalize:ni},re=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class r{constructor(e,t,i,n,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c)}set(e,t,i,n,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],v=n[0],m=n[3],g=n[6],x=n[1],_=n[4],y=n[7],R=n[2],w=n[5],A=n[8];return s[0]=o*v+a*x+l*R,s[3]=o*m+a*_+l*w,s[6]=o*g+a*y+l*A,s[1]=c*v+h*x+d*R,s[4]=c*m+h*_+d*w,s[7]=c*g+h*y+d*A,s[2]=u*v+p*x+f*R,s[5]=u*m+p*_+f*w,s[8]=u*g+p*y+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,p=c*s-o*l,f=t*d+i*u+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(n*c-h*i)*v,e[2]=(a*i-n*o)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(so.makeScale(e,t)),this}rotate(e){return this.premultiply(so.makeRotation(-e)),this}translate(e,t){return this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},so=new Ne;function Du(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ta(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ap(){let r=ta("canvas");return r.style.display="block",r}var ch={};function Gr(r){r in ch||(ch[r]=!0,console.warn(r))}var Ve={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ze&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ze&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$n?Ea:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ei(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function er(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var hh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],dh=[.3127,.329],ph=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Dn;Ve.define({[gr]:{primaries:hh,whitePoint:dh,transfer:Ea,toXYZ:ph,fromXYZ:fh,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:hh,whitePoint:dh,transfer:Ze,toXYZ:ph,fromXYZ:fh,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}});var Ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dn===void 0&&(Dn=ta("canvas")),Dn.width=e.width,Dn.height=e.height;let i=Dn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Dn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=255*Ei(s[o]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ei(t[i]/255)):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},op=0,ia=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(ao(n[o].image)):s.push(ao(n[o]))}else s=ao(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function ao(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ml.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,Bt=class r extends qi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,o=1008,a=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=fi(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case Xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case Xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=Tu,Bt.DEFAULT_ANISOTROPY=1;var Je=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,R=(g+1)/2,w=(h+u)/4,A=(d+v)/4,O=(f+m)/4;return _>y&&_>R?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=w/i,s=A/i):y>R?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=O/n):R<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(R),i=A/s,n=O/s),this.set(i,n,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Bt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ia(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends Sl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Bt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[o+0],p=s[o+1],f=s[o+2],v=s[o+3];if(a===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(a===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==f){let m=1-a,g=l*u+c*p+h*f+d*v,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let R=Math.sqrt(_),w=Math.atan2(R,g*x);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let y=a*x;if(l=l*m+u*y,c=c*m+p*y,h=h*m+f*y,d=d*m+v*y,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],p=s[o+2],f=s[o+3];return e[t]=a*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-a*p,e[t+2]=c*f+h*p+a*u-l*d,e[t+3]=h*f-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),p=l(n/2),f=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-n)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(o-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+n*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-s*n),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new S,mh=new mt,ai=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ms.copy(i.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),gs.subVectors(this.max,Ir),Nn.subVectors(e.a,Ir),On.subVectors(e.b,Ir),Fn.subVectors(e.c,Ir),Bi.subVectors(On,Nn),zi.subVectors(Fn,On),on.subVectors(Nn,Fn);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-on.z,on.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,on.z,0,-on.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-on.y,on.x,0];return!!lo(t,Nn,On,Fn,gs)&&(t=[1,0,0,0,1,0,0,0,1],!!lo(t,Nn,On,Fn,gs)&&(vs.crossVectors(Bi,zi),t=[vs.x,vs.y,vs.z],lo(t,Nn,On,Fn,gs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ei).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new S,new S,new S,new S,new S,new S,new S,new S],ei=new S,ms=new ai,Nn=new S,On=new S,Fn=new S,Bi=new S,zi=new S,on=new S,Ir=new S,gs=new S,vs=new S,ln=new S;function lo(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){ln.fromArray(r,s);let a=n.x*Math.abs(ln.x)+n.y*Math.abs(ln.y)+n.z*Math.abs(ln.z),l=e.dot(ln),c=t.dot(ln),h=i.dot(ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cp=new ai,Lr=new S,co=new S,Gt=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Lr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(co)),this.expandByPoint(Lr.copy(e.center).sub(co))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new S,ho=new S,xs=new S,Hi=new S,uo=new S,_s=new S,po=new S,_n=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ho.copy(e).add(t).multiplyScalar(.5),xs.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(ho);let s=.5*e.distanceTo(t),o=-this.direction.dot(xs),a=Hi.dot(this.direction),l=-Hi.dot(xs),c=Hi.lengthSq(),h=Math.abs(1-o*o),d,u,p,f;if(h>0)if(d=o*l-a,u=o*a-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ho).addScaledVector(xs,u),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let i=_i.dot(this.direction),n=_i.dot(_i)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>n?null:((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>n?null:((a>i||i!=i)&&(i=a),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,n,s){uo.subVectors(t,e),_s.subVectors(i,e),po.crossVectors(uo,_s);let o,a=this.direction.dot(po);if(a>0){if(n)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}Hi.subVectors(this.origin,e);let l=o*this.direction.dot(_s.crossVectors(Hi,_s));if(l<0)return null;let c=o*this.direction.dot(uo.cross(Hi));if(c<0||l+c>a)return null;let h=-o*Hi.dot(po);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class r{constructor(e,t,i,n,s,o,a,l,c,h,d,u,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c,h,d,u,p,f,v,m)}set(e,t,i,n,s,o,a,l,c,h,d,u,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Bn.setFromMatrixColumn(e,0).length(),s=1/Bn.setFromMatrixColumn(e,1).length(),o=1/Bn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,p=o*d,f=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u+v*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,f=a*h,v=a*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,f=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,p=o*c,f=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,up)}lookAt(e,t,i){let n=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),ki.crossVectors(i,kt),ki.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),ki.crossVectors(i,kt)),ki.normalize(),ys.crossVectors(kt,ki),n[0]=ki.x,n[4]=ys.x,n[8]=kt.x,n[1]=ki.y,n[5]=ys.y,n[9]=kt.y,n[2]=ki.z,n[6]=ys.z,n[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],x=i[3],_=i[7],y=i[11],R=i[15],w=n[0],A=n[4],O=n[8],z=n[12],V=n[1],P=n[5],I=n[9],F=n[13],B=n[2],X=n[6],K=n[10],te=n[14],ee=n[3],le=n[7],_e=n[11],ne=n[15];return s[0]=o*w+a*V+l*B+c*ee,s[4]=o*A+a*P+l*X+c*le,s[8]=o*O+a*I+l*K+c*_e,s[12]=o*z+a*F+l*te+c*ne,s[1]=h*w+d*V+u*B+p*ee,s[5]=h*A+d*P+u*X+p*le,s[9]=h*O+d*I+u*K+p*_e,s[13]=h*z+d*F+u*te+p*ne,s[2]=f*w+v*V+m*B+g*ee,s[6]=f*A+v*P+m*X+g*le,s[10]=f*O+v*I+m*K+g*_e,s[14]=f*z+v*F+m*te+g*ne,s[3]=x*w+_*V+y*B+R*ee,s[7]=x*A+_*P+y*X+R*le,s[11]=x*O+_*I+y*K+R*_e,s[15]=x*z+_*F+y*te+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-n*c*d-s*a*u+i*c*u+n*a*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*o*u-n*o*p+n*c*h-s*l*h)+e[11]*(+t*c*d-t*a*p-s*o*d+i*o*p+s*a*h-i*c*h)+e[15]*(-n*a*h-t*l*d+t*a*u+n*o*d-i*o*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],x=d*m*c-v*u*c+v*l*p-a*m*p-d*l*g+a*u*g,_=f*u*c-h*m*c-f*l*p+o*m*p+h*l*g-o*u*g,y=h*v*c-f*d*c+f*a*p-o*v*p-h*a*g+o*d*g,R=f*d*l-h*v*l-f*a*u+o*v*u+h*a*m-o*d*m,w=t*x+i*_+n*y+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=x*A,e[1]=(v*u*s-d*m*s-v*n*p+i*m*p+d*n*g-i*u*g)*A,e[2]=(a*m*s-v*l*s+v*n*c-i*m*c-a*n*g+i*l*g)*A,e[3]=(d*l*s-a*u*s-d*n*c+i*u*c+a*n*p-i*l*p)*A,e[4]=_*A,e[5]=(h*m*s-f*u*s+f*n*p-t*m*p-h*n*g+t*u*g)*A,e[6]=(f*l*s-o*m*s-f*n*c+t*m*c+o*n*g-t*l*g)*A,e[7]=(o*u*s-h*l*s+h*n*c-t*u*c-o*n*p+t*l*p)*A,e[8]=y*A,e[9]=(f*d*s-h*v*s-f*i*p+t*v*p+h*i*g-t*d*g)*A,e[10]=(o*v*s-f*a*s+f*i*c-t*v*c-o*i*g+t*a*g)*A,e[11]=(h*a*s-o*d*s-h*i*c+t*d*c+o*i*p-t*a*p)*A,e[12]=R*A,e[13]=(h*v*n-f*d*n+f*i*u-t*v*u-h*i*m+t*d*m)*A,e[14]=(f*a*n-o*v*n-f*i*l+t*v*l+o*i*m-t*a*m)*A,e[15]=(o*d*n-h*a*n+h*i*l-t*d*l-o*i*u+t*a*u)*A,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,p=s*h,f=s*d,v=o*h,m=o*d,g=a*d,x=l*c,_=l*h,y=l*d,R=i.x,w=i.y,A=i.z;return n[0]=(1-(v+g))*R,n[1]=(p+y)*R,n[2]=(f-_)*R,n[3]=0,n[4]=(p-y)*w,n[5]=(1-(u+g))*w,n[6]=(m+x)*w,n[7]=0,n[8]=(f+_)*A,n[9]=(m-x)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Bn.set(n[0],n[1],n[2]).length(),o=Bn.set(n[4],n[5],n[6]).length(),a=Bn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],ti.copy(this);let l=1/s,c=1/o,h=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,n,s,o,a=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,f;if(a===ar)p=-(o+s)/(o-s),f=-2*o*s/(o-s);else{if(a!==ea)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);p=-o/(o-s),f=-o*s/(o-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(o-s),u=(t+e)*c,p=(i+n)*h,f,v;if(a===ar)f=(o+s)*d,v=-2*d;else{if(a!==ea)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=s*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bn=new S,ti=new Pe,hp=new S(0,0,0),up=new S(1,1,1),ki=new S,ys=new S,kt=new S,gh=new Pe,vh=new mt,Dt=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dt.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},dp=0,xh=new S,zn=new mt,yi=new Pe,Ms=new S,Ur=new S,pp=new S,fp=new mt,_h=new S(1,0,0),yh=new S(0,1,0),Mh=new S(0,0,1),Sh={type:"added"},mp={type:"removed"},Hn={type:"childadded",child:null},fo={type:"childremoved",child:null},Tt=class r extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new Dt,i=new mt,n=new S(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ne}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.multiply(zn),this}rotateOnWorldAxis(e,t){return zn.setFromAxisAngle(e,t),this.quaternion.premultiply(zn),this}rotateX(e){return this.rotateOnAxis(_h,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return xh.copy(e).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_h,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ms.copy(e):Ms.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ur,Ms,this.up):yi.lookAt(Ms,Ur,this.up),this.quaternion.setFromRotationMatrix(yi),n&&(yi.extractRotation(n.matrixWorld),zn.setFromRotationMatrix(yi),this.quaternion.premultiply(zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mp),fo.child=e,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Tt.DEFAULT_UP=new S(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new S,Mi=new S,mo=new S,Si=new S,kn=new S,Vn=new S,bh=new S,go=new S,vo=new S,xo=new S,_o=new Je,yo=new Je,Mo=new Je,Ti=class r{constructor(e=new S,t=new S,i=new S){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ii.subVectors(e,t),n.cross(ii);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){ii.subVectors(n,t),Mi.subVectors(i,t),mo.subVectors(e,t);let o=ii.dot(ii),a=ii.dot(Mi),l=ii.dot(mo),c=Mi.dot(Mi),h=Mi.dot(mo),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,f=(o*h-a*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,i,n,s,o,a,l){return this.getBarycoord(e,t,i,n,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return _o.setScalar(0),yo.setScalar(0),Mo.setScalar(0),_o.fromBufferAttribute(e,t),yo.fromBufferAttribute(e,i),Mo.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(_o,s.x),o.addScaledVector(yo,s.y),o.addScaledVector(Mo,s.z),o}static isFrontFacing(e,t,i,n){return ii.subVectors(i,t),Mi.subVectors(e,t),ii.cross(Mi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),.5*ii.cross(Mi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;kn.subVectors(n,i),Vn.subVectors(s,i),go.subVectors(e,i);let l=kn.dot(go),c=Vn.dot(go);if(l<=0&&c<=0)return t.copy(i);vo.subVectors(e,n);let h=kn.dot(vo),d=Vn.dot(vo);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(kn,o);xo.subVectors(e,s);let p=kn.dot(xo),f=Vn.dot(xo);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Vn,a);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return bh.subVectors(s,n),a=(d-h)/(d-h+(p-f)),t.copy(n).addScaledVector(bh,a);let g=1/(m+v+u);return o=v*g,a=u*g,t.copy(i).addScaledVector(kn,o).addScaledVector(Vn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function So(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ae=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ve.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Ve.workingColorSpace){if(e=yl(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=So(o,s,e+1/3),this.g=So(o,s,e),this.b=So(o,s,e-1/3)}return Ve.toWorkingColorSpace(this,n),this}setStyle(e,t=rt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let i=Nu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return Ve.fromWorkingColorSpace(Rt.copy(this),e),65536*Math.round(ft(255*Rt.r,0,255))+256*Math.round(ft(255*Rt.g,0,255))+Math.round(ft(255*Rt.b,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Rt.copy(this),t);let i=Rt.r,n=Rt.g,s=Rt.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=rt){Ve.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,i=Rt.g,n=Rt.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ss);let i=Wr(Vi.h,Ss.h,t),n=Wr(Vi.s,Ss.s,t),s=Wr(Vi.l,Ss.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new ae;ae.NAMES=Nu;var gp=0,Ai=class extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=fi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=Vo,this.blendEquation=fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Un,this.stencilZFail=Un,this.stencilZPass=Un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ko&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Un&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Un&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Un&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wt=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rg=vp();function vp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}var ht=new S,bs=new re,Ge=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXY(t,bs.x,bs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix3(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyMatrix4(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.applyNormalMatrix(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ht.fromBufferAttribute(this,t),ht.transformDirection(e),this.setXYZ(t,ht.x,ht.y,ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ke(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var ra=class extends Ge{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var sa=class extends Ge{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ee=class extends Ge{constructor(e,t,i){super(new Float32Array(e),t,i)}},xp=0,qt=new Pe,bo=new Tt,Gn=new S,Vt=new ai,Dr=new ai,_t=new S,Xe=class r extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Du(e)?sa:ra)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(_t.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(_t),_t.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(_t)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let i=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(_t.addVectors(Vt.min,Dr.min),Vt.expandByPoint(_t),_t.addVectors(Vt.max,Dr.max),Vt.expandByPoint(_t)):(Vt.expandByPoint(Dr.min),Vt.expandByPoint(Dr.max))}Vt.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)_t.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(_t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_t.fromBufferAttribute(a,c),l&&(Gn.fromBufferAttribute(e,c),_t.add(Gn)),n=Math.max(n,i.distanceToSquared(_t))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<i.count;O++)a[O]=new S,l[O]=new S;let c=new S,h=new S,d=new S,u=new re,p=new re,f=new re,v=new S,m=new S;function g(O,z,V){c.fromBufferAttribute(i,O),h.fromBufferAttribute(i,z),d.fromBufferAttribute(i,V),u.fromBufferAttribute(s,O),p.fromBufferAttribute(s,z),f.fromBufferAttribute(s,V),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let P=1/(p.x*f.y-f.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(P),a[O].add(v),a[z].add(v),a[V].add(v),l[O].add(m),l[z].add(m),l[V].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let O=0,z=x.length;O<z;++O){let V=x[O],P=V.start;for(let I=P,F=P+V.count;I<F;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new S,y=new S,R=new S,w=new S;function A(O){R.fromBufferAttribute(n,O),w.copy(R);let z=a[O];_.copy(z),_.sub(R.multiplyScalar(R.dot(z))).normalize(),y.crossVectors(w,z);let V=y.dot(l[O])<0?-1:1;o.setXYZW(O,_.x,_.y,_.z,V)}for(let O=0,z=x.length;O<z;++O){let V=x[O],P=V.start;for(let I=P,F=P+V.count;I<F;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new S,s=new S,o=new S,a=new S,l=new S,c=new S,h=new S,d=new S;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_t.fromBufferAttribute(e,t),_t.normalize(),e.setXYZ(t,_t.x,_t.y,_t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let g=0;g<h;g++)u[f++]=c[p++]}return new Ge(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=e(n[a],i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Th=new Pe,cn=new _n,Ts=new Gt,wh=new S,ws=new S,Es=new S,As=new S,To=new S,Rs=new S,Eh=new S,Cs=new S,we=class extends Tt{constructor(e=new Xe,t=new wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(s&&a){Rs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(To.fromBufferAttribute(d,e),o?Rs.addScaledVector(To,h):Rs.addScaledVector(To.sub(t),h))}t.add(Rs)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(s),cn.copy(e.ray).recast(e.near),Ts.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Ts,wh)===null||cn.origin.distanceToSquared(wh)>(e.far-e.near)**2))return;Th.copy(s).invert(),cn.copy(e.ray).applyMatrix4(Th),i.boundingBox!==null&&cn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,cn)}}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=o[m.materialIndex];for(let x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));x<_;x+=3)n=Ps(this,g,e,i,c,h,d,a.getX(x),a.getX(x+1),a.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);f<v;f+=3)n=Ps(this,o,e,i,c,h,d,a.getX(f),a.getX(f+1),a.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(o))for(let f=0,v=u.length;f<v;f++){let m=u[f],g=o[m.materialIndex];for(let x=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<_;x+=3)n=Ps(this,g,e,i,c,h,d,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)n=Ps(this,o,e,i,c,h,d,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Ps(r,e,t,i,n,s,o,a,l,c){r.getVertexPosition(a,ws),r.getVertexPosition(l,Es),r.getVertexPosition(c,As);let h=function(d,u,p,f,v,m,g,x){let _;if(_=u.side===1?f.intersectTriangle(g,m,v,!0,x):f.intersectTriangle(v,m,g,u.side===0,x),_===null)return null;Cs.copy(x),Cs.applyMatrix4(d.matrixWorld);let y=p.ray.origin.distanceTo(Cs);return y<p.near||y>p.far?null:{distance:y,point:Cs.clone(),object:d}}(r,e,t,i,ws,Es,As,Eh);if(h){let d=new S;Ti.getBarycoord(Eh,ws,Es,As,d),n&&(h.uv=Ti.getInterpolatedAttribute(n,a,l,c,d,new re)),s&&(h.uv1=Ti.getInterpolatedAttribute(s,a,l,c,d,new re)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,d,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new S,materialIndex:0};Ti.getNormal(ws,Es,As,u.normal),h.face=u,h.barycoord=d}return h}var Et=class r extends Xe{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;function f(v,m,g,x,_,y,R,w,A,O,z){let V=y/A,P=R/O,I=y/2,F=R/2,B=w/2,X=A+1,K=O+1,te=0,ee=0,le=new S;for(let _e=0;_e<K;_e++){let ne=_e*P-F;for(let se=0;se<X;se++){let he=se*V-I;le[v]=he*x,le[m]=ne*_,le[g]=B,c.push(le.x,le.y,le.z),le[v]=0,le[m]=0,le[g]=w>0?1:-1,h.push(le.x,le.y,le.z),d.push(se/A),d.push(1-_e/O),te+=1}}for(let _e=0;_e<O;_e++)for(let ne=0;ne<A;ne++){let se=u+ne+X*_e,he=u+ne+X*(_e+1),ce=u+(ne+1)+X*(_e+1),oe=u+(ne+1)+X*_e;l.push(se,he,oe),l.push(he,ce,oe),ee+=6}a.addGroup(p,ee,z),p+=ee,u+=te}f("z","y","x",-1,-1,i,t,e,o,s,0),f("z","y","x",1,-1,i,t,-e,o,s,1),f("x","z","y",1,1,e,i,t,n,o,2),f("x","z","y",1,-1,e,i,-t,n,o,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function or(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Lt(r){let e={};for(let t=0;t<r.length;t++){let i=or(r[t]);for(let n in i)e[n]=i[n]}return e}function Ou(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var Ki={clone:or,merge:Lt},et=class extends Ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Qr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ar}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new S,Ah=new re,Rh=new re,yt=class extends Qr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*$r*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Qn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*$r*Math.atan(Math.tan(.5*Qn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Ah,Rh),t.subVectors(Rh,Ah)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Qn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wn=-90,Tl=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new yt(Wn,1,e,t);n.layers=this.layers,this.add(n);let s=new yt(Wn,1,e,t);s.layers=this.layers,this.add(s);let o=new yt(Wn,1,e,t);o.layers=this.layers,this.add(o);let a=new yt(Wn,1,e,t);a.layers=this.layers,this.add(a);let l=new yt(Wn,1,e,t);l.layers=this.layers,this.add(l);let c=new yt(Wn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ar)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ea)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,o),e.setRenderTarget(i,2,n),e.render(t,a),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},aa=class extends Bt{constructor(e,t,i,n,s,o,a,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ir,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wl=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new aa(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Et(5,5,5),s=new et({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let o=new we(n,s),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=wi),new Tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}},wo=new S,_p=new S,yp=new Ne,bi=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=wo.subVectors(i,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yp.getNormalMatrix(e),n=this.coplanarPoint(wo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hn=new Gt,Is=new S,lr=class{constructor(e=new bi,t=new bi,i=new bi,n=new bi,s=new bi,o=new bi){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],f=n[9],v=n[10],m=n[11],g=n[12],x=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-s,u-c,m-p,y-g).normalize(),i[1].setComponents(l+s,u+c,m+p,y+g).normalize(),i[2].setComponents(l+o,u+h,m+f,y+x).normalize(),i[3].setComponents(l-o,u-h,m-f,y-x).normalize(),i[4].setComponents(l-a,u-d,m-v,y-_).normalize(),t===ar)i[5].setComponents(l+a,u+d,m+v,y+_).normalize();else{if(t!==ea)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(a,d,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(e){return hn.center.set(0,0,0),hn.radius=.7071067811865476,hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Is.x=n.normal.x>0?e.max.x:e.min.x,Is.y=n.normal.y>0?e.max.y:e.min.y,Is.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Is)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fu(){let r=null,e=!1,t=null,i=null;function n(s,o){t(s,o),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Mp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,function(s,o){let a=s.array,l=s.usage,c=a.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(o,h),r.bufferData(o,a,l),s.onUploadCallback(),a instanceof Float32Array)d=r.FLOAT;else if(a instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=r.SHORT;else if(a instanceof Uint32Array)d=r.UNSIGNED_INT;else if(a instanceof Int32Array)d=r.INT;else if(a instanceof Int8Array)d=r.BYTE;else if(a instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}}(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let l=o.array,c=o.updateRanges;if(r.bindBuffer(a,s),c.length===0)r.bufferSubData(a,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var zt=class r extends Xe{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=e/a,u=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*u-o;for(let _=0;_<c;_++){let y=_*d-s;f.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let _=x+c*g,y=x+c*(g+1),R=x+1+c*(g+1),w=x+1+c*g;p.push(_,y,w),p.push(y,R,w)}this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},fe={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ui={basic:{uniforms:Lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ae(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Lt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Lt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Lt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ae(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Lt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Lt([fe.points,fe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Lt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Lt([fe.common,fe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Lt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Lt([fe.sprite,fe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Lt([fe.common,fe.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Lt([fe.lights,fe.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ui.physical={uniforms:Lt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Ls={r:0,b:0,g:0},un=new Dt,Sp=new Pe;function bp(r,e,t,i,n,s,o){let a=new ae(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB(Ls,Ou(r)),i.buffers.color.setClear(Ls.r,Ls.g,Ls.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(m,g=1){a.set(m),h=g,v(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(a,h)},render:function(m){let g=!1,x=f(m);x===null?v(a,h):x&&x.isColor&&(v(x,1),g=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===wa)?(c===void 0&&(c=new we(new Et(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:or(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),un.copy(g.backgroundRotation),un.x*=-1,un.y*=-1,un.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(un)),c.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Ze,d===x&&u===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new we(new zt(2,2),new et({name:"BackgroundMaterial",uniforms:or(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(x.colorSpace)!==Ze,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Tp(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,o=!1;function a(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let x=[],_=[],y=[];for(let R=0;R<t;R++)x[R]=0,_[R]=0,y[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,_=g.length;x<_;x++)g[x]=0}function d(g){u(g,0)}function u(g,x){let _=s.newAttributes,y=s.enabledAttributes,R=s.attributeDivisors;_[g]=1,y[g]===0&&(r.enableVertexAttribArray(g),y[g]=1),R[g]!==x&&(r.vertexAttribDivisor(g,x),R[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let _=0,y=x.length;_<y;_++)x[_]!==g[_]&&(r.disableVertexAttribArray(_),x[_]=0)}function f(g,x,_,y,R,w,A){A===!0?r.vertexAttribIPointer(g,x,_,R,w):r.vertexAttribPointer(g,x,_,y,R,w)}function v(){m(),o=!0,s!==n&&(s=n,a(s.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,x,_,y,R){let w=!1,A=function(O,z,V){let P=V.wireframe===!0,I=i[O.id];I===void 0&&(I={},i[O.id]=I);let F=I[z.id];F===void 0&&(F={},I[z.id]=F);let B=F[P];return B===void 0&&(B=c(r.createVertexArray()),F[P]=B),B}(y,_,x);s!==A&&(s=A,a(s.object)),w=function(O,z,V,P){let I=s.attributes,F=z.attributes,B=0,X=V.getAttributes();for(let K in X)if(X[K].location>=0){let te=I[K],ee=F[K];if(ee===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor)),te===void 0||te.attribute!==ee||ee&&te.data!==ee.data)return!0;B++}return s.attributesNum!==B||s.index!==P}(g,y,_,R),w&&function(O,z,V,P){let I={},F=z.attributes,B=0,X=V.getAttributes();for(let K in X)if(X[K].location>=0){let te=F[K];te===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&(te=O.instanceColor));let ee={};ee.attribute=te,te&&te.data&&(ee.data=te.data),I[K]=ee,B++}s.attributes=I,s.attributesNum=B,s.index=P}(g,y,_,R),R!==null&&e.update(R,r.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,function(O,z,V,P){h();let I=P.attributes,F=V.getAttributes(),B=z.defaultAttributeValues;for(let X in F){let K=F[X];if(K.location>=0){let te=I[X];if(te===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(te=O.instanceColor)),te!==void 0){let ee=te.normalized,le=te.itemSize,_e=e.get(te);if(_e===void 0)continue;let ne=_e.buffer,se=_e.type,he=_e.bytesPerElement,ce=se===r.INT||se===r.UNSIGNED_INT||te.gpuType===Mc;if(te.isInterleavedBufferAttribute){let oe=te.data,b=oe.stride,M=te.offset;if(oe.isInstancedInterleavedBuffer){for(let D=0;D<K.locationSize;D++)u(K.location+D,oe.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let D=0;D<K.locationSize;D++)d(K.location+D);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let D=0;D<K.locationSize;D++)f(K.location+D,le/K.locationSize,se,ee,b*he,(M+le/K.locationSize*D)*he,ce)}else{if(te.isInstancedBufferAttribute){for(let oe=0;oe<K.locationSize;oe++)u(K.location+oe,te.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let oe=0;oe<K.locationSize;oe++)d(K.location+oe);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let oe=0;oe<K.locationSize;oe++)f(K.location+oe,le/K.locationSize,se,ee,le*he,le/K.locationSize*oe*he,ce)}}else if(B!==void 0){let ee=B[X];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(K.location,ee);break;case 3:r.vertexAttrib3fv(K.location,ee);break;case 4:r.vertexAttrib4fv(K.location,ee);break;default:r.vertexAttrib1fv(K.location,ee)}}}}p()}(g,x,_,y),R!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let x=i[g];for(let _ in x){let y=x[_];for(let R in y)l(y[R].object),delete y[R];delete x[_]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let _ in x){let y=x[_];for(let R in y)l(y[R].object),delete y[R];delete x[_]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let _=i[x];if(_[g.id]===void 0)continue;let y=_[g.id];for(let R in y)l(y[R].object),delete y[R];delete _[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function wp(r,e,t){let i;function n(s,o,a){a!==0&&(r.drawArraysInstanced(i,s,o,a),t.update(o,i,a))}this.setMode=function(s){i=s},this.render=function(s,o){r.drawArrays(i,s,o),t.update(o,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,o,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,o,a,l){if(a===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,o,0,l,0,a);let h=0;for(let d=0;d<a;d++)h+=o[d]*l[d];t.update(h,i,1)}}}function Ep(r,e,t,i){let n;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(u){return u===pi||i.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==ji&&i.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==di&&!p)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Ap(r){let e=this,t=null,i=0,n=!1,s=!1,o=new bi,a=new Ne,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=u+4*f,g=d.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,_=u;x!==f;++x,_+=4)o.copy(h[x]).applyMatrix4(g,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||s&&!v)s?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}();else{let g=s?0:i,x=4*g,_=m.clippingState||null;l.value=_,_=c(p,d,x,u);for(let y=0;y!==x;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function Rp(r){let e=new WeakMap;function t(n,s){return s===Go?n.mapping=ir:s===Wo&&(n.mapping=nr),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===Go||s===Wo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let o=n.image;if(o&&o.height>0){let a=new wl(o.height);return a.fromEquirectangularTexture(r,n),e.set(n,a),n.addEventListener("dispose",i),t(a.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var cr=class extends Qr{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ch=[.125,.215,.35,.446,.526,.582],Nr=20,Eo=new cr,Ph=new ae,Ao=null,Ro=0,Co=0,Po=!1,pn=(1+Math.sqrt(5))/2,Xn=1/pn,Ih=[new S(-pn,Xn,0),new S(pn,Xn,0),new S(-Xn,0,pn),new S(Xn,0,pn),new S(0,pn,-Xn),new S(0,pn,Xn),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Yi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,e.scissorTest=!1,Us(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:li,format:pi,colorSpace:gr,depthBuffer:!1},n=Lh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(o){let a=[],l=[],c=[],h=o,d=o-4+1+Ch.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>o-4?f=Ch[u-o+4-1]:u===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,y=6,R=3,w=2,A=1,O=new Float32Array(R*y*_),z=new Float32Array(w*y*_),V=new Float32Array(A*y*_);for(let I=0;I<_;I++){let F=I%3*2/3-1,B=I>2?0:-1,X=[F,B,0,F+2/3,B,0,F+2/3,B+1,0,F,B,0,F+2/3,B+1,0,F,B+1,0];O.set(X,R*y*I),z.set(x,w*y*I);let K=[I,I,I,I,I,I];V.set(K,A*y*I)}let P=new Xe;P.setAttribute("position",new Ge(O,R)),P.setAttribute("uv",new Ge(z,w)),P.setAttribute("faceIndex",new Ge(V,A)),a.push(P),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}}(s)),this._blurMaterial=function(o,a,l){let c=new Float32Array(Nr),h=new S(0,1,0);return new et({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return n}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,i,n){let s=new yt(90,1,t,i),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Ph),l.toneMapping=0,l.autoClear=!1;let d=new wt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new we(new Et,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Ph),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,o[v],0),s.lookAt(a[v],0,0)):m===1?(s.up.set(0,0,o[v]),s.lookAt(0,a[v],0)):(s.up.set(0,o[v],0),s.lookAt(0,0,a[v]));let g=this._cubeSize;Us(n,m*g,v>2?g:0,g,g),l.setRenderTarget(n),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===ir||e.mapping===nr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());let s=n?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let a=this._cubeSize;Us(t,0,0,3*a,2*a),i.setRenderTarget(t),i.render(o,Eo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ih[(n-s-1)%Ih.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,n,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,n,"latitudinal",s),this._halfBlur(o,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new we(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):Nr;v>Nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<Nr;++y){let R=y/f,w=Math.exp(-R*R/2);m.push(w),y===0?g+=w:y<v&&(g+=2*w)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-i;let _=this._sizeLods[n];Us(t,3*_*(n>x-4?n-x+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Eo)}};function Lh(r,e,t){let i=new Ut(r,e,t);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Us(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Uh(){return new et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Dh(){return new et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function Cp(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let o=e.get(s);o!==void 0&&(e.delete(s),o.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,o=s===Go||s===Wo,a=s===ir||s===nr;if(o||a){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new Yi(r)),l=o?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return o&&h&&h.height>0||a&&h&&function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p}(h)?(t===null&&(t=new Yi(r)),l=o?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Pp(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Gr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Ip(r,e,t,i){let n={},s=new WeakMap;function o(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",o),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function a(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],_=v[m+1],y=v[m+2];c.push(x,_,_,y,y,x)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,_=m+1,y=m+2;c.push(x,_,_,y,y,x)}}}let p=new(Du(c)?sa:ra)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",o),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return s.get(l)}}}function Lp(r,e,t){let i,n,s;function o(a,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,a*s,c),t.update(l,i,c))}this.setMode=function(a){i=a},this.setIndex=function(a){n=a.type,s=a.bytesPerElement},this.render=function(a,l){r.drawElements(i,l,n,a*s),t.update(l,i,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,a,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<a.length;u++)o(a[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,n,a,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function Up(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Dp(r,e,t){let i=new WeakMap,n=new Je;return{update:function(s,o,a){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==h){let O=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let _=o.attributes.position.count*x,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*y*4*h),w=new na(R,_,y,h);w.type=di,w.needsUpdate=!0;let A=4*x;for(let z=0;z<h;z++){let V=v[z],P=m[z],I=g[z],F=_*y*4*z;for(let B=0;B<V.count;B++){let X=B*A;u===!0&&(n.fromBufferAttribute(V,B),R[F+X+0]=n.x,R[F+X+1]=n.y,R[F+X+2]=n.z,R[F+X+3]=0),p===!0&&(n.fromBufferAttribute(P,B),R[F+X+4]=n.x,R[F+X+5]=n.y,R[F+X+6]=n.z,R[F+X+7]=0),f===!0&&(n.fromBufferAttribute(I,B),R[F+X+8]=n.x,R[F+X+9]=n.y,R[F+X+10]=n.z,R[F+X+11]=I.itemSize===4?n.w:1)}}d={count:h,texture:w,size:new re(_,y)},i.set(o,d),o.addEventListener("dispose",O)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(r,"morphTargetBaseInfluence",p),a.getUniforms().setValue(r,"morphTargetInfluences",l)}a.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),a.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function Np(r,e,t,i){let n=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:function(o){let a=i.render.frame,l=o.geometry,c=e.get(o,l);if(n.get(c)!==a&&(e.update(c),n.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),n.get(o)!==a&&(t.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,r.ARRAY_BUFFER),n.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;n.get(h)!==a&&(h.update(),n.set(h,a))}return c},dispose:function(){n=new WeakMap}}}var oa=class extends Bt{constructor(e,t,i,n,s,o,a,l,c,h=1026){if(h!==Jr&&h!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Jr&&(i=xn),i===void 0&&h===sr&&(i=rr),super(null,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bu=new Bt,Nh=new oa(1,1),zu=new na,Hu=new bl,ku=new aa,Oh=[],Fh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Hh=new Float32Array(4);function vr(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Oh[n];if(s===void 0&&(s=new Float32Array(n),Oh[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function gt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function vt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Aa(r,e){let t=Fh[e];t===void 0&&(t=new Int32Array(e),Fh[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Op(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Fp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2fv(this.addr,e),vt(t,e)}}function Bp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;r.uniform3fv(this.addr,e),vt(t,e)}}function zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4fv(this.addr,e),vt(t,e)}}function Hp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;Hh.set(i),r.uniformMatrix2fv(this.addr,!1,Hh),vt(t,i)}}function kp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;zh.set(i),r.uniformMatrix3fv(this.addr,!1,zh),vt(t,i)}}function Vp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;Bh.set(i),r.uniformMatrix4fv(this.addr,!1,Bh),vt(t,i)}}function Gp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Wp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2iv(this.addr,e),vt(t,e)}}function Xp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;r.uniform3iv(this.addr,e),vt(t,e)}}function jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4iv(this.addr,e),vt(t,e)}}function qp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Yp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2uiv(this.addr,e),vt(t,e)}}function Zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;r.uniform3uiv(this.addr,e),vt(t,e)}}function Jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4uiv(this.addr,e),vt(t,e)}}function $p(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Nh.compareFunction=515,s=Nh):s=Bu,t.setTexture2D(e||s,n)}function Kp(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Hu,n)}function Qp(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||ku,n)}function ef(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||zu,n)}function tf(r,e){r.uniform1fv(this.addr,e)}function nf(r,e){let t=vr(e,this.size,2);r.uniform2fv(this.addr,t)}function rf(r,e){let t=vr(e,this.size,3);r.uniform3fv(this.addr,t)}function sf(r,e){let t=vr(e,this.size,4);r.uniform4fv(this.addr,t)}function af(r,e){let t=vr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function of(r,e){let t=vr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function lf(r,e){let t=vr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function cf(r,e){r.uniform1iv(this.addr,e)}function hf(r,e){r.uniform2iv(this.addr,e)}function uf(r,e){r.uniform3iv(this.addr,e)}function df(r,e){r.uniform4iv(this.addr,e)}function pf(r,e){r.uniform1uiv(this.addr,e)}function ff(r,e){r.uniform2uiv(this.addr,e)}function mf(r,e){r.uniform3uiv(this.addr,e)}function gf(r,e){r.uniform4uiv(this.addr,e)}function vf(r,e,t){let i=this.cache,n=e.length,s=Aa(t,n);gt(i,s)||(r.uniform1iv(this.addr,s),vt(i,s));for(let o=0;o!==n;++o)t.setTexture2D(e[o]||Bu,s[o])}function xf(r,e,t){let i=this.cache,n=e.length,s=Aa(t,n);gt(i,s)||(r.uniform1iv(this.addr,s),vt(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||Hu,s[o])}function _f(r,e,t){let i=this.cache,n=e.length,s=Aa(t,n);gt(i,s)||(r.uniform1iv(this.addr,s),vt(i,s));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||ku,s[o])}function yf(r,e,t){let i=this.cache,n=e.length,s=Aa(t,n);gt(i,s)||(r.uniform1iv(this.addr,s),vt(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||zu,s[o])}var El=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=function(n){switch(n){case 5126:return Op;case 35664:return Fp;case 35665:return Bp;case 35666:return zp;case 35674:return Hp;case 35675:return kp;case 35676:return Vp;case 5124:case 35670:return Gp;case 35667:case 35671:return Wp;case 35668:case 35672:return Xp;case 35669:case 35673:return jp;case 5125:return qp;case 36294:return Yp;case 36295:return Zp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Qp;case 36289:case 36303:case 36311:case 36292:return ef}}(t.type)}},Al=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(n){switch(n){case 5126:return tf;case 35664:return nf;case 35665:return rf;case 35666:return sf;case 35674:return af;case 35675:return of;case 35676:return lf;case 5124:case 35670:return cf;case 35667:case 35671:return hf;case 35668:case 35672:return uf;case 35669:case 35673:return df;case 5125:return pf;case 36294:return ff;case 36295:return mf;case 36296:return gf;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return _f;case 36289:case 36303:case 36311:case 36292:return yf}}(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},Io=/(\w+)(\])?(\[|\.)?/g;function kh(r,e){r.seq.push(e),r.map[e.id]=e}function Mf(r,e,t){let i=r.name,n=i.length;for(Io.lastIndex=0;;){let s=Io.exec(i),o=Io.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===n){kh(t,c===void 0?new El(a,r,e):new Al(a,r,e));break}{let h=t.map[a];h===void 0&&(h=new Rl(a),kh(t,h)),t=h}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Mf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function Vh(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Sf=0,Gh=new Ne;function Wh(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+function(a,l){let c=a.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(e),o)}return n}function bf(r,e){let t=function(i){Ve._getMatrix(Gh,Ve.workingColorSpace,i);let n=`mat3( ${Gh.elements.map(s=>s.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Ea:return[n,"LinearTransferOETF"];case Ze:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}}(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tf(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ds=new S;function wf(){return Ve.getLuminanceCoefficients(Ds),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ds.x.toFixed(4)}, ${Ds.y.toFixed(4)}, ${Ds.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Or(r){return r!==""}function Xh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ef=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(r){return r.replace(Ef,Rf)}var Af=new Map;function Rf(r,e){let t=Oe[e];if(t===void 0){let i=Af.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Cl(t)}var Cf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(r){return r.replace(Cf,Pf)}function Pf(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Yh(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function If(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=function(P){let I="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===1?I="SHADOWMAP_TYPE_PCF":P.shadowMapType===2?I="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===3&&(I="SHADOWMAP_TYPE_VSM"),I}(t),c=function(P){let I="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case ir:case nr:I="ENVMAP_TYPE_CUBE";break;case wa:I="ENVMAP_TYPE_CUBE_UV"}return I}(t),h=function(P){let I="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===nr&&(I="ENVMAP_MODE_REFRACTION"),I}(t),d=function(P){let I="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case 0:I="ENVMAP_BLENDING_MULTIPLY";break;case 1:I="ENVMAP_BLENDING_MIX";break;case 2:I="ENVMAP_BLENDING_ADD"}return I}(t),u=function(P){let I=P.envMapCubeUVHeight;if(I===null)return null;let F=Math.log2(I)-2,B=1/I;return{texelWidth:1/(3*Math.max(Math.pow(2,F),112)),texelHeight:B,maxMip:F}}(t),p=function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}(t),f=function(P){let I=[];for(let F in P){let B=P[F];B!==!1&&I.push("#define "+F+" "+B)}return I.join(`
`)}(s),v=n.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Or).join(`
`),g.length>0&&(g+=`
`)):(m=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),g=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Oe.tonemapping_pars_fragment:"",t.toneMapping!==0?Tf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,bf("linearToOutputTexel",t.outputColorSpace),wf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),o=Cl(o),o=Xh(o,t),o=jh(o,t),a=Cl(a),a=Xh(a,t),a=jh(a,t),o=qh(o),a=qh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+o,y=x+g+a,R=Vh(n,n.VERTEX_SHADER,_),w=Vh(n,n.FRAGMENT_SHADER,y);function A(P){if(r.debug.checkShaderErrors){let I=n.getProgramInfoLog(v).trim(),F=n.getShaderInfoLog(R).trim(),B=n.getShaderInfoLog(w).trim(),X=!0,K=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,R,w);else{let te=Wh(n,R,"vertex"),ee=Wh(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+te+`
`+ee)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):F!==""&&B!==""||(K=!1);K&&(P.diagnostics={runnable:X,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:g}})}n.deleteShader(R),n.deleteShader(w),O=new tr(n,v),z=function(I,F){let B={},X=I.getProgramParameter(F,I.ACTIVE_ATTRIBUTES);for(let K=0;K<X;K++){let te=I.getActiveAttrib(F,K),ee=te.name,le=1;te.type===I.FLOAT_MAT2&&(le=2),te.type===I.FLOAT_MAT3&&(le=3),te.type===I.FLOAT_MAT4&&(le=4),B[ee]={type:te.type,location:I.getAttribLocation(F,ee),locationSize:le}}return B}(n,v)}let O,z;n.attachShader(v,R),n.attachShader(v,w),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return O===void 0&&A(this),O},this.getAttributes=function(){return z===void 0&&A(this),z};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=n.getProgramParameter(v,37297)),V},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var Lf=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Il(e),t.set(e,i)),i}},Il=class{constructor(e){this.id=Lf++,this.code=e,this.usedTimes=0}};function Uf(r,e,t,i,n,s,o){let a=new Kr,l=new Pl,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,_,y){let R=_.fog,w=y.geometry,A=m.isMeshStandardMaterial?_.environment:null,O=(m.isMeshStandardMaterial?t:e).get(m.envMap||A),z=O&&O.mapping===wa?O.image.height:null,V=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let P=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,I=P!==void 0?P.length:0,F,B,X,K,te=0;if(w.morphAttributes.position!==void 0&&(te=1),w.morphAttributes.normal!==void 0&&(te=2),w.morphAttributes.color!==void 0&&(te=3),V){let xt=ui[V];F=xt.vertexShader,B=xt.fragmentShader}else F=m.vertexShader,B=m.fragmentShader,l.update(m),X=l.getVertexShaderID(m),K=l.getFragmentShaderID(m);let ee=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),_e=y.isInstancedMesh===!0,ne=y.isBatchedMesh===!0,se=!!m.map,he=!!m.matcap,ce=!!O,oe=!!m.aoMap,b=!!m.lightMap,M=!!m.bumpMap,D=!!m.normalMap,N=!!m.displacementMap,C=!!m.emissiveMap,L=!!m.metalnessMap,T=!!m.roughnessMap,U=m.anisotropy>0,H=m.clearcoat>0,Y=m.dispersion>0,k=m.iridescence>0,Z=m.sheen>0,Q=m.transmission>0,ie=U&&!!m.anisotropyMap,ue=H&&!!m.clearcoatMap,de=H&&!!m.clearcoatNormalMap,me=H&&!!m.clearcoatRoughnessMap,Me=k&&!!m.iridescenceMap,Ae=k&&!!m.iridescenceThicknessMap,De=Z&&!!m.sheenColorMap,Te=Z&&!!m.sheenRoughnessMap,Fe=!!m.specularMap,Ue=!!m.specularColorMap,je=!!m.specularIntensityMap,xe=Q&&!!m.transmissionMap,Re=Q&&!!m.thicknessMap,ze=!!m.gradientMap,Mt=!!m.alphaMap,Xt=m.alphaTest>0,ct=!!m.alphaHash,at=!!m.extensions,Ft=0;m.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(Ft=r.toneMapping));let W={shaderID:V,shaderType:m.type,shaderName:m.name,vertexShader:F,fragmentShader:B,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ne,batchingColor:ne&&y._colorsTexture!==null,instancing:_e,instancingColor:_e&&y.instanceColor!==null,instancingMorph:_e&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:gr,alphaToCoverage:!!m.alphaToCoverage,map:se,matcap:he,envMap:ce,envMapMode:ce&&O.mapping,envMapCubeUVHeight:z,aoMap:oe,lightMap:b,bumpMap:M,normalMap:D,displacementMap:u&&N,emissiveMap:C,normalMapObjectSpace:D&&m.normalMapType===1,normalMapTangentSpace:D&&m.normalMapType===0,metalnessMap:L,roughnessMap:T,anisotropy:U,anisotropyMap:ie,clearcoat:H,clearcoatMap:ue,clearcoatNormalMap:de,clearcoatRoughnessMap:me,dispersion:Y,iridescence:k,iridescenceMap:Me,iridescenceThicknessMap:Ae,sheen:Z,sheenColorMap:De,sheenRoughnessMap:Te,specularMap:Fe,specularColorMap:Ue,specularIntensityMap:je,transmission:Q,transmissionMap:xe,thicknessMap:Re,gradientMap:ze,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Xt,alphaHash:ct,combine:m.combine,mapUv:se&&v(m.map.channel),aoMapUv:oe&&v(m.aoMap.channel),lightMapUv:b&&v(m.lightMap.channel),bumpMapUv:M&&v(m.bumpMap.channel),normalMapUv:D&&v(m.normalMap.channel),displacementMapUv:N&&v(m.displacementMap.channel),emissiveMapUv:C&&v(m.emissiveMap.channel),metalnessMapUv:L&&v(m.metalnessMap.channel),roughnessMapUv:T&&v(m.roughnessMap.channel),anisotropyMapUv:ie&&v(m.anisotropyMap.channel),clearcoatMapUv:ue&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:de&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(m.sheenRoughnessMap.channel),specularMapUv:Fe&&v(m.specularMap.channel),specularColorMapUv:Ue&&v(m.specularColorMap.channel),specularIntensityMapUv:je&&v(m.specularIntensityMap.channel),transmissionMapUv:xe&&v(m.transmissionMap.channel),thicknessMapUv:Re&&v(m.thicknessMap.channel),alphaMapUv:Mt&&v(m.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(D||U),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!w.attributes.uv&&(se||Mt),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:le,skinning:y.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:te,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ft,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&Ve.getTransfer(m.map.colorSpace)===Ze,decodeVideoTextureEmissive:C&&m.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(m.emissiveMap.colorSpace)===Ze,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:at&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&m.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&(function(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}(g,m),function(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}(g,m),g.push(r.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let _=ui[g];x=Ki.clone(_.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let _=0,y=h.length;_<y;_++){let R=h[_];if(R.cacheKey===g){x=R,++x.usedTimes;break}}return x===void 0&&(x=new If(r,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Df(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Nf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Zh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Jh(){let r=[],e=0,t=[],i=[],n=[];function s(o,a,l,c,h,d){let u=r[e];return u===void 0?(u={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:d},r[e]=u):(u.id=o.id,u.object=o,u.geometry=a,u.material=l,u.groupOrder=c,u.renderOrder=o.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let o=e,a=r.length;o<a;o++){let l=r[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){t.length>1&&t.sort(o||Nf),i.length>1&&i.sort(a||Zh),n.length>1&&n.sort(a||Zh)}}}function Of(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Jh,r.set(e,[n])):t>=i.length?(n=new Jh,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function Ff(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new ae};break;case"SpotLight":t={position:new S,direction:new S,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":t={color:new ae,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var Bf=0;function zf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Hf(r){let e=new Ff,t=function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)i.probe.push(new S);let n=new S,s=new Pe,o=new Pe;return{setup:function(a){let l=0,c=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,u=0,p=0,f=0,v=0,m=0,g=0,x=0,_=0,y=0,R=0;a.sort(zf);for(let A=0,O=a.length;A<O;A++){let z=a[A],V=z.color,P=z.intensity,I=z.distance,F=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)l+=V.r*P,c+=V.g*P,h+=V.b*P;else if(z.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(z.sh.coefficients[B],P);R++}else if(z.isDirectionalLight){let B=e.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let X=z.shadow,K=t.get(z);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=z.shadow.matrix,m++}i.directional[d]=B,d++}else if(z.isSpotLight){let B=e.get(z);B.position.setFromMatrixPosition(z.matrixWorld),B.color.copy(V).multiplyScalar(P),B.distance=I,B.coneCos=Math.cos(z.angle),B.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),B.decay=z.decay,i.spot[p]=B;let X=z.shadow;if(z.map&&(i.spotLightMap[_]=z.map,_++,X.updateMatrices(z),z.castShadow&&y++),i.spotLightMatrix[p]=X.matrix,z.castShadow){let K=t.get(z);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.spotShadow[p]=K,i.spotShadowMap[p]=F,x++}p++}else if(z.isRectAreaLight){let B=e.get(z);B.color.copy(V).multiplyScalar(P),B.halfWidth.set(.5*z.width,0,0),B.halfHeight.set(0,.5*z.height,0),i.rectArea[f]=B,f++}else if(z.isPointLight){let B=e.get(z);if(B.color.copy(z.color).multiplyScalar(z.intensity),B.distance=z.distance,B.decay=z.decay,z.castShadow){let X=z.shadow,K=t.get(z);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,i.pointShadow[u]=K,i.pointShadowMap[u]=F,i.pointShadowMatrix[u]=z.shadow.matrix,g++}i.point[u]=B,u++}else if(z.isHemisphereLight){let B=e.get(z);B.skyColor.copy(z.color).multiplyScalar(P),B.groundColor.copy(z.groundColor).multiplyScalar(P),i.hemi[v]=B,v++}}f>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let w=i.hash;w.directionalLength===d&&w.pointLength===u&&w.spotLength===p&&w.rectAreaLength===f&&w.hemiLength===v&&w.numDirectionalShadows===m&&w.numPointShadows===g&&w.numSpotShadows===x&&w.numSpotMaps===_&&w.numLightProbes===R||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=R,w.directionalLength=d,w.pointLength=u,w.spotLength=p,w.rectAreaLength=f,w.hemiLength=v,w.numDirectionalShadows=m,w.numPointShadows=g,w.numSpotShadows=x,w.numSpotMaps=_,w.numLightProbes=R,i.version=Bf++)},setupView:function(a,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=a.length;v<m;v++){let g=a[v];if(g.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(f),c++}else if(g.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(f),d++}else if(g.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),o.identity(),s.copy(g.matrixWorld),s.premultiply(f),o.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),u++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),p++}}},state:i}}function $h(r){let e=new Hf(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function kf(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new $h(r),e.set(t,[s])):i>=n.length?(s=new $h(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var Ll=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ul=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vf(r,e,t){let i=new lr,n=new re,s=new re,o=new Je,a=new Ll({depthPacking:3201}),l=new Ul,c={},h=t.maxTextureSize,d={[_c]:1,[yc]:0,[$i]:2},u=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Xe;f.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(w,A){let O=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ut(n.x,n.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(A,null,O,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(A,null,O,p,v,null)}function _(w,A,O,z){let V=null,P=O.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)V=P;else if(V=O.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let I=V.uuid,F=A.uuid,B=c[I];B===void 0&&(B={},c[I]=B);let X=B[F];X===void 0&&(X=V.clone(),B[F]=X,A.addEventListener("dispose",R)),V=X}return V.visible=A.visible,V.wireframe=A.wireframe,V.side=z===3?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:d[A.side],V.alphaMap=A.alphaMap,V.alphaTest=A.alphaTest,V.map=A.map,V.clipShadows=A.clipShadows,V.clippingPlanes=A.clippingPlanes,V.clipIntersection=A.clipIntersection,V.displacementMap=A.displacementMap,V.displacementScale=A.displacementScale,V.displacementBias=A.displacementBias,V.wireframeLinewidth=A.wireframeLinewidth,V.linewidth=A.linewidth,O.isPointLight===!0&&V.isMeshDistanceMaterial===!0&&(r.properties.get(V).light=O),V}function y(w,A,O,z,V){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&V===3)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld);let I=e.update(w),F=w.material;if(Array.isArray(F)){let B=I.groups;for(let X=0,K=B.length;X<K;X++){let te=B[X],ee=F[te.materialIndex];if(ee&&ee.visible){let le=_(w,ee,z,V);w.onBeforeShadow(r,w,A,O,I,le,te),r.renderBufferDirect(O,null,I,le,w,te),w.onAfterShadow(r,w,A,O,I,le,te)}}}else if(F.visible){let B=_(w,F,z,V);w.onBeforeShadow(r,w,A,O,I,B,null),r.renderBufferDirect(O,null,I,B,w,null),w.onAfterShadow(r,w,A,O,I,B,null)}}let P=w.children;for(let I=0,F=P.length;I<F;I++)y(P[I],A,O,z,V)}function R(w){w.target.removeEventListener("dispose",R);for(let A in c){let O=c[A],z=w.target.uuid;z in O&&(O[z].dispose(),delete O[z])}}this.render=function(w,A,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let z=r.getRenderTarget(),V=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),I=r.state;I.setBlending(0),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=g!==3&&this.type===3,B=g===3&&this.type!==3;for(let X=0,K=w.length;X<K;X++){let te=w[X],ee=te.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;n.copy(ee.mapSize);let le=ee.getFrameExtents();if(n.multiply(le),s.copy(ee.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/le.x),n.x=s.x*le.x,ee.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/le.y),n.y=s.y*le.y,ee.mapSize.y=s.y)),ee.map===null||F===!0||B===!0){let ne=this.type!==3?{minFilter:ri,magFilter:ri}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Ut(n.x,n.y,ne),ee.map.texture.name=te.name+".shadowMap",ee.camera.updateProjectionMatrix()}r.setRenderTarget(ee.map),r.clear();let _e=ee.getViewportCount();for(let ne=0;ne<_e;ne++){let se=ee.getViewport(ne);o.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),I.viewport(o),ee.updateMatrices(te,ne),i=ee.getFrustum(),y(A,O,ee.camera,te,this.type)}ee.isPointLightShadow!==!0&&this.type===3&&x(ee,O),ee.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(z,V,P)}}var Gf={[Gd]:1,[Xd]:6,[qd]:7,[jd]:5,[Wd]:0,[Zd]:2,[Jd]:4,[Yd]:3};function Wf(r,e){let t=new function(){let T=!1,U=new Je,H=null,Y=new Je(0,0,0,0);return{setMask:function(k){H===k||T||(r.colorMask(k,k,k,k),H=k)},setLocked:function(k){T=k},setClear:function(k,Z,Q,ie,ue){ue===!0&&(k*=ie,Z*=ie,Q*=ie),U.set(k,Z,Q,ie),Y.equals(U)===!1&&(r.clearColor(k,Z,Q,ie),Y.copy(U))},reset:function(){T=!1,H=null,Y.set(-1,0,0,0)}}},i=new function(){let T=!1,U=!1,H=null,Y=null,k=null;return{setReversed:function(Z){if(U!==Z){let Q=e.get("EXT_clip_control");U?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);let ie=k;k=null,this.setClear(ie)}U=Z},getReversed:function(){return U},setTest:function(Z){Z?ce(r.DEPTH_TEST):oe(r.DEPTH_TEST)},setMask:function(Z){H===Z||T||(r.depthMask(Z),H=Z)},setFunc:function(Z){if(U&&(Z=Gf[Z]),Y!==Z){switch(Z){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Y=Z}},setLocked:function(Z){T=Z},setClear:function(Z){k!==Z&&(U&&(Z=1-Z),r.clearDepth(Z),k=Z)},reset:function(){T=!1,H=null,Y=null,k=null,U=!1}}},n=new function(){let T=!1,U=null,H=null,Y=null,k=null,Z=null,Q=null,ie=null,ue=null;return{setTest:function(de){T||(de?ce(r.STENCIL_TEST):oe(r.STENCIL_TEST))},setMask:function(de){U===de||T||(r.stencilMask(de),U=de)},setFunc:function(de,me,Me){H===de&&Y===me&&k===Me||(r.stencilFunc(de,me,Me),H=de,Y=me,k=Me)},setOp:function(de,me,Me){Z===de&&Q===me&&ie===Me||(r.stencilOp(de,me,Me),Z=de,Q=me,ie=Me)},setLocked:function(de){T=de},setClear:function(de){ue!==de&&(r.clearStencil(de),ue=de)},reset:function(){T=!1,U=null,H=null,Y=null,k=null,Z=null,Q=null,ie=null,ue=null}}},s=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,x=null,_=null,y=new ae(0,0,0),R=0,w=!1,A=null,O=null,z=null,V=null,P=null,I=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=B>=2);let K=null,te={},ee=r.getParameter(r.SCISSOR_BOX),le=r.getParameter(r.VIEWPORT),_e=new Je().fromArray(ee),ne=new Je().fromArray(le);function se(T,U,H,Y){let k=new Uint8Array(4),Z=r.createTexture();r.bindTexture(T,Z),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Q=0;Q<H;Q++)T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY?r.texImage3D(U,0,r.RGBA,1,1,Y,0,r.RGBA,r.UNSIGNED_BYTE,k):r.texImage2D(U+Q,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,k);return Z}let he={};function ce(T){a[T]!==!0&&(r.enable(T),a[T]=!0)}function oe(T){a[T]!==!1&&(r.disable(T),a[T]=!1)}he[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),he[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),he[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),ce(r.DEPTH_TEST),i.setFunc(3),N(!1),C(1),ce(r.CULL_FACE),D(0);let b={[fn]:r.FUNC_ADD,[Rd]:r.FUNC_SUBTRACT,[Cd]:r.FUNC_REVERSE_SUBTRACT};b[103]=r.MIN,b[104]=r.MAX;let M={[Pd]:r.ZERO,[Id]:r.ONE,[Ld]:r.SRC_COLOR,[ko]:r.SRC_ALPHA,[Bd]:r.SRC_ALPHA_SATURATE,[Od]:r.DST_COLOR,[Dd]:r.DST_ALPHA,[Ud]:r.ONE_MINUS_SRC_COLOR,[Vo]:r.ONE_MINUS_SRC_ALPHA,[Fd]:r.ONE_MINUS_DST_COLOR,[Nd]:r.ONE_MINUS_DST_ALPHA,[zd]:r.CONSTANT_COLOR,[Hd]:r.ONE_MINUS_CONSTANT_COLOR,[kd]:r.CONSTANT_ALPHA,[Vd]:r.ONE_MINUS_CONSTANT_ALPHA};function D(T,U,H,Y,k,Z,Q,ie,ue,de){if(T!==0){if(u===!1&&(ce(r.BLEND),u=!0),T===5)k=k||U,Z=Z||H,Q=Q||Y,U===f&&k===g||(r.blendEquationSeparate(b[U],b[k]),f=U,g=k),H===v&&Y===m&&Z===x&&Q===_||(r.blendFuncSeparate(M[H],M[Y],M[Z],M[Q]),v=H,m=Y,x=Z,_=Q),ie.equals(y)!==!1&&ue===R||(r.blendColor(ie.r,ie.g,ie.b,ue),y.copy(ie),R=ue),p=T,w=!1;else if(T!==p||de!==w){if(f===fn&&g===fn||(r.blendEquation(r.FUNC_ADD),f=fn,g=fn),de)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}v=null,m=null,x=null,_=null,y.set(0,0,0),R=0,p=T,w=de}}else u===!0&&(oe(r.BLEND),u=!1)}function N(T){A!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),A=T)}function C(T){T!==0?(ce(r.CULL_FACE),T!==O&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):oe(r.CULL_FACE),O=T}function L(T,U,H){T?(ce(r.POLYGON_OFFSET_FILL),V===U&&P===H||(r.polygonOffset(U,H),V=U,P=H)):oe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:ce,disable:oe,bindFramebuffer:function(T,U){return l[T]!==U&&(r.bindFramebuffer(T,U),l[T]=U,T===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=U),T===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=U),!0)},drawBuffers:function(T,U){let H=h,Y=!1;if(T){H=c.get(U),H===void 0&&(H=[],c.set(U,H));let k=T.textures;if(H.length!==k.length||H[0]!==r.COLOR_ATTACHMENT0){for(let Z=0,Q=k.length;Z<Q;Z++)H[Z]=r.COLOR_ATTACHMENT0+Z;H.length=k.length,Y=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,Y=!0);Y&&r.drawBuffers(H)},useProgram:function(T){return d!==T&&(r.useProgram(T),d=T,!0)},setBlending:D,setMaterial:function(T,U){T.side===2?oe(r.CULL_FACE):ce(r.CULL_FACE);let H=T.side===1;U&&(H=!H),N(H),T.blending===1&&T.transparent===!1?D(0):D(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),i.setFunc(T.depthFunc),i.setTest(T.depthTest),i.setMask(T.depthWrite),t.setMask(T.colorWrite);let Y=T.stencilWrite;n.setTest(Y),Y&&(n.setMask(T.stencilWriteMask),n.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),n.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),L(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ce(r.SAMPLE_ALPHA_TO_COVERAGE):oe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:C,setLineWidth:function(T){T!==z&&(F&&r.lineWidth(T),z=T)},setPolygonOffset:L,setScissorTest:function(T){T?ce(r.SCISSOR_TEST):oe(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+I-1),K!==T&&(r.activeTexture(T),K=T)},bindTexture:function(T,U,H){H===void 0&&(H=K===null?r.TEXTURE0+I-1:K);let Y=te[H];Y===void 0&&(Y={type:void 0,texture:void 0},te[H]=Y),Y.type===T&&Y.texture===U||(K!==H&&(r.activeTexture(H),K=H),r.bindTexture(T,U||he[T]),Y.type=T,Y.texture=U)},unbindTexture:function(){let T=te[K];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,U){let H=o.get(U);H===void 0&&(H=new WeakMap,o.set(U,H));let Y=H.get(T);Y===void 0&&(Y=r.getUniformBlockIndex(U,T.name),H.set(T,Y))},uniformBlockBinding:function(T,U){let H=o.get(U).get(T);s.get(U)!==H&&(r.uniformBlockBinding(U,H,T.__bindingPointIndex),s.set(U,H))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){_e.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),_e.copy(T))},viewport:function(T){ne.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),ne.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),a={},K=null,te={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,v=null,m=null,g=null,x=null,_=null,y=new ae(0,0,0),R=0,w=!1,A=null,O=null,z=null,V=null,P=null,_e.set(0,0,r.canvas.width,r.canvas.height),ne.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function Kh(r,e,t,i){let n=function(s){switch(s){case ji:case wu:return{byteLength:1,components:1};case Zr:case Eu:case li:return{byteLength:2,components:1};case Sc:case bc:return{byteLength:2,components:4};case xn:case Mc:case di:return{byteLength:4,components:1};case Au:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(i);switch(t){case Ru:case Pu:return r*e;case Iu:return r*e*2;case Tc:case wc:return r*e/n.components*n.byteLength;case Lu:case Ec:return r*e*2/n.components*n.byteLength;case Cu:return r*e*3/n.components*n.byteLength;case pi:case Ac:return r*e*4/n.components*n.byteLength;case Ys:case Zs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Js:case $s:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qo:case Zo:return Math.max(r,16)*Math.max(e,8)/4;case jo:case Yo:return Math.max(r,8)*Math.max(e,8)/2;case Jo:case $o:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Qo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ks:case pl:case fl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Uu:case ml:return Math.ceil(r/4)*Math.ceil(e/4)*8;case gl:case vl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xf(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,M){return p?new OffscreenCanvas(b,M):ta("canvas")}function v(b,M,D){let N=1,C=oe(b);if((C.width>D||C.height>D)&&(N=D/Math.max(C.width,C.height)),N<1){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let L=Math.floor(N*C.width),T=Math.floor(N*C.height);d===void 0&&(d=f(L,T));let U=M?f(L,T):d;return U.width=L,U.height=T,U.getContext("2d").drawImage(b,0,0,L,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+L+"x"+T+")."),U}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),b}return b}function m(b){return b.generateMipmaps}function g(b){r.generateMipmap(b)}function x(b){return b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?r.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(b,M,D,N,C=!1){if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let L=M;if(M===r.RED&&(D===r.FLOAT&&(L=r.R32F),D===r.HALF_FLOAT&&(L=r.R16F),D===r.UNSIGNED_BYTE&&(L=r.R8)),M===r.RED_INTEGER&&(D===r.UNSIGNED_BYTE&&(L=r.R8UI),D===r.UNSIGNED_SHORT&&(L=r.R16UI),D===r.UNSIGNED_INT&&(L=r.R32UI),D===r.BYTE&&(L=r.R8I),D===r.SHORT&&(L=r.R16I),D===r.INT&&(L=r.R32I)),M===r.RG&&(D===r.FLOAT&&(L=r.RG32F),D===r.HALF_FLOAT&&(L=r.RG16F),D===r.UNSIGNED_BYTE&&(L=r.RG8)),M===r.RG_INTEGER&&(D===r.UNSIGNED_BYTE&&(L=r.RG8UI),D===r.UNSIGNED_SHORT&&(L=r.RG16UI),D===r.UNSIGNED_INT&&(L=r.RG32UI),D===r.BYTE&&(L=r.RG8I),D===r.SHORT&&(L=r.RG16I),D===r.INT&&(L=r.RG32I)),M===r.RGB_INTEGER&&(D===r.UNSIGNED_BYTE&&(L=r.RGB8UI),D===r.UNSIGNED_SHORT&&(L=r.RGB16UI),D===r.UNSIGNED_INT&&(L=r.RGB32UI),D===r.BYTE&&(L=r.RGB8I),D===r.SHORT&&(L=r.RGB16I),D===r.INT&&(L=r.RGB32I)),M===r.RGBA_INTEGER&&(D===r.UNSIGNED_BYTE&&(L=r.RGBA8UI),D===r.UNSIGNED_SHORT&&(L=r.RGBA16UI),D===r.UNSIGNED_INT&&(L=r.RGBA32UI),D===r.BYTE&&(L=r.RGBA8I),D===r.SHORT&&(L=r.RGBA16I),D===r.INT&&(L=r.RGBA32I)),M===r.RGB&&D===r.UNSIGNED_INT_5_9_9_9_REV&&(L=r.RGB9_E5),M===r.RGBA){let T=C?Ea:Ve.getTransfer(N);D===r.FLOAT&&(L=r.RGBA32F),D===r.HALF_FLOAT&&(L=r.RGBA16F),D===r.UNSIGNED_BYTE&&(L=T===Ze?r.SRGB8_ALPHA8:r.RGBA8),D===r.UNSIGNED_SHORT_4_4_4_4&&(L=r.RGBA4),D===r.UNSIGNED_SHORT_5_5_5_1&&(L=r.RGB5_A1)}return L!==r.R16F&&L!==r.R32F&&L!==r.RG16F&&L!==r.RG32F&&L!==r.RGBA16F&&L!==r.RGBA32F||e.get("EXT_color_buffer_float"),L}function y(b,M){let D;return b?M===null||M===xn||M===rr?D=r.DEPTH24_STENCIL8:M===di?D=r.DEPTH32F_STENCIL8:M===Zr&&(D=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xn||M===rr?D=r.DEPTH_COMPONENT24:M===di?D=r.DEPTH_COMPONENT32F:M===Zr&&(D=r.DEPTH_COMPONENT16),D}function R(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==ri&&b.minFilter!==wi?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function w(b){let M=b.target;M.removeEventListener("dispose",w),function(D){let N=i.get(D);if(N.__webglInit===void 0)return;let C=D.source,L=u.get(C);if(L){let T=L[N.__cacheKey];T.usedTimes--,T.usedTimes===0&&O(D),Object.keys(L).length===0&&u.delete(C)}i.remove(D)}(M),M.isVideoTexture&&h.delete(M)}function A(b){let M=b.target;M.removeEventListener("dispose",A),function(D){let N=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(N.__webglFramebuffer[L]))for(let T=0;T<N.__webglFramebuffer[L].length;T++)r.deleteFramebuffer(N.__webglFramebuffer[L][T]);else r.deleteFramebuffer(N.__webglFramebuffer[L]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[L])}else{if(Array.isArray(N.__webglFramebuffer))for(let L=0;L<N.__webglFramebuffer.length;L++)r.deleteFramebuffer(N.__webglFramebuffer[L]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let L=0;L<N.__webglColorRenderbuffer.length;L++)N.__webglColorRenderbuffer[L]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[L]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let C=D.textures;for(let L=0,T=C.length;L<T;L++){let U=i.get(C[L]);U.__webglTexture&&(r.deleteTexture(U.__webglTexture),o.memory.textures--),i.remove(C[L])}i.remove(D)}(M)}function O(b){let M=i.get(b);r.deleteTexture(M.__webglTexture);let D=b.source;delete u.get(D)[M.__cacheKey],o.memory.textures--}let z=0;function V(b,M){let D=i.get(b);if(b.isVideoTexture&&function(N){let C=o.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())}(b),b.isRenderTargetTexture===!1&&b.version>0&&D.__version!==b.version){let N=b.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void K(D,b,M);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,D.__webglTexture,r.TEXTURE0+M)}let P={[vn]:r.REPEAT,[Yr]:r.CLAMP_TO_EDGE,[Xo]:r.MIRRORED_REPEAT},I={[ri]:r.NEAREST,[$d]:r.NEAREST_MIPMAP_NEAREST,[fs]:r.NEAREST_MIPMAP_LINEAR,[wi]:r.LINEAR,[no]:r.LINEAR_MIPMAP_NEAREST,[Wi]:r.LINEAR_MIPMAP_LINEAR},F={[Kd]:r.NEVER,[sp]:r.ALWAYS,[Qd]:r.LESS,[tp]:r.LEQUAL,[ep]:r.EQUAL,[rp]:r.GEQUAL,[ip]:r.GREATER,[np]:r.NOTEQUAL};function B(b,M){if(M.type!==di||e.has("OES_texture_float_linear")!==!1||M.magFilter!==wi&&M.magFilter!==no&&M.magFilter!==fs&&M.magFilter!==Wi&&M.minFilter!==wi&&M.minFilter!==no&&M.minFilter!==fs&&M.minFilter!==Wi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(b,r.TEXTURE_WRAP_S,P[M.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,P[M.wrapT]),b!==r.TEXTURE_3D&&b!==r.TEXTURE_2D_ARRAY||r.texParameteri(b,r.TEXTURE_WRAP_R,P[M.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,I[M.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,I[M.minFilter]),M.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,F[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ri||M.minFilter!==fs&&M.minFilter!==Wi||M.type===di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");r.texParameterf(b,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function X(b,M){let D=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",w));let N=M.source,C=u.get(N);C===void 0&&(C={},u.set(N,C));let L=function(T){let U=[];return U.push(T.wrapS),U.push(T.wrapT),U.push(T.wrapR||0),U.push(T.magFilter),U.push(T.minFilter),U.push(T.anisotropy),U.push(T.internalFormat),U.push(T.format),U.push(T.type),U.push(T.generateMipmaps),U.push(T.premultiplyAlpha),U.push(T.flipY),U.push(T.unpackAlignment),U.push(T.colorSpace),U.join()}(M);if(L!==b.__cacheKey){C[L]===void 0&&(C[L]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,D=!0),C[L].usedTimes++;let T=C[b.__cacheKey];T!==void 0&&(C[b.__cacheKey].usedTimes--,T.usedTimes===0&&O(M)),b.__cacheKey=L,b.__webglTexture=C[L].texture}return D}function K(b,M,D){let N=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(N=r.TEXTURE_3D);let C=X(b,M),L=M.source;t.bindTexture(N,b.__webglTexture,r.TEXTURE0+D);let T=i.get(L);if(L.version!==T.__version||C===!0){t.activeTexture(r.TEXTURE0+D);let U=Ve.getPrimaries(Ve.workingColorSpace),H=M.colorSpace===$n?null:Ve.getPrimaries(M.colorSpace),Y=M.colorSpace===$n||U===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let k=v(M.image,!1,n.maxTextureSize);k=ce(M,k);let Z=s.convert(M.format,M.colorSpace),Q=s.convert(M.type),ie,ue=_(M.internalFormat,Z,Q,M.colorSpace,M.isVideoTexture);B(N,M);let de=M.mipmaps,me=M.isVideoTexture!==!0,Me=T.__version===void 0||C===!0,Ae=L.dataReady,De=R(M,k);if(M.isDepthTexture)ue=y(M.format===sr,M.type),Me&&(me?t.texStorage2D(r.TEXTURE_2D,1,ue,k.width,k.height):t.texImage2D(r.TEXTURE_2D,0,ue,k.width,k.height,0,Z,Q,null));else if(M.isDataTexture)if(de.length>0){me&&Me&&t.texStorage2D(r.TEXTURE_2D,De,ue,de[0].width,de[0].height);for(let Te=0,Fe=de.length;Te<Fe;Te++)ie=de[Te],me?Ae&&t.texSubImage2D(r.TEXTURE_2D,Te,0,0,ie.width,ie.height,Z,Q,ie.data):t.texImage2D(r.TEXTURE_2D,Te,ue,ie.width,ie.height,0,Z,Q,ie.data);M.generateMipmaps=!1}else me?(Me&&t.texStorage2D(r.TEXTURE_2D,De,ue,k.width,k.height),Ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,k.width,k.height,Z,Q,k.data)):t.texImage2D(r.TEXTURE_2D,0,ue,k.width,k.height,0,Z,Q,k.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){me&&Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,ue,de[0].width,de[0].height,k.depth);for(let Te=0,Fe=de.length;Te<Fe;Te++)if(ie=de[Te],M.format!==pi)if(Z!==null)if(me){if(Ae)if(M.layerUpdates.size>0){let Ue=Kh(ie.width,ie.height,M.format,M.type);for(let je of M.layerUpdates){let xe=ie.data.subarray(je*Ue/ie.data.BYTES_PER_ELEMENT,(je+1)*Ue/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,je,ie.width,ie.height,1,Z,xe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,0,ie.width,ie.height,k.depth,Z,ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Te,ue,ie.width,ie.height,k.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ae&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Te,0,0,0,ie.width,ie.height,k.depth,Z,Q,ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Te,ue,ie.width,ie.height,k.depth,0,Z,Q,ie.data)}else{me&&Me&&t.texStorage2D(r.TEXTURE_2D,De,ue,de[0].width,de[0].height);for(let Te=0,Fe=de.length;Te<Fe;Te++)ie=de[Te],M.format!==pi?Z!==null?me?Ae&&t.compressedTexSubImage2D(r.TEXTURE_2D,Te,0,0,ie.width,ie.height,Z,ie.data):t.compressedTexImage2D(r.TEXTURE_2D,Te,ue,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ae&&t.texSubImage2D(r.TEXTURE_2D,Te,0,0,ie.width,ie.height,Z,Q,ie.data):t.texImage2D(r.TEXTURE_2D,Te,ue,ie.width,ie.height,0,Z,Q,ie.data)}else if(M.isDataArrayTexture)if(me){if(Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,ue,k.width,k.height,k.depth),Ae)if(M.layerUpdates.size>0){let Te=Kh(k.width,k.height,M.format,M.type);for(let Fe of M.layerUpdates){let Ue=k.data.subarray(Fe*Te/k.data.BYTES_PER_ELEMENT,(Fe+1)*Te/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Fe,k.width,k.height,1,Z,Q,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,Z,Q,k.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ue,k.width,k.height,k.depth,0,Z,Q,k.data);else if(M.isData3DTexture)me?(Me&&t.texStorage3D(r.TEXTURE_3D,De,ue,k.width,k.height,k.depth),Ae&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,Z,Q,k.data)):t.texImage3D(r.TEXTURE_3D,0,ue,k.width,k.height,k.depth,0,Z,Q,k.data);else if(M.isFramebufferTexture){if(Me)if(me)t.texStorage2D(r.TEXTURE_2D,De,ue,k.width,k.height);else{let Te=k.width,Fe=k.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,ue,Te,Fe,0,Z,Q,null),Te>>=1,Fe>>=1}}else if(de.length>0){if(me&&Me){let Te=oe(de[0]);t.texStorage2D(r.TEXTURE_2D,De,ue,Te.width,Te.height)}for(let Te=0,Fe=de.length;Te<Fe;Te++)ie=de[Te],me?Ae&&t.texSubImage2D(r.TEXTURE_2D,Te,0,0,Z,Q,ie):t.texImage2D(r.TEXTURE_2D,Te,ue,Z,Q,ie);M.generateMipmaps=!1}else if(me){if(Me){let Te=oe(k);t.texStorage2D(r.TEXTURE_2D,De,ue,Te.width,Te.height)}Ae&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Z,Q,k)}else t.texImage2D(r.TEXTURE_2D,0,ue,Z,Q,k);m(M)&&g(N),T.__version=L.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function te(b,M,D,N,C,L){let T=s.convert(D.format,D.colorSpace),U=s.convert(D.type),H=_(D.internalFormat,T,U,D.colorSpace),Y=i.get(M),k=i.get(D);if(k.__renderTarget=M,!Y.__hasExternalTextures){let Z=Math.max(1,M.width>>L),Q=Math.max(1,M.height>>L);C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?t.texImage3D(C,L,H,Z,Q,M.depth,0,T,U,null):t.texImage2D(C,L,H,Z,Q,0,T,U,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),he(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,C,k.__webglTexture,0,se(M)):(C===r.TEXTURE_2D||C>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,C,k.__webglTexture,L),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(b,M,D){if(r.bindRenderbuffer(r.RENDERBUFFER,b),M.depthBuffer){let N=M.depthTexture,C=N&&N.isDepthTexture?N.type:null,L=y(M.stencilBuffer,C),T=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=se(M);he(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,U,L,M.width,M.height):D?r.renderbufferStorageMultisample(r.RENDERBUFFER,U,L,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,L,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,T,r.RENDERBUFFER,b)}else{let N=M.textures;for(let C=0;C<N.length;C++){let L=N[C],T=s.convert(L.format,L.colorSpace),U=s.convert(L.type),H=_(L.internalFormat,T,U,L.colorSpace),Y=se(M);D&&he(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Y,H,M.width,M.height):he(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Y,H,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,H,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function le(b){let M=i.get(b),D=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){let N=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),N){let C=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,N.removeEventListener("dispose",C)};N.addEventListener("dispose",C),M.__depthDisposeCallback=C}M.__boundDepthTexture=N}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(C.depthTexture);L.__renderTarget=C,L.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),V(C.depthTexture,0);let T=L.__webglTexture,U=se(C);if(C.depthTexture.format===Jr)he(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0);else{if(C.depthTexture.format!==sr)throw new Error("Unknown depthTexture format");he(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0,U):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0)}})(M.__webglFramebuffer,b)}else if(D){M.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[N]),M.__webglDepthbuffer[N]===void 0)M.__webglDepthbuffer[N]=r.createRenderbuffer(),ee(M.__webglDepthbuffer[N],b,!1);else{let C=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=M.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,L),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,L)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),ee(M.__webglDepthbuffer,b,!1);else{let N=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,C)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let _e=[],ne=[];function se(b){return Math.min(n.maxSamples,b.samples)}function he(b){let M=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ce(b,M){let D=b.colorSpace,N=b.format,C=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||D!==gr&&D!==$n&&(Ve.getTransfer(D)===Ze?N===pi&&C===ji||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),M}function oe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=z;return b>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+n.maxTextures),z+=1,b},this.resetTextureUnits=function(){z=0},this.setTexture2D=V,this.setTexture2DArray=function(b,M){let D=i.get(b);b.version>0&&D.__version!==b.version?K(D,b,M):t.bindTexture(r.TEXTURE_2D_ARRAY,D.__webglTexture,r.TEXTURE0+M)},this.setTexture3D=function(b,M){let D=i.get(b);b.version>0&&D.__version!==b.version?K(D,b,M):t.bindTexture(r.TEXTURE_3D,D.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=function(b,M){let D=i.get(b);b.version>0&&D.__version!==b.version?function(N,C,L){if(C.image.length!==6)return;let T=X(N,C),U=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+L);let H=i.get(U);if(U.version!==H.__version||T===!0){t.activeTexture(r.TEXTURE0+L);let Y=Ve.getPrimaries(Ve.workingColorSpace),k=C.colorSpace===$n?null:Ve.getPrimaries(C.colorSpace),Z=C.colorSpace===$n||Y===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let Q=C.isCompressedTexture||C.image[0].isCompressedTexture,ie=C.image[0]&&C.image[0].isDataTexture,ue=[];for(let xe=0;xe<6;xe++)ue[xe]=Q||ie?ie?C.image[xe].image:C.image[xe]:v(C.image[xe],!0,n.maxCubemapSize),ue[xe]=ce(C,ue[xe]);let de=ue[0],me=s.convert(C.format,C.colorSpace),Me=s.convert(C.type),Ae=_(C.internalFormat,me,Me,C.colorSpace),De=C.isVideoTexture!==!0,Te=H.__version===void 0||T===!0,Fe=U.dataReady,Ue,je=R(C,de);if(B(r.TEXTURE_CUBE_MAP,C),Q){De&&Te&&t.texStorage2D(r.TEXTURE_CUBE_MAP,je,Ae,de.width,de.height);for(let xe=0;xe<6;xe++){Ue=ue[xe].mipmaps;for(let Re=0;Re<Ue.length;Re++){let ze=Ue[Re];C.format!==pi?me!==null?De?Fe&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,0,0,ze.width,ze.height,me,ze.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,Ae,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,0,0,ze.width,ze.height,me,Me,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,Ae,ze.width,ze.height,0,me,Me,ze.data)}}}else{if(Ue=C.mipmaps,De&&Te){Ue.length>0&&je++;let xe=oe(ue[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,je,Ae,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ie){De?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ue[xe].width,ue[xe].height,me,Me,ue[xe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ae,ue[xe].width,ue[xe].height,0,me,Me,ue[xe].data);for(let Re=0;Re<Ue.length;Re++){let ze=Ue[Re].image[xe].image;De?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,0,0,ze.width,ze.height,me,Me,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,Ae,ze.width,ze.height,0,me,Me,ze.data)}}else{De?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me,Me,ue[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ae,me,Me,ue[xe]);for(let Re=0;Re<Ue.length;Re++){let ze=Ue[Re];De?Fe&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,0,0,me,Me,ze.image[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,Ae,me,Me,ze.image[xe])}}}m(C)&&g(r.TEXTURE_CUBE_MAP),H.__version=U.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}(D,b,M):t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+M)},this.rebindTextures=function(b,M,D){let N=i.get(b);M!==void 0&&te(N.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),D!==void 0&&le(b)},this.setupRenderTarget=function(b){let M=b.texture,D=i.get(b),N=i.get(M);b.addEventListener("dispose",A);let C=b.textures,L=b.isWebGLCubeRenderTarget===!0,T=C.length>1;if(T||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=M.version,o.memory.textures++),L){D.__webglFramebuffer=[];for(let U=0;U<6;U++)if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer[U]=[];for(let H=0;H<M.mipmaps.length;H++)D.__webglFramebuffer[U][H]=r.createFramebuffer()}else D.__webglFramebuffer[U]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer=[];for(let U=0;U<M.mipmaps.length;U++)D.__webglFramebuffer[U]=r.createFramebuffer()}else D.__webglFramebuffer=r.createFramebuffer();if(T)for(let U=0,H=C.length;U<H;U++){let Y=i.get(C[U]);Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture(),o.memory.textures++)}if(b.samples>0&&he(b)===!1){D.__webglMultisampledFramebuffer=r.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let U=0;U<C.length;U++){let H=C[U];D.__webglColorRenderbuffer[U]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,D.__webglColorRenderbuffer[U]);let Y=s.convert(H.format,H.colorSpace),k=s.convert(H.type),Z=_(H.internalFormat,Y,k,H.colorSpace,b.isXRRenderTarget===!0),Q=se(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,Z,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,D.__webglColorRenderbuffer[U])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(D.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(D.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(L){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),B(r.TEXTURE_CUBE_MAP,M);for(let U=0;U<6;U++)if(M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)te(D.__webglFramebuffer[U][H],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,H);else te(D.__webglFramebuffer[U],b,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(M)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let U=0,H=C.length;U<H;U++){let Y=C[U],k=i.get(Y);t.bindTexture(r.TEXTURE_2D,k.__webglTexture),B(r.TEXTURE_2D,Y),te(D.__webglFramebuffer,b,Y,r.COLOR_ATTACHMENT0+U,r.TEXTURE_2D,0),m(Y)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let U=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(U=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(U,N.__webglTexture),B(U,M),M.mipmaps&&M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)te(D.__webglFramebuffer[H],b,M,r.COLOR_ATTACHMENT0,U,H);else te(D.__webglFramebuffer,b,M,r.COLOR_ATTACHMENT0,U,0);m(M)&&g(U),t.unbindTexture()}b.depthBuffer&&le(b)},this.updateRenderTargetMipmap=function(b){let M=b.textures;for(let D=0,N=M.length;D<N;D++){let C=M[D];if(m(C)){let L=x(b),T=i.get(C).__webglTexture;t.bindTexture(L,T),g(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(he(b)===!1){let M=b.textures,D=b.width,N=b.height,C=r.COLOR_BUFFER_BIT,L=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=i.get(b),U=M.length>1;if(U)for(let H=0;H<M.length;H++)t.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let H=0;H<M.length;H++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(C|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(C|=r.STENCIL_BUFFER_BIT)),U){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,T.__webglColorRenderbuffer[H]);let Y=i.get(M[H]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Y,0)}r.blitFramebuffer(0,0,D,N,0,0,D,N,C,r.NEAREST),l===!0&&(_e.length=0,ne.length=0,_e.push(r.COLOR_ATTACHMENT0+H),b.depthBuffer&&b.resolveDepthBuffer===!1&&(_e.push(L),ne.push(L),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ne)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),U)for(let H=0;H<M.length;H++){t.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,T.__webglColorRenderbuffer[H]);let Y=i.get(M[H]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.TEXTURE_2D,Y,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=te,this.useMultisampledRTT=he}function jf(r,e){return{convert:function(t,i=""){let n,s=Ve.getTransfer(i);if(t===ji)return r.UNSIGNED_BYTE;if(t===Sc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===bc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Au)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===wu)return r.BYTE;if(t===Eu)return r.SHORT;if(t===Zr)return r.UNSIGNED_SHORT;if(t===Mc)return r.INT;if(t===xn)return r.UNSIGNED_INT;if(t===di)return r.FLOAT;if(t===li)return r.HALF_FLOAT;if(t===Ru)return r.ALPHA;if(t===Cu)return r.RGB;if(t===pi)return r.RGBA;if(t===Pu)return r.LUMINANCE;if(t===Iu)return r.LUMINANCE_ALPHA;if(t===Jr)return r.DEPTH_COMPONENT;if(t===sr)return r.DEPTH_STENCIL;if(t===Tc)return r.RED;if(t===wc)return r.RED_INTEGER;if(t===Lu)return r.RG;if(t===Ec)return r.RG_INTEGER;if(t===Ac)return r.RGBA_INTEGER;if(t===Ys||t===Zs||t===Js||t===$s)if(s===Ze){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Ys)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Zs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Js)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===$s)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Ys)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Zs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Js)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===$s)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===jo||t===qo||t===Yo||t===Zo){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===jo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===qo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Yo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Zo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Jo||t===$o||t===Ko){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Jo||t===$o)return s===Ze?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Ko)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Qo||t===el||t===tl||t===il||t===nl||t===rl||t===sl||t===al||t===ol||t===ll||t===cl||t===hl||t===ul||t===dl){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Qo)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===el)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===tl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===il)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===nl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===rl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===sl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===al)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ol)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===ll)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===cl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===hl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ul)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===dl)return s===Ze?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ks||t===pl||t===fl){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Ks)return s===Ze?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===pl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===fl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Uu||t===ml||t===gl||t===vl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Ks)return n.COMPRESSED_RED_RGTC1_EXT;if(t===ml)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===gl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===vl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===rr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Dl=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ot=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qf={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qf)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new Bt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new et({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends qi{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,v=new Nl,m=t.getContextAttributes(),g=null,x=null,_=[],y=[],R=new re,w=null,A=new yt;A.viewport=new Je;let O=new yt;O.viewport=new Je;let z=[A,O],V=new Dl,P=null,I=null;function F(ne){let se=y.indexOf(ne.inputSource);if(se===-1)return;let he=_[se];he!==void 0&&(he.update(ne.inputSource,ne.frame,c||o),he.dispatchEvent({type:ne.type,data:ne.inputSource}))}function B(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",X);for(let ne=0;ne<_.length;ne++){let se=y[ne];se!==null&&(y[ne]=null,_[ne].disconnect(se))}P=null,I=null,v.reset(),e.setRenderTarget(g),p=null,u=null,d=null,n=null,x=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function X(ne){for(let se=0;se<ne.removed.length;se++){let he=ne.removed[se],ce=y.indexOf(he);ce>=0&&(y[ce]=null,_[ce].disconnect(he))}for(let se=0;se<ne.added.length;se++){let he=ne.added[se],ce=y.indexOf(he);if(ce===-1){for(let b=0;b<_.length;b++){if(b>=y.length){y.push(he),ce=b;break}if(y[b]===null){y[b]=he,ce=b;break}}if(ce===-1)break}let oe=_[ce];oe&&oe.connect(he)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let se=_[ne];return se===void 0&&(se=new Xr,_[ne]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ne){let se=_[ne];return se===void 0&&(se=new Xr,_[ne]=se),se.getGripSpace()},this.getHand=function(ne){let se=_[ne];return se===void 0&&(se=new Xr,_[ne]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(ne){if(n=ne,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",B),n.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),n.renderState.layers===void 0){let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ut(p.framebufferWidth,p.framebufferHeight,{format:pi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,he=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?sr:Jr,he=m.stencil?rr:xn);let oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(oe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Ut(u.textureWidth,u.textureHeight,{format:pi,type:ji,depthTexture:new oa(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),_e.setContext(n),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let K=new S,te=new S;function ee(ne,se){se===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(se.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(n===null)return;let se=ne.near,he=ne.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(he=v.depthFar)),V.near=O.near=A.near=se,V.far=O.far=A.far=he,P===V.near&&I===V.far||(n.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,I=V.far),A.layers.mask=2|ne.layers.mask,O.layers.mask=4|ne.layers.mask,V.layers.mask=A.layers.mask|O.layers.mask;let ce=ne.parent,oe=V.cameras;ee(V,ce);for(let b=0;b<oe.length;b++)ee(oe[b],ce);oe.length===2?function(b,M,D){K.setFromMatrixPosition(M.matrixWorld),te.setFromMatrixPosition(D.matrixWorld);let N=K.distanceTo(te),C=M.projectionMatrix.elements,L=D.projectionMatrix.elements,T=C[14]/(C[10]-1),U=C[14]/(C[10]+1),H=(C[9]+1)/C[5],Y=(C[9]-1)/C[5],k=(C[8]-1)/C[0],Z=(L[8]+1)/L[0],Q=T*k,ie=T*Z,ue=N/(-k+Z),de=ue*-k;if(M.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(de),b.translateZ(ue),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),C[10]===-1)b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let me=T+ue,Me=U+ue,Ae=Q-de,De=ie+(N-de),Te=H*U/Me*me,Fe=Y*U/Me*me;b.projectionMatrix.makePerspective(Ae,De,Te,Fe,me,Me),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}}(V,A,O):V.projectionMatrix.copy(A.projectionMatrix),function(b,M,D){D===null?b.matrix.copy(M.matrixWorld):(b.matrix.copy(D.matrixWorld),b.matrix.invert(),b.matrix.multiply(M.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(M.projectionMatrix),b.projectionMatrixInverse.copy(M.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*$r*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}(ne,V,ce)},this.getCamera=function(){return V},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)};let le=null,_e=new Fu;_e.setAnimationLoop(function(ne,se){if(h=se.getViewerPose(c||o),f=se,h!==null){let he=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ce=!1;he.length!==V.cameras.length&&(V.cameras.length=0,ce=!0);for(let b=0;b<he.length;b++){let M=he[b],D=null;if(p!==null)D=p.getViewport(M);else{let C=d.getViewSubImage(u,M);D=C.viewport,b===0&&(e.setRenderTargetTextures(x,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(x))}let N=z[b];N===void 0&&(N=new yt,N.layers.enable(b),N.viewport=new Je,z[b]=N),N.matrix.fromArray(M.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(M.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(D.x,D.y,D.width,D.height),b===0&&(V.matrix.copy(N.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ce===!0&&V.cameras.push(N)}let oe=n.enabledFeatures;if(oe&&oe.includes("depth-sensing")){let b=d.getDepthInformation(he[0]);b&&b.isValid&&b.texture&&v.init(e,b,n.renderState)}}for(let he=0;he<_.length;he++){let ce=y[he],oe=_[he];ce!==null&&oe!==void 0&&oe.update(ce,se,c||o)}le&&le(ne,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),f=null}),this.setAnimationLoop=function(ne){le=ne},this.dispose=function(){}}},dn=new Dt,Yf=new Pe;function Zf(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let o=e.get(s),a=o.envMap,l=o.envMapRotation;a&&(n.envMap.value=a,dn.copy(l),dn.x*=-1,dn.y*=-1,dn.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(dn.y*=-1,dn.z*=-1),n.envMapRotation.value.setFromMatrix4(Yf.makeRotationFromEuler(dn)),n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Ou(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,o,a,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(n,s)):s.isMeshPhongMaterial?(i(n,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(n,s)):s.isMeshStandardMaterial?(i(n,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(n,s),s.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(n,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(n,s)):s.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(n,s,o,a):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Jf(r,e,t,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let v=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=o.indexOf(u.__bindingPointIndex);o.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&(function(m){let g=m.uniforms,x=0,_=16;for(let R=0,w=g.length;R<w;R++){let A=Array.isArray(g[R])?g[R]:[g[R]];for(let O=0,z=A.length;O<z;O++){let V=A[O],P=Array.isArray(V.value)?V.value:[V.value];for(let I=0,F=P.length;I<F;I++){let B=c(P[I]),X=x%_,K=X%B.boundary,te=X+K;x+=K,te!==0&&_-te<B.storage&&(x+=_-te),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=B.storage}}}let y=x%_;y>0&&(x+=_-y),m.__size=x,m.__cache={}}(d),p=function(m){let g=function(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=g;let x=r.createBuffer(),_=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,_,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,x),x}(d),n[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let v=e.render.frame;s[d.id]!==v&&(function(m){let g=n[m.id],x=m.uniforms,_=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let y=0,R=x.length;y<R;y++){let w=Array.isArray(x[y])?x[y]:[x[y]];for(let A=0,O=w.length;A<O;A++){let z=w[A];if(l(z,y,A,_)===!0){let V=z.__offset,P=Array.isArray(z.value)?z.value:[z.value],I=0;for(let F=0;F<P.length;F++){let B=P[F],X=c(B);typeof B=="number"||typeof B=="boolean"?(z.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,V+I,z.__data)):B.isMatrix3?(z.__data[0]=B.elements[0],z.__data[1]=B.elements[1],z.__data[2]=B.elements[2],z.__data[3]=0,z.__data[4]=B.elements[3],z.__data[5]=B.elements[4],z.__data[6]=B.elements[5],z.__data[7]=0,z.__data[8]=B.elements[6],z.__data[9]=B.elements[7],z.__data[10]=B.elements[8],z.__data[11]=0):(B.toArray(z.__data,I),I+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,V,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(d),s[d.id]=v)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);o=[],n={},s={}}}}var hr=class{constructor(e={}){let{canvas:t=ap(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,R=!1,w=0,A=0,O=null,z=-1,V=null,P=new Je,I=new Je,F=null,B=new ae(0),X=0,K=t.width,te=t.height,ee=1,le=null,_e=null,ne=new Je(0,0,K,te),se=new Je(0,0,K,te),he=!1,ce=new lr,oe=!1,b=!1,M=new Pe,D=new Pe,N=new S,C=new Je,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function U(){return O===null?ee:1}let H,Y,k,Z,Q,ie,ue,de,me,Me,Ae,De,Te,Fe,Ue,je,xe,Re,ze,Mt,Xt,ct,at,Ft,W=i;function xt(E,q){return t.getContext(E,q)}try{let E={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ho}`),t.addEventListener("webglcontextlost",vi,!1),t.addEventListener("webglcontextrestored",Ht,!1),t.addEventListener("webglcontextcreationerror",Jt,!1),W===null){let q="webgl2";if(W=xt(q,E),W===null)throw xt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Rn(){H=new Pp(W),H.init(),ct=new jf(W,H),Y=new Ep(W,H,e,ct),k=new Wf(W,H),Y.reverseDepthBuffer&&u&&k.buffers.depth.setReversed(!0),Z=new Up(W),Q=new Df,ie=new Xf(W,H,k,Q,Y,ct,Z),ue=new Rp(y),de=new Cp(y),me=new Mp(W),at=new Tp(W,me),Me=new Ip(W,me,Z,at),Ae=new Np(W,Me,me,Z),ze=new Dp(W,Y,ie),je=new Ap(Q),De=new Uf(y,ue,de,H,Y,at,je),Te=new Zf(y,Q),Fe=new Of,Ue=new kf(H),Re=new bp(y,ue,de,k,Ae,p,l),xe=new Vf(y,Ae,Y),Ft=new Jf(W,Z,Y,k),Mt=new wp(W,H,Z),Xt=new Lp(W,H,Z),Z.programs=De.programs,y.capabilities=Y,y.extensions=H,y.properties=Q,y.renderLists=Fe,y.shadowMap=xe,y.state=k,y.info=Z}Rn();let $e=new Ol(y,W);function vi(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Z.autoReset,q=xe.enabled,J=xe.autoUpdate,j=xe.needsUpdate,G=xe.type;Rn(),Z.autoReset=E,xe.enabled=q,xe.autoUpdate=J,xe.needsUpdate=j,xe.type=G}function Jt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nn(E){let q=E.target;q.removeEventListener("dispose",nn),function(J){(function(j){let G=Q.get(j).programs;G!==void 0&&(G.forEach(function($){De.releaseProgram($)}),j.isShaderMaterial&&De.releaseShaderCache(j))})(J),Q.remove(J)}(q)}function Ni(E,q,J){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,rn(E,q,J),E.side=0,E.needsUpdate=!0,rn(E,q,J),E.side=2):rn(E,q,J)}this.xr=$e,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=H.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=H.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(E){E!==void 0&&(ee=E,this.setSize(K,te,!1))},this.getSize=function(E){return E.set(K,te)},this.setSize=function(E,q,J=!0){$e.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(K=E,te=q,t.width=Math.floor(E*ee),t.height=Math.floor(q*ee),J===!0&&(t.style.width=E+"px",t.style.height=q+"px"),this.setViewport(0,0,E,q))},this.getDrawingBufferSize=function(E){return E.set(K*ee,te*ee).floor()},this.setDrawingBufferSize=function(E,q,J){K=E,te=q,ee=J,t.width=Math.floor(E*J),t.height=Math.floor(q*J),this.setViewport(0,0,E,q)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,q,J,j){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,q,J,j),k.viewport(P.copy(ne).multiplyScalar(ee).round())},this.getScissor=function(E){return E.copy(se)},this.setScissor=function(E,q,J,j){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,q,J,j),k.scissor(I.copy(se).multiplyScalar(ee).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){k.setScissorTest(he=E)},this.setOpaqueSort=function(E){le=E},this.setTransparentSort=function(E){_e=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(E=!0,q=!0,J=!0){let j=0;if(E){let G=!1;if(O!==null){let $=O.texture.format;G=$===Ac||$===Ec||$===wc}if(G){let $=O.texture.type,pe=$===ji||$===xn||$===Zr||$===rr||$===Sc||$===bc,ye=Re.getClearColor(),Se=Re.getClearAlpha(),be=ye.r,ge=ye.g,ve=ye.b;pe?(f[0]=be,f[1]=ge,f[2]=ve,f[3]=Se,W.clearBufferuiv(W.COLOR,0,f)):(v[0]=be,v[1]=ge,v[2]=ve,v[3]=Se,W.clearBufferiv(W.COLOR,0,v))}else j|=W.COLOR_BUFFER_BIT}q&&(j|=W.DEPTH_BUFFER_BIT),J&&(j|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",vi,!1),t.removeEventListener("webglcontextrestored",Ht,!1),t.removeEventListener("webglcontextcreationerror",Jt,!1),Fe.dispose(),Ue.dispose(),Q.dispose(),ue.dispose(),de.dispose(),Ae.dispose(),at.dispose(),Ft.dispose(),De.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Pn),$e.removeEventListener("sessionend",br),St.stop()},this.renderBufferDirect=function(E,q,J,j,G,$){q===null&&(q=L);let pe=G.isMesh&&G.matrixWorld.determinant()<0,ye=function(ke,Pt,bt,Be,Le){Pt.isScene!==!0&&(Pt=L),ie.resetTextureUnits();let $t=Pt.fog,$a=Be.isMeshStandardMaterial?Pt.environment:null,Cr=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:gr,Ln=(Be.isMeshStandardMaterial?de:ue).get(Be.envMap||$a),Ka=Be.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,Qa=!!bt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),eo=!!bt.morphAttributes.position,Oi=!!bt.morphAttributes.normal,wd=!!bt.morphAttributes.color,eh=0;Be.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(eh=y.toneMapping));let th=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,Ed=th!==void 0?th.length:0,He=Q.get(Be),Ad=g.state.lights;if(oe===!0&&(b===!0||ke!==V)){let jt=ke===V&&Be.id===z;je.setState(Be,ke,jt)}let Kt=!1;Be.version===He.__version?He.needsLights&&He.lightsStateVersion!==Ad.state.version||He.outputColorSpace!==Cr||Le.isBatchedMesh&&He.batching===!1?Kt=!0:Le.isBatchedMesh||He.batching!==!0?Le.isBatchedMesh&&He.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&He.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&He.instancing===!1?Kt=!0:Le.isInstancedMesh||He.instancing!==!0?Le.isSkinnedMesh&&He.skinning===!1?Kt=!0:Le.isSkinnedMesh||He.skinning!==!0?Le.isInstancedMesh&&He.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&He.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&He.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&He.instancingMorph===!1&&Le.morphTexture!==null||He.envMap!==Ln||Be.fog===!0&&He.fog!==$t?Kt=!0:He.numClippingPlanes===void 0||He.numClippingPlanes===je.numPlanes&&He.numIntersection===je.numIntersection?(He.vertexAlphas!==Ka||He.vertexTangents!==Qa||He.morphTargets!==eo||He.morphNormals!==Oi||He.morphColors!==wd||He.toneMapping!==eh||He.morphTargetsCount!==Ed)&&(Kt=!0):Kt=!0:Kt=!0:Kt=!0:Kt=!0:(Kt=!0,He.__version=Be.version);let sn=He.currentProgram;Kt===!0&&(sn=rn(Be,Pt,Le));let ih=!1,Pr=!1,to=!1,lt=sn.getUniforms(),Fi=He.uniforms;if(k.useProgram(sn.program)&&(ih=!0,Pr=!0,to=!0),Be.id!==z&&(z=Be.id,Pr=!0),ih||V!==ke){k.buffers.depth.getReversed()?(M.copy(ke.projectionMatrix),function(an){let it=an.elements;it[2]=.5*it[2]+.5*it[3],it[6]=.5*it[6]+.5*it[7],it[10]=.5*it[10]+.5*it[11],it[14]=.5*it[14]+.5*it[15]}(M),function(an){let it=an.elements;it[11]===-1?(it[10]=-it[10]-1,it[14]=-it[14]):(it[10]=-it[10],it[14]=1-it[14])}(M),lt.setValue(W,"projectionMatrix",M)):lt.setValue(W,"projectionMatrix",ke.projectionMatrix),lt.setValue(W,"viewMatrix",ke.matrixWorldInverse);let jt=lt.map.cameraPosition;jt!==void 0&&jt.setValue(W,N.setFromMatrixPosition(ke.matrixWorld)),Y.logarithmicDepthBuffer&&lt.setValue(W,"logDepthBufFC",2/(Math.log(ke.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&lt.setValue(W,"isOrthographic",ke.isOrthographicCamera===!0),V!==ke&&(V=ke,Pr=!0,to=!0)}if(Le.isSkinnedMesh){lt.setOptional(W,Le,"bindMatrix"),lt.setOptional(W,Le,"bindMatrixInverse");let jt=Le.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),lt.setValue(W,"boneTexture",jt.boneTexture,ie))}Le.isBatchedMesh&&(lt.setOptional(W,Le,"batchingTexture"),lt.setValue(W,"batchingTexture",Le._matricesTexture,ie),lt.setOptional(W,Le,"batchingIdTexture"),lt.setValue(W,"batchingIdTexture",Le._indirectTexture,ie),lt.setOptional(W,Le,"batchingColorTexture"),Le._colorsTexture!==null&&lt.setValue(W,"batchingColorTexture",Le._colorsTexture,ie));let io=bt.morphAttributes;io.position===void 0&&io.normal===void 0&&io.color===void 0||ze.update(Le,bt,sn),(Pr||He.receiveShadow!==Le.receiveShadow)&&(He.receiveShadow=Le.receiveShadow,lt.setValue(W,"receiveShadow",Le.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Fi.envMap.value=Ln,Fi.flipEnvMap.value=Ln.isCubeTexture&&Ln.isRenderTargetTexture===!1?-1:1),Be.isMeshStandardMaterial&&Be.envMap===null&&Pt.environment!==null&&(Fi.envMapIntensity.value=Pt.environmentIntensity),Pr&&(lt.setValue(W,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&(Qt=to,(hi=Fi).ambientLightColor.needsUpdate=Qt,hi.lightProbe.needsUpdate=Qt,hi.directionalLights.needsUpdate=Qt,hi.directionalLightShadows.needsUpdate=Qt,hi.pointLights.needsUpdate=Qt,hi.pointLightShadows.needsUpdate=Qt,hi.spotLights.needsUpdate=Qt,hi.spotLightShadows.needsUpdate=Qt,hi.rectAreaLights.needsUpdate=Qt,hi.hemisphereLights.needsUpdate=Qt),$t&&Be.fog===!0&&Te.refreshFogUniforms(Fi,$t),Te.refreshMaterialUniforms(Fi,Be,ee,te,g.state.transmissionRenderTarget[ke.id]),tr.upload(W,Ar(He),Fi,ie));var hi,Qt;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(tr.upload(W,Ar(He),Fi,ie),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&lt.setValue(W,"center",Le.center),lt.setValue(W,"modelViewMatrix",Le.modelViewMatrix),lt.setValue(W,"normalMatrix",Le.normalMatrix),lt.setValue(W,"modelMatrix",Le.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let jt=Be.uniformsGroups;for(let an=0,it=jt.length;an<it;an++){let nh=jt[an];Ft.update(nh,sn),Ft.bind(nh,sn)}}return sn}(E,q,J,j,G);k.setMaterial(j,pe);let Se=J.index,be=1;if(j.wireframe===!0){if(Se=Me.getWireframeAttribute(J),Se===void 0)return;be=2}let ge=J.drawRange,ve=J.attributes.position,Ce=ge.start*be,Qe=(ge.start+ge.count)*be;$!==null&&(Ce=Math.max(Ce,$.start*be),Qe=Math.min(Qe,($.start+$.count)*be)),Se!==null?(Ce=Math.max(Ce,0),Qe=Math.min(Qe,Se.count)):ve!=null&&(Ce=Math.max(Ce,0),Qe=Math.min(Qe,ve.count));let Ye=Qe-Ce;if(Ye<0||Ye===1/0)return;let pt;at.setup(G,j,ye,J,Se);let tt=Mt;if(Se!==null&&(pt=me.get(Se),tt=Xt,tt.setIndex(pt)),G.isMesh)j.wireframe===!0?(k.setLineWidth(j.wireframeLinewidth*U()),tt.setMode(W.LINES)):tt.setMode(W.TRIANGLES);else if(G.isLine){let ke=j.linewidth;ke===void 0&&(ke=1),k.setLineWidth(ke*U()),G.isLineSegments?tt.setMode(W.LINES):G.isLineLoop?tt.setMode(W.LINE_LOOP):tt.setMode(W.LINE_STRIP)}else G.isPoints?tt.setMode(W.POINTS):G.isSprite&&tt.setMode(W.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)tt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))tt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,Pt=G._multiDrawCounts,bt=G._multiDrawCount,Be=Se?me.get(Se).bytesPerElement:1,Le=Q.get(j).currentProgram.getUniforms();for(let $t=0;$t<bt;$t++)Le.setValue(W,"_gl_DrawID",$t),tt.render(ke[$t]/Be,Pt[$t])}else if(G.isInstancedMesh)tt.renderInstances(Ce,Ye,G.count);else if(J.isInstancedBufferGeometry){let ke=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pt=Math.min(J.instanceCount,ke);tt.renderInstances(Ce,Ye,Pt)}else tt.render(Ce,Ye)},this.compile=function(E,q,J=null){J===null&&(J=E),g=Ue.get(J),g.init(q),_.push(g),J.traverseVisible(function(G){G.isLight&&G.layers.test(q.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),E!==J&&E.traverseVisible(function(G){G.isLight&&G.layers.test(q.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let j=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let $=G.material;if($)if(Array.isArray($))for(let pe=0;pe<$.length;pe++){let ye=$[pe];Ni(ye,J,G),j.add(ye)}else Ni($,J,G),j.add($)}),_.pop(),g=null,j},this.compileAsync=function(E,q,J=null){let j=this.compile(E,q,J);return new Promise(G=>{function $(){j.forEach(function(pe){Q.get(pe).currentProgram.isReady()&&j.delete(pe)}),j.size!==0?setTimeout($,10):G(E)}H.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Cn=null;function Pn(){St.stop()}function br(){St.start()}let St=new Fu;function Tr(E,q,J,j){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ce.intersectsSprite(E)){j&&C.setFromMatrixPosition(E.matrixWorld).applyMatrix4(D);let $=Ae.update(E),pe=E.material;pe.visible&&m.push(E,$,pe,J,C.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ce.intersectsObject(E))){let $=Ae.update(E),pe=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),C.copy(E.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),C.copy($.boundingSphere.center)),C.applyMatrix4(E.matrixWorld).applyMatrix4(D)),Array.isArray(pe)){let ye=$.groups;for(let Se=0,be=ye.length;Se<be;Se++){let ge=ye[Se],ve=pe[ge.materialIndex];ve&&ve.visible&&m.push(E,$,ve,J,C.z,ge)}}else pe.visible&&m.push(E,$,pe,J,C.z,null)}}let G=E.children;for(let $=0,pe=G.length;$<pe;$++)Tr(G[$],q,J,j)}function ps(E,q,J,j){let G=E.opaque,$=E.transmissive,pe=E.transparent;g.setupLightsView(J),oe===!0&&je.setGlobalState(y.clippingPlanes,J),j&&k.viewport(P.copy(j)),G.length>0&&In(G,q,J),$.length>0&&In($,q,J),pe.length>0&&In(pe,q,J),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function wr(E,q,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new Ut(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?li:ji,minFilter:Wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let G=g.state.transmissionRenderTarget[j.id],$=j.viewport||P;G.setSize($.z,$.w);let pe=y.getRenderTarget();y.setRenderTarget(G),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),T&&Re.render(J);let ye=y.toneMapping;y.toneMapping=0;let Se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),oe===!0&&je.setGlobalState(y.clippingPlanes,j),In(E,J,j),ie.updateMultisampleRenderTarget(G),ie.updateRenderTargetMipmap(G),H.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let ge=0,ve=q.length;ge<ve;ge++){let Ce=q[ge],Qe=Ce.object,Ye=Ce.geometry,pt=Ce.material,tt=Ce.group;if(pt.side===2&&Qe.layers.test(j.layers)){let ke=pt.side;pt.side=1,pt.needsUpdate=!0,Er(Qe,J,j,Ye,pt,tt),pt.side=ke,pt.needsUpdate=!0,be=!0}}be===!0&&(ie.updateMultisampleRenderTarget(G),ie.updateRenderTargetMipmap(G))}y.setRenderTarget(pe),y.setClearColor(B,X),Se!==void 0&&(j.viewport=Se),y.toneMapping=ye}function In(E,q,J){let j=q.isScene===!0?q.overrideMaterial:null;for(let G=0,$=E.length;G<$;G++){let pe=E[G],ye=pe.object,Se=pe.geometry,be=j===null?pe.material:j,ge=pe.group;ye.layers.test(J.layers)&&Er(ye,q,J,Se,be,ge)}}function Er(E,q,J,j,G,$){E.onBeforeRender(y,q,J,j,G,$),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(y,q,J,j,E,$),G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=1,G.needsUpdate=!0,y.renderBufferDirect(J,q,j,G,E,$),G.side=0,G.needsUpdate=!0,y.renderBufferDirect(J,q,j,G,E,$),G.side=2):y.renderBufferDirect(J,q,j,G,E,$),E.onAfterRender(y,q,J,j,G,$)}function rn(E,q,J){q.isScene!==!0&&(q=L);let j=Q.get(E),G=g.state.lights,$=g.state.shadowsArray,pe=G.state.version,ye=De.getParameters(E,G.state,$,q,J),Se=De.getProgramCacheKey(ye),be=j.programs;j.environment=E.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(E.isMeshStandardMaterial?de:ue).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,be===void 0&&(E.addEventListener("dispose",nn),be=new Map,j.programs=be);let ge=be.get(Se);if(ge!==void 0){if(j.currentProgram===ge&&j.lightsStateVersion===pe)return Rr(E,ye),ge}else ye.uniforms=De.getUniforms(E),E.onBeforeCompile(ye,y),ge=De.acquireProgram(ye,Se),be.set(Se,ge),j.uniforms=ye.uniforms;let ve=j.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(ve.clippingPlanes=je.uniform),Rr(E,ye),j.needsLights=function(Ce){return Ce.isMeshLambertMaterial||Ce.isMeshToonMaterial||Ce.isMeshPhongMaterial||Ce.isMeshStandardMaterial||Ce.isShadowMaterial||Ce.isShaderMaterial&&Ce.lights===!0}(E),j.lightsStateVersion=pe,j.needsLights&&(ve.ambientLightColor.value=G.state.ambient,ve.lightProbe.value=G.state.probe,ve.directionalLights.value=G.state.directional,ve.directionalLightShadows.value=G.state.directionalShadow,ve.spotLights.value=G.state.spot,ve.spotLightShadows.value=G.state.spotShadow,ve.rectAreaLights.value=G.state.rectArea,ve.ltc_1.value=G.state.rectAreaLTC1,ve.ltc_2.value=G.state.rectAreaLTC2,ve.pointLights.value=G.state.point,ve.pointLightShadows.value=G.state.pointShadow,ve.hemisphereLights.value=G.state.hemi,ve.directionalShadowMap.value=G.state.directionalShadowMap,ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ve.spotShadowMap.value=G.state.spotShadowMap,ve.spotLightMatrix.value=G.state.spotLightMatrix,ve.spotLightMap.value=G.state.spotLightMap,ve.pointShadowMap.value=G.state.pointShadowMap,ve.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=ge,j.uniformsList=null,ge}function Ar(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=tr.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Rr(E,q){let J=Q.get(E);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.batchingColor=q.batchingColor,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.instancingMorph=q.instancingMorph,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}St.setAnimationLoop(function(E){Cn&&Cn(E)}),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(E){Cn=E,$e.setAnimationLoop(E),E===null?St.stop():St.start()},$e.addEventListener("sessionstart",Pn),$e.addEventListener("sessionend",br),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&($e.cameraAutoUpdate===!0&&$e.updateCamera(q),q=$e.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,q,O),g=Ue.get(E,_.length),g.init(q),_.push(g),D.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ce.setFromProjectionMatrix(D),b=this.localClippingEnabled,oe=je.init(this.clippingPlanes,b),m=Fe.get(E,x.length),m.init(),x.push(m),$e.enabled===!0&&$e.isPresenting===!0){let $=y.xr.getDepthSensingMesh();$!==null&&Tr($,q,-1/0,y.sortObjects)}Tr(E,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,_e),T=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,T&&Re.addToRenderList(m,E),this.info.render.frame++,oe===!0&&je.beginShadows();let J=g.state.shadowsArray;xe.render(J,E,q),oe===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,G=m.transmissive;if(g.setupLights(),q.isArrayCamera){let $=q.cameras;if(G.length>0)for(let pe=0,ye=$.length;pe<ye;pe++)wr(j,G,E,$[pe]);T&&Re.render(E);for(let pe=0,ye=$.length;pe<ye;pe++){let Se=$[pe];ps(m,E,Se,Se.viewport)}}else G.length>0&&wr(j,G,E,q),T&&Re.render(E),ps(m,E,q);O!==null&&(ie.updateMultisampleRenderTarget(O),ie.updateRenderTargetMipmap(O)),E.isScene===!0&&E.onAfterRender(y,E,q),at.resetDefaultState(),z=-1,V=null,_.pop(),_.length>0?(g=_[_.length-1],oe===!0&&je.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(E,q,J){Q.get(E.texture).__webglTexture=q,Q.get(E.depthTexture).__webglTexture=J;let j=Q.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,q){let J=Q.get(E);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,J=0){O=E,w=q,A=J;let j=!0,G=null,$=!1,pe=!1;if(E){let ye=Q.get(E);if(ye.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(W.FRAMEBUFFER,null),j=!1;else if(ye.__webglFramebuffer===void 0)ie.setupRenderTarget(E);else if(ye.__hasExternalTextures)ie.rebindTextures(E,Q.get(E.texture).__webglTexture,Q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ge=E.depthTexture;if(ye.__boundDepthTexture!==ge){if(ge!==null&&Q.has(ge)&&(E.width!==ge.image.width||E.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(E)}}let Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let be=Q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(G=Array.isArray(be[q])?be[q][J]:be[q],$=!0):G=E.samples>0&&ie.useMultisampledRTT(E)===!1?Q.get(E).__webglMultisampledFramebuffer:Array.isArray(be)?be[J]:be,P.copy(E.viewport),I.copy(E.scissor),F=E.scissorTest}else P.copy(ne).multiplyScalar(ee).floor(),I.copy(se).multiplyScalar(ee).floor(),F=he;if(k.bindFramebuffer(W.FRAMEBUFFER,G)&&j&&k.drawBuffers(E,G),k.viewport(P),k.scissor(I),k.setScissorTest(F),$){let ye=Q.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,ye.__webglTexture,J)}else if(pe){let ye=Q.get(E.texture),Se=q||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,ye.__webglTexture,J||0,Se)}z=-1},this.readRenderTargetPixels=function(E,q,J,j,G,$,pe){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){k.bindFramebuffer(W.FRAMEBUFFER,ye);try{let Se=E.texture,be=Se.format,ge=Se.type;if(!Y.textureFormatReadable(be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ge))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=E.width-j&&J>=0&&J<=E.height-G&&W.readPixels(q,J,j,G,ct.convert(be),ct.convert(ge),$)}finally{let Se=O!==null?Q.get(O).__webglFramebuffer:null;k.bindFramebuffer(W.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(E,q,J,j,G,$,pe){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){let Se=E.texture,be=Se.format,ge=Se.type;if(!Y.textureFormatReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=E.width-j&&J>=0&&J<=E.height-G){k.bindFramebuffer(W.FRAMEBUFFER,ye);let ve=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ve),W.bufferData(W.PIXEL_PACK_BUFFER,$.byteLength,W.STREAM_READ),W.readPixels(q,J,j,G,ct.convert(be),ct.convert(ge),0);let Ce=O!==null?Q.get(O).__webglFramebuffer:null;k.bindFramebuffer(W.FRAMEBUFFER,Ce);let Qe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(Ye,pt,tt){return new Promise(function(ke,Pt){setTimeout(function bt(){switch(Ye.clientWaitSync(pt,Ye.SYNC_FLUSH_COMMANDS_BIT,0)){case Ye.WAIT_FAILED:Pt();break;case Ye.TIMEOUT_EXPIRED:setTimeout(bt,tt);break;default:ke()}},tt)})}(W,Qe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ve),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,$),W.deleteBuffer(ve),W.deleteSync(Qe),$}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,q=null,J=0){E.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-J),G=Math.floor(E.image.width*j),$=Math.floor(E.image.height*j),pe=q!==null?q.x:0,ye=q!==null?q.y:0;ie.setTexture2D(E,0),W.copyTexSubImage2D(W.TEXTURE_2D,J,0,0,pe,ye,G,$),k.unbindTexture()},this.copyTextureToTexture=function(E,q,J=null,j=null,G=0){let $,pe,ye,Se,be,ge,ve,Ce,Qe;E.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],q=arguments[2],G=arguments[3]||0,J=null);let Ye=E.isCompressedTexture?E.mipmaps[G]:E.image;J!==null?($=J.max.x-J.min.x,pe=J.max.y-J.min.y,ye=J.isBox3?J.max.z-J.min.z:1,Se=J.min.x,be=J.min.y,ge=J.isBox3?J.min.z:0):($=Ye.width,pe=Ye.height,ye=Ye.depth||1,Se=0,be=0,ge=0),j!==null?(ve=j.x,Ce=j.y,Qe=j.z):(ve=0,Ce=0,Qe=0);let pt=ct.convert(q.format),tt=ct.convert(q.type),ke;q.isData3DTexture?(ie.setTexture3D(q,0),ke=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ie.setTexture2DArray(q,0),ke=W.TEXTURE_2D_ARRAY):(ie.setTexture2D(q,0),ke=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let Pt=W.getParameter(W.UNPACK_ROW_LENGTH),bt=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Be=W.getParameter(W.UNPACK_SKIP_PIXELS),Le=W.getParameter(W.UNPACK_SKIP_ROWS),$t=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ye.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ye.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Se),W.pixelStorei(W.UNPACK_SKIP_ROWS,be),W.pixelStorei(W.UNPACK_SKIP_IMAGES,ge);let $a=E.isDataArrayTexture||E.isData3DTexture,Cr=q.isDataArrayTexture||q.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ln=Q.get(E),Ka=Q.get(q),Qa=Q.get(Ln.__renderTarget),eo=Q.get(Ka.__renderTarget);k.bindFramebuffer(W.READ_FRAMEBUFFER,Qa.__webglFramebuffer),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,eo.__webglFramebuffer);for(let Oi=0;Oi<ye;Oi++)$a&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Q.get(E).__webglTexture,G,ge+Oi),E.isDepthTexture?(Cr&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Q.get(q).__webglTexture,G,Qe+Oi),W.blitFramebuffer(Se,be,$,pe,ve,Ce,$,pe,W.DEPTH_BUFFER_BIT,W.NEAREST)):Cr?W.copyTexSubImage3D(ke,G,ve,Ce,Qe+Oi,Se,be,$,pe):W.copyTexSubImage2D(ke,G,ve,Ce,Qe+Oi,Se,be,$,pe);k.bindFramebuffer(W.READ_FRAMEBUFFER,null),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Cr?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(ke,G,ve,Ce,Qe,$,pe,ye,pt,tt,Ye.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(ke,G,ve,Ce,Qe,$,pe,ye,pt,Ye.data):W.texSubImage3D(ke,G,ve,Ce,Qe,$,pe,ye,pt,tt,Ye):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,G,ve,Ce,$,pe,pt,tt,Ye.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,G,ve,Ce,Ye.width,Ye.height,pt,Ye.data):W.texSubImage2D(W.TEXTURE_2D,G,ve,Ce,$,pe,pt,tt,Ye);W.pixelStorei(W.UNPACK_ROW_LENGTH,Pt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Be),W.pixelStorei(W.UNPACK_SKIP_ROWS,Le),W.pixelStorei(W.UNPACK_SKIP_IMAGES,$t),G===0&&q.generateMipmaps&&W.generateMipmap(ke),k.unbindTexture()},this.copyTextureToTexture3D=function(E,q,J=null,j=null,G=0){return E.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,E=arguments[2],q=arguments[3],G=arguments[4]||0),Gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,q,J,j,G)},this.initRenderTarget=function(E){Q.get(E).__webglFramebuffer===void 0&&ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ie.setTextureCube(E,0):E.isData3DTexture?ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ie.setTexture2DArray(E,0):ie.setTexture2D(E,0),k.unbindTexture()},this.resetState=function(){w=0,A=0,O=null,k.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var Ri=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dt,this.environmentIntensity=1,this.environmentRotation=new Dt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},It=new S,la=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ni(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ke(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),i=Ke(i,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new Ge(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yn=class extends Ai{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jn,Fr=new S,qn=new S,Yn=new S,Zn=new re,Br=new re,Vu=new Pe,Ns=new S,zr=new S,Os=new S,Qh=new re,Lo=new re,eu=new re,ur=class extends Tt{constructor(e=new yn){if(super(),this.isSprite=!0,this.type="Sprite",jn===void 0){jn=new Xe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fl(t,5);jn.setIndex([0,1,2,0,2,3]),jn.setAttribute("position",new la(i,3,0,!1)),jn.setAttribute("uv",new la(i,2,3,!1))}this.geometry=jn,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qn.setFromMatrixScale(this.matrixWorld),Vu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qn.multiplyScalar(-Yn.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let o=this.center;Fs(Ns.set(-.5,-.5,0),Yn,o,qn,n,s),Fs(zr.set(.5,-.5,0),Yn,o,qn,n,s),Fs(Os.set(.5,.5,0),Yn,o,qn,n,s),Qh.set(0,0),Lo.set(1,0),eu.set(1,1);let a=e.ray.intersectTriangle(Ns,zr,Os,!1,Fr);if(a===null&&(Fs(zr.set(-.5,.5,0),Yn,o,qn,n,s),Lo.set(0,1),a=e.ray.intersectTriangle(Ns,Os,zr,!1,Fr),a===null))return;let l=e.ray.origin.distanceTo(Fr);l<e.near||l>e.far||t.push({distance:l,point:Fr.clone(),uv:Ti.getInterpolation(Fr,Ns,zr,Os,Qh,Lo,eu,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fs(r,e,t,i,n,s){Zn.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(Br.x=s*Zn.x-n*Zn.y,Br.y=n*Zn.x+s*Zn.y):Br.copy(Zn),r.copy(e),r.x+=Br.x,r.y+=Br.y,r.applyMatrix4(Vu)}var sg=new S,ag=new S;var og=new S,lg=new Je,cg=new Je,hg=new S,ug=new Pe,dg=new S,pg=new Gt,fg=new Pe,mg=new _n;var Bl=class extends Bt{constructor(e=null,t=1,i=1,n,s,o,a,l,c=1003,h=1003,d,u){super(null,o,a,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gg=new Pe,vg=new Pe;var ca=class extends Ge{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jn=new Pe,tu=new Pe,Bs=[],iu=new ai,$f=new Pe,Hr=new we,kr=new Gt,dr=class extends we{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,$f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),iu.copy(e.boundingBox).applyMatrix4(Jn),this.boundingBox.union(iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jn),kr.copy(e.boundingSphere).applyMatrix4(Jn),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let o=0;o<i.length;o++)i[o]=n[s+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),e.ray.intersectsSphere(kr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Jn),tu.multiplyMatrices(i,Jn),Hr.matrixWorld=tu,Hr.raycast(e,Bs);for(let o=0,a=Bs.length;o<a;o++){let l=Bs[o];l.instanceId=s,l.object=this,t.push(l)}Bs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bl(new Float32Array(n*this.count),n,this.count,Tc,di));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var zl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=n}reset(){this.list.length=0,this.index=0}},xg=new Pe,_g=new ae(1,1,1),yg=new lr,Mg=new ai,Sg=new Gt,bg=new S,Tg=new S,wg=new S,Eg=new zl,Ag=new we;var Rg=new S,Cg=new S,Pg=new Pe,Ig=new _n,Lg=new Gt,Ug=new S,Dg=new S;var Ng=new S,Og=new S;var es=class extends Ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new Pe,Hl=new _n,zs=new Gt,Hs=new S,Ci=class extends Tt{constructor(e=new Xe,t=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(n),zs.radius+=s,e.ray.intersectsSphere(zs)===!1)return;nu.copy(n).invert(),Hl.copy(e.ray).applyMatrix4(nu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null)for(let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);d<u;d++){let p=c.getX(d);Hs.fromBufferAttribute(h,p),ru(Hs,p,l,n,e,t,this)}else for(let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);d<u;d++)Hs.fromBufferAttribute(h,d),ru(Hs,d,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let o=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}};function ru(r,e,t,i,n,s,o){let a=Hl.distanceSqToPoint(r);if(a<t){let l=new S;Hl.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ct=class extends Bt{constructor(e,t,i,n,s,o,a,l,c){super(e,t,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,o;o=t||e*i[s-1];let a,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),a=i[n]-o,a<0)l=n+1;else{if(!(a>0)){c=n;break}c=n-1}if(n=c,i[n]===o)return n/(s-1);let h=i[n];return(n+(o-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=t||(o.isVector2?new re:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new S,n=[],s=[],o=[],a=new S,l=new Pe;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new S)}s[0]=new S,o[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(n[p-1],n[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(ft(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(ft(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),o[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ts=class extends Yt{constructor(e=0,t=0,i=1,n=1,s=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new re){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=o?0:n),this.aClockwise!==!0||o||(s===n?s=-n:s-=n);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kl=class extends ts{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let r=0,e=0,t=0,i=0;function n(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,n(o,a,u,p)},calc:function(s){let o=s*s;return r+e*s+t*o+i*(o*s)}}}var ks=new S,Uo=new Cc,Do=new Cc,No=new Cc,pr=class extends Yt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new S){let i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?a=n[(c-1)%s]:(ks.subVectors(n[0],n[1]).add(n[0]),a=ks);let d=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(ks.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=ks),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Uo.initNonuniformCatmullRom(a.x,d.x,u.x,l.x,f,v,m),Do.initNonuniformCatmullRom(a.y,d.y,u.y,l.y,f,v,m),No.initNonuniformCatmullRom(a.z,d.z,u.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(a.x,d.x,u.x,l.x,this.tension),Do.initCatmullRom(a.y,d.y,u.y,l.y,this.tension),No.initCatmullRom(a.z,d.z,u.z,l.z,this.tension));return i.set(Uo.calc(h),Do.calc(h),No.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new S().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function su(r,e,t,i,n){let s=.5*(i-e),o=.5*(n-t),a=r*r;return(2*t-2*i+s+o)*(r*a)+(-3*t+3*i-2*s-o)*a+s*r+t}function jr(r,e,t,i){return function(n,s){let o=1-n;return o*o*s}(r,e)+function(n,s){return 2*(1-n)*n*s}(r,t)+function(n,s){return n*n*s}(r,i)}function qr(r,e,t,i,n){return function(s,o){let a=1-s;return a*a*a*o}(r,e)+function(s,o){let a=1-s;return 3*a*a*s*o}(r,t)+function(s,o){return 3*(1-s)*s*s*o}(r,i)+function(s,o){return s*s*s*o}(r,n)}var ha=class extends Yt{constructor(e=new re,t=new re,i=new re,n=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qr(e,n.x,s.x,o.x,a.x),qr(e,n.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends Yt{constructor(e=new S,t=new S,i=new S,n=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(qr(e,n.x,s.x,o.x,a.x),qr(e,n.y,s.y,o.y,a.y),qr(e,n.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Yt{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends Yt{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Yt{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(jr(e,n.x,s.x,o.x),jr(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Yt{constructor(e=new S,t=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(jr(e,n.x,s.x,o.x),jr(e,n.y,s.y,o.y),jr(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Yt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(su(a,l.x,c.x,h.x,d.x),su(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new re().fromArray(n))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:pr,CubicBezierCurve:ha,CubicBezierCurve3:Vl,EllipseCurve:ts,LineCurve:ua,LineCurve3:Gl,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:fa}),Wl=class extends Yt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let o=n[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let o=s[n],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ma[n.type]().fromJSON(n))}return this}},is=class extends Wl{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ua(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new da(this.currentPoint.clone(),new re(e,t),new re(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,o){let a=new ha(this.currentPoint.clone(),new re(e,t),new re(i,n),new re(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,n,s,o),this}absarc(e,t,i,n,s,o){return this.absellipse(e,t,i,i,n,s,o),this}ellipse(e,t,i,n,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,o,a,l),this}absellipse(e,t,i,n,s,o,a,l){let c=new ts(e,t,i,n,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ga=class r extends Xe{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ft(n,0,2*Math.PI);let s=[],o=[],a=[],l=[],c=[],h=1/t,d=new S,u=new re,p=new S,f=new S,v=new S,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let _=i+x*h*n,y=Math.sin(_),R=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*R,o.push(d.x,d.y,d.z),u.x=x/t,u.y=w/(e.length-1),a.push(u.x,u.y);let A=l[3*w+0]*y,O=l[3*w+1],z=l[3*w+0]*R;c.push(A,O,z)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,R=y,w=y+e.length,A=y+e.length+1,O=y+1;s.push(R,w,O),s.push(A,O,w)}this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Xl=class r extends ga{constructor(e=1,t=1,i=4,n=8){let s=new is;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},jl=class r extends Xe{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new S,h=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class r extends Xe{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,v=[],m=i/2,g=0;function x(_){let y=f,R=new re,w=new S,A=0,O=_===!0?e:t,z=_===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,m*z,0),u.push(0,z,0),p.push(.5,.5),f++;let V=f;for(let P=0;P<=n;P++){let I=P/n*l+a,F=Math.cos(I),B=Math.sin(I);w.x=O*B,w.y=m*z,w.z=O*F,d.push(w.x,w.y,w.z),u.push(0,z,0),R.x=.5*F+.5,R.y=.5*B*z+.5,p.push(R.x,R.y),f++}for(let P=0;P<n;P++){let I=y+P,F=V+P;_===!0?h.push(F,F+1,I):h.push(F+1,F,I),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}(function(){let _=new S,y=new S,R=0,w=(t-e)/i;for(let A=0;A<=s;A++){let O=[],z=A/s,V=z*(t-e)+e;for(let P=0;P<=n;P++){let I=P/n,F=I*l+a,B=Math.sin(F),X=Math.cos(F);y.x=V*B,y.y=-z*i+m,y.z=V*X,d.push(y.x,y.y,y.z),_.set(B,w,X).normalize(),u.push(_.x,_.y,_.z),p.push(I,1-z),O.push(f++)}v.push(O)}for(let A=0;A<n;A++)for(let O=0;O<s;O++){let z=v[O][A],V=v[O+1][A],P=v[O+1][A+1],I=v[O][A+1];(e>0||O!==0)&&(h.push(z,V,I),R+=3),(t>0||O!==s-1)&&(h.push(V,P,I),R+=3)}c.addGroup(g,R,0),g+=R})(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ql=class r extends oi{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,a=2*Math.PI){super(0,e,t,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mn=class r extends Xe{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],o=[];function a(u,p,f,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let _=u.clone().lerp(f,x/m),y=p.clone().lerp(f,x/m),R=m-x;for(let w=0;w<=R;w++)g[x][w]=w===0&&x===m?_:_.clone().lerp(y,w/R)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let y=Math.floor(_/2);_%2==0?(l(g[x][y+1]),l(g[x+1][y]),l(g[x][y])):(l(g[x][y+1]),l(g[x+1][y+1]),l(g[x+1][y]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,v){v<0&&u.x===1&&(o[p]=u.x-1),f.x===0&&f.z===0&&(o[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new S,f=new S,v=new S;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),a(p,f,v,u)})(n),function(u){let p=new S;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z}(i),function(){let u=new S;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let v=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(v,1-m)}var p;(function(){let f=new S,v=new S,m=new S,g=new S,x=new re,_=new re,y=new re;for(let R=0,w=0;R<s.length;R+=9,w+=6){f.set(s[R+0],s[R+1],s[R+2]),v.set(s[R+3],s[R+4],s[R+5]),m.set(s[R+6],s[R+7],s[R+8]),x.set(o[w+0],o[w+1]),_.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),g.copy(f).add(v).add(m).divideScalar(3);let A=d(g);h(x,w+0,f,A),h(_,w+2,v,A),h(y,w+4,m,A)}})(),function(){for(let f=0;f<o.length;f+=6){let v=o[f+0],m=o[f+2],g=o[f+4],x=Math.max(v,m,g),_=Math.min(v,m,g);x>.9&&_<.1&&(v<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),g<.2&&(o[f+4]+=1))}}()}(),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(s.slice(),3)),this.setAttribute("uv",new Ee(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Yl=class r extends Mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Vs=new S,Gs=new S,Oo=new S,Ws=new Ti,Zl=class extends Xe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Qn*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=Ws;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Ws.getNormal(Oo),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,d[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let _=(x+1)%3,y=d[x],R=d[_],w=Ws[h[x]],A=Ws[h[_]],O=`${y}_${R}`,z=`${R}_${y}`;z in u&&u[z]?(Oo.dot(u[z].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(A.x,A.y,A.z)),u[z]=null):O in u||(u[O]={index0:c[x],index1:c[_],normal:Oo.clone()})}}for(let f in u)if(u[f]){let{index0:v,index1:m}=u[f];Vs.fromBufferAttribute(a,v),Gs.fromBufferAttribute(a,m),p.push(Vs.x,Vs.y,Vs.z),p.push(Gs.x,Gs.y,Gs.z)}this.setAttribute("position",new Ee(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zi=class extends is{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new is().fromJSON(n))}return this}},Kf=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=au(r,0,n,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,p;if(i&&(s=function(f,v,m,g){let x=[],_,y,R,w,A;for(_=0,y=v.length;_<y;_++)R=v[_]*g,w=_<y-1?v[_+1]*g:f.length,A=au(f,R,w,g,!1),A===A.next&&(A.steiner=!0),x.push(am(A));for(x.sort(nm),_=0;_<x.length;_++)m=rm(x[_],m);return m}(r,e,s,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)d=r[f],u=r[f+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return ns(s,o,t,a,l,p,0),o};function au(r,e,t,i,n){let s,o;if(n===function(a,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return d}(r,e,t,i)>0)for(s=e;s<t;s+=i)o=ou(s,r[s],r[s+1],o);else for(s=t-i;s>=e;s-=i)o=ou(s,r[s],r[s+1],o);return o&&Ra(o,o.next)&&(ss(o),o=o.next),o}function Sn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Ra(i,i.next)&&st(i.prev,i,i.next)!==0)i=i.next;else{if(ss(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ns(r,e,t,i,n,s,o){if(!r)return;!o&&s&&function(h,d,u,p){let f=h;do f.z===0&&(f.z=Jl(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(v){let m,g,x,_,y,R,w,A,O=1;do{for(g=v,v=null,y=null,R=0;g;){for(R++,x=g,w=0,m=0;m<O&&(w++,x=x.nextZ,x);m++);for(A=O;w>0||A>0&&x;)w!==0&&(A===0||!x||g.z<=x.z)?(_=g,g=g.nextZ,w--):(_=x,x=x.nextZ,A--),y?y.nextZ=_:v=_,_.prevZ=y,y=_;g=x}y.nextZ=null,O*=2}while(R>1)}(f)}(r,i,n,s);let a,l,c=r;for(;r.prev!==r.next;)if(a=r.prev,l=r.next,s?em(r,i,n,s):Qf(r))e.push(a.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),ss(r),r=l.next,c=l.next;else if((r=l)===c){o?o===1?ns(r=tm(Sn(r),e,t),e,t,i,n,s,2):o===2&&im(r,e,t,i,n,s):ns(Sn(r),e,t,i,n,s,1);break}}function Qf(r){let e=r.prev,t=r,i=r.next;if(st(e,t,i)>=0)return!1;let n=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=n<s?n<o?n:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,u=n>s?n>o?n:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Kn(n,a,s,l,o,c,f.x,f.y)&&st(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function em(r,e,t,i){let n=r.prev,s=r,o=r.next;if(st(n,s,o)>=0)return!1;let a=n.x,l=s.x,c=o.x,h=n.y,d=s.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,g=Jl(p,f,e,t,i),x=Jl(v,m,e,t,i),_=r.prevZ,y=r.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==n&&_!==o&&Kn(a,h,l,d,c,u,_.x,_.y)&&st(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==n&&y!==o&&Kn(a,h,l,d,c,u,y.x,y.y)&&st(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==n&&_!==o&&Kn(a,h,l,d,c,u,_.x,_.y)&&st(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==n&&y!==o&&Kn(a,h,l,d,c,u,y.x,y.y)&&st(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tm(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Ra(n,s)&&Gu(n,i,i.next,s)&&rs(n,s)&&rs(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ss(i),ss(i.next),i=r=s),i=i.next}while(i!==r);return Sn(i)}function im(r,e,t,i,n,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&om(o,a)){let l=Wu(o,a);return o=Sn(o,o.next),l=Sn(l,l.next),ns(o,e,t,i,n,s,0),void ns(l,e,t,i,n,s,0)}a=a.next}o=o.next}while(o!==r)}function nm(r,e){return r.x-e.x}function rm(r,e){let t=function(n,s){let o,a=s,l=-1/0,c=n.x,h=n.y;do{if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let m=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=c&&m>l&&(l=m,o=a.x<a.next.x?a:a.next,m===c))return o}a=a.next}while(a!==s);if(!o)return null;let d=o,u=o.x,p=o.y,f,v=1/0;a=o;do c>=a.x&&a.x>=u&&c!==a.x&&Kn(h<p?c:l,h,u,p,h<p?l:c,h,a.x,a.y)&&(f=Math.abs(h-a.y)/(c-a.x),rs(a,n)&&(f<v||f===v&&(a.x>o.x||a.x===o.x&&sm(o,a)))&&(o=a,v=f)),a=a.next;while(a!==d);return o}(r,e);if(!t)return e;let i=Wu(t,r);return Sn(i,i.next),Sn(t,t.next)}function sm(r,e){return st(r.prev,r,e.prev)<0&&st(e.next,r,r.next)<0}function Jl(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function am(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Kn(r,e,t,i,n,s,o,a){return(n-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(n-o)*(i-a)}function om(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Gu(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1}(r,e)&&(rs(r,e)&&rs(e,r)&&function(t,i){let n=t,s=!1,o=(t.x+i.x)/2,a=(t.y+i.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&o<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s}(r,e)&&(st(r.prev,r,e.prev)||st(r,e.prev,e))||Ra(r,e)&&st(r.prev,r,r.next)>0&&st(e.prev,e,e.next)>0)}function st(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ra(r,e){return r.x===e.x&&r.y===e.y}function Gu(r,e,t,i){let n=js(st(r,e,t)),s=js(st(r,e,i)),o=js(st(t,i,r)),a=js(st(t,i,e));return n!==s&&o!==a||!(n!==0||!Xs(r,t,e))||!(s!==0||!Xs(r,i,e))||!(o!==0||!Xs(t,r,i))||!(a!==0||!Xs(t,e,i))}function Xs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function js(r){return r>0?1:r<0?-1:0}function rs(r,e){return st(r.prev,r,r.next)<0?st(r,e,r.next)>=0&&st(r,r.prev,e)>=0:st(r,e,r.prev)<0||st(r,r.next,e)<0}function Wu(r,e){let t=new $l(r.i,r.x,r.y),i=new $l(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ou(r,e,t,i){let n=new $l(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ss(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function $l(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Xi=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];lu(e),cu(i,e);let o=e.length;t.forEach(lu);for(let l=0;l<t.length;l++)n.push(o),o+=t[l].length,cu(i,t[l]);let a=Kf(i,n);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function lu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function cu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var bn=class r extends Xe{constructor(e=new Zi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:lm,_,y,R,w,A,O=!1;g&&(_=g.getSpacedPoints(h),O=!0,u=!1,y=g.computeFrenetFrames(h,!1),R=new S,w=new S,A=new S),u||(m=0,p=0,f=0,v=0);let z=a.extractPoints(c),V=z.shape,P=z.holes;if(!Xi.isClockWise(V)){V=V.reverse();for(let N=0,C=P.length;N<C;N++){let L=P[N];Xi.isClockWise(L)&&(P[N]=L.reverse())}}let I=Xi.triangulateShape(V,P),F=V;for(let N=0,C=P.length;N<C;N++){let L=P[N];V=V.concat(L)}function B(N,C,L){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(C,L)}let X=V.length,K=I.length;function te(N,C,L){let T,U,H,Y=N.x-C.x,k=N.y-C.y,Z=L.x-N.x,Q=L.y-N.y,ie=Y*Y+k*k,ue=Y*Q-k*Z;if(Math.abs(ue)>Number.EPSILON){let de=Math.sqrt(ie),me=Math.sqrt(Z*Z+Q*Q),Me=C.x-k/de,Ae=C.y+Y/de,De=((L.x-Q/me-Me)*Q-(L.y+Z/me-Ae)*Z)/(Y*Q-k*Z);T=Me+Y*De-N.x,U=Ae+k*De-N.y;let Te=T*T+U*U;if(Te<=2)return new re(T,U);H=Math.sqrt(Te/2)}else{let de=!1;Y>Number.EPSILON?Z>Number.EPSILON&&(de=!0):Y<-Number.EPSILON?Z<-Number.EPSILON&&(de=!0):Math.sign(k)===Math.sign(Q)&&(de=!0),de?(T=-k,U=Y,H=Math.sqrt(ie)):(T=Y,U=k,H=Math.sqrt(ie/2))}return new re(T/H,U/H)}let ee=[];for(let N=0,C=F.length,L=C-1,T=N+1;N<C;N++,L++,T++)L===C&&(L=0),T===C&&(T=0),ee[N]=te(F[N],F[L],F[T]);let le=[],_e,ne=ee.concat();for(let N=0,C=P.length;N<C;N++){let L=P[N];_e=[];for(let T=0,U=L.length,H=U-1,Y=T+1;T<U;T++,H++,Y++)H===U&&(H=0),Y===U&&(Y=0),_e[T]=te(L[T],L[H],L[Y]);le.push(_e),ne=ne.concat(_e)}for(let N=0;N<m;N++){let C=N/m,L=p*Math.cos(C*Math.PI/2),T=f*Math.sin(C*Math.PI/2)+v;for(let U=0,H=F.length;U<H;U++){let Y=B(F[U],ee[U],T);ce(Y.x,Y.y,-L)}for(let U=0,H=P.length;U<H;U++){let Y=P[U];_e=le[U];for(let k=0,Z=Y.length;k<Z;k++){let Q=B(Y[k],_e[k],T);ce(Q.x,Q.y,-L)}}}let se=f+v;for(let N=0;N<X;N++){let C=u?B(V[N],ne[N],se):V[N];O?(w.copy(y.normals[0]).multiplyScalar(C.x),R.copy(y.binormals[0]).multiplyScalar(C.y),A.copy(_[0]).add(w).add(R),ce(A.x,A.y,A.z)):ce(C.x,C.y,0)}for(let N=1;N<=h;N++)for(let C=0;C<X;C++){let L=u?B(V[C],ne[C],se):V[C];O?(w.copy(y.normals[N]).multiplyScalar(L.x),R.copy(y.binormals[N]).multiplyScalar(L.y),A.copy(_[N]).add(w).add(R),ce(A.x,A.y,A.z)):ce(L.x,L.y,d/h*N)}for(let N=m-1;N>=0;N--){let C=N/m,L=p*Math.cos(C*Math.PI/2),T=f*Math.sin(C*Math.PI/2)+v;for(let U=0,H=F.length;U<H;U++){let Y=B(F[U],ee[U],T);ce(Y.x,Y.y,d+L)}for(let U=0,H=P.length;U<H;U++){let Y=P[U];_e=le[U];for(let k=0,Z=Y.length;k<Z;k++){let Q=B(Y[k],_e[k],T);O?ce(Q.x,Q.y+_[h-1].y,_[h-1].x+L):ce(Q.x,Q.y,d+L)}}}function he(N,C){let L=N.length;for(;--L>=0;){let T=L,U=L-1;U<0&&(U=N.length-1);for(let H=0,Y=h+2*m;H<Y;H++){let k=X*H,Z=X*(H+1);b(C+T+k,C+U+k,C+U+Z,C+T+Z)}}}function ce(N,C,L){l.push(N),l.push(C),l.push(L)}function oe(N,C,L){M(N),M(C),M(L);let T=n.length/3,U=x.generateTopUV(i,n,T-3,T-2,T-1);D(U[0]),D(U[1]),D(U[2])}function b(N,C,L,T){M(N),M(C),M(T),M(C),M(L),M(T);let U=n.length/3,H=x.generateSideWallUV(i,n,U-6,U-3,U-2,U-1);D(H[0]),D(H[1]),D(H[3]),D(H[1]),D(H[2]),D(H[3])}function M(N){n.push(l[3*N+0]),n.push(l[3*N+1]),n.push(l[3*N+2])}function D(N){s.push(N.x),s.push(N.y)}(function(){let N=n.length/3;if(u){let C=0,L=X*C;for(let T=0;T<K;T++){let U=I[T];oe(U[2]+L,U[1]+L,U[0]+L)}C=h+2*m,L=X*C;for(let T=0;T<K;T++){let U=I[T];oe(U[0]+L,U[1]+L,U[2]+L)}}else{for(let C=0;C<K;C++){let L=I[C];oe(L[2],L[1],L[0])}for(let C=0;C<K;C++){let L=I[C];oe(L[0]+X*h,L[1]+X*h,L[2]+X*h)}}i.addGroup(N,n.length/3-N,0)})(),function(){let N=n.length/3,C=0;he(F,C),C+=F.length;for(let L=0,T=P.length;L<T;L++){let U=P[L];he(U,C),C+=U.length}i.addGroup(N,n.length/3-N,1)}()}this.setAttribute("position",new Ee(n,3)),this.setAttribute("uv",new Ee(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ma[n.type]().fromJSON(n)),new r(i,e.options)}},lm={generateTopUV:function(r,e,t,i,n){let s=e[3*t],o=e[3*t+1],a=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new re(s,o),new re(a,l),new re(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],f=e[3*n+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(a-h)<Math.abs(o-c)?[new re(o,1-l),new re(c,1-d),new re(u,1-f),new re(v,1-g)]:[new re(a,1-l),new re(h,1-d),new re(p,1-f),new re(m,1-g)]}},Kl=class r extends Mn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ql=class r extends Mn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ec=class r extends Xe{constructor(e=.5,t=1,i=32,n=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new S,f=new re;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=s+m/i*o;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,_=x,y=x+i+1,R=x+i+2,w=x+1;a.push(_,y,w),a.push(y,R,w)}}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},tc=class r extends Xe{constructor(e=new Zi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Xi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];Xi.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=Xi.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];n.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],_=x[0]+d,y=x[1]+d,R=x[2]+d;i.push(_,y,R),l+=3}}this.setIndex(i),this.setAttribute("position",new Ee(n,3)),this.setAttribute("normal",new Ee(s,3)),this.setAttribute("uv",new Ee(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let o=t[n];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i}(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let o=t[e.shapes[n]];i.push(o)}return new r(i,e.curveSegments)}},Tn=class r extends Xe{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new S,u=new S,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let w=R/t;d.x=-e*Math.cos(n+w*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(n+w*s)*Math.sin(o+_*a),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(w+y,1-_),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let _=h[g][x+1],y=h[g][x],R=h[g+1][x],w=h[g+1][x+1];(g!==0||o>0)&&p.push(_,y,w),(g!==i-1||l<Math.PI)&&p.push(y,R,w)}this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(v,3)),this.setAttribute("uv",new Ee(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ic=class r extends Mn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},nc=class r extends Xe{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],l=[],c=[],h=new S,d=new S,u=new S;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let v=f/n*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let v=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,g=(n+1)*(p-1)+f,x=(n+1)*p+f;o.push(v,m,x),o.push(m,g,x)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},rc=class r extends Xe{constructor(e=1,t=.4,i=64,n=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:o},i=Math.floor(i),n=Math.floor(n);let a=[],l=[],c=[],h=[],d=new S,u=new S,p=new S,f=new S,v=new S,m=new S,g=new S;for(let _=0;_<=i;++_){let y=_/i*s*Math.PI*2;x(y,s,o,e,p),x(y+.01,s,o,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let R=0;R<=n;++R){let w=R/n*Math.PI*2,A=-t*Math.cos(w),O=t*Math.sin(w);d.x=p.x+(A*g.x+O*v.x),d.y=p.y+(A*g.y+O*v.y),d.z=p.z+(A*g.z+O*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(_/i),h.push(R/n)}}for(let _=1;_<=i;_++)for(let y=1;y<=n;y++){let R=(n+1)*(_-1)+(y-1),w=(n+1)*_+(y-1),A=(n+1)*_+y,O=(n+1)*(_-1)+y;a.push(R,w,O),a.push(w,A,O)}function x(_,y,R,w,A){let O=Math.cos(_),z=Math.sin(_),V=R/y*_,P=Math.cos(V);A.x=w*(2+P)*.5*O,A.y=w*(2+P)*z*.5,A.z=w*Math.sin(V)*.5}this.setIndex(a),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},sc=class r extends Xe{constructor(e=new pa(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,l=new S,c=new re,h=new S,d=[],u=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=o.normals[m],x=o.binormals[m];for(let _=0;_<=n;_++){let y=_/n*Math.PI*2,R=Math.sin(y),w=-Math.cos(y);l.x=w*g.x+R*x.x,l.y=w*g.y+R*x.y,l.z=w*g.z+R*x.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),function(){for(let m=0;m<=t;m++)for(let g=0;g<=n;g++)c.x=m/t,c.y=g/n,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let g=1;g<=n;g++){let x=(n+1)*(m-1)+(g-1),_=(n+1)*m+(g-1),y=(n+1)*m+g,R=(n+1)*(m-1)+g;f.push(x,_,R),f.push(_,y,R)}}()})(),this.setIndex(f),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ac=class extends Xe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new S,s=new S;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let v=0;v<3;v++){let m=a.getX(p+v),g=a.getX(p+(v+1)%3);n.fromBufferAttribute(o,m),s.fromBufferAttribute(o,g),hu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;n.fromBufferAttribute(o,h),s.fromBufferAttribute(o,d),hu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ee(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function hu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Fg=Object.freeze({__proto__:null,BoxGeometry:Et,CapsuleGeometry:Xl,CircleGeometry:jl,ConeGeometry:ql,CylinderGeometry:oi,DodecahedronGeometry:Yl,EdgesGeometry:Zl,ExtrudeGeometry:bn,IcosahedronGeometry:Kl,LatheGeometry:ga,OctahedronGeometry:Ql,PlaneGeometry:zt,PolyhedronGeometry:Mn,RingGeometry:ec,ShapeGeometry:tc,SphereGeometry:Tn,TetrahedronGeometry:ic,TorusGeometry:nc,TorusKnotGeometry:rc,TubeGeometry:sc,WireframeGeometry:ac});var va=class extends et{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ut=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},as=class extends ut{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function qs(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function cm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var fr=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let o;i:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}o=t.length;break i}if(e>=s)break t;{let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}o=i,i=0}}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let o=0;o!==n;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends fr{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,o=e+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:s=e,a=2*t-i;break;case ah:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,l=2*i-t;break;case ah:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),v=f*f,m=v*f,g=-u*m+2*u*v-u*f,x=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*f+1,_=(-1-p)*m+(1.5+p)*v+.5*f,y=p*m-p*v;for(let R=0;R!==a;++R)s[R]=g*o[h+R]+x*o[c+R]+_*o[l+R]+y*o[d+R];return s}},lc=class extends fr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},cc=class extends fr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case xl:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&cm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ro,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(n)l=!0;else{let h=a*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array,si.prototype.ValueBufferType=Float32Array,si.prototype.DefaultInterpolation=xl;var mn=class extends si{constructor(e,t,i){super(e,t,i)}};mn.prototype.ValueTypeName="bool",mn.prototype.ValueBufferType=Array,mn.prototype.DefaultInterpolation=Qs,mn.prototype.InterpolantFactoryMethodLinear=void 0,mn.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends si{};hc.prototype.ValueTypeName="color";var uc=class extends si{};uc.prototype.ValueTypeName="number";var dc=class extends fr{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)mt.slerpFlat(s,0,o,c-a,o,c,l);return s}},xa=class extends si{InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion",xa.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends si{constructor(e,t,i){super(e,t,i)}};gn.prototype.ValueTypeName="string",gn.prototype.ValueBufferType=Array,gn.prototype.DefaultInterpolation=Qs,gn.prototype.InterpolantFactoryMethodLinear=void 0,gn.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends si{};pc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,i){let n=this,s,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,o===!1&&n.onStart!==void 0&&n.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,l),a===l&&(o=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},hm=new fc,mc=class{constructor(e){this.manager=e!==void 0?e:hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_a=class extends mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fo=new Pe,uu=new S,du=new S,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),Fo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pu=new Pe,Vr=new S,Bo=new S,gc=class extends ya{constructor(){super(new yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Je(2,1,1,1),new Je(0,1,1,1),new Je(3,1,1,1),new Je(1,1,1,1),new Je(3,0,1,1),new Je(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vr),Bo.copy(i.position),Bo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Bo),i.updateMatrixWorld(),n.makeTranslation(-Vr.x,-Vr.y,-Vr.z),pu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu)}},Ji=class extends mr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new gc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vc=class extends ya{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ma=class extends mr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bg=new Pe,zg=new Pe,Hg=new Pe;var Sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=fu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function fu(){return performance.now()}var kg=new S,Vg=new mt,Gg=new S,Wg=new S;var Xg=new S,jg=new mt,qg=new S,Yg=new S;var Pc="\\[\\]\\.:\\/",um=new RegExp("["+Pc+"]","g"),zo="[^"+Pc+"]",dm="[^"+Pc.replace("\\.","")+"]",pm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",zo)+/(WCOD+)?/.source.replace("WCOD",dm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zo)+"$"),fm=["material","materials","bones","map"],nt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(um,"")}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);fm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=class{constructor(r,e,t){let i=t||nt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray],nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);var mu=new Pe,ba=class{constructor(e,t,i=0,n=1/0){this.ray=new _n(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(e,t=!0,i=[]){return xc(e,this,i,t),i.sort(gu),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)xc(e[n],this,i,t);return i.sort(gu),i}};function gu(r,e){return r.distance-e.distance}function xc(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)xc(s[o],e,t,!0)}}var Jg=new re;var $g=new S,Kg=new S;var Qg=new S;var e0=new S,t0=new Pe,i0=new Pe;var n0=new S,r0=new ae,s0=new ae;var a0=new S,o0=new S,l0=new S;var c0=new S,h0=new Qr;var u0=new ai;var d0=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ho}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ho);var Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mm=new cr(-1,1,1,-1,0,1),Ic=class extends Xe{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},gm=new Ic,Qi=class{constructor(e){this._mesh=new we(gm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pa=class extends Wt{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ki.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qi(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var cs=class extends Wt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},Ia=class extends Wt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var La=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new re);this._width=i.width,this._height=i.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pa(Ca),this.copyPass.material.blending=vu,this.clock=new Sa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}cs!==void 0&&(o instanceof cs?i=!0:o instanceof Ia&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hs=class extends Wt{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}};var ju={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var xr=class r extends Wt{constructor(e,t,i,n){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(s,o,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Ut(s,o,{type:li});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Ut(s,o,{type:li});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}let a=ju;this.highPassUniforms=Ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new re(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ca;this.copyUniforms=Ki.clone(h.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Nt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new wt,this.fsQuad=new Qi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new re(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new et({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};xr.BlurDirectionX=new re(1,0);xr.BlurDirectionY=new re(0,1);var qu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ua=class extends Wt{constructor(){super();let e=qu;this.uniforms=Ki.clone(e.uniforms),this.material=new va({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ve.getTransfer(this._outputColorSpace)===Ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_u?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var yr=class extends Ri{constructor(){super();let e=new Et;e.deleteAttribute("uv");let t=new ut({side:yc}),i=new ut,n=new Ji(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let s=new we(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new we(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new we(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new we(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new we(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new we(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new we(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new we(e,_r(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new we(e,_r(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let f=new we(e,_r(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let v=new we(e,_r(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new we(e,_r(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new we(e,_r(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _r(r){let e=new wt;return e.color.setScalar(r),e}var vm="photos",xm="media";var X0={[vm]:new Map,[xm]:new Map};var Yu=[{a:"#7a1220",b:"#e5484d",icon:"tree",text:"\u4E0A\u4F20\u4F60\u7684\u7167\u7247"},{a:"#0f3d2e",b:"#2fb36d",icon:"gift",text:"Merry Christmas"},{a:"#12234f",b:"#4f7dff",icon:"snow",text:"\u51AC\u65E5\u56DE\u5FC6"},{a:"#4b2a06",b:"#f5b83d",icon:"star",text:"Happy New Year"},{a:"#3b0f3f",b:"#c75bd1",icon:"heart",text:"\u548C\u4F60\u4E00\u8D77"},{a:"#0b3440",b:"#32c3d4",icon:"bell",text:"\u6E29\u6696\u65F6\u5149"}];function Zu(r){let e=Yu[r%Yu.length],t=document.createElement("canvas");t.width=640,t.height=640;let i=t.getContext("2d"),n=i.createLinearGradient(0,0,640,640);n.addColorStop(0,e.a),n.addColorStop(1,e.b),i.fillStyle=n,i.fillRect(0,0,640,640);let s=i.createRadialGradient(420,200,10,420,200,420);s.addColorStop(0,"rgba(255,255,255,0.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,640,640);for(let o=0;o<60;o++)i.fillStyle=`rgba(255,255,255,${Math.random()*.6})`,i.beginPath(),i.arc(Math.random()*640,Math.random()*640,Math.random()*3+.5,0,7),i.fill();return i.save(),i.translate(320,290),i.strokeStyle="rgba(255,255,255,0.92)",i.fillStyle="rgba(255,255,255,0.92)",i.lineWidth=14,i.lineCap="round",i.lineJoin="round",_m(i,e.icon),i.restore(),i.fillStyle="rgba(255,255,255,0.95)",i.font='600 44px "PingFang SC","Microsoft YaHei",sans-serif',i.textAlign="center",i.fillText(e.text,320,540),t}function _m(r,e){let t=(i,n,s=5)=>{r.beginPath();for(let o=0;o<s*2;o++){let a=o%2?n:i,l=-Math.PI/2+o*Math.PI/s;r.lineTo(Math.cos(l)*a,Math.sin(l)*a)}r.closePath()};switch(e){case"tree":r.beginPath(),r.moveTo(0,-150),r.lineTo(110,60),r.lineTo(-110,60),r.closePath(),r.stroke(),r.beginPath(),r.moveTo(0,60),r.lineTo(0,120),r.stroke(),r.save(),r.translate(0,-165),t(34,14),r.fill(),r.restore();break;case"gift":r.strokeRect(-110,-60,220,170),r.strokeRect(-125,-100,250,50),r.beginPath(),r.moveTo(0,-100),r.lineTo(0,110),r.stroke(),r.beginPath(),r.ellipse(-40,-125,40,22,-.4,0,7),r.stroke(),r.beginPath(),r.ellipse(40,-125,40,22,.4,0,7),r.stroke();break;case"snow":for(let i=0;i<6;i++)r.save(),r.rotate(i*Math.PI/3),r.beginPath(),r.moveTo(0,0),r.lineTo(0,-140),r.moveTo(0,-90),r.lineTo(-35,-125),r.moveTo(0,-90),r.lineTo(35,-125),r.stroke(),r.restore();break;case"star":t(150,62),r.stroke();break;case"heart":r.beginPath();for(let i=0;i<=Math.PI*2+.01;i+=.05){let n=16*Math.sin(i)**3,s=-(13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i));r.lineTo(n*8,s*8)}r.stroke();break;case"bell":r.beginPath(),r.moveTo(-100,70),r.quadraticCurveTo(-80,40,-80,-20),r.quadraticCurveTo(-75,-120,0,-125),r.quadraticCurveTo(75,-120,80,-20),r.quadraticCurveTo(80,40,100,70),r.closePath(),r.stroke(),r.beginPath(),r.arc(0,95,22,0,7),r.fill();break}}function Ju(r,e,t,i,n,s={}){let o=Mm(r,e,t,i,n),a=o.canvas.getContext("2d"),l=o.canvas.width-46,c=t==="gold"?58:46;for(let h of[s.voice&&"voice",s.back&&"back"].filter(Boolean))a.save(),a.shadowColor="rgba(0,0,0,.35)",a.shadowBlur=8,a.fillStyle=h==="voice"?"rgba(255,90,106,.95)":"rgba(255,211,107,.95)",a.beginPath(),a.arc(l,c,22,0,Math.PI*2),a.fill(),a.restore(),a.strokeStyle="#fff",a.fillStyle="#fff",a.lineWidth=3.2,a.lineCap="round",a.lineJoin="round",h==="voice"?(a.beginPath(),a.moveTo(l-10,c-5),a.lineTo(l-5,c-5),a.lineTo(l+1,c-11),a.lineTo(l+1,c+11),a.lineTo(l-5,c+5),a.lineTo(l-10,c+5),a.closePath(),a.fill(),a.beginPath(),a.arc(l+3,c,7,-.9,.9),a.stroke(),a.beginPath(),a.arc(l+3,c,12,-.9,.9),a.stroke()):(a.beginPath(),a.arc(l,c,9,-2.6,1.6),a.stroke(),a.beginPath(),a.moveTo(l-13,c-9),a.lineTo(l-8,c-2),a.lineTo(l-2,c-9),a.stroke()),l-=52;return o}function $u(r,e,t,i){let n=r.width,s=r.height,o=document.createElement("canvas");o.width=n,o.height=s;let a=o.getContext("2d"),l=e&&e.type==="photo"&&e.image?"photo":e&&e.type==="text"&&e.text?"text":"none",c=`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`,h=(v,m,g,x,_="#fbf6ea")=>{a.fillStyle=_,a.fillRect(v,m,g,x);for(let y=0;y<g*x/220;y++)a.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,a.fillRect(v+Math.random()*g,m+Math.random()*x,1.5,1.5)},d,u,p,f;if(t==="polaroid")h(0,0,n,s,"#f6f1e4"),d=30,u=30,p=n-60,f=n-60;else if(t==="gold"){let v=a.createLinearGradient(0,0,n,s);v.addColorStop(0,"#6e4a12"),v.addColorStop(.3,"#e9c76d"),v.addColorStop(.6,"#9a6b1c"),v.addColorStop(1,"#f2d98f"),a.fillStyle=v,a.fillRect(0,0,n,s),d=34,u=34,p=n-68,f=s-68}else a.beginPath(),a.roundRect?a.roundRect(0,0,n,s,28):a.rect(0,0,n,s),a.clip(),d=0,u=0,p=n,f=s;if(l==="photo"){let v=Math.max(p/e.image.width,f/e.image.height),m=p/v,g=f/v;if(a.drawImage(e.image,(e.image.width-m)/2,(e.image.height-g)/2,m,g,d,u,p,f),e.text){let x=a.createLinearGradient(0,u+f-120,0,u+f);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(1,"rgba(0,0,0,.6)"),a.fillStyle=x,a.fillRect(d,u+f-120,p,120),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",Da(a,e.text,p-50,40,c),a.fillText(e.text,d+p/2,u+f-42)}t==="polaroid"&&(a.strokeStyle="rgba(0,0,0,.12)",a.lineWidth=2,a.strokeRect(d,u,p,f))}else{t==="polaroid"&&(d=0,u=0,p=n,f=s),t!=="polaroid"&&h(d,u,p,f);let v=54,m=u+70;a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;for(let g=m;g<u+f-30;g+=v)a.beginPath(),a.moveTo(d+34,g),a.lineTo(d+p-34,g),a.stroke();if(l==="text"){a.fillStyle="#3a2a22",a.textAlign="left",a.textBaseline="alphabetic";let g=38,x;do a.font=`${g}px ${c}`,x=ym(a,e.text,p-90),g-=2;while(x.length*Math.max(v,g*1.45)>f-110&&g>18);let _=Math.max(v,g*1.45);x.forEach((y,R)=>a.fillText(y,d+45,m-12+R*_))}else a.save(),a.translate(d+p-110,u+95),a.rotate(.18),a.strokeStyle="rgba(180,60,60,.55)",a.lineWidth=3,a.beginPath(),a.arc(0,0,52,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(0,0,42,0,Math.PI*2),a.stroke(),a.fillStyle="rgba(180,60,60,.6)",a.font="600 15px Georgia, serif",a.textAlign="center",a.fillText("MERRY",0,-6),a.fillText("XMAS",0,14),a.restore(),a.fillStyle="rgba(120,90,70,.45)",a.textAlign="center",a.font=`34px ${c}`,a.fillText("\u2661",d+p/2,u+f*.6)}return o}function ym(r,e,t){let i=[];for(let n of String(e).split(`
`)){let s="";for(let o of n)r.measureText(s+o).width>t&&s?(i.push(s),s=o):s+=o;i.push(s)}return i}function Mm(r,e,t,i,n){let s=r.width,o=r.height,a=document.createElement("canvas"),l=a.getContext("2d");if(t==="polaroid"){let u=i?120:70;a.width=560,a.height=530+u,l.fillStyle="#fbf8f1",l.fillRect(0,0,a.width,a.height);for(let p=0;p<1400;p++)l.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,l.fillRect(Math.random()*a.width,Math.random()*a.height,1.5,1.5);Lc(l,r,s,o,30,30,500,500),l.strokeStyle="rgba(0,0,0,0.12)",l.lineWidth=2,l.strokeRect(30,30,500,500),i&&e&&(l.fillStyle="#3a2f28",l.textAlign="center",l.textBaseline="middle",Da(l,e,500,52,`${n}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(e,560/2,530+u/2+4))}else if(t==="gold"){let h=s/o,d=h>=1?560:Math.round(560*h),u=h>=1?Math.round(560/h):560,p=34;a.width=d+p*2,a.height=u+p*2+(i&&e?64:0);let f=l.createLinearGradient(0,0,a.width,a.height);f.addColorStop(0,"#7a5214"),f.addColorStop(.25,"#f7dc8a"),f.addColorStop(.5,"#a8741e"),f.addColorStop(.75,"#ffe9a8"),f.addColorStop(1,"#6e4a12"),l.fillStyle=f,l.fillRect(0,0,a.width,a.height),l.strokeStyle="rgba(60,35,5,0.6)",l.lineWidth=3,l.strokeRect(p*.35,p*.35,a.width-p*.7,a.height-p*.7),l.fillStyle="#1a1208",l.fillRect(p-6,p-6,d+12,u+12),Lc(l,r,s,o,p,p,d,u),i&&e&&(l.fillStyle="#3b2606",l.textAlign="center",l.textBaseline="middle",Da(l,e,a.width-60,40,`${n}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(e,a.width/2,u+p*2+22))}else{let h=s/o;a.width=h>=1?600:Math.round(600*h),a.height=h>=1?Math.round(600/h):600;let d=28;if(l.beginPath(),l.roundRect?l.roundRect(0,0,a.width,a.height,d):l.rect(0,0,a.width,a.height),l.clip(),Lc(l,r,s,o,0,0,a.width,a.height),i&&e){let u=l.createLinearGradient(0,a.height-110,0,a.height);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.6)"),l.fillStyle=u,l.fillRect(0,a.height-110,a.width,110),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",Da(l,e,a.width-60,44,`${n}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(e,a.width/2,a.height-42)}}return{canvas:a,aspect:a.width/a.height}}function Lc(r,e,t,i,n,s,o,a){let l=Math.max(o/t,a/i),c=o/l,h=a/l;r.drawImage(e,(t-c)/2,(i-h)/2,c,h,n,s,o,a)}function Da(r,e,t,i,n){let s=i;do r.font=`${s}px ${n}`,s-=2;while(r.measureText(e).width>t&&s>14)}var Na=.35,qe=Math.PI*2,Ii=r=>r<0?0:r>1?1:r,Oa=r=>r*r*(3-2*r),dt=()=>{let r=0,e=0;for(;r===0;)r=Math.random();for(;e===0;)e=Math.random();return Math.sqrt(-2*Math.log(r))*Math.cos(qe*e)},Sm={low:1,medium:1.5,high:2},bm=`
  attribute vec3 aScatter;
  attribute vec3 color;
  attribute float aSize;
  attribute float aRand;
  attribute float aKind;
  attribute float aT;
  attribute float aOrder;
  uniform float uTime, uMix, uSize, uPR, uTwinkle, uSpread, uSwirl;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float m = clamp((uMix - aOrder * uSpread) / (1.0 - uSpread), 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec3 p = mix(position, aScatter, m);
    // \u53D8\u5F62\u65F6\u7684\u65CB\u6DA1
    float sw = sin(m * 3.14159) * (1.2 + aRand * 2.2) * uSwirl;
    float c = cos(sw), s = sin(sw);
    p.xz = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
    // \u6563\u5F00\u72B6\u6001\u4E0B\u7F13\u6162\u6F02\u6D6E
    p += vec3(sin(uTime * 0.55 + aRand * 40.0), cos(uTime * 0.45 + aRand * 31.0), sin(uTime * 0.38 + aRand * 23.0)) * 0.22 * m;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 1.0 + uTwinkle * 0.55 * sin(uTime * (1.5 + aRand * 4.0) + aRand * 120.0);
    float glow = 1.0;
    if (aKind > 0.5 && aKind < 1.5) {
      // \u4E1D\u5E26\uFF1A\u6D41\u52A8\u7684\u5149
      glow = 0.55 + 1.3 * pow(0.5 + 0.5 * sin(aT * 60.0 - uTime * 3.2), 6.0);
    } else if (aKind > 1.5) {
      glow = 0.6 + 0.9 * pow(0.5 + 0.5 * sin(aT * 6.2832 * 4.0 + uTime * 1.6), 4.0);
    }
    gl_PointSize = uSize * aSize * tw * uPR * (64.0 / -mv.z);
    vColor = color * glow;
    vAlpha = clamp(0.55 + 0.45 * tw, 0.0, 1.0);
  }
`,Tm=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float a = pow(core, 1.6) * vAlpha;
    gl_FragColor = vec4(vColor * (0.45 + 0.9 * pow(core, 5.0)), a);
  }
`,wm=`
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
`,Em=`
  attribute float aRand;
  uniform float uTime, uPR;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aRand * 2.2) * uPR;
    vAlpha = 0.25 + 0.6 * (0.5 + 0.5 * sin(uTime * (0.5 + aRand * 2.0) + aRand * 80.0));
  }
`,Ku=`
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.05, d) * vAlpha);
  }
`,Fa=class{constructor(e,t){this.cfg=t,this.canvas=e,this.renderer=new hr({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=rt,this.renderer.toneMapping=xu,this.scene=new Ri,this.camera=new yt(45,1,.1,400);let i=new Yi(this.renderer);this.scene.environment=i.fromScene(new yr,.04).texture,i.dispose(),this.scene.add(new Ma(16777215,.35)),this.starLight=new Ji(16765562,8,14,1.6),this.scene.add(this.starLight),this.group=new ot,this.group.position.y=-.3,this.scene.add(this.group),this.composer=new La(this.renderer),this.composer.addPass(new hs(this.scene,this.camera)),this.bloom=new xr(new re(256,256),t.bloom,.42,.68),this.composer.addPass(this.bloom),this.overlayScene=new Ri,this.overlayGroup=new ot,this.overlayScene.add(this.overlayGroup);let n=new hs(this.overlayScene,this.camera);n.clear=!1,n.clearDepth=!0,this.composer.addPass(n),this.composer.addPass(new Ua),this.state="tree",this.mix=0,this.mixTarget=0,this.time=0,this.snowTime=0,this.rotVel=0,this.rotTarget=0,this.tilt=.08,this.tiltTarget=.08,this.zoom=1,this.focusIdx=-1,this.photos=[],this.photoSources=[],this.spread=Na,this.mixSpeed=null,this.intro=null,this.starAppear=1,this.starDrop=0,this.fx=[],this.rotScale=1,this._q=new mt,this._q2=new mt,this._v=new S,this._m=new Pe,this._m2=new Pe,this._e=new Dt,this._s=new S,this.raycaster=new ba,this._yAxis=new S(0,1,0),this._qf=new mt,this.notes=[],this.buildAll(),this.buildFx(),this.resize()}get H(){return this.cfg.height}get R(){return this.cfg.width}get baseY(){return-this.cfg.height/2}get isModel(){return this.cfg.treeStyle==="model"||this.cfg.treeStyle==="lowpoly"}modelLayer(e){let t=Math.max(3,Math.round(this.cfg.layers)),i=e/t,n=(e+1)/t,s=this.R*Math.pow(1-i,.95)*1.02+.08,o=e===t-1?0:this.R*Math.pow(1-n,.95)*.42;return{L:t,f0:i,f1:n,rb:s,rt:o}}modelRadius(e){let t=Math.max(3,Math.round(this.cfg.layers)),i=Math.min(t-1,Math.floor(e*t)),{f0:n,f1:s,rb:o,rt:a}=this.modelLayer(i);return o+(a-o)*((e-n)/(s-n))}radiusAt(e){let t=this.R;if(this.cfg.treeStyle==="model")return this.firEnvelope(e)*.9;if(this.isModel)return this.modelRadius(e);switch(this.cfg.treeStyle){case"tiered":{let i=Math.max(2,Math.round(this.cfg.layers)),n=e*i%1;return t*Math.pow(1-e,.95)*(1-.42*n)+.05}case"plump":return t*Math.pow(1-e,.72);case"slim":return t*.7*(1-e);default:return t*(1-e)}}envelopeAt(e){let t=this.R;if(this.cfg.treeStyle==="model")return this.firEnvelope(e);if(this.isModel)return t*Math.pow(1-e,.95)*.95+.1;switch(this.cfg.treeStyle){case"plump":return t*Math.pow(1-e,.72);case"slim":return t*.7*(1-e);case"tiered":return t*Math.pow(1-e,.95)*.9;default:return t*(1-e)}}scatterPoint(e,t,i){let n=11*this.cfg.scatterRange;switch(this.cfg.scatterShape){case"galaxy":{let o=t%3,a=n*1.15*Math.pow(Math.random(),.65)+.6,l=o*qe/3+a*.42+dt()*.35/(.4+a*.08);e.set(Math.cos(l)*a,dt()*.45*(1.2-a/(n*1.5)),Math.sin(l)*a),e.applyAxisAngle(new S(1,0,0),.38);break}case"heart":{let s=Math.random()*qe,o=Math.pow(Math.random(),.45),a=n/17,l=16*Math.pow(Math.sin(s),3),c=13*Math.cos(s)-5*Math.cos(2*s)-2*Math.cos(3*s)-Math.cos(4*s);e.set(l*a*o,c*a*o+n*.12,dt()*n*.12*(1.1-o*.6));break}case"shell":{let s=Math.random()*2-1,o=Math.random()*qe,a=n*(.85+Math.random()*.15),l=Math.sqrt(1-s*s);e.set(Math.cos(o)*l*a,s*a*.85,Math.sin(o)*l*a);break}case"ring":{let s=Math.random()*qe,o=n*(.7+dt()*.12);e.set(Math.cos(s)*o,dt()*.6,Math.sin(s)*o),e.applyAxisAngle(new S(1,0,0),.3);break}default:{let s=Math.random()*2-1,o=Math.random()*qe,a=n*(.22+.78*Math.cbrt(Math.random())),l=Math.sqrt(1-s*s);e.set(Math.cos(o)*l*a,s*a*.75,Math.sin(o)*l*a)}}return e}buildAll(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar(),this.buildSnow(),this.buildStarfield(),this.layoutPhotos()}buildBackground(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=new ae(this.cfg.bg),n=i.clone().lerp(new ae("#ffffff"),.06),s=i.clone().multiplyScalar(.45),o=t.createRadialGradient(256,210,10,256,256,380);o.addColorStop(0,"#"+n.getHexString()),o.addColorStop(.55,"#"+i.getHexString()),o.addColorStop(1,"#"+s.getHexString()),t.fillStyle=o,t.fillRect(0,0,512,512),this.scene.background&&this.scene.background.dispose&&this.scene.background.dispose();let a=new Ct(e);a.colorSpace=rt,this.scene.background=a}buildParticles(){let e=this.cfg;this.introKind&&(this.introKind=null,this.introShrink=!1,this.spread=Na,this.mixSpeed=null,this.mix=this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0),this.points&&(this.group.remove(this.points),this.points.geometry.dispose());let t=Math.round(e.particles),i=e.showRibbon?Math.round(t*.08):0,n=e.showBaseRing?Math.round(t*.06):0,s=Math.round((t-i-n)*(e.treeStyle==="model"?.22:this.isModel?.4:1));t=s+i+n;let o=new Float32Array(t*3),a=new Float32Array(t*3),l=new Float32Array(t*3),c=new Float32Array(t),h=new Float32Array(t),d=new Float32Array(t),u=new Float32Array(t),p=new ae(e.foliageA),f=new ae(e.foliageB),v=new ae(e.sparkle),m=new ae(e.ribbon),g=new ae,x=new S,_=this.H,y=this.baseY,R=e.treeStyle==="spiral",w=4,A=0;for(;A<s;A++){let z=1-Math.sqrt(1-Math.random()*.995),V,P;if(R&&Math.random()<.88){let X=Math.floor(Math.random()*w);V=z*e.spiralTurns*qe*.5+X*qe/w+dt()*.11,P=.86+Math.random()*.14}else this.isModel?(V=Math.random()*qe,P=1+Math.random()*.07):(V=Math.random()*qe,P=Math.pow(Math.random(),.35));let I=this.radiusAt(z)*P,F=y+z*_+dt()*.06;o[A*3]=Math.cos(V)*I,o[A*3+1]=F,o[A*3+2]=Math.sin(V)*I,Math.random()<(this.isModel?.12:.045)?(g.copy(v),c[A]=1+Math.random()*.8):this.isModel?(g.copy(f).lerp(v,Math.random()*.5),c[A]=.4+Math.random()*.5):(g.copy(p).lerp(f,Math.pow(Math.random(),1.2)*.85+P*.15),c[A]=.55+Math.random()*.7),l[A*3]=g.r,l[A*3+1]=g.g,l[A*3+2]=g.b,h[A]=Math.random(),d[A]=0,u[A]=z,this.scatterPoint(x,A,t),a[A*3]=x.x,a[A*3+1]=x.y,a[A*3+2]=x.z}for(let z=0;z<i;z++,A++){let V=z/i,P=V*.96,I=V*e.spiralTurns*qe,F=this.envelopeAt(P)+.18+Math.abs(dt())*.04;o[A*3]=Math.cos(I)*F+dt()*.03,o[A*3+1]=this.baseY+P*_+dt()*.05,o[A*3+2]=Math.sin(I)*F+dt()*.03,g.copy(m).lerp(v,Math.random()*.3),l[A*3]=g.r,l[A*3+1]=g.g,l[A*3+2]=g.b,c[A]=.9+Math.random()*.6,h[A]=Math.random(),d[A]=1,u[A]=V,this.scatterPoint(x,A,t),a[A*3]=x.x,a[A*3+1]=x.y,a[A*3+2]=x.z}for(let z=0;z<n;z++,A++){let V=Math.random()*qe,P=this.R*1.2+dt()*.35+Math.random()*.6;o[A*3]=Math.cos(V)*P,o[A*3+1]=this.baseY-.35+dt()*.05,o[A*3+2]=Math.sin(V)*P,g.copy(m).lerp(v,Math.random()),l[A*3]=g.r,l[A*3+1]=g.g,l[A*3+2]=g.b,c[A]=.5+Math.random()*.8,h[A]=Math.random(),d[A]=2,u[A]=V/qe,this.scatterPoint(x,A,t),a[A*3]=x.x,a[A*3+1]=x.y,a[A*3+2]=x.z}let O=new Xe;O.setAttribute("position",new Ge(o,3)),O.setAttribute("aScatter",new Ge(a,3)),O.setAttribute("color",new Ge(l,3)),O.setAttribute("aSize",new Ge(c,1)),O.setAttribute("aRand",new Ge(h,1)),O.setAttribute("aKind",new Ge(d,1)),O.setAttribute("aT",new Ge(u,1)),O.setAttribute("aOrder",new Ge(h.slice(),1)),this.scatterBase=a.slice(),this.introKind=null,O.boundingSphere=new Gt(new S,40),this.particleMat||(this.particleMat=new et({vertexShader:bm,fragmentShader:Tm,uniforms:{uTime:{value:0},uMix:{value:0},uSize:{value:1},uPR:{value:1},uTwinkle:{value:.7},uSpread:{value:Na},uSwirl:{value:1}},transparent:!0,depthWrite:!1,blending:Nt})),this.points=new Ci(O,this.particleMat),this.points.frustumCulled=!1,this.group.add(this.points),this.buildModel()}buildOrnaments(){let e=this.cfg;for(let h of[this.balls,this.gifts,this.giftRibbons])h&&(this.group.remove(h),h.geometry.dispose(),h.material.dispose(),h.dispose());let t=Math.round(e.ornaments),i=Math.round(t*e.giftRatio),n=t-i,s=[e.orn1,e.orn2,e.orn3].map(h=>new ae(h).multiplyScalar(.78)),o=(h,d,u,p)=>{let f=new S;for(let v=0;v<h;v++){let m=.04+.86*(1-Math.sqrt(1-(v+Math.random())/h*.98)),g=v*2.39996+Math.random()*.6,x=this.radiusAt(m)*(.92+Math.random()*.1)+.08,_=new S(Math.cos(g)*x,this.baseY+m*this.H,Math.sin(g)*x),y=this.scatterPoint(f,v,h).clone().multiplyScalar(.92),R=(d+Math.random()*(u-d))*e.ornamentSize*(1.15-.4*m);p.push({tree:_,sc:y,s:R,rand:Math.random(),rot:new Dt(Math.random()*qe,Math.random()*qe,Math.random()*qe),spin:(Math.random()-.5)*1.6})}};this.ballData=[],o(n,.11,.22,this.ballData);let a=new ut({metalness:.75,roughness:.3,envMapIntensity:.38});this.balls=new dr(new Tn(1,28,18),a,Math.max(1,n)),this.balls.count=n,this.ballData.forEach((h,d)=>this.balls.setColorAt(d,s[d%3])),this.balls.instanceColor&&(this.balls.instanceColor.needsUpdate=!0),this.giftData=[],o(i,.16,.26,this.giftData);let l=new ut({metalness:.2,roughness:.55,envMapIntensity:.45});this.gifts=new dr(new Et(1.4,1.4,1.4),l,Math.max(1,i)),this.gifts.count=i,this.giftData.forEach((h,d)=>this.gifts.setColorAt(d,s[(d+1)%3])),this.gifts.instanceColor&&(this.gifts.instanceColor.needsUpdate=!0);let c=new ut({color:new ae(e.ribbon),metalness:.8,roughness:.3,envMapIntensity:.6,emissive:new ae(e.ribbon),emissiveIntensity:.1});this.giftRibbons=new dr(new Et(1.45,1.45,1.45),c,Math.max(1,i*2)),this.giftRibbons.count=i*2,this.ribA=new Pe().makeScale(1,1.02,.22),this.ribB=new Pe().makeScale(.22,1.02,1);for(let h of[this.balls,this.gifts,this.giftRibbons])h.frustumCulled=!1,h.instanceMatrix.setUsage(ls),this.group.add(h);this.updateOrnaments(0)}buildStar(){this.star&&(this.group.remove(this.star),this.star.traverse(f=>{f.geometry?.dispose(),f.material?.dispose()}));let e=new Zi,t=5,i=.62,n=.26;for(let f=0;f<t*2;f++){let v=f%2?n:i,m=Math.PI/2+f*Math.PI/t;f===0?e.moveTo(Math.cos(m)*v,Math.sin(m)*v):e.lineTo(Math.cos(m)*v,Math.sin(m)*v)}e.closePath();let s=new bn(e,{depth:.12,bevelEnabled:!0,bevelThickness:.08,bevelSize:.05,bevelSegments:3});s.center();let o=new ae(this.cfg.star),a=new ut({color:o,emissive:o,emissiveIntensity:1.05,metalness:.6,roughness:.3}),l=new ot;l.add(new we(s,a));let c=document.createElement("canvas");c.width=c.height=128;let h=c.getContext("2d"),d=h.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"rgba(255,255,255,0.9)"),d.addColorStop(.2,"rgba(255,255,255,0.35)"),d.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=d,h.fillRect(0,0,128,128);let u=new Ct(c),p=new ur(new yn({map:u,color:o,opacity:.55,blending:Nt,depthWrite:!1,transparent:!0}));p.scale.setScalar(2.8),l.add(p),this.star=l,this.star.visible=this.cfg.showStar,this.starLight.color.copy(o),this.group.add(l)}buildSnow(){this.snow&&(this.scene.remove(this.snow),this.snow.geometry.dispose());let e=Math.round(this.cfg.snow),t=new Float32Array(Math.max(1,e)*3),i=new Float32Array(Math.max(1,e)),n=40,s=30;for(let a=0;a<e;a++)t[a*3]=(Math.random()-.5)*n,t[a*3+1]=(Math.random()-.5)*s,t[a*3+2]=(Math.random()-.5)*n*.8,i[a]=Math.random();let o=new Xe;o.setAttribute("position",new Ge(t,3)),o.setAttribute("aRand",new Ge(i,1)),o.setDrawRange(0,e),this.snowMat||(this.snowMat=new et({vertexShader:wm,fragmentShader:Ku,uniforms:{uTime:{value:0},uH:{value:s},uPR:{value:1},uSize:{value:1.3},uColor:{value:new ae(16777215)}},transparent:!0,depthWrite:!1,blending:Nt})),this.snow=new Ci(o,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=e>0,this.scene.add(this.snow)}buildStarfield(){if(this.starfield)return;let e=1400,t=new Float32Array(e*3),i=new Float32Array(e);for(let s=0;s<e;s++){let o=Math.random()*2-1,a=Math.random()*qe,l=70+Math.random()*60,c=Math.sqrt(1-o*o);t[s*3]=Math.cos(a)*c*l,t[s*3+1]=o*l,t[s*3+2]=Math.sin(a)*c*l,i[s]=Math.random()}let n=new Xe;n.setAttribute("position",new Ge(t,3)),n.setAttribute("aRand",new Ge(i,1)),this.starfieldMat=new et({vertexShader:Em,fragmentShader:Ku,uniforms:{uTime:{value:0},uPR:{value:1},uColor:{value:new ae(14674175)}},transparent:!0,depthWrite:!1,blending:Nt}),this.starfield=new Ci(n,this.starfieldMat),this.starfield.frustumCulled=!1,this.scene.add(this.starfield)}setPhotoSources(e,t){this.photoSources=e,this.photoFont=t,this.rebuildPhotoMeshes()}rebuildPhotoMeshes(){for(let i of this.photos)i.mesh.removeFromParent(),i.mesh.traverse(n=>{n.material&&(n.material.map?.dispose(),n.material.dispose()),n.geometry?.dispose()});this.photos=[];let e=this.cfg;this.photoSources.slice(0,Math.max(0,Math.round(e.photoCount))).forEach((i,n)=>{let s=!!(i.back&&(i.back.type==="photo"&&i.back.image||i.back.type==="text"&&i.back.text)),{canvas:o,aspect:a}=Ju(i.image,i.caption,e.frameStyle,e.showCaptions,this.photoFont,{voice:!!i.voice,back:s}),l=$u(o,i.back,e.frameStyle,this.photoFont),c=new Ct(l);c.colorSpace=rt,c.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let h=new Ct(o);h.colorSpace=rt,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.generateMipmaps=!0,h.minFilter=Wi;let d=new zt(a,1),u=new we(d,new wt({map:h,transparent:e.frameStyle==="none",color:new ae(.5,.5,.5)})),p=new we(d,new wt({map:c,transparent:e.frameStyle==="none",color:new ae(.5,.5,.5)}));p.rotation.y=Math.PI;let f=new ot;f.add(u,p),f.userData.index=n,u.userData.index=n,p.userData.index=n,this.group.add(f),this.photos.push({mesh:f,front:u,back:p,aspect:a,focus:0,rand:Math.random(),caption:i.caption,id:i.id,hasBack:s,hasVoice:!!i.voice,flip:0,flipV:0,flipTarget:0})}),this.layoutPhotos(),this.focusIdx>=this.photos.length&&(this.focusIdx=-1)}layoutPhotos(){let e=this.photos.length,t=11*this.cfg.scatterRange;this.photos.forEach((i,n)=>{let s=.1+.68*(n+.5)/Math.max(1,e),o=n*2.39996+.4,a=this.envelopeAt(s)+.35;i.treePos=new S(Math.sin(o)*a,this.baseY+s*this.H,Math.cos(o)*a),i.treeQuat=new mt().setFromEuler(new Dt(-.12,o,(Math.random()-.5)*.3,"YXZ")),i.treeScale=1.3*this.cfg.photoSize*(1.15-.5*s);let l=n/Math.max(1,e)*qe+Math.random()*.3,c=t*(.45+Math.random()*.25);i.scPos=new S(Math.sin(l)*c,(Math.random()-.5)*t*.55,Math.cos(l)*c),i.scScale=1.7*this.cfg.photoSize}),this.notes&&this.notes.length&&this.layoutNotes()}setState(e){let t=this.focusIdx;e==="tree"?(this.state="tree",this.mixTarget=0,this.focusIdx=-1):e==="scatter"&&(this.state="scatter",this.mixTarget=1,this.focusIdx=-1),t!==this.focusIdx&&this.focusChanged()}focus(e){return this.photos.length?(this.focusIdx=(e%this.photos.length+this.photos.length)%this.photos.length,this.state="focus",this.mixTarget=1,this.focusChanged(),!0):!1}unfocus(){this.focusIdx>=0&&(this.focusIdx=-1,this.state="scatter",this.mixTarget=1,this.focusChanged())}focusChanged(){for(let e=0;e<this.photos.length;e++)e!==this.focusIdx&&(this.photos[e].flipTarget=0);this.onFocusChange&&this.onFocusChange(this.focusIdx)}flipFocused(e){let t=this.photos[this.focusIdx];return t?(t.flipTarget=e==null?t.flipTarget?0:1:e?1:0,t.flipV+=t.flipTarget?2.5:-2.5,!!t.flipTarget):!1}pickStar(e,t){if(!this.star||!this.star.visible)return!1;this.raycaster.setFromCamera({x:e,y:t},this.camera),this.star.getWorldPosition(this._v);let i=.9*this.star.scale.x;return this.raycaster.ray.distanceSqToPoint(this._v)<i*i}starBurst(){this.starKick=this.time,this.star.getWorldPosition(this._v);let e=this.cfg.star;this.firework(this._v.x,this._v.y,this._v.z,e,220,4.5),setTimeout(()=>this.firework(this._v.x,this._v.y+.2,this._v.z,"#ffffff",120,2.6),160)}pickOrnament(e,t){this.raycaster.setFromCamera({x:e,y:t},this.camera);let i=[this.balls,this.gifts].filter(Boolean),n=this.raycaster.intersectObjects(i,!1)[0];return!n||n.instanceId==null?null:{kind:n.object===this.balls?"ball":"gift",index:n.instanceId,point:n.point}}ringOrnament(e){let t=(e.kind==="ball"?this.ballData:this.giftData)[e.index];if(!t)return;t.hitT=this.time;let i=e.kind==="ball"?this.balls:this.gifts,n=new ae;i.getColorAt(e.index,n),this.firework(e.point.x,e.point.y,e.point.z,"#"+n.clone().multiplyScalar(1.3).getHexString(),50,1.6)}setNotes(e){for(let n of this.notes||[])n.mesh.removeFromParent(),n.mesh.traverse(s=>{s.geometry?.dispose(),s.material?.map?.dispose(),s.material?.dispose()});if(this.notes=[],!e||!e.length)return;let t=this.envelopeTextures(),i=new zt(1.4,1);e.forEach((n,s)=>{let o=new we(i,new wt({map:t.front,transparent:!0,color:new ae(.62,.62,.62)})),a=new we(i,new wt({map:t.back,transparent:!0,color:new ae(.62,.62,.62)}));a.rotation.y=Math.PI;let l=new ot;l.add(o,a),o.userData.note=a.userData.note=s,this.group.add(l),this.notes.push({mesh:l,id:n.id,rand:Math.random(),front:o,back:a})}),this.layoutNotes()}layoutNotes(){let e=(this.notes||[]).length,t=11*this.cfg.scatterRange;this.notes.forEach((i,n)=>{let s=.2+.6*(n+.5)/e,o=n*2.39996+2.1,a=this.envelopeAt(s)+.3;i.treePos=new S(Math.sin(o)*a,this.baseY+s*this.H,Math.cos(o)*a),i.treeQuat=new mt().setFromEuler(new Dt(-.1,o,(Math.random()-.5)*.4,"YXZ"));let l=n/e*qe+1+Math.random()*.3,c=t*(.35+Math.random()*.2);i.scPos=new S(Math.sin(l)*c,(Math.random()-.3)*t*.4,Math.cos(l)*c),i.scale=.6*(1.1-.4*s)})}envelopeTextures(){if(this._envTex)return this._envTex;let e=s=>{let o=document.createElement("canvas");o.width=280,o.height=200;let a=o.getContext("2d");s(a);let l=new Ct(o);return l.colorSpace=rt,l},t=s=>{let o=s.createLinearGradient(0,0,0,200);o.addColorStop(0,"#fff6e6"),o.addColorStop(1,"#efdcc0"),s.fillStyle=o,s.beginPath(),s.roundRect?s.roundRect(4,4,272,192,14):s.rect(4,4,272,192),s.fill(),s.strokeStyle="rgba(140,100,60,.35)",s.lineWidth=3,s.stroke()},i=e(s=>{t(s),s.strokeStyle="rgba(150,110,70,.45)",s.lineWidth=3,s.beginPath(),s.moveTo(8,10),s.lineTo(140,112),s.lineTo(272,10),s.stroke(),s.beginPath(),s.moveTo(8,192),s.lineTo(110,100),s.moveTo(272,192),s.lineTo(170,100),s.stroke(),s.fillStyle="#c8243a",s.beginPath(),s.arc(140,112,30,0,qe),s.fill(),s.fillStyle="#e9576a",s.beginPath();for(let o=0;o<=qe+.01;o+=.1){let a=16*Math.sin(o)**3,l=-(13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o));s.lineTo(140+a*1.15,112+l*1.15)}s.fill()}),n=e(s=>{t(s),s.fillStyle="rgba(120,80,50,.55)",s.font="italic 30px Georgia, serif",s.textAlign="center",s.fillText("for you \u2661",140,112)});return this._envTex={front:i,back:n},this._envTex}pickNote(e,t){if(!this.notes||!this.notes.length)return-1;this.raycaster.setFromCamera({x:e,y:t},this.camera);let i=this.raycaster.intersectObjects(this.notes.flatMap(n=>[n.front,n.back]),!1)[0];return i?i.object.userData.note:-1}noteKick(e){let t=this.notes[e];t&&(t.kick=this.time)}updateNotes(){if(!this.notes||!this.notes.length)return;let e=this._q2.copy(this.group.quaternion).invert(),t=new mt().multiplyQuaternions(e,this.camera.quaternion),i=this.time;this.notes.forEach(n=>{let s=this.ease(n.order??n.rand*.6);n.mesh.position.lerpVectors(n.treePos,n.scPos,s),n.mesh.position.y+=Math.sin(i*.8+n.rand*9)*(.04+.3*s),n.mesh.quaternion.slerpQuaternions(n.treeQuat,t,s);let o=Math.sin(i*1.6+n.rand*7)*.12,a=0;if(n.kick!=null){let c=i-n.kick;a=Math.exp(-c*4)*Math.sin(c*22)}n.mesh.rotateZ(o+a*.5);let l=n.scale*(this.introShrink?1-.97*s:1+.3*s)*(1+a*.25);n.mesh.scale.setScalar(Math.max(.001,l))})}frontPhotoIndex(){let e=-1,t=1/0,i=this.camera.position;return this.photos.forEach((n,s)=>{if(s===this.focusIdx)return;n.mesh.getWorldPosition(this._v);let o=this._v.distanceToSquared(i);o<t&&(t=o,e=s)}),e}pickPhoto(e,t){this.raycaster.setFromCamera({x:e,y:t},this.camera);let i=this.photos.flatMap(s=>[s.front,s.back]),n=this.raycaster.intersectObjects(i,!1)[0];return n?n.object.userData.index:-1}update(e){let t=this.cfg;this.time+=e,this.snowTime+=e*t.snowSpeed;let i=this.mixSpeed??.55*t.morphSpeed;this.mix<this.mixTarget?this.mix=Math.min(this.mixTarget,this.mix+e*i):this.mix>this.mixTarget&&(this.mix=Math.max(this.mixTarget,this.mix-e*i)),this.rotVel*=Math.pow(.12,e);let n=t.autoRotate*(this.focusIdx>=0?.15:1);this.group.rotation.y+=(n*this.rotScale+this.rotVel+this.rotTarget)*e,this.tilt+=(this.tiltTarget-this.tilt)*Math.min(1,e*3);let s=this.shiftTarget||0,o=this.shiftYTarget||0,a=Math.min(1,e*6);this.zoomMul=(this.zoomMul||1)+((this.zoomMulTarget||1)-(this.zoomMul||1))*a,(Math.abs((this.shift||0)-s)>.3||Math.abs((this.shiftY||0)-o)>.3)&&(this.shift=(this.shift||0)+(s-(this.shift||0))*a,this.shiftY=(this.shiftY||0)+(o-(this.shiftY||0))*a,this.applyShift()),this.updateCamera(),this.overlayGroup.position.copy(this.group.position),this.overlayGroup.quaternion.copy(this.group.quaternion);let l=this.particleMat.uniforms;l.uTime.value=this.time,l.uMix.value=this.mix,l.uTwinkle.value=t.twinkle,l.uSpread.value=this.spread,this.updateFx(e),l.uSize.value=t.particleSize,this.snowMat.uniforms.uTime.value=this.snowTime,this.starfieldMat.uniforms.uTime.value=this.time,this.starfield.visible=t.showStarfield,this.bloom.strength=t.bloom,this.updateOrnaments(e),this.updateModel(),this.updateNotes(),this.updateStar(e),this.updatePhotos(e),this.composer.render()}updateCamera(){let e=this.width,t=this.height,i=e/t,n=Math.tan(Pi.degToRad(this.camera.fov/2)),s=(this.H/2+.9)/(n*(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.57:.62)),o=(this.R+1.4)/(n*i*.92),a=Math.max(s,o)*this.zoom*(this.zoomMul||1),l=this.tilt,c=(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.1:.06)*a*n;this.camera.position.set(0,Math.sin(l)*a+c,Math.cos(l)*a),this.camera.lookAt(0,c,0),this.camDist=a}updateOrnaments(e){let t=this._m,i=this._q,n=this._s,s=this._v,o=this._e,a=this.time,l=(c,h,d)=>{h.forEach((u,p)=>{let f=this.ease(u.order??u.rand);s.lerpVectors(u.tree,u.sc,f),f>0&&(s.x+=Math.sin(a*.5+u.rand*40)*.25*f,s.y+=Math.cos(a*.4+u.rand*30)*.25*f);let v=0,m=0;if(u.hitT!=null){let g=a-u.hitT;g<2.5?(v=Math.exp(-g*4.5)*Math.sin(g*26),m=Math.exp(-g*3)*Math.sin(g*9)*.35):u.hitT=null}s.y+=m*u.s,o.set(u.rot.x+a*u.spin*(.25+f)+v*.8,u.rot.y+a*u.spin*.6,u.rot.z+v*.5),i.setFromEuler(o),n.setScalar(u.s*(this.introShrink?1-.97*f:1+.25*f)*(1+v*.4)),v&&(n.y*=1-v*.25),t.compose(s,i,n),c.setMatrixAt(p,t),d&&(d.setMatrixAt(p*2,this._m2.multiplyMatrices(t,this.ribA)),d.setMatrixAt(p*2+1,this._m2.multiplyMatrices(t,this.ribB)))}),c.instanceMatrix.needsUpdate=!0,d&&(d.instanceMatrix.needsUpdate=!0)};l(this.balls,this.ballData),l(this.gifts,this.giftData,this.giftRibbons)}updateStar(e){if(!this.star)return;let t=Oa(this.mix),i=this.baseY+this.H+.45,n=11*this.cfg.scatterRange;this.star.position.set(0,Pi.lerp(i,n*.55,t)+Math.sin(this.time*1.2)*.08,0),this.star.children[0].rotation.y=Math.sin(this.time*.8)*.55;let s=1+Math.sin(this.time*2.2)*.06;this.star.children[1].scale.setScalar(2.8*s*(1+t*.6));let o=0;if(this.starKick!=null){let a=this.time-this.starKick;o=Math.exp(-a*3.5)*Math.sin(a*18),this.star.children[0].rotation.y+=Math.exp(-a*2)*a*14}this.star.scale.setScalar((1+t*.4)*this.starAppear*(1+o*.45)),this.star.position.y+=this.starDrop,this.star.visible=this.cfg.showStar,this.star.getWorldPosition(this.starLight.position),this.starLight.intensity=this.cfg.showStar?8*Math.min(1,this.starAppear):0}updatePhotos(e){if(!this.photos.length)return;let t=this.camera.quaternion,i=this._q2.copy(this.group.quaternion).invert(),n=new mt().multiplyQuaternions(i,t),s=Pi.degToRad(this.camera.fov),o=9,a=2*o*Math.tan(s/2),l=a*this.camera.aspect,c=new S(0,0,-1).applyQuaternion(t),h=new S(0,1,0).applyQuaternion(t),d=this.camera.position.clone().addScaledVector(c,o).addScaledVector(h,-a*.035),u=this.group.worldToLocal(d.clone()),p=new S,f=new mt;this.photos.forEach((v,m)=>{let g=m===this.focusIdx?1:0;v.focus+=(g-v.focus)*Math.min(1,e*4.5);let x=this.ease(v.order??v.rand*.6);p.lerpVectors(v.treePos,v.scPos,x),x>0&&(p.y+=Math.sin(this.time*.6+v.rand*10)*.3*x),f.slerpQuaternions(v.treeQuat,n,x);let _=this.introShrink?v.treeScale*(1-.97*x):Pi.lerp(v.treeScale,v.scScale,x);if(v.flipV+=((v.flipTarget-v.flip)*120-v.flipV*14)*e,v.flip+=v.flipV*e,v.focus>.001){let A=Oa(Ii(v.focus)),O=Math.min(a*.54,l*.82/v.aspect);p.lerp(u,A),f.slerp(n,A),_=Pi.lerp(_,O,A)}Math.abs(v.flip)>5e-4&&(this._qf.setFromAxisAngle(this._yAxis,Math.PI*v.flip),f.multiply(this._qf),_*=1+.08*Math.sin(Math.PI*Ii(v.flip))),v.mesh.position.copy(p),v.mesh.quaternion.copy(f),v.mesh.scale.setScalar(_);let y=v.focus>.25,R=y?this.overlayGroup:this.group;v.mesh.parent!==R&&R.add(v.mesh);let w=y?.5+.5*Oa(Ii((v.focus-.25)/.75)):.5;v.front.material.color.setRGB(w,w,w),v.back.material.color.setRGB(w,w,w)})}sprigTexture(){if(this._sprigTex)return this._sprigTex;let e=192,t=384,i=document.createElement("canvas");i.width=e,i.height=t;let n=i.getContext("2d");n.lineCap="round";let s=e/2;n.strokeStyle="rgb(120,96,70)",n.lineWidth=3.5,n.beginPath(),n.moveTo(s,t-2),n.quadraticCurveTo(s+3,t/2,s,6),n.stroke();for(let a=t-6;a>10;a-=3.2){let l=1-a/t,c=e*.46*(.55+.45*Math.sin(Math.min(1,l*1.25)*Math.PI*.85))*(1-l*.35);for(let h of[-1,1]){let d=(.55+Math.random()*.3)*h,u=c*(.8+Math.random()*.3),p=s+Math.sin(d)*u,f=a-Math.cos(d)*u,v=150+Math.random()*105;n.strokeStyle=`rgb(${v},${v},${v})`,n.lineWidth=1.5+Math.random()*.7,n.beginPath(),n.moveTo(s+h*1.2,a),n.quadraticCurveTo(s+Math.sin(d)*u*.55,a-Math.cos(d)*u*.4,p,f),n.stroke()}}n.fillStyle="rgb(255,255,255)",n.beginPath(),n.ellipse(s,14,4,11,0,0,qe),n.fill();let o=new Ct(i);return o.colorSpace=rt,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this._sprigTex=o,o}firEnvelope(e){return this.R*Math.pow(1-e,.92)*1+.06}buildFir(e){let t=this.cfg,i=this.H,n=this.R,s=this.baseY,o=new ae(t.foliageA),a=new ae(t.foliageB),l=new ae("#e6eef8"),c=new ae("#0b2414").lerp(o,.2),h=new ae("#285530").lerp(a,.22),d=new ae("#6f9a45").lerp(a,.3),u=new ae("#3b2615"),p=new ae("#6b4a2c"),f=n/4,v=this.sprigTexture(),m=new ut({map:v,alphaTest:.42,vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.15,side:_c}),g=new ut({vertexColors:!0,roughness:.95,metalness:0,envMapIntensity:.2}),x=[],_=(b,M)=>{let D={y:b,f:M,leaf:{p:[],n:[],c:[],uv:[],i:[]},bark:{p:[],n:[],c:[],i:[]}};return x.push(D),D},y=new S(0,1,0),R=new ae,w=new S,A=new S,O=new S,z=new S,V=(b,M,D,N,C,L,T,U)=>{let H=b.leaf;A.copy(D).normalize(),w.copy(N).normalize().multiplyScalar(L/2),O.copy(A).multiplyScalar(C),z.crossVectors(w,A).normalize(),z.dot(U)<0&&z.negate(),z.multiplyScalar(.35).add(U).normalize();let Y=b.y;for(let k of[0,1]){let Z=H.p.length/3,Q=[[M.x-w.x,M.y-w.y-Y,M.z-w.z,0,0],[M.x+w.x,M.y+w.y-Y,M.z+w.z,1,0],[M.x+w.x+O.x,M.y+w.y+O.y-Y,M.z+w.z+O.z,1,1],[M.x-w.x+O.x,M.y-w.y+O.y-Y,M.z-w.z+O.z,0,1]];for(let ie of Q)H.p.push(ie[0],ie[1],ie[2]),H.uv.push(ie[3],ie[4]),H.n.push(z.x,z.y,z.z),H.c.push(T.r,T.g,T.b);k?H.i.push(Z,Z+2,Z+1,Z,Z+3,Z+2):H.i.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}},P=6,I=(b,M,D,N,C,L)=>{let T=b.bark;A.subVectors(D,M);let U=A.length();if(U<1e-4)return;A.divideScalar(U),w.set(0,1,0),Math.abs(A.y)>.9&&w.set(1,0,0),O.crossVectors(A,w).normalize(),w.crossVectors(O,A).normalize();let H=T.p.length/3;for(let Y=0;Y<2;Y++){let k=Y?D:M,Z=Y?C:N;for(let Q=0;Q<P;Q++){let ie=Q/P*qe,ue=Math.cos(ie),de=Math.sin(ie),me=w.x*ue+O.x*de,Me=w.y*ue+O.y*de,Ae=w.z*ue+O.z*de;T.p.push(k.x+me*Z,k.y+Me*Z-b.y,k.z+Ae*Z),T.n.push(me,Me,Ae),T.c.push(L.r,L.g,L.b)}}for(let Y=0;Y<P;Y++){let k=(Y+1)%P;T.i.push(H+Y,H+P+Y,H+k,H+k,H+P+Y,H+P+k)}},F=(b,M,D,N)=>(R.copy(c).lerp(h,.2+.6*M+(Math.random()-.5)*.3),R.multiplyScalar(.55+.45*(1-b)+Math.random()*.1),M>.88&&Math.random()<.6&&R.lerp(d,.5),N&&R.lerp(l.clone().multiplyScalar(.62),.85),R.clone()),B=(b,M,D,N,C,L)=>{let T=new S,U=new S,H=new S,Y=Math.max(4,Math.round(N/(.16*f))),k=L?.05:-.42*(1-C)+.12*C,Z=k+.55,Q=new S(Math.cos(D),0,Math.sin(D)),ie=new S(-Math.sin(D),0,Math.cos(D));T.copy(M);let ue=N/Y,de=(L?.018:.045)*f*(.6+.6*(1-C));for(let me=0;me<Y;me++){let Me=(me+.5)/Y,Ae=k+(Z-k)*Me*Me+(Math.random()-.5)*.08;H.copy(Q).multiplyScalar(Math.cos(Ae)).addScaledVector(y,Math.sin(Ae)),U.copy(T).addScaledVector(H,ue/Math.cos(Ae*.6));let De=de*(1-me/Y*.85),Te=de*(1-(me+1)/Y*.85);Me<.85&&I(b,T,U,De,Te,p);let Fe=1-Me,Ue=Q.clone().multiplyScalar(.75).addScaledVector(y,.65).normalize();if(!L&&Me>.1&&Me<.9)for(let xe of[-1,1]){if(Math.random()<.3)continue;let Re=D+xe*(.75+Math.random()*.25),ze=Math.min(.7*f,N*(.18+.3*Fe))*(.75+Math.random()*.4);B(b,U,Re,ze,C,1)}let je=L?1:2;for(let xe=0;xe<je;xe++){let Re=xe%2?1:-1,ze=(L?.35:.55)*Re+(Math.random()-.5)*.4,Mt=H.clone().applyAxisAngle(y,ze);Mt.y+=.12+Math.random()*.12,Mt.normalize();let Xt=new S().crossVectors(y,Mt).normalize(),ct=(Math.random()-.5)*1.3;Xt.applyAxisAngle(Mt,ct);let at=(L?.4:.48)*f*(.75+.35*Fe)*(1-C*.35)*(.85+Math.random()*.3),Ft=t.modelSnow&&Math.abs(ct)<.45&&Math.random()<.75-C*.2,W=L?.35:Math.max(0,.6-Me);V(b,U,Mt,Xt,at,at*.62,F(W,L?Me*.8:Me,C,Ft),Ue)}T.copy(U)}if(!L){let me=H.clone();me.y+=.1,me.normalize();let Me=new S().crossVectors(y,me).normalize(),Ae=.5*f*(1-C*.3);V(b,T,me,Me,Ae,Ae*.62,F(0,1,C,t.modelSnow&&Math.random()<.5),Q.clone().addScaledVector(y,.5).normalize())}},X=_(s,0),K=s+i*.93,te=s-1.05,ee=10;for(let b=0;b<ee;b++){let M=new S(0,te+(K-te)*b/ee,0),D=new S(0,te+(K-te)*(b+1)/ee,0);I(X,M,D,.17*f*(1-b/ee*.85),.17*f*(1-(b+1)/ee*.85),u)}let le=Math.max(8,Math.round(t.layers*2.4+i*.4)),_e=Math.random()*qe;for(let b=0;b<le;b++){let M=.02+.9*Math.pow(b/le,.92),D=s+M*i,N=_(D,M),C=this.firEnvelope(M),L=Math.round(5+3*(1-M)+Math.random());_e+=2.39996;for(let T=0;T<L;T++){let U=_e+T/L*qe+(Math.random()-.5)*.35,H=C*(.8+Math.random()*.15);B(N,new S(0,D,0),U,H,M,0)}if(b<le-2){let T=M+.45/le,U=s+T*i,H=Math.round(3+2*(1-M));for(let Y=0;Y<H;Y++){let k=Math.random()*qe;B(N,new S(0,U,0),k,this.firEnvelope(T)*(.55+Math.random()*.2),T,0)}}}let ne=_(s+i*.93,.97);for(let b=0;b<6;b++){let M=s+i*(.9+b*.017);for(let D=0;D<3;D++){let N=Math.random()*qe,C=new S(Math.cos(N)*.5,1,Math.sin(N)*.5).normalize(),L=new S(-Math.sin(N),0,Math.cos(N));V(ne,new S(0,M,0),C,L,.4*f,.26*f,F(.2,.8,.95,t.modelSnow&&D===0),C)}}let se=(b,M,D)=>{if(!b.i.length)return null;let N=new Xe;return N.setAttribute("position",new Ee(b.p,3)),N.setAttribute("normal",new Ee(b.n,3)),N.setAttribute("color",new Ee(b.c,3)),D&&N.setAttribute("uv",new Ee(b.uv,2)),N.setIndex(b.i),new we(N,M.clone())},he=0;for(let b of x){let M=new ot;M.position.y=b.y,M.userData.f=b.f;let D=se(b.leaf,m,!0),N=se(b.bark,g,!1);D&&(M.add(D),he+=b.leaf.i.length/12),N&&M.add(N),e.add(M),this.modelLayers.push(M)}this.modelStats={cards:he,tiers:x.length},m.dispose(),g.dispose();let ce=new we(new oi(n*.5,n*.72,.14,48),new ut({color:new ae(t.orn1).multiplyScalar(.8),roughness:.6,metalness:.1})),oe=new ot;oe.position.y=s-1,oe.userData.f=0,oe.add(ce),e.add(oe),this.modelLayers.push(oe)}needleTexture(){if(this._needleTex)return this._needleTex;let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.fillStyle="#9a9a9a",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){let s=Math.random()*256,o=Math.random()*256,a=6+Math.random()*12,l=Math.PI/2+(Math.random()-.5)*1.1,c=90+Math.random()*130;t.strokeStyle=`rgba(${c},${c},${c},${.35+Math.random()*.5})`,t.lineWidth=1+Math.random()*1.2,t.beginPath(),t.moveTo(s,o),t.lineTo(s+Math.cos(l)*a,o+Math.sin(l)*a),t.stroke()}let i=new Ct(e);return i.wrapS=i.wrapT=vn,i.repeat.set(6,1.5),i.anisotropy=4,this._needleTex=i,i}buildModel(){if(this.model&&(this.group.remove(this.model),this.model.traverse(m=>{m.geometry?.dispose(),m.material&&m.material!==this._modelMat&&m.material.dispose()}),this.model=null),!this.isModel)return;let e=this.cfg,t=e.treeStyle==="lowpoly",i=new ot;if(this.modelLayers=[],!t){this.buildFir(i),this.model=i,this.group.add(i);return}let n=new ae(e.foliageA),s=new ae(e.foliageB),o=new ae("#f4f8ff"),a=new ut({vertexColors:!0,roughness:t?.8:.92,metalness:0,flatShading:t,side:$i,envMapIntensity:.28,map:t?null:this.needleTexture(),bumpMap:t?null:this.needleTexture(),bumpScale:1.2});this.modelLayers=[];let{L:l}=this.modelLayer(0),c=t?9:64,h=t?2:6,d=t?9:11+Math.round(this.R),u=new ae;for(let m=0;m<l;m++){let{f0:g,f1:x,rb:_,rt:y}=this.modelLayer(m),R=(x-g)*this.H,w=m===l-1,A=w?0:.45,O=R*(1+A)+R*.18,z=w?0:Math.max(.02,y+(y-_)*A),V=new oi(z,_,O,c,h,!0),P=V.attributes.position,I=new Float32Array(P.count*3),F=Math.random()*qe,B=Array.from({length:c},()=>Math.random());for(let te=0;te<P.count;te++){let ee=te%(c+1),le=Math.floor(te/(c+1)),_e=le/h,ne=ee%c/c*qe,se=P.getX(te),he=P.getY(te),ce=P.getZ(te),oe=Math.pow(Math.max(0,Math.sin(ne*d/2+F)),t?1:3),b=_e*_e,M=1+b*(.16*oe-.04+(t?(B[ee%c]-.5)*.25:(B[ee%c]-.5)*.06));if(se*=M,ce*=M,he-=b*R*.22*oe,t&&le>0&&le<h&&(se*=1+(B[(ee+3)%c]-.5)*.18,ce*=1+(B[(ee+3)%c]-.5)*.18),P.setXYZ(te,se,he,ce),u.copy(n).lerp(s,Math.min(1,_e*.45+oe*b*.3)).multiplyScalar(.56),e.modelSnow){let D=Math.max(0,(1-_e)*.9-.15)*(.6+.4*Math.sin(ne*5+F))+(_e>.8?oe*.5:0);u.lerp(o.clone().multiplyScalar(.8),Math.min(.92,D*1.3))}I[te*3]=u.r,I[te*3+1]=u.g,I[te*3+2]=u.b}V.setAttribute("color",new Ge(I,3)),V.computeVertexNormals();let X=new we(V,a.clone()),K=this.baseY+g*this.H-R*.18;X.position.y=K+O/2,X.userData.f=(g+x)/2,i.add(X),this.modelLayers.push(X)}let p=1.2,f=new we(new oi(this.R*.07,this.R*.1,p+this.H*.3,t?7:20),new ut({color:"#5a3a22",roughness:.9,flatShading:t,transparent:!0}));f.position.y=this.baseY-p/2+this.H*.15,f.userData.f=0,i.add(f),this.modelLayers.push(f);let v=new we(new oi(this.R*.55,this.R*.78,.18,t?10:48),new ut({color:e.orn1,roughness:.6,metalness:.1,flatShading:t,transparent:!0}));v.position.y=this.baseY-p+.09,v.userData.f=0,i.add(v),this.modelLayers.push(v),this._modelMat=a,this.model=i,this.group.add(i)}updateModel(){if(this.model)for(let e of this.modelLayers){let t=e.userData.f,i=this.introKind?this.introShrink?.88*t+.06:.5:.15+.6*t,s=1-this.ease(i);e.scale.set(Math.max(.001,s),Math.max(.001,Math.pow(s,.6)),Math.max(.001,s));let o=Math.min(1,s*1.4);for(let a of e.isGroup?e.children:[e])a.material.opacity=o,a.material.transparent=o<.999;e.visible=s>.01}}ease(e){return Oa(Ii((this.mix-e*this.spread)/(1-this.spread)))}beginIntro(e){let t=this.points.geometry,i=t.attributes.position.array,n=t.attributes.aScatter.array,s=t.attributes.aOrder.array,o=t.attributes.aRand.array,a=o.length,l=new S,c=this.baseY+this.H+.45,h=this.introLayout(e,c);for(let u=0;u<a;u++){let p=Ii((i[u*3+1]-this.baseY)/this.H),f=h(l,p,o[u],u,i[u*3],i[u*3+2]);n[u*3]=l.x,n[u*3+1]=l.y,n[u*3+2]=l.z,s[u]=f}t.attributes.aScatter.needsUpdate=!0,t.attributes.aOrder.needsUpdate=!0;let d=new S;for(let u of[...this.ballData,...this.giftData]){let p=Ii((u.tree.y-this.baseY)/this.H);u.scSaved=u.scSaved||u.sc,u.order=h(d,p,u.rand,0,u.tree.x,u.tree.z),u.sc=d.clone()}this.photos.forEach(u=>{let p=Ii((u.treePos.y-this.baseY)/this.H);u.scSaved=u.scSaved||u.scPos,u.order=Math.min(1,h(d,p,u.rand,0,u.treePos.x,u.treePos.z)+.15),u.scPos=d.clone()}),this.introKind=e,this.introShrink=["comet","grow","heart"].includes(e),this.spread={comet:.8,grow:.85,countdown:.45,heart:.55,nebula:.5}[e]??.5,this.particleMat.uniforms.uSwirl.value=e==="comet"?2.2:e==="grow"?1.6:1,this.focusIdx=-1,this.state="intro",this.mix=1,this.mixTarget=1,this.mixSpeed=null}introLayout(e,t){switch(e){case"comet":{let n=new S(-26,-16,14);return(s,o,a)=>(s.set(n.x+dt()*2.5,n.y+dt()*2.5,n.z+dt()*2.5),Ii(.88*o+.12*a))}case"grow":return(n,s,o)=>(n.set(dt()*.15,t+dt()*.15,dt()*.15),Ii(.9*s+.1*o));case"countdown":return(n,s,o)=>(n.set((Math.random()-.5)*50,(Math.random()-.5)*30,(Math.random()-.5)*24),o);case"heart":return(n,s,o)=>{let a=Math.random()*qe,l=Math.pow(Math.random(),.4),c=6.6/17,h=16*Math.pow(Math.sin(a),3),d=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return n.set(h*c*l,d*c*l+1.2,dt()*.8*(1.1-l*.6)),n.applyAxisAngle(new S(0,1,0),-this.group.rotation.y),o};default:return(n,s,o,a)=>(this.scatterPoint(n,a,1),n.multiplyScalar(1.1),o)}}release(e){this.mixTarget=0,this.mixSpeed=1/Math.max(.3,e)}endIntro(){if(!this.introKind)return;let e=this.points.geometry;e.attributes.aScatter.array.set(this.scatterBase),e.attributes.aOrder.array.set(e.attributes.aRand.array),e.attributes.aScatter.needsUpdate=!0,e.attributes.aOrder.needsUpdate=!0;for(let t of[...this.ballData,...this.giftData])t.scSaved&&(t.sc=t.scSaved),delete t.scSaved,delete t.order;this.photos.forEach(t=>{t.scSaved&&(t.scPos=t.scSaved),delete t.scSaved,delete t.order}),this.introKind=null,this.introShrink=!1,this.spread=Na,this.mixSpeed=null,this.particleMat.uniforms.uSwirl.value=1,this.mix=0,this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0,this.group.visible=!0}tween(e,t){return new Promise(i=>this.fx.push({t:0,dur:e,fn:t,done:i}))}starPop(){return this.starAppear=0,this.tween(.9,e=>{this.starAppear=e>=1?1:1+(1.7+1)*Math.pow(e-1,3)+1.7*Math.pow(e-1,2)})}dropStar(e=1.3){return this.starAppear=1,this.tween(e,t=>{this.starDrop=22*Math.pow(1-t,2.2)})}buildFx(){let e=new et({uniforms:{uOpacity:{value:0},uColor:{value:new ae(this.cfg.ribbon)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv;
        void main(){ float d = abs(length(vUv - 0.5) * 2.0 - 0.92); float a = smoothstep(0.08, 0.0, d) + 0.25 * smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * 1.6, a * uOpacity); }`,transparent:!0,depthWrite:!1,blending:Nt,side:$i});this.ring=new we(new zt(2,2),e),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.group.add(this.ring);let t=4e3;this.fw={n:t,next:0,pos:new Float32Array(t*3),vel:new Float32Array(t*3),col:new Float32Array(t*3),life:new Float32Array(t),max:new Float32Array(t)};let i=new Xe;i.setAttribute("position",new Ge(this.fw.pos,3).setUsage(ls)),i.setAttribute("color",new Ge(this.fw.col,3).setUsage(ls)),i.setAttribute("aLife",new Ge(this.fw.life,1).setUsage(ls)),this.fwMat=new et({uniforms:{uPR:{value:1}},vertexShader:`attribute float aLife; attribute vec3 color; uniform float uPR; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (aLife > 0.0 ? 1.0 : 0.0) * uPR * (70.0 / -mv.z) * (0.4 + aLife); vC = color; vA = clamp(aLife * 1.4, 0.0, 1.0); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        gl_FragColor = vec4(vC * (0.6 + 1.4 * pow(1.0 - d * 2.0, 3.0)), smoothstep(0.5, 0.0, d) * vA); }`,transparent:!0,depthWrite:!1,blending:Nt}),this.fwPoints=new Ci(i,this.fwMat),this.fwPoints.frustumCulled=!1,this.scene.add(this.fwPoints),this.fwActive=0,this.scene.add(this.camera),this.auroraMat=new et({uniforms:{uTime:{value:0},uA:{value:new ae(this.cfg.auroraColor||"#38f2b0")},uB:{value:new ae("#7a5cff")},uOpacity:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uOpacity; uniform vec3 uA, uB; varying vec2 vUv;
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
        }`,transparent:!0,depthWrite:!1,blending:Nt}),this.aurora=new we(new zt(1,1),this.auroraMat),this.aurora.position.z=-150,this.aurora.renderOrder=-1,this.camera.add(this.aurora)}sweepRing(){return this.ring.visible=!0,this.ring.material.uniforms.uColor.value.set(this.cfg.ribbon),this.tween(2.2,e=>{let t=Math.min(1,e*1.25),i=this.baseY+t*this.H*.82,n=this.envelopeAt(t*.82)+.6+Math.max(0,e-.8)*30;this.ring.position.y=i,this.ring.scale.setScalar(n),this.ring.material.uniforms.uOpacity.value=Math.sin(Math.PI*Math.min(1,e*1.05))*.9,e>=1&&(this.ring.visible=!1)})}firework(e,t,i,n,s=260,o=null){let a=this.fw,l=new ae(n||["#ffd36b","#ff5a7a","#7fd8ff","#b48cff","#9dff9a","#ffffff"][Math.floor(Math.random()*6)]),c=new ae("#ffffff"),h=o??5+Math.random()*3;for(let d=0;d<s;d++){let u=a.next;a.next=(a.next+1)%a.n;let p=Math.random()*2-1,f=Math.random()*qe,v=Math.sqrt(1-p*p),m=h*(.75+Math.random()*.25);a.pos[u*3]=e,a.pos[u*3+1]=t,a.pos[u*3+2]=i,a.vel[u*3]=Math.cos(f)*v*m,a.vel[u*3+1]=p*m,a.vel[u*3+2]=Math.sin(f)*v*m;let g=Math.random()<.2?c:l;a.col[u*3]=g.r,a.col[u*3+1]=g.g,a.col[u*3+2]=g.b,a.max[u]=a.life[u]=1.2+Math.random()*.8}this.fwActive=3}fireworksShow(e=5,t=.35){let i=9+this.R;for(let n=0;n<e;n++)setTimeout(()=>this.firework((Math.random()-.5)*i*2,2+Math.random()*5,-4-Math.random()*6),n*t*1e3)}updateFx(e){for(let n=this.fx.length-1;n>=0;n--){let s=this.fx[n];s.t+=e/s.dur;let o=Math.min(1,s.t);s.fn(o),o>=1&&(this.fx.splice(n,1),s.done())}if(this.fwActive>0){let n=this.fw,s=Math.pow(.35,e),o=0;for(let l=0;l<n.n;l++)n.life[l]<=0||(o++,n.life[l]-=e*.8,n.life[l]<0&&(n.life[l]=0),n.vel[l*3]*=s,n.vel[l*3+1]=n.vel[l*3+1]*s-2.2*e,n.vel[l*3+2]*=s,n.pos[l*3]+=n.vel[l*3]*e,n.pos[l*3+1]+=n.vel[l*3+1]*e,n.pos[l*3+2]+=n.vel[l*3+2]*e);let a=this.fwPoints.geometry.attributes;a.position.needsUpdate=a.aLife.needsUpdate=a.color.needsUpdate=!0,o||(this.fwActive-=e)}let t=this.cfg.showAurora,i=this.auroraMat.uniforms.uOpacity;if(i.value+=((t?1:0)-i.value)*Math.min(1,e*1.5),this.aurora.visible=i.value>.01,this.aurora.visible){this.auroraMat.uniforms.uTime.value=this.time,this.auroraMat.uniforms.uA.value.set(this.cfg.auroraColor||"#38f2b0");let n=2*150*Math.tan(Pi.degToRad(this.camera.fov/2));this.aurora.scale.set(n*this.camera.aspect*1.3,n,1)}}applyColors(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar()}setQuality(){let e=Math.min(window.devicePixelRatio||1,Sm[this.cfg.quality]||1.5);this.pr=e,this.renderer.setPixelRatio(e),this.composer.setPixelRatio(e),this.particleMat.uniforms.uPR.value=e,this.snowMat.uniforms.uPR.value=e,this.starfieldMat.uniforms.uPR.value=e,this.fwMat&&(this.fwMat.uniforms.uPR.value=e),this.resize()}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;if(this.width=e,this.height=t,!this.pr){this.setQuality();return}this.renderer.setSize(e,t,!1),this.composer.setSize(e,t),this.bloom.resolution.set(e/2,t/2),this.camera.aspect=e/t,this.applyShift()}setShift(e,t=0,i=1){this.shiftTarget=e,this.shiftYTarget=t,this.zoomMulTarget=i}applyShift(){let e=this.shift||0,t=this.shiftY||0;Math.abs(e)<.5&&Math.abs(t)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(this.width,this.height,e,t,this.width,this.height),this.camera.updateProjectionMatrix()}snapshot(){return this.composer.render(),this.canvas.toDataURL("image/png")}};var Am={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2},Uc=r=>{let e=r.match(/^([A-G])(#?)(\d)$/),t=Am[e[1]]+(e[2]?1:0)+(parseInt(e[3],10)-4)*12;return 440*Math.pow(2,t/12)},Qu="E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 G5:1 G5:1 F5:1 D5:1 C5:4".split(" ").map(r=>{let[e,t]=r.split(":");return[e,parseFloat(t)]}),ed=["C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","C3","G3","D3","G3","C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","G3","G3","C3","C3"],Ba=class{constructor(e={}){this.opts=e,this.ducked=!1,this.playing=!1,this.volume=.5,this.source="builtin",this.audioEl=new Audio,this.audioEl.loop=!0,this.customURL=null}ensureCtx(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=this.opts.ctx||new e,this.master=this.ctx.createGain(),this.master.gain.value=this.gainValue();let t=this.ctx.createDelay();t.delayTime.value=.28;let i=this.ctx.createGain();i.gain.value=.28;let n=this.ctx.createGain();n.gain.value=.35;for(let s of this.opts.outputs||[this.ctx.destination])this.master.connect(s),n.connect(s);this.master.connect(t),t.connect(i),i.connect(t),t.connect(n)}return this.ctx}setCustom(e){this.customURL&&URL.revokeObjectURL(this.customURL),this.customURL=e?URL.createObjectURL(e):null,this.audioEl.src=this.customURL||""}gainValue(){return this.volume*.5*(this.ducked?.18:1)}elVolume(){return Math.min(1,this.volume*(this.ducked?.18:1))}setVolume(e){this.volume=e,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.05),this.audioEl.volume=this.elVolume()}duck(e){this.ducked=e,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.25);let t=this.audioEl.volume,i=this.elVolume(),n=0;clearInterval(this._duckT),this._duckT=setInterval(()=>{n++,this.audioEl.volume=t+(i-t)*Math.min(1,n/8),n>=8&&clearInterval(this._duckT)},40)}setSource(e){let t=this.playing;t&&this.stop(),this.source=e,t&&this.play()}play(){if(this.playing)return;if(this.playing=!0,this.source==="custom"&&this.customURL){this.audioEl.volume=this.elVolume(),this.audioEl.play().catch(()=>{this.playing=!1});return}let e=this.ensureCtx();e.state==="suspended"&&e.resume(),this.beat=.36,this.noteIdx=0,this.nextTime=e.currentTime+.1,this.beatPos=0,this.timer=setInterval(()=>this.schedule(),50),this.schedule()}stop(){this.playing=!1,clearInterval(this.timer),this.audioEl.pause()}toggle(){return this.playing?this.stop():this.play(),this.playing}schedule(){let e=this.ctx;for(;this.nextTime<e.currentTime+.4;){let[t,i]=Qu[this.noteIdx];this.pluck(Uc(t),this.nextTime,.5,1.6),this.pluck(Uc(t)*2,this.nextTime,.08,.8);let n=this.beatPos,s=this.beatPos+i;for(let o=Math.ceil(n/2)*2;o<s;o+=2){let a=o/2%ed.length;this.pluck(Uc(ed[a]),this.nextTime+(o-n)*this.beat,.22,1.2,"triangle")}this.beatPos=s,this.nextTime+=i*this.beat,this.noteIdx++,this.noteIdx>=Qu.length&&(this.noteIdx=0,this.beatPos=0,this.nextTime+=this.beat*2)}}pluck(e,t,i,n,s="sine"){let o=this.ctx,a=o.createOscillator(),l=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.value=e,l.type="sine",l.frequency.value=e*3.01;let h=o.createGain();h.gain.value=.12,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i,t+.005),c.gain.exponentialRampToValueAtTime(8e-4,t+n),a.connect(c),l.connect(h),h.connect(c),c.connect(this.master),a.start(t),l.start(t),a.stop(t+n+.05),l.stop(t+n+.05)}};var za=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600,Ha={classic:{name:"\u7ECF\u5178\u7EA2\u7EFF",foliageA:"#0b6b34",foliageB:"#2fd16a",sparkle:"#fff1c2",ribbon:"#ffd36b",orn1:"#e3262f",orn2:"#ffc93c",orn3:"#f4f4f4",star:"#ffd75e",bg:"#04070d",textColor:"#ffe3a1"},gold:{name:"\u9999\u69DF\u91D1",foliageA:"#8a5a12",foliageB:"#ffd27a",sparkle:"#fff6e0",ribbon:"#fff3cf",orn1:"#ffcc33",orn2:"#fff1c1",orn3:"#c9c9c9",star:"#fff0a8",bg:"#080502",textColor:"#ffe9b8"},ice:{name:"\u51B0\u96EA\u84DD",foliageA:"#1f5fd0",foliageB:"#8fdcff",sparkle:"#ffffff",ribbon:"#d4f2ff",orn1:"#ffffff",orn2:"#9ad7ff",orn3:"#c3b5ff",star:"#e9f8ff",bg:"#02050d",textColor:"#dff4ff"},sakura:{name:"\u6A31\u82B1\u7C89",foliageA:"#e0457f",foliageB:"#ffc0da",sparkle:"#fff5fa",ribbon:"#ffe3ef",orn1:"#ff3d7f",orn2:"#fff0f6",orn3:"#ffd36b",star:"#ffe1ef",bg:"#0d0308",textColor:"#ffd6e7"},aurora:{name:"\u6781\u5149",foliageA:"#0fbf92",foliageB:"#7a5cff",sparkle:"#d0fff3",ribbon:"#ff8bd9",orn1:"#7a5cff",orn2:"#19e6b0",orn3:"#ffffff",star:"#c4fff2",bg:"#020711",textColor:"#c9fff0"},midnight:{name:"\u5348\u591C\u7D2B\u91D1",foliageA:"#4a22b8",foliageB:"#b48cff",sparkle:"#ffe7a6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#b48cff",orn3:"#ffffff",star:"#ffd36b",bg:"#05020d",textColor:"#ffe2a0"}},td={none:"\u65E0",tree:"\u805A\u5408\u6210\u6811",scatter:"\u6563\u5F00\u661F\u4E91",toggle:"\u6811 / \u661F\u4E91 \u5207\u6362",focus:"\u6293\u53D6\u7167\u7247 / \u4E0B\u4E00\u5F20",next:"\u4E0B\u4E00\u5F20\u7167\u7247",prev:"\u4E0A\u4E00\u5F20\u7167\u7247",theme:"\u5207\u6362\u4E3B\u9898",music:"\u64AD\u653E / \u6682\u505C\u97F3\u4E50",shot:"\u622A\u56FE\u4FDD\u5B58",fireworks:"\u653E\u70DF\u82B1"};var id={fist:{icon:"\u270A",name:"\u63E1\u62F3"},open:{icon:"\u{1F590}",name:"\u5F20\u5F00\u624B\u638C"},pinch:{icon:"\u{1F90F}",name:"\u634F\u5408"},victory:{icon:"\u270C\uFE0F",name:"\u526A\u5200\u624B"},point:{icon:"\u261D\uFE0F",name:"\u98DF\u6307"},thumb:{icon:"\u{1F44D}",name:"\u70B9\u8D5E"}},nd={theme:"classic",...Rm(Ha.classic),treeStyle:"cone",modelSnow:!1,particles:za?16e3:26e3,height:10,width:4,layers:6,spiralTurns:6,ornaments:za?110:160,ornamentSize:1,giftRatio:.2,showRibbon:!0,showStar:!0,showBaseRing:!0,scatterShape:"nebula",scatterRange:1,morphSpeed:1,bloom:.9,twinkle:.7,particleSize:1,snow:za?900:1600,snowSpeed:1,autoRotate:.25,quality:za?"medium":"high",showStarfield:!0,photoSize:1,frameStyle:"polaroid",showCaptions:!0,photoCount:12,showText:!0,title:"Merry Christmas",subtitle:"\u613F\u4F60\u88AB\u6E29\u67D4\u4E0E\u661F\u5149\u73AF\u7ED5",font:"great-vibes",textPos:"top",showPreview:!0,sensitivity:1,handRotate:1,gFist:"tree",gOpen:"scatter",gPinch:"focus",gVictory:"next",gPoint:"none",gThumb:"theme",intro:"comet",introSpeed:1,titleAnim:!0,showAurora:!1,auroraColor:"#38f2b0",giftEnabled:!0,exportGestures:!0,wmOn:!0,wmName:"\u767D\u6E7E",wmXhs:!0,wmDy:!0,wmPos:"tl",giftTaps:3,giftColor:"#c8102e",giftRibbon:"#ffd36b",toName:"",fromName:"",message:"",giftPattern:"stars",giftShape:"cube",counterOn:!1,counterLabel:"\u6211\u4EEC\u5728\u4E00\u8D77\u5DF2\u7ECF",counterDate:"",counterTime:"",counterStyle:"full",counterUnit:"\u5929",eggStar:!0,eggStarText:"\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728",eggBells:!0,eggNotes:!1,notes:[],eggWish:!0,eggWishReply:"\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}",eggFortune:!0,fortunes:"",eggHearts:!0,musicOn:!1,musicVolume:.5,musicSource:"builtin"};function Rm(r){let{name:e,...t}=r;return t}var rd=["\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u5065\u5EB7\u5E73\u5B89\uFF0C\u559C\u4E50\u5E38\u4F34","\u94B1\u5305\u9F13\u9F13\uFF0C\u70E6\u607C\u7A7A\u7A7A \u{1F4B0}","\u60F3\u89C1\u7684\u4EBA\uFF0C\u90FD\u4F1A\u518D\u89C1","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4F1A\u9047\u5230\u5F88\u591A\u6E29\u67D4\u7684\u77AC\u95F4","\u4F60\u503C\u5F97\u4E16\u754C\u4E0A\u6240\u6709\u7684\u597D"];var Dc=globalThis.XMAS_ROOT?new URL(globalThis.XMAS_ROOT,location.href):new URL("../",import.meta.url),Cm=new URL("vendor/mediapipe/vision_bundle.mjs",Dc).href,Pm=new URL("vendor/mediapipe/wasm",Dc).href,Im=new URL("models/hand_landmarker.task",Dc).href,Lm="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs",Um="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",Dm="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",Nm=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]],ka=class{constructor({video:e,overlay:t,onGesture:i,onStatus:n,assets:s}){this.assets=s,this.lastDetect=0,this.video=e,this.overlay=t,this.ctx=t.getContext("2d"),this.onGesture=i,this.onStatus=n||(()=>{}),this.running=!1,this.sensitivity=1,this.stableFrames=5,this.raw=null,this.rawCount=0,this.current=null,this.hand={present:!1,x:.5,y:.5,gesture:null},this.lastVideoTime=-1,this.color="#ffd36b"}async start(){if(!this.running){if(this.onStatus("loading","\u6B63\u5728\u52A0\u8F7D\u624B\u52BF\u6A21\u578B\u2026"),!this.landmarker){let e,t,i;this.assets&&({vision:e,fileset:t,models:i}=await this.assets()),e||(e=await import(Cm).catch(()=>import(Lm)),t=await e.FilesetResolver.forVisionTasks(Pm).catch(()=>e.FilesetResolver.forVisionTasks(Um)),i=[{modelAssetPath:Im},{modelAssetPath:Dm}]);let{HandLandmarker:n}=e,s=(l,c)=>n.createFromOptions(t,{baseOptions:l.modelAssetBuffer?{modelAssetBuffer:l.modelAssetBuffer.slice(),delegate:c}:{modelAssetPath:l.modelAssetPath,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),o=i.flatMap(l=>[[l,"GPU"],[l,"CPU"]]),a;for(let[l,c]of o)try{this.landmarker=await s(l,c);break}catch(h){a=h}if(!this.landmarker)throw a||new Error("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25")}this.onStatus("camera","\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.running=!0,this.onStatus("running","\u624B\u52BF\u5DF2\u5F00\u542F")}}stop(){this.running=!1,this.stream&&this.stream.getTracks().forEach(e=>e.stop()),this.stream=null,this.video.srcObject=null,this.hand.present=!1,this.current=null,this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),this.onStatus("stopped","\u624B\u52BF\u5DF2\u5173\u95ED")}update(e){if(!this.running||this.video.readyState<2)return this.hand;if(this.video.currentTime===this.lastVideoTime)return this.hand;if(e-this.lastDetect<32)return this.hand;this.lastDetect=e,this.lastVideoTime=this.video.currentTime;let t;try{t=this.landmarker.detectForVideo(this.video,e)}catch{return this.hand}let i=t&&t.landmarks&&t.landmarks[0];if(this.draw(i),!i)return this.hand.present=!1,this.feed(null),this.hand;let n=0,s=0;for(let a of[0,5,9,13,17])n+=i[a].x,s+=i[a].y;n/=5,s/=5;let o=1-n;return this.hand.present=!0,this.hand.x+=(o-this.hand.x)*.5,this.hand.y+=(s-this.hand.y)*.5,this.hand.tipX=1-i[8].x,this.hand.tipY=i[8].y,this.feed(Om(i,this.sensitivity,this.current)),this.hand.gesture=this.current,this.hand}feed(e){if(e===this.raw?this.rawCount++:(this.raw=e,this.rawCount=1),this.rawCount===this.stableFrames&&e!==this.current){let t=this.current;this.current=e,e&&this.onGesture(e,t)}e===null&&this.rawCount>=this.stableFrames&&(this.current=null)}draw(e){let t=this.overlay,i=this.ctx,n=this.video.videoWidth||640,s=this.video.videoHeight||480;if(t.width!==n&&(t.width=n,t.height=s),i.clearRect(0,0,n,s),!!e){i.lineWidth=3,i.strokeStyle=this.color,i.globalAlpha=.85,i.beginPath();for(let[o,a]of Nm)i.moveTo(e[o].x*n,e[o].y*s),i.lineTo(e[a].x*n,e[a].y*s);i.stroke(),i.fillStyle="#fff";for(let o of e)i.beginPath(),i.arc(o.x*n,o.y*s,3.5,0,7),i.fill();i.globalAlpha=1}}},Li=(r,e)=>Math.hypot(r.x-e.x,r.y-e.y,(r.z-e.z)*.5);function Om(r,e=1,t=null){let i=r[0],n=Li(i,r[9])||.001,s=(v,m)=>Li(r[v],i)>Li(r[m],i)*1.12,o=(v,m)=>Li(r[v],i)<Li(r[m],i)*1.25,a=s(8,6),l=s(12,10),c=s(16,14),h=s(20,18),d=a+l+c+h,u=Li(r[4],r[8])/n,p=(t==="pinch"?.42:.3)*e,f=Li(r[8],i)>Li(r[5],i)*1.1;if(u<p&&f&&(l||c||h||d<=1))return"pinch";if(d>=4)return"open";if(d===0||o(8,5)&&o(12,9)&&o(16,13)&&o(20,17)){let v=Li(r[4],r[5])/n>.6*Math.min(1.2,e),m=r[4].y<r[3].y&&r[3].y<r[2].y&&r[4].y<r[5].y-n*.35;return v&&m?"thumb":"fist"}return a&&l&&!c&&!h?"victory":a&&!l&&!c&&!h?"point":d===3&&t==="open"?"open":null}function sd({scene:r,cfg:e,doAction:t,toast:i,onChange:n=()=>{},assets:s}){let o=u=>document.querySelector(u),a=null,l=null;function c(){return a||(a=new ka({video:o("#video"),overlay:o("#cam-overlay"),assets:s,onGesture:u=>{let p=e["g"+u[0].toUpperCase()+u.slice(1)]||"none",f=id[u];o("#cam-label").textContent=`${f.icon} ${f.name}`,p!=="none"&&(t(p),i(`${f.icon} ${f.name} \xB7 ${td[p].replace(/ \/ .*/,"")}`,{low:!0,ms:1200}))},onStatus:(u,p)=>{o("#cam-label").textContent=p,(u==="loading"||u==="camera")&&i(p,{low:!0,ms:8e3}),n()}}),a)}async function h(u){let p=c();if(p.color=e.textColor,p.sensitivity=e.sensitivity,!(u??!p.running)){p.stop(),o("#cam").classList.add("hidden"),o("#hand-cursor").classList.remove("on"),n();return}if(!window.isSecureContext){i("\u624B\u52BF\u9700\u8981 HTTPS \u624D\u80FD\u4F7F\u7528\u6444\u50CF\u5934",{low:!0,ms:3e3});return}try{o("#cam").classList.toggle("hidden",!e.showPreview),await p.start(),i("\u{1F590} \u624B\u52BF\u5DF2\u5F00\u542F\uFF0C\u5F20\u5F00\u624B\u638C\u8BD5\u8BD5",{low:!0,ms:2200})}catch(v){console.warn(v),o("#cam").classList.add("hidden");let m=v&&(v.name==="NotAllowedError"||v.name==="SecurityError");i(m?"\u6CA1\u6709\u6444\u50CF\u5934\u6743\u9650\uFF0C\u53EF\u4EE5\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u91CC\u5141\u8BB8":"\u624B\u52BF\u542F\u52A8\u5931\u8D25\uFF1A"+(v.message||v.name||v),{low:!0,ms:3500})}n()}function d(u,p){let f=a&&a.running?a.update(u):null,v=o("#hand-cursor");if(!f||!f.present){r.rotTarget*=Math.pow(.05,p),v.classList.remove("on"),a&&a.running&&l!=="none"&&(o("#cam-label").textContent="\u628A\u624B\u653E\u5230\u955C\u5934\u524D",l="none");return}l=f.gesture;let m=f.gesture==="point"||f.gesture==="pinch",g=m?f.tipX:f.x,x=m?f.tipY:f.y;if(v.classList.add("on"),v.classList.toggle("pinch",f.gesture==="pinch"),v.style.transform=`translate(${g*innerWidth}px, ${x*innerHeight}px)`,r.focusIdx<0&&e.handRotate>0){let _=f.x-.5,y=Math.abs(_)<.08?0:(_-Math.sign(_)*.08)/.42;r.rotTarget+=(y*2.2*e.handRotate-r.rotTarget)*Math.min(1,p*5),r.tiltTarget=Math.max(-.25,Math.min(.6,.08+(f.y-.5)*.8*e.handRotate))}else r.rotTarget*=Math.pow(.05,p)}return{toggle:h,update:d,get running(){return!!(a&&a.running)},get controller(){return a}}}function ad(r,e,{onToggle:t,onChange:i,onPointerDown:n,onPick:s,onFocusedTap:o,onLongPress:a}={}){let l=new Map,c=null,h=null,d=0,u=0,p=!1,f=()=>{clearTimeout(u),u=0};e.addEventListener("contextmenu",g=>g.preventDefault()),e.addEventListener("selectstart",g=>g.preventDefault()),e.addEventListener("pointerdown",g=>{if(e.setPointerCapture(g.pointerId),l.set(g.pointerId,{x:g.clientX,y:g.clientY}),l.size===1){if(c={x:g.clientX,y:g.clientY,t:performance.now(),moved:0},p=!1,a){let x=g.clientX,_=g.clientY;u=setTimeout(()=>{u=0,c&&c.moved<12&&(p=!0,a(x,_))},550)}}else f();if(l.size===2){let[x,_]=[...l.values()];h={d:Math.hypot(x.x-_.x,x.y-_.y),zoom:r.zoom},c=null}n&&n(g)}),e.addEventListener("pointermove",g=>{if(!l.has(g.pointerId))return;if(l.set(g.pointerId,{x:g.clientX,y:g.clientY}),l.size===2&&h){let[y,R]=[...l.values()],w=Math.hypot(y.x-R.x,y.y-R.y);r.zoom=Math.max(.45,Math.min(1.9,h.zoom*h.d/w));return}if(!c)return;let x=g.clientX-c.x,_=g.clientY-c.y;c.x=g.clientX,c.y=g.clientY,c.moved+=Math.abs(x)+Math.abs(_),c.moved>12&&f(),!p&&(r.group.rotation.y+=x*.006,r.rotVel=x*.35,r.tiltTarget=Math.max(-.3,Math.min(.75,r.tiltTarget+_*.003)))});let v=g=>{if(l.delete(g.pointerId),f(),p){c=null,l.size===0&&(p=!1);return}l.size<2&&(h=null),c&&l.size===0&&(performance.now()-c.t<350&&c.moved<10&&m(g.clientX,g.clientY),c=null)};e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v),e.addEventListener("wheel",g=>{g.preventDefault(),r.zoom=Math.max(.45,Math.min(1.9,r.zoom*(1+g.deltaY*.0012)))},{passive:!1});function m(g,x){let _=performance.now(),y=g/innerWidth*2-1,R=-(x/innerHeight)*2+1,w=r.pickPhoto(y,R);w>=0?(w===r.focusIdx?o?o(w):r.unfocus():r.focus(w),d=0):r.focusIdx<0&&s&&s(y,R)?d=0:r.focusIdx>=0?(r.unfocus(),d=0):_-d<320?(t&&t(),d=0):d=_,i&&i()}}var en=null;function Fm(){let r=document.getElementById("intro-layer");return r||(r=document.createElement("div"),r.id="intro-layer",document.body.appendChild(r)),r}function Oc(){en&&en.cancel()}function Va(){return!!en}function Fc(){let r=document.getElementById("greeting");r&&(r.classList.remove("reveal","reveal-fade"),r.classList.add("pre"))}function Nc(r){let e=document.getElementById("greeting");e&&(e.classList.remove("pre","reveal","reveal-fade"),e.offsetWidth,e.classList.add(r.titleAnim?"reveal":"reveal-fade"))}async function od(r,e,t={}){en&&en.cancel();let i=e.intro||"comet",n=Math.max(.3,e.introSpeed||1),s=!1,o=new Set,a=Fm();a.innerHTML="",a.className="";let l=p=>new Promise(f=>{if(s)return f();let v=setTimeout(()=>{o.delete(v),f()},p/n*1e3);o.add(v),o.add({res:f})}),c={cancel(){if(!s){s=!0;for(let p of o)p.res?p.res():clearTimeout(p);o.clear()}}};en=c,r.endIntro(),r.setState("tree"),Fc(),r.group.visible=!0;let h=(p,f)=>{let v=document.createElement("div");return v.className="intro-text "+(f||""),v.innerHTML=p,a.appendChild(v),requestAnimationFrame(()=>v.classList.add("in")),v},d=p=>String(p).replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f]),u=async(p,f=0)=>{r.release(p/n),await l(p+f)};try{if(i==="none"){Nc({...e,titleAnim:!1});return}if(r.beginIntro(i),i==="comet")r.starAppear=0,await l(.5),setTimeout(()=>!s&&r.starPop(),600/n),await u(4.6,-.6),s||r.sweepRing(),await l(.9);else if(i==="grow")r.starAppear=1,r.starDrop=22,await l(.3),s||await r.dropStar(1.3/n),s||r.firework(0,r.baseY+r.H+.2+r.group.position.y,0,e.star),await u(4.4,-.5),s||r.sweepRing(),await l(.8);else if(i==="countdown"){r.starAppear=0,r.rotScale=.3,a.className="dim";for(let p of[3,2,1]){if(s)break;let f=h(String(p),"count");await l(1),f.classList.add("out"),setTimeout(()=>f.remove(),600)}a.className="",r.rotScale=1,setTimeout(()=>!s&&r.starPop(),900/n),r.release(1.6/n),await l(1.1),s||r.fireworksShow(7,.32/n),await l(1.2)}else if(i==="heart"){r.starAppear=0,r.rotScale=0;let p=e.toName?d(e.toName):"For You",f=h(`<span class="heart-to">${p}</span>`,"heart");await l(3.4),f.classList.add("out"),r.rotScale=1,setTimeout(()=>!s&&r.starPop(),1800/n),await u(3.2,-.4),setTimeout(()=>f.remove(),800)}else r.starAppear=0,await l(.4),setTimeout(()=>!s&&r.starPop(),1500/n),await u(2.8,-.3);Nc(e);for(let p=0;p<60&&r.mix>.001&&!s;p++)await l(.1*n)}finally{s&&(a.innerHTML="",a.className="",Nc({...e,titleAnim:!1})),r.endIntro(),r.rotScale=1,en===c&&(en=null),t.onFinish&&t.onFinish()}}var ci=null,Wa=null,Bc=new Set;function ld(r){Wa=r}function Hc(r){return Bc.add(r),()=>Bc.delete(r)}var zc=()=>Bc.forEach(r=>{try{r(ci?ci.key:null)}catch{}});function Xa(r,e=r){if(Mr(),!r)return Promise.resolve();let t=new Audio(r);return t.playsInline=!0,ci={a:t,key:e},Wa?.duck?.(!0),zc(),new Promise(i=>{let n=()=>{ci&&ci.a===t&&(ci=null,Wa?.duck?.(!1),zc()),i()};t.onended=n,t.onerror=n,t.play().catch(n)})}function Mr(){if(!ci)return;let{a:r}=ci;ci=null;try{r.pause()}catch{}Wa?.duck?.(!1),zc()}var ds=r=>!!ci&&(r==null||ci.key===r),us;function ja(){if(!us){let r=window.AudioContext||window.webkitAudioContext;if(!r)return null;us=new r}return us.state==="suspended"&&us.resume(),us}function Ui(r=880,e=.18,t=1.6){let i=ja();if(!i)return;let n=i.currentTime,s=i.createGain();s.gain.value=e,s.connect(i.destination),[[1,1],[2.76,.45],[5.4,.22],[8.93,.1]].forEach(([o,a])=>{let l=i.createOscillator(),c=i.createGain();l.type="sine",l.frequency.value=r*o,c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(a,n+.004),c.gain.exponentialRampToValueAtTime(5e-4,n+t/Math.sqrt(o)),l.connect(c),c.connect(s),l.start(n),l.stop(n+t+.1)})}function cd(r=1){let e=ja();if(!e)return;let t=e.currentTime,i=e.createOscillator(),n=e.createGain();i.type="triangle",i.frequency.setValueAtTime(260*r,t),i.frequency.exponentialRampToValueAtTime(620*r,t+.08),n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.22,t+.01),n.gain.exponentialRampToValueAtTime(1e-4,t+.22),i.connect(n),n.connect(e.destination),i.start(t),i.stop(t+.25),Ui(1046*r,.06,.9)}function wn(r=784){[0,4,7,12,16].forEach((e,t)=>setTimeout(()=>Ui(r*Math.pow(2,e/12),.1,1.8),t*70))}function hd(){let r=ja();if(!r)return;let e=r.currentTime,t=r.createOscillator(),i=r.createGain();t.type="sine",t.frequency.setValueAtTime(140,e),t.frequency.exponentialRampToValueAtTime(60,e+.15),i.gain.setValueAtTime(.25,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.2),t.connect(i),i.connect(r.destination),t.start(e),t.stop(e+.22)}var Ga;function ud(r=.5){let e=ja();if(!e)return;if(!Ga){Ga=e.createBuffer(1,e.sampleRate*.6,e.sampleRate);let s=Ga.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=Math.random()*2-1}let t=e.currentTime,i=e.createGain();i.gain.value=r,i.connect(e.destination);let n=(s,o,a,l,c,h=.9)=>{let d=e.createBufferSource();d.buffer=Ga;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=h,u.frequency.setValueAtTime(a,t+s),u.frequency.exponentialRampToValueAtTime(l,t+s+o);let p=e.createBiquadFilter();p.type="highpass",p.frequency.value=700;let f=e.createGain();f.gain.setValueAtTime(1e-4,t+s),f.gain.exponentialRampToValueAtTime(c,t+s+o*.35),f.gain.exponentialRampToValueAtTime(1e-4,t+s+o),d.connect(u),u.connect(p),p.connect(f),f.connect(i),d.start(t+s,Math.random()*.2,o+.05)};n(0,.28,1400,4200,.35),n(.05,.22,2600,6e3,.12,1.6);for(let s=0;s<5;s++)n(.03+Math.random()*.2,.025+Math.random()*.03,3e3+Math.random()*3e3,5e3+Math.random()*3e3,.08+Math.random()*.08,3);n(.27,.06,900,600,.12,1.2)}var Bm=r=>String(r).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),qa=Math.PI*2,kc=r=>r<0?0:r>1?1:r,Zt=class{constructor(e=180,t=12,i=0){this.k=e,this.c=t,this.x=i,this.v=0,this.target=i}step(e){let t=Math.ceil(e/.004166666666666667),i=e/t;for(let n=0;n<t;n++)this.v+=(this.k*(this.target-this.x)-this.c*this.v)*i,this.x+=this.v*i;return this.x}};function dd(r,e,t,i){i=Math.min(i,r/2-.01,e/2-.01,t/2-.01);let n=new Zi,s=-r/2+i,o=-e/2+i,a=r-2*i,l=e-2*i;n.moveTo(s,o),n.lineTo(s+a,o),n.lineTo(s+a,o+l),n.lineTo(s,o+l),n.lineTo(s,o);let c=new bn(n,{depth:t-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:5,curveSegments:4,steps:1});c.translate(0,0,-(t-2*i)/2);let h=c.attributes.position,d=c.attributes.normal,u=new Float32Array(h.count*2);for(let p=0;p<h.count;p++){let f=Math.abs(d.getX(p)),v=Math.abs(d.getY(p)),m=f>.6?h.getZ(p):h.getX(p),g=v>.6?h.getZ(p):h.getY(p);u[p*2]=m*.45+.5,u[p*2+1]=g*.45+.5}return c.setAttribute("uv",new Ge(u,2)),c.computeVertexNormals(),c}function pd(r,e,t,i,n=s=>1){let s=[],o=[],a=[],l=[],c=new S,h=new S,d=new S;for(let p=0;p<=t;p++){let f=p/t,v=r.getPointAt(f);r.getTangentAt(f,c),i(f,h,v,c),h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(c,h).normalize();let m=e*n(f)/2;if(s.push(v.x-h.x*m,v.y-h.y*m,v.z-h.z*m,v.x+h.x*m,v.y+h.y*m,v.z+h.z*m),o.push(d.x,d.y,d.z,d.x,d.y,d.z),a.push(0,f,1,f),p<t){let g=p*2;l.push(g,g+1,g+2,g+1,g+3,g+2)}}let u=new Xe;return u.setAttribute("position",new Ee(s,3)),u.setAttribute("normal",new Ee(o,3)),u.setAttribute("uv",new Ee(a,2)),u.setIndex(l),u}function zm(r,e,t){let i=document.createElement("canvas");i.width=i.height=512;let n=i.getContext("2d");n.fillStyle=r,n.fillRect(0,0,512,512);for(let a=0;a<5e3;a++)n.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.04})`,n.fillRect(Math.random()*512,Math.random()*512,2,2);n.fillStyle=e,n.strokeStyle=e;let s=(a,l,c)=>{n.beginPath();for(let h=0;h<10;h++){let d=h%2?c*.42:c,u=-Math.PI/2+h*Math.PI/5;n.lineTo(a+Math.cos(u)*d,l+Math.sin(u)*d)}n.closePath(),n.fill()};if(n.globalAlpha=.85,t==="stars")for(let a=0;a<8;a++)for(let l=0;l<8;l++)s(l*64+a%2*32+16,a*64+32,9+(l*7+a*3)%3*2);else if(t==="dots")for(let a=0;a<10;a++)for(let l=0;l<10;l++)n.beginPath(),n.arc(l*51.2+a%2*25.6,a*51.2+25,8,0,qa),n.fill();else if(t==="stripes"){n.lineWidth=22;for(let a=-512;a<1024;a+=72)n.beginPath(),n.moveTo(a,0),n.lineTo(a+512,512),n.stroke()}else if(t==="snow"){n.lineWidth=3,n.lineCap="round";for(let a=0;a<18;a++){let l=a*137%512,c=a*211%512,h=14+a%3*6;for(let d=0;d<6;d++){let u=d*Math.PI/3;n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),n.stroke(),n.beginPath(),n.moveTo(l+Math.cos(u)*h*.6,c+Math.sin(u)*h*.6),n.lineTo(l+Math.cos(u+.5)*h*.85,c+Math.sin(u+.5)*h*.85),n.stroke()}}}n.globalAlpha=1;let o=new Ct(i);return o.colorSpace=rt,o.wrapS=o.wrapT=vn,o.anisotropy=8,o}function Hm(){let r=document.createElement("canvas");r.width=64,r.height=4;let e=r.getContext("2d"),t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"#bbb"),t.addColorStop(.08,"#fff"),t.addColorStop(.5,"#eee"),t.addColorStop(.92,"#fff"),t.addColorStop(1,"#bbb"),e.fillStyle=t,e.fillRect(0,0,64,4);let i=new Ct(r);return i.colorSpace=rt,i}function km(r,e){let t=document.createElement("canvas");t.width=360,t.height=220;let i=t.getContext("2d");i.fillStyle="#fbf4e4",i.beginPath(),i.moveTo(60,10),i.lineTo(350,10),i.lineTo(350,210),i.lineTo(60,210),i.lineTo(10,110),i.closePath(),i.fill(),i.strokeStyle="rgba(160,120,70,.5)",i.lineWidth=3,i.setLineDash([8,6]),i.beginPath(),i.moveTo(66,22),i.lineTo(338,22),i.lineTo(338,198),i.lineTo(66,198),i.lineTo(24,110),i.closePath(),i.stroke(),i.setLineDash([]),i.fillStyle="#c9b89a",i.beginPath(),i.arc(46,110,10,0,qa),i.fill(),i.fillStyle="#5a2a1a",i.textAlign="center",i.textBaseline="middle";let n=(o,a,l)=>{let c=a;do i.font=`${c}px 'Dancing Script', 'Kaiti SC', 'STKaiti', 'KaiTi', cursive`,c-=2;while(i.measureText(o).width>250&&c>14);i.fillText(o,205,l)};n(`To ${r}`,54,e?90:110),e&&(i.globalAlpha=.7,n(`From ${e}`,34,155),i.globalAlpha=1);let s=new Ct(t);return s.colorSpace=rt,s}function Vc(){let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Ct(r)}function Vm(){let r=document.createElement("canvas");r.width=64,r.height=256;let e=r.getContext("2d"),t=e.createLinearGradient(0,256,0,0);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,256),e.globalCompositeOperation="destination-in";let i=e.createLinearGradient(0,0,64,0);return i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(.5,"rgba(0,0,0,1)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,64,256),new Ct(r)}var fd={cube:[2,1.7,2],tall:[1.6,2.3,1.6],wide:[2.6,1.25,1.9]};function Gc(r,e={}){return new Promise(t=>{let i=Math.max(1,Math.round(r.giftTaps||1)),n=0,s=document.createElement("div");s.id="gift",s.style.setProperty("--rib",r.giftRibbon);let o=r.toName?`${Bm(r.toName)}\uFF0C`:"";s.innerHTML=`
      <div class="gift-sky"></div>
      <canvas class="gift-canvas" aria-label="\u793C\u7269\u76D2\uFF0C\u8F7B\u70B9\u62C6\u5F00" role="button" tabindex="0"></canvas>
      <div class="gift-head">
        <p class="gift-kicker">Merry Christmas</p>
        <h2>${o}\u4F60\u6709\u4E00\u4EFD\u5723\u8BDE\u793C\u7269</h2>
      </div>
      <p class="gift-hint">\u8F7B\u70B9\u793C\u7269\u62C6\u5F00${i>1?` \xB7 \u8FD8\u8981 <b>${i}</b> \u4E0B`:""}</p>
      <div class="gift-flash"></div>
      ${e.preview?'<button class="gift-skip">\u8DF3\u8FC7\u9884\u89C8</button>':""}`,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("show"));let a=s.querySelector(".gift-canvas"),l=s.querySelector(".gift-hint"),c;try{c=new hr({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{a.onclick=()=>{e.onFirstTap?.(),s.classList.add("gone"),setTimeout(()=>s.remove(),900),t()};return}c.setPixelRatio(Math.min(2,devicePixelRatio||1)),c.outputColorSpace=rt,c.toneMapping=Ta,c.toneMappingExposure=.9;let h=new Ri,d=new yt(32,1,.1,100),u=new Yi(c);h.environment=u.fromScene(new yr,.03).texture,u.dispose(),h.add(new _a(16773597,2232344,.6));let p=new os(16773336,2.2);p.position.set(3,6,5),h.add(p);let f=new os(10470655,1.4);f.position.set(-5,3,-4),h.add(f);let v=new Ji(new ae(r.giftRibbon),0,8,1.5);h.add(v);let[m,g,x]=fd[r.giftShape]||fd.cube,_=.34,y=.07,R=new ae(r.giftColor),w=new ae(r.giftRibbon),A="#"+w.clone().lerp(new ae("#ffffff"),.25).getHexString(),O=zm("#"+R.getHexString(),A,r.giftPattern||"stars"),z=new as({map:O,color:13684944,roughness:.62,metalness:0,sheen:.5,sheenColor:R.clone().lerp(new ae("#fff"),.35),sheenRoughness:.6,clearcoat:.2,clearcoatRoughness:.5,envMapIntensity:.55}),V=Hm(),P=new as({color:w,map:V,roughness:.3,metalness:.55,sheen:1,sheenColor:w,sheenRoughness:.35,clearcoat:.5,envMapIntensity:.9,side:$i}),I=new ot;h.add(I);let F=new ot;I.add(F);let B=new we(dd(m,g,x,.09),z);B.position.y=g/2,F.add(B);let X=new we(new Et(.34,g+.01,x+.014),P);X.position.y=g/2;let K=new we(new Et(m+.014,g+.01,.34),P);K.position.y=g/2,F.add(X,K);let te=new wt({color:w.clone().lerp(new ae("#fff"),.5),transparent:!0,opacity:0,blending:Nt,depthWrite:!1}),ee=new we(new Et(m+.05,.06,x+.05),te);ee.position.y=g-.02,F.add(ee);let le=new ot;le.position.y=g-.05,F.add(le);let _e=new we(dd(m+y*2,_,x+y*2,.07),z);_e.position.y=_/2;let ne=new we(new Et(.34,_+.012,x+y*2+.014),P);ne.position.y=_/2;let se=new we(new Et(m+y*2+.014,_+.012,.34),P);se.position.y=_/2,le.add(_e,ne,se);let he=new ot;he.position.y=_+.02,le.add(he);let ce=Math.min(m,x)*.5,oe=(j,G,$,pe)=>{let ye=[[0,0,0],[.25,.12,0],[.62,.34,0],[.98,.36,0],[1.08,.18,0],[.9,.02,0],[.5,.02,0],[.12,.01,0],[0,0,0]].map(([ve,Ce,Qe])=>new S(ve*j,Ce*G,Qe)),Se=new pr(ye,!1,"catmullrom",.5),be=pd(Se,.3,60,(ve,Ce)=>Ce.set(0,Math.sin(ve*qa)*.15,1),ve=>.75+.35*Math.sin(ve*Math.PI)),ge=new we(be,P);return ge.rotation.set(0,$,pe),ge};he.add(oe(ce,ce,.35,.18),oe(ce,ce,Math.PI+.35,.18),oe(ce*.78,ce*.85,Math.PI/2+.35,.28),oe(ce*.78,ce*.85,-Math.PI/2+.35,.28));let b=j=>{let G=(m/2+y)*.95,$=[[0,0,0],[.25,-.01,.18],[.55,-.02,.36],[G*.8,-.03,.5],[G*1.02,-.22,.56],[G*1.08,-.6,.6]].map(([Se,be,ge])=>new S(Se*j,be,ge)),pe=new pr($);return new we(pd(pe,.26,40,(Se,be,ge,ve)=>be.set(0,1,0).cross(ve),Se=>1-Se*.15),P)};he.add(b(1),b(-1));let M=new we(new Tn(.17,24,16),P);M.scale.set(1,.75,1.1),M.position.y=.05,he.add(M);let D=null;if(r.toName||r.fromName){D=new ot,D.position.set(m*.28,_*.5,x/2+y+.02);let j=new we(new zt(.9,.55),new ut({map:km(r.toName||"\u4F60",r.fromName),roughness:.8,transparent:!0,side:$i}));j.position.set(.05,-.55,.02),j.rotation.z=-.12;let G=new we(new oi(.008,.008,.32,6),new ut({color:w}));G.position.set(0,-.14,.02),D.add(j,G),le.add(D)}let N=new wt({map:Vc(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),C=new we(new zt(1,1),N);C.rotation.x=-Math.PI/2,C.position.y=.005,h.add(C);let L=new ot;L.position.y=g;let T=new wt({map:Vm(),color:w.clone().lerp(new ae("#fff"),.5),transparent:!0,opacity:0,blending:Nt,depthWrite:!1,side:$i});for(let j=0;j<14;j++){let G=new we(new zt(.5+Math.random()*.4,7),T);G.geometry.translate(0,3.5,0),G.rotation.set((Math.random()-.5)*.9,j/14*Math.PI,(Math.random()-.5)*.9),L.add(G)}L.scale.setScalar(.001),F.add(L);let U=new yn({map:Vc(),color:w.clone().lerp(new ae("#fff"),.6),transparent:!0,opacity:0,blending:Nt,depthWrite:!1}),H=new ur(U);H.position.y=g,F.add(H);let Y=900,k=new Float32Array(Y*3),Z=new Float32Array(Y*3),Q=new Float32Array(Y),ie=new Float32Array(Y*3),ue=new Xe;ue.setAttribute("position",new Ge(k,3)),ue.setAttribute("color",new Ge(ie,3));let de=new es({size:.12,map:Vc(),vertexColors:!0,transparent:!0,blending:Nt,depthWrite:!1}),me=new Ci(ue,de);me.frustumCulled=!1,h.add(me);let Me=0,Ae=w.clone().lerp(new ae("#fff"),.3),De=new ae("#ffffff"),Te=R.clone().lerp(new ae("#fff"),.4),Fe=(j,G,$,pe,ye)=>{for(let Se=0;Se<j;Se++){let be=Me;Me=(Me+1)%Y;let ge=Math.random()*qa,ve=Math.random()*2-1,Ce=Math.sqrt(1-ve*ve);k[be*3]=G.x+Math.cos(ge)*$*Math.random(),k[be*3+1]=G.y+Math.random()*.2,k[be*3+2]=G.z+Math.sin(ge)*$*Math.random();let Qe=ye*(.4+Math.random()*.8);Z[be*3]=Math.cos(ge)*Ce*Qe,Z[be*3+1]=pe*(.5+Math.random())+ve*Qe*.4,Z[be*3+2]=Math.sin(ge)*Ce*Qe,Q[be]=1+Math.random()*1.2;let Ye=[Ae,De,Te][Math.floor(Math.random()*3)];ie[be*3]=Ye.r,ie[be*3+1]=Ye.g,ie[be*3+2]=Ye.b}},Ue=new Zt(260,9),je=new Zt(320,9),xe=new Zt(200,7),Re=new Zt(160,5),ze=new Zt(160,5),Mt=new Zt(60,2.2),Xt=new Zt(90,11),ct=new Zt(90,11),at=new Zt(40,9,-.55),Ft=new Zt(30,10),W=0,xt=0,Rn=0,$e=0,vi=!1,Ht=!1,Jt=0,nn=0,Ni=0,Cn=-28,Pn=()=>{let j=s.clientWidth||innerWidth,G=s.clientHeight||innerHeight;c.setSize(j,G,!1),d.aspect=j/G;let $=Math.max(m,x)*.95,pe=Math.tan(Pi.degToRad(d.fov/2)),ye=Math.max($/(pe*d.aspect),(g+1.2)/pe*.72);d.position.set(0,ye*.32,ye),d.lookAt(0,g*.62,0),d.updateProjectionMatrix(),br=d.position.clone()},br;Pn(),addEventListener("resize",Pn);let St=null,Tr=j=>{let G=a.getBoundingClientRect();return{x:(j.clientX-G.left)/G.width*2-1,y:-((j.clientY-G.top)/G.height)*2+1}};a.addEventListener("pointerdown",j=>{Ht||(St={x:j.clientX,y:j.clientY,moved:0,t:performance.now()},vi=!0,Ue.target=-.16-$e*.06,xe.v+=(Math.random()-.5)*2,a.setPointerCapture?.(j.pointerId))}),a.addEventListener("pointermove",j=>{let G=Tr(j);if(!St){Xt.target=-G.y*.12,ct.target=-G.x*.1;return}let $=j.clientX-St.x;St.moved+=Math.abs(j.movementX||0)+Math.abs(j.movementY||0),Math.abs($)>6&&(Rn=$*.012,at.x+=(j.movementX||0)*.012,at.target=at.x)});let ps=()=>{if(!St)return;let j=St.moved<14;St=null,vi=!1,Ue.target=0,j?wr():Ue.v+=2};a.addEventListener("pointerup",ps),a.addEventListener("pointercancel",()=>{St=null,vi=!1,Ue.target=0}),a.addEventListener("pointerleave",()=>{Xt.target=0,ct.target=0}),a.addEventListener("keydown",j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),wr())});function wr(){if(Ht)return;n===0&&e.onFirstTap&&e.onFirstTap(),n++,$e=n/i,nn=0;let j=n>=i;if(Ue.v+=7+$e*4,xt=4.2+$e*2.2,je.v+=3.5+$e*3,xe.v+=(n%2?1:-1)*(5+$e*6),Re.v+=(Math.random()-.5)*14,ze.v+=(n%2?1:-1)*12,Mt.v+=(Math.random()<.5?-1:1)*6,ct.v+=(n%2?1:-1)*3.5,at.v+=(n%2?1:-1)*2.5,Ft.target=$e*.85,Fe(30+n*14,new S(0,g*.7,0),Math.max(m,x)*.7,2.5,3+$e*2),cd(1+n*.12),navigator.vibrate)try{navigator.vibrate(j?[20,30,40]:15)}catch{}l.classList.remove("bump"),l.offsetWidth,l.classList.add("bump");let G=i-n;j?In():l.innerHTML=G===1?"\u6700\u540E\u4E00\u4E0B\uFF01":`\u8FD8\u8981 <b>${G}</b> \u4E0B`}function In(){Ht=!0,Jt=0,l.innerHTML="&nbsp;",s.classList.add("opening")}let Er=!1,rn=()=>{Er||(Er=!0,s.classList.add("gone"),t(),setTimeout(()=>{cancelAnimationFrame(E),removeEventListener("resize",Pn),h.traverse(j=>{j.geometry?.dispose(),j.material&&(j.material.map?.dispose(),j.material.dispose())}),c.dispose(),c.forceContextLoss?.(),s.remove()},950))},Ar=s.querySelector(".gift-skip");Ar&&(Ar.onclick=j=>{j.stopPropagation(),Ht||(Ht=!0,rn())});let Rr=performance.now(),E,q=new S;function J(j){let G=(j-Rr)/1e3,$=Math.min(.033,G);Rr=j,Ni+=$,nn+=$,(!Ht||Jt<.25)&&(xt+=Cn*$,W+=xt*$,W<0&&(xt<-2.5&&(Ue.v+=xt*.55,je.v+=xt*-.25,Re.v+=xt*.6,xt<-4&&hd()),W=0,xt=Math.abs(xt)>2.5?-xt*.28:0));let pe=Math.sin(Ni*2.1)*.012;!Ht&&!vi&&nn>3.2&&W===0&&(nn=0,xt=2.4,Ue.v+=4,je.v+=2,ze.v+=6,Mt.v+=3),Ue.step($),je.step($),xe.step($),Re.step($),ze.step($),Mt.step($),Xt.step($),ct.step($),at.step($),Ft.step($),St||(Rn*=Math.pow(.05,$),at.target+=Rn*$*8),Ht||(at.target+=$*.12);let ye=Math.max(-.45,Math.min(.5,Ue.x+pe));F.scale.set(1-ye*.55,1+ye,1-ye*.55);let Se=vi?.01+$e*.025:0;I.position.set((Math.random()-.5)*Se,W+Math.sin(Ni*1.3)*.03,(Math.random()-.5)*Se),I.rotation.set(Xt.x,at.x,ct.x*.35+(vi?(Math.random()-.5)*Se*3:0)),le.position.y=g-.05+Math.max(-.02,je.x*.12),le.rotation.z=xe.x*.03,le.rotation.x=xe.x*.015,he.rotation.x=Re.x*.04,he.rotation.z=ze.x*.04,he.scale.setScalar(1+Math.max(-.2,-Ue.x*.15)),D&&(D.rotation.z=Math.sin(Ni*1.4)*.08+Mt.x*.06);let be=kc(Ft.x)*(.75+.25*Math.sin(Ni*9));if(te.opacity=be,v.position.set(0,g+.2+W,0),v.intensity=be*6,C.scale.set(Math.max(m,x)*1.9*(1-W*.12),Math.max(m,x)*1.9*(1-W*.12),1),N.opacity=.55/(1+W*.6),Ht)if(Jt+=Math.min(.1,G),Jt<.28)Ue.target=-.3,Ft.target=1.2,I.position.x+=(Math.random()-.5)*.05;else{if(!le.userData.flying&&(le.userData.flying=!0,le.userData.v=new S(-1.2,10.5,2.2),le.userData.w=new S(-3.2,1.5,2.6),Ue.target=0,Ue.v+=12,Fe(420,new S(0,g,0),Math.min(m,x)*.4,9,2.6),wn(784),setTimeout(()=>Ui(1568,.1,2.2),260),setTimeout(()=>s.classList.add("flash"),650),navigator.vibrate))try{navigator.vibrate([30,40,60])}catch{}let ge=le.userData;ge.v.y+=Cn*.55*$,le.position.addScaledVector(ge.v,$),le.rotation.x+=ge.w.x*$,le.rotation.y+=ge.w.y*$,le.rotation.z+=ge.w.z*$;let ve=kc((Jt-.28)/.9);L.scale.setScalar(.001+ve*1.3),L.rotation.y+=$*.8,T.opacity=Math.min(1,ve*2)*(1-kc((Jt-1.3)/.6)),H.scale.setScalar(1+ve*ve*22),U.opacity=Math.min(1,ve*1.6),Jt<1.1&&Fe(8,new S(0,g,0),Math.min(m,x)*.3,7,1.5),q.copy(br).lerp(new S(0,g+1.5,3),ve*ve*.55),d.position.copy(q),d.lookAt(0,g*.62+ve*1.2,0),Jt>1.35&&rn()}for(let ge=0;ge<Y;ge++){if(Q[ge]<=0){k[ge*3+1]=-999;continue}Q[ge]-=$,Z[ge*3+1]-=3.2*$;let ve=Math.pow(.35,$);Z[ge*3]*=ve,Z[ge*3+2]*=ve,k[ge*3]+=Z[ge*3]*$,k[ge*3+1]+=Z[ge*3+1]*$,k[ge*3+2]+=Z[ge*3+2]*$}!Ht&&Math.random()<$*(6+$e*25)&&Fe(1,new S(0,g*.4,0),Math.max(m,x)*.9,.6,.6),ue.attributes.position.needsUpdate=!0,ue.attributes.color.needsUpdate=!0,c.render(h,d),E=requestAnimationFrame(J)}E=requestAnimationFrame(J)})}var Wc=r=>String(r??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Gm={flip:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',voice:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',prev:'<path d="m15 18-6-6 6-6"/>',next:'<path d="m9 18 6-6-6-6"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>'},En=r=>`<svg viewBox="0 0 24 24">${Gm[r]}</svg>`;function md(r){let{scene:e,cfg:t}=r,i=document.body,n=document.getElementById("counter");n||(n=document.createElement("div"),n.id="counter",n.innerHTML='<span class="c-label"></span><span class="c-main"><b class="c-num"></b><span class="c-unit"></span></span><span class="c-clock"></span>',(document.getElementById("greeting")||i).appendChild(n));let s="";function o(){if(!t.counterOn||!t.counterDate)return null;let P=new Date(`${t.counterDate}T${t.counterTime||"00:00"}:00`);if(isNaN(P))return null;let I=new Date,F=P>I,B=F?I:P,X=F?P:I,K=X-B,te=Math.floor(K/864e5),ee=K-te*864e5,le=Math.floor(ee/36e5),_e=Math.floor(ee/6e4)%60,ne=Math.floor(ee/1e3)%60,se=ce=>String(ce).padStart(2,"0");if(t.counterStyle==="ymd"){let ce=X.getFullYear()-B.getFullYear(),oe=X.getMonth()-B.getMonth(),b=X.getDate()-B.getDate();b<0&&(oe--,b+=new Date(X.getFullYear(),X.getMonth(),0).getDate()),oe<0&&(ce--,oe+=12);let M=[];return ce&&M.push(`<b class="c-num">${ce}</b><span class="c-unit">\u5E74</span>`),(ce||oe)&&M.push(`<b class="c-num">${oe}</b><span class="c-unit">\u4E2A\u6708</span>`),M.push(`<b class="c-num">${b}</b><span class="c-unit">\u5929</span>`),{html:M.join(""),clock:"",future:F}}return{num:te.toLocaleString("en-US"),unit:t.counterUnit||"\u5929",future:F,clock:t.counterStyle==="full"?`${se(le)} \u65F6 ${se(_e)} \u5206 ${se(ne)} \u79D2`:""}}function a(){let P=o();if(n.classList.toggle("on",!!P),!P)return;n.querySelector(".c-label").textContent=t.counterLabel||"";let I=n.querySelector(".c-main");if(P.html)I.innerHTML!==P.html&&(I.innerHTML=P.html);else{(!I.querySelector(".c-num")||I.children.length!==2)&&(I.innerHTML='<b class="c-num"></b><span class="c-unit"></span>');let F=I.querySelector(".c-num");F.textContent!==P.num&&(F.textContent=P.num,s&&(F.classList.remove("tick"),F.offsetWidth,F.classList.add("tick")),s=P.num),I.querySelector(".c-unit").textContent=P.unit}n.querySelector(".c-clock").textContent=P.clock}a(),setInterval(a,1e3);let l=document.createElement("div");l.id="photo-hud",l.innerHTML=`
    <button data-h="prev" title="\u4E0A\u4E00\u5F20">${En("prev")}</button>
    <button data-h="flip" class="pill">${En("flip")}<span>\u7FFB\u9762</span></button>
    <button data-h="voice" class="pill voice">${En("voice")}<span>\u542C\u8BED\u97F3</span></button>
    <button data-h="next" title="\u4E0B\u4E00\u5F20">${En("next")}</button>
    <button data-h="close" title="\u6536\u8D77">${En("close")}</button>`,i.appendChild(l);let c=l.querySelector("[data-h=voice]"),h;async function d(P){let I=e.photos[P];if(!I||!I.hasVoice)return;let F=await r.getVoice("photo:"+I.id);F&&e.focusIdx===P&&Xa(F,"photo:"+I.id)}function u(){let P=e.focusIdx,I=e.photos[P];if(l.classList.toggle("on",!!I),!I)return;l.querySelector("[data-h=flip] span").textContent=I.flipTarget?"\u7FFB\u56DE\u6B63\u9762":I.hasBack?"\u770B\u80CC\u9762":"\u7FFB\u9762",l.querySelector("[data-h=flip]").classList.toggle("has",I.hasBack&&!I.flipTarget),c.hidden=!I.hasVoice,c.classList.toggle("playing",ds("photo:"+I.id));let F=e.photos.length>1;l.querySelector("[data-h=prev]").hidden=l.querySelector("[data-h=next]").hidden=!F}Hc(u);let p=e.onFocusChange;e.onFocusChange=P=>{p&&p(P),clearTimeout(h),Mr(),u(),P>=0&&e.photos[P]&&e.photos[P].hasVoice&&(h=setTimeout(()=>d(P),650)),r.onChange&&r.onChange()},l.addEventListener("click",P=>{let I=P.target.closest("button");if(!I)return;let F=e.focusIdx;switch(I.dataset.h){case"flip":f();break;case"voice":{let B=e.photos[F];B&&ds("photo:"+B.id)?Mr():d(F);break}case"prev":e.focus(F-1);break;case"next":e.focus(F+1);break;case"close":e.unfocus();break}u(),r.onChange&&r.onChange()});function f(){let P=e.flipFocused(),I=e.photos[e.focusIdx];ud(.55),P&&I&&!I.hasBack&&!I.toldEmpty&&(I.toldEmpty=!0),u()}function v(P,I){let F=document.createElement("div");F.className="modal egg-modal "+P,F.innerHTML=I,i.appendChild(F),requestAnimationFrame(()=>requestAnimationFrame(()=>F.classList.add("show")));let B=()=>{Mr(),F.classList.remove("show"),setTimeout(()=>F.remove(),400)};return F.addEventListener("click",X=>{(X.target===F||X.target.closest("[data-x]"))&&B()}),{m:F,close:B}}async function m({title:P,text:I,voiceKey:F,seal:B="\u2661"}){let X=F?await r.getVoice(F):null,{m:K}=v("note",`
      <div class="env-wrap">
        <div class="env">
          <div class="env-back"></div>
          <div class="env-paper">
            <p class="np-title">${Wc(P)}</p>
            ${I?`<p class="np-text">${Wc(I)}</p>`:""}
            ${X?`<button class="np-voice">${En("voice")}<span>\u542C ta \u8BF4</span></button>`:""}
          </div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
          <div class="env-seal">${B}</div>
        </div>
      </div>
      <button class="egg-x" data-x>${En("close")}</button>`),te=K.querySelector(".np-voice");if(te){let ee=F,_e=Hc(()=>te.classList.toggle("playing",ds(ee)));te.onclick=ne=>{ne.stopPropagation(),ds(ee)?Mr():Xa(X,ee)},setTimeout(()=>{K.isConnected&&Xa(X,ee)},1500),new MutationObserver(()=>{K.isConnected||_e()}).observe(i,{childList:!0})}setTimeout(()=>K.classList.add("opened"),450),wn(880)}function g(P,I){if(t.eggStar&&e.pickStar(P,I))return e.starBurst(),setTimeout(()=>m({title:"\u2728 \u4F60\u53D1\u73B0\u4E86\u661F\u661F\u7684\u79D8\u5BC6",text:t.eggStarText,voiceKey:r.hasVoice?.("star")?"star":null,seal:"\u2605"}),650),!0;let F=e.pickNote(P,I);if(F>=0){let B=z[F];return e.noteKick(F),B&&setTimeout(()=>m({title:B.title||"\u7ED9\u4F60\u7684\u5C0F\u7EB8\u6761",text:B.text,voiceKey:r.hasVoice?.("note:"+B.id)?"note:"+B.id:null}),380),!0}if(t.eggBells){let B=e.pickOrnament(P,I);if(B){e.ringOrnament(B);let X=[523,587,659,784,880,1046,1175,1318];if(Ui(X[B.index%X.length]*(B.kind==="gift"?.5:1),.16,1.8),navigator.vibrate)try{navigator.vibrate(8)}catch{}return!0}}return!1}function x(P,I){if(!t.eggHearts)return;let F=["#ff4d6d","#ff8fa3","#ffd36b","#ffffff","#ff6b9a",t.textColor];for(let B=0;B<26;B++){let X=document.createElement("i");X.className="heart-fly",X.textContent=Math.random()<.8?"\u2665":"\u2726",X.style.left=P+"px",X.style.top=I+"px",X.style.color=F[B%F.length],X.style.fontSize=14+Math.random()*26+"px",X.style.setProperty("--dx",(Math.random()-.5)*260+"px"),X.style.setProperty("--dy",-(140+Math.random()*320)+"px"),X.style.setProperty("--r",(Math.random()-.5)*80+"deg"),X.style.animationDelay=Math.random()*.25+"s",X.style.animationDuration=1.4+Math.random()*1.2+"s",i.appendChild(X),setTimeout(()=>X.remove(),3e3)}if(t.toName){let B=document.createElement("div");B.className="heart-name",B.textContent=`\u2661 ${t.toName} \u2661`,B.style.left=P+"px",B.style.top=I+"px",i.appendChild(B),setTimeout(()=>B.remove(),2400)}if(wn(1046),navigator.vibrate)try{navigator.vibrate([10,40,10])}catch{}}function _(){let{m:P,close:I}=v("wish",`
      <div class="card wish-card">
        <h2>\u{1F3EE} \u8BB8\u4E2A\u613F\u5427</h2>
        <p class="hint">\u5199\u4E0B\u4F60\u7684\u5FC3\u613F\uFF0C\u70B9\u4EAE\u4E00\u76CF\u706F\uFF0C\u8BA9\u5B83\u98DE\u5411\u661F\u7A7A</p>
        <textarea maxlength="60" placeholder="\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u5E0C\u671B\u2026\u2026"></textarea>
        <button class="btn primary block" data-go>\u70B9\u4EAE\u8BB8\u613F\u706F</button>
        <button class="btn ghost block" data-x>\u53D6\u6D88</button>
      </div>`),F=P.querySelector("textarea");setTimeout(()=>F.focus(),300),P.querySelector("[data-go]").onclick=()=>{let B=F.value.trim()||"\u613F\u671B";I(),y(B)}}function y(P){let I=document.createElement("div");I.className="lantern",I.innerHTML=`<div class="ln-body"><span>${Wc(P.slice(0,16))}</span></div><div class="ln-glow"></div>`,I.style.left=40+Math.random()*20+"%",i.appendChild(I);for(let F=0;F<6;F++){let B=document.createElement("div");B.className="lantern small",B.innerHTML='<div class="ln-body"></div><div class="ln-glow"></div>',B.style.left=8+Math.random()*84+"%",B.style.animationDelay=.6+Math.random()*2.5+"s",B.style.setProperty("--s",.35+Math.random()*.3),i.appendChild(B),setTimeout(()=>B.remove(),12e3)}setTimeout(()=>I.remove(),11e3),wn(659),setTimeout(()=>{e.fireworksShow(3,.4)},3800),t.eggWishReply&&setTimeout(()=>r.toast(t.eggWishReply,3600),4500)}function R(){let P=String(t.fortunes||"").split(`
`).map(I=>I.trim()).filter(Boolean);return P.length?P:rd}function w(){let P=R(),{m:I}=v("fortune",`
      <div class="fortune-wrap">
        <p class="fortune-tip">\u8F7B\u70B9\u7B7E\u7B52\uFF0C\u62BD\u4E00\u652F\u65B0\u5E74\u7B7E</p>
        <div class="fortune-card">
          <div class="fc-face fc-front"><div class="tube"><i></i><i></i><i></i><i></i><i></i></div><b>\u65B0\u5E74\u7B7E</b><small>\u70B9\u6211</small></div>
          <div class="fc-face fc-back"><small>\u2014 \u65B0\u5E74\u7B7E \u2014</small><p></p><span class="fc-stamp">\u5927\u5409</span></div>
        </div>
        <div class="fortune-btns"><button class="btn" data-again hidden>\u518D\u62BD\u4E00\u652F</button><button class="btn ghost" data-x>\u6536\u4E0B\u4E86</button></div>
      </div>`),F=I.querySelector(".fortune-card"),B=I.querySelector("[data-again]"),X=!1,K=()=>{X||(X=!0,F.classList.remove("flipped"),setTimeout(()=>{F.classList.add("shake"),Ui(660,.05,.4),setTimeout(()=>Ui(740,.05,.4),150),setTimeout(()=>Ui(830,.05,.4),300)},F.classList.contains("drawn")?500:0),setTimeout(()=>{F.querySelector(".fc-back p").textContent=P[Math.floor(Math.random()*P.length)],F.querySelector(".fc-stamp").textContent=["\u5927\u5409","\u4E0A\u4E0A\u7B7E","\u597D\u8FD0","\u5FC3\u60F3\u4E8B\u6210","\u5409"][Math.floor(Math.random()*5)],F.classList.remove("shake"),F.classList.add("flipped","drawn"),wn(784),B.hidden=!1,X=!1},F.classList.contains("drawn")?1400:900))};F.onclick=()=>{F.classList.contains("flipped")||K()},B.onclick=K}function A(){let P=[];return t.eggStar&&t.showStar&&P.push("\u70B9\u4E00\u70B9\u6811\u9876\u7684\u661F\u661F"),t.eggNotes&&(t.notes||[]).length&&P.push("\u6811\u4E0A\u6302\u7740\u5C0F\u4FE1\u5C01"),t.eggBells&&P.push("\u88C5\u9970\u7403\u4F1A\u54CD"),t.eggHearts&&P.push("\u957F\u6309\u5C4F\u5E55"),P}function O(){let P=A();P.length&&r.toast(`\u{1F381} \u6811\u4E0A\u85CF\u7740\u5F69\u86CB\uFF1A${P.join(" \xB7 ")}`,4200)}let z=[];function V(){a(),z=t.eggNotes?(t.notes||[]).filter(P=>P.text||r.hasVoice?.("note:"+P.id)):[],e.setNotes(z),u()}return V(),{onPick:g,onFocusedTap:()=>f(),onLongPress:x,openWish:_,openFortune:w,announce:O,refresh:V,syncHud:u,renderCounter:a}}var mv=new TextEncoder,gd=new TextDecoder;function Wm(r,e){let t=r.length,i=new Uint8Array(t+3&-4);i.set(r);let n=new Uint32Array(i.buffer),s=new Uint32Array(e.slice(0,16).buffer),o=s[0]|1,a=s[1]|0,l=s[2]|0,c=s[3]|0;for(let h=0;h<n.length;h++){let d=c,u=o;c=l,l=a,a=u,d^=d<<11,d^=d>>>8,o=d^u^u>>>19,n[h]^=o}return i.subarray(0,t)}var Ya=async r=>new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+r)).arrayBuffer());var Xm=r=>r.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((r.length+3)%4);async function vd(){let r=document.getElementById("xmas-data");if(r)return JSON.parse(r.textContent);let e=document.getElementById("xmas-enc");if(!e)throw new Error("\u6587\u4EF6\u91CC\u6CA1\u6709\u793C\u7269\u6570\u636E");let t=await Ya(e.textContent.trim());if(e.dataset.m==="x")return JSON.parse(gd.decode(Wm(t,await Ya(e.dataset.k))));let i=location.hash.replace(/^#(k=)?/,"");if(!i)throw new Error("NOKEY");if(!crypto.subtle)throw new Error("\u8BF7\u7528 https \u94FE\u63A5\u6253\u5F00");let n=await crypto.subtle.importKey("raw",await Ya(Xm(i)),"AES-GCM",!1,["decrypt"]),s;try{s=await crypto.subtle.decrypt({name:"AES-GCM",iv:await Ya(e.dataset.iv)},n,t)}catch{throw new Error("NOKEY")}return JSON.parse(gd.decode(s))}var jm=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#ff2442"/><text x="12" y="15.4" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff" font-family="-apple-system,'PingFang SC','Microsoft YaHei',sans-serif">\u5C0F\u7EA2\u4E66</text></svg>`,qm="M13.2 4.5v10.3a3.1 3.1 0 1 1-2.4-3",Ym="M13.2 4.5c.5 2.1 2 3.4 4.2 3.6",Xc=(r,e,t)=>`<g transform="translate(${r} ${e})" stroke="${t}"><path d="${qm}"/><path d="${Ym}"/></g>`,Zm=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#111"/><g fill="none" stroke-width="2.3" stroke-linecap="round">${Xc(-.7,-.7,"#25f4ee")}${Xc(.7,.7,"#fe2c55")}${Xc(0,0,"#fff")}</g></svg>`;function xd(r){let e=document.getElementById("wm");if(!(r.wmOn&&(r.wmName||r.wmXhs||r.wmDy))){e?.remove();return}if(e||(e=document.createElement("div"),e.id="wm",document.body.appendChild(e)),e.className="wm-"+(r.wmPos||"tl"),e.innerHTML=(r.wmXhs?jm:"")+(r.wmDy?Zm:""),r.wmName){let i=document.createElement("span");i.textContent=r.wmName,e.appendChild(i)}e.title=`${r.wmXhs?"\u5C0F\u7EA2\u4E66":""}${r.wmXhs&&r.wmDy?" / ":""}${r.wmDy?"\u6296\u97F3":""}${r.wmName?"\uFF1A"+r.wmName:""}`}var An;try{An=await vd()}catch(r){let e=document.getElementById("boot");throw e&&(e.innerHTML=r.message==="NOKEY"?'<div style="text-align:center;line-height:2;letter-spacing:.1em">\u{1F381}<br>\u94FE\u63A5\u4E0D\u5B8C\u6574\uFF0C\u6253\u4E0D\u5F00\u8FD9\u4EFD\u793C\u7269<br><small style="opacity:.6">\u8BF7\u590D\u5236\u5B8C\u6574\u7684\u94FE\u63A5\uFF08\u5305\u62EC # \u540E\u9762\u7684\u90E8\u5206\uFF09\u518D\u6253\u5F00</small></div>':`<div style="text-align:center;line-height:2">\u{1F381}<br>\u793C\u7269\u6253\u4E0D\u5F00\u4E86\uFF1A${String(r.message||r).replace(/</g,"&lt;")}</div>`),r}var We={...nd,...An.cfg};document.title=(We.toName?`\u9001\u7ED9${We.toName}\u7684\u5723\u8BDE\u793C\u7269`:"\u4E00\u4EFD\u5723\u8BDE\u793C\u7269")+" \u{1F381}";var Ot=r=>document.querySelector(r),Jm={toggle:'<path d="M12 2l3.5 6h-2l3.5 6h-2.5l3.5 6H6l3.5-6H7l3.5-6h-2z"/><path d="M12 20v2"/>',fireworks:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',letter:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',wish:'<path d="M8 4h8l2 5-2 9H8L6 9z"/><path d="M6 9h12M12 18v3M10 21h4"/>',fortune:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',gesture:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',replay:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'},Di=(r,e)=>`<button data-act="${r}" title="${e}"><svg viewBox="0 0 24 24">${Jm[r]}</svg><span>${e}</span></button>`,Za=!!(We.message||We.toName||We.fromName);document.body.insertAdjacentHTML("afterbegin",`
  <canvas id="scene" aria-label="3D \u5723\u8BDE\u6811"></canvas>
  <div id="vignette"></div>
  <header id="greeting" class="pos-${We.textPos} pre"><h1 id="title"></h1><p id="subtitle"></p></header>
  <div id="toast" role="status"></div>
  <div id="hand-cursor"></div>
  <div id="cam" class="hidden"><video id="video" playsinline muted></video><canvas id="cam-overlay"></canvas><div id="cam-label">\u7B49\u5F85\u624B\u52BF\u2026</div></div>
  <div id="letter" role="dialog" aria-label="\u4FE1"></div>
  <nav id="dock" aria-label="\u5DE5\u5177\u680F" style="opacity:0">
    ${Di("toggle","\u6563\u5F00")}${We.exportGestures?Di("gesture","\u624B\u52BF"):""}${Di("fireworks","\u70DF\u82B1")}${We.eggWish?Di("wish","\u8BB8\u613F"):""}${We.eggFortune?Di("fortune","\u62BD\u7B7E"):""}${Di("music","\u97F3\u4E50")}${Za?Di("letter","\u4FE1"):""}${Di("replay","\u91CD\u64AD")}${Di("fullscreen","\u5168\u5C4F")}
  </nav>`);xd(We);Ot("#title").textContent=We.title;Ot("#subtitle").textContent=We.subtitle;We.showText||(Ot("#greeting").style.display="none");var _d={"great-vibes":"'Great Vibes', cursive",dancing:"'Dancing Script', cursive",cinzel:"'Cinzel', serif",kai:"'Kaiti SC','STKaiti','KaiTi','\u6977\u4F53',serif",song:"'Songti SC','STSong','SimSun',serif",sans:"-apple-system,'PingFang SC','Microsoft YaHei',sans-serif"},Zc=_d[We.font]||_d["great-vibes"];document.documentElement.style.setProperty("--title-font",Zc);document.documentElement.style.setProperty("--accent",We.textColor);We.font==="cinzel"&&document.body.classList.add("font-cinzel");var tn=Ot("#letter");if(Za){let r=(t,i)=>{let n=document.createElement("p");return n.className=t,n.textContent=i,n};We.toName&&tn.append(r("to",`To ${We.toName}:`)),We.message&&tn.append(r("msg",We.message)),We.fromName&&tn.append(r("from",`\u2014\u2014 ${We.fromName}`));let e=document.createElement("button");e.className="x",e.textContent="\xD7",e.title="\u6536\u8D77",e.onclick=()=>tn.classList.remove("open"),tn.append(e)}var Ie=new Fa(Ot("#scene"),We);Ie.group.visible=!1;var mi=new Ba;mi.setVolume(We.musicVolume);ld(mi);var jc=new Map,Sd=r=>{if(r.startsWith("photo:")){let e=+r.slice(6);return(An.photos||[])[e]?.voice||null}return(An.voices||{})[r]||null},$m=r=>!!Sd(r);async function Km(r){if(jc.has(r))return jc.get(r);let e=Sd(r);if(!e)return null;let t=e;try{t=URL.createObjectURL(await(await fetch(e)).blob())}catch{}return jc.set(r,t),t}async function Qm(){if(An.music)try{mi.setCustom(await(await fetch(An.music)).blob()),mi.source="custom"}catch{}}async function eg(){let r=[],e=An.photos||[];for(let i=0;i<e.length;i++){let n=e[i],s=new Image;s.src=n.src;try{await s.decode()}catch{continue}let o={type:"none"};if(n.back&&n.back.type==="photo"){let a=new Image;a.src=n.back.src;try{await a.decode(),o={type:"photo",text:n.back.text||"",image:a}}catch{}}else n.back&&(o={type:n.back.type,text:n.back.text});r.push({image:s,caption:n.caption,id:String(i),back:o,voice:!!n.voice})}try{await document.fonts.load(`40px ${Zc}`)}catch{}let t=r.length?r:Array.from({length:6},(i,n)=>({image:Zu(n),caption:""}));Ie.setPhotoSources(t,Zc)}var yd;function Jc(r,e=1600){let t=Ot("#toast");t.textContent=r,t.classList.add("low","show"),clearTimeout(yd),yd=setTimeout(()=>t.classList.remove("show"),e)}var $c=r=>document.getElementById(r)?.textContent.trim();async function qc(r,e){let t=await fetch(`data:${e};base64,${$c(r)}`);return URL.createObjectURL(await t.blob())}var tg=!!$c("mp-model"),Kc=sd({scene:Ie,cfg:We,toast:r=>Jc(r),onChange:()=>gi(),doAction:r=>ig(r),assets:tg?async()=>{let r=await import(await qc("mp-bundle","text/javascript")),e={wasmLoaderPath:await qc("mp-loader","text/javascript"),wasmBinaryPath:await qc("mp-wasm","application/wasm")},t=new Uint8Array(await(await fetch(`data:application/octet-stream;base64,${$c("mp-model")}`)).arrayBuffer());return{vision:r,fileset:e,models:[{modelAssetBuffer:t}]}}:void 0}),Yc=Object.keys(Ha);function ig(r){if(Va()&&["tree","scatter","toggle","focus","next","prev"].includes(r)){Oc();return}switch(r){case"tree":Ie.setState("tree");break;case"scatter":Ie.setState("scatter");break;case"toggle":Ie.setState(Ie.state==="tree"?"scatter":"tree");break;case"focus":Ie.focus(Ie.focusIdx>=0?Ie.focusIdx+1:Ie.frontPhotoIndex());break;case"next":Ie.focus(Ie.focusIdx>=0?Ie.focusIdx+1:Ie.frontPhotoIndex());break;case"prev":Ie.focus(Ie.focusIdx>=0?Ie.focusIdx-1:Ie.frontPhotoIndex());break;case"music":mi.toggle();break;case"fireworks":Ie.fireworksShow(5,.3);break;case"theme":{let e=Yc[(Yc.indexOf(We.theme)+1)%Yc.length],{name:t,...i}=Ha[e];Object.assign(We,i,{theme:e}),Ie.buildBackground(),Ie.buildParticles(),Ie.buildOrnaments(),Ie.buildStar(),document.documentElement.style.setProperty("--accent",We.textColor),Jc(`\u4E3B\u9898\uFF1A${t}`);break}}gi()}function gi(){let r=Ot("[data-act=gesture]");r&&r.classList.toggle("on",Kc.running),Ot("[data-act=toggle] span").textContent=Ie.state==="scatter"||Ie.state==="focus"?"\u6210\u6811":"\u6563\u5F00",Ot("[data-act=music]").classList.toggle("on",mi.playing),Ot("#vignette").classList.toggle("on",Ie.focusIdx>=0)}function Qc(){if(Va()){Oc();return}Ie.setState(Ie.state==="tree"?"scatter":"tree"),gi()}Ot("#dock").addEventListener("click",r=>{let e=r.target.closest("button");if(e)switch(e.dataset.act){case"toggle":Qc();break;case"fireworks":Ie.fireworksShow(5,.3);break;case"music":mi.toggle(),gi();break;case"letter":tn.classList.toggle("open");break;case"wish":Sr.openWish();break;case"fortune":Sr.openFortune();break;case"gesture":Kc.toggle();break;case"replay":ng();break;case"fullscreen":{let t=document,i=t.documentElement;try{!t.fullscreenElement&&!t.webkitFullscreenElement?(i.requestFullscreen||i.webkitRequestFullscreen)?.call(i)?.catch?.(()=>{}):(t.exitFullscreen||t.webkitExitFullscreen)?.call(t)}catch{}break}}});var Sr=md({scene:Ie,cfg:We,getVoice:Km,hasVoice:$m,toast:(r,e=2600)=>Jc(r,e),onChange:()=>gi()});ad(Ie,Ot("#scene"),{onToggle:Qc,onChange:gi,onPick:(r,e)=>!Va()&&Sr.onPick(r,e),onFocusedTap:()=>Sr.onFocusedTap(),onLongPress:(r,e)=>Sr.onLongPress(r,e)});addEventListener("resize",()=>Ie.resize());addEventListener("keydown",r=>{r.target.matches&&r.target.matches("input, textarea, select")||(r.key===" "&&(r.preventDefault(),Qc()),r.key==="ArrowRight"&&Ie.focus(Ie.focusIdx>=0?Ie.focusIdx+1:Ie.frontPhotoIndex()),r.key==="ArrowLeft"&&Ie.focus(Ie.focusIdx>=0?Ie.focusIdx-1:Ie.frontPhotoIndex()),r.key==="Escape"&&Ie.unfocus(),gi())});var Ja=performance.now();function bd(r){let e=Math.min(.05,(r-Ja)/1e3);Ja=r,Kc.update(r,e),Ie.update(e),requestAnimationFrame(bd)}document.addEventListener("visibilitychange",()=>{Ja=performance.now()});async function Td(){Ot("#dock").style.opacity="0",tn.classList.remove("open"),await od(Ie,We),Ot("#dock").style.transition="opacity .8s",Ot("#dock").style.opacity="1",gi(),Za&&setTimeout(()=>tn.classList.add("open"),1500),Md||(Md=!0,setTimeout(()=>Sr.announce(),Za?5e3:2e3))}var Md=!1;async function ng(){Fc(),Ie.group.visible=!1,await Gc(We,{onFirstTap:()=>{}}),Td()}(async function(){if(await Promise.all([eg(),Qm()]),requestAnimationFrame(e=>{Ja=e,bd(e)}),document.getElementById("boot")?.remove(),We.giftEnabled)await Gc(We,{onFirstTap:()=>{We.musicOn&&(mi.play(),gi())}});else{let e=()=>{We.musicOn&&!mi.playing&&(mi.play(),gi()),removeEventListener("pointerdown",e)};addEventListener("pointerdown",e)}Td()})();
