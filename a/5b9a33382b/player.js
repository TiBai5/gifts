var Xl="170";var yh=0,Mh=1,pn=2,Ld=0;var Se=2;var Yi=100,yf=101,Mf=102;var _f=200,bf=201,wf=202,Sf=203,jl=204,Yl=205,Tf=206,Ef=207,Af=208,Rf=209,Cf=210,Pf=211,Lf=212,If=213,Df=214,Uf=0,Nf=1,Of=2,Ff=3,Bf=4,kf=5,Hf=6,zf=7;var Id=0,Dd=1,Ud=2,Nd=3,So=4;var Od=6,Fd=7;var Bd=300,Ds=301,Us=302,$l=303,Zl=304,To=306,li=1e3,Ur=1001,Kl=1002,Ln=1003,Vf=1004;var ca=1005;var ai=1006,cl=1007;var Ei=1008;var Ri=1009,kd=1010,Hd=1011,Nr=1012,_h=1013,Ki=1014,qn=1015,On=1016,bh=1017,wh=1018,Ns=1020,zd=35902,Vd=1021,Gd=1022,Xn=1023,Wd=1024,qd=1025,Or=1026,Os=1027,Sh=1028,Th=1029,Xd=1030,Eh=1031;var Ah=1033,qa=33776,Xa=33777,ja=33778,Ya=33779,Jl=35840,Ql=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,pc=37816,fc=37817,mc=37818,gc=37819,vc=37820,xc=37821,$a=36492,yc=36494,Mc=36495,jd=36283,_c=36284,bc=36285,wc=36286;var Za=2300,Sc=2301,hl=2302,gu=2400,vu=2401,xu=2402;var Rs="",pe="srgb",js="srgb-linear",Eo="linear",ae="srgb";var hs=7680;var Gf=512,Wf=513,qf=514,Xf=515,jf=516,Yf=517,$f=518,Zf=519,Tc=35044,Ys=35048;var yu="300 es",Fs=2e3,Ka=2001,Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let i=n.indexOf(e);i!==-1&&n.splice(i,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let e=this._listeners[t.type];if(e!==void 0){t.target=this;let n=e.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=1234567,Ps=Math.PI/180,Fr=180/Math.PI;function jn(){let s=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(je[255&s]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[255&t]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[63&e|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[255&n]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function Ec(s,t){return(s%t+t)%t}function Pr(s,t,e){return(1-e)*s+e*t}function Pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var Kn={DEG2RAD:Ps,RAD2DEG:Fr,generateUUID:jn,clamp:Ce,euclideanModulo:Ec,mapLinear:function(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)},inverseLerp:function(s,t,e){return s!==t?(e-s)/(t-s):0},lerp:Pr,damp:function(s,t,e,n){return Pr(s,t,1-Math.exp(-e*n))},pingpong:function(s,t=1){return t-Math.abs(Ec(s,2*t)-t)},smoothstep:function(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t))*s*(3-2*s)},smootherstep:function(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t))*s*s*(s*(6*s-15)+10)},randInt:function(s,t){return s+Math.floor(Math.random()*(t-s+1))},randFloat:function(s,t){return s+Math.random()*(t-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Mu=s);let t=Mu+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(s){return s*Ps},radToDeg:function(s){return s*Fr},isPowerOfTwo:function(s){return!(s&s-1)&&s!==0},ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:function(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))},setQuaternionFromProperEuler:function(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),f=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*f,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*f,a*c);break;case"ZYZ":s.set(l*f,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:le,denormalize:Pn},ut=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=i[0],m=i[3],v=i[6],x=i[1],y=i[4],M=i[7],_=i[2],b=i[5],T=i[8];return r[0]=o*g+a*x+l*_,r[3]=o*m+a*y+l*b,r[6]=o*v+a*M+l*T,r[1]=c*g+h*x+u*_,r[4]=c*m+h*y+u*b,r[7]=c*v+h*M+u*T,r[2]=d*g+p*x+f*_,r[5]=d*m+p*y+f*b,r[8]=d*v+p*M+f*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=e*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=u*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*l)*g,t[5]=(i*r-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ul.makeScale(t,e)),this}rotate(t){return this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ul=new qt;function Yd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ja(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kf(){let s=Ja("canvas");return s.style.display="block",s}var _u={};function Cr(s){s in _u||(_u[s]=!0,console.warn(s))}var te={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,t,e){return this.enabled!==!1&&t!==e&&t&&e&&(this.spaces[t].transfer===ae&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Eo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function oi(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Ls(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var bu=[.64,.33,.3,.6,.15,.06],wu=[.2126,.7152,.0722],Su=[.3127,.329],Tu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),us;te.define({[js]:{primaries:bu,whitePoint:Su,transfer:Eo,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:wu,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:bu,whitePoint:Su,transfer:ae,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:wu,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}});var Ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=Ja("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ja("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*oi(r[o]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*oi(e[n]/255)):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,Qa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(dl(i[o].image)):r.push(dl(i[o]))}else r=dl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function dl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ac.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qf=0,rn=class s extends Ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,a=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=jn(),this.name="",this.source=new Qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Ur:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Ur:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=Bd,rn.DEFAULT_ANISOTROPY=1;var oe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(p+1)/2,_=(v+1)/2,b=(h+d)/4,T=(u+g)/4,S=(f+m)/4;return y>M&&y>_?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=T/n):M>_?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=S/i):_<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(_),n=T/r,i=S/r),this.set(n,i,r,e),this}let x=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Ci{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ge=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],f=r[o+2],g=r[o+3];if(a===0)return t[e+0]=l,t[e+1]=c,t[e+2]=h,void(t[e+3]=u);if(a===1)return t[e+0]=d,t[e+1]=p,t[e+2]=f,void(t[e+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-a,v=l*d+c*p+h*f+u*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let _=Math.sqrt(y),b=Math.atan2(_,v*x);m=Math.sin(m*b)/_,a=Math.sin(a*b)/_}let M=a*x;if(l=l*m+d*M,c=c*m+p*M,h=h*m+f*M,u=u*m+g*M,m===1-a){let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-a*p,t[e+2]=c*f+h*p+a*d-l*u,t[e+3]=h*f-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new w,Au=new ge,Dn=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gr),ua.subVectors(this.max,gr),ds.subVectors(t.a,gr),ps.subVectors(t.b,gr),fs.subVectors(t.c,gr),Mi.subVectors(ps,ds),_i.subVectors(fs,ps),zi.subVectors(ds,fs);let e=[0,-Mi.z,Mi.y,0,-_i.z,_i.y,0,-zi.z,zi.y,Mi.z,0,-Mi.x,_i.z,0,-_i.x,zi.z,0,-zi.x,-Mi.y,Mi.x,0,-_i.y,_i.x,0,-zi.y,zi.x,0];return!!fl(e,ds,ps,fs,ua)&&(e=[1,0,0,0,1,0,0,0,1],!!fl(e,ds,ps,fs,ua)&&(da.crossVectors(Mi,_i),e=[da.x,da.y,da.z],fl(e,ds,ps,fs,ua)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(An).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new w,new w,new w,new w,new w,new w,new w,new w],An=new w,ha=new Dn,ds=new w,ps=new w,fs=new w,Mi=new w,_i=new w,zi=new w,gr=new w,ua=new w,da=new w,Vi=new w;function fl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vi.fromArray(s,r);let a=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tm=new Dn,vr=new w,ml=new w,hn=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(vr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(ml)),this.expandByPoint(vr.copy(t.center).sub(ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ti=new w,gl=new w,pa=new w,bi=new w,vl=new w,fa=new w,xl=new w,Ji=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(gl);let r=.5*t.distanceTo(e),o=-this.direction.dot(pa),a=bi.dot(this.direction),l=-bi.dot(pa),c=bi.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gl).addScaledVector(pa,d),p}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i?null:((a>n||n!=n)&&(n=a),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){vl.subVectors(e,t),fa.subVectors(n,t),xl.crossVectors(vl,fa);let o,a=this.direction.dot(xl);if(a>0){if(i)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}bi.subVectors(this.origin,t);let l=o*this.direction.dot(fa.crossVectors(bi,fa));if(l<0)return null;let c=o*this.direction.dot(vl.cross(bi));if(c<0||l+c>a)return null;let h=-o*bi.dot(xl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,p,f,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,p,f,g,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,p,f,g,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,f=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;e[0]=d+g*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,f=a*h,g=a*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,f=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=f*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,p=o*c,f=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),wi.crossVectors(n,ln),wi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),wi.crossVectors(n,ln)),wi.normalize(),ma.crossVectors(ln,wi),i[0]=wi.x,i[4]=ma.x,i[8]=ln.x,i[1]=wi.y,i[5]=ma.y,i[9]=ln.y,i[2]=wi.z,i[6]=ma.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],x=n[3],y=n[7],M=n[11],_=n[15],b=i[0],T=i[4],S=i[8],D=i[12],H=i[1],O=i[5],N=i[9],j=i[13],k=i[2],nt=i[6],st=i[10],it=i[14],Q=i[3],ht=i[7],dt=i[11],et=i[15];return r[0]=o*b+a*H+l*k+c*Q,r[4]=o*T+a*O+l*nt+c*ht,r[8]=o*S+a*N+l*st+c*dt,r[12]=o*D+a*j+l*it+c*et,r[1]=h*b+u*H+d*k+p*Q,r[5]=h*T+u*O+d*nt+p*ht,r[9]=h*S+u*N+d*st+p*dt,r[13]=h*D+u*j+d*it+p*et,r[2]=f*b+g*H+m*k+v*Q,r[6]=f*T+g*O+m*nt+v*ht,r[10]=f*S+g*N+m*st+v*dt,r[14]=f*D+g*j+m*it+v*et,r[3]=x*b+y*H+M*k+_*Q,r[7]=x*T+y*O+M*nt+_*ht,r[11]=x*S+y*N+M*st+_*dt,r[15]=x*D+y*j+M*it+_*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14];return t[3]*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+t[7]*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+t[11]*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+t[15]*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],g=t[13],m=t[14],v=t[15],x=u*m*c-g*d*c+g*l*p-a*m*p-u*l*v+a*d*v,y=f*d*c-h*m*c-f*l*p+o*m*p+h*l*v-o*d*v,M=h*g*c-f*u*c+f*a*p-o*g*p-h*a*v+o*u*v,_=f*u*l-h*g*l-f*a*d+o*g*d+h*a*m-o*u*m,b=e*x+n*y+i*M+r*_;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=x*T,t[1]=(g*d*r-u*m*r-g*i*p+n*m*p+u*i*v-n*d*v)*T,t[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*v+n*l*v)*T,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*T,t[4]=y*T,t[5]=(h*m*r-f*d*r+f*i*p-e*m*p-h*i*v+e*d*v)*T,t[6]=(f*l*r-o*m*r-f*i*c+e*m*c+o*i*v-e*l*v)*T,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*p+e*l*p)*T,t[8]=M*T,t[9]=(f*u*r-h*g*r-f*n*p+e*g*p+h*n*v-e*u*v)*T,t[10]=(o*g*r-f*a*r+f*n*c-e*g*c-o*n*v+e*a*v)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*T,t[12]=_*T,t[13]=(h*g*i-f*u*i+f*n*d-e*g*d-h*n*m+e*u*m)*T,t[14]=(f*a*i-o*g*i-f*n*l+e*g*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,g=o*h,m=o*u,v=a*u,x=l*c,y=l*h,M=l*u,_=n.x,b=n.y,T=n.z;return i[0]=(1-(g+v))*_,i[1]=(p+M)*_,i[2]=(f-y)*_,i[3]=0,i[4]=(p-M)*b,i[5]=(1-(d+v))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(f+y)*T,i[9]=(m-x)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ms.set(i[0],i[1],i[2]).length(),o=ms.set(i[4],i[5],i[6]).length(),a=ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Rn.copy(this);let l=1/r,c=1/o,h=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=2e3){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,f;if(a===Fs)p=-(o+r)/(o-r),f=-2*o*r/(o-r);else{if(a!==Ka)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);p=-o/(o-r),f=-o*r/(o-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=2e3){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,p=(n+i)*h,f,g;if(a===Fs)f=(o+r)*u,g=-2*u;else{if(a!==Ka)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=r*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new w,Rn=new zt,em=new w(0,0,0),nm=new w(1,1,1),wi=new w,ma=new w,ln=new w,Ru=new zt,Cu=new ge,Pe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pe.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return!!(this.mask&t.mask)}isEnabled(t){return!!(this.mask&1<<t)}},im=0,Pu=new w,gs=new ge,ei=new zt,ga=new w,xr=new w,sm=new w,rm=new ge,Lu=new w(1,0,0),Iu=new w(0,1,0),Du=new w(0,0,1),Uu={type:"added"},am={type:"removed"},vs={type:"childadded",child:null},yl={type:"childremoved",child:null},Be=class s extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new w,e=new Pe,n=new ge,i=new w(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new qt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Pu.copy(t).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(xr,ga,this.up):ei.lookAt(ga,xr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(ei),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Be.DEFAULT_UP=new w(0,1,0),Be.DEFAULT_MATRIX_AUTO_UPDATE=!0,Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new w,ni=new w,Ml=new w,ii=new w,xs=new w,ys=new w,Nu=new w,_l=new w,bl=new w,wl=new w,Sl=new oe,Tl=new oe,El=new oe,ri=class s{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),ni.subVectors(n,e),Ml.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(ni),l=Cn.dot(Ml),c=ni.dot(ni),h=ni.dot(Ml),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)!==null&&ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Sl.setScalar(0),Tl.setScalar(0),El.setScalar(0),Sl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),El.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(Tl,r.y),o.addScaledVector(El,r.z),o}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),ni.subVectors(t,e),Cn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),.5*Cn.cross(ni).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;xs.subVectors(i,n),ys.subVectors(r,n),_l.subVectors(t,n);let l=xs.dot(_l),c=ys.dot(_l);if(l<=0&&c<=0)return e.copy(n);bl.subVectors(t,i);let h=xs.dot(bl),u=ys.dot(bl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(xs,o);wl.subVectors(t,r);let p=xs.dot(wl),f=ys.dot(wl);if(f>=0&&p<=f)return e.copy(r);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(ys,a);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Nu.subVectors(r,i),a=(u-h)/(u-h+(p-f)),e.copy(i).addScaledVector(Nu,a);let v=1/(m+g+d);return o=g*v,a=d*v,e.copy(n).addScaledVector(xs,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},va={h:0,s:0,l:0};function Al(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+6*(t-s)*e:e<.5?t:e<2/3?s+6*(t-s)*(2/3-e):s}var rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Ec(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Al(o,r,t+1/3),this.g=Al(o,r,t),this.b=Al(o,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=$d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return te.fromWorkingColorSpace(Ye.copy(this),t),65536*Math.round(Ce(255*Ye.r,0,255))+256*Math.round(Ce(255*Ye.g,0,255))+Math.round(Ce(255*Ye.b,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,r=Ye.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=pe){te.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(va);let n=Pr(Si.h,va.h,e),i=Pr(Si.s,va.s,e),r=Pr(Si.l,va.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new rt;rt.NAMES=$d;var om=0,Yn=class extends Ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=jn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Yl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jl&&(n.blendSrc=this.blendSrc),this.blendDst!==Yl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ae=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wv=lm();function lm(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}var Ee=new w,xa=new ut,Yt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tc&&(t.usage=this.usage),t}};var eo=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},cm=0,yn=new zt,Rl=new Be,Ms=new w,cn=new Dn,yr=new Dn,Oe=new w,$t=class s extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(cn.min,yr.min),cn.expandByPoint(Oe),Oe.addVectors(cn.max,yr.max),cn.expandByPoint(Oe)):(cn.expandByPoint(yr.min),cn.expandByPoint(yr.max))}cn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(Ms.fromBufferAttribute(t,c),Oe.add(Ms)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new w,l[S]=new w;let c=new w,h=new w,u=new w,d=new ut,p=new ut,f=new ut,g=new w,m=new w;function v(S,D,H){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,H),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,D),f.fromBufferAttribute(r,H),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let O=1/(p.x*f.y-f.x*p.y);isFinite(O)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(O),a[S].add(g),a[D].add(g),a[H].add(g),l[S].add(m),l[D].add(m),l[H].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let S=0,D=x.length;S<D;++S){let H=x[S],O=H.start;for(let N=O,j=O+H.count;N<j;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new w,M=new w,_=new w,b=new w;function T(S){_.fromBufferAttribute(i,S),b.copy(_);let D=a[S];y.copy(D),y.sub(_.multiplyScalar(_.dot(D))).normalize(),M.crossVectors(b,D);let H=M.dot(l[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,H)}for(let S=0,D=x.length;S<D;++S){let H=x[S],O=H.start;for(let N=O,j=O+H.count;N<j;N+=3)T(t.getX(N+0)),T(t.getX(N+1)),T(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=a.isInterleavedBufferAttribute?l[g]*a.data.stride+a.offset:l[g]*h;for(let v=0;v<h;v++)d[f++]=c[p++]}return new Yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=t(i[a],n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=t(c[h],n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new zt,Gi=new Ji,ya=new hn,Fu=new w,Ma=new w,_a=new w,ba=new w,Cl=new w,wa=new w,Bu=new w,Sa=new w,Et=class extends Be{constructor(t=new $t,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Cl.fromBufferAttribute(u,t),o?wa.addScaledVector(Cl,h):wa.addScaledVector(Cl.sub(e),h))}e.add(wa)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),ya.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(ya,Fu)===null||Gi.origin.distanceToSquared(Fu)>(t.far-t.near)**2))return;Ou.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Ou),n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Gi)}}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=o[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)i=Ta(this,v,t,n,c,h,u,a.getX(x),a.getX(x+1),a.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);f<g;f+=3)i=Ta(this,o,t,n,c,h,u,a.getX(f),a.getX(f+1),a.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),e.push(i));else if(l!==void 0)if(Array.isArray(o))for(let f=0,g=d.length;f<g;f++){let m=d[f],v=o[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)i=Ta(this,v,t,n,c,h,u,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=Ta(this,o,t,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}};function Ta(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ma),s.getVertexPosition(l,_a),s.getVertexPosition(c,ba);let h=function(u,d,p,f,g,m,v,x){let y;if(y=d.side===1?f.intersectTriangle(v,m,g,!0,x):f.intersectTriangle(g,m,v,d.side===0,x),y===null)return null;Sa.copy(x),Sa.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(Sa);return M<p.near||M>p.far?null:{distance:M,point:Sa.clone(),object:u}}(s,t,e,n,Ma,_a,ba,Bu);if(h){let u=new w;ri.getBarycoord(Bu,Ma,_a,ba,u),i&&(h.uv=ri.getInterpolatedAttribute(i,a,l,c,u,new ut)),r&&(h.uv1=ri.getInterpolatedAttribute(r,a,l,c,u,new ut)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new w,materialIndex:0};ri.getNormal(Ma,_a,ba,d.normal),h.face=d,h.barycoord=u}return h}var ve=class s extends $t{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,v,x,y,M,_,b,T,S,D){let H=M/T,O=_/S,N=M/2,j=_/2,k=b/2,nt=T+1,st=S+1,it=0,Q=0,ht=new w;for(let dt=0;dt<st;dt++){let et=dt*O-j;for(let ct=0;ct<nt;ct++){let mt=ct*H-N;ht[g]=mt*x,ht[m]=et*y,ht[v]=k,c.push(ht.x,ht.y,ht.z),ht[g]=0,ht[m]=0,ht[v]=b>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(ct/T),u.push(1-dt/S),it+=1}}for(let dt=0;dt<S;dt++)for(let et=0;et<T;et++){let ct=d+et+nt*dt,mt=d+et+nt*(dt+1),yt=d+(et+1)+nt*(dt+1),vt=d+(et+1)+nt*dt;l.push(ct,mt,vt),l.push(mt,yt,vt),Q+=6}a.addGroup(p,Q,D),p+=Q,d+=it}f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,i,o,2),f("x","z","y",1,-1,t,n,-e,i,o,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let n=Bs(s[e]);for(let i in n)t[i]=n[i]}return t}function Zd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Di={clone:Bs,merge:Je},ue=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},kr=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new w,ku=new ut,Hu=new ut,Fe=class extends kr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*Fr*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Ps*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*Fr*Math.atan(Math.tan(.5*Ps*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Hu),e.subVectors(Hu,ku)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Ps*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,Pc=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fe(_s,1,t,e);i.layers=this.layers,this.add(i);let r=new Fe(_s,1,t,e);r.layers=this.layers,this.add(r);let o=new Fe(_s,1,t,e);o.layers=this.layers,this.add(o);let a=new Fe(_s,1,t,e);a.layers=this.layers,this.add(a);let l=new Fe(_s,1,t,e);l.layers=this.layers,this.add(l);let c=new Fe(_s,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Ka)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},io=class extends rn{constructor(t,e,n,i,r,o,a,l,c,h){super(t=t!==void 0?t:[],e=e!==void 0?e:Ds,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lc=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new io(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0&&e.generateMipmaps,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ve(5,5,5),r=new ue({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;let o=new Et(i,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=ai),new Pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Pl=new w,hm=new w,um=new qt,si=class{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pl.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||um.getNormalMatrix(t),i=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new hn,Ea=new w,ks=class{constructor(t=new si,e=new si,n=new si,i=new si,r=new si,o=new si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],g=i[10],m=i[11],v=i[12],x=i[13],y=i[14],M=i[15];if(n[0].setComponents(l-r,d-c,m-p,M-v).normalize(),n[1].setComponents(l+r,d+c,m+p,M+v).normalize(),n[2].setComponents(l+o,d+h,m+f,M+x).normalize(),n[3].setComponents(l-o,d-h,m-f,M-x).normalize(),n[4].setComponents(l-a,d-u,m-g,M-y).normalize(),e===Fs)n[5].setComponents(l+a,d+u,m+g,M+y).normalize();else{if(e!==Ka)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,u,g,y).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ea.x=i.normal.x>0?t.max.x:t.min.x,Ea.y=i.normal.y>0?t.max.y:t.min.y,Ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function dm(s){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(s.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let r=t.get(e);return void((!r||r.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,function(r,o){let a=r.array,l=r.usage,c=a.byteLength,h=s.createBuffer(),u;if(s.bindBuffer(o,h),s.bufferData(o,a,l),r.onUploadCallback(),a instanceof Float32Array)u=s.FLOAT;else if(a instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=s.SHORT;else if(a instanceof Uint32Array)u=s.UNSIGNED_INT;else if(a instanceof Int32Array)u=s.INT;else if(a instanceof Int8Array)u=s.BYTE;else if(a instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=s.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:c}}(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,a){let l=o.array,c=o.updateRanges;if(s.bindBuffer(a,r),c.length===0)s.bufferSubData(a,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];s.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Ve=class s extends $t{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*d-o;for(let y=0;y<c;y++){let M=y*u-r;f.push(M,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<a;x++){let y=x+c*v,M=x+c*(v+1),_=x+1+c*(v+1),b=x+1+c*v;p.push(y,M,b),p.push(M,_,b)}this.setIndex(p),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},jt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Tt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Wn={basic:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new rt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Je([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Je([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Je([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new rt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Je([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Je([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Je([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Je([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Je([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Je([Tt.common,Tt.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Je([Tt.lights,Tt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Wn.physical={uniforms:Je([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Aa={r:0,b:0,g:0},qi=new Pe,pm=new zt;function fm(s,t,e,n,i,r,o){let a=new rt(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v}function g(m,v){m.getRGB(Aa,Zd(s)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),h=v,g(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(a,h)},render:function(m){let v=!1,x=f(m);x===null?g(a,h):x&&x.isColor&&(g(x,1),v=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(m,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===To)?(c===void 0&&(c=new Et(new ve(1,1,1),new ue({name:"BackgroundCubeMaterial",uniforms:Bs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),qi.copy(v.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(qi)),c.material.toneMapped=te.getTransfer(x.colorSpace)!==ae,u===x&&d===x.version&&p===s.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Et(new Ve(2,2),new ue({name:"BackgroundMaterial",uniforms:Bs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function mm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,o=!1;function a(v){return s.bindVertexArray(v)}function l(v){return s.deleteVertexArray(v)}function c(v){let x=[],y=[],M=[];for(let _=0;_<e;_++)x[_]=0,y[_]=0,M[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:M,object:v,attributes:{},index:null}}function h(){let v=r.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function u(v){d(v,0)}function d(v,x){let y=r.newAttributes,M=r.enabledAttributes,_=r.attributeDivisors;y[v]=1,M[v]===0&&(s.enableVertexAttribArray(v),M[v]=1),_[v]!==x&&(s.vertexAttribDivisor(v,x),_[v]=x)}function p(){let v=r.newAttributes,x=r.enabledAttributes;for(let y=0,M=x.length;y<M;y++)x[y]!==v[y]&&(s.disableVertexAttribArray(y),x[y]=0)}function f(v,x,y,M,_,b,T){T===!0?s.vertexAttribIPointer(v,x,y,_,b):s.vertexAttribPointer(v,x,y,M,_,b)}function g(){m(),o=!0,r!==i&&(r=i,a(r.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,x,y,M,_){let b=!1,T=function(S,D,H){let O=H.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let j=N[D.id];j===void 0&&(j={},N[D.id]=j);let k=j[O];return k===void 0&&(k=c(s.createVertexArray()),j[O]=k),k}(M,y,x);r!==T&&(r=T,a(r.object)),b=function(S,D,H,O){let N=r.attributes,j=D.attributes,k=0,nt=H.getAttributes();for(let st in nt)if(nt[st].location>=0){let it=N[st],Q=j[st];if(Q===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),it===void 0||it.attribute!==Q||Q&&it.data!==Q.data)return!0;k++}return r.attributesNum!==k||r.index!==O}(v,M,y,_),b&&function(S,D,H,O){let N={},j=D.attributes,k=0,nt=H.getAttributes();for(let st in nt)if(nt[st].location>=0){let it=j[st];it===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(it=S.instanceColor));let Q={};Q.attribute=it,it&&it.data&&(Q.data=it.data),N[st]=Q,k++}r.attributes=N,r.attributesNum=k,r.index=O}(v,M,y,_),_!==null&&t.update(_,s.ELEMENT_ARRAY_BUFFER),(b||o)&&(o=!1,function(S,D,H,O){h();let N=O.attributes,j=H.getAttributes(),k=D.defaultAttributeValues;for(let nt in j){let st=j[nt];if(st.location>=0){let it=N[nt];if(it===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){let Q=it.normalized,ht=it.itemSize,dt=t.get(it);if(dt===void 0)continue;let et=dt.buffer,ct=dt.type,mt=dt.bytesPerElement,yt=ct===s.INT||ct===s.UNSIGNED_INT||it.gpuType===_h;if(it.isInterleavedBufferAttribute){let vt=it.data,C=vt.stride,A=it.offset;if(vt.isInstancedInterleavedBuffer){for(let V=0;V<st.locationSize;V++)d(st.location+V,vt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let V=0;V<st.locationSize;V++)u(st.location+V);s.bindBuffer(s.ARRAY_BUFFER,et);for(let V=0;V<st.locationSize;V++)f(st.location+V,ht/st.locationSize,ct,Q,C*mt,(A+ht/st.locationSize*V)*mt,yt)}else{if(it.isInstancedBufferAttribute){for(let vt=0;vt<st.locationSize;vt++)d(st.location+vt,it.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let vt=0;vt<st.locationSize;vt++)u(st.location+vt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let vt=0;vt<st.locationSize;vt++)f(st.location+vt,ht/st.locationSize,ct,Q,ht*mt,ht/st.locationSize*vt*mt,yt)}}else if(k!==void 0){let Q=k[nt];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(st.location,Q);break;case 3:s.vertexAttrib3fv(st.location,Q);break;case 4:s.vertexAttrib4fv(st.location,Q);break;default:s.vertexAttrib1fv(st.location,Q)}}}}p()}(v,x,y,M),_!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(_).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let x=n[v];for(let y in x){let M=x[y];for(let _ in M)l(M[_].object),delete M[_];delete x[y]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let x=n[v.id];for(let y in x){let M=x[y];for(let _ in M)l(M[_].object),delete M[_];delete x[y]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let x in n){let y=n[x];if(y[v.id]===void 0)continue;let M=y[v.id];for(let _ in M)l(M[_].object),delete M[_];delete y[v.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function gm(s,t,e){let n;function i(r,o,a){a!==0&&(s.drawArraysInstanced(n,r,o,a),e.update(o,n,a))}this.setMode=function(r){n=r},this.render=function(r,o){s.drawArrays(n,r,o),e.update(o,n,1)},this.renderInstances=i,this.renderMultiDraw=function(r,o,a){if(a===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(r,o,a,l){if(a===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)i(r[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,r,0,o,0,l,0,a);let h=0;for(let u=0;u<a;u++)h+=o[u]*l[u];e.update(h,n,1)}}}function vm(s,t,e,n){let i;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",a=r(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,textureFormatReadable:function(d){return d===Xn||n.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Ri&&n.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==qn&&!p)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function xm(s){let t=this,e=null,n=0,i=!1,r=!1,o=new si,a=new qt,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=d;x!==f;++x,y+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?c(null):function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}();else{let v=r?0:n,x=4*v,y=m.clippingState||null;l.value=y,y=c(p,u,x,d);for(let M=0;M!==x;++M)y[M]=e[M];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function ym(s){let t=new WeakMap;function e(i,r){return r===$l?i.mapping=Ds:r===Zl&&(i.mapping=Us),i}function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=t.get(r);o!==void 0&&(t.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping;if(r===$l||r===Zl){if(t.has(i))return e(t.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let a=new Lc(o.height);return a.fromEquirectangularTexture(s,i),t.set(i,a),i.addEventListener("dispose",n),e(a.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var Hs=class extends kr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zu=[.125,.215,.35,.446,.526,.582],Mr=20,Ll=new Hs,Vu=new rt,Il=null,Dl=0,Ul=0,Nl=!1,ji=(1+Math.sqrt(5))/2,bs=1/ji,Gu=[new w(-ji,bs,0),new w(ji,bs,0),new w(-bs,0,ji),new w(bs,0,ji),new w(0,ji,-bs),new w(0,ji,bs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],Pi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Il=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Il,Dl,Ul),this._renderer.xr.enabled=Nl,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Il=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:On,format:Xn,colorSpace:js,depthBuffer:!1},i=Wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(o){let a=[],l=[],c=[],h=o,u=o-4+1+zu.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>o-4?f=zu[d-o+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,x=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,M=6,_=3,b=2,T=1,S=new Float32Array(_*M*y),D=new Float32Array(b*M*y),H=new Float32Array(T*M*y);for(let N=0;N<y;N++){let j=N%3*2/3-1,k=N>2?0:-1,nt=[j,k,0,j+2/3,k,0,j+2/3,k+1,0,j,k,0,j+2/3,k+1,0,j,k+1,0];S.set(nt,_*M*N),D.set(x,b*M*N);let st=[N,N,N,N,N,N];H.set(st,T*M*N)}let O=new $t;O.setAttribute("position",new Yt(S,_)),O.setAttribute("uv",new Yt(D,b)),O.setAttribute("faceIndex",new Yt(H,T)),a.push(O),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}}(r)),this._blurMaterial=function(o,a,l){let c=new Float32Array(Mr),h=new w(0,1,0);return new ue({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,t,e)}return i}_compileMaterial(t){let e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,Ll)}_sceneToCubeUV(t,e,n,i){let r=new Fe(90,1,e,n),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Vu),l.toneMapping=0,l.autoClear=!1;let u=new Ae({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new Et(new ve,u),p=!1,f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,p=!0):(u.color.copy(Vu),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(r.up.set(0,o[g],0),r.lookAt(a[g],0,0)):m===1?(r.up.set(0,0,o[g]),r.lookAt(0,a[g],0)):(r.up.set(0,o[g],0),r.lookAt(0,0,a[g]));let v=this._cubeSize;Ra(i,m*v,g>2?v:0,v,v),l.setRenderTarget(i),p&&l.render(d,r),l.render(t,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ds||t.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r);r.uniforms.envMap.value=t;let a=this._cubeSize;Ra(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(o,Ll)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gu[(i-r-1)%Gu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Et(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,g=isFinite(r)?1+Math.floor(3*f):Mr;g>Mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let M=0;M<Mr;++M){let _=M/f,b=Math.exp(-_*_/2);m.push(b),M===0?v+=b:M<g&&(v+=2*b)}for(let M=0;M<m.length;M++)m[M]=m[M]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let y=this._sizeLods[i];Ra(e,3*y*(i>x-4?i-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(e),l.render(h,Ll)}};function Wu(s,t,e){let n=new Qe(s,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function qu(){return new ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xu(){return new ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function Mm(s){let t=new WeakMap,e=null;function n(i){let r=i.target;r.removeEventListener("dispose",n);let o=t.get(r);o!==void 0&&(t.delete(r),o.dispose())}return{get:function(i){if(i&&i.isTexture){let r=i.mapping,o=r===$l||r===Zl,a=r===Ds||r===Us;if(o||a){let l=t.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return e===null&&(e=new Pi(s)),l=o?e.fromEquirectangular(i,l):e.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,t.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return o&&h&&h.height>0||a&&h&&function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p}(h)?(e===null&&(e=new Pi(s)),l=o?e.fromEquirectangular(i):e.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,t.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}}}function _m(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bm(s,t,e,n){let i={},r=new WeakMap;function o(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)t.remove(d[p])}c.removeEventListener("dispose",o),delete i[c.id];let h=r.get(c);h&&(t.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,v=g.length;m<v;m+=3){let x=g[m+0],y=g[m+1],M=g[m+2];c.push(x,y,y,M,M,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let x=m+0,y=m+1,M=m+2;c.push(x,y,y,M,M,x)}}}let p=new(Yd(c)?no:eo)(c,1);p.version=d;let f=r.get(l);f&&t.remove(f),r.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",o),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)t.update(c[u],s.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)t.update(d[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return r.get(l)}}}function wm(s,t,e){let n,i,r;function o(a,l,c){c!==0&&(s.drawElementsInstanced(n,l,i,a*r,c),e.update(l,n,c))}this.setMode=function(a){n=a},this.setIndex=function(a){i=a.type,r=a.bytesPerElement},this.render=function(a,l){s.drawElements(n,l,i,a*r),e.update(l,n,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,a,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];e.update(h,n,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<a.length;d++)o(a[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,a,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];e.update(d,n,1)}}}function Sm(s){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case s.TRIANGLES:t.triangles+=i*(e/3);break;case s.LINES:t.lines+=i*(e/2);break;case s.LINE_STRIP:t.lines+=i*(e-1);break;case s.LINE_LOOP:t.lines+=i*e;break;case s.POINTS:t.points+=i*e;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Tm(s,t,e){let n=new WeakMap,i=new oe;return{update:function(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){let S=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let y=o.attributes.position.count*x,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*M*4*h),b=new to(_,y,M,h);b.type=qn,b.needsUpdate=!0;let T=4*x;for(let D=0;D<h;D++){let H=g[D],O=m[D],N=v[D],j=y*M*4*D;for(let k=0;k<H.count;k++){let nt=k*T;d===!0&&(i.fromBufferAttribute(H,k),_[j+nt+0]=i.x,_[j+nt+1]=i.y,_[j+nt+2]=i.z,_[j+nt+3]=0),p===!0&&(i.fromBufferAttribute(O,k),_[j+nt+4]=i.x,_[j+nt+5]=i.y,_[j+nt+6]=i.z,_[j+nt+7]=0),f===!0&&(i.fromBufferAttribute(N,k),_[j+nt+8]=i.x,_[j+nt+9]=i.y,_[j+nt+10]=i.z,_[j+nt+11]=N.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new ut(y,M)},n.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=o.morphTargetsRelative?1:1-d;a.getUniforms().setValue(s,"morphTargetBaseInfluence",p),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function Em(s,t,e,n){let i=new WeakMap;function r(o){let a=o.target;a.removeEventListener("dispose",r),e.remove(a.instanceMatrix),a.instanceColor!==null&&e.remove(a.instanceColor)}return{update:function(o){let a=n.render.frame,l=o.geometry,c=t.get(o,l);if(i.get(c)!==a&&(t.update(c),i.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",r)===!1&&o.addEventListener("dispose",r),i.get(o)!==a&&(e.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,s.ARRAY_BUFFER),i.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;i.get(h)!==a&&(h.update(),i.set(h,a))}return c},dispose:function(){i=new WeakMap}}}var so=class extends rn{constructor(t,e,n,i,r,o,a,l,c,h=1026){if(h!==Or&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Or&&(n=Ki),n===void 0&&h===Os&&(n=Ns),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jd=new rn,ju=new so(1,1),Qd=new to,tp=new Cc,ep=new io,Yu=[],$u=[],Zu=new Float32Array(16),Ku=new Float32Array(9),Ju=new Float32Array(4);function $s(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Yu[i];if(r===void 0&&(r=new Float32Array(i),Yu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ao(s,t){let e=$u[t];e===void 0&&(e=new Int32Array(t),$u[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Am(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function Cm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function Pm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function Lm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Ju.set(n),s.uniformMatrix2fv(this.addr,!1,Ju),Ie(e,n)}}function Im(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Ku.set(n),s.uniformMatrix3fv(this.addr,!1,Ku),Ie(e,n)}}function Dm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,n))return;Zu.set(n),s.uniformMatrix4fv(this.addr,!1,Zu),Ie(e,n)}}function Um(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Nm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function Om(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function Fm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function Bm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function km(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function Hm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function zm(s,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function Vm(s,t,e){let n=this.cache,i=e.allocateTextureUnit(),r;n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),this.type===s.SAMPLER_2D_SHADOW?(ju.compareFunction=515,r=ju):r=Jd,e.setTexture2D(t||r,i)}function Gm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tp,i)}function Wm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ep,i)}function qm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Qd,i)}function Xm(s,t){s.uniform1fv(this.addr,t)}function jm(s,t){let e=$s(t,this.size,2);s.uniform2fv(this.addr,e)}function Ym(s,t){let e=$s(t,this.size,3);s.uniform3fv(this.addr,e)}function $m(s,t){let e=$s(t,this.size,4);s.uniform4fv(this.addr,e)}function Zm(s,t){let e=$s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Km(s,t){let e=$s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jm(s,t){let e=$s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qm(s,t){s.uniform1iv(this.addr,t)}function t0(s,t){s.uniform2iv(this.addr,t)}function e0(s,t){s.uniform3iv(this.addr,t)}function n0(s,t){s.uniform4iv(this.addr,t)}function i0(s,t){s.uniform1uiv(this.addr,t)}function s0(s,t){s.uniform2uiv(this.addr,t)}function r0(s,t){s.uniform3uiv(this.addr,t)}function a0(s,t){s.uniform4uiv(this.addr,t)}function o0(s,t,e){let n=this.cache,i=t.length,r=Ao(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Jd,r[o])}function l0(s,t,e){let n=this.cache,i=t.length,r=Ao(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||tp,r[o])}function c0(s,t,e){let n=this.cache,i=t.length,r=Ao(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ep,r[o])}function h0(s,t,e){let n=this.cache,i=t.length,r=Ao(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Ie(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Qd,r[o])}var Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(i){switch(i){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Lm;case 35675:return Im;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Om;case 35669:case 35673:return Fm;case 5125:return Bm;case 36294:return km;case 36295:return Hm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return qm}}(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(i){switch(i){case 5126:return Xm;case 35664:return jm;case 35665:return Ym;case 35666:return $m;case 35674:return Zm;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return a0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}}(e.type)}},Uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Qu(s,t){s.seq.push(t),s.map[t.id]=t}function u0(s,t,e){let n=s.name,i=n.length;for(Ol.lastIndex=0;;){let r=Ol.exec(n),o=Ol.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===i){Qu(e,c===void 0?new Ic(a,s,t):new Dc(a,s,t));break}{let h=e.map[a];h===void 0&&(h=new Uc(a),Qu(e,h)),e=h}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i);u0(r,t.getUniformLocation(e,r.name),this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function td(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var d0=0,ed=new qt;function nd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+function(a,l){let c=a.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(s.getShaderSource(t),o)}return i}function p0(s,t){let e=function(n){te._getMatrix(ed,te.workingColorSpace,n);let i=`mat3( ${ed.elements.map(r=>r.toFixed(4))} )`;switch(te.getTransfer(n)){case Eo:return[i,"LinearTransferOETF"];case ae:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}}(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f0(s,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ca=new w;function m0(){return te.getLuminanceCoefficients(Ca),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ca.x.toFixed(4)}, ${Ca.y.toFixed(4)}, ${Ca.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _r(s){return s!==""}function id(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(g0,x0)}var v0=new Map;function x0(s,t){let e=jt[t];if(e===void 0){let n=v0.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return Nc(e)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(s){return s.replace(y0,M0)}function M0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ad(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _0(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=function(O){let N="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===1?N="SHADOWMAP_TYPE_PCF":O.shadowMapType===2?N="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===3&&(N="SHADOWMAP_TYPE_VSM"),N}(e),c=function(O){let N="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case Ds:case Us:N="ENVMAP_TYPE_CUBE";break;case To:N="ENVMAP_TYPE_CUBE_UV"}return N}(e),h=function(O){let N="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===Us&&(N="ENVMAP_MODE_REFRACTION"),N}(e),u=function(O){let N="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case 0:N="ENVMAP_BLENDING_MULTIPLY";break;case 1:N="ENVMAP_BLENDING_MIX";break;case 2:N="ENVMAP_BLENDING_ADD"}return N}(e),d=function(O){let N=O.envMapCubeUVHeight;if(N===null)return null;let j=Math.log2(N)-2,k=1/N;return{texelWidth:1/(3*Math.max(Math.pow(2,j),112)),texelHeight:k,maxMip:j}}(e),p=function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}(e),f=function(O){let N=[];for(let j in O){let k=O[j];k!==!1&&N.push("#define "+j+" "+k)}return N.join(`
`)}(r),g=i.createProgram(),m,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_r).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_r).join(`
`),v.length>0&&(v+=`
`)):(m=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),v=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?jt.tonemapping_pars_fragment:"",e.toneMapping!==0?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,p0("linearToOutputTexel",e.outputColorSpace),m0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_r).join(`
`)),o=Nc(o),o=id(o,e),o=sd(o,e),a=Nc(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+m+o,M=x+v+a,_=td(i,i.VERTEX_SHADER,y),b=td(i,i.FRAGMENT_SHADER,M);function T(O){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(g).trim(),j=i.getShaderInfoLog(_).trim(),k=i.getShaderInfoLog(b).trim(),nt=!0,st=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(nt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,b);else{let it=nd(i,_,"vertex"),Q=nd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+it+`
`+Q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):j!==""&&k!==""||(st=!1);st&&(O.diagnostics={runnable:nt,programLog:N,vertexShader:{log:j,prefix:m},fragmentShader:{log:k,prefix:v}})}i.deleteShader(_),i.deleteShader(b),S=new Is(i,g),D=function(N,j){let k={},nt=N.getProgramParameter(j,N.ACTIVE_ATTRIBUTES);for(let st=0;st<nt;st++){let it=N.getActiveAttrib(j,st),Q=it.name,ht=1;it.type===N.FLOAT_MAT2&&(ht=2),it.type===N.FLOAT_MAT3&&(ht=3),it.type===N.FLOAT_MAT4&&(ht=4),k[Q]={type:it.type,location:N.getAttribLocation(j,Q),locationSize:ht}}return k}(i,g)}let S,D;i.attachShader(g,_),i.attachShader(g,b),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return S===void 0&&T(this),S},this.getAttributes=function(){return D===void 0&&T(this),D};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(g,37297)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var b0=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fc(t),e.set(t,n)),n}},Fc=class{constructor(t){this.id=b0++,this.code=t,this.usedTimes=0}};function w0(s,t,e,n,i,r,o){let a=new Br,l=new Oc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,x,y,M){let _=y.fog,b=M.geometry,T=m.isMeshStandardMaterial?y.environment:null,S=(m.isMeshStandardMaterial?e:t).get(m.envMap||T),D=S&&S.mapping===To?S.image.height:null,H=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let O=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,N=O!==void 0?O.length:0,j,k,nt,st,it=0;if(b.morphAttributes.position!==void 0&&(it=1),b.morphAttributes.normal!==void 0&&(it=2),b.morphAttributes.color!==void 0&&(it=3),H){let fe=Wn[H];j=fe.vertexShader,k=fe.fragmentShader}else j=m.vertexShader,k=m.fragmentShader,l.update(m),nt=l.getVertexShaderID(m),st=l.getFragmentShaderID(m);let Q=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),dt=M.isInstancedMesh===!0,et=M.isBatchedMesh===!0,ct=!!m.map,mt=!!m.matcap,yt=!!S,vt=!!m.aoMap,C=!!m.lightMap,A=!!m.bumpMap,V=!!m.normalMap,G=!!m.displacementMap,L=!!m.emissiveMap,B=!!m.metalnessMap,E=!!m.roughnessMap,F=m.anisotropy>0,U=m.clearcoat>0,$=m.dispersion>0,z=m.iridescence>0,J=m.sheen>0,P=m.transmission>0,I=F&&!!m.anisotropyMap,Y=U&&!!m.clearcoatMap,q=U&&!!m.clearcoatNormalMap,tt=U&&!!m.clearcoatRoughnessMap,ot=z&&!!m.iridescenceMap,pt=z&&!!m.iridescenceThicknessMap,xt=J&&!!m.sheenColorMap,ft=J&&!!m.sheenRoughnessMap,Pt=!!m.specularMap,Lt=!!m.specularColorMap,Bt=!!m.specularIntensityMap,gt=P&&!!m.transmissionMap,wt=P&&!!m.thicknessMap,Nt=!!m.gradientMap,Ht=!!m.alphaMap,Mt=m.alphaTest>0,bt=!!m.alphaHash,Xt=!!m.extensions,ne=0;m.toneMapped&&(Q!==null&&Q.isXRRenderTarget!==!0||(ne=s.toneMapping));let W={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:j,fragmentShader:k,defines:m.defines,customVertexShaderID:nt,customFragmentShaderID:st,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:et,batchingColor:et&&M._colorsTexture!==null,instancing:dt,instancingColor:dt&&M.instanceColor!==null,instancingMorph:dt&&M.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:js,alphaToCoverage:!!m.alphaToCoverage,map:ct,matcap:mt,envMap:yt,envMapMode:yt&&S.mapping,envMapCubeUVHeight:D,aoMap:vt,lightMap:C,bumpMap:A,normalMap:V,displacementMap:d&&G,emissiveMap:L,normalMapObjectSpace:V&&m.normalMapType===1,normalMapTangentSpace:V&&m.normalMapType===0,metalnessMap:B,roughnessMap:E,anisotropy:F,anisotropyMap:I,clearcoat:U,clearcoatMap:Y,clearcoatNormalMap:q,clearcoatRoughnessMap:tt,dispersion:$,iridescence:z,iridescenceMap:ot,iridescenceThicknessMap:pt,sheen:J,sheenColorMap:xt,sheenRoughnessMap:ft,specularMap:Pt,specularColorMap:Lt,specularIntensityMap:Bt,transmission:P,transmissionMap:gt,thicknessMap:wt,gradientMap:Nt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Mt,alphaHash:bt,combine:m.combine,mapUv:ct&&g(m.map.channel),aoMapUv:vt&&g(m.aoMap.channel),lightMapUv:C&&g(m.lightMap.channel),bumpMapUv:A&&g(m.bumpMap.channel),normalMapUv:V&&g(m.normalMap.channel),displacementMapUv:G&&g(m.displacementMap.channel),emissiveMapUv:L&&g(m.emissiveMap.channel),metalnessMapUv:B&&g(m.metalnessMap.channel),roughnessMapUv:E&&g(m.roughnessMap.channel),anisotropyMapUv:I&&g(m.anisotropyMap.channel),clearcoatMapUv:Y&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:q&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(m.sheenRoughnessMap.channel),specularMapUv:Pt&&g(m.specularMap.channel),specularColorMapUv:Lt&&g(m.specularColorMap.channel),specularIntensityMapUv:Bt&&g(m.specularIntensityMap.channel),transmissionMapUv:gt&&g(m.transmissionMap.channel),thicknessMapUv:wt&&g(m.thicknessMap.channel),alphaMapUv:Ht&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(V||F),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!b.attributes.uv&&(ct||Ht),fog:!!_,useFog:m.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:M.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:it,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&x.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:ct&&m.map.isVideoTexture===!0&&te.getTransfer(m.map.colorSpace)===ae,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&te.getTransfer(m.emissiveMap.colorSpace)===ae,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Xt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&m.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)v.push(x),v.push(m.defines[x]);return m.isRawShaderMaterial===!1&&(function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}(v,m),function(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}(v,m),v.push(s.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],x;if(v){let y=Wn[v];x=Di.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,v){let x;for(let y=0,M=h.length;y<M;y++){let _=h[y];if(_.cacheKey===v){x=_,++x.usedTimes;break}}return x===void 0&&(x=new _0(s,v,m,r),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function S0(){let s=new WeakMap;return{has:function(t){return s.has(t)},get:function(t){let e=s.get(t);return e===void 0&&(e={},s.set(t,e)),e},remove:function(t){s.delete(t)},update:function(t,e,n){s.get(t)[e]=n},dispose:function(){s=new WeakMap}}}function T0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function od(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ld(){let s=[],t=0,e=[],n=[],i=[];function r(o,a,l,c,h,u){let d=s[t];return d===void 0?(d={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:u},s[t]=d):(d.id=o.id,d.object=o,d.geometry=a,d.material=l,d.groupOrder=c,d.renderOrder=o.renderOrder,d.z=h,d.group=u),t++,d}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,a,l,c,h,u){let d=r(o,a,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):e.push(d)},unshift:function(o,a,l,c,h,u){let d=r(o,a,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):e.unshift(d)},finish:function(){for(let o=t,a=s.length;o<a;o++){let l=s[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){e.length>1&&e.sort(o||T0),n.length>1&&n.sort(a||od),i.length>1&&i.sort(a||od)}}}function E0(){let s=new WeakMap;return{get:function(t,e){let n=s.get(t),i;return n===void 0?(i=new ld,s.set(t,[i])):e>=n.length?(i=new ld,n.push(i)):i=n[e],i},dispose:function(){s=new WeakMap}}}function A0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new rt};break;case"SpotLight":e={position:new w,direction:new w,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new w,halfWidth:new w,halfHeight:new w}}return s[t.id]=e,e}}}var R0=0;function C0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function P0(s){let t=new A0,e=function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new w);let i=new w,r=new zt,o=new zt;return{setup:function(a){let l=0,c=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,v=0,x=0,y=0,M=0,_=0;a.sort(C0);for(let T=0,S=a.length;T<S;T++){let D=a[T],H=D.color,O=D.intensity,N=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=H.r*O,c+=H.g*O,h+=H.b*O;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],O);_++}else if(D.isDirectionalLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.directionalShadow[u]=st,n.directionalShadowMap[u]=j,n.directionalShadowMatrix[u]=D.shadow.matrix,m++}n.directional[u]=k,u++}else if(D.isSpotLight){let k=t.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(H).multiplyScalar(O),k.distance=N,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[p]=k;let nt=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,nt.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[p]=nt.matrix,D.castShadow){let st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,n.spotShadow[p]=st,n.spotShadowMap[p]=j,x++}p++}else if(D.isRectAreaLight){let k=t.get(D);k.color.copy(H).multiplyScalar(O),k.halfWidth.set(.5*D.width,0,0),k.halfHeight.set(0,.5*D.height,0),n.rectArea[f]=k,f++}else if(D.isPointLight){let k=t.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let nt=D.shadow,st=e.get(D);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,n.pointShadow[d]=st,n.pointShadowMap[d]=j,n.pointShadowMatrix[d]=D.shadow.matrix,v++}n.point[d]=k,d++}else if(D.isHemisphereLight){let k=t.get(D);k.skyColor.copy(D.color).multiplyScalar(O),k.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[g]=k,g++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===f&&b.hemiLength===g&&b.numDirectionalShadows===m&&b.numPointShadows===v&&b.numSpotShadows===x&&b.numSpotMaps===y&&b.numLightProbes===_||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=_,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=f,b.hemiLength=g,b.numDirectionalShadows=m,b.numPointShadows=v,b.numSpotShadows=x,b.numSpotMaps=y,b.numLightProbes=_,n.version=R0++)},setupView:function(a,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=a.length;g<m;g++){let v=a[g];if(v.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),c++}else if(v.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),u++}else if(v.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),d++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function cd(s){let t=new P0(s),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(r){i.camera=r,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(r){t.setupView(e,r)},pushLight:function(r){e.push(r)},pushShadow:function(r){n.push(r)}}}function L0(s){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),r;return i===void 0?(r=new cd(s),t.set(e,[r])):n>=i.length?(r=new cd(s),i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}var Bc=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function I0(s,t,e){let n=new ks,i=new ut,r=new ut,o=new oe,a=new Bc({depthPacking:3201}),l=new kc,c={},h=e.maxTextureSize,u={[yh]:1,[Mh]:0,[pn]:2},d=new ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new $t;f.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Et(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(b,T){let S=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qe(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,S,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,S,p,g,null)}function y(b,T,S,D){let H=null,O=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)H=O;else if(H=S.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=H.uuid,j=T.uuid,k=c[N];k===void 0&&(k={},c[N]=k);let nt=k[j];nt===void 0&&(nt=H.clone(),k[j]=nt,T.addEventListener("dispose",_)),H=nt}return H.visible=T.visible,H.wireframe=T.wireframe,H.side=D===3?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],H.alphaMap=T.alphaMap,H.alphaTest=T.alphaTest,H.map=T.map,H.clipShadows=T.clipShadows,H.clippingPlanes=T.clippingPlanes,H.clipIntersection=T.clipIntersection,H.displacementMap=T.displacementMap,H.displacementScale=T.displacementScale,H.displacementBias=T.displacementBias,H.wireframeLinewidth=T.wireframeLinewidth,H.linewidth=T.linewidth,S.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(s.properties.get(H).light=S),H}function M(b,T,S,D,H){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&H===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let N=t.update(b),j=b.material;if(Array.isArray(j)){let k=N.groups;for(let nt=0,st=k.length;nt<st;nt++){let it=k[nt],Q=j[it.materialIndex];if(Q&&Q.visible){let ht=y(b,Q,D,H);b.onBeforeShadow(s,b,T,S,N,ht,it),s.renderBufferDirect(S,null,N,ht,b,it),b.onAfterShadow(s,b,T,S,N,ht,it)}}}else if(j.visible){let k=y(b,j,D,H);b.onBeforeShadow(s,b,T,S,N,k,null),s.renderBufferDirect(S,null,N,k,b,null),b.onAfterShadow(s,b,T,S,N,k,null)}}let O=b.children;for(let N=0,j=O.length;N<j;N++)M(O[N],T,S,D,H)}function _(b){b.target.removeEventListener("dispose",_);for(let T in c){let S=c[T],D=b.target.uuid;D in S&&(S[D].dispose(),delete S[D])}}this.render=function(b,T,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let D=s.getRenderTarget(),H=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),N=s.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let j=v!==3&&this.type===3,k=v===3&&this.type!==3;for(let nt=0,st=b.length;nt<st;nt++){let it=b[nt],Q=it.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let ht=Q.getFrameExtents();if(i.multiply(ht),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ht.x),i.x=r.x*ht.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ht.y),i.y=r.y*ht.y,Q.mapSize.y=r.y)),Q.map===null||j===!0||k===!0){let et=this.type!==3?{minFilter:Ln,magFilter:Ln}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qe(i.x,i.y,et),Q.map.texture.name=it.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();let dt=Q.getViewportCount();for(let et=0;et<dt;et++){let ct=Q.getViewport(et);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),N.viewport(o),Q.updateMatrices(it,et),n=Q.getFrustum(),M(T,S,Q.camera,it,this.type)}Q.isPointLightShadow!==!0&&this.type===3&&x(Q,S),Q.needsUpdate=!1}v=this.type,m.needsUpdate=!1,s.setRenderTarget(D,H,O)}}var D0={[Uf]:1,[Of]:6,[Bf]:7,[Ff]:5,[Nf]:0,[Hf]:2,[zf]:4,[kf]:3};function U0(s,t){let e=new function(){let E=!1,F=new oe,U=null,$=new oe(0,0,0,0);return{setMask:function(z){U===z||E||(s.colorMask(z,z,z,z),U=z)},setLocked:function(z){E=z},setClear:function(z,J,P,I,Y){Y===!0&&(z*=I,J*=I,P*=I),F.set(z,J,P,I),$.equals(F)===!1&&(s.clearColor(z,J,P,I),$.copy(F))},reset:function(){E=!1,U=null,$.set(-1,0,0,0)}}},n=new function(){let E=!1,F=!1,U=null,$=null,z=null;return{setReversed:function(J){if(F!==J){let P=t.get("EXT_clip_control");F?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT);let I=z;z=null,this.setClear(I)}F=J},getReversed:function(){return F},setTest:function(J){J?yt(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(J){U===J||E||(s.depthMask(J),U=J)},setFunc:function(J){if(F&&(J=D0[J]),$!==J){switch(J){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}$=J}},setLocked:function(J){E=J},setClear:function(J){z!==J&&(F&&(J=1-J),s.clearDepth(J),z=J)},reset:function(){E=!1,U=null,$=null,z=null,F=!1}}},i=new function(){let E=!1,F=null,U=null,$=null,z=null,J=null,P=null,I=null,Y=null;return{setTest:function(q){E||(q?yt(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(q){F===q||E||(s.stencilMask(q),F=q)},setFunc:function(q,tt,ot){U===q&&$===tt&&z===ot||(s.stencilFunc(q,tt,ot),U=q,$=tt,z=ot)},setOp:function(q,tt,ot){J===q&&P===tt&&I===ot||(s.stencilOp(q,tt,ot),J=q,P=tt,I=ot)},setLocked:function(q){E=q},setClear:function(q){Y!==q&&(s.clearStencil(q),Y=q)},reset:function(){E=!1,F=null,U=null,$=null,z=null,J=null,P=null,I=null,Y=null}}},r=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,x=null,y=null,M=new rt(0,0,0),_=0,b=!1,T=null,S=null,D=null,H=null,O=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,k=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(nt)[1]),j=k>=1):nt.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),j=k>=2);let st=null,it={},Q=s.getParameter(s.SCISSOR_BOX),ht=s.getParameter(s.VIEWPORT),dt=new oe().fromArray(Q),et=new oe().fromArray(ht);function ct(E,F,U,$){let z=new Uint8Array(4),J=s.createTexture();s.bindTexture(E,J),s.texParameteri(E,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(E,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let P=0;P<U;P++)E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY?s.texImage3D(F,0,s.RGBA,1,1,$,0,s.RGBA,s.UNSIGNED_BYTE,z):s.texImage2D(F+P,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,z);return J}let mt={};function yt(E){a[E]!==!0&&(s.enable(E),a[E]=!0)}function vt(E){a[E]!==!1&&(s.disable(E),a[E]=!1)}mt[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),yt(s.DEPTH_TEST),n.setFunc(3),G(!1),L(1),yt(s.CULL_FACE),V(0);let C={[Yi]:s.FUNC_ADD,[yf]:s.FUNC_SUBTRACT,[Mf]:s.FUNC_REVERSE_SUBTRACT};C[103]=s.MIN,C[104]=s.MAX;let A={[_f]:s.ZERO,[bf]:s.ONE,[wf]:s.SRC_COLOR,[jl]:s.SRC_ALPHA,[Cf]:s.SRC_ALPHA_SATURATE,[Af]:s.DST_COLOR,[Tf]:s.DST_ALPHA,[Sf]:s.ONE_MINUS_SRC_COLOR,[Yl]:s.ONE_MINUS_SRC_ALPHA,[Rf]:s.ONE_MINUS_DST_COLOR,[Ef]:s.ONE_MINUS_DST_ALPHA,[Pf]:s.CONSTANT_COLOR,[Lf]:s.ONE_MINUS_CONSTANT_COLOR,[If]:s.CONSTANT_ALPHA,[Df]:s.ONE_MINUS_CONSTANT_ALPHA};function V(E,F,U,$,z,J,P,I,Y,q){if(E!==0){if(d===!1&&(yt(s.BLEND),d=!0),E===5)z=z||F,J=J||U,P=P||$,F===f&&z===v||(s.blendEquationSeparate(C[F],C[z]),f=F,v=z),U===g&&$===m&&J===x&&P===y||(s.blendFuncSeparate(A[U],A[$],A[J],A[P]),g=U,m=$,x=J,y=P),I.equals(M)!==!1&&Y===_||(s.blendColor(I.r,I.g,I.b,Y),M.copy(I),_=Y),p=E,b=!1;else if(E!==p||q!==b){if(f===Yi&&v===Yi||(s.blendEquation(s.FUNC_ADD),f=Yi,v=Yi),q)switch(E){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}g=null,m=null,x=null,y=null,M.set(0,0,0),_=0,p=E,b=q}}else d===!0&&(vt(s.BLEND),d=!1)}function G(E){T!==E&&(E?s.frontFace(s.CW):s.frontFace(s.CCW),T=E)}function L(E){E!==0?(yt(s.CULL_FACE),E!==S&&(E===1?s.cullFace(s.BACK):E===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),S=E}function B(E,F,U){E?(yt(s.POLYGON_OFFSET_FILL),H===F&&O===U||(s.polygonOffset(F,U),H=F,O=U)):vt(s.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:yt,disable:vt,bindFramebuffer:function(E,F){return l[E]!==F&&(s.bindFramebuffer(E,F),l[E]=F,E===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=F),E===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=F),!0)},drawBuffers:function(E,F){let U=h,$=!1;if(E){U=c.get(F),U===void 0&&(U=[],c.set(F,U));let z=E.textures;if(U.length!==z.length||U[0]!==s.COLOR_ATTACHMENT0){for(let J=0,P=z.length;J<P;J++)U[J]=s.COLOR_ATTACHMENT0+J;U.length=z.length,$=!0}}else U[0]!==s.BACK&&(U[0]=s.BACK,$=!0);$&&s.drawBuffers(U)},useProgram:function(E){return u!==E&&(s.useProgram(E),u=E,!0)},setBlending:V,setMaterial:function(E,F){E.side===2?vt(s.CULL_FACE):yt(s.CULL_FACE);let U=E.side===1;F&&(U=!U),G(U),E.blending===1&&E.transparent===!1?V(0):V(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),n.setFunc(E.depthFunc),n.setTest(E.depthTest),n.setMask(E.depthWrite),e.setMask(E.colorWrite);let $=E.stencilWrite;i.setTest($),$&&(i.setMask(E.stencilWriteMask),i.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),i.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),B(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?yt(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:L,setLineWidth:function(E){E!==D&&(j&&s.lineWidth(E),D=E)},setPolygonOffset:B,setScissorTest:function(E){E?yt(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=s.TEXTURE0+N-1),st!==E&&(s.activeTexture(E),st=E)},bindTexture:function(E,F,U){U===void 0&&(U=st===null?s.TEXTURE0+N-1:st);let $=it[U];$===void 0&&($={type:void 0,texture:void 0},it[U]=$),$.type===E&&$.texture===F||(st!==U&&(s.activeTexture(U),st=U),s.bindTexture(E,F||mt[E]),$.type=E,$.texture=F)},unbindTexture:function(){let E=it[st];E!==void 0&&E.type!==void 0&&(s.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,F){let U=o.get(F);U===void 0&&(U=new WeakMap,o.set(F,U));let $=U.get(E);$===void 0&&($=s.getUniformBlockIndex(F,E.name),U.set(E,$))},uniformBlockBinding:function(E,F){let U=o.get(F).get(E);r.get(F)!==U&&(s.uniformBlockBinding(F,U,E.__bindingPointIndex),r.set(F,U))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){dt.equals(E)===!1&&(s.scissor(E.x,E.y,E.z,E.w),dt.copy(E))},viewport:function(E){et.equals(E)===!1&&(s.viewport(E.x,E.y,E.z,E.w),et.copy(E))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),n.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),a={},st=null,it={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,v=null,x=null,y=null,M=new rt(0,0,0),_=0,b=!1,T=null,S=null,D=null,H=null,O=null,dt.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),e.reset(),n.reset(),i.reset()}}}function hd(s,t,e,n){let i=function(r){switch(r){case Ri:case kd:return{byteLength:1,components:1};case Nr:case Hd:case On:return{byteLength:2,components:1};case bh:case wh:return{byteLength:2,components:4};case Ki:case _h:case qn:return{byteLength:4,components:1};case zd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}(n);switch(e){case Vd:case Wd:return s*t;case qd:return s*t*2;case Sh:case Th:return s*t/i.components*i.byteLength;case Xd:case Eh:return s*t*2/i.components*i.byteLength;case Gd:return s*t*3/i.components*i.byteLength;case Xn:case Ah:return s*t*4/i.components*i.byteLength;case qa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ja:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ql:case ec:return Math.max(s,16)*Math.max(t,8)/4;case Jl:case tc:return Math.max(s,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sc:case rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $a:case yc:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case jd:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*8;case bc:case wc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,A){return p?new OffscreenCanvas(C,A):Ja("canvas")}function g(C,A,V){let G=1,L=vt(C);if((L.width>V||L.height>V)&&(G=V/Math.max(L.width,L.height)),G<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let B=Math.floor(G*L.width),E=Math.floor(G*L.height);u===void 0&&(u=f(B,E));let F=A?f(B,E):u;return F.width=B,F.height=E,F.getContext("2d").drawImage(C,0,0,B,E),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+B+"x"+E+")."),F}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),C}return C}function m(C){return C.generateMipmaps}function v(C){s.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,A,V,G,L=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let B=A;if(A===s.RED&&(V===s.FLOAT&&(B=s.R32F),V===s.HALF_FLOAT&&(B=s.R16F),V===s.UNSIGNED_BYTE&&(B=s.R8)),A===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(B=s.R8UI),V===s.UNSIGNED_SHORT&&(B=s.R16UI),V===s.UNSIGNED_INT&&(B=s.R32UI),V===s.BYTE&&(B=s.R8I),V===s.SHORT&&(B=s.R16I),V===s.INT&&(B=s.R32I)),A===s.RG&&(V===s.FLOAT&&(B=s.RG32F),V===s.HALF_FLOAT&&(B=s.RG16F),V===s.UNSIGNED_BYTE&&(B=s.RG8)),A===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(B=s.RG8UI),V===s.UNSIGNED_SHORT&&(B=s.RG16UI),V===s.UNSIGNED_INT&&(B=s.RG32UI),V===s.BYTE&&(B=s.RG8I),V===s.SHORT&&(B=s.RG16I),V===s.INT&&(B=s.RG32I)),A===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(B=s.RGB8UI),V===s.UNSIGNED_SHORT&&(B=s.RGB16UI),V===s.UNSIGNED_INT&&(B=s.RGB32UI),V===s.BYTE&&(B=s.RGB8I),V===s.SHORT&&(B=s.RGB16I),V===s.INT&&(B=s.RGB32I)),A===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(B=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(B=s.RGBA16UI),V===s.UNSIGNED_INT&&(B=s.RGBA32UI),V===s.BYTE&&(B=s.RGBA8I),V===s.SHORT&&(B=s.RGBA16I),V===s.INT&&(B=s.RGBA32I)),A===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(B=s.RGB9_E5),A===s.RGBA){let E=L?Eo:te.getTransfer(G);V===s.FLOAT&&(B=s.RGBA32F),V===s.HALF_FLOAT&&(B=s.RGBA16F),V===s.UNSIGNED_BYTE&&(B=E===ae?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return B!==s.R16F&&B!==s.R32F&&B!==s.RG16F&&B!==s.RG32F&&B!==s.RGBA16F&&B!==s.RGBA32F||t.get("EXT_color_buffer_float"),B}function M(C,A){let V;return C?A===null||A===Ki||A===Ns?V=s.DEPTH24_STENCIL8:A===qn?V=s.DEPTH32F_STENCIL8:A===Nr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ki||A===Ns?V=s.DEPTH_COMPONENT24:A===qn?V=s.DEPTH_COMPONENT32F:A===Nr&&(V=s.DEPTH_COMPONENT16),V}function _(C,A){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ln&&C.minFilter!==ai?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function b(C){let A=C.target;A.removeEventListener("dispose",b),function(V){let G=n.get(V);if(G.__webglInit===void 0)return;let L=V.source,B=d.get(L);if(B){let E=B[G.__cacheKey];E.usedTimes--,E.usedTimes===0&&S(V),Object.keys(B).length===0&&d.delete(L)}n.remove(V)}(A),A.isVideoTexture&&h.delete(A)}function T(C){let A=C.target;A.removeEventListener("dispose",T),function(V){let G=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(G.__webglFramebuffer[B]))for(let E=0;E<G.__webglFramebuffer[B].length;E++)s.deleteFramebuffer(G.__webglFramebuffer[B][E]);else s.deleteFramebuffer(G.__webglFramebuffer[B]);G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer[B])}else{if(Array.isArray(G.__webglFramebuffer))for(let B=0;B<G.__webglFramebuffer.length;B++)s.deleteFramebuffer(G.__webglFramebuffer[B]);else s.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&s.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&s.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let B=0;B<G.__webglColorRenderbuffer.length;B++)G.__webglColorRenderbuffer[B]&&s.deleteRenderbuffer(G.__webglColorRenderbuffer[B]);G.__webglDepthRenderbuffer&&s.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let L=V.textures;for(let B=0,E=L.length;B<E;B++){let F=n.get(L[B]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(L[B])}n.remove(V)}(A)}function S(C){let A=n.get(C);s.deleteTexture(A.__webglTexture);let V=C.source;delete d.get(V)[A.__cacheKey],o.memory.textures--}let D=0;function H(C,A){let V=n.get(C);if(C.isVideoTexture&&function(G){let L=o.render.frame;h.get(G)!==L&&(h.set(G,L),G.update())}(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let G=C.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void st(V,C,A);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+A)}let O={[li]:s.REPEAT,[Ur]:s.CLAMP_TO_EDGE,[Kl]:s.MIRRORED_REPEAT},N={[Ln]:s.NEAREST,[Vf]:s.NEAREST_MIPMAP_NEAREST,[ca]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[cl]:s.LINEAR_MIPMAP_NEAREST,[Ei]:s.LINEAR_MIPMAP_LINEAR},j={[Gf]:s.NEVER,[Zf]:s.ALWAYS,[Wf]:s.LESS,[Xf]:s.LEQUAL,[qf]:s.EQUAL,[$f]:s.GEQUAL,[jf]:s.GREATER,[Yf]:s.NOTEQUAL};function k(C,A){if(A.type!==qn||t.has("OES_texture_float_linear")!==!1||A.magFilter!==ai&&A.magFilter!==cl&&A.magFilter!==ca&&A.magFilter!==Ei&&A.minFilter!==ai&&A.minFilter!==cl&&A.minFilter!==ca&&A.minFilter!==Ei||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,O[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,O[A.wrapT]),C!==s.TEXTURE_3D&&C!==s.TEXTURE_2D_ARRAY||s.texParameteri(C,s.TEXTURE_WRAP_R,O[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,N[A.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,N[A.minFilter]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ln||A.minFilter!==ca&&A.minFilter!==Ei||A.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function nt(C,A){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",b));let G=A.source,L=d.get(G);L===void 0&&(L={},d.set(G,L));let B=function(E){let F=[];return F.push(E.wrapS),F.push(E.wrapT),F.push(E.wrapR||0),F.push(E.magFilter),F.push(E.minFilter),F.push(E.anisotropy),F.push(E.internalFormat),F.push(E.format),F.push(E.type),F.push(E.generateMipmaps),F.push(E.premultiplyAlpha),F.push(E.flipY),F.push(E.unpackAlignment),F.push(E.colorSpace),F.join()}(A);if(B!==C.__cacheKey){L[B]===void 0&&(L[B]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),L[B].usedTimes++;let E=L[C.__cacheKey];E!==void 0&&(L[C.__cacheKey].usedTimes--,E.usedTimes===0&&S(A)),C.__cacheKey=B,C.__webglTexture=L[B].texture}return V}function st(C,A,V){let G=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(G=s.TEXTURE_3D);let L=nt(C,A),B=A.source;e.bindTexture(G,C.__webglTexture,s.TEXTURE0+V);let E=n.get(B);if(B.version!==E.__version||L===!0){e.activeTexture(s.TEXTURE0+V);let F=te.getPrimaries(te.workingColorSpace),U=A.colorSpace===Rs?null:te.getPrimaries(A.colorSpace),$=A.colorSpace===Rs||F===U?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let z=g(A.image,!1,i.maxTextureSize);z=yt(A,z);let J=r.convert(A.format,A.colorSpace),P=r.convert(A.type),I,Y=y(A.internalFormat,J,P,A.colorSpace,A.isVideoTexture);k(G,A);let q=A.mipmaps,tt=A.isVideoTexture!==!0,ot=E.__version===void 0||L===!0,pt=B.dataReady,xt=_(A,z);if(A.isDepthTexture)Y=M(A.format===Os,A.type),ot&&(tt?e.texStorage2D(s.TEXTURE_2D,1,Y,z.width,z.height):e.texImage2D(s.TEXTURE_2D,0,Y,z.width,z.height,0,J,P,null));else if(A.isDataTexture)if(q.length>0){tt&&ot&&e.texStorage2D(s.TEXTURE_2D,xt,Y,q[0].width,q[0].height);for(let ft=0,Pt=q.length;ft<Pt;ft++)I=q[ft],tt?pt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,I.width,I.height,J,P,I.data):e.texImage2D(s.TEXTURE_2D,ft,Y,I.width,I.height,0,J,P,I.data);A.generateMipmaps=!1}else tt?(ot&&e.texStorage2D(s.TEXTURE_2D,xt,Y,z.width,z.height),pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,z.width,z.height,J,P,z.data)):e.texImage2D(s.TEXTURE_2D,0,Y,z.width,z.height,0,J,P,z.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){tt&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Y,q[0].width,q[0].height,z.depth);for(let ft=0,Pt=q.length;ft<Pt;ft++)if(I=q[ft],A.format!==Xn)if(J!==null)if(tt){if(pt)if(A.layerUpdates.size>0){let Lt=hd(I.width,I.height,A.format,A.type);for(let Bt of A.layerUpdates){let gt=I.data.subarray(Bt*Lt/I.data.BYTES_PER_ELEMENT,(Bt+1)*Lt/I.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,Bt,I.width,I.height,1,J,gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,I.width,I.height,z.depth,J,I.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,Y,I.width,I.height,z.depth,0,I.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,I.width,I.height,z.depth,J,P,I.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,Y,I.width,I.height,z.depth,0,J,P,I.data)}else{tt&&ot&&e.texStorage2D(s.TEXTURE_2D,xt,Y,q[0].width,q[0].height);for(let ft=0,Pt=q.length;ft<Pt;ft++)I=q[ft],A.format!==Xn?J!==null?tt?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,I.width,I.height,J,I.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,Y,I.width,I.height,0,I.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?pt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,I.width,I.height,J,P,I.data):e.texImage2D(s.TEXTURE_2D,ft,Y,I.width,I.height,0,J,P,I.data)}else if(A.isDataArrayTexture)if(tt){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,Y,z.width,z.height,z.depth),pt)if(A.layerUpdates.size>0){let ft=hd(z.width,z.height,A.format,A.type);for(let Pt of A.layerUpdates){let Lt=z.data.subarray(Pt*ft/z.data.BYTES_PER_ELEMENT,(Pt+1)*ft/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pt,z.width,z.height,1,J,P,Lt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,J,P,z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Y,z.width,z.height,z.depth,0,J,P,z.data);else if(A.isData3DTexture)tt?(ot&&e.texStorage3D(s.TEXTURE_3D,xt,Y,z.width,z.height,z.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,J,P,z.data)):e.texImage3D(s.TEXTURE_3D,0,Y,z.width,z.height,z.depth,0,J,P,z.data);else if(A.isFramebufferTexture){if(ot)if(tt)e.texStorage2D(s.TEXTURE_2D,xt,Y,z.width,z.height);else{let ft=z.width,Pt=z.height;for(let Lt=0;Lt<xt;Lt++)e.texImage2D(s.TEXTURE_2D,Lt,Y,ft,Pt,0,J,P,null),ft>>=1,Pt>>=1}}else if(q.length>0){if(tt&&ot){let ft=vt(q[0]);e.texStorage2D(s.TEXTURE_2D,xt,Y,ft.width,ft.height)}for(let ft=0,Pt=q.length;ft<Pt;ft++)I=q[ft],tt?pt&&e.texSubImage2D(s.TEXTURE_2D,ft,0,0,J,P,I):e.texImage2D(s.TEXTURE_2D,ft,Y,J,P,I);A.generateMipmaps=!1}else if(tt){if(ot){let ft=vt(z);e.texStorage2D(s.TEXTURE_2D,xt,Y,ft.width,ft.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,J,P,z)}else e.texImage2D(s.TEXTURE_2D,0,Y,J,P,z);m(A)&&v(G),E.__version=B.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function it(C,A,V,G,L,B){let E=r.convert(V.format,V.colorSpace),F=r.convert(V.type),U=y(V.internalFormat,E,F,V.colorSpace),$=n.get(A),z=n.get(V);if(z.__renderTarget=A,!$.__hasExternalTextures){let J=Math.max(1,A.width>>B),P=Math.max(1,A.height>>B);L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?e.texImage3D(L,B,U,J,P,A.depth,0,E,F,null):e.texImage2D(L,B,U,J,P,0,E,F,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),mt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,L,z.__webglTexture,0,ct(A)):(L===s.TEXTURE_2D||L>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,L,z.__webglTexture,B),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Q(C,A,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let G=A.depthTexture,L=G&&G.isDepthTexture?G.type:null,B=M(A.stencilBuffer,L),E=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=ct(A);mt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,F,B,A.width,A.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,F,B,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,B,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,E,s.RENDERBUFFER,C)}else{let G=A.textures;for(let L=0;L<G.length;L++){let B=G[L],E=r.convert(B.format,B.colorSpace),F=r.convert(B.type),U=y(B.internalFormat,E,F,B.colorSpace),$=ct(A);V&&mt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$,U,A.width,A.height):mt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$,U,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,U,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(C){let A=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let G=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),G){let L=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,G.removeEventListener("dispose",L)};G.addEventListener("dispose",L),A.__depthDisposeCallback=L}A.__boundDepthTexture=G}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,G),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(L.depthTexture);B.__renderTarget=L,B.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),H(L.depthTexture,0);let E=B.__webglTexture,F=ct(L);if(L.depthTexture.format===Or)mt(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,E,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,E,0);else{if(L.depthTexture.format!==Os)throw new Error("Unknown depthTexture format");mt(L)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,E,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,E,0)}})(A.__webglFramebuffer,C)}else if(V){A.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[G]),A.__webglDepthbuffer[G]===void 0)A.__webglDepthbuffer[G]=s.createRenderbuffer(),Q(A.__webglDepthbuffer[G],C,!1);else{let L=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=A.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,B),s.framebufferRenderbuffer(s.FRAMEBUFFER,L,s.RENDERBUFFER,B)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Q(A.__webglDepthbuffer,C,!1);else{let G=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,L=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,L),s.framebufferRenderbuffer(s.FRAMEBUFFER,G,s.RENDERBUFFER,L)}e.bindFramebuffer(s.FRAMEBUFFER,null)}let dt=[],et=[];function ct(C){return Math.min(i.maxSamples,C.samples)}function mt(C){let A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function yt(C,A){let V=C.colorSpace,G=C.format,L=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==js&&V!==Rs&&(te.getTransfer(V)===ae?G===Xn&&L===Ri||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=function(){let C=D;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),D+=1,C},this.resetTextureUnits=function(){D=0},this.setTexture2D=H,this.setTexture2DArray=function(C,A){let V=n.get(C);C.version>0&&V.__version!==C.version?st(V,C,A):e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+A)},this.setTexture3D=function(C,A){let V=n.get(C);C.version>0&&V.__version!==C.version?st(V,C,A):e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+A)},this.setTextureCube=function(C,A){let V=n.get(C);C.version>0&&V.__version!==C.version?function(G,L,B){if(L.image.length!==6)return;let E=nt(G,L),F=L.source;e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+B);let U=n.get(F);if(F.version!==U.__version||E===!0){e.activeTexture(s.TEXTURE0+B);let $=te.getPrimaries(te.workingColorSpace),z=L.colorSpace===Rs?null:te.getPrimaries(L.colorSpace),J=L.colorSpace===Rs||$===z?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,L.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,L.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let P=L.isCompressedTexture||L.image[0].isCompressedTexture,I=L.image[0]&&L.image[0].isDataTexture,Y=[];for(let gt=0;gt<6;gt++)Y[gt]=P||I?I?L.image[gt].image:L.image[gt]:g(L.image[gt],!0,i.maxCubemapSize),Y[gt]=yt(L,Y[gt]);let q=Y[0],tt=r.convert(L.format,L.colorSpace),ot=r.convert(L.type),pt=y(L.internalFormat,tt,ot,L.colorSpace),xt=L.isVideoTexture!==!0,ft=U.__version===void 0||E===!0,Pt=F.dataReady,Lt,Bt=_(L,q);if(k(s.TEXTURE_CUBE_MAP,L),P){xt&&ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,pt,q.width,q.height);for(let gt=0;gt<6;gt++){Lt=Y[gt].mipmaps;for(let wt=0;wt<Lt.length;wt++){let Nt=Lt[wt];L.format!==Xn?tt!==null?xt?Pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt,0,0,Nt.width,Nt.height,tt,Nt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt,pt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt,0,0,Nt.width,Nt.height,tt,ot,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt,pt,Nt.width,Nt.height,0,tt,ot,Nt.data)}}}else{if(Lt=L.mipmaps,xt&&ft){Lt.length>0&&Bt++;let gt=vt(Y[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(I){xt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Y[gt].width,Y[gt].height,tt,ot,Y[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Y[gt].width,Y[gt].height,0,tt,ot,Y[gt].data);for(let wt=0;wt<Lt.length;wt++){let Nt=Lt[wt].image[gt].image;xt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt+1,0,0,Nt.width,Nt.height,tt,ot,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt+1,pt,Nt.width,Nt.height,0,tt,ot,Nt.data)}}else{xt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,tt,ot,Y[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,tt,ot,Y[gt]);for(let wt=0;wt<Lt.length;wt++){let Nt=Lt[wt];xt?Pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt+1,0,0,tt,ot,Nt.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,wt+1,pt,tt,ot,Nt.image[gt])}}}m(L)&&v(s.TEXTURE_CUBE_MAP),U.__version=F.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}(V,C,A):e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+A)},this.rebindTextures=function(C,A,V){let G=n.get(C);A!==void 0&&it(G.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ht(C)},this.setupRenderTarget=function(C){let A=C.texture,V=n.get(C),G=n.get(A);C.addEventListener("dispose",T);let L=C.textures,B=C.isWebGLCubeRenderTarget===!0,E=L.length>1;if(E||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=A.version,o.memory.textures++),B){V.__webglFramebuffer=[];for(let F=0;F<6;F++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[F]=[];for(let U=0;U<A.mipmaps.length;U++)V.__webglFramebuffer[F][U]=s.createFramebuffer()}else V.__webglFramebuffer[F]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let F=0;F<A.mipmaps.length;F++)V.__webglFramebuffer[F]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(E)for(let F=0,U=L.length;F<U;F++){let $=n.get(L[F]);$.__webglTexture===void 0&&($.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&mt(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let F=0;F<L.length;F++){let U=L[F];V.__webglColorRenderbuffer[F]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[F]);let $=r.convert(U.format,U.colorSpace),z=r.convert(U.type),J=y(U.internalFormat,$,z,U.colorSpace,C.isXRRenderTarget===!0),P=ct(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,P,J,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+F,s.RENDERBUFFER,V.__webglColorRenderbuffer[F])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Q(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),k(s.TEXTURE_CUBE_MAP,A);for(let F=0;F<6;F++)if(A.mipmaps&&A.mipmaps.length>0)for(let U=0;U<A.mipmaps.length;U++)it(V.__webglFramebuffer[F][U],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+F,U);else it(V.__webglFramebuffer[F],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);m(A)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(E){for(let F=0,U=L.length;F<U;F++){let $=L[F],z=n.get($);e.bindTexture(s.TEXTURE_2D,z.__webglTexture),k(s.TEXTURE_2D,$),it(V.__webglFramebuffer,C,$,s.COLOR_ATTACHMENT0+F,s.TEXTURE_2D,0),m($)&&v(s.TEXTURE_2D)}e.unbindTexture()}else{let F=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(F,G.__webglTexture),k(F,A),A.mipmaps&&A.mipmaps.length>0)for(let U=0;U<A.mipmaps.length;U++)it(V.__webglFramebuffer[U],C,A,s.COLOR_ATTACHMENT0,F,U);else it(V.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,F,0);m(A)&&v(F),e.unbindTexture()}C.depthBuffer&&ht(C)},this.updateRenderTargetMipmap=function(C){let A=C.textures;for(let V=0,G=A.length;V<G;V++){let L=A[V];if(m(L)){let B=x(C),E=n.get(L).__webglTexture;e.bindTexture(B,E),v(B),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(mt(C)===!1){let A=C.textures,V=C.width,G=C.height,L=s.COLOR_BUFFER_BIT,B=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,E=n.get(C),F=A.length>1;if(F)for(let U=0;U<A.length;U++)e.bindFramebuffer(s.FRAMEBUFFER,E.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+U,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+U,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,E.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,E.__webglFramebuffer);for(let U=0;U<A.length;U++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(L|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(L|=s.STENCIL_BUFFER_BIT)),F){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,E.__webglColorRenderbuffer[U]);let $=n.get(A[U]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,V,G,0,0,V,G,L,s.NEAREST),l===!0&&(dt.length=0,et.length=0,dt.push(s.COLOR_ATTACHMENT0+U),C.depthBuffer&&C.resolveDepthBuffer===!1&&(dt.push(B),et.push(B),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,et)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),F)for(let U=0;U<A.length;U++){e.bindFramebuffer(s.FRAMEBUFFER,E.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+U,s.RENDERBUFFER,E.__webglColorRenderbuffer[U]);let $=n.get(A[U]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+U,s.TEXTURE_2D,$,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,E.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=it,this.useMultisampledRTT=mt}function O0(s,t){return{convert:function(e,n=""){let i,r=te.getTransfer(n);if(e===Ri)return s.UNSIGNED_BYTE;if(e===bh)return s.UNSIGNED_SHORT_4_4_4_4;if(e===wh)return s.UNSIGNED_SHORT_5_5_5_1;if(e===zd)return s.UNSIGNED_INT_5_9_9_9_REV;if(e===kd)return s.BYTE;if(e===Hd)return s.SHORT;if(e===Nr)return s.UNSIGNED_SHORT;if(e===_h)return s.INT;if(e===Ki)return s.UNSIGNED_INT;if(e===qn)return s.FLOAT;if(e===On)return s.HALF_FLOAT;if(e===Vd)return s.ALPHA;if(e===Gd)return s.RGB;if(e===Xn)return s.RGBA;if(e===Wd)return s.LUMINANCE;if(e===qd)return s.LUMINANCE_ALPHA;if(e===Or)return s.DEPTH_COMPONENT;if(e===Os)return s.DEPTH_STENCIL;if(e===Sh)return s.RED;if(e===Th)return s.RED_INTEGER;if(e===Xd)return s.RG;if(e===Eh)return s.RG_INTEGER;if(e===Ah)return s.RGBA_INTEGER;if(e===qa||e===Xa||e===ja||e===Ya)if(r===ae){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===qa)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===Xa)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===ja)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Ya)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===qa)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===Xa)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===ja)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Ya)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Jl||e===Ql||e===tc||e===ec){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===Jl)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Ql)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===tc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===ec)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===nc||e===ic||e===sc){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===nc||e===ic)return r===ae?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===sc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(e===rc||e===ac||e===oc||e===lc||e===cc||e===hc||e===uc||e===dc||e===pc||e===fc||e===mc||e===gc||e===vc||e===xc){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===rc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===ac)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===oc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===lc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===cc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===hc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===uc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===dc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===pc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===fc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===mc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===gc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===vc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===xc)return r===ae?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===$a||e===yc||e===Mc){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===$a)return r===ae?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===yc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Mc)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===jd||e===_c||e===bc||e===wc){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===$a)return i.COMPRESSED_RED_RGTC1_EXT;if(e===_c)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===bc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===wc)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Ns?s.UNSIGNED_INT_24_8:s[e]!==void 0?s[e]:null}}}var Hc=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ce=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new rn;t.properties.get(i).__webglTexture=e.texture,e.depthNear==n.depthNear&&e.depthFar==n.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ue({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends Ci{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new zc,m=e.getContextAttributes(),v=null,x=null,y=[],M=[],_=new ut,b=null,T=new Fe;T.viewport=new oe;let S=new Fe;S.viewport=new oe;let D=[T,S],H=new Hc,O=null,N=null;function j(et){let ct=M.indexOf(et.inputSource);if(ct===-1)return;let mt=y[ct];mt!==void 0&&(mt.update(et.inputSource,et.frame,c||o),mt.dispatchEvent({type:et.type,data:et.inputSource}))}function k(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",nt);for(let et=0;et<y.length;et++){let ct=M[et];ct!==null&&(M[et]=null,y[et].disconnect(ct))}O=null,N=null,g.reset(),t.setRenderTarget(v),p=null,d=null,u=null,i=null,x=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}function nt(et){for(let ct=0;ct<et.removed.length;ct++){let mt=et.removed[ct],yt=M.indexOf(mt);yt>=0&&(M[yt]=null,y[yt].disconnect(mt))}for(let ct=0;ct<et.added.length;ct++){let mt=et.added[ct],yt=M.indexOf(mt);if(yt===-1){for(let C=0;C<y.length;C++){if(C>=M.length){M.push(mt),yt=C;break}if(M[C]===null){M[C]=mt,yt=C;break}}if(yt===-1)break}let vt=y[yt];vt&&vt.connect(mt)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ct=y[et];return ct===void 0&&(ct=new Lr,y[et]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(et){let ct=y[et];return ct===void 0&&(ct=new Lr,y[et]=ct),ct.getGripSpace()},this.getHand=function(et){let ct=y[et];return ct===void 0&&(ct=new Lr,y[et]=ct),ct.getHandSpace()},this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",k),i.addEventListener("inputsourceschange",nt),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),i.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Qe(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,mt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?Os:Or,mt=m.stencil?Ns:Ki);let vt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(vt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Qe(d.textureWidth,d.textureHeight,{format:Xn,type:Ri,depthTexture:new so(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),dt.setContext(i),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let st=new w,it=new w;function Q(et,ct){ct===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ct.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let ct=et.near,mt=et.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),H.near=S.near=T.near=ct,H.far=S.far=T.far=mt,O===H.near&&N===H.far||(i.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,N=H.far),T.layers.mask=2|et.layers.mask,S.layers.mask=4|et.layers.mask,H.layers.mask=T.layers.mask|S.layers.mask;let yt=et.parent,vt=H.cameras;Q(H,yt);for(let C=0;C<vt.length;C++)Q(vt[C],yt);vt.length===2?function(C,A,V){st.setFromMatrixPosition(A.matrixWorld),it.setFromMatrixPosition(V.matrixWorld);let G=st.distanceTo(it),L=A.projectionMatrix.elements,B=V.projectionMatrix.elements,E=L[14]/(L[10]-1),F=L[14]/(L[10]+1),U=(L[9]+1)/L[5],$=(L[9]-1)/L[5],z=(L[8]-1)/L[0],J=(B[8]+1)/B[0],P=E*z,I=E*J,Y=G/(-z+J),q=Y*-z;if(A.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(q),C.translateZ(Y),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),L[10]===-1)C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let tt=E+Y,ot=F+Y,pt=P-q,xt=I+(G-q),ft=U*F/ot*tt,Pt=$*F/ot*tt;C.projectionMatrix.makePerspective(pt,xt,ft,Pt,tt,ot),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}(H,T,S):H.projectionMatrix.copy(T.projectionMatrix),function(C,A,V){V===null?C.matrix.copy(A.matrixWorld):(C.matrix.copy(V.matrixWorld),C.matrix.invert(),C.matrix.multiply(A.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Fr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}(et,H,yt)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)};let ht=null,dt=new Kd;dt.setAnimationLoop(function(et,ct){if(h=ct.getViewerPose(c||o),f=ct,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let yt=!1;mt.length!==H.cameras.length&&(H.cameras.length=0,yt=!0);for(let C=0;C<mt.length;C++){let A=mt[C],V=null;if(p!==null)V=p.getViewport(A);else{let L=u.getViewSubImage(d,A);V=L.viewport,C===0&&(t.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(x))}let G=D[C];G===void 0&&(G=new Fe,G.layers.enable(C),G.viewport=new oe,D[C]=G),G.matrix.fromArray(A.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(A.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(V.x,V.y,V.width,V.height),C===0&&(H.matrix.copy(G.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),yt===!0&&H.cameras.push(G)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let C=u.getDepthInformation(mt[0]);C&&C.isValid&&C.texture&&g.init(t,C,i.renderState)}}for(let mt=0;mt<y.length;mt++){let yt=M[mt],vt=y[mt];yt!==null&&vt!==void 0&&vt.update(yt,ct,c||o)}ht&&ht(et,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),f=null}),this.setAnimationLoop=function(et){ht=et},this.dispose=function(){}}},Xi=new Pe,B0=new zt;function k0(s,t){function e(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,e(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,e(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,e(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===1&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,e(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===1&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,e(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,e(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,e(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=t.get(r),a=o.envMap,l=o.envMapRotation;a&&(i.envMap.value=a,Xi.copy(l),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),i.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(Xi)),i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap&&(i.lightMap.value=r.lightMap,i.lightMapIntensity.value=r.lightMapIntensity,e(r.lightMap,i.lightMapTransform)),r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,e(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,Zd(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,a,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(i,r):r.isMeshToonMaterial?(n(i,r),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(i,r)):r.isMeshPhongMaterial?(n(i,r),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(i,r)):r.isMeshStandardMaterial?(n(i,r),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(i,r),r.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))}(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))}(i,r),r.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(i,r)):r.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,r,o,a):r.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function H0(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=o.indexOf(d.__bindingPointIndex);o.splice(p,1),s.deleteBuffer(i[d.id]),delete i[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&(function(m){let v=m.uniforms,x=0,y=16;for(let _=0,b=v.length;_<b;_++){let T=Array.isArray(v[_])?v[_]:[v[_]];for(let S=0,D=T.length;S<D;S++){let H=T[S],O=Array.isArray(H.value)?H.value:[H.value];for(let N=0,j=O.length;N<j;N++){let k=c(O[N]),nt=x%y,st=nt%k.boundary,it=nt+st;x+=st,it!==0&&y-it<k.storage&&(x+=y-it),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=k.storage}}}let M=x%y;M>0&&(x+=y-M),m.__size=x,m.__cache={}}(u),p=function(m){let v=function(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=v;let x=s.createBuffer(),y=m.__size,M=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=t.render.frame;r[u.id]!==g&&(function(m){let v=i[m.id],x=m.uniforms,y=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let M=0,_=x.length;M<_;M++){let b=Array.isArray(x[M])?x[M]:[x[M]];for(let T=0,S=b.length;T<S;T++){let D=b[T];if(l(D,M,T,y)===!0){let H=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],N=0;for(let j=0;j<O.length;j++){let k=O[j],nt=c(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,H+N,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,N),N+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}(u),r[u.id]=g)},dispose:function(){for(let u in i)s.deleteBuffer(i[u]);o=[],i={},r={}}}}var zs=class{constructor(t={}){let{canvas:e=Kf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=0,this.toneMappingExposure=1;let M=this,_=!1,b=0,T=0,S=null,D=-1,H=null,O=new oe,N=new oe,j=null,k=new rt(0),nt=0,st=e.width,it=e.height,Q=1,ht=null,dt=null,et=new oe(0,0,st,it),ct=new oe(0,0,st,it),mt=!1,yt=new ks,vt=!1,C=!1,A=new zt,V=new zt,G=new w,L=new oe,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function F(){return S===null?Q:1}let U,$,z,J,P,I,Y,q,tt,ot,pt,xt,ft,Pt,Lt,Bt,gt,wt,Nt,Ht,Mt,bt,Xt,ne,W=n;function fe(R,K){return e.getContext(R,K)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xl}`),e.addEventListener("webglcontextlost",vn,!1),e.addEventListener("webglcontextrestored",Xe,!1),e.addEventListener("webglcontextcreationerror",sn,!1),W===null){let K="webgl2";if(W=fe(K,R),W===null)throw fe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function zn(){U=new _m(W),U.init(),bt=new O0(W,U),$=new vm(W,U,t,bt),z=new U0(W,U),$.reverseDepthBuffer&&d&&z.buffers.depth.setReversed(!0),J=new Sm(W),P=new S0,I=new N0(W,U,z,P,$,bt,J),Y=new ym(M),q=new Mm(M),tt=new dm(W),Xt=new mm(W,tt),ot=new bm(W,tt,J,Xt),pt=new Em(W,ot,tt,J),Nt=new Tm(W,$,I),Bt=new xm(P),xt=new w0(M,Y,q,U,$,Xt,Bt),ft=new k0(M,P),Pt=new E0,Lt=new L0(U),wt=new fm(M,Y,q,z,pt,p,l),gt=new I0(M,pt,$),ne=new H0(W,J,$,z),Ht=new gm(W,U,J),Mt=new wm(W,U,J),J.programs=xt.programs,M.capabilities=$,M.extensions=U,M.properties=P,M.renderLists=Pt,M.shadowMap=gt,M.state=z,M.info=J}zn();let Jt=new Vc(M,W);function vn(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=J.autoReset,K=gt.enabled,at=gt.autoUpdate,Z=gt.needsUpdate,X=gt.type;zn(),J.autoReset=R,gt.enabled=K,gt.autoUpdate=at,gt.needsUpdate=Z,gt.type=X}function sn(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Jn(R){let K=R.target;K.removeEventListener("dispose",Jn),function(at){(function(Z){let X=P.get(Z).programs;X!==void 0&&(X.forEach(function(lt){xt.releaseProgram(lt)}),Z.isShaderMaterial&&xt.releaseShaderCache(Z))})(at),P.remove(at)}(K)}function Vn(R,K,at){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,Bi(R,K,at),R.side=0,R.needsUpdate=!0,Bi(R,K,at),R.side=2):Bi(R,K,at)}this.xr=Jt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=U.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=U.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(st,it,!1))},this.getSize=function(R){return R.set(st,it)},this.setSize=function(R,K,at=!0){Jt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(st=R,it=K,e.width=Math.floor(R*Q),e.height=Math.floor(K*Q),at===!0&&(e.style.width=R+"px",e.style.height=K+"px"),this.setViewport(0,0,R,K))},this.getDrawingBufferSize=function(R){return R.set(st*Q,it*Q).floor()},this.setDrawingBufferSize=function(R,K,at){st=R,it=K,Q=at,e.width=Math.floor(R*at),e.height=Math.floor(K*at),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,K,at,Z){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,K,at,Z),z.viewport(O.copy(et).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,K,at,Z){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,K,at,Z),z.scissor(N.copy(ct).multiplyScalar(Q).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(R){z.setScissorTest(mt=R)},this.setOpaqueSort=function(R){ht=R},this.setTransparentSort=function(R){dt=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(R=!0,K=!0,at=!0){let Z=0;if(R){let X=!1;if(S!==null){let lt=S.texture.format;X=lt===Ah||lt===Eh||lt===Th}if(X){let lt=S.texture.type,St=lt===Ri||lt===Ki||lt===Nr||lt===Ns||lt===bh||lt===wh,Ct=wt.getClearColor(),It=wt.getClearAlpha(),Ot=Ct.r,At=Ct.g,Rt=Ct.b;St?(f[0]=Ot,f[1]=At,f[2]=Rt,f[3]=It,W.clearBufferuiv(W.COLOR,0,f)):(g[0]=Ot,g[1]=At,g[2]=Rt,g[3]=It,W.clearBufferiv(W.COLOR,0,g))}else Z|=W.COLOR_BUFFER_BIT}K&&(Z|=W.DEPTH_BUFFER_BIT),at&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vn,!1),e.removeEventListener("webglcontextrestored",Xe,!1),e.removeEventListener("webglcontextcreationerror",sn,!1),Pt.dispose(),Lt.dispose(),P.dispose(),Y.dispose(),q.dispose(),pt.dispose(),Xt.dispose(),ne.dispose(),xt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",os),Jt.removeEventListener("sessionend",lr),He.stop()},this.renderBufferDirect=function(R,K,at,Z,X,lt){K===null&&(K=B);let St=X.isMesh&&X.matrixWorld.determinant()<0,Ct=function(Qt,Ze,ze,Zt,Gt){Ze.isScene!==!0&&(Ze=B),I.resetTextureUnits();let Sn=Ze.fog,il=Zt.isMeshStandardMaterial?Ze.environment:null,fr=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:js,cs=(Zt.isMeshStandardMaterial?q:Y).get(Zt.envMap||il),sl=Zt.vertexColors===!0&&!!ze.attributes.color&&ze.attributes.color.itemSize===4,rl=!!ze.attributes.tangent&&(!!Zt.normalMap||Zt.anisotropy>0),al=!!ze.morphAttributes.position,xi=!!ze.morphAttributes.normal,gf=!!ze.morphAttributes.color,du=0;Zt.toneMapped&&(S!==null&&S.isXRRenderTarget!==!0||(du=M.toneMapping));let pu=ze.morphAttributes.position||ze.morphAttributes.normal||ze.morphAttributes.color,vf=pu!==void 0?pu.length:0,Kt=P.get(Zt),xf=v.state.lights;if(vt===!0&&(C===!0||Qt!==H)){let xn=Qt===H&&Zt.id===D;Bt.setState(Zt,Qt,xn)}let Tn=!1;Zt.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==xf.state.version||Kt.outputColorSpace!==fr||Gt.isBatchedMesh&&Kt.batching===!1?Tn=!0:Gt.isBatchedMesh||Kt.batching!==!0?Gt.isBatchedMesh&&Kt.batchingColor===!0&&Gt.colorTexture===null||Gt.isBatchedMesh&&Kt.batchingColor===!1&&Gt.colorTexture!==null||Gt.isInstancedMesh&&Kt.instancing===!1?Tn=!0:Gt.isInstancedMesh||Kt.instancing!==!0?Gt.isSkinnedMesh&&Kt.skinning===!1?Tn=!0:Gt.isSkinnedMesh||Kt.skinning!==!0?Gt.isInstancedMesh&&Kt.instancingColor===!0&&Gt.instanceColor===null||Gt.isInstancedMesh&&Kt.instancingColor===!1&&Gt.instanceColor!==null||Gt.isInstancedMesh&&Kt.instancingMorph===!0&&Gt.morphTexture===null||Gt.isInstancedMesh&&Kt.instancingMorph===!1&&Gt.morphTexture!==null||Kt.envMap!==cs||Zt.fog===!0&&Kt.fog!==Sn?Tn=!0:Kt.numClippingPlanes===void 0||Kt.numClippingPlanes===Bt.numPlanes&&Kt.numIntersection===Bt.numIntersection?(Kt.vertexAlphas!==sl||Kt.vertexTangents!==rl||Kt.morphTargets!==al||Kt.morphNormals!==xi||Kt.morphColors!==gf||Kt.toneMapping!==du||Kt.morphTargetsCount!==vf)&&(Tn=!0):Tn=!0:Tn=!0:Tn=!0:Tn=!0:(Tn=!0,Kt.__version=Zt.version);let ki=Kt.currentProgram;Tn===!0&&(ki=Bi(Zt,Ze,Gt));let fu=!1,mr=!1,ol=!1,we=ki.getUniforms(),yi=Kt.uniforms;if(z.useProgram(ki.program)&&(fu=!0,mr=!0,ol=!0),Zt.id!==D&&(D=Zt.id,mr=!0),fu||H!==Qt){z.buffers.depth.getReversed()?(A.copy(Qt.projectionMatrix),function(Hi){let xe=Hi.elements;xe[2]=.5*xe[2]+.5*xe[3],xe[6]=.5*xe[6]+.5*xe[7],xe[10]=.5*xe[10]+.5*xe[11],xe[14]=.5*xe[14]+.5*xe[15]}(A),function(Hi){let xe=Hi.elements;xe[11]===-1?(xe[10]=-xe[10]-1,xe[14]=-xe[14]):(xe[10]=-xe[10],xe[14]=1-xe[14])}(A),we.setValue(W,"projectionMatrix",A)):we.setValue(W,"projectionMatrix",Qt.projectionMatrix),we.setValue(W,"viewMatrix",Qt.matrixWorldInverse);let xn=we.map.cameraPosition;xn!==void 0&&xn.setValue(W,G.setFromMatrixPosition(Qt.matrixWorld)),$.logarithmicDepthBuffer&&we.setValue(W,"logDepthBufFC",2/(Math.log(Qt.far+1)/Math.LN2)),(Zt.isMeshPhongMaterial||Zt.isMeshToonMaterial||Zt.isMeshLambertMaterial||Zt.isMeshBasicMaterial||Zt.isMeshStandardMaterial||Zt.isShaderMaterial)&&we.setValue(W,"isOrthographic",Qt.isOrthographicCamera===!0),H!==Qt&&(H=Qt,mr=!0,ol=!0)}if(Gt.isSkinnedMesh){we.setOptional(W,Gt,"bindMatrix"),we.setOptional(W,Gt,"bindMatrixInverse");let xn=Gt.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),we.setValue(W,"boneTexture",xn.boneTexture,I))}Gt.isBatchedMesh&&(we.setOptional(W,Gt,"batchingTexture"),we.setValue(W,"batchingTexture",Gt._matricesTexture,I),we.setOptional(W,Gt,"batchingIdTexture"),we.setValue(W,"batchingIdTexture",Gt._indirectTexture,I),we.setOptional(W,Gt,"batchingColorTexture"),Gt._colorsTexture!==null&&we.setValue(W,"batchingColorTexture",Gt._colorsTexture,I));let ll=ze.morphAttributes;ll.position===void 0&&ll.normal===void 0&&ll.color===void 0||Nt.update(Gt,ze,ki),(mr||Kt.receiveShadow!==Gt.receiveShadow)&&(Kt.receiveShadow=Gt.receiveShadow,we.setValue(W,"receiveShadow",Gt.receiveShadow)),Zt.isMeshGouraudMaterial&&Zt.envMap!==null&&(yi.envMap.value=cs,yi.flipEnvMap.value=cs.isCubeTexture&&cs.isRenderTargetTexture===!1?-1:1),Zt.isMeshStandardMaterial&&Zt.envMap===null&&Ze.environment!==null&&(yi.envMapIntensity.value=Ze.environmentIntensity),mr&&(we.setValue(W,"toneMappingExposure",M.toneMappingExposure),Kt.needsLights&&(En=ol,(Gn=yi).ambientLightColor.needsUpdate=En,Gn.lightProbe.needsUpdate=En,Gn.directionalLights.needsUpdate=En,Gn.directionalLightShadows.needsUpdate=En,Gn.pointLights.needsUpdate=En,Gn.pointLightShadows.needsUpdate=En,Gn.spotLights.needsUpdate=En,Gn.spotLightShadows.needsUpdate=En,Gn.rectAreaLights.needsUpdate=En,Gn.hemisphereLights.needsUpdate=En),Sn&&Zt.fog===!0&&ft.refreshFogUniforms(yi,Sn),ft.refreshMaterialUniforms(yi,Zt,Q,it,v.state.transmissionRenderTarget[Qt.id]),Is.upload(W,dr(Kt),yi,I));var Gn,En;if(Zt.isShaderMaterial&&Zt.uniformsNeedUpdate===!0&&(Is.upload(W,dr(Kt),yi,I),Zt.uniformsNeedUpdate=!1),Zt.isSpriteMaterial&&we.setValue(W,"center",Gt.center),we.setValue(W,"modelViewMatrix",Gt.modelViewMatrix),we.setValue(W,"normalMatrix",Gt.normalMatrix),we.setValue(W,"modelMatrix",Gt.matrixWorld),Zt.isShaderMaterial||Zt.isRawShaderMaterial){let xn=Zt.uniformsGroups;for(let Hi=0,xe=xn.length;Hi<xe;Hi++){let mu=xn[Hi];ne.update(mu,ki),ne.bind(mu,ki)}}return ki}(R,K,at,Z,X);z.setMaterial(Z,St);let It=at.index,Ot=1;if(Z.wireframe===!0){if(It=ot.getWireframeAttribute(at),It===void 0)return;Ot=2}let At=at.drawRange,Rt=at.attributes.position,Vt=At.start*Ot,he=(At.start+At.count)*Ot;lt!==null&&(Vt=Math.max(Vt,lt.start*Ot),he=Math.min(he,(lt.start+lt.count)*Ot)),It!==null?(Vt=Math.max(Vt,0),he=Math.min(he,It.count)):Rt!=null&&(Vt=Math.max(Vt,0),he=Math.min(he,Rt.count));let re=he-Vt;if(re<0||re===1/0)return;let Re;Xt.setup(X,Z,Ct,at,It);let me=Ht;if(It!==null&&(Re=tt.get(It),me=Mt,me.setIndex(Re)),X.isMesh)Z.wireframe===!0?(z.setLineWidth(Z.wireframeLinewidth*F()),me.setMode(W.LINES)):me.setMode(W.TRIANGLES);else if(X.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),z.setLineWidth(Qt*F()),X.isLineSegments?me.setMode(W.LINES):X.isLineLoop?me.setMode(W.LINE_LOOP):me.setMode(W.LINE_STRIP)}else X.isPoints?me.setMode(W.POINTS):X.isSprite&&me.setMode(W.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)me.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Qt=X._multiDrawStarts,Ze=X._multiDrawCounts,ze=X._multiDrawCount,Zt=It?tt.get(It).bytesPerElement:1,Gt=P.get(Z).currentProgram.getUniforms();for(let Sn=0;Sn<ze;Sn++)Gt.setValue(W,"_gl_DrawID",Sn),me.render(Qt[Sn]/Zt,Ze[Sn])}else if(X.isInstancedMesh)me.renderInstances(Vt,re,X.count);else if(at.isInstancedBufferGeometry){let Qt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ze=Math.min(at.instanceCount,Qt);me.renderInstances(Vt,re,Ze)}else me.render(Vt,re)},this.compile=function(R,K,at=null){at===null&&(at=R),v=Lt.get(at),v.init(K),y.push(v),at.traverseVisible(function(X){X.isLight&&X.layers.test(K.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),R!==at&&R.traverseVisible(function(X){X.isLight&&X.layers.test(K.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights();let Z=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let lt=X.material;if(lt)if(Array.isArray(lt))for(let St=0;St<lt.length;St++){let Ct=lt[St];Vn(Ct,at,X),Z.add(Ct)}else Vn(lt,at,X),Z.add(lt)}),y.pop(),v=null,Z},this.compileAsync=function(R,K,at=null){let Z=this.compile(R,K,at);return new Promise(X=>{function lt(){Z.forEach(function(St){P.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size!==0?setTimeout(lt,10):X(R)}U.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let as=null;function os(){He.stop()}function lr(){He.start()}let He=new Kd;function cr(R,K,at,Z){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||yt.intersectsSprite(R)){Z&&L.setFromMatrixPosition(R.matrixWorld).applyMatrix4(V);let lt=pt.update(R),St=R.material;St.visible&&m.push(R,lt,St,at,L.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||yt.intersectsObject(R))){let lt=pt.update(R),St=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),L.copy(R.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),L.copy(lt.boundingSphere.center)),L.applyMatrix4(R.matrixWorld).applyMatrix4(V)),Array.isArray(St)){let Ct=lt.groups;for(let It=0,Ot=Ct.length;It<Ot;It++){let At=Ct[It],Rt=St[At.materialIndex];Rt&&Rt.visible&&m.push(R,lt,Rt,at,L.z,At)}}else St.visible&&m.push(R,lt,St,at,L.z,null)}}let X=R.children;for(let lt=0,St=X.length;lt<St;lt++)cr(X[lt],K,at,Z)}function la(R,K,at,Z){let X=R.opaque,lt=R.transmissive,St=R.transparent;v.setupLightsView(at),vt===!0&&Bt.setGlobalState(M.clippingPlanes,at),Z&&z.viewport(O.copy(Z)),X.length>0&&ls(X,K,at),lt.length>0&&ls(lt,K,at),St.length>0&&ls(St,K,at),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function hr(R,K,at,Z){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Z.id]===void 0&&(v.state.transmissionRenderTarget[Z.id]=new Qe(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?On:Ri,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let X=v.state.transmissionRenderTarget[Z.id],lt=Z.viewport||O;X.setSize(lt.z,lt.w);let St=M.getRenderTarget();M.setRenderTarget(X),M.getClearColor(k),nt=M.getClearAlpha(),nt<1&&M.setClearColor(16777215,.5),M.clear(),E&&wt.render(at);let Ct=M.toneMapping;M.toneMapping=0;let It=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),vt===!0&&Bt.setGlobalState(M.clippingPlanes,Z),ls(R,at,Z),I.updateMultisampleRenderTarget(X),I.updateRenderTargetMipmap(X),U.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let At=0,Rt=K.length;At<Rt;At++){let Vt=K[At],he=Vt.object,re=Vt.geometry,Re=Vt.material,me=Vt.group;if(Re.side===2&&he.layers.test(Z.layers)){let Qt=Re.side;Re.side=1,Re.needsUpdate=!0,ur(he,at,Z,re,Re,me),Re.side=Qt,Re.needsUpdate=!0,Ot=!0}}Ot===!0&&(I.updateMultisampleRenderTarget(X),I.updateRenderTargetMipmap(X))}M.setRenderTarget(St),M.setClearColor(k,nt),It!==void 0&&(Z.viewport=It),M.toneMapping=Ct}function ls(R,K,at){let Z=K.isScene===!0?K.overrideMaterial:null;for(let X=0,lt=R.length;X<lt;X++){let St=R[X],Ct=St.object,It=St.geometry,Ot=Z===null?St.material:Z,At=St.group;Ct.layers.test(at.layers)&&ur(Ct,K,at,It,Ot,At)}}function ur(R,K,at,Z,X,lt){R.onBeforeRender(M,K,at,Z,X,lt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(M,K,at,Z,R,lt),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,M.renderBufferDirect(at,K,Z,X,R,lt),X.side=0,X.needsUpdate=!0,M.renderBufferDirect(at,K,Z,X,R,lt),X.side=2):M.renderBufferDirect(at,K,Z,X,R,lt),R.onAfterRender(M,K,at,Z,X,lt)}function Bi(R,K,at){K.isScene!==!0&&(K=B);let Z=P.get(R),X=v.state.lights,lt=v.state.shadowsArray,St=X.state.version,Ct=xt.getParameters(R,X.state,lt,K,at),It=xt.getProgramCacheKey(Ct),Ot=Z.programs;Z.environment=R.isMeshStandardMaterial?K.environment:null,Z.fog=K.fog,Z.envMap=(R.isMeshStandardMaterial?q:Y).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",Jn),Ot=new Map,Z.programs=Ot);let At=Ot.get(It);if(At!==void 0){if(Z.currentProgram===At&&Z.lightsStateVersion===St)return pr(R,Ct),At}else Ct.uniforms=xt.getUniforms(R),R.onBeforeCompile(Ct,M),At=xt.acquireProgram(Ct,It),Ot.set(It,At),Z.uniforms=Ct.uniforms;let Rt=Z.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Rt.clippingPlanes=Bt.uniform),pr(R,Ct),Z.needsLights=function(Vt){return Vt.isMeshLambertMaterial||Vt.isMeshToonMaterial||Vt.isMeshPhongMaterial||Vt.isMeshStandardMaterial||Vt.isShadowMaterial||Vt.isShaderMaterial&&Vt.lights===!0}(R),Z.lightsStateVersion=St,Z.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.lightProbe.value=X.state.probe,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.directionalShadowMap.value=X.state.directionalShadowMap,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotShadowMap.value=X.state.spotShadowMap,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMap.value=X.state.pointShadowMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=At,Z.uniformsList=null,At}function dr(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Is.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function pr(R,K){let at=P.get(R);at.outputColorSpace=K.outputColorSpace,at.batching=K.batching,at.batchingColor=K.batchingColor,at.instancing=K.instancing,at.instancingColor=K.instancingColor,at.instancingMorph=K.instancingMorph,at.skinning=K.skinning,at.morphTargets=K.morphTargets,at.morphNormals=K.morphNormals,at.morphColors=K.morphColors,at.morphTargetsCount=K.morphTargetsCount,at.numClippingPlanes=K.numClippingPlanes,at.numIntersection=K.numClipIntersection,at.vertexAlphas=K.vertexAlphas,at.vertexTangents=K.vertexTangents,at.toneMapping=K.toneMapping}He.setAnimationLoop(function(R){as&&as(R)}),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(R){as=R,Jt.setAnimationLoop(R),R===null?He.stop():He.start()},Jt.addEventListener("sessionstart",os),Jt.addEventListener("sessionend",lr),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(K),K=Jt.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,K,S),v=Lt.get(R,y.length),v.init(K),y.push(v),V.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),yt.setFromProjectionMatrix(V),C=this.localClippingEnabled,vt=Bt.init(this.clippingPlanes,C),m=Pt.get(R,x.length),m.init(),x.push(m),Jt.enabled===!0&&Jt.isPresenting===!0){let lt=M.xr.getDepthSensingMesh();lt!==null&&cr(lt,K,-1/0,M.sortObjects)}cr(R,K,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ht,dt),E=Jt.enabled===!1||Jt.isPresenting===!1||Jt.hasDepthSensing()===!1,E&&wt.addToRenderList(m,R),this.info.render.frame++,vt===!0&&Bt.beginShadows();let at=v.state.shadowsArray;gt.render(at,R,K),vt===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,X=m.transmissive;if(v.setupLights(),K.isArrayCamera){let lt=K.cameras;if(X.length>0)for(let St=0,Ct=lt.length;St<Ct;St++)hr(Z,X,R,lt[St]);E&&wt.render(R);for(let St=0,Ct=lt.length;St<Ct;St++){let It=lt[St];la(m,R,It,It.viewport)}}else X.length>0&&hr(Z,X,R,K),E&&wt.render(R),la(m,R,K);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),R.isScene===!0&&R.onAfterRender(M,R,K),Xt.resetDefaultState(),D=-1,H=null,y.pop(),y.length>0?(v=y[y.length-1],vt===!0&&Bt.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(R,K,at){P.get(R.texture).__webglTexture=K,P.get(R.depthTexture).__webglTexture=at;let Z=P.get(R);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=at===void 0,Z.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,K){let at=P.get(R);at.__webglFramebuffer=K,at.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,at=0){S=R,b=K,T=at;let Z=!0,X=null,lt=!1,St=!1;if(R){let Ct=P.get(R);if(Ct.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(W.FRAMEBUFFER,null),Z=!1;else if(Ct.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(Ct.__hasExternalTextures)I.rebindTextures(R,P.get(R.texture).__webglTexture,P.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let At=R.depthTexture;if(Ct.__boundDepthTexture!==At){if(At!==null&&P.has(At)&&(R.width!==At.image.width||R.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(St=!0);let Ot=P.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(X=Array.isArray(Ot[K])?Ot[K][at]:Ot[K],lt=!0):X=R.samples>0&&I.useMultisampledRTT(R)===!1?P.get(R).__webglMultisampledFramebuffer:Array.isArray(Ot)?Ot[at]:Ot,O.copy(R.viewport),N.copy(R.scissor),j=R.scissorTest}else O.copy(et).multiplyScalar(Q).floor(),N.copy(ct).multiplyScalar(Q).floor(),j=mt;if(z.bindFramebuffer(W.FRAMEBUFFER,X)&&Z&&z.drawBuffers(R,X),z.viewport(O),z.scissor(N),z.setScissorTest(j),lt){let Ct=P.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct.__webglTexture,at)}else if(St){let Ct=P.get(R.texture),It=K||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.__webglTexture,at||0,It)}D=-1},this.readRenderTargetPixels=function(R,K,at,Z,X,lt,St){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=P.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){z.bindFramebuffer(W.FRAMEBUFFER,Ct);try{let It=R.texture,Ot=It.format,At=It.type;if(!$.textureFormatReadable(Ot))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(At))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=R.width-Z&&at>=0&&at<=R.height-X&&W.readPixels(K,at,Z,X,bt.convert(Ot),bt.convert(At),lt)}finally{let It=S!==null?P.get(S).__webglFramebuffer:null;z.bindFramebuffer(W.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,K,at,Z,X,lt,St){if(!R||!R.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=P.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){let It=R.texture,Ot=It.format,At=It.type;if(!$.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=R.width-Z&&at>=0&&at<=R.height-X){z.bindFramebuffer(W.FRAMEBUFFER,Ct);let Rt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Rt),W.bufferData(W.PIXEL_PACK_BUFFER,lt.byteLength,W.STREAM_READ),W.readPixels(K,at,Z,X,bt.convert(Ot),bt.convert(At),0);let Vt=S!==null?P.get(S).__webglFramebuffer:null;z.bindFramebuffer(W.FRAMEBUFFER,Vt);let he=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(re,Re,me){return new Promise(function(Qt,Ze){setTimeout(function ze(){switch(re.clientWaitSync(Re,re.SYNC_FLUSH_COMMANDS_BIT,0)){case re.WAIT_FAILED:Ze();break;case re.TIMEOUT_EXPIRED:setTimeout(ze,me);break;default:Qt()}},me)})}(W,he,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Rt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,lt),W.deleteBuffer(Rt),W.deleteSync(he),lt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,K=null,at=0){R.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1]);let Z=Math.pow(2,-at),X=Math.floor(R.image.width*Z),lt=Math.floor(R.image.height*Z),St=K!==null?K.x:0,Ct=K!==null?K.y:0;I.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,at,0,0,St,Ct,X,lt),z.unbindTexture()},this.copyTextureToTexture=function(R,K,at=null,Z=null,X=0){let lt,St,Ct,It,Ot,At,Rt,Vt,he;R.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1],K=arguments[2],X=arguments[3]||0,at=null);let re=R.isCompressedTexture?R.mipmaps[X]:R.image;at!==null?(lt=at.max.x-at.min.x,St=at.max.y-at.min.y,Ct=at.isBox3?at.max.z-at.min.z:1,It=at.min.x,Ot=at.min.y,At=at.isBox3?at.min.z:0):(lt=re.width,St=re.height,Ct=re.depth||1,It=0,Ot=0,At=0),Z!==null?(Rt=Z.x,Vt=Z.y,he=Z.z):(Rt=0,Vt=0,he=0);let Re=bt.convert(K.format),me=bt.convert(K.type),Qt;K.isData3DTexture?(I.setTexture3D(K,0),Qt=W.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(I.setTexture2DArray(K,0),Qt=W.TEXTURE_2D_ARRAY):(I.setTexture2D(K,0),Qt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment);let Ze=W.getParameter(W.UNPACK_ROW_LENGTH),ze=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Zt=W.getParameter(W.UNPACK_SKIP_PIXELS),Gt=W.getParameter(W.UNPACK_SKIP_ROWS),Sn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,re.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,re.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,It),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ot),W.pixelStorei(W.UNPACK_SKIP_IMAGES,At);let il=R.isDataArrayTexture||R.isData3DTexture,fr=K.isDataArrayTexture||K.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let cs=P.get(R),sl=P.get(K),rl=P.get(cs.__renderTarget),al=P.get(sl.__renderTarget);z.bindFramebuffer(W.READ_FRAMEBUFFER,rl.__webglFramebuffer),z.bindFramebuffer(W.DRAW_FRAMEBUFFER,al.__webglFramebuffer);for(let xi=0;xi<Ct;xi++)il&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,P.get(R).__webglTexture,X,At+xi),R.isDepthTexture?(fr&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,P.get(K).__webglTexture,X,he+xi),W.blitFramebuffer(It,Ot,lt,St,Rt,Vt,lt,St,W.DEPTH_BUFFER_BIT,W.NEAREST)):fr?W.copyTexSubImage3D(Qt,X,Rt,Vt,he+xi,It,Ot,lt,St):W.copyTexSubImage2D(Qt,X,Rt,Vt,he+xi,It,Ot,lt,St);z.bindFramebuffer(W.READ_FRAMEBUFFER,null),z.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else fr?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Qt,X,Rt,Vt,he,lt,St,Ct,Re,me,re.data):K.isCompressedArrayTexture?W.compressedTexSubImage3D(Qt,X,Rt,Vt,he,lt,St,Ct,Re,re.data):W.texSubImage3D(Qt,X,Rt,Vt,he,lt,St,Ct,Re,me,re):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,X,Rt,Vt,lt,St,Re,me,re.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,X,Rt,Vt,re.width,re.height,Re,re.data):W.texSubImage2D(W.TEXTURE_2D,X,Rt,Vt,lt,St,Re,me,re);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ze),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Zt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Gt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Sn),X===0&&K.generateMipmaps&&W.generateMipmap(Qt),z.unbindTexture()},this.copyTextureToTexture3D=function(R,K,at=null,Z=null,X=0){return R.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,Z=arguments[1]||null,R=arguments[2],K=arguments[3],X=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,K,at,Z,X)},this.initRenderTarget=function(R){P.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),z.unbindTexture()},this.resetState=function(){b=0,T=0,S=null,z.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ci=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pe,this.environmentIntensity=1,this.environmentRotation=new Pe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tc,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new w,ro=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},hi=class extends Yn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ws,br=new w,Ss=new w,Ts=new w,Es=new ut,wr=new ut,np=new zt,Pa=new w,Sr=new w,La=new w,ud=new ut,Fl=new ut,dd=new ut,Li=class extends Be{constructor(t=new hi){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new $t;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gc(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new ro(n,3,0,!1)),ws.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=ws,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),np.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-Ts.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Ia(Pa.set(-.5,-.5,0),Ts,o,Ss,i,r),Ia(Sr.set(.5,-.5,0),Ts,o,Ss,i,r),Ia(La.set(.5,.5,0),Ts,o,Ss,i,r),ud.set(0,0),Fl.set(1,0),dd.set(1,1);let a=t.ray.intersectTriangle(Pa,Sr,La,!1,br);if(a===null&&(Ia(Sr.set(-.5,.5,0),Ts,o,Ss,i,r),Fl.set(0,1),a=t.ray.intersectTriangle(Pa,La,Sr,!1,br),a===null))return;let l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:ri.getInterpolation(br,Pa,Sr,La,ud,Fl,dd,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ia(s,t,e,n,i,r){Es.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(wr.x=r*Es.x-i*Es.y,wr.y=i*Es.x+r*Es.y):wr.copy(Es),s.copy(t),s.x+=wr.x,s.y+=wr.y,s.applyMatrix4(np)}var Sv=new w,Tv=new w;var Ev=new w,Av=new oe,Rv=new oe,Cv=new w,Pv=new zt,Lv=new w,Iv=new hn,Dv=new zt,Uv=new Ji;var Wc=class extends rn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=1003,h=1003,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nv=new zt,Ov=new zt;var ao=class extends Yt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new zt,pd=new zt,Da=[],fd=new Dn,z0=new zt,Tr=new Et,Er=new hn,un=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),fd.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,As),Er.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=t*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,As),pd.multiplyMatrices(n,As),Tr.matrixWorld=pd,Tr.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wc(new Float32Array(i*this.count),i,this.count,Sh,qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var qc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Fv=new zt,Bv=new rt(1,1,1),kv=new ks,Hv=new Dn,zv=new hn,Vv=new w,Gv=new w,Wv=new w,qv=new qc,Xv=new Et;var Hr=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},oo=new w,lo=new w,md=new zt,Ar=new Ji,Ua=new hn,Bl=new w,gd=new w,co=class extends Be{constructor(t=new $t,e=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)oo.fromBufferAttribute(e,i-1),lo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=oo.distanceTo(lo);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;md.copy(i).invert(),Ar.copy(t.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),x=Na(this,t,Ar,l,m,v);x&&e.push(x)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=Na(this,t,Ar,l,f,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,g=p-1;f<g;f+=c){let m=Na(this,t,Ar,l,f,f+1);m&&e.push(m)}if(this.isLineLoop){let f=Na(this,t,Ar,l,p-1,d);f&&e.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Na(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(oo.fromBufferAttribute(o,i),lo.fromBufferAttribute(o,r),e.distanceSqToSegment(oo,lo,Bl,gd)>n)return;Bl.applyMatrix4(s.matrixWorld);let a=t.ray.origin.distanceTo(Bl);return a<t.near||a>t.far?void 0:{distance:a,point:gd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var jv=new w,Yv=new w;var zr=class extends Yn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vd=new zt,Xc=new Ji,Oa=new hn,Fa=new w,Un=class extends Be{constructor(t=new $t,e=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(i),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;vd.copy(i).invert(),Xc.copy(t.ray).applyMatrix4(vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);u<d;u++){let p=c.getX(u);Fa.fromBufferAttribute(h,p),xd(Fa,p,l,i,t,e,this)}else for(let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);u<d;u++)Fa.fromBufferAttribute(h,u),xd(Fa,u,l,i,t,e,this)}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function xd(s,t,e,n,i,r,o){let a=Xc.distanceSqToPoint(s);if(a<e){let l=new w;Xc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var be=class extends rn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;o=e||t*n[r-1];let a,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),a=n[i]-o,a<0)l=i+1;else{if(!(a>0)){c=i;break}c=i-1}if(i=c,n[i]===o)return i/(r-1);let h=n[i];return(i+(o-h)/(n[i+1]-h))/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ut:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new w,i=[],r=[],o=[],a=new w,l=new zt;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ce(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),o[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vr=class extends Mn{constructor(t=0,e=0,n=1,i=1,r=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let n=e,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jc=class extends Vr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){let o=r*r;return s+t*r+e*o+n*(o*r)}}}var Ba=new w,kl=new Ch,Hl=new Ch,zl=new Ch,$n=class extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new w){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?a=i[(c-1)%r]:(Ba.subVectors(i[0],i[1]).add(i[0]),a=Ba);let u=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(Ba.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Ba),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),kl.initNonuniformCatmullRom(a.x,u.x,d.x,l.x,f,g,m),Hl.initNonuniformCatmullRom(a.y,u.y,d.y,l.y,f,g,m),zl.initNonuniformCatmullRom(a.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(a.x,u.x,d.x,l.x,this.tension),Hl.initCatmullRom(a.y,u.y,d.y,l.y,this.tension),zl.initCatmullRom(a.z,u.z,d.z,l.z,this.tension));return n.set(kl.calc(h),Hl.calc(h),zl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new w().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(s,t,e,n,i){let r=.5*(n-t),o=.5*(i-e),a=s*s;return(2*e-2*n+r+o)*(s*a)+(-3*e+3*n-2*r-o)*a+r*s+e}function Ir(s,t,e,n){return function(i,r){let o=1-i;return o*o*r}(s,t)+function(i,r){return 2*(1-i)*i*r}(s,e)+function(i,r){return i*i*r}(s,n)}function Dr(s,t,e,n,i){return function(r,o){let a=1-r;return a*a*a*o}(s,t)+function(r,o){let a=1-r;return 3*a*a*r*o}(s,e)+function(r,o){return 3*(1-r)*r*r*o}(s,n)+function(r,o){return r*r*r*o}(s,i)}var ho=class extends Mn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,i.x,r.x,o.x,a.x),Dr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends Mn{constructor(t=new w,e=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new w){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,i.x,r.x,o.x,a.x),Dr(t,i.y,r.y,o.y,a.y),Dr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends Mn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends Mn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends Mn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,i.x,r.x,o.x),Ir(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Mn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ir(t,i.x,r.x,o.x),Ir(t,i.y,r.y,o.y),Ir(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(yd(a,l.x,c.x,h.x,u.x),yd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},go=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:$n,CubicBezierCurve:ho,CubicBezierCurve3:Yc,EllipseCurve:Vr,LineCurve:uo,LineCurve3:$c,QuadraticBezierCurve:po,QuadraticBezierCurve3:fo,SplineCurve:mo}),Zc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?2*t:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new go[i.type]().fromJSON(i))}return this}},Gr=class extends Zc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new po(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ho(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Vr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vs=class s extends $t{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ce(i,0,2*Math.PI);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new w,d=new ut,p=new w,f=new w,g=new w,m=0,v=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,v=t[x+1].y-t[x].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=e;x++){let y=n+x*h*i,M=Math.sin(y),_=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*_,o.push(u.x,u.y,u.z),d.x=x/e,d.y=b/(t.length-1),a.push(d.x,d.y);let T=l[3*b+0]*M,S=l[3*b+1],D=l[3*b+0]*_;c.push(T,S,D)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let M=y+x*t.length,_=M,b=M+t.length,T=M+t.length+1,S=M+1;r.push(_,b,S),r.push(T,S,b)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Wr=class s extends Vs{constructor(t=1,e=1,n=4,i=8){let r=new Gr;r.absarc(0,-e/2,t,1.5*Math.PI,0),r.absarc(0,e/2,t,0,.5*Math.PI),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Kc=class s extends $t{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new w,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class s extends $t{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,v=0;function x(y){let M=f,_=new ut,b=new w,T=0,S=y===!0?t:e,D=y===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*D,0),d.push(0,D,0),p.push(.5,.5),f++;let H=f;for(let O=0;O<=i;O++){let N=O/i*l+a,j=Math.cos(N),k=Math.sin(N);b.x=S*k,b.y=m*D,b.z=S*j,u.push(b.x,b.y,b.z),d.push(0,D,0),_.x=.5*j+.5,_.y=.5*k*D+.5,p.push(_.x,_.y),f++}for(let O=0;O<i;O++){let N=M+O,j=H+O;y===!0?h.push(j,j+1,N):h.push(j+1,j,N),T+=3}c.addGroup(v,T,y===!0?1:2),v+=T}(function(){let y=new w,M=new w,_=0,b=(e-t)/n;for(let T=0;T<=r;T++){let S=[],D=T/r,H=D*(e-t)+t;for(let O=0;O<=i;O++){let N=O/i,j=N*l+a,k=Math.sin(j),nt=Math.cos(j);M.x=H*k,M.y=-D*n+m,M.z=H*nt,u.push(M.x,M.y,M.z),y.set(k,b,nt).normalize(),d.push(y.x,y.y,y.z),p.push(N,1-D),S.push(f++)}g.push(S)}for(let T=0;T<i;T++)for(let S=0;S<r;S++){let D=g[S][T],H=g[S+1][T],O=g[S+1][T+1],N=g[S][T+1];(t>0||S!==0)&&(h.push(D,H,N),_+=3),(e>0||S!==r-1)&&(h.push(H,O,N),_+=3)}c.addGroup(v,_,0),v+=_})(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class s extends Ge{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=2*Math.PI){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class s extends $t{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];function a(d,p,f,g){let m=g+1,v=[];for(let x=0;x<=m;x++){v[x]=[];let y=d.clone().lerp(f,x/m),M=p.clone().lerp(f,x/m),_=m-x;for(let b=0;b<=_;b++)v[x][b]=b===0&&x===m?y:y.clone().lerp(M,b/_)}for(let x=0;x<m;x++)for(let y=0;y<2*(m-x)-1;y++){let M=Math.floor(y/2);y%2==0?(l(v[x][M+1]),l(v[x+1][M]),l(v[x][M])):(l(v[x][M+1]),l(v[x+1][M+1]),l(v[x+1][M]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=t[f+0],p.y=t[f+1],p.z=t[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(o[p]=d.x-1),f.x===0&&f.z===0&&(o[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new w,f=new w,g=new w;for(let m=0;m<e.length;m+=3)c(e[m+0],p),c(e[m+1],f),c(e[m+2],g),a(p,f,g,d)})(i),function(d){let p=new w;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(d),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z}(n),function(){let d=new w;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(g,1-m)}var p;(function(){let f=new w,g=new w,m=new w,v=new w,x=new ut,y=new ut,M=new ut;for(let _=0,b=0;_<r.length;_+=9,b+=6){f.set(r[_+0],r[_+1],r[_+2]),g.set(r[_+3],r[_+4],r[_+5]),m.set(r[_+6],r[_+7],r[_+8]),x.set(o[b+0],o[b+1]),y.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),v.copy(f).add(g).add(m).divideScalar(3);let T=u(v);h(x,b+0,f,T),h(y,b+2,g,T),h(M,b+4,m,T)}})(),function(){for(let f=0;f<o.length;f+=6){let g=o[f+0],m=o[f+2],v=o[f+4],x=Math.max(g,m,v),y=Math.min(g,m,v);x>.9&&y<.1&&(g<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),v<.2&&(o[f+4]+=1))}}()}(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Jc=class s extends Qi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ka=new w,Ha=new w,Vl=new w,za=new ri,Qc=class extends $t{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Ps*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=za;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),v.fromBufferAttribute(a,c[2]),za.getNormal(Vl),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,M=u[x],_=u[y],b=za[h[x]],T=za[h[y]],S=`${M}_${_}`,D=`${_}_${M}`;D in d&&d[D]?(Vl.dot(d[D].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(T.x,T.y,T.z)),d[D]=null):S in d||(d[S]={index0:c[x],index1:c[y],normal:Vl.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];ka.fromBufferAttribute(a,g),Ha.fromBufferAttribute(a,m),p.push(ka.x,ka.y,ka.z),p.push(Ha.x,Ha.y,Ha.z)}this.setAttribute("position",new Dt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},We=class extends Gr{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Gr().fromJSON(i))}return this}},V0=function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Md(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=function(f,g,m,v){let x=[],y,M,_,b,T;for(y=0,M=g.length;y<M;y++)_=g[y]*v,b=y<M-1?g[y+1]*v:f.length,T=Md(f,_,b,v,!1),T===T.next&&(T.steiner=!0),x.push(Z0(T));for(x.sort(j0),y=0;y<x.length;y++)m=Y0(x[y],m);return m}(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let f=e;f<i;f+=e)u=s[f],d=s[f+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Xr(r,o,e,a,l,p,0),o};function Md(s,t,e,n,i){let r,o;if(i===function(a,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(a[p]-a[d])*(a[d+1]+a[p+1]),p=d;return u}(s,t,e,n)>0)for(r=t;r<e;r+=n)o=_d(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=_d(r,s[r],s[r+1],o);return o&&Ro(o,o.next)&&(Yr(o),o=o.next),o}function ts(s,t){if(!s)return s;t||(t=s);let e,n=s;do if(e=!1,n.steiner||!Ro(n,n.next)&&_e(n.prev,n,n.next)!==0)n=n.next;else{if(Yr(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function Xr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&function(h,u,d,p){let f=h;do f.z===0&&(f.z=th(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(g){let m,v,x,y,M,_,b,T,S=1;do{for(v=g,g=null,M=null,_=0;v;){for(_++,x=v,b=0,m=0;m<S&&(b++,x=x.nextZ,x);m++);for(T=S;b>0||T>0&&x;)b!==0&&(T===0||!x||v.z<=x.z)?(y=v,v=v.nextZ,b--):(y=x,x=x.nextZ,T--),M?M.nextZ=y:g=y,y.prevZ=M,M=y;v=x}M.nextZ=null,S*=2}while(_>1)}(f)}(s,n,i,r);let a,l,c=s;for(;s.prev!==s.next;)if(a=s.prev,l=s.next,r?W0(s,n,i,r):G0(s))t.push(a.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Yr(s),s=l.next,c=l.next;else if((s=l)===c){o?o===1?Xr(s=q0(ts(s),t,e),t,e,n,i,r,2):o===2&&X0(s,t,e,n,i,r):Xr(ts(s),t,e,n,i,r,1);break}}function G0(s){let t=s.prev,e=s,n=s.next;if(_e(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Cs(i,a,r,l,o,c,f.x,f.y)&&_e(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function W0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(_e(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,v=th(p,f,t,e,n),x=th(g,m,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=v&&M&&M.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&Cs(a,h,l,u,c,d,y.x,y.y)&&_e(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=g&&M.y>=f&&M.y<=m&&M!==i&&M!==o&&Cs(a,h,l,u,c,d,M.x,M.y)&&_e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==o&&Cs(a,h,l,u,c,d,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=g&&M.y>=f&&M.y<=m&&M!==i&&M!==o&&Cs(a,h,l,u,c,d,M.x,M.y)&&_e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function q0(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Ro(i,r)&&ip(i,n,n.next,r)&&jr(i,r)&&jr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yr(n),Yr(n.next),n=s=r),n=n.next}while(n!==s);return ts(n)}function X0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K0(o,a)){let l=sp(o,a);return o=ts(o,o.next),l=ts(l,l.next),Xr(o,t,e,n,i,r,0),void Xr(l,t,e,n,i,r,0)}a=a.next}o=o.next}while(o!==s)}function j0(s,t){return s.x-t.x}function Y0(s,t){let e=function(i,r){let o,a=r,l=-1/0,c=i.x,h=i.y;do{if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let m=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=c&&m>l&&(l=m,o=a.x<a.next.x?a:a.next,m===c))return o}a=a.next}while(a!==r);if(!o)return null;let u=o,d=o.x,p=o.y,f,g=1/0;a=o;do c>=a.x&&a.x>=d&&c!==a.x&&Cs(h<p?c:l,h,d,p,h<p?l:c,h,a.x,a.y)&&(f=Math.abs(h-a.y)/(c-a.x),jr(a,i)&&(f<g||f===g&&(a.x>o.x||a.x===o.x&&$0(o,a)))&&(o=a,g=f)),a=a.next;while(a!==u);return o}(s,t);if(!e)return t;let n=sp(e,s);return ts(n,n.next),ts(e,e.next)}function $0(s,t){return _e(s.prev,s,t.prev)<0&&_e(t.next,s,s.next)<0}function th(s,t,e,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-e)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Z0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function K0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&ip(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1}(s,t)&&(jr(s,t)&&jr(t,s)&&function(e,n){let i=e,r=!1,o=(e.x+n.x)/2,a=(e.y+n.y)/2;do i.y>a!=i.next.y>a&&i.next.y!==i.y&&o<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}(s,t)&&(_e(s.prev,s,t.prev)||_e(s,t.prev,t))||Ro(s,t)&&_e(s.prev,s,s.next)>0&&_e(t.prev,t,t.next)>0)}function _e(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ro(s,t){return s.x===t.x&&s.y===t.y}function ip(s,t,e,n){let i=Ga(_e(s,t,e)),r=Ga(_e(s,t,n)),o=Ga(_e(e,n,s)),a=Ga(_e(e,n,t));return i!==r&&o!==a||!(i!==0||!Va(s,e,t))||!(r!==0||!Va(s,n,t))||!(o!==0||!Va(e,s,n))||!(a!==0||!Va(e,t,n))}function Va(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ga(s){return s>0?1:s<0?-1:0}function jr(s,t){return _e(s.prev,s,s.next)<0?_e(s,t,s.next)>=0&&_e(s,s.prev,t)>=0:_e(s,t,s.prev)<0||_e(s,s.next,t)<0}function sp(s,t){let e=new eh(s.i,s.x,s.y),n=new eh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _d(s,t,e,n){let i=new eh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eh(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ai=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return .5*n}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];bd(t),wd(n,t);let o=t.length;e.forEach(bd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,wd(n,e[l]);let a=V0(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Nn=class s extends $t{constructor(t=new We([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++)o(t[a]);function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:J0,y,M,_,b,T,S=!1;v&&(y=v.getSpacedPoints(h),S=!0,d=!1,M=v.computeFrenetFrames(h,!1),_=new w,b=new w,T=new w),d||(m=0,p=0,f=0,g=0);let D=a.extractPoints(c),H=D.shape,O=D.holes;if(!Ai.isClockWise(H)){H=H.reverse();for(let G=0,L=O.length;G<L;G++){let B=O[G];Ai.isClockWise(B)&&(O[G]=B.reverse())}}let N=Ai.triangulateShape(H,O),j=H;for(let G=0,L=O.length;G<L;G++){let B=O[G];H=H.concat(B)}function k(G,L,B){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(L,B)}let nt=H.length,st=N.length;function it(G,L,B){let E,F,U,$=G.x-L.x,z=G.y-L.y,J=B.x-G.x,P=B.y-G.y,I=$*$+z*z,Y=$*P-z*J;if(Math.abs(Y)>Number.EPSILON){let q=Math.sqrt(I),tt=Math.sqrt(J*J+P*P),ot=L.x-z/q,pt=L.y+$/q,xt=((B.x-P/tt-ot)*P-(B.y+J/tt-pt)*J)/($*P-z*J);E=ot+$*xt-G.x,F=pt+z*xt-G.y;let ft=E*E+F*F;if(ft<=2)return new ut(E,F);U=Math.sqrt(ft/2)}else{let q=!1;$>Number.EPSILON?J>Number.EPSILON&&(q=!0):$<-Number.EPSILON?J<-Number.EPSILON&&(q=!0):Math.sign(z)===Math.sign(P)&&(q=!0),q?(E=-z,F=$,U=Math.sqrt(I)):(E=$,F=z,U=Math.sqrt(I/2))}return new ut(E/U,F/U)}let Q=[];for(let G=0,L=j.length,B=L-1,E=G+1;G<L;G++,B++,E++)B===L&&(B=0),E===L&&(E=0),Q[G]=it(j[G],j[B],j[E]);let ht=[],dt,et=Q.concat();for(let G=0,L=O.length;G<L;G++){let B=O[G];dt=[];for(let E=0,F=B.length,U=F-1,$=E+1;E<F;E++,U++,$++)U===F&&(U=0),$===F&&($=0),dt[E]=it(B[E],B[U],B[$]);ht.push(dt),et=et.concat(dt)}for(let G=0;G<m;G++){let L=G/m,B=p*Math.cos(L*Math.PI/2),E=f*Math.sin(L*Math.PI/2)+g;for(let F=0,U=j.length;F<U;F++){let $=k(j[F],Q[F],E);yt($.x,$.y,-B)}for(let F=0,U=O.length;F<U;F++){let $=O[F];dt=ht[F];for(let z=0,J=$.length;z<J;z++){let P=k($[z],dt[z],E);yt(P.x,P.y,-B)}}}let ct=f+g;for(let G=0;G<nt;G++){let L=d?k(H[G],et[G],ct):H[G];S?(b.copy(M.normals[0]).multiplyScalar(L.x),_.copy(M.binormals[0]).multiplyScalar(L.y),T.copy(y[0]).add(b).add(_),yt(T.x,T.y,T.z)):yt(L.x,L.y,0)}for(let G=1;G<=h;G++)for(let L=0;L<nt;L++){let B=d?k(H[L],et[L],ct):H[L];S?(b.copy(M.normals[G]).multiplyScalar(B.x),_.copy(M.binormals[G]).multiplyScalar(B.y),T.copy(y[G]).add(b).add(_),yt(T.x,T.y,T.z)):yt(B.x,B.y,u/h*G)}for(let G=m-1;G>=0;G--){let L=G/m,B=p*Math.cos(L*Math.PI/2),E=f*Math.sin(L*Math.PI/2)+g;for(let F=0,U=j.length;F<U;F++){let $=k(j[F],Q[F],E);yt($.x,$.y,u+B)}for(let F=0,U=O.length;F<U;F++){let $=O[F];dt=ht[F];for(let z=0,J=$.length;z<J;z++){let P=k($[z],dt[z],E);S?yt(P.x,P.y+y[h-1].y,y[h-1].x+B):yt(P.x,P.y,u+B)}}}function mt(G,L){let B=G.length;for(;--B>=0;){let E=B,F=B-1;F<0&&(F=G.length-1);for(let U=0,$=h+2*m;U<$;U++){let z=nt*U,J=nt*(U+1);C(L+E+z,L+F+z,L+F+J,L+E+J)}}}function yt(G,L,B){l.push(G),l.push(L),l.push(B)}function vt(G,L,B){A(G),A(L),A(B);let E=i.length/3,F=x.generateTopUV(n,i,E-3,E-2,E-1);V(F[0]),V(F[1]),V(F[2])}function C(G,L,B,E){A(G),A(L),A(E),A(L),A(B),A(E);let F=i.length/3,U=x.generateSideWallUV(n,i,F-6,F-3,F-2,F-1);V(U[0]),V(U[1]),V(U[3]),V(U[1]),V(U[2]),V(U[3])}function A(G){i.push(l[3*G+0]),i.push(l[3*G+1]),i.push(l[3*G+2])}function V(G){r.push(G.x),r.push(G.y)}(function(){let G=i.length/3;if(d){let L=0,B=nt*L;for(let E=0;E<st;E++){let F=N[E];vt(F[2]+B,F[1]+B,F[0]+B)}L=h+2*m,B=nt*L;for(let E=0;E<st;E++){let F=N[E];vt(F[0]+B,F[1]+B,F[2]+B)}}else{for(let L=0;L<st;L++){let B=N[L];vt(B[2],B[1],B[0])}for(let L=0;L<st;L++){let B=N[L];vt(B[0]+nt*h,B[1]+nt*h,B[2]+nt*h)}}n.addGroup(G,i.length/3-G,0)})(),function(){let G=i.length/3,L=0;mt(j,L),L+=j.length;for(let B=0,E=O.length;B<E;B++){let F=O[B];mt(F,L),L+=F.length}n.addGroup(G,i.length/3-G,1)}()}this.setAttribute("position",new Dt(i,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let r=0,o=e.length;r<o;r++){let a=e[r];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new go[i.type]().fromJSON(i)),new s(n,t.options)}},J0={generateTopUV:function(s,t,e,n,i){let r=t[3*e],o=t[3*e+1],a=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[3*e],a=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],d=t[3*i],p=t[3*i+1],f=t[3*i+2],g=t[3*r],m=t[3*r+1],v=t[3*r+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(d,1-f),new ut(g,1-v)]:[new ut(a,1-l),new ut(h,1-u),new ut(p,1-f),new ut(m,1-v)]}},nh=class s extends Qi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Gs=class s extends Qi{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ws=class s extends $t{constructor(t=.5,e=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/(i=Math.max(1,i)),p=new w,f=new ut;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let v=r+m/n*o;p.x=u*Math.cos(v),p.y=u*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let v=0;v<n;v++){let x=v+m,y=x,M=x+n+1,_=x+n+2,b=x+1;a.push(y,M,b),a.push(M,_,b)}}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ih=class s extends $t{constructor(t=new We([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(e),p=d.shape,f=d.holes;Ai.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];Ai.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Ai.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];p=p.concat(x)}for(let m=0,v=p.length;m<v;m++){let x=p[m];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],y=x[0]+u,M=x[1]+u,_=x[2]+u;n.push(y,M,_),l+=3}}this.setIndex(n),this.setAttribute("position",new Dt(i,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let o=e[i];n.shapes.push(o.uuid)}else n.shapes.push(e.uuid);return n}(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}},dn=class s extends $t{constructor(t=1,e=32,n=16,i=0,r=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new w,d=new w,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let x=[],y=v/n,M=0;v===0&&o===0?M=.5/e:v===n&&l===Math.PI&&(M=-.5/e);for(let _=0;_<=e;_++){let b=_/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+y*a),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+M,1-y),x.push(c++)}h.push(x)}for(let v=0;v<n;v++)for(let x=0;x<e;x++){let y=h[v][x+1],M=h[v][x],_=h[v+1][x],b=h[v+1][x+1];(v!==0||o>0)&&p.push(y,M,b),(v!==n-1||l<Math.PI)&&p.push(M,_,b)}this.setIndex(p),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sh=class s extends Qi{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Zn=class s extends $t{constructor(t=1,e=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,v=(i+1)*(p-1)+f,x=(i+1)*p+f;o.push(g,m,x),o.push(m,v,x)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},rh=class s extends $t{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new w,d=new w,p=new w,f=new w,g=new w,m=new w,v=new w;for(let y=0;y<=n;++y){let M=y/n*r*Math.PI*2;x(M,r,o,t,p),x(M+.01,r,o,t,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let _=0;_<=i;++_){let b=_/i*Math.PI*2,T=-e*Math.cos(b),S=e*Math.sin(b);u.x=p.x+(T*v.x+S*g.x),u.y=p.y+(T*v.y+S*g.y),u.z=p.z+(T*v.z+S*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(_/i)}}for(let y=1;y<=n;y++)for(let M=1;M<=i;M++){let _=(i+1)*(y-1)+(M-1),b=(i+1)*y+(M-1),T=(i+1)*y+M,S=(i+1)*(y-1)+M;a.push(_,b,S),a.push(b,T,S)}function x(y,M,_,b,T){let S=Math.cos(y),D=Math.sin(y),H=_/M*y,O=Math.cos(H);T.x=b*(2+O)*.5*S,T.y=b*(2+O)*D*.5,T.z=b*Math.sin(H)*.5}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},es=class s extends $t{constructor(t=new fo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,l=new w,c=new ut,h=new w,u=[],d=[],p=[],f=[];function g(m){h=t.getPointAt(m/e,h);let v=o.normals[m],x=o.binormals[m];for(let y=0;y<=i;y++){let M=y/i*Math.PI*2,_=Math.sin(M),b=-Math.cos(M);l.x=b*v.x+_*x.x,l.y=b*v.y+_*x.y,l.z=b*v.z+_*x.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<e;m++)g(m);g(r===!1?e:0),function(){for(let m=0;m<=e;m++)for(let v=0;v<=i;v++)c.x=m/e,c.y=v/i,p.push(c.x,c.y)}(),function(){for(let m=1;m<=e;m++)for(let v=1;v<=i;v++){let x=(i+1)*(m-1)+(v-1),y=(i+1)*m+(v-1),M=(i+1)*m+v,_=(i+1)*(m-1)+v;f.push(x,y,_),f.push(y,M,_)}}()})(),this.setIndex(f),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ah=class extends $t{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new w,r=new w;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),v=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,v),Sd(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),Sd(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Dt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Sd(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var $v=Object.freeze({__proto__:null,BoxGeometry:ve,CapsuleGeometry:Wr,CircleGeometry:Kc,ConeGeometry:qr,CylinderGeometry:Ge,DodecahedronGeometry:Jc,EdgesGeometry:Qc,ExtrudeGeometry:Nn,IcosahedronGeometry:nh,LatheGeometry:Vs,OctahedronGeometry:Gs,PlaneGeometry:Ve,PolyhedronGeometry:Qi,RingGeometry:Ws,ShapeGeometry:ih,SphereGeometry:dn,TetrahedronGeometry:sh,TorusGeometry:Zn,TorusKnotGeometry:rh,TubeGeometry:es,WireframeGeometry:ah});var vo=class extends ue{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ee=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ns=class extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Wa(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Q0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var qs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];e:{t:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break n}if(t>=r)break e;{let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0}}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends qs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case vu:r=t,a=2*e-n;break;case xu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:o=t,l=2*n-e;break;case xu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),g=f*f,m=g*f,v=-d*m+2*d*g-d*f,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,M=p*m-p*g;for(let _=0;_!==a;++_)r[_]=v*o[h+_]+x*o[c+_]+y*o[l+_]+M*o[u+_];return r}},lh=class extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ch=class extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wa(e,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wa(t.times,Array),values:Wa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Za:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Q0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a];if(c!==t[a+1]&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=e[h+p];if(f!==e[u+p]||f!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};In.prototype.TimeBufferType=Float32Array,In.prototype.ValueBufferType=Float32Array,In.prototype.DefaultInterpolation=Sc;var $i=class extends In{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool",$i.prototype.ValueBufferType=Array,$i.prototype.DefaultInterpolation=Za,$i.prototype.InterpolantFactoryMethodLinear=void 0,$i.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends In{};hh.prototype.ValueTypeName="color";var uh=class extends In{};uh.prototype.ValueTypeName="number";var dh=class extends qs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends In{InterpolantFactoryMethodLinear(t){return new dh(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion",xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends In{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string",Zi.prototype.ValueBufferType=Array,Zi.prototype.DefaultInterpolation=Za,Zi.prototype.InterpolantFactoryMethodLinear=void 0,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends In{};ph.prototype.ValueTypeName="vector";var fh=class{constructor(t,e,n){let i=this,r,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){l++,o===!1&&i.onStart!==void 0&&i.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},tg=new fh,mh=class{constructor(t){this.manager=t!==void 0?t:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yo=class extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gl=new zt,Td=new w,Ed=new w,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Td.setFromMatrixPosition(t.matrixWorld),e.position.copy(Td),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ad=new zt,Rr=new w,Wl=new w,gh=class extends Mo{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rr),Wl.copy(n.position),Wl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wl),n.updateMatrixWorld(),i.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad)}},Ii=class extends Xs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gh}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vh=class extends Mo{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},_o=class extends Xs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Zv=new zt,Kv=new zt,Jv=new zt;var bo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Rd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Rd(){return performance.now()}var Qv=new w,tx=new ge,ex=new w,nx=new w;var ix=new w,sx=new ge,rx=new w,ax=new w;var Ph="\\[\\]\\.:\\/",eg=new RegExp("["+Ph+"]","g"),ql="[^"+Ph+"]",ng="[^"+Ph.replace("\\.","")+"]",ig=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ql)+/(WCOD+)?/.source.replace("WCOD",ng)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql)+"$"),sg=["material","materials","bones","map"],ye=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=class{constructor(s,t,e){let n=e||ye.parseTrackName(t);this._targetGroup=s,this._bindings=s.subscribe_(t,n)}getValue(s,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(s,t)}setValue(s,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(s,t)}bind(){let s=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=s.length;t!==e;++t)s[t].bind()}unbind(){let s=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=s.length;t!==e;++t)s[t].unbind()}},ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray],ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);var Cd=new zt,wo=class{constructor(t,e,n=0,i=1/0){this.ray=new Ji(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(t,e=!0,n=[]){return xh(t,this,n,e),n.sort(Pd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)xh(t[i],this,n,e);return n.sort(Pd),n}};function Pd(s,t){return s.distance-t.distance}function xh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)xh(r[o],t,e,!0)}}var lx=new ut;var cx=new w,hx=new w;var ux=new w;var dx=new w,px=new zt,fx=new zt;var mx=new w,gx=new rt,vx=new rt;var xx=new w,yx=new w,Mx=new w;var _x=new w,bx=new kr;var wx=new Dn;var Sx=new w;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xl}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xl);var Co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rg=new Hs(-1,1,1,-1,0,1),Lh=class extends $t{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},ag=new Lh,Ui=class{constructor(t){this._mesh=new Et(ag,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Po=class extends fn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Di.clone(t.uniforms),this.material=new ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ui(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zr=class extends fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Lo=class extends fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Io=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Po(Co),this.copyPass.material.blending=Ld,this.clock=new bo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zr!==void 0&&(o instanceof Zr?n=!0:o instanceof Lo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kr=class extends fn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new rt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var ap={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zs=class s extends fn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(r,o,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Qe(r,o,{type:On});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Qe(r,o,{type:On});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=ap;this.highPassUniforms=Di.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ut(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Co;this.copyUniforms=Di.clone(h.uniforms),this.blendMaterial=new ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Se,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new rt,this.oldClearAlpha=1,this.basic=new Ae,this.fsQuad=new Ui(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Zs.BlurDirectionX=new ut(1,0);Zs.BlurDirectionY=new ut(0,1);var op={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Do=class extends fn{constructor(){super();let t=op;this.uniforms=Di.clone(t.uniforms),this.material=new vo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ud?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===So?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Od?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Js=class extends ci{constructor(){super();let t=new ve;t.deleteAttribute("uv");let e=new ee({side:Mh}),n=new ee,i=new Ii(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Et(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Et(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Et(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Et(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Et(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Et(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Et(t,Ks(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new Et(t,Ks(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let f=new Et(t,Ks(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let g=new Et(t,Ks(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Et(t,Ks(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let v=new Et(t,Ks(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ks(s){let t=new Ae;return t.color.setScalar(s),t}var og="photos",lg="media";var i1={[og]:new Map,[lg]:new Map};function lp(s,t,e,n,i,r={}){let o=hg(s,t,e,n,i),a=o.canvas.getContext("2d"),l=o.canvas.width-46,c=e==="gold"?58:46;for(let h of[r.voice&&"voice",r.back&&"back"].filter(Boolean))a.save(),a.shadowColor="rgba(0,0,0,.35)",a.shadowBlur=8,a.fillStyle=h==="voice"?"rgba(255,90,106,.95)":"rgba(255,211,107,.95)",a.beginPath(),a.arc(l,c,22,0,Math.PI*2),a.fill(),a.restore(),a.strokeStyle="#fff",a.fillStyle="#fff",a.lineWidth=3.2,a.lineCap="round",a.lineJoin="round",h==="voice"?(a.beginPath(),a.moveTo(l-10,c-5),a.lineTo(l-5,c-5),a.lineTo(l+1,c-11),a.lineTo(l+1,c+11),a.lineTo(l-5,c+5),a.lineTo(l-10,c+5),a.closePath(),a.fill(),a.beginPath(),a.arc(l+3,c,7,-.9,.9),a.stroke(),a.beginPath(),a.arc(l+3,c,12,-.9,.9),a.stroke()):(a.beginPath(),a.arc(l,c,9,-2.6,1.6),a.stroke(),a.beginPath(),a.moveTo(l-13,c-9),a.lineTo(l-8,c-2),a.lineTo(l-2,c-9),a.stroke()),l-=52;return o}function cp(s,t,e,n){let i=s.width,r=s.height,o=document.createElement("canvas");o.width=i,o.height=r;let a=o.getContext("2d"),l=t&&t.type==="photo"&&t.image?"photo":t&&t.type==="text"&&t.text?"text":"none",c=`${n}, "Kaiti SC", "STKaiti", "KaiTi", cursive`,h=(g,m,v,x,y="#fbf6ea")=>{a.fillStyle=y,a.fillRect(g,m,v,x);for(let M=0;M<v*x/220;M++)a.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,a.fillRect(g+Math.random()*v,m+Math.random()*x,1.5,1.5)},u,d,p,f;if(e==="polaroid"){h(0,0,i,r,"#f6f1e4");let g=s.__img||{x:30,y:30,w:i-60,h:i-60};u=g.x,d=g.y,p=g.w,f=g.h}else if(e==="gold"){let g=a.createLinearGradient(0,0,i,r);g.addColorStop(0,"#6e4a12"),g.addColorStop(.3,"#e9c76d"),g.addColorStop(.6,"#9a6b1c"),g.addColorStop(1,"#f2d98f"),a.fillStyle=g,a.fillRect(0,0,i,r),u=34,d=34,p=i-68,f=r-68}else a.beginPath(),a.roundRect?a.roundRect(0,0,i,r,28):a.rect(0,0,i,r),a.clip(),u=0,d=0,p=i,f=r;if(l==="photo"){let g=Math.max(p/t.image.width,f/t.image.height),m=p/g,v=f/g;if(a.drawImage(t.image,(t.image.width-m)/2,(t.image.height-v)/2,m,v,u,d,p,f),t.text){let x=a.createLinearGradient(0,d+f-120,0,d+f);x.addColorStop(0,"rgba(0,0,0,0)"),x.addColorStop(1,"rgba(0,0,0,.6)"),a.fillStyle=x,a.fillRect(u,d+f-120,p,120),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",Uo(a,t.text,p-50,40,c),a.fillText(t.text,u+p/2,d+f-42)}e==="polaroid"&&(a.strokeStyle="rgba(0,0,0,.12)",a.lineWidth=2,a.strokeRect(u,d,p,f))}else{e==="polaroid"&&(u=0,d=0,p=i,f=r),e!=="polaroid"&&h(u,d,p,f);let g=()=>{a.save(),a.translate(u+p-92,d+82),a.rotate(.18),a.strokeStyle="rgba(180,60,60,.5)",a.lineWidth=3,a.beginPath(),a.arc(0,0,46,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(0,0,37,0,Math.PI*2),a.stroke(),a.fillStyle="rgba(180,60,60,.58)",a.font="600 14px Georgia, serif",a.textAlign="center",a.fillText("MERRY",0,-5),a.fillText("XMAS",0,14),a.restore()};if(l==="text"){let m=p-76,v=f-210,x=String(t.text).split(`
`).length,y=66,M,_;do a.font=`${y}px ${c}`,M=cg(a,t.text,m),_=y*1.55,y-=2;while((M.length*_>v||M.length>x&&y>34)&&y>18);let b=M.length<=4,T=M.length*_,S=b?d+60+(f-60-T)/2+_*.7:d+150+y;a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;let D=S+y*.3;for(let H=D-Math.floor((D-d-40)/_)*_;H<d+f-30;H+=_)a.beginPath(),a.moveTo(u+34,H),a.lineTo(u+p-34,H),a.stroke();g(),a.fillStyle="#3a2a22",a.textBaseline="alphabetic",a.textAlign=b?"center":"left",M.forEach((H,O)=>a.fillText(H,b?u+p/2:u+50,S+O*_)),a.fillStyle="rgba(180,70,70,.7)",a.textAlign="right",a.font=`${Math.round(y*.6)}px ${c}`,a.fillText("\u2661",u+p-50,Math.min(d+f-40,S+(M.length-1)*_+_*.95))}else{a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;for(let m=d+70;m<d+f-30;m+=54)a.beginPath(),a.moveTo(u+34,m),a.lineTo(u+p-34,m),a.stroke();g(),a.fillStyle="rgba(120,90,70,.45)",a.textAlign="center",a.font=`34px ${c}`,a.fillText("\u2661",u+p/2,d+f*.6)}}return o}function cg(s,t,e){let n=[];for(let i of String(t).split(`
`)){let r="";for(let o of i)s.measureText(r+o).width>e&&r?(n.push(r),r=o):r+=o;n.push(r)}return n}function hg(s,t,e,n,i){let r=s.width,o=s.height,a=document.createElement("canvas"),l=a.getContext("2d");if(e==="polaroid"){let h=n?120:70,u=520,d=Math.min(1.6,Math.max(.62,r/o)),p=d>=1?u:Math.round(u*d),f=d>=1?Math.round(u/d):u,g=p+30*2;a.width=g,a.height=30+f+h,a.__img={x:30,y:30,w:p,h:f},l.fillStyle="#fbf8f1",l.fillRect(0,0,a.width,a.height);for(let m=0;m<1400;m++)l.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,l.fillRect(Math.random()*a.width,Math.random()*a.height,1.5,1.5);Ih(l,s,r,o,30,30,p,f),l.strokeStyle="rgba(0,0,0,0.12)",l.lineWidth=2,l.strokeRect(30,30,p,f),n&&t&&(l.fillStyle="#3a2f28",l.textAlign="center",l.textBaseline="middle",Uo(l,t,g-60,52,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(t,g/2,30+f+h/2+4))}else if(e==="gold"){let h=r/o,u=h>=1?560:Math.round(560*h),d=h>=1?Math.round(560/h):560,p=34;a.width=u+p*2,a.height=d+p*2+(n&&t?64:0);let f=l.createLinearGradient(0,0,a.width,a.height);f.addColorStop(0,"#7a5214"),f.addColorStop(.25,"#f7dc8a"),f.addColorStop(.5,"#a8741e"),f.addColorStop(.75,"#ffe9a8"),f.addColorStop(1,"#6e4a12"),l.fillStyle=f,l.fillRect(0,0,a.width,a.height),l.strokeStyle="rgba(60,35,5,0.6)",l.lineWidth=3,l.strokeRect(p*.35,p*.35,a.width-p*.7,a.height-p*.7),l.fillStyle="#1a1208",l.fillRect(p-6,p-6,u+12,d+12),Ih(l,s,r,o,p,p,u,d),n&&t&&(l.fillStyle="#3b2606",l.textAlign="center",l.textBaseline="middle",Uo(l,t,a.width-60,40,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(t,a.width/2,d+p*2+22))}else{let h=r/o;a.width=h>=1?600:Math.round(600*h),a.height=h>=1?Math.round(600/h):600;let u=28;if(l.beginPath(),l.roundRect?l.roundRect(0,0,a.width,a.height,u):l.rect(0,0,a.width,a.height),l.clip(),Ih(l,s,r,o,0,0,a.width,a.height),n&&t){let d=l.createLinearGradient(0,a.height-110,0,a.height);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.6)"),l.fillStyle=d,l.fillRect(0,a.height-110,a.width,110),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",Uo(l,t,a.width-60,44,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(t,a.width/2,a.height-42)}}return{canvas:a,aspect:a.width/a.height}}function Ih(s,t,e,n,i,r,o,a){let l=Math.max(o/e,a/n),c=o/l,h=a/l;s.drawImage(t,(e-c)/2,(n-h)/2,c,h,i,r,o,a)}function Uo(s,t,e,n,i){let r=n;do s.font=`${r}px ${i}`,r-=2;while(s.measureText(t).width>e&&r>14)}var Fn=null,No=null,Dh=new Set;function up(s){No=s}function Nh(s){return Dh.add(s),()=>Dh.delete(s)}var Uh=()=>Dh.forEach(s=>{try{s(Fn?Fn.key:null)}catch{}});function Oo(s,t=s){if(tr(),!s)return Promise.resolve();let e=new Audio(s);return e.playsInline=!0,Fn={a:e,key:t},No?.duck?.(!0),Uh(),new Promise(n=>{let i=()=>{Fn&&Fn.a===e&&(Fn=null,No?.duck?.(!1),Uh()),n()};e.onended=i,e.onerror=i,e.play().catch(i)})}function tr(){if(!Fn)return;let{a:s}=Fn;Fn=null;try{s.pause()}catch{}No?.duck?.(!1),Uh()}var Qr=s=>!!Fn&&(s==null||Fn.key===s),Jr;function ta(){if(!Jr){let s=window.AudioContext||window.webkitAudioContext;if(!s)return null;Jr=new s}return Jr.state==="suspended"&&Jr.resume(),Jr}function qe(s=880,t=.18,e=1.6){let n=ta();if(!n)return;let i=n.currentTime,r=n.createGain();r.gain.value=t,r.connect(n.destination),[[1,1],[2.76,.45],[5.4,.22],[8.93,.1]].forEach(([o,a])=>{let l=n.createOscillator(),c=n.createGain();l.type="sine",l.frequency.value=s*o,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(a,i+.004),c.gain.exponentialRampToValueAtTime(5e-4,i+e/Math.sqrt(o)),l.connect(c),c.connect(r),l.start(i),l.stop(i+e+.1)})}function dp(s=1){let t=ta();if(!t)return;let e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(260*s,e),n.frequency.exponentialRampToValueAtTime(620*s,e+.08),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.22,e+.01),i.gain.exponentialRampToValueAtTime(1e-4,e+.22),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.25),qe(1046*s,.06,.9)}function Te(s=784){[0,4,7,12,16].forEach((t,e)=>setTimeout(()=>qe(s*Math.pow(2,t/12),.1,1.8),e*70))}function pp(){let s=ta();if(!s)return;let t=s.currentTime,e=s.createOscillator(),n=s.createGain();e.type="sine",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(60,t+.15),n.gain.setValueAtTime(.25,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.2),e.connect(n),n.connect(s.destination),e.start(t),e.stop(t+.22)}var ui;function er(s=.5){let t=ta();if(!t)return;if(!ui){ui=t.createBuffer(1,t.sampleRate*.6,t.sampleRate);let r=ui.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1}let e=t.currentTime,n=t.createGain();n.gain.value=s,n.connect(t.destination);let i=(r,o,a,l,c,h=.9)=>{let u=t.createBufferSource();u.buffer=ui;let d=t.createBiquadFilter();d.type="bandpass",d.Q.value=h,d.frequency.setValueAtTime(a,e+r),d.frequency.exponentialRampToValueAtTime(l,e+r+o);let p=t.createBiquadFilter();p.type="highpass",p.frequency.value=700;let f=t.createGain();f.gain.setValueAtTime(1e-4,e+r),f.gain.exponentialRampToValueAtTime(c,e+r+o*.35),f.gain.exponentialRampToValueAtTime(1e-4,e+r+o),u.connect(d),d.connect(p),p.connect(f),f.connect(n),u.start(e+r,Math.random()*.2,o+.05)};i(0,.28,1400,4200,.35),i(.05,.22,2600,6e3,.12,1.6);for(let r=0;r<5;r++)i(.03+Math.random()*.2,.025+Math.random()*.03,3e3+Math.random()*3e3,5e3+Math.random()*3e3,.08+Math.random()*.08,3);i(.27,.06,900,600,.12,1.2)}var Qs=.8,fp=!0;function mp(s,t=.8){fp=s,Qs=t}function nr(s,t){let e=s.createGain();return e.gain.value=t*Qs,e.connect(s.destination),e}function gp(s){if(!ui){ui=s.createBuffer(1,s.sampleRate*.6,s.sampleRate);let e=ui.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}let t=s.createBufferSource();return t.buffer=ui,t.loop=!0,t}var di=()=>fp&&ta();function Bn(s=.9,t=!0,e=.35){let n=di();if(!n)return;let i=n.currentTime,r=nr(n,e),o=gp(n),a=n.createBiquadFilter(),l=n.createGain();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(t?300:3e3,i),a.frequency.exponentialRampToValueAtTime(t?3200:260,i+s),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(1,i+s*.45),l.gain.exponentialRampToValueAtTime(1e-4,i+s),o.connect(a),a.connect(l),l.connect(r),o.start(i),o.stop(i+s+.05)}function Ni(s=1.5,t=14,e=.05){if(!di())return;let n=Math.round(s*t),i=[1568,1760,2093,2349,2637,3136,3520];for(let r=0;r<n;r++)setTimeout(()=>qe(i[Math.floor(Math.random()*i.length)],e*Qs*(.5+Math.random()*.6),.8),r/n*s*1e3+Math.random()*60)}function Oh(s=2,t=.12){let e=di();if(!e)return;let n=e.currentTime,i=nr(e,t);[0,7,12].forEach((r,o)=>{let a=e.createOscillator(),l=e.createGain();a.type=o?"sine":"triangle",a.frequency.setValueAtTime(110*Math.pow(2,r/12),n),a.frequency.exponentialRampToValueAtTime(440*Math.pow(2,r/12),n+s),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(o?.35:.6,n+s*.9),l.gain.exponentialRampToValueAtTime(1e-4,n+s+.15),a.connect(l),l.connect(i),a.start(n),a.stop(n+s+.2)}),Bn(s,!0,t*1.6)}var hp=0;function vp(s=1){let t=di();if(!t||performance.now()-hp<110)return;hp=performance.now();let e=t.currentTime,n=nr(t,.32*Math.min(1.4,s)),i=t.createOscillator(),r=t.createGain();i.type="sine",i.frequency.setValueAtTime(90+Math.random()*30,e),i.frequency.exponentialRampToValueAtTime(38,e+.45),r.gain.setValueAtTime(1,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.6),i.connect(r),r.connect(n),i.start(e),i.stop(e+.65);let o=gp(t),a=t.createBiquadFilter(),l=t.createGain();a.type="lowpass",a.frequency.setValueAtTime(2400,e),a.frequency.exponentialRampToValueAtTime(300,e+.5),l.gain.setValueAtTime(.7,e),l.gain.exponentialRampToValueAtTime(1e-4,e+.55),o.connect(a),a.connect(l),l.connect(n),o.start(e),o.stop(e+.6);for(let c=0;c<10;c++){let h=t.createBufferSource(),u=t.createBiquadFilter(),d=t.createGain(),p=e+.25+Math.random()*.9;h.buffer=ui,u.type="highpass",u.frequency.value=3e3+Math.random()*3e3,d.gain.setValueAtTime(1e-4,p),d.gain.exponentialRampToValueAtTime(.25+Math.random()*.3,p+.004),d.gain.exponentialRampToValueAtTime(1e-4,p+.04),h.connect(u),u.connect(d),d.connect(n),h.start(p,Math.random()*.4,.06)}}function xp(s=.8){let t=di();if(!t)return;let e=t.currentTime,n=nr(t,.08),i=t.createOscillator(),r=t.createGain();i.type="sine",i.frequency.setValueAtTime(700,e),i.frequency.exponentialRampToValueAtTime(2400,e+s),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(1,e+.08),r.gain.exponentialRampToValueAtTime(1e-4,e+s),i.connect(r),r.connect(n),i.start(e),i.stop(e+s+.05),Bn(s,!0,.12)}function yp(s=!1){let t=di();if(!t)return;let e=t.currentTime,n=nr(t,.18),i=t.createOscillator(),r=t.createGain();i.type="sine",i.frequency.value=s?1320:880,r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(1,e+.01),r.gain.exponentialRampToValueAtTime(1e-4,e+(s?.6:.25)),i.connect(r),r.connect(n),i.start(e),i.stop(e+.7)}function Fo(s=1){di()&&(qe(2093,.12*s*Qs,2.2),setTimeout(()=>qe(3136,.07*s*Qs,1.8),60),Ni(.8,18,.035*s))}function pi(s=3,t=.09){let e=di();if(!e)return;let n=e.currentTime,i=nr(e,t);[262,330,392,523,659].forEach((r,o)=>{let a=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.value=r,a.detune.value=(Math.random()-.5)*12,l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.5/(1+o*.3),n+s*.5),l.gain.exponentialRampToValueAtTime(1e-4,n+s),a.connect(l),l.connect(i),a.start(n),a.stop(n+s+.1)})}function Mp(){di()&&[0,4,7,11,14,19].forEach((s,t)=>setTimeout(()=>qe(784*Math.pow(2,s/12),.09*Qs,2),t*90))}var $e=Math.PI*2,se=Math.random,ir=()=>{let s=0;for(;!s;)s=se();return Math.sqrt(-2*Math.log(s))*Math.cos($e*se())},ie=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],en=(s,t)=>[s[0]*t,s[1]*t,s[2]*t],sr=s=>{let t=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/t,s[1]/t,s[2]/t]},_p=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]];function wp(s){let t=sr(s),e=Math.abs(t[1])>.95?[1,0,0]:[0,1,0],n=sr(_p(e,t)),i=_p(n,t);return r=>ie(ie(en(n,r[0]),en(t,r[1])),en(i,r[2]))}function fi({th:s,phi:t,L:e,W:n,cup:i=.3,curl:r=.1,prof:o="round",notch:a=0,ruffle:l=0,r0:c=0,y0:h=0,seed:u=0}){let d=[Math.sin(t)*Math.cos(s),Math.cos(t),Math.sin(t)*Math.sin(s)],p=[-Math.sin(s),0,Math.cos(s)],f=[Math.cos(t)*Math.cos(s),-Math.sin(t),Math.cos(t)*Math.sin(s)],g=[c*Math.cos(s),h,c*Math.sin(s)],m=o==="point"?x=>Math.pow(Math.sin(Math.PI*Math.min(1,x)),1.1)*(1-.15*x):o==="leaf"?x=>Math.sin(Math.PI*Math.pow(x,.8)):x=>Math.sqrt(Math.max(0,Math.sin(Math.PI*(.06+.94*Math.pow(x,.75)))))*(x>.92?Math.sqrt(Math.max(0,(1-x)/.08)):1),v=(x,y)=>{let M=n*m(x),_=x*e;a&&(_*=1-a*Math.max(0,1-Math.abs(y)*3.5)*Math.pow(x,8));let b=r*e*x*x*x-i*M*y*y+l*n*Math.sin(y*7+u)*x*x;return ie(ie(ie(g,en(d,_)),en(p,y*M)),en(f,b))};return{area:e*n,sample(){let x=se();return x<.42?v(se(),se()<.5?-1:1):x<.5?v(.15+.85*se(),ir()*.04):v(Math.sqrt(se()),se()*2-1)}}}function tn(s,t,e,n,i,r){let o=l=>{let c=1-l;return ie(ie(en(s,c*c*c),en(t,3*c*c*l)),ie(en(e,3*c*l*l),en(n,l*l*l)))};return{area:Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2])*(i+r)*3,P:o,sample(){let l=se(),c=o(l),h=o(Math.min(1,l+.01)),u=o(Math.max(0,l-.01)),d=sr([h[0]-u[0],h[1]-u[1],h[2]-u[2]]),p=wp(d),f=se()*$e,g=i+(r-i)*l;return ie(c,p([Math.cos(f)*g,0,Math.sin(f)*g]))}}}function an(s,t,e=[0,1,0],n=1){let i=wp(e);return s.map(r=>({area:r.area*n*n,sample:()=>ie(t,en(i(r.sample()),n))}))}function is(s,t){return{area:t*t*6,sample(){let e=se()*2-1,n=se()*$e,i=Math.sqrt(1-e*e);return ie(s,[Math.cos(n)*i*t,e*t,Math.sin(n)*i*t])}}}function bp(s,t=1.15){let e=[],n=se()*$e;for(let i=0;i<5;i++)e.push(fi({th:n+i*$e/5,phi:t,L:.5,W:s?.42:.5,cup:.35,curl:.12,notch:s,r0:.04}));for(let i=0;i<10;i++){let r=n+i*$e/10,o=[Math.cos(r)*.18,.2,Math.sin(r)*.18];e.push(tn([0,0,0],[0,.08,0],en(o,.8),o,.008,.006),is(o,.025))}return e}function ea(s,t){return[fi({th:0,phi:0,L:s,W:t,cup:.25,curl:.2,prof:"leaf"})]}var Sp={rose(){let s=[],t=[0,.45,0],e=30;for(let o=0;o<e;o++){let a=o/(e-1);s.push(fi({th:o*2.39996,phi:.06+.9*Math.pow(a,1.6),L:.3+.24*a,W:.18+.3*a,cup:1.4-.8*a,curl:.03+.28*a*a,r0:.015+.05*a,y0:-.14*a}))}let n=[0,1,.6],i=an(s,t,n);for(let o=0;o<5;o++)i.push(...an([fi({th:o*$e/5+.3,phi:2.1,L:.22,W:.08,cup:.1,curl:-.1,prof:"point"})],[0,.32,0],n));let r=tn([0,.33,0],[.04,-.1,.05],[-.06,-.55,-.04],[.02,-1.05,.03],.028,.024);return i.push(r),i.push(...an(ea(.42,.22),r.P(.42),[.8,.35,.3])),i.push(...an(ea(.36,.2),r.P(.68),[-.75,.3,-.35])),i},peony(){let s=[];for(let n=0;n<72;n++){let i=n/71;s.push(fi({th:n*2.39996,phi:.25+1*Math.pow(i,.9),L:.22+.32*i,W:.2+.3*i,cup:.6-.3*i,curl:.1+.25*i,ruffle:.12,seed:n,r0:.06+.1*i,y0:-.08*i}))}for(let n=0;n<40;n++){let i=n*2.39996,r=Math.sqrt(n/40)*.1;s.push(is([Math.cos(i)*r,.1,Math.sin(i)*r],.02))}let e=an(s,[0,.35,0],[0,1,.55]);e.push(tn([0,.2,0],[0,-.2,.02],[.03,-.6,0],[.02,-1,.02],.03,.026));for(let n=0;n<3;n++){let i=n*$e/3+.4,r=[0,0-n*.12,0];for(let o=-1;o<=1;o++)e.push(...an(ea(.4-Math.abs(o)*.08,.16),r,[Math.cos(i+o*.5),.15,Math.sin(i+o*.5)]))}return e},lily(){let s=[];for(let i=0;i<6;i++){let r=i%2===0;s.push(fi({th:i*$e/6,phi:.62,L:.95,W:r?.34:.27,cup:.18,curl:.62,prof:"point",r0:.03}))}for(let i=0;i<6;i++){let r=i*$e/6+.5,o=[Math.cos(r)*.28,.62,Math.sin(r)*.28];s.push(tn([0,0,0],[0,.3,0],[Math.cos(r)*.15,.5,Math.sin(r)*.15],o,.01,.008)),s.push(is(o,.04),is(ie(o,[Math.cos(r+1.6)*.03,0,Math.sin(r+1.6)*.03]),.035))}s.push(tn([0,0,0],[0,.3,0],[.03,.55,0],[.04,.72,0],.014,.012),is([.04,.74,0],.045));let t=an(s,[0,.05,0],[.25,1,.15]),e=tn([0,.05,0],[0,-.3,.02],[.05,-.65,-.03],[.02,-1.05,0],.026,.024);t.push(e);let n=e.P(.25);t.push(tn(n,ie(n,[-.15,.05,.05]),ie(n,[-.3,.2,.08]),ie(n,[-.36,.35,.1]),.014,.012)),t.push(...an([fi({th:0,phi:0,L:.4,W:.12,cup:.9,curl:0,prof:"point"}),fi({th:Math.PI,phi:0,L:.4,W:.12,cup:.9,curl:0,prof:"point"})],ie(n,[-.36,.35,.1]),[-.25,1,.1]));for(let[i,r]of[[.45,[.9,.5,.2]],[.6,[-.7,.4,-.5]],[.78,[.3,.4,.9]]])t.push(...an(ea(.42,.09),e.P(i),r));return t},lotus(){let s=[];[[8,.32,.55,.3],[10,.72,.68,.36],[10,1.12,.72,.38]].forEach(([n,i,r,o],a)=>{for(let l=0;l<n;l++)s.push(fi({th:l*$e/n+a*.3,phi:i,L:r,W:o,cup:.55,curl:-.04,prof:"point",r0:.1+a*.03}))});for(let n=0;n<60;n++){let i=n*2.39996,r=Math.sqrt(n/60)*.13;s.push(is([Math.cos(i)*r,.2,Math.sin(i)*r],.012))}s.push({area:.12,sample(){let n=se()*$e,i=se(),r=.06+.09*i;return[Math.cos(n)*r,.05+.15*i,Math.sin(n)*r]}});let e=an(s,[0,.15,0]);return e.push(tn([0,.15,0],[.02,-.2,0],[-.02,-.5,.02],[0,-.72,0],.025,.025)),e.push({area:2.6,sample(){let n=se()*$e,i=se(),r=i<.3?.95:i<.5?.95*se():.95*Math.sqrt(se()),o=i>=.3&&i<.5?Math.round(n/($e/16))*($e/16):n,a=-.72+.12*r*r+.05*Math.sin(o*6)*r;return[Math.cos(o)*r,a,Math.sin(o)*r*.9]}}),e},maple(){let s=Math.PI/2,t=[[s+1.95,.56],[s+.95,.9],[s,1],[s-.95,.9],[s-1.95,.56]],e=(d,p)=>[Math.cos(d)*p,Math.sin(d)*p],n=[e(-s,.1)];t.forEach(([d,p],f)=>{let g=f?t[f-1][0]:-s+$e,m=f<4?t[f+1][0]:-s,v=(g-d)/2,x=(d-m)/2;f&&n.push(e(d+v,.3)),n.push(e(d+v*.55,.5*p+.08),e(d+.26,.74*p),e(d+.17,.66*p),e(d+.12,.88*p),e(d+.06,.84*p),e(d,p),e(d-.06,.84*p),e(d-.12,.88*p),e(d-.17,.66*p),e(d-.26,.74*p),e(d-x*.55,.5*p+.08))});let i=(d,p)=>{let f=!1;for(let g=0,m=n.length-1;g<n.length;m=g++){let[v,x]=n[g],[y,M]=n[m];x>p!=M>p&&d<(y-v)*(p-x)/(M-x)+v&&(f=!f)}return f},r=n.map((d,p)=>[d,n[(p+1)%n.length]]),o=r.map(([d,p])=>Math.hypot(p[0]-d[0],p[1]-d[1])),a=o.reduce((d,p)=>d+p,0),l=[0,-.1,0],c=(d,p)=>{let f=Math.hypot(d,p),g=-.1*Math.abs(d)+.06*Math.sin(Math.atan2(p,d)*5)*f*f-.12*p*p,m=Math.cos(.3),v=Math.sin(.3);return[d+l[0],p*m-g*v+l[1],p*v+g*m]},h=[{area:3,sample(){let d=se();if(d<.4){let p=se()*a,f=0;for(;p>o[f]&&f<r.length-1;)p-=o[f++];let[g,m]=r[f],v=p/o[f];return c(g[0]+(m[0]-g[0])*v,g[1]+(m[1]-g[1])*v)}if(d<.6){let[p,f]=t[Math.floor(se()*5)],g=se(),m=Math.cos(p)*f*.95*g,v=Math.sin(p)*f*.95*g;if(se()<.35){let y=se()<.5?1:-1,M=.35+se()*.35,_=se()*.22*f;m=Math.cos(p)*f*M+Math.cos(p+y*.8)*_,v=Math.sin(p)*f*M+Math.sin(p+y*.8)*_}let x=c(m,v);return x[2]+=.015,x}for(;;){let p=se()*2-1,f=se()*2-1;if(i(p,f))return c(p,f)}}}],u=c(0,0);return h.push(tn(u,ie(u,[.02,-.25,-.05]),ie(u,[.08,-.55,-.02]),ie(u,[.12,-.85,.05]),.02,.014)),h},peach(){let s=[],t=tn([-.95,-.85,-.25],[-.4,-.3,.3],[.2,.25,-.25],[.85,.8,.2],.045,.014),e=tn(t.P(.35),ie(t.P(.35),[.2,-.05,.25]),ie(t.P(.35),[.4,-.1,.3]),ie(t.P(.35),[.55,-.2,.35]),.022,.01),n=tn(t.P(.6),ie(t.P(.6),[-.15,.2,.1]),ie(t.P(.6),[-.3,.35,.05]),ie(t.P(.6),[-.4,.55,-.05]),.022,.01);s.push(t,e,n),[[t,.18],[t,.45],[t,.75],[t,.95],[e,.7],[e,1],[n,.6],[n,1]].forEach(([r,o],a)=>{let l=r.P(o),c=sr([ir()*.6,.6,.5+ir()*.4]);a%4===3?s.push(...an([is([0,.08,0],.08)],l,c,1)):s.push(...an(bp(0,1.25),l,c,.5))});for(let[r,o,a]of[[t,.3,[.2,.3,1]],[t,.55,[.3,-.5,-.8]],[n,.35,[-.9,.2,.3]],[t,.85,[-.6,.1,.8]]])s.push(...an(ea(.32,.1),r.P(o),a));return s},sakura(){let s=[],t=tn([-1,-.7,.2],[-.4,-.2,-.35],[.3,.35,.3],[.95,.65,-.1],.035,.012),e=tn(t.P(.45),ie(t.P(.45),[.15,-.2,.25]),ie(t.P(.45),[.3,-.35,.3]),ie(t.P(.45),[.45,-.55,.25]),.018,.008);s.push(t,e);for(let[n,i]of[[t,.2],[t,.4],[t,.62],[t,.82],[t,1],[e,.6],[e,1]]){let r=n.P(i),o=3+(se()<.5?1:0);for(let a=0;a<o;a++){let l=sr([ir()*.7,-.3+ir()*.5,ir()*.7]),c=.16+se()*.1,h=ie(r,en(l,c));s.push(tn(r,ie(r,en(l,c*.3)),ie(r,en(l,c*.7)),h,.006,.005)),s.push(...an(bp(.16,1.3),h,sr(ie(l,[0,.4,.3])),.36))}}return s}},rr=Object.keys(Sp),Fh={};function Tp(s){if(Fh[s])return Fh[s];let t=Sp[s](),e=t.reduce((u,d)=>u+d.area,0),n=[],i=0;for(let u of t)n.push(i+=u.area/e);let r=36e3,o=new Float32Array(r*3),a=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let u=0;u<r;u++){let d=se(),p=0,f=n.length-1;for(;p<f;){let m=p+f>>1;n[m]<d?p=m+1:f=m}let g=t[p].sample();for(let m=0;m<3;m++)o[u*3+m]=g[m],a[m]=Math.min(a[m],g[m]),l[m]=Math.max(l[m],g[m])}let c=[0,1,2].map(u=>(a[u]+l[u])/2),h=2/Math.max(l[0]-a[0],l[1]-a[1],l[2]-a[2]);for(let u=0;u<r;u++)for(let d=0;d<3;d++)o[u*3+d]=(o[u*3+d]-c[d])*h;return Fh[s]=o}var Bo=.35,_t=Math.PI*2,de=s=>s<0?0:s>1?1:s,ss=s=>s*s*(3-2*s);var Ep=["swirl","burst","spiral","wave","rain"],ug=[.35,.3,.5,.5,.45],na={snow:"#a8dcff",sakura:"#ff9ccf",rose:"#ff3d63",lily:"#fff1d6",maple:"#ff7a2e"},dg={petalOrbit:[{t:0,d:1.75,el:.62,az:-1.7,look:.55,w:1},{t:.55,d:1.2,el:.24,az:-.55,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],windPan:[{t:0,d:1.5,el:.14,az:.4,look:.5,w:1},{t:.6,d:1.12,el:.12,az:.12,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],fountainRise:[{t:0,d:1.3,el:-.02,az:-.3,look:.3,w:1},{t:.6,d:1.12,el:.06,az:-.1,look:.45,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],snowDrift:[{t:0,d:1.5,el:.42,az:.75,look:.6,w:1},{t:.7,d:1.08,el:.13,az:.12,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],crane:[{t:0,d:.34,el:.02,az:-.5,look:.04,w:1},{t:.55,d:.42,el:-.1,az:.35,look:.8,w:1},{t:.72,d:.55,el:-.14,az:.45,look:1,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],orbit:[{t:0,d:.8,el:.3,az:-2.2,look:.45,w:1},{t:.78,d:.9,el:.12,az:.15,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],dolly:[{t:0,d:2.3,el:.42,az:.25,look:.55,w:1},{t:.75,d:1.05,el:.12,az:0,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],swoop:[{t:0,d:1.5,el:1.3,az:.9,look:.35,w:1},{t:.55,d:.7,el:.05,az:-.35,look:.45,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}]},pg=new Set(["model","pine","cedar","holly"]),ko=new Set(["heart","text","star","snowflake"]),Wt=()=>{let s=0,t=0;for(;s===0;)s=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(s))*Math.cos(_t*t)},fg={low:1,medium:1.5,high:2};function mg(s){let t=[],e=[];for(let i of s){let r=i.index?i.toNonIndexed():i;t.push(...r.attributes.position.array),e.push(...r.attributes.normal.array)}let n=new $t;return n.setAttribute("position",new Dt(t,3)),n.setAttribute("normal",new Dt(e,3)),n}function ar(s){let t=[],e=[],n=[];for(let r of s){let o=r.index?r.toNonIndexed():r;if(t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),o.attributes.uv)n.push(...o.attributes.uv.array);else for(let a=0;a<o.attributes.position.count;a++)n.push(.5,.5)}let i=new $t;return i.setAttribute("position",new Dt(t,3)),i.setAttribute("normal",new Dt(e,3)),i.setAttribute("uv",new Dt(n,2)),i}function Ho(s,t,e=.25,n=0,i=6){let r=new Ve(s,t,4,i);r.translate(0,t/2,0);let o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/s,c=o.getY(a)/t;o.setZ(a,e*s*(l*l*4)*(.4+c)-n*t*c*c)}return r.computeVertexNormals(),r}var gg=`
  attribute vec3 aScatter;
  attribute vec3 color;
  attribute float aSize;
  attribute float aRand;
  attribute float aKind;
  attribute float aT;
  attribute float aOrder;
  uniform float uTime, uMix, uSize, uPR, uTwinkle, uSpread, uSwirl, uStyle, uDir, uBaseY, uH, uLift, uHQ, uDrift, uScSize;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpark;
  float backOut(float x) { float c1 = 1.5; float y = x - 1.0; return 1.0 + (c1 + 1.0) * y * y * y + c1 * y * y; }
  // \u65CB\u5EA6\u573A\uFF08curl\uFF09\uFF1A\u65E0\u6563\u5EA6\u7684\u6D41\u573A\uFF0C\u7C92\u5B50\u50CF\u5728\u6C34\u6D41\u91CC\u4E00\u6837\u987A\u6ED1\u5730\u6D41\u52A8\uFF1B\u53EA\u5728\u53D8\u5F62\u9014\u4E2D\u51FA\u73B0\uFF0C\u9996\u5C3E\u4E3A 0
  vec3 curlFlow(vec3 q) {
    return vec3(cos(q.y) * cos(q.z) + sin(q.x) * sin(q.y),
                cos(q.z) * cos(q.x) + sin(q.y) * sin(q.z),
                cos(q.x) * cos(q.y) + sin(q.z) * sin(q.x));
  }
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
      // \u4E00\u8DEF\u671D\u540C\u4E00\u4E2A\u65B9\u5411\u8F6C\u5230\u7EC8\u70B9\uFF0C\u4E0D\u4F1A\u8F6C\u4E00\u534A\u53C8\u8F6C\u56DE\u53BB
      float th = (1.6 + aRand * 2.4) * uSwirl;
      float c0 = cos(-th), s0 = sin(-th);
      vec3 bb = vec3(c0 * b.x - s0 * b.z, b.y, s0 * b.x + c0 * b.z);
      p = mix(a, bb, e);
      float sw = th * e, c = cos(sw), s = sin(sw);
      p.xz = vec2(c * p.x - s * p.z, s * p.x + c * p.z);
      p.y += bell * (0.15 + aRand * 0.5) * uLift;
    } else if (uStyle < 1.5) {
      // \u7206\u6563\uFF1A\u51B2\u8FC7\u5934\u518D\u5F39\u56DE\uFF1B\u805A\u5408\u65F6\u5411\u5185\u6536\u7F29\u518D\u5F39\u5F00
      float f = uDir > 0.0 ? 1.0 - pow(1.0 - m, 3.0) : pow(m, 3.0);
      p = mix(a, b, f);
    } else if (uStyle < 2.5) {
      // \u87BA\u65CB\uFF1A\u7ED5\u7740\u4E2D\u5FC3\u8F6C\u4E00\u5708
      float ra = length(a.xz), rb = length(b.xz);
      float aa = atan(a.z, a.x), ab = atan(b.z, b.x);
      float d = mod(ab - aa + 3.14159, 6.28318) - 3.14159 + 6.28318 * uDir;
      float ang = aa + d * e;
      float r = mix(ra, rb, e) + bell * (0.4 + aRand * 0.5);
      p = vec3(cos(ang) * r, mix(a.y, b.y, e) + bell * 0.6, sin(ang) * r);
    } else if (uStyle < 3.5) {
      // \u6CE2\u6D6A\uFF1A\u4E00\u5C42\u5C42\u8361\u5F00
      p = mix(a, b, e);
      p.y += bell * sin(hgt * 12.0 + aRand * 2.0) * 0.9;
      p.xz *= 1.0 + bell * 0.2;
    } else {
      // \u6D41\u661F\u96E8\uFF1A\u7ECF\u8FC7\u9AD8\u7A7A\u843D\u4E0B
      vec3 c = mix(a, b, 0.5) + vec3(0.0, 9.0 + aRand * 8.0, 0.0);
      p = mix(mix(a, c, e), mix(c, b, e), e);
    }
    // \u6D41\u573A\u6270\u52A8\uFF1A\u53D8\u5F62\u4E2D\u6BB5\u6700\u5F3A\uFF0C\u9996\u5C3E\u4E3A 0\uFF0C\u8DEF\u5F84\u66F4\u50CF\u6C34\u6D41\u800C\u4E0D\u662F\u76F4\u7EBF
    p += curlFlow(p * 0.32 + vec3(aRand * 6.0, uTime * 0.15, aRand * 3.0)) * bell * bell * 0.9;
    m = e;
    // \u6563\u5F00\u72B6\u6001\u4E0B\u7F13\u6162\u6F02\u6D6E
    p += vec3(sin(uTime * 0.55 + aRand * 40.0), cos(uTime * 0.45 + aRand * 31.0), sin(uTime * 0.38 + aRand * 23.0)) * uDrift * m;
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
    gl_PointSize = uSize * aSize * tw * uPR * (64.0 / -mv.z) * (1.0 + spark * 4.0) * mix(1.0, uScSize, m);
    float fog = 1.0 - uHQ * 0.32 * clamp((-mv.z - 14.0) / 30.0, 0.0, 1.0);
    vColor = color * glow * fog;
    vAlpha = clamp(0.55 + 0.45 * tw, 0.0, 1.0);
    // \u53EA\u5728\u6563\u5F00\u65F6\u51FA\u73B0\u7684\u7C92\u5B50\uFF08\u5EFA\u6A21\u6811\uFF09\uFF1A\u6210\u6811\u65F6\u85CF\u8D77\u6765
    if (aKind > 2.5) { float sh = smoothstep(0.2, 0.75, m); vAlpha *= sh; gl_PointSize *= sh; }
  }
`,vg=`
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
`,xg=`
  attribute float aRand;
  uniform float uTime, uH, uPR, uSize, uFlake;
  varying float vAlpha, vRot;
  void main() {
    vec3 p = position;
    // \u5927\u7247\u7684\u96EA\u82B1\u843D\u5F97\u6162\u3001\u98D8\u5F97\u8FDC
    float slow = mix(1.0, 0.5, uFlake);
    p.y = mod(p.y - uTime * (0.6 + aRand * 0.9) * slow + uH * 0.5, uH) - uH * 0.5;
    p.x += sin(uTime * 0.7 * slow + aRand * 30.0) * (0.6 + uFlake * 0.8);
    p.z += cos(uTime * 0.5 * slow + aRand * 20.0) * (0.6 + uFlake * 0.8);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.5 + aRand) * uPR * (20.0 / -mv.z) * (1.0 + 24.0 * pow(uFlake, 1.3));
    gl_PointSize = min(gl_PointSize, 64.0 * uPR);   // \u79BB\u955C\u5934\u592A\u8FD1\u7684\u4E0D\u8981\u5927\u5F97\u7CCA\u6210\u4E00\u56E2
    // \u96EA\u82B1\u8D8A\u5927\uFF0C\u540C\u65F6\u98D8\u7740\u7684\u8D8A\u5C11\uFF0C\u4E0D\u7136\u6EE1\u5C4F\u90FD\u662F
    if (fract(aRand * 13.37) > mix(1.0, 0.3, uFlake)) gl_PointSize = 0.0;
    vAlpha = (0.25 + 0.55 * aRand) * mix(1.0, 0.8, uFlake);
    vRot = aRand * 6.2832 + uTime * (aRand - 0.5) * 1.2 * uFlake;
  }
`,yg=`
  uniform vec3 uColor;
  uniform float uFlake;
  varying float vAlpha, vRot;
  float seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
  void main() {
    vec2 q = (gl_PointCoord - 0.5) * 2.0;
    float r = length(q);
    if (r > 1.0) discard;
    float dotA = smoothstep(1.0, 0.1, r);
    float k = smoothstep(0.12, 0.55, uFlake);
    float a = 0.0;
    if (k > 0.0) {
      float c = cos(vRot), s = sin(vRot);
      q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
      // \u6298\u5230 30\xB0 \u7684\u6247\u533A\u91CC\uFF0C\u516D\u6761\u4E3B\u679D\u5BF9\u79F0
      float ang = atan(q.y, q.x);
      ang = mod(ang + 0.5236, 1.0472) - 0.5236;
      vec2 p = vec2(cos(ang), abs(sin(ang))) * r;
      float d = seg(p, vec2(0.0), vec2(0.9, 0.0));                       // \u4E3B\u679D
      d = min(d, seg(p, vec2(0.32, 0.0), vec2(0.32 + 0.24 * 0.5, 0.24 * 0.866)));   // \u5C0F\u679D
      d = min(d, seg(p, vec2(0.56, 0.0), vec2(0.56 + 0.18 * 0.5, 0.18 * 0.866)));
      d = min(d, seg(p, vec2(0.76, 0.0), vec2(0.76 + 0.1 * 0.5, 0.1 * 0.866)));
      d = min(d, abs(r - 0.16) + 0.01);                                   // \u4E2D\u5FC3\u7684\u5C0F\u73AF
      float w = 0.055;
      a = smoothstep(w, w * 0.35, d) + 0.18 * smoothstep(1.0, 0.0, r);
    }
    gl_FragColor = vec4(uColor, mix(dotA, min(1.0, a), k) * vAlpha);
  }
`,Mg=`
  attribute float aRand;
  uniform float uTime, uPR;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aRand * 2.2) * uPR;
    vAlpha = 0.25 + 0.6 * (0.5 + 0.5 * sin(uTime * (0.5 + aRand * 2.0) + aRand * 80.0));
  }
`,_g=`
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.05, d) * vAlpha);
  }
`,zo=class{constructor(t,e){this.cfg=e,this.canvas=t,this.renderer=new zs({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=pe,this.renderer.toneMapping=Id,this.scene=new ci,this.camera=new Fe(45,1,.1,400);let n=new Pi(this.renderer);this.scene.environment=n.fromScene(new Js,.04).texture,n.dispose(),this.scene.add(new _o(16777215,.35)),this.starLight=new Ii(16765562,8,14,1.6),this.scene.add(this.starLight),this.group=new ce,this.group.position.y=-.3,this.scene.add(this.group),this.composer=new Io(this.renderer),this.composer.addPass(new Kr(this.scene,this.camera)),this.bloom=new Zs(new ut(256,256),e.bloom,.42,.68),this.composer.addPass(this.bloom),this.overlayScene=new ci,this.overlayGroup=new ce,this.overlayScene.add(this.overlayGroup);let i=new Kr(this.overlayScene,this.camera);i.clear=!1,i.clearDepth=!0,this.composer.addPass(i),this.composer.addPass(new Do),this.state="tree",this.mix=0,this.mixTarget=0,this.time=0,this.snowTime=0,this.rotVel=0,this.rotTarget=0,this.spin=0,this.tilt=.08,this.tiltTarget=.08,this.zoom=1,this.focusIdx=-1,this.photos=[],this.photoSources=[],this.spread=Bo,this.mixSpeed=null,this.intro=null,this.starAppear=1,this.starDrop=0,this.fx=[],this.rotScale=1,this._q=new ge,this._q2=new ge,this._v=new w,this._v2=new w,this._m=new zt,this._m2=new zt,this._e=new Pe,this._q2=new ge,this._e2=new Pe,this._s=new w,this.raycaster=new wo,this._yAxis=new w(0,1,0),this._qf=new ge,this.notes=[],this._seed=Math.random()*4294967296>>>0;for(let r of["buildParticles","buildOrnaments","buildStar","buildBaseGifts"]){let o=this[r].bind(this),a=0;for(let l of r)a=a*31+l.charCodeAt(0)>>>0;this[r]=(...l)=>this.seeded(a,()=>o(...l))}this.buildAll(),this.buildFx(),this.resize()}get H(){return this.cfg.height}get R(){return this.cfg.width}get baseY(){return-this.cfg.height/2}get isFir(){return pg.has(this.cfg.treeStyle)}get isModel(){return this.isFir||this.cfg.treeStyle==="lowpoly"}modelLayer(t){let e=Math.max(3,Math.round(this.cfg.layers)),n=t/e,i=(t+1)/e,r=this.R*Math.pow(1-n,.95)*1.02+.08,o=t===e-1?0:this.R*Math.pow(1-i,.95)*.42;return{L:e,f0:n,f1:i,rb:r,rt:o}}modelRadius(t){let e=Math.max(3,Math.round(this.cfg.layers)),n=Math.min(e-1,Math.floor(t*e)),{f0:i,f1:r,rb:o,rt:a}=this.modelLayer(n);return o+(a-o)*((t-i)/(r-i))}radiusAt(t){let e=this.R;if(this.isFir)return this.firEnvelope(t)*.9;if(this.isModel)return this.modelRadius(t);switch(this.cfg.treeStyle){case"tiered":{let n=Math.max(2,Math.round(this.cfg.layers)),i=t*n%1;return e*Math.pow(1-t,.95)*(1-.42*i)+.05}case"plump":return e*Math.pow(1-t,.72);case"slim":return e*.7*(1-t);default:return e*(1-t)}}envelopeAt(t){let e=this.R;if(this.isFir)return this.firEnvelope(t);if(this.isModel)return e*Math.pow(1-t,.95)*.95+.1;switch(this.cfg.treeStyle){case"plump":return e*Math.pow(1-t,.72);case"slim":return e*.7*(1-t);case"tiered":return e*Math.pow(1-t,.95)*.9;default:return e*(1-t)}}scatterPoint(t,e,n){let i=this.cfg.scatterShape,r=11*this.cfg.scatterRange*(i==="text"?.52:ko.has(i)?.64:1);switch(this.cfg.scatterShape){case"galaxy":{let a=e%3,l=r*1.15*Math.pow(Math.random(),.65)+.6,c=a*_t/3+l*.42+Wt()*.35/(.4+l*.08);t.set(Math.cos(c)*l,Wt()*.45*(1.2-l/(r*1.5)),Math.sin(c)*l),t.applyAxisAngle(new w(1,0,0),.38);break}case"heart":{let o=Math.random()*_t,a=Math.random()<.45?1-Math.abs(Wt())*.03:Math.pow(Math.random(),.6),l=r/17,c=16*Math.pow(Math.sin(o),3),h=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);t.set(c*l*a,h*l*a+r*.12,Wt()*r*.12*(1.1-a*.6));break}case"shell":{let o=Math.random()*2-1,a=Math.random()*_t,l=r*(.85+Math.random()*.15),c=Math.sqrt(1-o*o);t.set(Math.cos(a)*c*l,o*l*.85,Math.sin(a)*c*l);break}case"star":{let o=Math.floor(Math.random()*10),a=d=>{let p=d%2?r*.36:r*.86,f=Math.PI/2+d*Math.PI/5;return[Math.cos(f)*p,Math.sin(f)*p]},[l,c]=a(o),[h,u]=a(o+1);if(Math.random()<.45){let d=Math.random();t.set(l+(h-l)*d+Wt()*.08,c+(u-c)*d+Wt()*.08,Wt()*.15)}else{let d=Math.random(),p=Math.random();d+p>1&&(d=1-d,p=1-p),t.set(l*d+h*p,c*d+u*p,Wt()*r*.05)}t.y+=r*.05;break}case"snowflake":{let o=Math.floor(Math.random()*6)*Math.PI/3+Math.PI/2,a=r*.9,l,c,h=Math.random();if(h<.5){let u=Math.pow(Math.random(),.8);l=Math.cos(o)*a*u,c=Math.sin(o)*a*u}else if(h<.92){let u=Math.random()<.5?.42:.7,d=Math.random()<.5?1:-1,p=a*(u<.5?.3:.2)*Math.random(),f=o+d*Math.PI/3;l=Math.cos(o)*a*u+Math.cos(f)*p,c=Math.sin(o)*a*u+Math.sin(f)*p}else{let u=Math.random()*_t,d=a*.16;l=Math.cos(u)*d,c=Math.sin(u)*d}t.set(l+Wt()*.07,c+Wt()*.07+r*.05,Wt()*.12);break}case"rose":case"maple":case"lily":case"peach":case"sakura":case"peony":case"lotus":{let o=Tp(i),a=Math.floor(Math.random()*o.length/3)*3,l=r*.68;t.set((o[a]+Wt()*.004)*l,(o[a+1]+Wt()*.004)*l,(o[a+2]+Wt()*.004)*l);break}case"text":{let o=this.textPoints();if(!o.length){t.set(Wt()*r*.3,Wt()*r*.3,Wt());break}let a=Math.floor(Math.random()*o.length/2)*2;t.set(o[a]*r+Wt()*.05,o[a+1]*r+Wt()*.05+r*.05,Wt()*.18);break}case"ring":{let o=Math.random()*_t,a=r*(.7+Wt()*.12);t.set(Math.cos(o)*a,Wt()*.6,Math.sin(o)*a),t.applyAxisAngle(new w(1,0,0),.3);break}default:{let o=Math.random()*2-1,a=Math.random()*_t,l=r*(.22+.78*Math.cbrt(Math.random())),c=Math.sqrt(1-o*o);t.set(Math.cos(a)*c*l,o*l*.75,Math.sin(a)*c*l)}}return t}behindFlat(t){return ko.has(this.cfg.scatterShape)&&(t.z=-3.5-Math.abs(t.z)*.5,t.x*=1.15),t}textPoints(){let t=(this.cfg.scatterText||this.cfg.toName||"LOVE").trim().slice(0,8)||"LOVE";if(this._textKey===t)return this._textPts;let e=512,n=256,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d"),o=200,a=h=>`900 ${h}px -apple-system, 'PingFang SC', 'Microsoft YaHei', 'Arial Black', sans-serif`;for(r.font=a(o);o>30&&r.measureText(t).width>e*.92;)o-=6,r.font=a(o);r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle",r.fillText(t,e/2,n/2+o*.04);let l=r.getImageData(0,0,e,n).data,c=[];for(let h=0;h<n;h+=2)for(let u=0;u<e;u+=2)l[(h*e+u)*4+3]>128&&c.push((u-e/2)/(e/2)*1.05,-(h-n/2)/(e/2)*1.05);return this._textKey=t,this._textPts=c,c}seeded(t,e){let n=Math.random,i=(this._seed^t)>>>0;Math.random=()=>{i=i+1831565813>>>0;let r=i;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};try{return e()}finally{Math.random=n}}buildAll(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar(),this.buildBaseGifts(),this.buildSnow(),this.buildStarfield(),this.layoutPhotos()}buildBackground(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=new rt(this.cfg.bg),i=n.clone().lerp(new rt("#ffffff"),.06),r=n.clone().multiplyScalar(.45),o=e.createRadialGradient(256,210,10,256,256,380);o.addColorStop(0,"#"+i.getHexString()),o.addColorStop(.55,"#"+n.getHexString()),o.addColorStop(1,"#"+r.getHexString()),e.fillStyle=o,e.fillRect(0,0,512,512),this.scene.background&&this.scene.background.dispose&&this.scene.background.dispose();let a=new be(t);a.colorSpace=pe,this.scene.background=a}buildParticles(){let t=this.cfg;this.introKind&&(this.introKind=null,this.introShrink=!1,this.spread=Bo,this.mixSpeed=null,this.mix=this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0),this.points&&(this.group.remove(this.points),this.points.geometry.dispose());let e=Math.round(t.particles),n=this.ribbonStyle==="light"?Math.round(e*.08):0,i=t.showBaseRing?Math.round(e*.06):0,r=Math.round((e-n-i)*(this.isFir?.22:this.isModel?.4:1)),o=this.isModel?Math.round((e-n-i-r)*.9):0;e=r+n+i+o;let a=new Float32Array(e*3),l=new Float32Array(e*3),c=new Float32Array(e*3),h=new Float32Array(e),u=new Float32Array(e),d=new Float32Array(e),p=new Float32Array(e),f=new rt(t.foliageA),g=new rt(t.foliageB),m=new rt(t.sparkle),v=new rt(t.ribbon),x=new rt,y=new w,M=this.H,_=this.baseY,b=t.treeStyle==="spiral",T=4,S=0;for(;S<r;S++){let H=1-Math.sqrt(1-Math.random()*.995),O,N;if(b&&Math.random()<.88){let st=Math.floor(Math.random()*T);O=H*t.spiralTurns*_t*.5+st*_t/T+Wt()*.11,N=.86+Math.random()*.14}else this.isModel?(O=Math.random()*_t,N=1+Math.random()*.07):(O=Math.random()*_t,N=Math.pow(Math.random(),.35));let j=this.radiusAt(H)*N,k=_+H*M+Wt()*.06;a[S*3]=Math.cos(O)*j,a[S*3+1]=k,a[S*3+2]=Math.sin(O)*j,Math.random()<(this.isModel?.12:.045)?(x.copy(m),h[S]=1+Math.random()*.8):this.isModel?(x.copy(g).lerp(m,Math.random()*.5),h[S]=.4+Math.random()*.5):(x.copy(f).lerp(g,Math.pow(Math.random(),1.2)*.85+N*.15),h[S]=.55+Math.random()*.7),c[S*3]=x.r,c[S*3+1]=x.g,c[S*3+2]=x.b,u[S]=Math.random(),d[S]=0,p[S]=H,this.scatterPoint(y,S,e),l[S*3]=y.x,l[S*3+1]=y.y,l[S*3+2]=y.z}for(let H=0;H<n;H++,S++){let O=H/n,N=O*.96,j=O*t.spiralTurns*_t,k=this.envelopeAt(N)+.18+Math.abs(Wt())*.04;a[S*3]=Math.cos(j)*k+Wt()*.03,a[S*3+1]=this.baseY+N*M+Wt()*.05,a[S*3+2]=Math.sin(j)*k+Wt()*.03,x.copy(v).lerp(m,Math.random()*.3),c[S*3]=x.r,c[S*3+1]=x.g,c[S*3+2]=x.b,h[S]=.9+Math.random()*.6,u[S]=Math.random(),d[S]=1,p[S]=O,this.scatterPoint(y,S,e),l[S*3]=y.x,l[S*3+1]=y.y,l[S*3+2]=y.z}for(let H=0;H<i;H++,S++){let O=Math.random()*_t,N=this.R*1.2+Wt()*.35+Math.random()*.6;a[S*3]=Math.cos(O)*N,a[S*3+1]=this.baseY-.35+Wt()*.05,a[S*3+2]=Math.sin(O)*N,x.copy(v).lerp(m,Math.random()),c[S*3]=x.r,c[S*3+1]=x.g,c[S*3+2]=x.b,h[S]=.5+Math.random()*.8,u[S]=Math.random(),d[S]=2,p[S]=O/_t,this.scatterPoint(y,S,e),l[S*3]=y.x,l[S*3+1]=y.y,l[S*3+2]=y.z}for(let H=0;H<o;H++,S++){let O=1-Math.sqrt(1-Math.random()*.995),N=Math.random()*_t,j=this.radiusAt(O)*(.2+Math.random()*.6);a[S*3]=Math.cos(N)*j,a[S*3+1]=_+O*M,a[S*3+2]=Math.sin(N)*j,Math.random()<.07?(x.copy(m),h[S]=.9+Math.random()*.7):(x.copy(f).lerp(g,Math.random()).lerp(m,Math.random()*.55),h[S]=.45+Math.random()*.6),c[S*3]=x.r,c[S*3+1]=x.g,c[S*3+2]=x.b,u[S]=Math.random(),d[S]=3,p[S]=O,this.scatterPoint(y,S,e),l[S*3]=y.x,l[S*3+1]=y.y,l[S*3+2]=y.z}let D=new $t;D.setAttribute("position",new Yt(a,3)),D.setAttribute("aScatter",new Yt(l,3)),D.setAttribute("color",new Yt(c,3)),D.setAttribute("aSize",new Yt(h,1)),D.setAttribute("aRand",new Yt(u,1)),D.setAttribute("aKind",new Yt(d,1)),D.setAttribute("aT",new Yt(p,1)),D.setAttribute("aOrder",new Yt(u.slice(),1)),this.scatterBase=l.slice(),this.introKind=null,D.boundingSphere=new hn(new w,40),this.particleMat||(this.particleMat=new ue({vertexShader:gg,fragmentShader:vg,uniforms:{uTime:{value:0},uMix:{value:0},uSize:{value:1},uDrift:{value:.22},uScSize:{value:1},uPR:{value:1},uTwinkle:{value:.7},uSpread:{value:Bo},uSwirl:{value:1},uStyle:{value:0},uDir:{value:1},uBaseY:{value:this.baseY||0},uH:{value:this.H||1},uLift:{value:1},uFade:{value:1},uHQ:{value:0}},transparent:!0,depthWrite:!1,blending:Se})),this.particleMat.uniforms.uHQ.value=this.cfg.quality==="high"?1:0,this.points=new Un(D,this.particleMat),this.points.frustumCulled=!1,this.group.add(this.points),this.buildModel(),this.buildWrap()}get ribbonStyle(){let t=this.cfg.ribbonStyle;return this.cfg.showRibbon===!1&&(!t||t==="light")?"none":t||"light"}buildWrap(){this.wrap&&(this.group.remove(this.wrap),this.wrap.traverse(u=>{u.geometry?.dispose(),u.material?.dispose()}),this.wrap=null),this.wrapLights=null;let t=this.ribbonStyle;if(t==="none"||t==="light")return;let e=this.cfg,n=this.H,i=this.baseY,r=e.quality==="high",o=Math.max(1.5,e.spiralTurns*.55),a=new ce,l=(u,d=.22,p=0)=>{let f=.02+u*.9,g=u*o*_t,m=this.envelopeAt(f)+d*(1-f*.5),v=i+f*n-p;return new w(Math.cos(g)*m,v,Math.sin(g)*m)},c=new rt(e.ribbon),h=new rt("#e9c46a");if(t==="satin"){let u=r?900:520,d=.34*(this.R/4)+.12,p=[],f=[],g=[],m=[],v=new w,x=new w,y=new w,M=new w,_=[-.5,-.42,.42,.5];for(let T=0;T<=u;T++){let S=T/u,D=l(S,.2);v.subVectors(l(Math.min(1,S+.002),.2),l(Math.max(0,S-.002),.2)).normalize(),x.set(D.x,0,D.z).normalize(),y.crossVectors(v,x).normalize();let H=Math.sin(S*o*9)*.35;y.applyAxisAngle(v,H),M.crossVectors(y,v).normalize(),M.dot(x)<0&&M.negate();let O=d*(1-S*.45);for(let N of _){let j=D.clone().addScaledVector(y,N*O).addScaledVector(M,Math.cos(N*Math.PI)*.03);p.push(j.x,j.y,j.z),f.push(M.x,M.y,M.z);let k=Math.abs(N)>.45?h:c;g.push(k.r,k.g,k.b)}if(T<u)for(let N=0;N<3;N++){let j=T*4+N,k=j+4;m.push(j,k,j+1,j+1,k,k+1)}}let b=new $t;b.setAttribute("position",new Dt(p,3)),b.setAttribute("normal",new Dt(f,3)),b.setAttribute("color",new Dt(g,3)),b.setIndex(m),a.add(new Et(b,new ee({vertexColors:!0,roughness:.32,metalness:.25,side:pn,envMapIntensity:1.3,transparent:!0})))}else if(t==="beads"||t==="lights"){let u=t==="lights",d=o*7,p=Math.round((u?24:r?70:52)*o),f=[];for(let _=0;_<p;_++){let b=_/p,T=b*d%1;f.push(l(b,u?.32:.3,Math.sin(T*Math.PI)*.26*(1-b*.6)))}let g=(u?.13:.08)*(this.R/4*.6+.4),m=new dn(g,r?16:10,r?12:8),v=u?new Ae({transparent:!0}):new ee({color:h,roughness:.18,metalness:.9,envMapIntensity:1.6,transparent:!0}),x=new un(m,v,f.length),y=new zt,M=[e.orn1,e.orn2,"#ff5a5a","#7fd4ff","#9cff8a","#ffd36b"].map(_=>new rt(_).multiplyScalar(1.6));if(f.forEach((_,b)=>{y.makeTranslation(_.x,_.y,_.z),u&&y.multiply(new zt().makeScale(.8,1.15,.8)),x.setMatrixAt(b,y),u&&x.setColorAt(b,M[b%M.length])}),a.add(x),u){let _=new $n(f);a.add(new Et(new es(_,f.length*4,.012,4,!1),new ee({color:"#1d3a22",roughness:.8,transparent:!0}))),this.wrapLights=x}}else if(t==="tinsel"){let u=r?5200:2800,d=new Ve(.025,.16),p=new ee({color:h.clone().lerp(c,.25),roughness:.12,metalness:1,envMapIntensity:2.2,side:pn,transparent:!0}),f=new un(d,p,u),g=new zt,m=new ge,v=new Pe,x=new w(1,1,1);for(let y=0;y<u;y++){let M=Math.random(),_=l(M,.2),b=.13*Math.sqrt(Math.random()),T=Math.random()*_t;_.x+=Math.cos(T)*b,_.y+=Math.sin(T)*b,_.z+=(Math.random()-.5)*b*2,v.set(Math.random()*_t,Math.random()*_t,Math.random()*_t),m.setFromEuler(v),x.setScalar(.7+Math.random()*.6),g.compose(_,m,x),f.setMatrixAt(y,g)}a.add(f)}this.wrap=a,this.group.add(a)}updateWrap(){if(!this.wrap)return;let e=1-this.ease(this.introKind?.75:.3);if(this.wrap.visible=e>.01,this.wrap.scale.set(Math.max(.001,.6+.4*e),1,Math.max(.001,.6+.4*e)),this.wrap.traverse(n=>{n.material&&(n.material.opacity=Math.min(1,e*1.3))}),this.wrapLights){let n=.75+.25*Math.sin(this.time*2.2);this.wrapLights.material.color.setScalar(n)}}buildOrnaments(){let t=this.cfg;for(let u of[this.balls,this.gifts,this.giftRibbons,this.ballCaps])u&&(this.group.remove(u),u.geometry.dispose(),u.material.dispose(),u.dispose());this.ballCaps=null;let e=Math.round(t.ornaments),n=Math.round(e*t.giftRatio),i=e-n,r=[t.orn1,t.orn2,t.orn3].map(u=>new rt(u).multiplyScalar(.78)),o=(u,d,p,f)=>{let g=new w;for(let m=0;m<u;m++){let v=.04+.86*(1-Math.sqrt(1-(m+Math.random())/u*.98)),x=m*2.39996+Math.random()*.6,y=this.radiusAt(v)*(.92+Math.random()*.1)+.08,M=new w(Math.cos(x)*y,this.baseY+v*this.H,Math.sin(x)*y),_=this.scatterPoint(g,m,u).clone().multiplyScalar(.92);if(t.scatterShape==="text"){let T=Math.random()*_t,S=11*t.scatterRange*(.45+Math.random()*.4);_=new w(Math.cos(T)*S,Math.sin(T)*S*.8,-4-Math.random()*4)}let b=(d+Math.random()*(p-d))*t.ornamentSize*(1.15-.4*v);f.push({tree:M,sc:_,s:b,rand:Math.random(),rot:new Pe(Math.random()*_t,Math.random()*_t,Math.random()*_t),spin:(Math.random()-.5)*1.6})}};this.ballData=[],o(i,.11,.22,this.ballData);let a=t.quality==="high",l=a?new ns({metalness:.7,roughness:.3,clearcoat:.8,clearcoatRoughness:.08,envMapIntensity:.32}):new ee({metalness:.75,roughness:.3,envMapIntensity:.38});this.balls=new un(new dn(1,a?40:28,a?28:18),l,Math.max(1,i)),this.balls.count=i,this.ballData.forEach((u,d)=>this.balls.setColorAt(d,r[d%3])),this.balls.instanceColor&&(this.balls.instanceColor.needsUpdate=!0),this.giftData=[],o(n,.16,.26,this.giftData);let c=new ee({metalness:.2,roughness:.55,envMapIntensity:.45});this.gifts=new un(new ve(1.4,1.4,1.4),c,Math.max(1,n)),this.gifts.count=n,this.giftData.forEach((u,d)=>this.gifts.setColorAt(d,r[(d+1)%3])),this.gifts.instanceColor&&(this.gifts.instanceColor.needsUpdate=!0);let h=new ee({color:new rt(t.ribbon),metalness:.8,roughness:.3,envMapIntensity:.6,emissive:new rt(t.ribbon),emissiveIntensity:.1});if(this.giftRibbons=new un(new ve(1.45,1.45,1.45),h,Math.max(1,n*2)),this.giftRibbons.count=n*2,this.ribA=new zt().makeScale(1,1.02,.22),this.ribB=new zt().makeScale(.22,1.02,1),t.quality==="high"&&i){let u=new Ge(.26,.3,.26,16);u.translate(0,1.04,0);let d=new Zn(.12,.035,8,16);d.translate(0,1.26,0);let p=mg([u,d]);this.ballCaps=new un(p,new ee({color:"#d9c38a",metalness:.95,roughness:.28,envMapIntensity:.8}),i),this.ballCaps.count=i}for(let u of[this.balls,this.gifts,this.giftRibbons,this.ballCaps].filter(Boolean))u.frustumCulled=!1,u.instanceMatrix.setUsage(Ys),this.group.add(u);this.buildFlowers(),this.updateOrnaments(0)}flowerParts(t){let e=this.cfg.quality==="high",n=[],i=a=>new ee({side:pn,roughness:.6,metalness:0,envMapIntensity:.5,...a}),r=(a,l)=>{let c=this.petalTexture(a);return i({map:c,alphaTest:.35,emissive:new rt("#ffffff"),emissiveMap:c,emissiveIntensity:l})},o=(a,{tilt:l=0,yaw:c=0,r:h=0,y:u=0,roll:d=0})=>(a.rotateZ(d),a.rotateX(l),a.translate(0,u,h),a.rotateY(c),a);if(t==="rose"){let a=[];[[3,.32,.42,.12,.02,.5],[5,.42,.5,.5,.05,.35],[6,.5,.55,.95,.09,.25],[7,.56,.56,1.3,.12,.2]].forEach(([u,d,p,f,g,m],v)=>{if(!(!e&&v===3))for(let x=0;x<u;x++)a.push(o(Ho(d,p,m,v>1?.12:0),{tilt:f,yaw:x/u*_t+v*.7,r:g,y:-v*.03}))}),n.push({geo:ar(a),mat:r("rose",.12)});let c=new qr(.13,.22,10);c.rotateX(Math.PI),c.translate(0,-.09,0);let h=[0,1,2].map(u=>o(Ho(.22,.42,.1,.1),{tilt:1.75,yaw:u/3*_t+.4,y:-.06}));n.push({geo:ar([c,...h]),mat:i({color:"#1f6b2c",roughness:.7})})}else if(t==="lily"){let a=[];for(let c=0;c<6;c++)a.push(o(Ho(.42,.95,.3,.35,8),{tilt:.85+c%2*.15,yaw:c/6*_t,y:0}));{let c=r("lily",0);c.color.setRGB(.5,.5,.48),c.envMapIntensity=.15,n.push({geo:ar(a),mat:c})}let l=[];for(let c=0;c<6;c++){let h=new Ge(.008,.01,.55,5);h.translate(0,.27,0),h.rotateX(.28),h.rotateY(c/6*_t),l.push(h);let u=new Wr(.022,.05,3,6);u.rotateZ(Math.PI/2),u.translate(0,.54,.15),u.rotateY(c/6*_t),l.push(u)}n.push({geo:ar(l),mat:i({color:"#d9822b",roughness:.5,emissive:new rt("#5a2a00"),emissiveIntensity:.3})})}else{let a=[new w(0,0,0),new w(.05,.45,.06),new w(-.08,.9,.02),new w(.02,1.35,-.05)],l=new $n(a),c=[new es(l,24,.035,6)],h=new $n([l.getPoint(.45),l.getPoint(.45).add(new w(.3,.25,.05)),l.getPoint(.45).add(new w(.45,.55,0))]);c.push(new es(h,12,.022,5)),n.push({geo:ar(c),mat:i({color:"#4a2a1c",roughness:.9})});let u=[],d=(p,f)=>{for(let g=0;g<5;g++){let m=Ho(.2*f,.22*f,.3,.05);m.rotateX(1.15),m.rotateY(g/5*_t);let v=new ge().setFromEuler(new Pe(Math.random()-.5,Math.random()*_t,Math.random()-.5));m.applyQuaternion(v),m.translate(p.x,p.y,p.z),u.push(m)}};[.15,.32,.52,.7,.86,1].forEach((p,f)=>{let g=l.getPoint(p);g.x+=f%2?.07:-.07,d(g,.9+Math.random()*.3)}),[.55,1].forEach(p=>d(h.getPoint(p),.85));{let p=r("sakura",0);p.color.setRGB(.62,.5,.55),p.envMapIntensity=.15,n.push({geo:ar(u),mat:p})}}return n}buildFlowers(){for(let a of this.flowerMeshes||[])this.group.remove(a),a.geometry.dispose(),a.material.dispose(),a.dispose();this.flowerMeshes=[],this.flowerData=[];let t=this.cfg,e=t.flowerDeco;if(!e||e==="none")return;let n=Math.max(0,Math.round(t.flowerCount??22));if(!n)return;let i=(e==="sakura"?.85:e==="lily"?.8:.7)*(t.flowerSize??1),r=new w,o=new w(0,1,0);for(let a=0;a<n;a++){let l=.08+.8*(1-Math.sqrt(1-(a+Math.random())/n*.98)),c=a*2.39996+1.2+Math.random()*.5,h=this.radiusAt(l)*.96+.05,u=new w(Math.cos(c)*h,this.baseY+l*this.H,Math.sin(c)*h),d=this.scatterPoint(r,a+7,n+7).clone().multiplyScalar(.9),p=new w(Math.cos(c),e==="sakura"?.9:.35,Math.sin(c)).normalize(),f=new ge().setFromUnitVectors(o,p);f.multiply(new ge().setFromAxisAngle(o,Math.random()*_t)),this.flowerData.push({tree:u,sc:d,q:f,s:i*(.85+Math.random()*.35)*(1.1-.3*l),rand:Math.random(),spin:(Math.random()-.5)*1.4})}for(let{geo:a,mat:l}of this.flowerParts(e)){let c=new un(a,l,n);c.frustumCulled=!1,c.instanceMatrix.setUsage(Ys),this.group.add(c),this.flowerMeshes.push(c)}}buildTopperShape(t,e){let n=new ce,i=(a,l=.12,c=.06)=>{let h=new Nn(a,{depth:l,bevelEnabled:!0,bevelThickness:c,bevelSize:c*.7,bevelSegments:3,curveSegments:28});return h.center(),h},r=(a,l=0,c=0,h=0,u=0,d=e)=>{let p=new Et(a,d);return p.position.set(l,c,h),p.rotation.z=u,n.add(p),p},o=(a,l,c,h=Math.PI/2)=>{let u=new We;for(let d=0;d<a*2;d++){let p=d%2?c:l,f=h+d*Math.PI/a;d===0?u.moveTo(Math.cos(f)*p,Math.sin(f)*p):u.lineTo(Math.cos(f)*p,Math.sin(f)*p)}return u.closePath(),u};switch(t){case"sparkle":{let a=new We;for(let c=0;c<=4;c++){let h=Math.PI/2+c*Math.PI/2,u=c%2?.5:.72,d=Math.cos(h)*u,p=Math.sin(h)*u;if(c===0)a.moveTo(d,p);else{let f=h-Math.PI/4;a.quadraticCurveTo(Math.cos(f)*.07,Math.sin(f)*.07,d,p)}}r(i(a,.1,.07));let l=new We;for(let c=0;c<=4;c++){let h=c*Math.PI/2,u=Math.cos(h)*.2,d=Math.sin(h)*.2;if(c===0)l.moveTo(u,d);else{let p=h-Math.PI/4;l.quadraticCurveTo(Math.cos(p)*.02,Math.sin(p)*.02,u,d)}}r(i(l,.05,.03),.48,.42,.05),r(i(l,.05,.03),-.42,-.38,.05,.4).scale.setScalar(.7);break}case"heart":{let a=new We;a.moveTo(0,-.58),a.bezierCurveTo(-.16,-.42,-.68,-.12,-.64,.22),a.bezierCurveTo(-.6,.52,-.24,.64,0,.36),a.bezierCurveTo(.24,.64,.6,.52,.64,.22),a.bezierCurveTo(.68,-.12,.16,-.42,0,-.58),r(i(a,.16,.1));break}case"snowflake":{let a=new ve(.075,.66,.07);a.translate(0,.33,0);let l=new ve(.055,.2,.06);l.translate(0,.1,0);for(let c=0;c<6;c++){let h=c*Math.PI/3;r(a,0,0,0,h);for(let[d,p]of[[.3,1],[.48,.7]])for(let f of[-1,1]){let g=r(l,-Math.sin(h)*d,Math.cos(h)*d,0,h+f*.75);g.scale.y=p}let u=r(new Gs(.06),-Math.sin(h)*.68,Math.cos(h)*.68,0,h);u.scale.y=1.5}r(new Ge(.15,.15,.09,6).rotateX(Math.PI/2));break}case"moon":{let h=.33999999999999997,u=Math.sqrt(Math.max(0,.62*.62-h*h)),d=new We,p=Math.atan2(u,h),f=Math.atan2(-u,h);d.absarc(0,0,.62,p,f+Math.PI*2,!1),d.absarc(.3,0,.52,Math.atan2(-u,h-.3),Math.atan2(u,h-.3),!0);let g=r(i(d,.14,.07));g.rotation.z=.5;let m=o(5,.16,.07);r(i(m,.05,.03),.28,.08,.04);break}case"crown":{let a=new We,l=[[-.6,.42],[-.3,.3],[0,.56],[.3,.3],[.6,.42]];a.moveTo(-.52,-.36),a.lineTo(.52,-.36),a.lineTo(.6,.42);for(let d=l.length-2;d>=0;d--){let[p]=l[d+1],[f,g]=l[d];a.lineTo((p+f)/2,.02),a.lineTo(f,g)}a.closePath(),r(i(a,.12,.05));let c=new dn(.065,16,12);for(let[d,p]of l)r(c,d,p+.06,.02);let h=new ve(1.08,.12,.26);r(h,0,-.26,0);let u=new Gs(.09);for(let d of[-.32,0,.32])r(u,d,-.26,.14);break}case"bell":{let a=[[.001,.5],[.1,.5],[.17,.44],[.22,.28],[.25,.06],[.3,-.14],[.42,-.32],[.5,-.4],[.47,-.45],[.3,-.42],[.001,-.42]].map(([c,h])=>new ut(c,h));r(new Vs(a,40)),r(new dn(.1,16,12),0,-.48,0),r(new Zn(.09,.03,10,24),0,.57,0);let l=new Zn(.1,.035,8,20);r(l,-.12,.47,.05).scale.set(1.3,.7,1),r(l,.12,.47,.05).scale.set(1.3,.7,1);break}case"bow":{let a=h=>{let u=h?-1:1,d=new We;return d.moveTo(0,0),d.bezierCurveTo(.18*u,.5,.7*u,.5,.64*u,.08),d.bezierCurveTo(.62*u,-.3,.2*u,-.2,0,0),d},l=h=>{let u=h?-1:1,d=new We;return d.moveTo(.02*u,-.02),d.lineTo(.16*u,-.06),d.lineTo(.42*u,-.66),d.lineTo(.3*u,-.6),d.lineTo(.22*u,-.72),d.lineTo(0,-.08),d.closePath(),d};for(let h of[!1,!0]){let u=new Nn(a(h),{depth:.12,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:3,curveSegments:24});r(u,0,.05,-.06);let d=new Nn(l(h),{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});r(d,0,0,-.04)}r(new dn(.13,20,16),0,.04,.04).scale.set(1,1.15,.9);break}case"gem":{let a=e.clone();a.flatShading=!0,a.metalness=.3,a.roughness=.08,a.emissiveIntensity=.35,r(new Ge(.56,.001,.62,10,1),0,-.14,0,0,a),r(new Ge(.34,.56,.24,10,1),0,.3,0,0,a);break}default:r(i(o(5,.62,.26),.12,.08))}return n}buildBaseGifts(){this.baseG&&(this.group.remove(this.baseG),this.baseG.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),this.baseG=null),this.baseGifts=[];let t=this.cfg;this.buildGround();let e=this.groundMode();if(!t.baseGifts&&e!=="platform")return;let n=new ce,i=this.R,r=this.baseY;if(e==="platform"){let o=new Et(new Ge(i*1.55,i*1.62,.16,64),new ee({color:new rt(t.bg).lerp(new rt("#2a3550"),.55),metalness:.5,roughness:.35}));o.position.y=r-.1,n.add(o);let a=new ee({color:new rt(t.ribbon).multiplyScalar(.7),emissive:new rt(t.ribbon),emissiveIntensity:.06,metalness:.9,roughness:.35});for(let[l,c]of[[i*1.6,.07],[i*1.28,.03]]){let h=new Et(new Zn(l,c,12,96),a);h.rotation.x=Math.PI/2,h.position.y=r-.01,n.add(h)}}if(t.baseGifts){let o=Math.round(t.baseGiftCount),a=[t.giftColor,t.orn1,t.orn2,"#2f5fa8","#cdb48a",t.foliageA],l=[t.giftRibbon,t.ribbon,"#ffffff","#c8102e"],c=Math.max(.6,i/4),h=7,u=()=>(h=h*16807%2147483647)/2147483647;for(let d=0;d<o;d++){let p=d/o*_t+u()*.5+.3,f=i*(.82+u()*.5),g=(.55+u()*.55)*c,m=(.45+u()*.6)*c,v=(.55+u()*.5)*c,x=new ce,y=new rt(a[d%a.length]).multiplyScalar(.72),M=new Et(new ve(g,m,v),new ee({color:y,metalness:.15,roughness:.55}));M.position.y=m/2;let _=new rt(l[(d+1)%l.length]).multiplyScalar(.85),b=new ee({color:_,emissive:_,emissiveIntensity:.05,metalness:.75,roughness:.3}),T=new Et(new ve(g*1.02,m*1.02,v*.16),b);T.position.y=m/2;let S=new Et(new ve(g*.16,m*1.02,v*1.02),b);S.position.y=m/2,x.add(M,T,S);let D=new Zn(.11*c,.035*c,8,20);for(let O of[-1,1]){let N=new Et(D,b);N.position.set(O*.1*c,m+.07*c,0),N.rotation.set(0,O*.5,O*.6),x.add(N)}let H=new Et(new dn(.05*c,10,8),b);if(H.position.y=m+.03*c,x.add(H),x.position.set(Math.cos(p)*f,r,Math.sin(p)*f),x.rotation.y=u()*_t,n.add(x),this.baseGifts.push({g:x,h:m,hop:0,vy:0,y0:r,order:u()*.5}),u()<.3&&m<.8*c){let O=x.clone(!0);O.scale.setScalar(.55),O.position.y=r+m,O.rotation.y+=.7,n.add(O),this.baseGifts.push({g:O,h:m*.55,hop:0,vy:0,y0:r+m,order:.5+u()*.3})}}}this.baseG=n,this.group.add(n)}giftRain(t=40){let e=this.cfg;if(!this.rain){let l=new ve(1,1,1),c=new ve(1.03,1.03,.18),h=new Zn(.16,.055,8,18),u=new We;u.moveTo(0,-.5),u.bezierCurveTo(-.14,-.36,-.58,-.1,-.55,.19),u.bezierCurveTo(-.52,.45,-.2,.55,0,.31),u.bezierCurveTo(.2,.55,.52,.45,.55,.19),u.bezierCurveTo(.58,-.1,.14,-.36,0,-.5);let d=new Nn(u,{depth:.22,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3,curveSegments:18});d.center();let p=new We;for(let g=0;g<10;g++){let m=g%2?.24:.56,v=Math.PI/2+g*Math.PI/5;g?p.lineTo(Math.cos(v)*m,Math.sin(v)*m):p.moveTo(Math.cos(v)*m,Math.sin(v)*m)}let f=new Nn(p,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.04,bevelSegments:2});f.center(),this.rain={geo:{box:l,rib:c,loop:h,heart:d,star:f},items:[]}}let n=this.rain.geo,i=[e.giftColor,e.orn1,e.orn2,"#2f5fa8","#cdb48a","#e0457f",e.foliageA,"#7a5cff"],r=[e.giftRibbon,e.ribbon,"#ffffff","#ffd36b"],o=Math.max(.6,this.R/4),a=this.baseY+this.H+5;for(let l=0;l<t;l++){let c=l%7===3?"heart":l%7===6?"star":"gift",h=new ce,u=new rt(c==="heart"?"#ff3d6e":c==="star"?e.star:i[l%i.length]).multiplyScalar(.8),d=new ee({color:u,metalness:c==="gift"?.2:.6,roughness:c==="gift"?.5:.25,emissive:u,emissiveIntensity:c==="gift"?.08:.35,transparent:!0}),p=[d],f=o*(.45+Math.random()*.45);if(c==="gift"){let g=.8+Math.random()*.5,m=.6+Math.random()*.6,v=.8+Math.random()*.4,x=new Et(n.box,d);x.scale.set(g,m,v),h.add(x);let y=new rt(r[l%r.length]),M=new ee({color:y,emissive:y,emissiveIntensity:.1,metalness:.8,roughness:.3,transparent:!0});p.push(M);let _=new Et(n.rib,M);_.scale.set(g,m,1),h.add(_);let b=new Et(n.rib,M);b.rotation.y=Math.PI/2,b.scale.set(v,m,1),h.add(b);for(let T of[-1,1]){let S=new Et(n.loop,M);S.position.set(T*.15,m/2+.1,0),S.rotation.set(0,T*.4,T*.7),h.add(S)}}else h.add(new Et(c==="heart"?n.heart:n.star,d));h.scale.setScalar(f),h.position.set((Math.random()-.5)*this.R*5,a+Math.random()*10,(Math.random()-.5)*this.R*2.5+1),h.rotation.set(Math.random()*_t,Math.random()*_t,Math.random()*_t),this.scene.add(h),this.rain.items.push({g:h,mats:p,vy:-2-Math.random()*3,vx:(Math.random()-.5)*.6,spin:new w((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),r:f*.45,life:0,max:6+Math.random()*2,bounces:0})}}updateRain(t){if(!this.rain||!this.rain.items.length)return;let e=this.baseY+this.group.position.y;this.rain.items=this.rain.items.filter(n=>{n.life+=t;let i=n.g;n.vy-=9.5*t,i.position.y+=n.vy*t,i.position.x+=n.vx*t,i.rotation.x+=n.spin.x*t,i.rotation.y+=n.spin.y*t,i.rotation.z+=n.spin.z*t,i.position.y-n.r<e&&n.vy<0&&(i.position.y=e+n.r,n.bounces++,n.vy=-n.vy*(n.bounces<3?.42:0),n.vx*=.6,n.spin.multiplyScalar(.45),n.bounces===1&&Math.random()<.3&&this.sparkAt(this.group.worldToLocal(this._v.copy(i.position)),this.cfg.ribbon,8,.8));let r=de((n.max-n.life)/1.2);for(let o of n.mats)o.opacity=r;if(n.life>n.max){this.scene.remove(i);for(let o of n.mats)o.dispose();return!1}return!0})}spinKick(t){this.spin=Math.sign(t)===Math.sign(this.spin)?Math.max(-14,Math.min(14,this.spin+t*.7)):t,this.bloomKick=Math.max(this.bloomKick||0,this.state==="tree"?.15:.35),this.cfg.introSfx!==!1&&(Bn(.7,t>0,.22),this.state!=="tree"&&Ni(.9,10,.04))}pickBaseGift(t,e){if(!this.baseGifts||!this.baseGifts.length||this.mix>.3)return-1;this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.raycaster.intersectObjects(this.baseGifts.map(o=>o.g),!0)[0];if(!n)return-1;let i=n.object,r=this.baseGifts.findIndex(o=>{let a=i;for(;a;){if(a===o.g)return!0;a=a.parent}return!1});if(r>=0){let o=this.baseGifts[r];o.hop<=0&&(o.vy=4.2,o.hop=1),o.g.getWorldPosition(this._v),this.firework(this._v.x,this._v.y+o.h,this._v.z,this.cfg.ribbon,70,2)}return r}groundMode(){let t=this.cfg.ground||"platform";return t==="platform"&&this.cfg.basePlatform===!1?"none":t}buildGround(){if(this.groundG&&(this.group.remove(this.groundG),this.groundG.traverse(_=>{_.geometry?.dispose(),_.material?.alphaMap?.dispose(),_.material?.dispose()}),this.groundG=null,this.glitterMat=null),this.groundMode()!=="snow")return;let t=this.R,e=this.baseY,n=t*4.2,i=this.cfg.quality==="low",r=new ce,o=(_,b)=>{let T=Math.hypot(_,b),S=.34*Math.exp(-Math.pow(T/(t*.55),2)),D=.5+.5*Math.sin(_*.55+Math.sin(b*.43)*1.7)*Math.cos(b*.5+Math.sin(_*.37)*1.3),H=Math.sin(_*2.1+b*1.3)*Math.sin(b*2.4-_*.9)*.025,O=de((T-t*1.35)/(t*.9));return S+(D*.32+H)*(.25+.75*O)-.06},a=new Ws(.001,n,i?64:160,i?24:64);a.rotateX(-Math.PI/2);let l=a.attributes.position;for(let _=0;_<l.count;_++)l.setY(_,o(l.getX(_),l.getZ(_)));a.computeVertexNormals();let c=document.createElement("canvas");c.width=c.height=256;let h=c.getContext("2d"),u=h.createRadialGradient(128,128,0,128,128,128);u.addColorStop(0,"#fff"),u.addColorStop(.42,"#fff"),u.addColorStop(.75,"#777"),u.addColorStop(1,"#000"),h.fillStyle=u,h.fillRect(0,0,256,256);let d=new be(c),p=new rt("#5d6a80").lerp(new rt(this.cfg.bg),.1),f=new ee({color:p,roughness:.9,metalness:0,emissive:new rt("#141b2b"),emissiveIntensity:1,transparent:!0,alphaMap:d}),g=new Et(a,f);g.position.y=e,g.renderOrder=-.5,r.add(g);let m=i?900:2600,v=new Float32Array(m*3),x=new Float32Array(m);for(let _=0;_<m;_++){let b=Math.random()*_t,T=n*.72*Math.sqrt(Math.random())+t*.4,S=Math.cos(b)*T,D=Math.sin(b)*T;v[_*3]=S,v[_*3+1]=e+o(S,D)+.03,v[_*3+2]=D,x[_]=Math.random()*100}let y=new $t;y.setAttribute("position",new Yt(v,3)),y.setAttribute("aPh",new Yt(x,1)),this.glitterMat=new ue({uniforms:{uTime:{value:0},uPR:{value:this.renderer.getPixelRatio()},uOpacity:{value:1}},vertexShader:`attribute float aPh; uniform float uTime, uPR; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          float tw = pow(max(0.0, sin(uTime * (1.3 + fract(aPh * 0.37) * 2.2) + aPh)), 18.0);
          vA = tw; gl_PointSize = uPR * (0.6 + tw * 2.6) * (40.0 / -mv.z); }`,fragmentShader:`uniform float uOpacity; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d);
          float star = max(0.0, 1.0 - r * 2.0); star = pow(star, 3.0) + 0.6 * max(0.0, 1.0 - abs(d.x) * 14.0) * max(0.0, 1.0 - abs(d.y) * 2.2) + 0.6 * max(0.0, 1.0 - abs(d.y) * 14.0) * max(0.0, 1.0 - abs(d.x) * 2.2);
          float a = star * vA * uOpacity; if (a < 0.01) discard; gl_FragColor = vec4(vec3(0.85, 0.93, 1.0) * a, a); }`,transparent:!0,depthWrite:!1,blending:Se});let M=new Un(y,this.glitterMat);M.frustumCulled=!1,r.add(M),this.groundG=r,this.groundMat=f,this.group.add(r)}updateGround(){if(!this.groundG)return;let t=1-Kn.smoothstep(this.mix,.15,.75);this.groundG.visible=t>.01,this.groundMat.opacity=t,this.glitterMat.uniforms.uOpacity.value=t,this.glitterMat.uniforms.uTime.value=this.time}updateBaseGifts(t){if(this.updateGround(),!this.baseG)return;let e=this.mix;for(let n of this.baseGifts){let i=de((1-e-n.order*.5)/.5),r=i>=1?1:1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),o=n.g.userData.s??(n.g.userData.s=n.g.scale.x);n.g.scale.setScalar(Math.max(1e-4,o*r)),n.hop>0?(n.vy-=14*t,n.hop+=n.vy*t,n.hop<=1&&n.vy<0&&(n.hop=0,n.vy=0),n.g.position.y=n.y0+Math.max(0,n.hop-1)*.6+(n.hop>0,0),n.g.rotation.z=n.hop>1?Math.sin(this.time*20)*.08:0):n.g.position.y=n.y0}this.baseG.visible=e<.98}buildStar(){this.star&&(this.group.remove(this.star),this.star.traverse(h=>{h.geometry?.dispose(),h.material?.map?.dispose(),h.material?.dispose()}));let t=new rt(this.cfg.star),e={star:.9,sparkle:.8,heart:.32,snowflake:.55,moon:.35,crown:.22,bell:.18,bow:.25,gem:.3},n=new ee({color:t,emissive:t,emissiveIntensity:e[this.cfg.topper]??.9,metalness:.65,roughness:.28}),i=new ce;i.add(this.buildTopperShape(this.cfg.topper,n));let r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(.2,"rgba(255,255,255,0.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new be(r),c=new Li(new hi({map:l,color:t,opacity:["star","sparkle"].includes(this.cfg.topper)?.55:.3,blending:Se,depthWrite:!1,transparent:!0}));c.scale.setScalar(2.8),i.add(c),this.star=i,this.star.visible=this.cfg.showStar,this.starLight.color.copy(t),this.group.add(i)}buildSnow(){this.snow&&(this.scene.remove(this.snow),this.snow.geometry.dispose());let t=Math.round(this.cfg.snow),e=new Float32Array(Math.max(1,t)*3),n=new Float32Array(Math.max(1,t)),i=40,r=30;for(let a=0;a<t;a++)e[a*3]=(Math.random()-.5)*i,e[a*3+1]=(Math.random()-.5)*r,e[a*3+2]=(Math.random()-.5)*i*.8,n[a]=Math.random();let o=new $t;o.setAttribute("position",new Yt(e,3)),o.setAttribute("aRand",new Yt(n,1)),o.setDrawRange(0,t),this.snowMat||(this.snowMat=new ue({vertexShader:xg,fragmentShader:yg,uniforms:{uTime:{value:0},uH:{value:r},uPR:{value:1},uSize:{value:1.3},uFlake:{value:0},uColor:{value:new rt(16777215)}},transparent:!0,depthWrite:!1,blending:Se})),this.snow=new Un(o,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=t>0,this.scene.add(this.snow)}buildStarfield(){if(this.starfield)return;let t=1400,e=new Float32Array(t*3),n=new Float32Array(t);for(let r=0;r<t;r++){let o=Math.random()*2-1,a=Math.random()*_t,l=70+Math.random()*60,c=Math.sqrt(1-o*o);e[r*3]=Math.cos(a)*c*l,e[r*3+1]=o*l,e[r*3+2]=Math.sin(a)*c*l,n[r]=Math.random()}let i=new $t;i.setAttribute("position",new Yt(e,3)),i.setAttribute("aRand",new Yt(n,1)),this.starfieldMat=new ue({vertexShader:Mg,fragmentShader:_g,uniforms:{uTime:{value:0},uPR:{value:1},uColor:{value:new rt(14674175)}},transparent:!0,depthWrite:!1,blending:Se}),this.starfield=new Un(i,this.starfieldMat),this.starfield.frustumCulled=!1,this.scene.add(this.starfield)}setPhotoSources(t,e){this.photoSources=t,this.photoFont=e,this.rebuildPhotoMeshes()}rebuildPhotoMeshes(){for(let n of this.photos)n.mesh.removeFromParent(),n.mesh.traverse(i=>{i.material&&(i.material.map?.dispose(),i.material.dispose()),i.geometry?.dispose()});this.photos=[];let t=this.cfg;this.photoSources.slice(0,40).forEach((n,i)=>{let r=!!(n.back&&(n.back.type==="photo"&&n.back.image||n.back.type==="text"&&n.back.text)),{canvas:o,aspect:a}=lp(n.image,n.caption,t.frameStyle,t.showCaptions,this.photoFont,{voice:!!n.voice,back:r}),l=cp(o,n.back,t.frameStyle,this.photoFont),c=new be(l);c.colorSpace=pe,c.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let h=new be(o);h.colorSpace=pe,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.generateMipmaps=!0,h.minFilter=Ei;let u=new Ve(a,1),d=new Et(u,new Ae({map:h,transparent:t.frameStyle==="none",color:new rt(.5,.5,.5)})),p=new Et(u,new Ae({map:c,transparent:t.frameStyle==="none",color:new rt(.5,.5,.5)}));p.rotation.y=Math.PI;let f=new ce;f.add(d,p),f.userData.index=i,d.userData.index=i,p.userData.index=i,this.group.add(f),this.photos.push({mesh:f,front:d,back:p,aspect:a,focus:0,rand:Math.random(),caption:n.caption,id:n.id,hasBack:r,hasVoice:!!n.voice,flip:0,flipV:0,flipTarget:0})}),this.layoutPhotos(),this.focusIdx>=this.photos.length&&(this.focusIdx=-1)}reshapeScatter(){let t=new w;if(this.points){let i=this.points.geometry,r=i.attributes.aScatter.array,o=r.length/3;for(let a=0;a<o;a++)this.scatterPoint(t,a,o),r[a*3]=t.x,r[a*3+1]=t.y,r[a*3+2]=t.z;this.scatterBase=r.slice(),i.attributes.aScatter.needsUpdate=!0}for(let i of[this.ballData,this.giftData])(i||[]).forEach((r,o)=>{if(this.cfg.scatterShape==="text"){let a=Math.random()*_t,l=11*this.cfg.scatterRange*(.45+Math.random()*.4);r.sc=new w(Math.cos(a)*l,Math.sin(a)*l*.8,-4-Math.random()*4)}else r.sc=this.scatterPoint(t,o,i.length).clone().multiplyScalar(.92)});let e=this.photos.length,n=11*this.cfg.scatterRange;this.photos.forEach((i,r)=>{let o=r/Math.max(1,e)*_t+Math.random()*.3,a=n*(rr.includes(this.cfg.scatterShape)?.85+Math.random()*.15:.45+Math.random()*.25);i.scPos=this.behindFlat(new w(Math.sin(o)*a,(Math.random()-.5)*n*.55,Math.cos(o)*a))})}layoutPhotos(){let t=this.photos.length,e=11*this.cfg.scatterRange;this.photos.forEach((n,i)=>{let r=.1+.68*(i+.5)/Math.max(1,t),o=i*2.39996+.4,a=this.envelopeAt(r)+.35;n.treePos=new w(Math.sin(o)*a,this.baseY+r*this.H,Math.cos(o)*a),n.treeQuat=new ge().setFromEuler(new Pe(-.12,o,(Math.random()-.5)*.3,"YXZ")),n.treeScale=1.3*this.cfg.photoSize*(1.15-.5*r);let l=i/Math.max(1,t)*_t+Math.random()*.3,c=e*(rr.includes(this.cfg.scatterShape)?.85+Math.random()*.15:.45+Math.random()*.25);n.scPos=this.behindFlat(new w(Math.sin(l)*c,(Math.random()-.5)*e*.55,Math.cos(l)*c)),n.scScale=1.7*this.cfg.photoSize}),this.notes&&this.notes.length&&this.layoutNotes()}setState(t){let e=this.focusIdx,n=this.mixTarget;t==="tree"?(this.state="tree",this.mixTarget=0,this.focusIdx=-1):t==="scatter"&&(this.state="scatter",this.mixTarget=1,this.focusIdx=-1),n!==this.mixTarget&&!this.introKind&&this.morphFx(this.mixTarget>n?1:-1),e!==this.focusIdx&&this.focusChanged()}focus(t){return this.photos.length?(this.focusIdx=(t%this.photos.length+this.photos.length)%this.photos.length,this.state="focus",this.mixTarget=1,this.focusChanged(),!0):!1}unfocus(){this.focusIdx>=0&&(this.focusIdx=-1,this.state="scatter",this.mixTarget=1,this.focusChanged())}focusChanged(){for(let t=0;t<this.photos.length;t++)t!==this.focusIdx&&(this.photos[t].flipTarget=0);this.onFocusChange&&this.onFocusChange(this.focusIdx)}flipFocused(t){let e=this.photos[this.focusIdx];return e?(e.flipTarget=t==null?e.flipTarget?0:1:t?1:0,e.flipV+=e.flipTarget?2.5:-2.5,!!e.flipTarget):!1}pickStar(t,e){if(!this.star||!this.star.visible)return!1;this.raycaster.setFromCamera({x:t,y:e},this.camera),this.star.getWorldPosition(this._v);let n=.9*this.star.scale.x;return this.raycaster.ray.distanceSqToPoint(this._v)<n*n}starBurst(){this.starKick=this.time,this.star.getWorldPosition(this._v);let t=this.cfg.star;this.firework(this._v.x,this._v.y,this._v.z,t,220,4.5),setTimeout(()=>this.firework(this._v.x,this._v.y+.2,this._v.z,"#ffffff",120,2.6),160)}pickOrnament(t,e){this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=[this.balls,this.gifts].filter(Boolean),i=this.raycaster.intersectObjects(n,!1)[0];return!i||i.instanceId==null?null:{kind:i.object===this.balls?"ball":"gift",index:i.instanceId,point:i.point}}ringOrnament(t){let e=(t.kind==="ball"?this.ballData:this.giftData)[t.index];if(!e)return;e.hitT=this.time;let n=t.kind==="ball"?this.balls:this.gifts,i=new rt;n.getColorAt(t.index,i),this.firework(t.point.x,t.point.y,t.point.z,"#"+i.clone().multiplyScalar(1.3).getHexString(),50,1.6)}setNotes(t){for(let i of this.notes||[])i.mesh.removeFromParent(),i.mesh.traverse(r=>{r.geometry?.dispose(),r.material?.map?.dispose(),r.material?.dispose()});if(this.notes=[],!t||!t.length)return;let e=this.envelopeTextures(),n=new Ve(1.4,1);t.forEach((i,r)=>{let o=new Et(n,new Ae({map:e.front,transparent:!0,color:new rt(.62,.62,.62)})),a=new Et(n,new Ae({map:e.back,transparent:!0,color:new rt(.62,.62,.62)}));a.rotation.y=Math.PI;let l=new ce;l.add(o,a),o.userData.note=a.userData.note=r,this.group.add(l),this.notes.push({mesh:l,id:i.id,rand:Math.random(),front:o,back:a})}),this.layoutNotes()}layoutNotes(){let t=(this.notes||[]).length,e=11*this.cfg.scatterRange;this.notes.forEach((n,i)=>{let r=.2+.6*(i+.5)/t,o=i*2.39996+2.1,a=this.envelopeAt(r)+.3;n.treePos=new w(Math.sin(o)*a,this.baseY+r*this.H,Math.cos(o)*a),n.treeQuat=new ge().setFromEuler(new Pe(-.1,o,(Math.random()-.5)*.4,"YXZ"));let l=i/t*_t+1+Math.random()*.3,c=e*(.35+Math.random()*.2);n.scPos=this.behindFlat(new w(Math.sin(l)*c,(Math.random()-.3)*e*.4,Math.cos(l)*c)),n.scale=.6*(1.1-.4*r)})}envelopeTextures(){if(this._envTex)return this._envTex;let t=r=>{let o=document.createElement("canvas");o.width=280,o.height=200;let a=o.getContext("2d");r(a);let l=new be(o);return l.colorSpace=pe,l},e=r=>{let o=r.createLinearGradient(0,0,0,200);o.addColorStop(0,"#fff6e6"),o.addColorStop(1,"#efdcc0"),r.fillStyle=o,r.beginPath(),r.roundRect?r.roundRect(4,4,272,192,14):r.rect(4,4,272,192),r.fill(),r.strokeStyle="rgba(140,100,60,.35)",r.lineWidth=3,r.stroke()},n=t(r=>{e(r),r.strokeStyle="rgba(150,110,70,.45)",r.lineWidth=3,r.beginPath(),r.moveTo(8,10),r.lineTo(140,112),r.lineTo(272,10),r.stroke(),r.beginPath(),r.moveTo(8,192),r.lineTo(110,100),r.moveTo(272,192),r.lineTo(170,100),r.stroke(),r.fillStyle="#c8243a",r.beginPath(),r.arc(140,112,30,0,_t),r.fill(),r.fillStyle="#e9576a",r.beginPath();for(let o=0;o<=_t+.01;o+=.1){let a=16*Math.sin(o)**3,l=-(13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o));r.lineTo(140+a*1.15,112+l*1.15)}r.fill()}),i=t(r=>{e(r),r.fillStyle="rgba(120,80,50,.55)",r.font="italic 30px Georgia, serif",r.textAlign="center",r.fillText("for you \u2661",140,112)});return this._envTex={front:n,back:i},this._envTex}pickNote(t,e){if(!this.notes||!this.notes.length)return-1;this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.raycaster.intersectObjects(this.notes.flatMap(i=>[i.front,i.back]),!1)[0];return n?n.object.userData.note:-1}noteKick(t){let e=this.notes[t];e&&(e.kick=this.time)}updateNotes(){if(!this.notes||!this.notes.length)return;let t=this._q2.copy(this.group.quaternion).invert(),e=new ge().multiplyQuaternions(t,this.camera.quaternion),n=this.time;this.notes.forEach(i=>{let r=this.morphTo(i.mesh.position,i.treePos,i.scPos,i.order??i.rand*.6,i.rand);i.mesh.position.y+=Math.sin(n*.8+i.rand*9)*(.04+.3*r),i.mesh.quaternion.slerpQuaternions(i.treeQuat,e,r);let o=Math.sin(n*1.6+i.rand*7)*.12,a=0;if(i.kick!=null){let c=n-i.kick;a=Math.exp(-c*4)*Math.sin(c*22)}i.mesh.rotateZ(o+a*.5);let l=i.scale*(this.introShrink?1-.97*r:1+.3*r)*(1+a*.25);i.mesh.scale.setScalar(Math.max(.001,l))})}frontPhotoIndex(){let t=-1,e=1/0,n=this.camera.position;return this.photos.forEach((i,r)=>{if(r===this.focusIdx)return;i.mesh.getWorldPosition(this._v);let o=this._v.distanceToSquared(n);o<e&&(e=o,t=r)}),t}pickPhoto(t,e){this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.photos.flatMap(r=>[r.front,r.back]),i=this.raycaster.intersectObjects(n,!1)[0];return i?i.object.userData.index:-1}update(t){let e=this.cfg;this.time+=t,this.snowTime+=t*e.snowSpeed;let n=this.mixSpeed??.55*e.morphSpeed;this.mix<this.mixTarget?(this.mix=Math.min(this.mixTarget,this.mix+t*n),this.dir=1):this.mix>this.mixTarget&&(this.mix=Math.max(this.mixTarget,this.mix-t*n),this.dir=-1),this.styleIdx=this.introKind||Ep.indexOf(e.morphStyle)<0?0:Ep.indexOf(e.morphStyle),this.introKind||(this.spread=ug[this.styleIdx]),this.bloomKick=Math.max(0,(this.bloomKick||0)-t*1.6);let i=this.state==="scatter"&&this.focusIdx<0&&!this.introKind&&!this.shot&&this.scatterZoomTarget||1;this.scatterZoom=(this.scatterZoom||1)+(i-(this.scatterZoom||1))*(1-Math.exp(-t*1.6)),this.rotVel*=Math.pow(.12,t),this.spin*=Math.pow(this.state==="tree"?.32:.45,t),Math.abs(this.spin)<.01&&(this.spin=0);let r=e.autoRotate*(this.focusIdx>=0?.15:1);if(ko.has(e.scatterShape)&&!this.introKind&&this.mix>.6&&this.focusIdx<0&&this.state!=="tree"){let u=this.group.rotation.y,d=(r*this.rotScale>=0?Math.ceil(u/_t-.02):Math.floor(u/_t+.02))*_t;this.group.rotation.y+=(this.rotVel+this.rotTarget+this.spin)*t,Math.abs(this.rotVel)+Math.abs(this.rotTarget)+Math.abs(this.spin)<.05&&(this.group.rotation.y+=(d-u)*Math.min(1,t*1.8))}else this.group.rotation.y+=(r*this.rotScale+this.rotVel+this.rotTarget+this.spin)*t;this.tilt+=(this.tiltTarget-this.tilt)*Math.min(1,t*3);let a=this.shiftTarget||0,l=this.shiftYTarget||0,c=Math.min(1,t*6);this.zoomMul=(this.zoomMul||1)+((this.zoomMulTarget||1)-(this.zoomMul||1))*c,(Math.abs((this.shift||0)-a)>.3||Math.abs((this.shiftY||0)-l)>.3)&&(this.shift=(this.shift||0)+(a-(this.shift||0))*c,this.shiftY=(this.shiftY||0)+(l-(this.shiftY||0))*c,this.applyShift()),this.shot&&(this.shot.t+=t),this.updateCamera(),this.overlayGroup.position.copy(this.group.position),this.overlayGroup.quaternion.copy(this.group.quaternion);let h=this.particleMat.uniforms;h.uTime.value=this.time,h.uMix.value=this.mix,h.uTwinkle.value=e.twinkle,h.uSpread.value=this.spread,h.uStyle.value=this.styleIdx,h.uDir.value=this.dir||1,h.uBaseY.value=this.baseY,h.uH.value=this.H,this.updateFx(t),h.uSize.value=e.particleSize;{let u=rr.includes(e.scatterShape);h.uDrift.value=u?.05:.22,h.uScSize.value=u?.8:1}this.snowMat.uniforms.uTime.value=this.snowTime,this.snowMat.uniforms.uFlake.value=Math.max(0,Math.min(1,this.cfg.snowSize||0)),this.starfieldMat.uniforms.uTime.value=this.time,this.starfield.visible=e.showStarfield,this.bloom.strength=e.bloom*(1+.9*this.bloomKick)*(1-.55*(this.shotClose||0)),this.updateOrnaments(t),this.updateModel(),this.updateWrap(),this.updateNotes(),this.updateStar(t),this.updateBaseGifts(t),this.updateRain(t),this.updatePhotos(t),this.composer.render()}updateCamera(){let t=this.width,e=this.height,n=t/e,i=Math.tan(Kn.degToRad(this.camera.fov/2)),r=(this.H/2+.9)/(i*(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.57:.62)),o=(this.R+1.4)/(i*n*.92),a=Math.max(r,o)*this.zoom*(this.zoomMul||1);{let u=this.cfg.scatterShape,d=11*this.cfg.scatterRange*(u==="text"?.58:ko.has(u)?.72:.82),p=Math.max(d/(i*n*.95),d/(i*.85))*this.zoom;this.scatterZoomTarget=Math.min(u==="text"?3.2:2.4,Math.max(1,p/a)),a*=this.scatterZoom||1}let l=this.tilt,c=(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.1:.06)*a*i;this.camera.position.set(0,Math.sin(l)*a+c,Math.cos(l)*a),this.camDist=a,this.shotClose=0;let h=this.shot&&this.shotPose(a);h?(this.camera.position.lerp(h.pos,h.w),this._look.set(0,c,0).lerp(h.look,h.w),this.camera.lookAt(this._look)):this.camera.lookAt(0,c,0)}camShot(t,e){let n=dg[t];if(!n||e<=0){this.shot=null;return}this.shot={keys:n,t:0,dur:e}}shotPose(t){let e=this.shot,n=Math.min(1,e.t/e.dur),i=e.keys,r=0;for(;r<i.length-2&&n>i[r+1].t;)r++;let o=i[r],a=i[r+1],l=ss(de((n-o.t)/Math.max(1e-4,a.t-o.t))),c=(m,v)=>{let x=o[m]??v,y=a[m]??x;return x+(y-x)*l};this.shotClose=de((1-c("d",1))*1.6)*c("w",1);let h=c("d",1)*t,u=c("el",.1),d=c("az",0),p=c("look",.5),f=c("w",1);this._look||(this._look=new w,this._shotPos=new w,this._shotLook=new w);let g=this.baseY+p*this.H+this.group.position.y;return this._shotLook.set(0,g,0),this._shotPos.set(Math.sin(d)*Math.cos(u)*h,g+Math.sin(u)*h,Math.cos(d)*Math.cos(u)*h),n>=1&&(this.shot=null),{pos:this._shotPos,look:this._shotLook,w:f}}updateOrnaments(t){let e=this._m,n=this._q,i=this._s,r=this._v,o=this._e,a=rr.includes(this.cfg.scatterShape)||this.cfg.scatterShape==="text",l=this.time,c=(h,u,d)=>{u.forEach((p,f)=>{let g=this.morphTo(r,p.tree,p.sc,p.order??p.rand,p.rand);g>0&&(r.x+=Math.sin(l*.5+p.rand*40)*.25*g,r.y+=Math.cos(l*.4+p.rand*30)*.25*g);let m=0,v=0;if(p.hitT!=null){let x=l-p.hitT;x<2.5?(m=Math.exp(-x*4.5)*Math.sin(x*26),v=Math.exp(-x*3)*Math.sin(x*9)*.35):p.hitT=null}r.y+=v*p.s,o.set(p.rot.x+l*p.spin*(.25+g)+m*.8,p.rot.y+l*p.spin*.6,p.rot.z+m*.5),n.setFromEuler(o),i.setScalar(p.s*(this.introShrink||a?1-.97*g:1+.25*g)*(1+m*.4)),m&&(i.y*=1-m*.25),e.compose(r,n,i),h.setMatrixAt(f,e),h===this.balls&&this.ballCaps&&(this._q2.setFromEuler(this._e2.set(Math.sin(l*1.3+p.rand*20)*.08+m*.4,p.rand*_t,Math.cos(l*1.1+p.rand*9)*.08)),this.ballCaps.setMatrixAt(f,this._m2.compose(r,this._q2,i))),d&&(d.setMatrixAt(f*2,this._m2.multiplyMatrices(e,this.ribA)),d.setMatrixAt(f*2+1,this._m2.multiplyMatrices(e,this.ribB)))}),h.instanceMatrix.needsUpdate=!0,d&&(d.instanceMatrix.needsUpdate=!0)};if(c(this.balls,this.ballData),this.ballCaps&&(this.ballCaps.instanceMatrix.needsUpdate=!0),c(this.gifts,this.giftData,this.giftRibbons),this.flowerData&&this.flowerData.length){let h=this._q2;this.flowerData.forEach((u,d)=>{let p=this.morphTo(r,u.tree,u.sc,u.rand,u.rand);p>0&&(r.x+=Math.sin(l*.5+u.rand*40)*.25*p,r.y+=Math.cos(l*.4+u.rand*30)*.25*p),h.setFromEuler(this._e2.set(Math.sin(l*.9+u.rand*20)*.05+l*u.spin*p,l*u.spin*p*.7,Math.cos(l*.7+u.rand*9)*.05)),n.copy(u.q).premultiply(h),i.setScalar(u.s*(this.introShrink?1-.97*p:1+.2*p)),e.compose(r,n,i);for(let f of this.flowerMeshes)f.setMatrixAt(d,e)});for(let u of this.flowerMeshes)u.instanceMatrix.needsUpdate=!0}}updateStar(t){if(!this.star)return;let e=ss(this.mix),n=this.baseY+this.H+.45+((this.cfg.topperSize||1)-1)*.5,i=11*this.cfg.scatterRange;this.star.position.set(0,Kn.lerp(n,i*(rr.includes(this.cfg.scatterShape)?.82:.55),e)+Math.sin(this.time*1.2)*.08,0);let r=this.cfg.topperSpin;this.star.children[0].rotation.y=r==="spin"?this.time*1.4:r==="still"?0:Math.sin(this.time*.8)*.55;let o=1+Math.sin(this.time*2.2)*.06;this.star.children[1].scale.setScalar((this.cfg.topper==="star"||this.cfg.topper==="sparkle"?2.8:2.1)*o*(1+e*.6));let a=0;if(this.starKick!=null){let l=this.time-this.starKick;a=Math.exp(-l*3.5)*Math.sin(l*18),this.star.children[0].rotation.y+=Math.exp(-l*2)*l*14}this.star.scale.setScalar((1+e*.4)*this.starAppear*(1+a*.45)*(this.cfg.topperSize||1)),this.star.position.y+=this.starDrop,this.star.visible=this.cfg.showStar,this.star.getWorldPosition(this.starLight.position),this.starLight.position.z-=.9*(this.cfg.topperSize||1),this.starLight.intensity=this.cfg.showStar?8*Math.min(1,this.starAppear):0}updatePhotos(t){if(!this.photos.length)return;let e=this.camera.quaternion,n=this._q2.copy(this.group.quaternion).invert(),i=new ge().multiplyQuaternions(n,e),r=Kn.degToRad(this.camera.fov),o=9,a=2*o*Math.tan(r/2),l=a*this.camera.aspect,c=new w(0,0,-1).applyQuaternion(e),h=new w(0,1,0).applyQuaternion(e),u=this.camera.position.clone().addScaledVector(c,o).addScaledVector(h,-a*.035),d=this.group.worldToLocal(u.clone()),p=new w,f=new ge;this.photos.forEach((g,m)=>{let v=m===this.focusIdx?1:0;g.focus+=(v-g.focus)*Math.min(1,t*4.5);let x=this.morphTo(p,g.treePos,g.scPos,g.order??g.rand*.6,g.rand);x>0&&(p.y+=Math.sin(this.time*.6+g.rand*10)*.3*x),f.slerpQuaternions(g.treeQuat,i,x);let y=this.introShrink?g.treeScale*(1-.97*x):Kn.lerp(g.treeScale,g.scScale,x);if(g.flipV+=((g.flipTarget-g.flip)*120-g.flipV*14)*t,g.flip+=g.flipV*t,g.focus>.001){let T=ss(de(g.focus)),S=Math.min(a*.54,l*.82/g.aspect);p.lerp(d,T),f.slerp(i,T),y=Kn.lerp(y,S,T)}Math.abs(g.flip)>5e-4&&(this._qf.setFromAxisAngle(this._yAxis,Math.PI*g.flip),f.multiply(this._qf),y*=1+.08*Math.sin(Math.PI*de(g.flip))),g.mesh.position.copy(p),g.mesh.quaternion.copy(f),g.mesh.scale.setScalar(y);let M=g.focus>.25,_=M?this.overlayGroup:this.group;g.mesh.parent!==_&&_.add(g.mesh);let b=M?.5+.5*ss(de((g.focus-.25)/.75)):.5;g.front.material.color.setRGB(b,b,b),g.back.material.color.setRGB(b,b,b)})}sprigTexture(t="model",e=!1){this._sprigTexs=this._sprigTexs||{};let n=t+(e?":hq":"");if(this._sprigTexs[n])return this._sprigTexs[n];let i=e?2.5:1.34,r=Math.round(192*i),o=Math.round(384*i),a=document.createElement("canvas");a.width=r,a.height=o;let l=a.getContext("2d");l.lineCap="round";let c=r/2;if(t!=="model")this.drawSprig(l,t,r,o,i);else{l.strokeStyle="rgb(120,96,70)",l.lineWidth=3.5*i,l.beginPath(),l.moveTo(c,o-2),l.quadraticCurveTo(c+3*i,o/2,c,6),l.stroke();for(let u=o-6;u>10;u-=3.2*i/(e?1.35:1.1)){let d=1-u/o,p=r*.46*(.55+.45*Math.sin(Math.min(1,d*1.25)*Math.PI*.85))*(1-d*.35);for(let f of[-1,1]){let g=(.55+Math.random()*.3)*f,m=p*(.8+Math.random()*.3),v=c+Math.sin(g)*m,x=u-Math.cos(g)*m,y=150+Math.random()*105,M=(1.5+Math.random()*.7)*i*.8,_=c+Math.sin(g)*m*.55,b=u-Math.cos(g)*m*.4;l.strokeStyle=`rgb(${y*.45|0},${y*.45|0},${y*.45|0})`,l.lineWidth=M*1.55,l.beginPath(),l.moveTo(c+f*1.2*i,u),l.quadraticCurveTo(_,b,v,x),l.stroke(),l.strokeStyle=`rgb(${y},${y},${y})`,l.lineWidth=M*.75,l.beginPath(),l.moveTo(c+f*1.2*i,u),l.quadraticCurveTo(_,b,v,x),l.stroke()}}l.fillStyle="rgb(255,255,255)",l.beginPath(),l.ellipse(c,14,4*i,11*i,0,0,_t),l.fill()}let h=new be(a);return h.colorSpace=pe,h.anisotropy=Math.min(e?16:8,this.renderer.capabilities.getMaxAnisotropy()),h.userData.normal=this.heightToNormal(a,e?3.2:2.4,!0),this._sprigTexs[n]=h,h}heightToNormal(t,e=2,n=!1){let i=t.width,r=t.height,o=t.getContext("2d").getImageData(0,0,i,r).data,a=new Float32Array(i*r);for(let f=0;f<i*r;f++){let g=(o[f*4]+o[f*4+1]+o[f*4+2])/765;a[f]=n?o[f*4+3]/255*(.55+.45*g):g}let l=document.createElement("canvas");l.width=i,l.height=r;let c=l.getContext("2d"),h=c.createImageData(i,r),u=h.data,d=(f,g)=>a[Math.min(r-1,Math.max(0,g))*i+Math.min(i-1,Math.max(0,f))];for(let f=0;f<r;f++)for(let g=0;g<i;g++){let m=(d(g+1,f)-d(g-1,f))*e,v=(d(g,f+1)-d(g,f-1))*e,x=Math.hypot(m,v,1),y=(f*i+g)*4;u[y]=(-m/x*.5+.5)*255,u[y+1]=(v/x*.5+.5)*255,u[y+2]=(1/x*.5+.5)*255,u[y+3]=255}c.putImageData(h,0,0);let p=new be(l);return p.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),p}barkTexture(t){let e=t?"hq":"mq";if(this._barkTexs=this._barkTexs||{},this._barkTexs[e])return this._barkTexs[e];let n=t?256:128,i=n*2,r=document.createElement("canvas");r.width=n,r.height=i;let o=r.getContext("2d");o.fillStyle="rgb(150,150,150)",o.fillRect(0,0,n,i);for(let c=0;c<n*.9;c++){let h=Math.random()*n,u=Math.random()*i,d=n*(.05+Math.random()*.08),p=i*(.03+Math.random()*.06),f=120+Math.random()*110|0;o.fillStyle=`rgb(${f},${f},${f})`;for(let g of[-n,0,n])o.beginPath(),o.ellipse(h+g,u,d,p,0,0,_t),o.fill()}o.lineCap="round";for(let c=0;c<14;c++){let h=Math.random()*n,u=-10;for(o.strokeStyle=`rgba(30,30,30,${.55+Math.random()*.4})`,o.lineWidth=n/90*(1+Math.random()*2),o.beginPath(),o.moveTo(h,u);u<i+10;)u+=i*.04,h+=(Math.random()-.5)*n*.05,o.lineTo(h,u);o.stroke(),o.save(),o.translate(h>n/2?-n:n,0),o.stroke(),o.restore()}let a=new be(r);a.colorSpace=pe,a.wrapS=a.wrapT=li,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let l=this.heightToNormal(r,t?4:3);return l.wrapS=l.wrapT=li,a.userData.normal=l,this._barkTexs[e]=a,a}drawSprig(t,e,n,i,r){let o=n/2,a=(l,c)=>{t.strokeStyle=`rgb(${l},${l},${l})`,t.lineWidth=c};if(e==="pine"){a(115,4*r),t.beginPath(),t.moveTo(o,i-2),t.lineTo(o,i*.55),t.stroke();for(let l=0;l<5;l++){let c=i-6-l*i*.1,h=.75-l*.08;for(let u=0;u<46;u++){let d=(Math.random()-.5)*2*h,p=i*(.38+Math.random()*.5)*(1-l*.06),f=o+Math.sin(d)*p,g=c-Math.cos(d)*p;if(g<4||f<2||f>n-2)continue;let m=140+Math.random()*115,v=(1+Math.random()*.6)*r,x=o+Math.sin(d)*p*.5+(Math.random()-.5)*6*r,y=c-Math.cos(d)*p*.55;a(m*.45|0,v*1.5),t.beginPath(),t.moveTo(o,c),t.quadraticCurveTo(x,y,f,g),t.stroke(),a(m|0,v*.7),t.beginPath(),t.moveTo(o,c),t.quadraticCurveTo(x,y,f,g),t.stroke()}}}else if(e==="cedar"){a(120,3*r),t.beginPath(),t.moveTo(o,i-2),t.quadraticCurveTo(o-4,i/2,o,8),t.stroke();for(let l=i-10;l>14;l-=9*r){let c=1-l/i,h=n*.45*(.5+.5*Math.sin(Math.min(1,c*1.2)*Math.PI*.85));for(let u of[-1,1]){let d=(.9+Math.random()*.25)*u,p=o+Math.sin(d)*h,f=l-Math.cos(d)*h;a(170,2.2*r),t.beginPath(),t.moveTo(o,l),t.lineTo(p,f),t.stroke();for(let g=.15;g<1;g+=.07){let m=o+Math.sin(d)*h*g,v=l-Math.cos(d)*h*g,x=170+Math.random()*85;t.fillStyle=`rgb(${x},${x},${x})`;for(let y of[-1,1])t.beginPath(),t.ellipse(m+y*3*r,v-2*r,2.6*r*(1.1-g*.5),5*r*(1.1-g*.5),d+y*.7,0,_t),t.fill()}}}}else if(e==="holly"){a(110,3.5*r),t.beginPath(),t.moveTo(o,i-2),t.lineTo(o,i*.2),t.stroke();let l=(u,d,p,f,g)=>{t.save(),t.translate(u,d),t.rotate(p);let m=6,v=[];for(let y=0;y<=m;y++){let M=y/m,_=Math.sin(M*Math.PI)*g;v.push([_*(y%2?1.25:.85),-M*f])}let x=175+Math.random()*40;t.fillStyle=`rgb(${x},${x},${x})`,t.beginPath(),t.moveTo(0,0);for(let[y,M]of v)t.lineTo(y,M);for(let y=v.length-1;y>=0;y--)t.lineTo(-v[y][0],v[y][1]);t.closePath(),t.fill(),t.strokeStyle="rgb(240,240,240)",t.lineWidth=1.6*r,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-f*.92),t.stroke(),t.lineWidth=.8*r,t.strokeStyle="rgb(225,225,225)";for(let y=1;y<6;y++){let M=-f*y/6.5,_=Math.sin(y/6.5*Math.PI)*g*.8;for(let b of[-1,1])t.beginPath(),t.moveTo(0,M),t.quadraticCurveTo(b*_*.5,M-f*.03,b*_,M-f*.08),t.stroke()}t.strokeStyle="rgb(90,90,90)",t.lineWidth=1.2*r,t.beginPath(),t.moveTo(0,0);for(let[y,M]of v)t.lineTo(y,M);for(let y=v.length-1;y>=0;y--)t.lineTo(-v[y][0],v[y][1]);t.closePath(),t.stroke(),t.restore()},c=i*.36,h=n*.17;l(o,i*.32,0,c,h);for(let[u,d]of[[.55,-.85],[.6,.9],[.82,-.7],[.86,.75]])l(o,i*u,d+(Math.random()-.5)*.2,c*.92,h*.95)}}makeBerries(t,e,n){let i=t.length/3,r=3,o=new dn(.055*e,n?14:8,n?10:6),a=new ee({color:"#c3121e",roughness:.25,metalness:.05,emissive:new rt("#3a0204"),envMapIntensity:1.2}),l=new un(o,a,i*r),c=new zt;for(let h=0;h<i;h++)for(let u=0;u<r;u++){let d=u/r*_t+h;c.makeTranslation(t[h*3]+Math.cos(d)*.06*e,t[h*3+1]+(u===2?.05*e:0),t[h*3+2]+Math.sin(d)*.06*e),l.setMatrixAt(h*r+u,c)}return l}makeBulbs(t){let e=t.length/3,n=new Float32Array(e*3),i=new Float32Array(e),r=new rt("#ffd49a"),o=new rt,a=[this.cfg.orn1,this.cfg.orn2,this.cfg.star||"#ffd36b"].map(u=>new rt(u));for(let u=0;u<e;u++)o.copy(Math.random()<.72?r:a[u%3]).lerp(new rt("#ffffff"),.15),n.set([o.r,o.g,o.b],u*3),i[u]=Math.random();let l=new $t;l.setAttribute("position",new Dt(t,3)),l.setAttribute("color",new Yt(n,3)),l.setAttribute("aRand",new Yt(i,1));let c=new ue({uniforms:{uTime:{value:0},uPR:{value:this.renderer.getPixelRatio()},uOpacity:{value:1}},vertexShader:`attribute vec3 color; attribute float aRand; uniform float uTime, uPR; varying vec3 vC; varying float vB;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          vB = 0.55 + 0.45 * sin(uTime * (0.9 + aRand * 1.6) + aRand * 40.0);
          vC = color; gl_PointSize = (11.0 + 7.0 * vB) * uPR * (12.0 / -mv.z); }`,fragmentShader:`uniform float uOpacity; varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          float core = exp(-d * d * 70.0), halo = exp(-d * d * 12.0) * 0.45;
          gl_FragColor = vec4(vC * (core * 1.6 + halo) * (0.5 + vB), (core + halo) * uOpacity); }`,transparent:!0,depthWrite:!1,blending:Se}),h=new Un(l,c);return h.userData.bulb=!0,h.frustumCulled=!1,(this.bulbMats||=[]).push(c),h}firEnvelope(t){return this.R*Math.pow(1-t,.92)*1+.06}buildFir(t){let e=this.cfg,n=this.H,i=this.R,r=this.baseY,o=new rt(e.foliageA),a=new rt(e.foliageB),l=new rt("#e6eef8"),c=new rt("#0b2414").lerp(o,.2),h=new rt("#285530").lerp(a,.22),u=new rt("#6f9a45").lerp(a,.3),d=new rt("#7a5638"),p=new rt("#9c7552"),f=new rt("#6a4122"),g=new rt("#8a5a32"),m=i/4,v=e.quality==="high",x=e.treeStyle,y={model:{step:.16,droop:-.42,tipUp:.55,size:.48,asp:.62,side:1,rough:.8,whorl:1,roll:1.3},pine:{step:.26,droop:-.05,tipUp:.75,size:.78,asp:.9,side:.35,rough:.72,whorl:.62,roll:2.2,tuft:!0},cedar:{step:.14,droop:-.18,tipUp:-.42,size:.58,asp:.9,side:1.2,rough:.85,whorl:.55,roll:.35,flat:!0},holly:{step:.15,droop:-.3,tipUp:.4,size:.44,asp:.8,side:.8,rough:.55,whorl:.95,roll:1.6,berries:!0}}[x]||null,M=y||{step:.16,droop:-.42,tipUp:.55,size:.48,asp:.62,side:1,rough:.8,whorl:1,roll:1.3};x==="pine"&&(c.lerp(new rt("#0d2a22"),.5),h.lerp(new rt("#2f6a4e"),.45)),x==="cedar"&&(c.lerp(new rt("#14261a"),.4),h.lerp(new rt("#5b7a4a"),.45),u.lerp(new rt("#9fb27a"),.4)),x==="holly"&&(c.set("#041a0b").lerp(o,.1),h.set("#14491f").lerp(a,.12),u.set("#24672c"));let _=M.step*(v?.8:1),b=this.sprigTexture(y?x:"model",v),T=new ee({map:b,normalMap:b.userData.normal,normalScale:new ut(v?1:.8,v?1:.8),alphaTest:.42,alphaToCoverage:v,vertexColors:!0,roughness:v?M.rough:M.rough+.08,metalness:0,envMapIntensity:(v?.22:.15)*(x==="holly"?.9:1),side:yh,emissive:v?new rt("#3a2a08"):new rt("#000000"),emissiveIntensity:v?.35:0}),S=this.barkTexture(v),D=new ee({vertexColors:!0,map:S,normalMap:S.userData.normal,normalScale:new ut(1.2,1.2),roughness:.95,metalness:0,envMapIntensity:.2}),H=[],O=(U,$)=>{let z={y:U,f:$,leaf:{p:[],n:[],c:[],uv:[],i:[]},bark:{p:[],n:[],c:[],uv:[],i:[]},bulbs:[],berries:[]};return H.push(z),z},N=new w(0,1,0),j=new rt,k=new w,nt=new w,st=new w,it=new w,Q=(U,$,z,J,P,I,Y,q)=>{let tt=U.leaf;nt.copy(z).normalize(),k.copy(J).normalize().multiplyScalar(I/2),st.copy(nt).multiplyScalar(P),it.crossVectors(k,nt).normalize(),it.dot(q)<0&&it.negate(),it.multiplyScalar(.35).add(q).normalize();let ot=U.y;for(let pt of[0,1]){let xt=tt.p.length/3,ft=[[$.x-k.x,$.y-k.y-ot,$.z-k.z,0,0],[$.x+k.x,$.y+k.y-ot,$.z+k.z,1,0],[$.x+k.x+st.x,$.y+k.y+st.y-ot,$.z+k.z+st.z,1,1],[$.x-k.x+st.x,$.y-k.y+st.y-ot,$.z-k.z+st.z,0,1]];for(let Pt of ft)tt.p.push(Pt[0],Pt[1],Pt[2]),tt.uv.push(Pt[3],Pt[4]),tt.n.push(it.x,it.y,it.z),tt.c.push(Y.r,Y.g,Y.b);pt?tt.i.push(xt,xt+2,xt+1,xt,xt+3,xt+2):tt.i.push(xt,xt+1,xt+2,xt,xt+2,xt+3)}},ht=v?10:6,dt=(U,$,z,J,P,I)=>{let Y=U.bark;nt.subVectors(z,$);let q=nt.length();if(q<1e-4)return;nt.divideScalar(q),k.set(0,1,0),Math.abs(nt.y)>.9&&k.set(1,0,0),st.crossVectors(nt,k).normalize(),k.crossVectors(st,nt).normalize();let tt=Y.p.length/3,ot=ht+1,pt=Math.max(1,Math.round(J/(.08*m))),xt=($.y+$.x*.7+$.z*.3)/(.9*m);for(let ft=0;ft<2;ft++){let Pt=ft?z:$,Lt=ft?P:J;for(let Bt=0;Bt<=ht;Bt++){let gt=Bt/ht*_t,wt=Math.cos(gt),Nt=Math.sin(gt),Ht=k.x*wt+st.x*Nt,Mt=k.y*wt+st.y*Nt,bt=k.z*wt+st.z*Nt;Y.p.push(Pt.x+Ht*Lt,Pt.y+Mt*Lt-U.y,Pt.z+bt*Lt),Y.n.push(Ht,Mt,bt),Y.c.push(I.r,I.g,I.b),Y.uv.push(Bt/ht*pt,xt+(ft?q/(.9*m):0))}}for(let ft=0;ft<ht;ft++)Y.i.push(tt+ft,tt+ot+ft,tt+ft+1,tt+ft+1,tt+ot+ft,tt+ot+ft+1)},et=(U,$,z,J)=>(j.copy(c).lerp(h,.2+.6*$+(Math.random()-.5)*.3),j.multiplyScalar(.55+.45*(1-U)+Math.random()*.1),$>.88&&Math.random()<.6&&j.lerp(u,.5),J&&j.lerp(l.clone().multiplyScalar(.62),.85),j.clone()),ct=(U,$,z,J,P,I)=>{let Y=new w,q=new w,tt=new w,ot=Math.max(4,Math.round(J/(_*m))),pt=I?.05:M.droop*(1-P)+.12*P,xt=pt+M.tipUp,ft=new w(Math.cos(z),0,Math.sin(z)),Pt=new w(-Math.sin(z),0,Math.cos(z));Y.copy($);let Lt=J/ot,Bt=(I?.018:.045)*m*(.6+.6*(1-P));for(let gt=0;gt<ot;gt++){let wt=(gt+.5)/ot,Nt=pt+(xt-pt)*wt*wt+(Math.random()-.5)*.08;tt.copy(ft).multiplyScalar(Math.cos(Nt)).addScaledVector(N,Math.sin(Nt)),q.copy(Y).addScaledVector(tt,Lt/Math.cos(Nt*.6));let Ht=Bt*(1-gt/ot*.85),Mt=Bt*(1-(gt+1)/ot*.85);wt<.85&&dt(U,Y,q,Ht,Mt,p);let bt=1-wt,Xt=ft.clone().multiplyScalar(.75).addScaledVector(N,.65).normalize();if(!I&&wt>.1&&wt<.9)for(let W of[-1,1]){if(Math.random()<1-(1-(v?.08:.3))*Math.min(1,M.side))continue;let fe=z+W*(.75+Math.random()*.25),zn=Math.min(.7*m,J*(.18+.3*bt))*(.75+Math.random()*.4);ct(U,q,fe,zn,P,1)}let ne=I?v&&Math.random()<.7?2:1:v?4:2;for(let W=0;W<ne;W++){let fe=W%2?1:-1,zn=W>=2?(Math.random()-.5)*(W===3?1.1:.3):(I?.35:.55)*fe+(Math.random()-.5)*.4,Jt=tt.clone().applyAxisAngle(N,zn);Jt.y+=M.flat?Math.random()*.06:W===2?.35+Math.random()*.2:W===3?-.1+Math.random()*.15:.12+Math.random()*.12,Jt.normalize();let vn=new w().crossVectors(N,Jt).normalize(),Xe=(Math.random()-.5)*M.roll;vn.applyAxisAngle(Jt,Xe);let sn=(I?.4:.48)/.48*M.size*m*(.75+.35*bt)*(1-P*.35)*(.85+Math.random()*.3)*(W===3?.8:1),Jn=e.modelSnow&&Math.abs(Xe)<.45&&Math.random()<.75-P*.2,Vn=I?.35:Math.max(0,.6-wt);Q(U,q,Jt,vn,sn,sn*M.asp,et(Vn,I?wt*.8:wt,P,Jn),Xt),M.berries&&!I&&W===0&&Math.random()<(v?.22:.14)&&U.berries.push(q.x,q.y-U.y+.02*m,q.z)}Y.copy(q)}if(!I){let gt=tt.clone();gt.y+=.1,gt.normalize();let wt=new w().crossVectors(N,gt).normalize(),Nt=.5/.48*M.size*m*(1-P*.3);if(M.tuft)for(let Ht=0;Ht<(v?6:4);Ht++){let Mt=Ht/(v?6:4)*_t,bt=gt.clone().addScaledVector(Pt,Math.cos(Mt)*.55).addScaledVector(N,.25+Math.sin(Mt)*.45).normalize(),Xt=new w().crossVectors(N,bt).normalize().applyAxisAngle(bt,Mt);Q(U,Y,bt,Xt,Nt*.85,Nt*.85*M.asp,et(.1,.9,P,e.modelSnow&&Ht===1),ft.clone().addScaledVector(N,.5).normalize())}if(Q(U,Y,gt,wt,Nt,Nt*M.asp,et(0,1,P,e.modelSnow&&Math.random()<.5),ft.clone().addScaledVector(N,.5).normalize()),Math.random()<(v?.8:.45)&&U.bulbs.push(Y.x*.9,Y.y-U.y-.06*m,Y.z*.9),v&&J>1.2*m&&Math.random()<.6){let Ht=.55+Math.random()*.2;U.bulbs.push(Y.x*Ht,Y.y-U.y-.1*m,Y.z*Ht)}if(v&&P<.8&&Math.random()<.13){let Ht=Y.clone().addScaledVector(ft,-.12*m);Ht.y-=.03*m;let Mt=5,bt=.3*m*(.8+Math.random()*.4),Xt=[.25,.75,1,.85,.5,.15];for(let ne=0;ne<Mt;ne++){let W=Ht.clone(),fe=Ht.clone();W.y-=bt*ne/Mt,fe.y-=bt*(ne+1)/Mt,dt(U,W,fe,.075*m*Xt[ne],.075*m*Xt[ne+1],ne%2?f:g)}}}},mt=O(r,0),yt=r+n*.93,vt=r-1.05,C=10;for(let U=0;U<C;U++){let $=new w(0,vt+(yt-vt)*U/C,0),z=new w(0,vt+(yt-vt)*(U+1)/C,0);dt(mt,$,z,.17*m*(1-U/C*.85),.17*m*(1-(U+1)/C*.85),d)}let A=Math.max(7,Math.round((e.layers*2.4+n*.4)*M.whorl)),V=Math.random()*_t;for(let U=0;U<A;U++){let $=.02+.9*Math.pow(U/A,.92),z=r+$*n,J=O(z,$),P=this.firEnvelope($),I=Math.round((5+3*(1-$)+Math.random())*(v?1.2:1));V+=2.39996;for(let Y=0;Y<I;Y++){let q=V+Y/I*_t+(Math.random()-.5)*.35,tt=P*(.8+Math.random()*.15);ct(J,new w(0,z,0),q,tt,$,0)}if(U<A-2){let Y=$+.45/A,q=r+Y*n,tt=Math.round(3+2*(1-$));for(let ot=0;ot<tt;ot++){let pt=Math.random()*_t;ct(J,new w(0,q,0),pt,this.firEnvelope(Y)*(.55+Math.random()*.2),Y,0)}}}let G=O(r+n*.93,.97);for(let U=0;U<6;U++){let $=r+n*(.9+U*.017);for(let z=0;z<3;z++){let J=Math.random()*_t,P=new w(Math.cos(J)*.5,1,Math.sin(J)*.5).normalize(),I=new w(-Math.sin(J),0,Math.cos(J));Q(G,new w(0,$,0),P,I,.4*m,.26*m,et(.2,.8,.95,e.modelSnow&&z===0),P)}}let L=(U,$,z)=>{if(!U.i.length)return null;let J=new $t;return J.setAttribute("position",new Dt(U.p,3)),J.setAttribute("normal",new Dt(U.n,3)),J.setAttribute("color",new Dt(U.c,3)),z&&J.setAttribute("uv",new Dt(U.uv,2)),J.setIndex(U.i),new Et(J,$.clone())},B=0;for(let U of H){let $=new ce;$.position.y=U.y,$.userData.f=U.f;let z=L(U.leaf,T,!0),J=L(U.bark,D,!0);z&&($.add(z),B+=U.leaf.i.length/12),J&&$.add(J),U.bulbs.length&&$.add(this.makeBulbs(U.bulbs)),U.berries.length&&$.add(this.makeBerries(U.berries,m,v)),t.add($),this.modelLayers.push($)}this.modelStats={cards:B,tiers:H.length},T.dispose(),D.dispose();let E=new Et(new Ge(i*.5,i*.72,.14,48),new ee({color:new rt(e.orn1).multiplyScalar(.8),roughness:.6,metalness:.1})),F=new ce;F.position.y=r-1,F.userData.f=0,F.add(E),t.add(F),this.modelLayers.push(F)}needleTexture(){if(this._needleTex)return this._needleTex;let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let i=0;i<2600;i++){let r=Math.random()*256,o=Math.random()*256,a=6+Math.random()*12,l=Math.PI/2+(Math.random()-.5)*1.1,c=90+Math.random()*130;e.strokeStyle=`rgba(${c},${c},${c},${.35+Math.random()*.5})`,e.lineWidth=1+Math.random()*1.2,e.beginPath(),e.moveTo(r,o),e.lineTo(r+Math.cos(l)*a,o+Math.sin(l)*a),e.stroke()}let n=new be(t);return n.wrapS=n.wrapT=li,n.repeat.set(6,1.5),n.anisotropy=4,this._needleTex=n,n}buildModel(){if(this.model&&(this.group.remove(this.model),this.model.traverse(m=>{m.geometry?.dispose(),m.material&&m.material!==this._modelMat&&m.material.dispose()}),this.model=null),this.bulbMats=[],!this.isModel)return;let t=this.cfg,e=t.treeStyle==="lowpoly",n=new ce;if(this.modelLayers=[],!e){this.buildFir(n),this.model=n,this.group.add(n);return}let i=new rt(t.foliageA),r=new rt(t.foliageB),o=new rt("#f4f8ff"),a=new ee({vertexColors:!0,roughness:e?.8:.92,metalness:0,flatShading:e,side:pn,envMapIntensity:.28,map:e?null:this.needleTexture(),bumpMap:e?null:this.needleTexture(),bumpScale:1.2});this.modelLayers=[];let{L:l}=this.modelLayer(0),c=e?9:64,h=e?2:6,u=e?9:11+Math.round(this.R),d=new rt;for(let m=0;m<l;m++){let{f0:v,f1:x,rb:y,rt:M}=this.modelLayer(m),_=(x-v)*this.H,b=m===l-1,T=b?0:.45,S=_*(1+T)+_*.18,D=b?0:Math.max(.02,M+(M-y)*T),H=new Ge(D,y,S,c,h,!0),O=H.attributes.position,N=new Float32Array(O.count*3),j=Math.random()*_t,k=Array.from({length:c},()=>Math.random());for(let it=0;it<O.count;it++){let Q=it%(c+1),ht=Math.floor(it/(c+1)),dt=ht/h,et=Q%c/c*_t,ct=O.getX(it),mt=O.getY(it),yt=O.getZ(it),vt=Math.pow(Math.max(0,Math.sin(et*u/2+j)),e?1:3),C=dt*dt,A=1+C*(.16*vt-.04+(e?(k[Q%c]-.5)*.25:(k[Q%c]-.5)*.06));if(ct*=A,yt*=A,mt-=C*_*.22*vt,e&&ht>0&&ht<h&&(ct*=1+(k[(Q+3)%c]-.5)*.18,yt*=1+(k[(Q+3)%c]-.5)*.18),O.setXYZ(it,ct,mt,yt),d.copy(i).lerp(r,Math.min(1,dt*.45+vt*C*.3)).multiplyScalar(.56),t.modelSnow){let V=Math.max(0,(1-dt)*.9-.15)*(.6+.4*Math.sin(et*5+j))+(dt>.8?vt*.5:0);d.lerp(o.clone().multiplyScalar(.8),Math.min(.92,V*1.3))}N[it*3]=d.r,N[it*3+1]=d.g,N[it*3+2]=d.b}H.setAttribute("color",new Yt(N,3)),H.computeVertexNormals();let nt=new Et(H,a.clone()),st=this.baseY+v*this.H-_*.18;nt.position.y=st+S/2,nt.userData.f=(v+x)/2,n.add(nt),this.modelLayers.push(nt)}let p=1.2,f=new Et(new Ge(this.R*.07,this.R*.1,p+this.H*.3,e?7:20),new ee({color:"#5a3a22",roughness:.9,flatShading:e,transparent:!0}));f.position.y=this.baseY-p/2+this.H*.15,f.userData.f=0,n.add(f),this.modelLayers.push(f);let g=new Et(new Ge(this.R*.55,this.R*.78,.18,e?10:48),new ee({color:t.orn1,roughness:.6,metalness:.1,flatShading:e,transparent:!0}));g.position.y=this.baseY-p+.09,g.userData.f=0,n.add(g),this.modelLayers.push(g),this._modelMat=a,this.model=n,this.group.add(n)}updateModel(){if(this.model)for(let t of this.modelLayers){let e=t.userData.f,n=this.introKind?this.introShrink?.88*e+.06:.5:.15+.6*e,r=1-this.ease(n);t.scale.set(Math.max(.001,r),Math.max(.001,Math.pow(r,.6)),Math.max(.001,r));let o=Math.min(1,r*1.4);for(let a of t.isGroup?t.children:[t]){if(a.userData.bulb){a.material.uniforms.uOpacity.value=o,a.material.uniforms.uTime.value=this.time;continue}a.material.opacity=o,a.material.transparent=o<.999}t.visible=r>.01}}ease(t){return ss(de((this.mix-t*this.spread)/(1-this.spread)))}morphTo(t,e,n,i,r){if(this.introKind){let f=this.ease(i);return t.lerpVectors(e,n,f),f}let o=this.styleIdx||0,a=this.dir||1,l=de((e.y-this.baseY)/this.H),c=i;o===1?c=r*.25:o===2?c=1-l*.92-r*.08:o===3?c=l*.9+r*.1:o===4&&(c=r);let h=de((this.mix-c*this.spread)/(1-this.spread)),u=ss(h),d=Math.sin(u*Math.PI);switch(o){case 1:{let f=a>0?1-Math.pow(1-h,3):Math.pow(h,3);t.lerpVectors(e,n,f);break}case 2:{let f=Math.hypot(e.x,e.z),g=Math.hypot(n.x,n.z),m=Math.atan2(e.z,e.x),x=Math.atan2(n.z,n.x)-m+Math.PI;x=x-_t*Math.floor(x/_t)-Math.PI+_t*a;let y=m+x*u,M=f+(g-f)*u+d*(.4+r*.5);t.set(Math.cos(y)*M,e.y+(n.y-e.y)*u+d*.6,Math.sin(y)*M);break}case 3:t.lerpVectors(e,n,u),t.y+=d*Math.sin(l*12+r*2)*.9,t.x*=1+d*.2,t.z*=1+d*.2;break;case 4:{let f=this._v2.lerpVectors(e,n,.5);f.y+=9+r*8;let g=1-u;t.set(g*g*e.x+2*g*u*f.x+u*u*n.x,g*g*e.y+2*g*u*f.y+u*u*n.y,g*g*e.z+2*g*u*f.z+u*u*n.z);break}default:{let f=(1.6+r*2.4)*(this.particleMat.uniforms.uSwirl.value??1),g=Math.cos(-f),m=Math.sin(-f);t.set(e.x+(g*n.x-m*n.z-e.x)*u,e.y+(n.y-e.y)*u,e.z+(m*n.x+g*n.z-e.z)*u);let v=Math.cos(f*u),x=Math.sin(f*u),y=t.x,M=t.z;t.x=v*y-x*M,t.z=x*y+v*M,t.y+=d*(.15+r*.5)*(this.particleMat.uniforms.uLift.value??1)}}let p=d*d*.9;if(p>.001){let f=t.x*.32+r*6,g=t.y*.32+this.time*.15,m=t.z*.32+r*3;t.x+=(Math.cos(g)*Math.cos(m)+Math.sin(f)*Math.sin(g))*p,t.y+=(Math.cos(m)*Math.cos(f)+Math.sin(g)*Math.sin(m))*p,t.z+=(Math.cos(f)*Math.cos(g)+Math.sin(m)*Math.sin(f))*p}return u}morphFx(t){this.cfg.introSfx!==!1&&!this.introKind&&Bn(.9,t<0,.25);let e=new rt(this.cfg.star||"#ffd27a"),n=()=>{let o=new Et(new Ws(.86,1,96),new Ae({color:e,transparent:!0,opacity:0,blending:Se,depthWrite:!1,side:pn}));return o.rotation.x=-Math.PI/2,this.group.add(o),o},i=o=>{this.group.remove(o),o.geometry.dispose(),o.material.dispose()},r=1/Math.max(.1,.55*this.cfg.morphSpeed);if(t>0){this.bloomKick=this.cfg.morphStyle==="burst"?1.2:.8;let o=11*this.cfg.scatterRange;[0,.12].forEach((a,l)=>{let c=n();c.position.y=this.baseY+this.H*.4,this.tween(.9+a+l*.2,h=>{let u=de((h*(.9+a+l*.2)-a)/(.9+l*.2)),d=1-Math.pow(1-u,3);c.scale.setScalar(.5+d*o*(1.1-l*.25)),c.material.opacity=u>0?(1-u)*(.75-l*.3):0}).then(()=>i(c))})}else{let o=n();this.tween(r*1.15,a=>{let l=de(a*1.08);o.position.y=this.baseY+l*this.H,o.scale.setScalar(this.radiusAt(l)*1.12+.15),o.material.opacity=Math.sin(a*Math.PI)*.8}).then(()=>{i(o),this.starKick=this.time,this.bloomKick=.6})}}beginIntro(t){this._bursts=null;let e=this.points.geometry,n=e.attributes.position.array,i=e.attributes.aScatter.array,r=e.attributes.aOrder.array,o=e.attributes.aRand.array,a=o.length,l=new w,c=this.baseY+this.H+.45+((this.cfg.topperSize||1)-1)*.5,h=this.introLayout(t,c);for(let d=0;d<a;d++){let p=de((n[d*3+1]-this.baseY)/this.H),f=h(l,p,o[d],d,n[d*3],n[d*3+2]);i[d*3]=l.x,i[d*3+1]=l.y,i[d*3+2]=l.z,r[d]=f}e.attributes.aScatter.needsUpdate=!0,e.attributes.aOrder.needsUpdate=!0;let u=new w;for(let d of[...this.ballData,...this.giftData]){let p=de((d.tree.y-this.baseY)/this.H);d.scSaved=d.scSaved||d.sc,d.order=h(u,p,d.rand,0,d.tree.x,d.tree.z),d.sc=u.clone()}this.photos.forEach(d=>{let p=de((d.treePos.y-this.baseY)/this.H);d.scSaved=d.scSaved||d.scPos,d.order=Math.min(1,h(u,p,d.rand,0,d.treePos.x,d.treePos.z)+.15),d.scPos=u.clone()}),this.introKind=t,this.introShrink=["comet","grow","heart","trail","fireworks","vortex","ribbon"].includes(t)||t in na,this.spread={comet:.8,grow:.85,countdown:.45,heart:.55,nebula:.5,trail:.82,fireworks:.5,vortex:.72,ribbon:.9}[t]??(t in na?{rose:.6,snow:.6}[t]??.8:.5),this.particleMat.uniforms.uSwirl.value={comet:2.2,grow:1.6,trail:2,vortex:3.6,fireworks:1.2,ribbon:.4}[t]??(t in na?{sakura:1.6,rose:1.2,lily:2,maple:3.6,snow:.4}[t]:1),this.particleMat.uniforms.uFade.value=["trail","fireworks","ribbon"].includes(t)||t in na?0:1,this.focusIdx=-1,this.state="intro",this.mix=1,this.mixTarget=1,this.mixSpeed=null}introLayout(t,e){switch(t){case"comet":{let i=new w(-26,-16,14);return(r,o,a)=>(r.set(i.x+Wt()*2.5,i.y+Wt()*2.5,i.z+Wt()*2.5),de(.88*o+.12*a))}case"grow":return(i,r,o)=>(i.set(Wt()*.15,e+Wt()*.15,Wt()*.15),de(.9*r+.1*o));case"countdown":return(i,r,o)=>(i.set((Math.random()-.5)*50,(Math.random()-.5)*30,(Math.random()-.5)*24),o);case"heart":return(i,r,o)=>{let a=Math.random()*_t,l=Math.pow(Math.random(),.4),c=6.6/17,h=16*Math.pow(Math.sin(a),3),u=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return i.set(h*c*l,u*c*l+1.2,Wt()*.8*(1.1-l*.6)),i.applyAxisAngle(new w(0,1,0),-this.group.rotation.y),o};case"ribbon":return(i,r,o)=>{let a=Math.PI/2+r*3.3*_t+(o-.5)*.5,l=this.radiusAt(Math.min(r,.98))*1.15+.3;return i.set(Math.cos(a)*l+Wt()*.15,this.baseY-.2+r*(this.H+.5)+Wt()*.15,Math.sin(a)*l+Wt()*.15),de(.92*(1-r)+.08*o)};case"trail":return(i,r,o)=>{let a=Math.random()*_t,l=this.R*1.8*Math.sqrt(Math.random())+.2;return i.set(Math.cos(a)*l,this.baseY-.25+Wt()*.12*(1+l*.1),Math.sin(a)*l),de(.88*(1-r)+.12*o)};case"fireworks":{let i=this.burstCenters();return(r,o,a,l)=>{let c=i[(l||Math.floor(Math.random()*997))%i.length],h=Math.random()*2-1,u=Math.random()*_t,d=Math.sqrt(1-h*h),p=.4+Math.pow(Math.random(),.6)*3.2;return r.set(c.x+Math.cos(u)*d*p,c.y+h*p,c.z+Math.sin(u)*d*p),a}}case"vortex":{let r=new w(1,0,0);return(o,a,l,c)=>{let h=(c||0)%4,u=11*Math.pow(Math.random(),.75)+.6,d=h*_t/4+u*.5+Wt()*.28;return o.set(Math.cos(d)*u,Wt()*.25*(1.3-u/11),Math.sin(d)*u),o.applyAxisAngle(r,.75),o.y+=this.baseY+this.H*.55,de(.82*(u/11)+.18*l)}}default:if(t in na){let i=this.baseY,r=this.H;if(t==="sakura"){let o=-this.group.rotation.y,a=new w(0,1,0);return(l,c,h)=>(l.set(-6-Math.random()*14,i+r*(.1+Math.random()*.9),-1.5-Math.random()*6).applyAxisAngle(a,o),de(.85*(1-c)+.15*h))}return t==="rose"?this.introLayout("heart",e):t==="lily"?(o,a,l)=>{let c=Math.random()*_t,h=Math.random()*.8;return o.set(Math.cos(c)*h,i-.3+Math.random()*.4,Math.sin(c)*h),de(.9*(1-a)+.1*l)}:t==="snow"?(o,a,l)=>(o.set((Math.random()-.5)*30,i+Math.random()*(r+6),(Math.random()-.5)*18),l):(o,a,l)=>{let c=Math.random(),h=Math.random()*_t,u=1+c*6.5+Math.random();return o.set(Math.cos(h)*u,i+c*(r+2),Math.sin(h)*u),de(.85*c+.15*l)}}return(i,r,o,a)=>(this.scatterPoint(i,a,1),i.multiplyScalar(1.1),o)}}petalTexture(t){if(this._petalTex=this._petalTex||{},this._petalTex[t])return this._petalTex[t];let e=256,n=document.createElement("canvas");n.width=n.height=e;let i=n.getContext("2d");i.translate(e/2,e/2);let r=(a,l=0,c=e*.5,h=0)=>{let u=i.createRadialGradient(0,h,l,0,h,c);a.forEach(([d,p])=>u.addColorStop(d,p)),i.fillStyle=u,i.fill()};if(t==="sakura"){i.beginPath(),i.moveTo(0,e*.46),i.bezierCurveTo(-e*.42,e*.2,-e*.36,-e*.36,-e*.08,-e*.44),i.lineTo(0,-e*.34),i.lineTo(e*.08,-e*.44),i.bezierCurveTo(e*.36,-e*.36,e*.42,e*.2,0,e*.46),i.closePath(),r([[0,"#fff6fa"],[.45,"#ffc4de"],[1,"#ff7fb6"]],0,e*.5,e*.4),i.strokeStyle="rgba(255,120,170,0.35)",i.lineWidth=2;for(let a=-2;a<=2;a++)i.beginPath(),i.moveTo(0,e*.42),i.quadraticCurveTo(a*e*.06,0,a*e*.09,-e*.3),i.stroke()}else if(t==="rose"){i.beginPath(),i.moveTo(0,e*.46),i.bezierCurveTo(-e*.5,e*.24,-e*.5,-e*.42,0,-e*.42),i.bezierCurveTo(e*.5,-e*.42,e*.5,e*.24,0,e*.46),i.closePath(),r([[0,"#ff6f8f"],[.55,"#e0163f"],[1,"#7a0420"]],0,e*.52,e*.2),i.globalCompositeOperation="source-atop";let a=i.createLinearGradient(-e*.3,-e*.3,e*.2,e*.2);a.addColorStop(0,"rgba(255,255,255,0.28)"),a.addColorStop(.5,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(-e/2,-e/2,e,e)}else if(t==="lily"){i.beginPath(),i.moveTo(0,e*.48),i.bezierCurveTo(-e*.24,e*.2,-e*.2,-e*.25,0,-e*.48),i.bezierCurveTo(e*.2,-e*.25,e*.24,e*.2,0,e*.48),i.closePath();let a=i.createLinearGradient(0,e*.48,0,-e*.48);a.addColorStop(0,"#d9f0a8"),a.addColorStop(.3,"#fffbe9"),a.addColorStop(1,"#ffffff"),i.fillStyle=a,i.fill(),i.strokeStyle="rgba(200,170,120,0.45)",i.lineWidth=2,i.beginPath(),i.moveTo(0,e*.45),i.lineTo(0,-e*.42),i.stroke(),i.fillStyle="rgba(210,90,90,0.55)";for(let l=0;l<14;l++)i.beginPath(),i.arc((Math.random()-.5)*e*.16,e*.05+Math.random()*e*.25,1.6+Math.random()*1.6,0,_t),i.fill()}else if(t==="maple"){let a=[],l=[[90,.48],[55,.22],[35,.44],[10,.2],[-15,.3],[-30,.12],[-60,.1]];for(let[c,h]of l)a.push([Math.cos(c*Math.PI/180)*h,-Math.sin(c*Math.PI/180)*h]);i.beginPath(),i.moveTo(0,-e*.48);for(let[c,h]of a)i.lineTo(c*e,h*e);i.lineTo(e*.03,e*.1),i.lineTo(e*.02,e*.46),i.lineTo(-e*.02,e*.46),i.lineTo(-e*.03,e*.1);for(let[c,h]of a.slice().reverse())i.lineTo(-c*e,h*e);i.closePath(),r([[0,"#ffd04a"],[.45,"#ff7a22"],[1,"#c4231b"]],0,e*.5,0),i.strokeStyle="rgba(120,30,10,0.5)",i.lineWidth=2;for(let c of[90,35,-15,145,195])i.beginPath(),i.moveTo(0,e*.1),i.lineTo(Math.cos(c*Math.PI/180)*e*.38,-Math.sin(c*Math.PI/180)*e*.38+e*.05),i.stroke()}else{i.strokeStyle="#ffffff",i.lineCap="round",i.shadowColor="#bfe6ff",i.shadowBlur=14;for(let a=0;a<6;a++){i.save(),i.rotate(a*Math.PI/3),i.lineWidth=9,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e*.44),i.stroke(),i.lineWidth=6;for(let[l,c]of[[.18,.12],[.3,.09]])i.beginPath(),i.moveTo(0,-e*l),i.lineTo(-e*c,-e*(l+c)),i.moveTo(0,-e*l),i.lineTo(e*c,-e*(l+c)),i.stroke();i.restore()}}let o=new be(n);return o.colorSpace=pe,o.anisotropy=4,this._petalTex[t]=o}petalStorm(t,e,n=2.3){let r=this.cfg.quality==="high"?900:480,o=Math.round(r*.22),a=this.petalTexture(t),l=t==="snow",c=new Ve(1,1,6,2);if(!l){let it=c.attributes.position;for(let Q=0;Q<it.count;Q++){let ht=it.getX(Q);it.setZ(Q,-.22*ht*ht+(t==="rose"?.08*it.getY(Q)*it.getY(Q):0))}c.computeVertexNormals()}let h=()=>new Ae({map:a,transparent:!0,alphaTest:.04,side:pn,depthWrite:!1,color:new rt().setScalar(l?.8:t==="lily"?.6:1)}),u=new un(c,h(),r),d=new un(c,h(),o);u.frustumCulled=d.frustumCulled=!1,this.group.add(u),this.group.add(d);let p=this.points.geometry.attributes.position,f=this.points.geometry.attributes.aOrder,g={snow:.7,sakura:.75,rose:1,lily:.82,maple:.9}[t]||.75,m=this.H,v=this.baseY,x=-this.group.rotation.y,y=new w(0,1,0),M=it=>{let Q=Math.floor(Math.random()*p.count),ht=new w().fromBufferAttribute(p,Q);if(it){let et=Math.random()*_t,ct=this.R*(1.3+Math.random()*1.8);ht.set(Math.cos(et)*ct,v+Math.random()*m*1.2,Math.sin(et)*ct)}let dt={T:ht,order:it?Math.random()*.6:f.getX(Q),u:Math.random(),u2:Math.random(),u3:Math.random(),turns:{sakura:.8,rose:1.2,lily:1,maple:2.2,snow:.08}[t]*(.7+Math.random()*.6),dir:Math.random()>.5?1:-1,sp:1.5+Math.random()*3,ph:Math.random()*10,s:g*(.7+Math.random()*.6),g:null};if(t==="rose"){let et=Math.random()*_t,ct=Math.pow(Math.random(),.35),mt=7.2/17;dt.heart=new w(16*Math.pow(Math.sin(et),3)*mt*ct,(13*Math.cos(et)-5*Math.cos(2*et)-2*Math.cos(3*et)-Math.cos(4*et))*mt*ct+v+m*.55,(Math.random()-.5)*1.2).applyAxisAngle(new w(0,1,0),x);let yt=Math.random()*_t,vt=(Math.random()-.5)*2;dt.from=new w(Math.cos(yt)*18,v+m*.5+vt*9,Math.sin(yt)*18)}return dt},_=Array.from({length:r},()=>M(!1)),b=Array.from({length:o},()=>M(!0)),T=(it,Q,ht)=>{switch(t){case"sakura":{let dt=-26-Q.u*18+ht*(7+Q.u2*3);return it.set(dt,v+m*(.15+Q.u3*.9)+Math.sin(dt*.35+Q.ph)*1.2,-1.5-Q.u2*6+Math.cos(dt*.25+Q.ph)*1.2).applyAxisAngle(y,x)}case"rose":{let dt=ss(de((ht-Q.u*.6)/1.8));it.lerpVectors(Q.from,Q.heart,dt);let et=1+.06*Math.pow(Math.max(0,Math.sin(ht*5.5)),6)*dt,ct=v+m*.55;return it.x*=et,it.z*=et,it.y=ct+(it.y-ct)*et,it}case"lily":{let dt=Q.u*n*.9,et=Math.max(0,ht-dt),ct=Math.min(m*1.1,et*(2.6+Q.u2*1.6)),mt=Q.ph+et*2.2*Q.dir,yt=.3+ct*.3+Q.u3*.6+Math.max(0,et-1.4)*.9;return it.set(Math.cos(mt)*yt,v-.3+ct,Math.sin(mt)*yt)}case"maple":{let dt=Math.max(0,1-ht/1.4),et=v+Q.u*(m+2),ct=1+(et-v)/(m+2)*6.5+Q.u2*1.2,mt=Q.ph+ht*(1.4+ht*.5)*(2.2/Math.sqrt(ct));return it.set(Math.cos(mt)*ct,et+dt*dt*12,Math.sin(mt)*ct)}default:{let dt=Math.min(ht,n);return it.set((Q.u-.5)*30+Math.sin(dt*.7+Q.ph)*.6,v+m+6-Q.u2*(m+9)-dt*(.8+Q.u3*.8),(Q.u3-.5)*18+Math.cos(dt*.6+Q.ph)*.6)}}},S=new zt,D=new ge,H=new w,O=new w,N=new w;this._petalE=this._petalE||new Pe;let j=(it,Q,ht,dt,et,ct)=>{if(T(N,ht,et),dt<=0)O.copy(N);else{let C=Math.atan2(N.z,N.x),A=Math.hypot(N.x,N.z);if(ht.g===null){let L=Math.atan2(ht.T.z,ht.T.x);ht.g=C+(((L-C)*ht.dir%_t+_t)%_t+ht.turns*_t)*ht.dir}let V=C+(ht.g-C)*dt,G=A+(Math.hypot(ht.T.x,ht.T.z)-A)*dt;O.set(Math.cos(V)*G,N.y+(ht.T.y-N.y)*dt,Math.sin(V)*G)}let mt=this.time*ht.sp*.55+ht.ph,yt=l?.4+Math.sin(mt*.3)*.3:Math.sin(mt)*1.15,vt=l?0:Math.cos(mt*1.37)*.75;D.setFromEuler(this._petalE.set(yt,this.time*(l?.3:.6)*ht.dir+ht.ph,vt)),l||(O.x+=Math.sin(yt)*.18*(1-dt),O.z+=Math.sin(vt)*.18*(1-dt)),H.setScalar(ht.s*ct),it.setMatrixAt(Q,S.compose(O,D,H))},k=0,nt=this.time,st=(it,Q=!1)=>{let ht=Math.min(.05,this.time-nt);nt=this.time,k+=ht;for(let dt=0;dt<r&&!Q;dt++){let et=_[dt],ct=this.introKind?1-this.ease(et.order):1,mt=Math.min(1,k/.8);t==="lily"&&(mt=de((k-et.u*n*.9)/.3)),j(u,dt,et,ct,k,mt*(ct>.82?Math.max(0,1-(ct-.82)/.18):1))}for(let dt=0;dt<o;dt++){let et=b[dt],ct=this.introKind?(1-this.ease(et.order))*.9:.9;j(d,dt,et,ct,k,t==="lily"?de((k-et.u*n*.9)/.3):Math.min(1,k/.8)),Q&&(d.getMatrixAt(dt,S),S.decompose(O,D,H),O.y-=(k-e)*.5,O.x+=Math.sin(this.time+et.ph)*.2,d.setMatrixAt(dt,S.compose(O,D,H)))}u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0};this.tween(e,it=>st(it)).then(()=>(this.group.remove(u),u.material.dispose(),this.tween(3.2,it=>{st(1,!0),d.material.opacity=1-it}))).then(()=>{this.group.remove(d),d.material.dispose(),c.dispose()}),this.cfg.introSfx!==!1&&(Bn(Math.min(3,e*.6),!1,.35),Ni(e*.8,14,.03))}burstCenters(){if(!this._bursts){let t=this.H,e=this.baseY;this._bursts=[new w(-this.R*1.5,e+t*.75,-1.5),new w(this.R*1.6,e+t*.95,-2.5),new w(-this.R*.4,e+t*1.25,1),new w(this.R*.7,e+t*.45,2),new w(-this.R*1.1,e+t*.3,1.8)]}return this._bursts}glowTexture(){if(this._glowTex)return this._glowTex;let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.55)"),n.addColorStop(.45,"rgba(255,255,255,0.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),this._glowTex=new be(t)}makeOrb(t,e=1.6){let n=new rt(t),i=(o,a,l)=>{let c=new Li(new hi({map:this.glowTexture(),color:o,opacity:l,blending:Se,depthWrite:!1,transparent:!0}));return c.scale.setScalar(a),c},r=new ce;return r.add(i(n,e*2.4,.55),i(n,e,1),i(new rt("#ffffff"),e*.35,1)),this.group.add(r),r.dispose=()=>{this.group.remove(r),r.children.forEach(o=>o.material.dispose())},r}sparkAt(t,e,n,i){let r=this.group.localToWorld(this._v2.copy(t));this.firework(r.x,r.y,r.z,e,n,i)}lightTrail(t,e,n=!1){this.cfg.introSfx!==!1&&(Bn(Math.min(2.5,t*.6),!0,.3),Ni(t,10,.03));let i=new rt(e),r=this.makeOrb(i,1.3),o=360,a=3.3,l=Math.PI/2,c=new w(this.R*2.6,this.baseY-1.2,this.R*3.2),h=(m,v)=>{if(n&&(m=.12+m*.88),m<.12){let _=m/.12,b=1-Math.pow(1-_,2),T=this.radiusAt(0)*1.15+.3;return v.set(c.x+(Math.cos(l)*T-c.x)*b,c.y+(this.baseY-.2-c.y)*b+Math.sin(_*Math.PI)*1.2,c.z+(Math.sin(l)*T-c.z)*b)}let x=(m-.12)/.88,y=this.radiusAt(Math.min(x,.98))*1.15+.3,M=l+x*a*_t;return v.set(Math.cos(M)*y,this.baseY-.2+x*(this.H+.5),Math.sin(M)*y)},u=new Float32Array(o*3),d=new w;for(let m=0;m<o;m++)h(m/(o-1),d),u.set([d.x,d.y,d.z],m*3);let p=new $t;p.setAttribute("position",new Yt(u,3)),p.setDrawRange(0,0);let f=new co(p,new Hr({color:i,transparent:!0,opacity:.9,blending:Se,depthWrite:!1}));this.group.add(f);let g=0;return this.tween(t,m=>{let v=m<.5?2*m*m:1-Math.pow(-2*m+2,2)/2;h(v,r.position),r.children[0].scale.setScalar(3.1*(1+Math.sin(this.time*18)*.08)),p.setDrawRange(0,Math.floor(v*o)),this.time-g>.016&&(g=this.time,this.sparkAt(r.position,i,5,.35))}).then(()=>{this.sparkAt(r.position,i,n?260:520,n?4:6),this.sparkAt(r.position,"#ffffff",n?60:160,3.5),this.bloomKick=n?.4:1.3,r.dispose(),this.tween(1.4,m=>{f.material.opacity=.9*(1-m)}).then(()=>{this.group.remove(f),p.dispose(),f.material.dispose()})})}rocket(t,e,n=.85){this.cfg.introSfx!==!1&&xp(n);let i=new rt(e),r=this.makeOrb(i,.55),o=new w(t.x*.6,this.baseY-2.5,t.z*.6+1.5),a=0;return this.tween(n,l=>{let c=1-Math.pow(1-l,2.2);r.position.lerpVectors(o,t,c),r.position.x+=Math.sin(l*9)*.08*(1-l),this.time-a>.016&&(a=this.time,this.sparkAt(r.position,"#ffd9a0",3,.5))}).then(()=>{r.dispose(),this.sparkAt(t,i,460,6.5),this.sparkAt(t,"#ffffff",120,3),this.bloomKick=Math.max(this.bloomKick||0,.5)})}fadeInParticles(t=.8){let e=this.particleMat.uniforms.uFade,n=e.value;return this.tween(t,i=>{e.value=n+(1-n)*i})}release(t){this.mixTarget=0,this.mixSpeed=1/Math.max(.3,t)}endIntro(){if(!this.introKind)return;let t=this.points.geometry;t.attributes.aScatter.array.set(this.scatterBase),t.attributes.aOrder.array.set(t.attributes.aRand.array),t.attributes.aScatter.needsUpdate=!0,t.attributes.aOrder.needsUpdate=!0;for(let e of[...this.ballData,...this.giftData])e.scSaved&&(e.sc=e.scSaved),delete e.scSaved,delete e.order;this.photos.forEach(e=>{e.scSaved&&(e.scPos=e.scSaved),delete e.scSaved,delete e.order}),this.introKind=null,this.introShrink=!1,this.spread=Bo,this.mixSpeed=null,this.particleMat.uniforms.uSwirl.value=1,this.particleMat.uniforms.uFade.value=1,this.mix=0,this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0,this.group.visible=!0}tween(t,e){return new Promise(n=>this.fx.push({t:0,dur:t,fn:e,done:n}))}starFlare(t){if(!this.star)return;let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d"),i=n.createRadialGradient(128,128,0,128,128,128);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.08,"rgba(255,255,255,.8)"),i.addColorStop(.3,"rgba(255,255,255,.15)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.globalCompositeOperation="lighter";for(let a=0;a<8;a++){n.save(),n.translate(128,128),n.rotate(a*Math.PI/4+(a%2?.2:0));let l=a%2?70:125,c=n.createLinearGradient(0,0,l,0);c.addColorStop(0,"rgba(255,255,255,.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.beginPath(),n.moveTo(0,-3),n.lineTo(l,0),n.lineTo(0,3),n.fill(),n.restore()}let r=new be(e),o=new Li(new hi({map:r,color:new rt(t||this.cfg.star),blending:Se,depthWrite:!1,transparent:!0}));return this.star.getWorldPosition(o.position),this.scene.add(o),this.bloomKick=Math.max(this.bloomKick||0,.5),this.tween(2.2,a=>{let l=a<.15?a/.15:1;o.scale.setScalar((2+14*Math.sin(Math.min(1,a*1.6)*Math.PI/2))*(1-.6*a)),o.material.opacity=l*(1-a)*1.2,o.material.rotation=a*.6,this.star.getWorldPosition(o.position)}).then(()=>{this.scene.remove(o),r.dispose(),o.material.dispose()})}starPop(){return this.cfg.introSfx!==!1&&setTimeout(()=>Fo(),250),this.starAppear=0,this.tween(.9,t=>{this.starAppear=t>=1?1:1+(1.7+1)*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)})}dropStar(t=1.3){return this.starAppear=1,this.tween(t,e=>{this.starDrop=22*Math.pow(1-e,2.2)})}buildFx(){let t=new ue({uniforms:{uOpacity:{value:0},uColor:{value:new rt(this.cfg.ribbon)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv;
        void main(){ float d = abs(length(vUv - 0.5) * 2.0 - 0.92); float a = smoothstep(0.08, 0.0, d) + 0.25 * smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * 1.6, a * uOpacity); }`,transparent:!0,depthWrite:!1,blending:Se,side:pn});this.ring=new Et(new Ve(2,2),t),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.group.add(this.ring);let e=4e3;this.fw={n:e,next:0,pos:new Float32Array(e*3),vel:new Float32Array(e*3),col:new Float32Array(e*3),life:new Float32Array(e),max:new Float32Array(e)};let n=new $t;n.setAttribute("position",new Yt(this.fw.pos,3).setUsage(Ys)),n.setAttribute("color",new Yt(this.fw.col,3).setUsage(Ys)),n.setAttribute("aLife",new Yt(this.fw.life,1).setUsage(Ys)),this.fwMat=new ue({uniforms:{uPR:{value:1}},vertexShader:`attribute float aLife; attribute vec3 color; uniform float uPR; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (aLife > 0.0 ? 1.0 : 0.0) * uPR * (70.0 / -mv.z) * (0.4 + aLife); vC = color; vA = clamp(aLife * 1.4, 0.0, 1.0); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        gl_FragColor = vec4(vC * (0.6 + 1.4 * pow(1.0 - d * 2.0, 3.0)), smoothstep(0.5, 0.0, d) * vA); }`,transparent:!0,depthWrite:!1,blending:Se}),this.fwPoints=new Un(n,this.fwMat),this.fwPoints.frustumCulled=!1,this.scene.add(this.fwPoints),this.fwActive=0,this.scene.add(this.camera),this.auroraMat=new ue({uniforms:{uTime:{value:0},uA:{value:new rt(this.cfg.auroraColor||"#38f2b0")},uB:{value:new rt("#b04cff")},uOpacity:{value:0},uAspect:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uOpacity, uAspect; uniform vec3 uA, uB; varying vec2 vUv;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return v; }
        // \u4E00\u5C42\u6781\u5149\u5E18\uFF1A\u4E0B\u6CBF\u4EAE\u800C\u9510\u5229\uFF0C\u5F80\u4E0A\u62D6\u51FA\u957F\u957F\u7684\u5149\u67F1\uFF0C\u5E18\u5B50\u672C\u8EAB\u5DE6\u53F3\u6298\u53E0\u3001\u6162\u6162\u98D8\u52A8
        vec3 curtain(vec2 uv, float t, float seed, float base, float tall, out float alpha){
          float x = uv.x * uAspect;
          float fold = fbm(vec2(x * 0.55 + seed, t * 0.035 + seed)) - 0.5;
          float xw = x + fold * 1.6;
          float edge = base + 0.16 * (fbm(vec2(xw * 0.7 - t * 0.02, seed * 3.1)) - 0.5) + 0.05 * sin(xw * 1.7 + t * 0.12 + seed);
          float h = uv.y - edge;
          float lower = smoothstep(-0.012, 0.006, h);
          float body = exp(-max(h, 0.0) / tall);
          // \u7AD6\u76F4\u7684\u5149\u675F\u7EB9\u7406\uFF0C\u968F\u65F6\u95F4\u8F7B\u8F7B\u95EA\u70C1\u3001\u5DE6\u53F3\u6D41\u52A8
          float rays = fbm(vec2(xw * 26.0 + t * 0.25, h * 1.2 - t * 0.15 + seed));
          rays = 0.25 + 0.95 * pow(rays, 1.6);
          float shimmer = 0.75 + 0.25 * sin(xw * 9.0 - t * 1.3 + seed * 5.0);
          float strength = smoothstep(0.25, 0.65, fbm(vec2(xw * 0.35 + t * 0.02, seed + 9.0)));   // \u6709\u7684\u5730\u65B9\u4EAE\u3001\u6709\u7684\u5730\u65B9\u65AD\u5F00
          alpha = lower * body * rays * shimmer * strength;
          float topMix = clamp(h / (tall * 2.4), 0.0, 1.0);
          vec3 col = mix(uA * 1.15, uB, smoothstep(0.15, 0.9, topMix));
          col += vec3(0.45, 0.55, 0.5) * exp(-max(h, 0.0) * 90.0) * 0.6;            // \u4E0B\u6CBF\u4E00\u6761\u53D1\u767D\u7684\u4EAE\u8FB9
          return col;
        }
        void main(){
          float t = uTime;
          vec2 uv = vUv;
          float a1, a2, a3;
          vec3 c1 = curtain(uv, t, 1.3, 0.56, 0.10, a1);
          vec3 c2 = curtain(uv, t * 0.8, 7.7, 0.66, 0.07, a2);
          vec3 c3 = curtain(uv, t * 1.15, 13.9, 0.48, 0.13, a3);
          vec3 col = c1 * a1 + c2 * a2 * 0.65 + c3 * a3 * 0.45;
          float a = a1 + a2 * 0.65 + a3 * 0.45;
          // \u5929\u7A7A\u91CC\u4E00\u5C42\u5F88\u6DE1\u7684\u8F89\u5149
          float glow = smoothstep(0.35, 0.75, uv.y) * smoothstep(1.0, 0.7, uv.y) * 0.08 * fbm(vec2(uv.x * uAspect * 1.5 + t * 0.01, 3.0));
          col += uA * glow; a += glow;
          float fade = smoothstep(0.0, 0.12, uv.x) * smoothstep(1.0, 0.88, uv.x) * smoothstep(0.3, 0.46, uv.y);
          float breathe = 0.85 + 0.15 * sin(t * 0.25);
          a = clamp(a * fade * breathe * uOpacity, 0.0, 1.0);
          gl_FragColor = vec4(col * fade * breathe * uOpacity * 0.85, a);
        }`,transparent:!0,depthWrite:!1,blending:Se}),this.aurora=new Et(new Ve(1,1),this.auroraMat),this.aurora.position.z=-150,this.aurora.renderOrder=-1,this.camera.add(this.aurora)}sweepRing(){return this.ring.visible=!0,this.ring.material.uniforms.uColor.value.set(this.cfg.ribbon),this.tween(2.2,t=>{let e=Math.min(1,t*1.25),n=this.baseY+e*this.H*.82,i=this.envelopeAt(e*.82)+.6+Math.max(0,t-.8)*30;this.ring.position.y=n,this.ring.scale.setScalar(i),this.ring.material.uniforms.uOpacity.value=Math.sin(Math.PI*Math.min(1,t*1.05))*.9,t>=1&&(this.ring.visible=!1)})}firework(t,e,n,i,r=260,o=null){this.cfg.introSfx!==!1&&r>=150&&vp(r/300);let a=this.fw,l=new rt(i||["#ffd36b","#ff5a7a","#7fd8ff","#b48cff","#9dff9a","#ffffff"][Math.floor(Math.random()*6)]),c=new rt("#ffffff"),h=o??5+Math.random()*3;for(let u=0;u<r;u++){let d=a.next;a.next=(a.next+1)%a.n;let p=Math.random()*2-1,f=Math.random()*_t,g=Math.sqrt(1-p*p),m=h*(.75+Math.random()*.25);a.pos[d*3]=t,a.pos[d*3+1]=e,a.pos[d*3+2]=n,a.vel[d*3]=Math.cos(f)*g*m,a.vel[d*3+1]=p*m,a.vel[d*3+2]=Math.sin(f)*g*m;let v=Math.random()<.2?c:l;a.col[d*3]=v.r,a.col[d*3+1]=v.g,a.col[d*3+2]=v.b,a.max[d]=a.life[d]=1.2+Math.random()*.8}this.fwActive=3}fireworksShow(t=5,e=.35){let n=9+this.R;for(let i=0;i<t;i++)setTimeout(()=>this.firework((Math.random()-.5)*n*2,2+Math.random()*5,-4-Math.random()*6),i*e*1e3)}updateFx(t){for(let i=this.fx.length-1;i>=0;i--){let r=this.fx[i];r.t+=t/r.dur;let o=Math.min(1,r.t);r.fn(o),o>=1&&(this.fx.splice(i,1),r.done())}if(this.fwActive>0){let i=this.fw,r=Math.pow(.35,t),o=0;for(let l=0;l<i.n;l++)i.life[l]<=0||(o++,i.life[l]-=t*.8,i.life[l]<0&&(i.life[l]=0),i.vel[l*3]*=r,i.vel[l*3+1]=i.vel[l*3+1]*r-2.2*t,i.vel[l*3+2]*=r,i.pos[l*3]+=i.vel[l*3]*t,i.pos[l*3+1]+=i.vel[l*3+1]*t,i.pos[l*3+2]+=i.vel[l*3+2]*t);let a=this.fwPoints.geometry.attributes;a.position.needsUpdate=a.aLife.needsUpdate=a.color.needsUpdate=!0,o||(this.fwActive-=t)}let e=this.cfg.showAurora,n=this.auroraMat.uniforms.uOpacity;if(n.value+=((e?1:0)-n.value)*Math.min(1,t*1.5),this.aurora.visible=n.value>.01,this.aurora.visible){this.auroraMat.uniforms.uTime.value=this.time,this.auroraMat.uniforms.uA.value.set(this.cfg.auroraColor||"#38f2b0");let i=2*150*Math.tan(Kn.degToRad(this.camera.fov/2));this.aurora.scale.set(i*this.camera.aspect*1.3,i,1),this.auroraMat.uniforms.uAspect.value=Math.max(.8,this.camera.aspect*1.3)*1.6}}applyColors(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar()}setQuality(){let t=Math.min(window.devicePixelRatio||1,window.__recPR||fg[this.cfg.quality]||1.5);this.pr=t,this.renderer.setPixelRatio(t),this.composer.setPixelRatio(t);let e=this.cfg.quality==="high"&&this.renderer.capabilities.isWebGL2?4:0;for(let n of[this.composer.renderTarget1,this.composer.renderTarget2])n.samples!==e&&(n.samples=e,n.dispose());this.particleMat.uniforms.uPR.value=t,this.snowMat.uniforms.uPR.value=t,this.starfieldMat.uniforms.uPR.value=t,this.fwMat&&(this.fwMat.uniforms.uPR.value=t),this.resize()}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;if(this.width=t,this.height=e,!this.pr){this.setQuality();return}this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloom.resolution.set(t/2,e/2),this.camera.aspect=t/e,this.applyShift()}setShift(t,e=0,n=1){this.shiftTarget=t,this.shiftYTarget=e,this.zoomMulTarget=n}applyShift(){let t=this.shift||0,e=this.shiftY||0;Math.abs(t)<.5&&Math.abs(e)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(this.width,this.height,t,e,this.width,this.height),this.camera.updateProjectionMatrix()}snapshot(){return this.composer.render(),this.canvas.toDataURL("image/png")}};var bg={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2},Bh=s=>{let t=s.match(/^([A-G])(#?)(\d)$/),e=bg[t[1]]+(t[2]?1:0)+(parseInt(t[3],10)-4)*12;return 440*Math.pow(2,e/12)},Ap="E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 G5:1 G5:1 F5:1 D5:1 C5:4".split(" ").map(s=>{let[t,e]=s.split(":");return[t,parseFloat(e)]}),Rp=["C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","C3","G3","D3","G3","C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","G3","G3","C3","C3"],Vo=class{constructor(t={}){this.opts=t,this.ducked=!1,this.playing=!1,this.volume=.5,this.source="builtin",this.audioEl=new Audio,this.audioEl.loop=!0,this.customURL=null}ensureCtx(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;this.ctx=this.opts.ctx||new t,this.master=this.ctx.createGain(),this.master.gain.value=this.gainValue();let e=this.ctx.createDelay();e.delayTime.value=.28;let n=this.ctx.createGain();n.gain.value=.28;let i=this.ctx.createGain();i.gain.value=.35;for(let r of this.opts.outputs||[this.ctx.destination])this.master.connect(r),i.connect(r);this.master.connect(e),e.connect(n),n.connect(e),e.connect(i)}return this.ctx}setCustom(t){this.customURL&&URL.revokeObjectURL(this.customURL),this.customURL=t?URL.createObjectURL(t):null,this.audioEl.src=this.customURL||""}gainValue(){return this.volume*.5*(this.ducked?.18:1)}elVolume(){return Math.min(1,this.volume*(this.ducked?.18:1))}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.05),this.audioEl.volume=this.elVolume()}duck(t){this.ducked=t,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.25);let e=this.audioEl.volume,n=this.elVolume(),i=0;clearInterval(this._duckT),this._duckT=setInterval(()=>{i++,this.audioEl.volume=e+(n-e)*Math.min(1,i/8),i>=8&&clearInterval(this._duckT)},40)}setSource(t){let e=this.playing;e&&this.stop(),this.source=t,e&&this.play()}play(){if(this.playing)return;if(this.playing=!0,this.source==="custom"&&this.customURL){this.audioEl.volume=this.elVolume(),this.audioEl.play().catch(()=>{this.playing=!1});return}let t=this.ensureCtx();t.state==="suspended"&&t.resume(),this.beat=.36,this.noteIdx=0,this.nextTime=t.currentTime+.1,this.beatPos=0,this.timer=setInterval(()=>this.schedule(),50),this.schedule()}stop(){this.playing=!1,clearInterval(this.timer),this.audioEl.pause()}toggle(){return this.playing?this.stop():this.play(),this.playing}schedule(){let t=this.ctx;for(;this.nextTime<t.currentTime+.4;){let[e,n]=Ap[this.noteIdx];this.pluck(Bh(e),this.nextTime,.5,1.6),this.pluck(Bh(e)*2,this.nextTime,.08,.8);let i=this.beatPos,r=this.beatPos+n;for(let o=Math.ceil(i/2)*2;o<r;o+=2){let a=o/2%Rp.length;this.pluck(Bh(Rp[a]),this.nextTime+(o-i)*this.beat,.22,1.2,"triangle")}this.beatPos=r,this.nextTime+=n*this.beat,this.noteIdx++,this.noteIdx>=Ap.length&&(this.noteIdx=0,this.beatPos=0,this.nextTime+=this.beat*2)}}pluck(t,e,n,i,r="sine"){let o=this.ctx,a=o.createOscillator(),l=o.createOscillator(),c=o.createGain();a.type=r,a.frequency.value=t,l.type="sine",l.frequency.value=t*3.01;let h=o.createGain();h.gain.value=.12,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(n,e+.005),c.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(c),l.connect(h),h.connect(c),c.connect(this.master),a.start(e),l.start(e),a.stop(e+i+.05),l.stop(e+i+.05)}};var Go=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600,nn={classic:{name:"\u7ECF\u5178\u7EA2\u7EFF",foliageA:"#0b6b34",foliageB:"#2fd16a",sparkle:"#fff1c2",ribbon:"#ffd36b",orn1:"#e3262f",orn2:"#ffc93c",orn3:"#f4f4f4",star:"#ffd75e",bg:"#04070d",textColor:"#ffe3a1"},gold:{name:"\u9999\u69DF\u91D1",foliageA:"#8a5a12",foliageB:"#ffd27a",sparkle:"#fff6e0",ribbon:"#fff3cf",orn1:"#ffcc33",orn2:"#fff1c1",orn3:"#c9c9c9",star:"#fff0a8",bg:"#080502",textColor:"#ffe9b8"},ice:{name:"\u51B0\u96EA\u84DD",foliageA:"#1f5fd0",foliageB:"#8fdcff",sparkle:"#ffffff",ribbon:"#d4f2ff",orn1:"#ffffff",orn2:"#9ad7ff",orn3:"#c3b5ff",star:"#e9f8ff",bg:"#02050d",textColor:"#dff4ff"},sakura:{name:"\u6A31\u82B1\u7C89",foliageA:"#e0457f",foliageB:"#ffc0da",sparkle:"#fff5fa",ribbon:"#ffe3ef",orn1:"#ff3d7f",orn2:"#fff0f6",orn3:"#ffd36b",star:"#ffe1ef",bg:"#0d0308",textColor:"#ffd6e7"},aurora:{name:"\u6781\u5149",foliageA:"#0fbf92",foliageB:"#7a5cff",sparkle:"#d0fff3",ribbon:"#ff8bd9",orn1:"#7a5cff",orn2:"#19e6b0",orn3:"#ffffff",star:"#c4fff2",bg:"#020711",textColor:"#c9fff0"},midnight:{name:"\u5348\u591C\u7D2B\u91D1",foliageA:"#4a22b8",foliageB:"#b48cff",sparkle:"#ffe7a6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#b48cff",orn3:"#ffffff",star:"#ffd36b",bg:"#05020d",textColor:"#ffe2a0"},ruby:{name:"\u9152\u7EA2\u4E1D\u7ED2",foliageA:"#6e0f24",foliageB:"#ff5c7a",sparkle:"#ffe8d6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#ff6b81",orn3:"#fff4e6",star:"#ffd36b",bg:"#0a0205",textColor:"#ffd9c2"},mint:{name:"\u8584\u8377\u5976\u6CB9",foliageA:"#0f8a6e",foliageB:"#a6f5d6",sparkle:"#fffbe8",ribbon:"#fff1c9",orn1:"#ff8fa3",orn2:"#fff6dc",orn3:"#7fe0c0",star:"#fff3c4",bg:"#020907",textColor:"#d8fff0"},silver:{name:"\u661F\u7A7A\u94F6",foliageA:"#6a7486",foliageB:"#eef3fb",sparkle:"#ffffff",ribbon:"#cfd8e6",orn1:"#ffffff",orn2:"#aeb8c8",orn3:"#8ec9ff",star:"#ffffff",bg:"#03050a",textColor:"#eef3ff"},sunset:{name:"\u843D\u65E5\u6A59",foliageA:"#b8430f",foliageB:"#ffb347",sparkle:"#fff0d6",ribbon:"#ff7a59",orn1:"#ff5e3a",orn2:"#ffd36b",orn3:"#fff1e0",star:"#ffc46b",bg:"#0b0402",textColor:"#ffd9b0"},ocean:{name:"\u6DF1\u6D77",foliageA:"#06708e",foliageB:"#46eee6",sparkle:"#e6fffd",ribbon:"#7fd9ff",orn1:"#46eee6",orn2:"#ffffff",orn3:"#3a86ff",star:"#c8fbff",bg:"#010509",textColor:"#cffaff"},blackgold:{name:"\u9ED1\u91D1",foliageA:"#2a2418",foliageB:"#8a7338",sparkle:"#ffe3a1",ribbon:"#e0b23c",orn1:"#e0b23c",orn2:"#f6dc8f",orn3:"#fff4d6",star:"#ffd36b",bg:"#030303",textColor:"#f3d27a"},candy:{name:"\u7CD6\u679C\u5F69\u8679",foliageA:"#ff4f9a",foliageB:"#59d2ff",sparkle:"#fffde8",ribbon:"#ffe066",orn1:"#ffe066",orn2:"#7cff9b",orn3:"#b388ff",star:"#fff2a8",bg:"#07030a",textColor:"#ffe6f6"}},Wo={none:"\u65E0",tree:"\u805A\u5408\u6210\u6811",scatter:"\u6563\u5F00\u661F\u4E91",toggle:"\u6811 / \u661F\u4E91 \u5207\u6362",focus:"\u6293\u53D6\u7167\u7247 / \u4E0B\u4E00\u5F20",next:"\u4E0B\u4E00\u5F20\u7167\u7247",prev:"\u4E0A\u4E00\u5F20\u7167\u7247",flip:"\u7167\u7247\u7FFB\u9762",theme:"\u5207\u6362\u4E3B\u9898",music:"\u64AD\u653E / \u6682\u505C\u97F3\u4E50",shot:"\u622A\u56FE\u4FDD\u5B58",fireworks:"\u653E\u70DF\u82B1"};var ia={fist:{icon:"\u270A",name:"\u63E1\u62F3"},open:{icon:"\u{1F590}",name:"\u5F20\u5F00\u624B\u638C"},pinch:{icon:"\u{1F90F}",name:"\u634F\u5408"},victory:{icon:"\u270C\uFE0F",name:"\u526A\u5200\u624B"},point:{icon:"\u261D\uFE0F",name:"\u98DF\u6307"},thumb:{icon:"\u{1F44D}",name:"\u70B9\u8D5E"}},Oi={theme:"classic",...wg(nn.classic),themePool:[],treeStyle:"cone",modelSnow:!1,particles:Go?16e3:26e3,height:10,width:4,layers:6,spiralTurns:6,ornaments:Go?110:160,ornamentSize:1,giftRatio:.2,showRibbon:!0,ribbonStyle:"light",flowerDeco:"none",flowerCount:22,flowerSize:1,showStar:!0,topper:"star",topperSize:1,topperSpin:"sway",showBaseRing:!0,scatterShape:"nebula",scatterText:"",morphStyle:"swirl",scatterRange:1,morphSpeed:1,bloom:.9,twinkle:.7,particleSize:1,snow:Go?900:1600,snowSpeed:1,snowSize:0,autoRotate:.25,quality:Go?"medium":"high",showStarfield:!0,photoSize:1,frameStyle:"polaroid",showCaptions:!0,photoCount:12,showText:!0,title:"Merry Christmas",subtitle:"\u613F\u4F60\u88AB\u6E29\u67D4\u4E0E\u661F\u5149\u73AF\u7ED5",font:"great-vibes",textPos:"top",showPreview:!0,sensitivity:1,handRotate:1,waveSpin:1,gFist:"tree",gOpen:"scatter",gPinch:"focus",gVictory:"next",gPoint:"flip",gThumb:"theme",intro:"comet",introSpeed:1,titleAnim:!0,showAurora:!1,auroraColor:"#38f2b0",introCode:!0,introCamera:"auto",introSfx:!0,sfxVolume:.8,giftEnabled:!0,exportGestures:!0,selfPhotos:"",passcode:"",passHint:"",wmOn:!0,wmName:"\u767D\u6E7E",wmXhs:!0,wmDy:!0,wmPos:"tl",freeMode:!1,freeMade:!1,giftTaps:3,giftColor:"#c8102e",giftRibbon:"#ffd36b",toName:"",fromName:"",message:"",letterStyle:"envelope",letterTitle:"\u5723\u8BDE\u5FEB\u4E50",letterButton:"\u6536\u4E0B\u8FD9\u4EFD\u5FC3\u610F",baseGifts:!0,baseGiftCount:7,basePlatform:!0,ground:"platform",giftPattern:"stars",giftShape:"cube",counterOn:!1,counterLabel:"\u6211\u4EEC\u5728\u4E00\u8D77\u5DF2\u7ECF",counterDate:"",counterTime:"",counterStyle:"full",counterUnit:"\u5929",eggStar:!0,eggStarText:"",eggBells:!0,eggNotes:!1,notes:[],eggWish:!0,eggWishReply:"",eggFortune:!0,fortunes:"",fortuneStampOn:!0,fortuneStamps:"",eggHearts:!0,eggCoupon:!1,eggTone:"love",eggFunny:!1,couponTitle:"",coupons:"",eggScratch:!1,scratchTitle:"\u5723\u8BDE\u522E\u522E\u4E50",scratchText:"",scratchTip:"\u622A\u56FE\u53D1\u7ED9 ta \u5151\u5956\u5427 \u{1F4F8}",eggQuiz:!1,quiz:[],quizGate:!1,quizReward:"",eggWords:!1,words:"",wordsDensity:1,eggShake:!1,shakeText:"\u5723\u8BDE\u5FEB\u4E50\uFF01\u793C\u7269\u96E8\u6765\u5566 \u{1F381}",unlockOn:!1,unlockDate:"",unlockTime:"00:00",unlockText:"\u5723\u8BDE\u793C\u7269\u8FD8\u5728\u8DEF\u4E0A\uFF0C\u5230\u65F6\u95F4\u624D\u80FD\u62C6\u5F00\u54E6",musicOn:!1,musicVolume:.5,musicSource:"builtin"};function wg(s){let{name:t,...e}=s;return e}var kh={star:"\u661F\u661F",sparkle:"\u95EA\u661F",heart:"\u7231\u5FC3",snowflake:"\u96EA\u82B1",moon:"\u6708\u4EAE",crown:"\u7687\u51A0",bell:"\u94C3\u94DB",bow:"\u8774\u8776\u7ED3",gem:"\u94BB\u77F3"},or={love:{name:"\u604B\u4EBA",couponTitle:"\u604B\u7231\u5151\u6362\u5238",pop:"\u2665",coupons:["\u62B1\u62B1\u5238","\u4EB2\u4EB2\u5238","\u966A\u4F60\u770B\u7535\u5F71\u5238","\u8BF7\u4F60\u5403\u5927\u9910\u5238","\u4E0D\u8BB8\u751F\u6C14\u5238","\u542C\u4F60\u7684\u5238","\u65E9\u9910\u9001\u5230\u5E8A\u8FB9\u5238","\u539F\u8C05\u6211\u4E00\u6B21\u5238","\u966A\u4F60\u901B\u8857\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u548C ta \u7684\u6BCF\u4E00\u5929\u90FD\u95EA\u95EA\u53D1\u5149 \u2728","\u4ECA\u5E74\u4E5F\u4F1A\u88AB ta \u504F\u7231","\u4E00\u8D77\u5403\u5F88\u591A\u5F88\u591A\u987F\u597D\u5403\u7684","\u60F3\u53BB\u7684\u5730\u65B9\uFF0C\u90FD\u6709\u4EBA\u966A","\u5435\u67B6\u4E0D\u8FC7\u591C\uFF0C\u62E5\u62B1\u4E0D\u6253\u70CA","\u5C81\u5C81\u5E74\u5E74\uFF0C\u671D\u671D\u66AE\u66AE","\u4F60\u7684\u624B\uFF0C\u4ECA\u5E74\u4E5F\u6709\u4EBA\u7275","\u7231\u4F60\u7684\u4EBA\u4E00\u76F4\u5728\u8EAB\u8FB9","\u4E00\u8D77\u770B\u4E0B\u4E00\u573A\u521D\u96EA \u2744\uFE0F","\u4F59\u751F\u8BF7\u591A\u6307\u6559"],funnyFortunes:["\u4ECA\u5E74\u7684\u996D ta \u4E70\u5355 \u{1F4B0}","\u5435\u67B6\u5FC5\u8D62\u7B7E\uFF08\u9650\u4E00\u6B21\uFF09","ta \u4ECA\u5E74\u4F1A\u53D8\u5F97\u66F4\u7C98\u4F60","\u94B1\u5305\u5F52\u4F60\u7BA1\uFF0Cta \u53EA\u7BA1\u7231\u4F60","\u6E38\u620F\u53EF\u4EE5\u6253\uFF0C\u4F46\u8981\u5148\u54C4\u4F60","\u4ECA\u5E74\u80D6\u4E86\u4E5F\u662F ta \u5582\u7684","\u6492\u5A07\u6210\u529F\u7387 100%","\u606D\u559C\u83B7\u5F97\u7EC8\u8EAB\u996D\u7968\u4E00\u5F20"],stamps:["\u5929\u751F\u4E00\u5BF9","\u60C5\u6BD4\u91D1\u575A","\u4E0A\u4E0A\u7B7E","\u6069\u7231\u7B7E","\u5927\u5409"],wishes:["\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}","\u4F60\u8BB8\u7684\u613F\uFF0C\u6211\u6765\u5E2E\u4F60\u5B9E\u73B0","\u613F\u671B\u6536\u5230\uFF0C\u4F59\u751F\u90FD\u966A\u4F60","\u6709\u6211\u5728\uFF0C\u613F\u671B\u90FD\u4F1A\u6210\u771F \u2661"],funnyWishes:["\u613F\u671B\u5DF2\u6536\u5230\uFF0C\u5956\u52B1\u4F60\u4E00\u4E2A\u4EB2\u4EB2","\u8BB8\u613F\u53EF\u4EE5\uFF0C\u5148\u53EB\u58F0\u8001\u516C/\u8001\u5A46\u542C\u542C","\u6536\u5230\uFF01\u4F46\u5148\u628A\u6211\u54C4\u5F00\u5FC3\u4E86\u518D\u8BF4"],starTexts:["\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728","\u4ECA\u5E74\u6700\u597D\u7684\u793C\u7269\uFF0C\u662F\u9047\u89C1\u4F60","\u60F3\u548C\u4F60\u8FC7\u5F88\u591A\u5F88\u591A\u4E2A\u5723\u8BDE\u8282","\u4F60\u7B11\u8D77\u6765\uFF0C\u6BD4\u661F\u661F\u8FD8\u597D\u770B"],notes:["\u7B2C\u4E00\u6B21\u89C1\u4F60\uFF0C\u6211\u5C31\u60F3\u597D\u4E86\u8981\u548C\u4F60\u8FC7\u5723\u8BDE","\u8C22\u8C22\u4F60\u51FA\u73B0\u5728\u6211\u7684\u751F\u6D3B\u91CC\uFF0C\u4EE5\u540E\u7684\u8DEF\u4E00\u8D77\u8D70","\u4E0D\u7BA1\u591A\u5FD9\uFF0C\u8BB0\u5F97\u4F60\u662F\u6211\u6700\u91CD\u8981\u7684\u4EBA","\u4E0B\u4E00\u4E2A\u51AC\u5929\uFF0C\u4E5F\u8981\u7275\u7740\u4F60\u7684\u624B","\u4F60\u4E0D\u7528\u5F88\u5389\u5BB3\uFF0C\u6709\u6211\u5BA0\u7740\u5C31\u597D"],funnyLetters:["\u606D\u559C\u4F60\u627E\u5230\u4E86\u9690\u85CF\u7684\u79D8\u5BC6\uFF1A\u6211\u8D85\u7231\u4F60\uFF0C\u5C31\u8FD9\u6837","\u4F60\u662F\u732A\uFF0C\u4F46\u662F\u662F\u6211\u7684\u732A \u{1F437}","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u4ECA\u5929\u4F60\u6700\u597D\u770B\uFF08\u6BCF\u5929\u90FD\u662F\uFF09"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u4E2A\u5927\u5927\u7684\u62E5\u62B1 \u{1F917}",quizPrize:"\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF0C\u5956\u52B1\u4E00\u4E2A\u4EB2\u4EB2 \u{1F618}",words:["\u5723\u8BDE\u5FEB\u4E50","\u60F3\u4F60\u4E86","\u4F60\u6700\u53EF\u7231","\u6C38\u8FDC\u7231\u4F60","\u65B0\u5E74\u5FEB\u4E50","\u6BD4\u5FC3 \u2661","\u6709\u4F60\u771F\u597D","\u62B1\u62B1","\u5E73\u5B89\u559C\u4E50","\u4E00\u76F4\u5728","Merry Christmas","\u4F60\u662F\u793C\u7269"],funnyCoupons:["\u6253\u6E38\u620F\u4E0D\u8BB8\u50AC\u5238","\u5269\u4E0B\u7684\u996D\u6211\u5403\u5238","\u5435\u67B6\u5148\u8BA4\u9519\u5238","\u67E5\u624B\u673A\u514D\u68C0\u5238","\u5916\u5356\u4F60\u70B9\u6211\u4ED8\u5238","\u7761\u61D2\u89C9\u4E0D\u53EB\u9192\u5238","\u5E2E\u4F60\u6324\u75D8\u75D8\u5238","\u966A\u4F60\u71AC\u591C\u8FFD\u5267\u5238"],funnyWords:["\u4F60\u662F\u732A \u{1F437}","\u672C\u5B9D\u5B9D\u997F\u4E86","\u4E0D\u8BB8\u770B\u522B\u4EBA","\u518D\u51F6\u6211\u5C31\u54ED","\u4F60\u6B20\u6211\u4E00\u4E2A\u4EB2\u4EB2","\u6211\u7684\u4EBA \u76D6\u7AE0 \u2705","\u4ECA\u5929\u4E5F\u60F3\u4F60\u4E00\u767E\u904D","\u7B28\u86CB\uFF0C\u5723\u8BDE\u5FEB\u4E50"]},friend:{name:"\u5144\u5F1F",couponTitle:"\u5144\u5F1F\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u8BF7\u4F60\u559D\u5976\u8336\u5238","\u706B\u9505\u6211\u4E70\u5355\u5238","\u5F00\u9ED1\u5E26\u98DE\u5238","\u6DF1\u591C\u966A\u804A\u5238","\u5E2E\u4F60\u6321\u9152\u5238","\u4EE3\u53D6\u5FEB\u9012\u5238","\u65E0\u6761\u4EF6\u7AD9\u4F60\u8FD9\u8FB9\u5238","\u8BF4\u8D70\u5C31\u8D70\u65C5\u884C\u5238","\u501F\u4F60\u80A9\u8180\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u65B0\u7684\u4E00\u5E74\uFF0C\u5144\u5F1F\u53D1\u5927\u8D22 \u{1F4B0}","\u60F3\u53BB\u7684\u5730\u65B9\uFF0C\u8BF4\u8D70\u5C31\u8D70","\u4E07\u4E8B\u987A\u610F\uFF0C\u4E8B\u4E1A\u9AD8\u5347","\u8EAB\u4F53\u500D\u68D2\uFF0C\u5403\u561B\u561B\u9999","\u597D\u8FD0\u5E38\u5728\uFF0C\u70E6\u607C\u8D70\u5F00","\u5144\u5F1F\u4E00\u573A\uFF0C\u4E00\u8DEF\u540C\u884C","\u4ECA\u5E74\u6240\u6709\u7684\u5C40\u90FD\u6709\u4F60","\u8003\u7684\u5168\u8FC7\uFF0C\u5E72\u7684\u5168\u6210","\u5347\u804C\u52A0\u85AA\uFF0C\u5E73\u6B65\u9752\u4E91","\u6C38\u8FDC\u5E74\u8F7B\uFF0C\u6C38\u8FDC\u70ED\u6CEA\u76C8\u7736"],funnyFortunes:["\u4ECA\u5E74\u7EC8\u4E8E\u8131\u5355\u4E86\uFF08\u5927\u6982\uFF09","\u6E38\u620F\u8FDE\u80DC\uFF0C\u4E0D\u518D\u5F53\u6DF7\u5B50","\u5934\u53D1\u4FDD\u4F4F\u4E86 \u{1F468}\u200D\u{1F9B2}","\u4ECA\u5E74\u8BF7\u5BA2\u7684\u90FD\u662F\u4F60","\u9152\u91CF +1\uFF0C\u725B\u76AE +10","\u8FD0\u6C14\u597D\u5230\u53EF\u4EE5\u53BB\u4E70\u5F69\u7968","\u4ECA\u5E74\u4E0D\u80CC\u9505\uFF08\u9664\u975E\u4F60\u771F\u83DC\uFF09","\u53EB\u58F0\u7238\u7238\uFF0C\u4FDD\u4F60\u4E00\u5E74\u987A"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u53D1\u8D22\u7B7E","\u5144\u5F1F\u7B7E","\u987A\u98CE\u987A\u6C34"],wishes:["\u5144\u5F1F\u7684\u613F\u671B\uFF0C\u6211\u5E2E\u4F60\u625B","\u613F\u671B\u6536\u5230\uFF0C\u795D\u4F60\u5FC3\u60F3\u4E8B\u6210","\u51B2\uFF01\u4F60\u7684\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0","\u6709\u5144\u5F1F\u5728\uFF0C\u6CA1\u6709\u8FC7\u4E0D\u53BB\u7684\u574E"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u8BB0\u5F97\u8BF7\u6211\u5403\u996D","\u8BB8\u613F\u53EF\u4EE5\uFF0C\u5148\u53EB\u58F0\u7238\u7238","\u5929\u4E0A\u7684\u661F\u661F\u8BF4\uFF1A\u5148\u628A\u6B20\u6211\u7684\u94B1\u8FD8\u4E86"],starTexts:["\u5144\u5F1F\uFF0C\u8BA4\u8BC6\u4F60\u662F\u6211\u7684\u798F\u6C14","\u8FD9\u4E48\u591A\u5E74\uFF0C\u6709\u4F60\u771F\u597D","\u4E0D\u7BA1\u8D70\u591A\u8FDC\uFF0C\u5144\u5F1F\u6C38\u8FDC\u5728","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E00\u8D77\u53D8\u5F97\u66F4\u597D"],notes:["\u8FD9\u4E9B\u5E74\u4E00\u8D77\u71AC\u8FC7\u7684\u591C\u3001\u559D\u8FC7\u7684\u9152\uFF0C\u6211\u90FD\u8BB0\u5F97","\u6709\u4E8B\u8BF4\u4E00\u58F0\uFF0C\u5144\u5F1F\u968F\u53EB\u968F\u5230","\u613F\u4F60\u6240\u6709\u7684\u52AA\u529B\u90FD\u6709\u56DE\u62A5\uFF0C\u6240\u6709\u7684\u68A6\u90FD\u80FD\u5B9E\u73B0","\u4E0B\u6B21\u89C1\u9762\uFF0C\u8001\u5730\u65B9\uFF0C\u6211\u8BF7"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u6211\u662F\u4F60\u7239","\u522B\u627E\u4E86\uFF0C\u8FD9\u5C01\u4FE1\u91CC\u6CA1\u6709\u94B1","\u5144\u5F1F\uFF0C\u4ECA\u5E74\u8BB0\u5F97\u8131\u5355\uFF0C\u6211\u7B49\u7740\u5403\u5E2D"],scratchPrize:"\u4E0B\u987F\u996D\u6211\u8BF7\uFF0C\u968F\u4FBF\u70B9 \u{1F356}",quizPrize:"\u4E0D\u6127\u662F\u6211\u5144\u5F1F\uFF0C\u61C2\u6211\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u597D\u5144\u5F1F\u4E00\u8F88\u5B50","\u53CB\u8C0A\u4E07\u5C81","\u65B0\u5E74\u66B4\u5BCC","\u51B2\u51B2\u51B2","\u6C38\u8FDC\u7AD9\u4F60\u8FD9\u8FB9","\u4E0B\u6B21\u706B\u9505\u8D70\u8D77","\u6709\u4F60\u771F\u597D","\u5E73\u5B89\u559C\u4E50","\u5929\u5929\u5F00\u5FC3","Merry Christmas","\u5E72\u676F \u{1F37B}"],funnyCoupons:["\u53EB\u7238\u7238\u514D\u5355\u5238","\u6E38\u620F\u80CC\u9505\u5238","\u9ED1\u5386\u53F2\u4FDD\u5BC6\u5238","\u5E2E\u4F60\u8FFD\u5973\u751F\u5238","\u5206\u624B\u966A\u559D\u5238","\u5439\u725B\u5E2E\u5706\u5238","\u501F\u94B1\u4E0D\u50AC\u5238","\u4E00\u8D77\u6328\u9A82\u5238"],funnyWords:["\u53EB\u7238\u7238","\u513F\u5B50\u5723\u8BDE\u5FEB\u4E50","\u4ECA\u5E74\u8131\u5355\u4E86\u5417","\u522B\u83DC\u4E86\u5144\u5F1F","\u4E0A\u53F7\uFF01","\u4F60\u7684\u5934\u53D1\u8FD8\u597D\u5417","\u6211\u6C38\u8FDC\u662F\u4F60\u7239","\u5BCC\u8D35\u4E86\u522B\u5FD8\u4E86\u6211"]},bestie:{name:"\u59D0\u59B9\xB7\u95FA\u871C",couponTitle:"\u95FA\u871C\u5151\u6362\u5238",pop:"\u2665\u2726",coupons:["\u966A\u4F60\u901B\u8857\u5238","\u4E0B\u5348\u8336\u6211\u8BF7\u5238","\u5E2E\u4F60\u62CD\u7F8E\u7167\u5238","\u6DF1\u591C\u6811\u6D1E\u5238","\u4E00\u8D77\u8FFD\u5267\u5238","\u966A\u4F60\u5410\u69FD\u5238","\u5403\u4E0D\u80D6\u751C\u54C1\u5238","\u5E2E\u4F60\u9009\u8863\u670D\u5238","\u59D0\u59B9\u65C5\u884C\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u59D0\u59B9\u4ECA\u5E74\u7F8E\u7FFB\u5168\u573A \u{1F484}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u94B1\u5305\u9F13\u9F13\uFF0C\u5FEB\u4E50\u591A\u591A","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u60F3\u8981\u7684\u90FD\u4F1A\u62E5\u6709","\u5403\u4E0D\u80D6\uFF0C\u7761\u5F97\u9999","\u4E00\u8D77\u53BB\u770B\u66F4\u5927\u7684\u4E16\u754C","\u597D\u8FD0\u548C\u6843\u82B1\u90FD\u6765\u627E\u4F60","\u6C38\u8FDC\u505A\u81EA\u5DF1\u7684\u5973\u4E3B\u89D2","\u59D0\u59B9\u4E00\u8D77\u53D8\u6210\u5BCC\u5A46"],funnyFortunes:["\u6843\u82B1\u6735\u6735\u5F00\uFF0C\u6E23\u7537\u5168\u8D70\u5F00","\u4ECA\u5E74\u51CF\u80A5\u6210\u529F\uFF08\u660E\u5929\u5F00\u59CB\uFF09","\u66B4\u5BCC\u7B7E\uFF1A\u94B1\u591A\u5230\u82B1\u4E0D\u5B8C","\u7D20\u989C\u4E5F\u662F\u5929\u82B1\u677F","\u5976\u8336\u559D\u4E0D\u80D6\u7B7E","\u4ECA\u5E74\u4E70\u4E70\u4E70\u90FD\u4E0D\u5FC3\u75BC","\u524D\u4EFB\u5168\u90FD\u8FC7\u5F97\u4E0D\u5982\u4F60","\u81EA\u62CD\u5F20\u5F20\u90FD\u662F\u795E\u56FE"],stamps:["\u4E0A\u4E0A\u7B7E","\u6843\u82B1\u7B7E","\u66B4\u5BCC\u7B7E","\u7F8E\u8C8C\u7B7E","\u5927\u5409"],wishes:["\u59D0\u59B9\u7684\u613F\u671B\uFF0C\u5B87\u5B99\u90FD\u542C\u89C1\u4E86 \u2728","\u613F\u671B\u6536\u5230\uFF0C\u4F60\u503C\u5F97\u6240\u6709\u7684\u597D","\u8BB8\u7684\u613F\u90FD\u4F1A\u5B9E\u73B0\uFF0C\u6211\u4FDD\u8BC1","\u59D0\u59B9\u966A\u4F60\u4E00\u8D77\u7B49\u5B83\u6210\u771F"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u66B4\u5BCC\u4E86\u5E26\u6211\u4E00\u4E2A","\u613F\u671B\u5DF2\u63A5\u6536\uFF0C\u6E23\u7537\u5DF2\u62C9\u9ED1","\u5B9E\u73B0\u4E86\u8BB0\u5F97\u8BF7\u6211\u559D\u5976\u8336"],starTexts:["\u59D0\u59B9\uFF0C\u9047\u89C1\u4F60\u771F\u597D \u2661","\u4F60\u6C38\u8FDC\u662F\u6211\u6700\u60F3\u5206\u4EAB\u4E00\u5207\u7684\u4EBA","\u6709\u4F60\u5728\uFF0C\u4EC0\u4E48\u90FD\u4E0D\u6015","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u4EEC\u90FD\u8981\u95EA\u95EA\u53D1\u5149"],notes:["\u8C22\u8C22\u4F60\u542C\u6211\u8BF4\u4E86\u90A3\u4E48\u591A\u5E9F\u8BDD\uFF0C\u8FD8\u966A\u6211\u54ED\u966A\u6211\u7B11","\u4E0D\u7BA1\u53D1\u751F\u4EC0\u4E48\uFF0C\u6211\u90FD\u7AD9\u4F60\u8FD9\u8FB9","\u613F\u4F60\u88AB\u8FD9\u4E2A\u4E16\u754C\u6E29\u67D4\u4EE5\u5F85","\u7B49\u6211\u4EEC\u90FD\u53D8\u6210\u5BCC\u5A46\uFF0C\u4E00\u8D77\u53BB\u73AF\u6E38\u4E16\u754C"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u4F60\u7684\u4E11\u7167\u6211\u8FD8\u5B58\u7740 \u{1F4F8}","\u7537\u4EBA\u4F1A\u53D8\u5FC3\uFF0C\u59D0\u59B9\u4E0D\u4F1A","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u4F60\u662F\u6211\u89C1\u8FC7\u6700\u53EF\u7231\u7684\u7B28\u86CB"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u676F\u5976\u8336 + \u4E00\u6B21\u901B\u8857 \u{1F9CB}",quizPrize:"\u4E0D\u6127\u662F\u6211\u7684\u597D\u59D0\u59B9\uFF0C\u6700\u61C2\u6211\u4E86 \u2661",words:["\u5723\u8BDE\u5FEB\u4E50","\u59D0\u59B9\u4E00\u751F\u63A8","\u6C38\u8FDC\u7F8E\u4E3D","\u65B0\u5E74\u66B4\u5BCC","\u6700\u7231\u4F60\u4E86\u5B9D","\u8D34\u8D34","\u4F60\u6700\u597D\u770B","\u6709\u4F60\u771F\u597D","\u5C81\u5C81\u5E73\u5B89","\u4E00\u8D77\u53D8\u8001","Merry Christmas","\u5E72\u676F \u{1F942}"],funnyCoupons:["\u4E11\u7167\u6C38\u4E0D\u5916\u4F20\u5238","\u4E00\u8D77\u9A82\u6E23\u7537\u5238","\u5E2E\u4F60P\u56FE\u5238","\u51CF\u80A5\u76D1\u7763\uFF08\u968F\u65F6\u4F5C\u5E9F\uFF09\u5238","\u5E2E\u4F60\u8003\u5BDF\u7537\u670B\u53CB\u5238","\u5976\u8336\u7B2C\u4E8C\u676F\u534A\u4EF7\u5238","\u5E2E\u4F60\u56DE\u524D\u4EFB\u6D88\u606F\uFF08\u4E0D\u56DE\uFF09\u5238","\u516B\u5366\u4F18\u5148\u542C\u5238"],funnyWords:["\u5BCC\u5A46\u59D0\u59B9","\u4ECA\u5929\u4E5F\u7F8E\u7FFB\u4E86","\u6E23\u7537\u9000\u6563","\u59D0\u59B9\u4F60\u80D6\u4E86\uFF08\u5047\u7684\uFF09","\u66B4\u5BCC\u66B4\u7F8E","\u4F60\u7684\u4E11\u7167\u6211\u8FD8\u7559\u7740","\u7537\u4EBA\u54EA\u6709\u59D0\u59B9\u9999","\u4E00\u8D77\u5F53\u5BCC\u5A46"]},classmate:{name:"\u540C\u5B66",couponTitle:"\u540C\u5B66\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u6284\u4F5C\u4E1A\u5238","\u5360\u5EA7\u5238","\u501F\u7B14\u8BB0\u5238","\u5E2E\u4F60\u5E26\u996D\u5238","\u8003\u524D\u5212\u91CD\u70B9\u5238","\u4E00\u8D77\u81EA\u4E60\u5238","\u4EE3\u7B7E\u5230\uFF08\u5047\u7684\uFF09\u5238","\u8BF7\u4F60\u559D\u5976\u8336\u5238","\u6BD5\u4E1A\u65C5\u884C\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u9022\u8003\u5FC5\u8FC7\uFF0C\u95E8\u95E8\u9AD8\u5206 \u{1F4DA}","\u5B66\u4E1A\u6709\u6210\uFF0C\u524D\u7A0B\u4F3C\u9526","\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u60F3\u53BB\u7684\u5B66\u6821\uFF0C\u90FD\u80FD\u8003\u4E0A","\u4F5C\u4E1A\u5C11\u4E00\u70B9\uFF0C\u5FEB\u4E50\u591A\u4E00\u70B9","\u65E9\u516B\u4E0D\u8FDF\u5230\uFF0C\u671F\u672B\u4E0D\u71AC\u591C","\u540C\u684C\u6C38\u8FDC\u662F\u597D\u670B\u53CB","\u68A6\u60F3\u6210\u771F\uFF0C\u91D1\u699C\u9898\u540D","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4E00\u8D77\u5954\u5411\u66F4\u597D\u7684\u672A\u6765"],funnyFortunes:["\u8003\u7684\u5168\u4F1A\uFF0C\u8499\u7684\u5168\u5BF9","\u8001\u5E08\u70B9\u540D\u6C38\u8FDC\u70B9\u4E0D\u5230\u4F60","\u671F\u672B\u5468\u4E0D\u6302\u79D1\u7B7E","\u5C0F\u7EC4\u4F5C\u4E1A\u9047\u5230\u5927\u795E","\u65E9\u516B\u6709\u4EBA\u5E2E\u4F60\u5360\u5EA7","\u98DF\u5802\u4ECA\u5929\u6709\u4F60\u7231\u5403\u7684","\u8BBA\u6587\u4E00\u7A3F\u5C31\u8FC7\u7B7E","\u4E0A\u8BFE\u7761\u89C9\u8001\u5E08\u770B\u4E0D\u89C1"],stamps:["\u4E0A\u4E0A\u7B7E","\u5B66\u9738\u7B7E","\u9AD8\u5206\u7B7E","\u4E0D\u6302\u79D1","\u5927\u5409"],wishes:["\u613F\u671B\u6536\u5230\uFF0C\u9022\u8003\u5FC5\u8FC7\uFF01","\u4F60\u7684\u52AA\u529B\uFF0C\u661F\u661F\u90FD\u770B\u89C1\u4E86","\u613F\u4F60\u524D\u7A0B\u4F3C\u9526\uFF0C\u68A6\u60F3\u6210\u771F","\u4E00\u8D77\u52A0\u6CB9\uFF0C\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u4F46\u4F5C\u4E1A\u8FD8\u662F\u8981\u5199\u7684","\u8001\u5929\u8BF4\uFF1A\u5148\u628A\u65E9\u516B\u8D77\u6765\u518D\u8BF4","\u613F\u671B\u5DF2\u63D0\u4EA4\uFF0C\u7B49\u5F85\u8001\u5E08\u6279\u6539"],starTexts:["\u540C\u5B66\u4E00\u573A\uFF0C\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60","\u8C22\u8C22\u4F60\u4E00\u8DEF\u7684\u966A\u4F34\u548C\u5E2E\u5FD9","\u613F\u4F60\u524D\u7A0B\u4F3C\u9526\uFF0C\u68A6\u60F3\u6210\u771F","\u4E0D\u7BA1\u4EE5\u540E\u53BB\u54EA\uFF0C\u90FD\u8981\u5E38\u8054\u7CFB"],notes:["\u4E00\u8D77\u4E0A\u8FC7\u7684\u8BFE\u3001\u71AC\u8FC7\u7684\u591C\u3001\u5403\u8FC7\u7684\u98DF\u5802\uFF0C\u90FD\u662F\u6700\u597D\u7684\u56DE\u5FC6","\u8003\u8BD5\u52A0\u6CB9\uFF0C\u4F60\u4E00\u5B9A\u53EF\u4EE5\u7684","\u613F\u4F60\u8003\u4E0A\u60F3\u53BB\u7684\u5B66\u6821\uFF0C\u89C1\u5230\u66F4\u5927\u7684\u4E16\u754C","\u4EE5\u540E\u7684\u65E5\u5B50\uFF0C\u4E5F\u8BF7\u591A\u591A\u5173\u7167"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u4F5C\u4E1A\u501F\u6211\u6284\u4E00\u4E0B","\u8001\u5E08\u8BF4\uFF1A\u8FD9\u5C01\u4FE1\u4E0D\u7B97\u5E73\u65F6\u5206","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u671F\u672B\u4E0D\u4F1A\u6302\u7684\uFF08\u5927\u6982\uFF09"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u676F\u5976\u8336\uFF0C\u8003\u8BD5\u52A0\u6CB9 \u{1F9CB}",quizPrize:"\u5B66\u9738\u5C31\u662F\u4F60\uFF0C\u5956\u52B1\u4E00\u676F\u5976\u8336\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u9022\u8003\u5FC5\u8FC7","\u53CB\u8C0A\u957F\u5B58","\u524D\u7A0B\u4F3C\u9526","\u65B0\u5E74\u5FEB\u4E50","\u5B66\u4E1A\u6709\u6210","\u5929\u5929\u5F00\u5FC3","\u4E0D\u6302\u79D1","\u5E73\u5B89\u559C\u4E50","\u9AD8\u5206\u98D8\u8FC7","Merry Christmas","\u4E00\u8D77\u52A0\u6CB9"],funnyCoupons:["\u4E0A\u8BFE\u53EB\u9192\u5238","\u8001\u5E08\u70B9\u540D\u66FF\u4F60\u7B54\u5230\u5238","\u4F5C\u4E1A\u501F\u4F60\u6284\uFF08\u4E0D\u4FDD\u5BF9\uFF09\u5238","\u65E9\u516B\u5E2E\u4F60\u5360\u5EA7\u5238","\u5C0F\u7EC4\u4F5C\u4E1A\u6211\u8EBA\u5238","\u8003\u8BD5\u4F20\u7EB8\u6761\uFF08\u4E0D\u884C\uFF09\u5238","\u98DF\u5802\u63D2\u961F\u5238","\u671F\u672B\u4E00\u8D77\u54ED\u5238"],funnyWords:["\u4F5C\u4E1A\u5199\u5B8C\u4E86\u5417","\u65E9\u516B\u51B2\u51B2\u51B2","\u522B\u6302\u79D1","\u8001\u5E08\u6765\u4E86\uFF01","\u671F\u672B\u52A0\u6CB9\u9E2D","\u5B66\u9738\u5E26\u5E26\u6211","\u4ECA\u5929\u53C8\u8FDF\u5230\u4E86\u5427","\u8003\u7684\u5168\u4F1A \u8499\u7684\u5168\u5BF9"]},family:{name:"\u5BB6\u4EBA",couponTitle:"\u5B5D\u5FC3\u5151\u6362\u5238",pop:"\u2726\u2665",coupons:["\u966A\u60A8\u6563\u6B65\u5238","\u6D17\u7897\u5168\u5305\u5238","\u6376\u80CC\u6309\u6469\u5238","\u505A\u4E00\u987F\u996D\u5238","\u966A\u60A8\u804A\u5929\u4E00\u5C0F\u65F6\u5238","\u5E26\u60A8\u53BB\u65C5\u884C\u5238","\u542C\u60A8\u5520\u53E8\u5238","\u65E9\u70B9\u56DE\u5BB6\u5238","\u5E2E\u60A8\u62CD\u7167\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u8EAB\u4F53\u5065\u5EB7\uFF0C\u5E73\u5B89\u559C\u4E50","\u5BB6\u548C\u4E07\u4E8B\u5174","\u798F\u5982\u4E1C\u6D77\uFF0C\u5BFF\u6BD4\u5357\u5C71","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E07\u4E8B\u5982\u610F","\u7B11\u53E3\u5E38\u5F00\uFF0C\u597D\u8FD0\u5E38\u5728","\u4E00\u5BB6\u4EBA\u6574\u6574\u9F50\u9F50","\u5403\u5F97\u9999\uFF0C\u7761\u5F97\u597D","\u5C81\u5C81\u5E73\u5B89\uFF0C\u5E74\u5E74\u6709\u4F59","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u798F\u6C14\u6EE1\u6EE1","\u5E78\u798F\u5B89\u5EB7\uFF0C\u9616\u5BB6\u56E2\u5706"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u798F\u7B7E","\u5E73\u5B89\u7B7E","\u5409\u7965\u5982\u610F"],wishes:["\u613F\u671B\u6536\u5230\uFF0C\u795D\u60A8\u8EAB\u4F53\u5065\u5EB7","\u60A8\u7684\u5FC3\u613F\uFF0C\u6211\u4EEC\u4E00\u8D77\u5B9E\u73B0","\u613F\u5BB6\u91CC\u5E73\u5E73\u5B89\u5B89\uFF0C\u5C81\u5C81\u56E2\u5706","\u8C22\u8C22\u60A8\uFF0C\u613F\u671B\u4E00\u5B9A\u4F1A\u6210\u771F"],starTexts:["\u8C22\u8C22\u4F60\u4EEC\u4E00\u76F4\u4EE5\u6765\u7684\u7167\u987E","\u613F\u4F60\u4EEC\u8EAB\u4F53\u5065\u5EB7\uFF0C\u5E73\u5B89\u559C\u4E50","\u5BB6\u6C38\u8FDC\u662F\u6700\u6E29\u6696\u7684\u5730\u65B9","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u4F1A\u591A\u966A\u966A\u4F60\u4EEC"],notes:["\u5C0F\u65F6\u5019\u4F60\u4EEC\u966A\u6211\u957F\u5927\uFF0C\u73B0\u5728\u6362\u6211\u966A\u4F60\u4EEC\u53D8\u8001","\u4E0D\u7BA1\u8D70\u591A\u8FDC\uFF0C\u5BB6\u91CC\u6C38\u8FDC\u662F\u6211\u6700\u60F3\u56DE\u7684\u5730\u65B9","\u8981\u597D\u597D\u7167\u987E\u81EA\u5DF1\uFF0C\u6309\u65F6\u5403\u996D\uFF0C\u65E9\u70B9\u4F11\u606F","\u6211\u7231\u4F60\u4EEC\uFF0C\u53EA\u662F\u5E73\u65F6\u4E0D\u597D\u610F\u601D\u8BF4"],scratchPrize:"\u5956\u52B1\u4E00\u6B21\u5168\u5BB6\u51FA\u6E38 \u{1F9F3}",quizPrize:"\u4F60\u4EEC\u6700\u61C2\u6211\u4E86\uFF0C\u7231\u4F60\u4EEC \u2661",words:["\u5723\u8BDE\u5FEB\u4E50","\u8EAB\u4F53\u5065\u5EB7","\u5E73\u5B89\u559C\u4E50","\u6C38\u8FDC\u7231\u4F60\u4EEC","\u65B0\u5E74\u5FEB\u4E50","\u8F9B\u82E6\u5566","\u4E07\u4E8B\u5982\u610F","\u7B11\u53E3\u5E38\u5F00","\u5BB6\u548C\u4E07\u4E8B\u5174","\u6709\u4F60\u4EEC\u771F\u597D","Merry Christmas","\u5C81\u5C81\u5E73\u5B89"]},general:{name:"\u901A\u7528",couponTitle:"\u4E13\u5C5E\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u8BF7\u4F60\u5403\u996D\u5238","\u5976\u8336\u4E00\u676F\u5238","\u5E2E\u5FD9\u4E00\u6B21\u5238","\u966A\u4F60\u804A\u5929\u5238","\u4E00\u8D77\u770B\u7535\u5F71\u5238","\u8BB8\u613F\u4E00\u6B21\u5238","\u597D\u8FD0\u52A0\u500D\u5238","\u5F00\u5FC3\u4E00\u6574\u5929\u5238","\u968F\u53EB\u968F\u5230\u5238","\u60CA\u559C\u4E00\u4EFD\u5238"],fortunes:["\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u5065\u5EB7\u5E73\u5B89\uFF0C\u559C\u4E50\u5E38\u4F34","\u94B1\u5305\u9F13\u9F13\uFF0C\u70E6\u607C\u7A7A\u7A7A \u{1F4B0}","\u60F3\u89C1\u7684\u4EBA\uFF0C\u90FD\u4F1A\u518D\u89C1","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4F1A\u9047\u5230\u5F88\u591A\u6E29\u67D4\u7684\u77AC\u95F4","\u4F60\u503C\u5F97\u4E16\u754C\u4E0A\u6240\u6709\u7684\u597D"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u4E0A\u5409","\u5409","\u5FC3\u60F3\u4E8B\u6210"],wishes:["\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}","\u613F\u671B\u5DF2\u9001\u8FBE\uFF0C\u9759\u5019\u597D\u8FD0","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u661F\u661F\u6536\u5230\u4E86\u4F60\u7684\u613F\u671B"],starTexts:["\u613F\u4F60\u88AB\u8FD9\u4E2A\u4E16\u754C\u6E29\u67D4\u4EE5\u5F85 \u2728","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E07\u4E8B\u80DC\u610F","\u8C22\u8C22\u4F60\u7684\u51FA\u73B0","\u613F\u4F60\u6240\u6C42\u7686\u5982\u613F"],notes:["\u613F\u4F60\u6BCF\u5929\u90FD\u6709\u597D\u5FC3\u60C5","\u65B0\u7684\u4E00\u5E74\uFF0C\u613F\u4F60\u5E73\u5B89\u559C\u4E50","\u8C22\u8C22\u4F60\uFF0C\u8BA9\u8FD9\u4E00\u5E74\u53D8\u5F97\u66F4\u597D","\u613F\u6240\u6709\u7F8E\u597D\u90FD\u5982\u671F\u800C\u81F3"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u4EFD\u5C0F\u60CA\u559C \u{1F381}",quizPrize:"\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u65B0\u5E74\u5FEB\u4E50","\u5E73\u5B89\u559C\u4E50","\u5929\u5929\u5F00\u5FC3","\u4E07\u4E8B\u80DC\u610F","\u597D\u8FD0\u8FDE\u8FDE","\u5FC3\u60F3\u4E8B\u6210","\u8EAB\u4F53\u5065\u5EB7","\u66B4\u5BCC\u66B4\u7F8E","\u5C81\u5C81\u5E73\u5B89","Merry Christmas","\u4F60\u662F\u6700\u68D2\u7684"]}},_n=s=>{let t=or[s.eggTone]||or.love;return!s.eggFunny||!t.funnyCoupons?t:{...t,coupons:[...t.funnyCoupons.slice(0,5),...t.coupons.slice(0,5)],words:[...t.funnyWords,...t.words.slice(0,6)],fortunes:[...t.funnyFortunes,...t.fortunes.slice(0,6)],wishes:[...t.funnyWishes,...t.wishes.slice(0,2)],starTexts:[...t.funnyLetters,...t.starTexts.slice(0,2)],notes:[t.funnyLetters[0],...t.notes.slice(0,2),t.funnyLetters[1],...t.notes.slice(2),t.funnyLetters[2]]}},v1=or.love.coupons,x1=or.love.words,y1=or.general.fortunes,Sg=Object.values(or).map(s=>s.couponTitle),Cp=s=>{let t=String(s.eggWishReply||"").trim();if(t&&t!=="\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}")return t;let e=_n(s).wishes;return e[Math.floor(Math.random()*e.length)]},Pp=s=>{let t=String(s.eggStarText||"").trim();if(t&&t!=="\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728")return t;let e=_n(s).starTexts;return e[Math.floor(Math.random()*e.length)]},Lp=s=>{let t=_n(s).notes,e=s.notes||[];return e.length?e.map((n,i)=>n.text&&n.text.trim()?n:{...n,text:t[i%t.length],builtin:!0}):t.slice(0,3).map((n,i)=>({id:"tone"+i,text:n,builtin:!0}))},Ip=s=>{let t=String(s.scratchText||"").trim();return t&&t!=="\u5956\u52B1\u4F60\u4E00\u4E2A\u5927\u5927\u7684\u62E5\u62B1 \u{1F917}"?t:_n(s).scratchPrize},Dp=s=>{let t=String(s.quizReward||"").trim();return t&&t!=="\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF0C\u5956\u52B1\u4E00\u4E2A\u4EB2\u4EB2 \u{1F618}"?t:_n(s).quizPrize},Hh=s=>s.couponTitle&&!Sg.includes(s.couponTitle)?s.couponTitle:_n(s).couponTitle;var zh=globalThis.XMAS_ROOT?new URL(globalThis.XMAS_ROOT,location.href):new URL("../",import.meta.url),Tg=new URL("vendor/mediapipe/vision_bundle.mjs",zh).href,Eg=new URL("vendor/mediapipe/wasm",zh).href,Ag=new URL("models/hand_landmarker.task",zh).href,Rg="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs",Cg="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",Pg="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",Lg=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]],qo=class{constructor({video:t,overlay:e,onGesture:n,onStatus:i,assets:r}){this.assets=r,this.lastDetect=0,this.video=t,this.overlay=e,this.ctx=e.getContext("2d"),this.onGesture=n,this.onStatus=i||(()=>{}),this.running=!1,this.sensitivity=1,this.stableFrames=5,this.raw=null,this.rawCount=0,this.current=null,this.hand={present:!1,x:.5,y:.5,gesture:null,swipe:null,speed:0},this.trail=[],this.lastSwipe=0,this.lastVideoTime=-1,this.color="#ffd36b"}async start(){if(!this.running){if(this.onStatus("loading","\u6B63\u5728\u52A0\u8F7D\u624B\u52BF\u6A21\u578B\u2026"),!this.landmarker){let t,e,n;this.assets&&({vision:t,fileset:e,models:n}=await this.assets()),t||(t=await import(Tg).catch(()=>import(Rg)),e=await t.FilesetResolver.forVisionTasks(Eg).catch(()=>t.FilesetResolver.forVisionTasks(Cg)),n=[{modelAssetPath:Ag},{modelAssetPath:Pg}]);let{HandLandmarker:i}=t,r=(l,c)=>i.createFromOptions(e,{baseOptions:l.modelAssetBuffer?{modelAssetBuffer:l.modelAssetBuffer.slice(),delegate:c}:{modelAssetPath:l.modelAssetPath,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),o=n.flatMap(l=>[[l,"GPU"],[l,"CPU"]]),a;for(let[l,c]of o)try{this.landmarker=await r(l,c);break}catch(h){a=h}if(!this.landmarker)throw a||new Error("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25")}this.onStatus("camera","\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.running=!0,this.onStatus("running","\u624B\u52BF\u5DF2\u5F00\u542F")}}stop(){this.running=!1,this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.hand.present=!1,this.current=null,this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),this.onStatus("stopped","\u624B\u52BF\u5DF2\u5173\u95ED")}update(t){if(!this.running||this.video.readyState<2)return this.hand;if(this.video.currentTime===this.lastVideoTime)return this.hand;if(t-this.lastDetect<32)return this.hand;this.lastDetect=t,this.lastVideoTime=this.video.currentTime;let e;try{e=this.landmarker.detectForVideo(this.video,t)}catch{return this.hand}let n=e&&e.landmarks&&e.landmarks[0];if(this.draw(n),!n)return this.hand.present=!1,this.trail.length=0,this.feed(null),this.hand;let i=0,r=0;for(let d of[0,5,9,13,17])i+=n[d].x,r+=n[d].y;i/=5,r/=5;let o=1-i;for(this.hand.present=!0,this.hand.x+=(o-this.hand.x)*.5,this.hand.y+=(r-this.hand.y)*.5,this.hand.tipX=1-n[8].x,this.hand.tipY=n[8].y,this.trail.push({t,x:o,y:r});this.trail.length&&t-this.trail[0].t>250;)this.trail.shift();let a=this.trail[0],l=(t-a.t)/1e3,c=o-a.x,h=r-a.y,u=l>.05?c/l:0;return this.hand.speed=l>.05?Math.hypot(c,h)/l:0,Math.abs(u)>1.3&&Math.abs(c)>.16&&Math.abs(c)>Math.abs(h)*1.4&&t-this.lastSwipe>450&&(this.lastSwipe=t,this.hand.swipe={dir:Math.sign(u),v:u,t},this.trail.length=0),this.hand.speed<1.1&&this.feed(Ig(n,this.sensitivity,this.current)),this.hand.gesture=this.current,this.hand}feed(t){if(t===this.raw?this.rawCount++:(this.raw=t,this.rawCount=1),this.rawCount===this.stableFrames&&t!==this.current){let e=this.current;this.current=t,t&&this.onGesture(t,e)}t===null&&this.rawCount>=this.stableFrames&&(this.current=null)}draw(t){let e=this.overlay,n=this.ctx,i=this.video.videoWidth||640,r=this.video.videoHeight||480;if(e.width!==i&&(e.width=i,e.height=r),n.clearRect(0,0,i,r),!!t){n.lineWidth=3,n.strokeStyle=this.color,n.globalAlpha=.85,n.beginPath();for(let[o,a]of Lg)n.moveTo(t[o].x*i,t[o].y*r),n.lineTo(t[a].x*i,t[a].y*r);n.stroke(),n.fillStyle="#fff";for(let o of t)n.beginPath(),n.arc(o.x*i,o.y*r,3.5,0,7),n.fill();n.globalAlpha=1}}},mi=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y,(s.z-t.z)*.5);function Ig(s,t=1,e=null){let n=s[0],i=mi(n,s[9])||.001,r=(g,m)=>mi(s[g],n)>mi(s[m],n)*1.12,o=(g,m)=>mi(s[g],n)<mi(s[m],n)*1.25,a=r(8,6),l=r(12,10),c=r(16,14),h=r(20,18),u=a+l+c+h,d=mi(s[4],s[8])/i,p=(e==="pinch"?.42:.3)*t,f=mi(s[8],n)>mi(s[5],n)*1.1;if(d<p&&f&&(l||c||h||u<=1))return"pinch";if(u>=4)return"open";if(u===0||o(8,5)&&o(12,9)&&o(16,13)&&o(20,17)){let g=mi(s[4],s[5])/i>.6*Math.min(1.2,t),m=s[4].y<s[3].y&&s[3].y<s[2].y&&s[4].y<s[5].y-i*.35;return g&&m?"thumb":"fist"}return a&&l&&!c&&!h?"victory":a&&!l&&!c&&!h?"point":u===3&&e==="open"?"open":null}function Up({scene:s,cfg:t,doAction:e,toast:n,onChange:i=()=>{},assets:r}){let o=d=>document.querySelector(d),a=null,l=null;function c(){return a||(a=new qo({video:o("#video"),overlay:o("#cam-overlay"),assets:r,onGesture:d=>{let p=t["g"+d[0].toUpperCase()+d.slice(1)]||"none",f=ia[d];o("#cam-label").textContent=`${f.icon} ${f.name}`,p!=="none"&&(e(p),n(`${f.icon} ${f.name} \xB7 ${Wo[p].replace(/ \/ .*/,"")}`,{low:!0,ms:1200}))},onStatus:(d,p)=>{o("#cam-label").textContent=p,(d==="loading"||d==="camera")&&n(p,{low:!0,ms:8e3}),i()}}),a)}async function h(d){let p=c();if(p.color=t.textColor,p.sensitivity=t.sensitivity,!(d??!p.running)){p.stop(),o("#cam").classList.add("hidden"),o("#hand-cursor").classList.remove("on"),i();return}if(!window.isSecureContext){n("\u624B\u52BF\u9700\u8981 HTTPS \u624D\u80FD\u4F7F\u7528\u6444\u50CF\u5934",{low:!0,ms:3e3});return}try{o("#cam").classList.toggle("hidden",!t.showPreview),await p.start(),n("\u{1F590} \u624B\u52BF\u5DF2\u5F00\u542F\uFF0C\u5F20\u5F00\u624B\u638C\u8BD5\u8BD5",{low:!0,ms:2200})}catch(g){console.warn(g),o("#cam").classList.add("hidden");let m=g&&(g.name==="NotAllowedError"||g.name==="SecurityError");n(m?"\u6CA1\u6709\u6444\u50CF\u5934\u6743\u9650\uFF0C\u53EF\u4EE5\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u91CC\u5141\u8BB8":"\u624B\u52BF\u542F\u52A8\u5931\u8D25\uFF1A"+(g.message||g.name||g),{low:!0,ms:3500})}i()}function u(d,p){let f=a&&a.running?a.update(d):null,g=o("#hand-cursor");if(!f||!f.present){s.rotTarget*=Math.pow(.05,p),g.classList.remove("on"),a&&a.running&&l!=="none"&&(o("#cam-label").textContent="\u628A\u624B\u653E\u5230\u955C\u5934\u524D",l="none");return}if(l=f.gesture,f.swipe&&s.focusIdx<0&&(t.waveSpin??1)>0){let y=f.swipe;f.swipe=null;let M=t.waveSpin??1,_=Math.min(2.4,Math.abs(y.v))/1.3;s.spinKick(y.dir*_*5.5*M),g.classList.remove("swipe"),g.offsetWidth,g.classList.add("swipe"),o("#cam-label").textContent=y.dir>0?"\u{1F44B} \u5411\u53F3\u7529":"\u{1F44B} \u5411\u5DE6\u7529"}else f.swipe&&(f.swipe=null);let m=f.gesture==="point"||f.gesture==="pinch",v=m?f.tipX:f.x,x=m?f.tipY:f.y;if(g.classList.add("on"),g.classList.toggle("pinch",f.gesture==="pinch"),g.style.transform=`translate(${v*innerWidth}px, ${x*innerHeight}px)`,s.focusIdx<0&&t.handRotate>0){let y=f.x-.5,M=Math.abs(y)<.08?0:(y-Math.sign(y)*.08)/.42;s.rotTarget+=(M*2.2*t.handRotate-s.rotTarget)*Math.min(1,p*5),s.tiltTarget=Math.max(-.25,Math.min(.6,.08+(f.y-.5)*.8*t.handRotate))}else s.rotTarget*=Math.pow(.05,p)}return{toggle:h,update:u,get running(){return!!(a&&a.running)},get controller(){return a}}}function Np(s,t,{onToggle:e,onChange:n,onPointerDown:i,onPick:r,onFocusedTap:o,onLongPress:a}={}){let l=new Map,c=null,h=null,u=0,d=0,p=!1,f=()=>{clearTimeout(d),d=0};t.addEventListener("contextmenu",v=>v.preventDefault()),t.addEventListener("selectstart",v=>v.preventDefault()),t.addEventListener("pointerdown",v=>{if(t.setPointerCapture(v.pointerId),l.set(v.pointerId,{x:v.clientX,y:v.clientY}),l.size===1){if(c={x:v.clientX,y:v.clientY,t:performance.now(),moved:0},p=!1,a){let x=v.clientX,y=v.clientY;d=setTimeout(()=>{d=0,c&&c.moved<12&&(p=!0,a(x,y))},550)}}else f();if(l.size===2){let[x,y]=[...l.values()];h={d:Math.hypot(x.x-y.x,x.y-y.y),zoom:s.zoom},c=null}i&&i(v)}),t.addEventListener("pointermove",v=>{if(!l.has(v.pointerId))return;if(l.set(v.pointerId,{x:v.clientX,y:v.clientY}),l.size===2&&h){let[M,_]=[...l.values()],b=Math.hypot(M.x-_.x,M.y-_.y);s.zoom=Math.max(.45,Math.min(1.9,h.zoom*h.d/b));return}if(!c)return;let x=v.clientX-c.x,y=v.clientY-c.y;c.x=v.clientX,c.y=v.clientY,c.moved+=Math.abs(x)+Math.abs(y),c.moved>12&&f(),!p&&(s.group.rotation.y+=x*.006,s.rotVel=x*.35,s.tiltTarget=Math.max(-.3,Math.min(.75,s.tiltTarget+y*.003)))});let g=v=>{if(l.delete(v.pointerId),f(),p){c=null,l.size===0&&(p=!1);return}l.size<2&&(h=null),c&&l.size===0&&(performance.now()-c.t<350&&c.moved<10&&m(v.clientX,v.clientY),c=null)};t.addEventListener("pointerup",g),t.addEventListener("pointercancel",g),t.addEventListener("wheel",v=>{v.preventDefault(),s.zoom=Math.max(.45,Math.min(1.9,s.zoom*(1+v.deltaY*.0012)))},{passive:!1});function m(v,x){let y=performance.now(),M=v/innerWidth*2-1,_=-(x/innerHeight)*2+1,b=s.pickPhoto(M,_);b>=0?(b===s.focusIdx?o?o(b):s.unfocus():s.focus(b),u=0):s.focusIdx<0&&r&&r(M,_)?u=0:s.focusIdx>=0?(s.unfocus(),u=0):y-u<320?(e&&e(),u=0):u=y,n&&n()}}var Dg={comet:["dolly",6.5],grow:["crane",7],countdown:["orbit",6],heart:["dolly",7],trail:["orbit",9.5],fireworks:["swoop",7.5],vortex:["swoop",7],nebula:["dolly",4],ribbon:["crane",8.5]},Fi=null,Op={snow:["Snow",520],sakura:["Sakura",520],rose:["Rose",365],lily:["Lily",99],maple:["Maple",1024]};function Ug(){let s=document.getElementById("intro-layer");return s||(s=document.createElement("div"),s.id="intro-layer",document.body.appendChild(s)),s}function Gh(){Fi&&Fi.cancel()}function Xo(){return!!Fi}function Wh(){let s=document.getElementById("greeting");s&&(s.classList.remove("reveal","reveal-fade"),s.classList.add("pre"))}function Vh(s){let t=document.getElementById("greeting");t&&(t.classList.remove("pre","reveal","reveal-fade"),t.offsetWidth,t.classList.add(s.titleAnim?"reveal":"reveal-fade"))}async function Fp(s,t,e={}){Fi&&Fi.cancel();let n=t.intro||"comet",i=Math.max(.3,t.introSpeed||1),r=!1,o=new Set,a=Ug();a.innerHTML="",a.className="";let l=M=>new Promise(_=>{if(r)return _();let b=setTimeout(()=>{o.delete(b),_()},M/i*1e3);o.add(b),o.add({res:_})}),c={cancel(){if(!r){r=!0;for(let M of o)M.res?M.res():clearTimeout(M);o.clear()}}};Fi=c,document.querySelectorAll(".intro-code").forEach(M=>M.remove()),s.endIntro(),s.setState("tree"),mp(t.introSfx!==!1,t.sfxVolume??.8);let h=Dg[n],u=!h||t.introCamera==="none"?null:t.introCamera&&t.introCamera!=="auto"?t.introCamera:h[0];s.camShot(u,h?h[1]/i:0),Wh(),s.group.visible=!0;let d=(M,_)=>{let b=document.createElement("div");return b.className="intro-text "+(_||""),b.innerHTML=M,a.appendChild(b),requestAnimationFrame(()=>b.classList.add("in")),b},p=M=>String(M).replace(/[&<>"']/g,_=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[_]),f=null,g=()=>{let M=document.createElement("pre");return M.className="intro-code",M.innerHTML='<div class="ic-tab">merry.js</div><div class="ic-body"></div>',document.body.appendChild(M),requestAnimationFrame(()=>M.classList.add("in")),{el:M,body:M.querySelector(".ic-body"),n:0}},m=M=>p(M).replace(/(\/\/.*)$/,'<i class="c">$1</i>').replace(/(&quot;.*?&quot;)/g,'<i class="s">$1</i>').replace(/\b(const|await|new|for|of)\b/g,'<i class="k">$1</i>').replace(/\.(\w+)\(/g,'.<i class="f">$1</i>('),v=async(M,_=55)=>{if(!f||r)return;let b=document.createElement("div");b.className="ic-line typing",b.innerHTML=`<b>${++f.n}</b><span></span>`,f.body.appendChild(b);let T=b.querySelector("span");for(let S=1;S<=M.length&&!r;S++)T.textContent=M.slice(0,S),await new Promise(D=>setTimeout(D,1e3/_/i));T.innerHTML=m(M),b.classList.remove("typing")},x=async M=>{for(let _ of M)await v(_)},y=async(M,_=0)=>{s.release(M/i),await l(M+_)};try{if(n==="none"){Vh({...t,titleAnim:!1});return}if(s.beginIntro(n),n==="comet")s.starAppear=0,Oh(1.6),await l(.5),pi(4.5),setTimeout(()=>!r&&s.starPop(),600/i),await y(4.6,-.6),r||s.sweepRing(),await l(.9);else if(n==="grow")s.starAppear=1,s.starDrop=22,await l(.3),Bn(1.3/i,!1,.35),r||await s.dropStar(1.3/i),pi(4.5),r||s.firework(0,s.baseY+s.H+.2+s.group.position.y,0,t.star),await y(4.4,-.5),r||s.sweepRing(),await l(.8);else if(n==="countdown"){s.starAppear=0,s.rotScale=.3,a.className="dim";for(let M of[3,2,1]){if(r)break;let _=d(String(M),"count");yp(M===1),await l(1),_.classList.add("out"),setTimeout(()=>_.remove(),600)}a.className="",s.rotScale=1,setTimeout(()=>!r&&s.starPop(),900/i),s.release(1.6/i),await l(1.1),r||s.fireworksShow(7,.32/i),await l(1.2)}else if(n==="heart"){s.starAppear=0,s.rotScale=0;let M=t.toName?p(t.toName):"For You",_=d(`<span class="heart-to">${M}</span>`,"heart");Ni(2.5,12,.04),await l(3.4),_.classList.add("out"),s.rotScale=1,pi(3.5),setTimeout(()=>!r&&s.starPop(),1800/i),await y(3.2,-.4),setTimeout(()=>_.remove(),800)}else if(Op[n]){let M={sakura:{pre:2.4,rel:5,cam:"windPan",rot:.3,code:["const wind = new SpringBreeze();","wind.carry(petals).toward(tree);"]},rose:{pre:3.6,rel:4.6,cam:"dolly",rot:0,code:['const heart = petals.shape("\u2665");',"heart.beat(3).then(becomeTree);"]},lily:{pre:2.8,rel:4.6,cam:"fountainRise",rot:.3,code:["const spring = Fountain.at(tree.root);","spring.rise(petals, spiral = true);"]},maple:{pre:2.6,rel:4.4,cam:"swoop",rot:.6,code:["const storm = Tornado.spin(leaves);","storm.tighten().into(tree);"]},snow:{pre:3.2,rel:3.8,cam:"snowDrift",rot:0,code:["let snow = Sky.fall(flakes);","time.freeze(); snow.crystallize(tree);"]}}[n];s.starAppear=0,s.rotScale=M.rot;let _=t.toName?t.toName:"\u4F60";t.introCode&&(f=g());let[b,T]=Op[n],S=x([`// \u5723\u8BDE\u5FEB\u4E50 \xB7 \u7ED9${_}`,`const petals = ${b}.bloom(${T});`,M.code[0]]),D=(M.pre+M.rel+.6)/i;t.introCamera!=="none"&&s.camShot(M.cam,D+.3/i),s.petalStorm(n,D,M.pre/i),pi(M.pre+M.rel);let H=null;n==="rose"&&(H=d(`<span class="heart-to">${t.toName?p(t.toName):"For You"}</span>`,"heart"),Ni(2.5,12,.04)),n==="snow"?(await l(M.pre-.5),Fo(.25),await l(.5)):await l(M.pre),H?.classList.add("out"),Bn(2.2/i,!1,.4),s.fadeInParticles(2/i),setTimeout(()=>!r&&s.starPop(),(M.rel-.6)*1e3/i);let O=(async()=>{await S,await x([M.code[1],`write("Merry Christmas, ${_}");`])})();await y(M.rel,-.2),H&&setTimeout(()=>H.remove(),800),r||s.sweepRing(),s.rotScale=1,await O,await l(.4)}else if(n==="trail"){s.starAppear=0,s.rotScale=.35;let M=t.toName?t.toName:"\u4F60";t.introCode&&(f=g());let _=x([`// \u5723\u8BDE\u5FEB\u4E50 \xB7 \u7ED9${M}`,"const tree = new Pine();","const light = gift.open();","await light.spiral(tree);"]);await l(.6),r||await s.lightTrail(3.4/i,t.ribbon||t.star),await _,r||s.fadeInParticles(.9/i);let b=x(["const dust = light.scatter();","await tree.growFrom(dust);"]);await l(.5),setTimeout(()=>!r&&s.starPop(),3300/i),pi(4),await y(3.8,-.3),await b,r||s.sweepRing(),s.rotScale=1,await x(["tree.top = new Star();",`write("Merry Christmas, ${M}");`]),await l(.4)}else if(n==="fireworks"){s.starAppear=0,s.rotScale=.25,a.className="dim";let M=s.burstCenters(),_=["#ff5a7a","#ffd36b","#7fd8ff","#b48cff","#9dff9a"],b=!0;for(let T=0;T<M.length&&!r;T++)s.rocket(M[T],_[T%_.length],.85/i).then(()=>{b&&!r&&(b=!1,s.fadeInParticles(1.6/i))}),await l(.42);if(await l(1),a.className="",s.rotScale=1,await y(3,-.6),!r){let T=new s.star.position.constructor(0,s.baseY+s.H+.5,0);await s.rocket(T.clone().setY(T.y+1.5),t.star,.7/i),s.starPop(),s.sweepRing(),s.fireworksShow(4,.25/i)}await l(.8)}else if(n==="vortex"){s.starAppear=0,s.rotScale=.6,Oh(2.6/i);let M=s.tween(2.6/i,_=>{s.rotScale=.6+7*_*_});await l(2.2),s.bloomKick=.9,Bn(2,!0,.4),pi(3.5),setTimeout(()=>!r&&s.starPop(),2600/i),s.release(3.4/i),await M,s.tween(2.4/i,_=>{s.rotScale=7.6-6.6*(1-Math.pow(1-_,3))}),await l(3),r||(s.sweepRing(),s.firework(0,s.baseY+s.H+.3+s.group.position.y,0,t.star,380)),await l(.8)}else if(n==="ribbon"){s.starAppear=0,s.rotScale=.15,s.fadeInParticles(4.5/i),await l(.4);let M=s.lightTrail(5/i,t.ribbon||t.star,!0);s.release(5.2/i),pi(6),await M,r||(s.starPop(),s.starFlare()),s.rotScale=1,await l(1.6),r||s.sweepRing(),await l(.5)}else pi(3.5),s.starAppear=0,await l(.4),setTimeout(()=>!r&&s.starPop(),1500/i),await y(2.8,-.3);Vh(t),r||setTimeout(Mp,300);for(let M=0;M<60&&s.mix>.001&&!r;M++)await l(.1*i)}finally{let M=Fi!==c;if(r&&!M&&(a.innerHTML="",a.className="",Vh({...t,titleAnim:!1})),f){let _=f.el,b=r?0:innerWidth<700?1200:4500;setTimeout(()=>_.classList.add("out"),b),setTimeout(()=>_.remove(),b+900)}M||(r&&s.camShot(null),s.endIntro(),s.rotScale=1,Fi=null),e.onFinish&&!M&&e.onFinish()}}var Ng=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),jo=Math.PI*2,qh=s=>s<0?0:s>1?1:s,bn=class{constructor(t=180,e=12,n=0){this.k=t,this.c=e,this.x=n,this.v=0,this.target=n}step(t){let e=Math.ceil(t/.004166666666666667),n=t/e;for(let i=0;i<e;i++)this.v+=(this.k*(this.target-this.x)-this.c*this.v)*n,this.x+=this.v*n;return this.x}};function Bp(s,t,e,n){n=Math.min(n,s/2-.01,t/2-.01,e/2-.01);let i=new We,r=-s/2+n,o=-t/2+n,a=s-2*n,l=t-2*n;i.moveTo(r,o),i.lineTo(r+a,o),i.lineTo(r+a,o+l),i.lineTo(r,o+l),i.lineTo(r,o);let c=new Nn(i,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:5,curveSegments:4,steps:1});c.translate(0,0,-(e-2*n)/2);let h=c.attributes.position,u=c.attributes.normal,d=new Float32Array(h.count*2);for(let p=0;p<h.count;p++){let f=Math.abs(u.getX(p)),g=Math.abs(u.getY(p)),m=f>.6?h.getZ(p):h.getX(p),v=g>.6?h.getZ(p):h.getY(p);d[p*2]=m*.45+.5,d[p*2+1]=v*.45+.5}return c.setAttribute("uv",new Yt(d,2)),c.computeVertexNormals(),c}function kp(s,t,e,n,i=r=>1){let r=[],o=[],a=[],l=[],c=new w,h=new w,u=new w;for(let p=0;p<=e;p++){let f=p/e,g=s.getPointAt(f);s.getTangentAt(f,c),n(f,h,g,c),h.addScaledVector(c,-h.dot(c)).normalize(),u.crossVectors(c,h).normalize();let m=t*i(f)/2;if(r.push(g.x-h.x*m,g.y-h.y*m,g.z-h.z*m,g.x+h.x*m,g.y+h.y*m,g.z+h.z*m),o.push(u.x,u.y,u.z,u.x,u.y,u.z),a.push(0,f,1,f),p<e){let v=p*2;l.push(v,v+1,v+2,v+1,v+3,v+2)}}let d=new $t;return d.setAttribute("position",new Dt(r,3)),d.setAttribute("normal",new Dt(o,3)),d.setAttribute("uv",new Dt(a,2)),d.setIndex(l),d}function Og(s,t,e){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle=s,i.fillRect(0,0,512,512);for(let a=0;a<5e3;a++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.04})`,i.fillRect(Math.random()*512,Math.random()*512,2,2);i.fillStyle=t,i.strokeStyle=t;let r=(a,l,c)=>{i.beginPath();for(let h=0;h<10;h++){let u=h%2?c*.42:c,d=-Math.PI/2+h*Math.PI/5;i.lineTo(a+Math.cos(d)*u,l+Math.sin(d)*u)}i.closePath(),i.fill()};if(i.globalAlpha=.85,e==="stars")for(let a=0;a<8;a++)for(let l=0;l<8;l++)r(l*64+a%2*32+16,a*64+32,9+(l*7+a*3)%3*2);else if(e==="dots")for(let a=0;a<10;a++)for(let l=0;l<10;l++)i.beginPath(),i.arc(l*51.2+a%2*25.6,a*51.2+25,8,0,jo),i.fill();else if(e==="stripes"){i.lineWidth=22;for(let a=-512;a<1024;a+=72)i.beginPath(),i.moveTo(a,0),i.lineTo(a+512,512),i.stroke()}else if(e==="snow"){i.lineWidth=3,i.lineCap="round";for(let a=0;a<18;a++){let l=a*137%512,c=a*211%512,h=14+a%3*6;for(let u=0;u<6;u++){let d=u*Math.PI/3;i.beginPath(),i.moveTo(l,c),i.lineTo(l+Math.cos(d)*h,c+Math.sin(d)*h),i.stroke(),i.beginPath(),i.moveTo(l+Math.cos(d)*h*.6,c+Math.sin(d)*h*.6),i.lineTo(l+Math.cos(d+.5)*h*.85,c+Math.sin(d+.5)*h*.85),i.stroke()}}}i.globalAlpha=1;let o=new be(n);return o.colorSpace=pe,o.wrapS=o.wrapT=li,o.anisotropy=8,o}function Fg(){let s=document.createElement("canvas");s.width=64,s.height=4;let t=s.getContext("2d"),e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#bbb"),e.addColorStop(.08,"#fff"),e.addColorStop(.5,"#eee"),e.addColorStop(.92,"#fff"),e.addColorStop(1,"#bbb"),t.fillStyle=e,t.fillRect(0,0,64,4);let n=new be(s);return n.colorSpace=pe,n}function Bg(s,t){let e=document.createElement("canvas");e.width=360,e.height=220;let n=e.getContext("2d");n.fillStyle="#fbf4e4",n.beginPath(),n.moveTo(60,10),n.lineTo(350,10),n.lineTo(350,210),n.lineTo(60,210),n.lineTo(10,110),n.closePath(),n.fill(),n.strokeStyle="rgba(160,120,70,.5)",n.lineWidth=3,n.setLineDash([8,6]),n.beginPath(),n.moveTo(66,22),n.lineTo(338,22),n.lineTo(338,198),n.lineTo(66,198),n.lineTo(24,110),n.closePath(),n.stroke(),n.setLineDash([]),n.fillStyle="#c9b89a",n.beginPath(),n.arc(46,110,10,0,jo),n.fill(),n.fillStyle="#5a2a1a",n.textAlign="center",n.textBaseline="middle";let i=(o,a,l)=>{let c=a;do n.font=`${c}px 'Dancing Script', 'Kaiti SC', 'STKaiti', 'KaiTi', cursive`,c-=2;while(n.measureText(o).width>250&&c>14);n.fillText(o,205,l)};i(`To ${s}`,54,t?90:110),t&&(n.globalAlpha=.7,i(`From ${t}`,34,155),n.globalAlpha=1);let r=new be(e);return r.colorSpace=pe,r}function Xh(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new be(s)}function kg(){let s=document.createElement("canvas");s.width=64,s.height=256;let t=s.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,256),t.globalCompositeOperation="destination-in";let n=t.createLinearGradient(0,0,64,0);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.5,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,256),new be(s)}var Hp={cube:[2,1.7,2],tall:[1.6,2.3,1.6],wide:[2.6,1.25,1.9]};function jh(s,t={}){return new Promise(e=>{let n=Math.max(1,Math.round(s.giftTaps||1)),i=0,r=document.createElement("div");r.id="gift",r.style.setProperty("--rib",s.giftRibbon);let o=s.toName?`${Ng(s.toName)}\uFF0C`:"";r.innerHTML=`
      <div class="gift-sky"></div>
      <canvas class="gift-canvas" aria-label="\u793C\u7269\u76D2\uFF0C\u8F7B\u70B9\u62C6\u5F00" role="button" tabindex="0"></canvas>
      <div class="gift-head">
        <p class="gift-kicker">Merry Christmas</p>
        <h2>${o}\u4F60\u6709\u4E00\u4EFD\u5723\u8BDE\u793C\u7269</h2>
      </div>
      <p class="gift-hint">\u8F7B\u70B9\u793C\u7269\u62C6\u5F00${n>1?` \xB7 \u8FD8\u8981 <b>${n}</b> \u4E0B`:""}</p>
      <div class="gift-flash"></div>
      ${t.preview?'<button class="gift-skip">\u8DF3\u8FC7\u9884\u89C8</button>':""}`,document.body.appendChild(r),requestAnimationFrame(()=>r.classList.add("show"));let a=r.querySelector(".gift-canvas"),l=r.querySelector(".gift-hint"),c;try{c=new zs({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{a.onclick=()=>{t.onFirstTap?.(),r.classList.add("gone"),setTimeout(()=>r.remove(),900),e()};return}c.setPixelRatio(Math.min(2,devicePixelRatio||1)),c.outputColorSpace=pe,c.toneMapping=So,c.toneMappingExposure=.9;let h=new ci,u=new Fe(32,1,.1,100),d=new Pi(c);h.environment=d.fromScene(new Js,.03).texture,d.dispose(),h.add(new yo(16773597,2232344,.6));let p=new $r(16773336,2.2);p.position.set(3,6,5),h.add(p);let f=new $r(10470655,1.4);f.position.set(-5,3,-4),h.add(f);let g=new Ii(new rt(s.giftRibbon),0,8,1.5);h.add(g);let[m,v,x]=Hp[s.giftShape]||Hp.cube,y=.34,M=.07,_=new rt(s.giftColor),b=new rt(s.giftRibbon),T="#"+b.clone().lerp(new rt("#ffffff"),.25).getHexString(),S=Og("#"+_.getHexString(),T,s.giftPattern||"stars"),D=new ns({map:S,color:13684944,roughness:.62,metalness:0,sheen:.5,sheenColor:_.clone().lerp(new rt("#fff"),.35),sheenRoughness:.6,clearcoat:.2,clearcoatRoughness:.5,envMapIntensity:.55}),H=Fg(),O=new ns({color:b,map:H,roughness:.3,metalness:.55,sheen:1,sheenColor:b,sheenRoughness:.35,clearcoat:.5,envMapIntensity:.9,side:pn}),N=new ce;h.add(N);let j=new ce;N.add(j);let k=new Et(Bp(m,v,x,.09),D);k.position.y=v/2,j.add(k);let nt=new Et(new ve(.34,v+.01,x+.014),O);nt.position.y=v/2;let st=new Et(new ve(m+.014,v+.01,.34),O);st.position.y=v/2,j.add(nt,st);let it=new Ae({color:b.clone().lerp(new rt("#fff"),.5),transparent:!0,opacity:0,blending:Se,depthWrite:!1}),Q=new Et(new ve(m+.05,.06,x+.05),it);Q.position.y=v-.02,j.add(Q);let ht=new ce;ht.position.y=v-.05,j.add(ht);let dt=new Et(Bp(m+M*2,y,x+M*2,.07),D);dt.position.y=y/2;let et=new Et(new ve(.34,y+.012,x+M*2+.014),O);et.position.y=y/2;let ct=new Et(new ve(m+M*2+.014,y+.012,.34),O);ct.position.y=y/2,ht.add(dt,et,ct);let mt=new ce;mt.position.y=y+.02,ht.add(mt);let yt=Math.min(m,x)*.5,vt=(Z,X,lt,St)=>{let Ct=[[0,0,0],[.25,.12,0],[.62,.34,0],[.98,.36,0],[1.08,.18,0],[.9,.02,0],[.5,.02,0],[.12,.01,0],[0,0,0]].map(([Rt,Vt,he])=>new w(Rt*Z,Vt*X,he)),It=new $n(Ct,!1,"catmullrom",.5),Ot=kp(It,.3,60,(Rt,Vt)=>Vt.set(0,Math.sin(Rt*jo)*.15,1),Rt=>.75+.35*Math.sin(Rt*Math.PI)),At=new Et(Ot,O);return At.rotation.set(0,lt,St),At};mt.add(vt(yt,yt,.35,.18),vt(yt,yt,Math.PI+.35,.18),vt(yt*.78,yt*.85,Math.PI/2+.35,.28),vt(yt*.78,yt*.85,-Math.PI/2+.35,.28));let C=Z=>{let X=(m/2+M)*.95,lt=[[0,0,0],[.25,-.01,.18],[.55,-.02,.36],[X*.8,-.03,.5],[X*1.02,-.22,.56],[X*1.08,-.6,.6]].map(([It,Ot,At])=>new w(It*Z,Ot,At)),St=new $n(lt);return new Et(kp(St,.26,40,(It,Ot,At,Rt)=>Ot.set(0,1,0).cross(Rt),It=>1-It*.15),O)};mt.add(C(1),C(-1));let A=new Et(new dn(.17,24,16),O);A.scale.set(1,.75,1.1),A.position.y=.05,mt.add(A);let V=null;if(s.toName||s.fromName){V=new ce,V.position.set(m*.28,y*.5,x/2+M+.02);let Z=new Et(new Ve(.9,.55),new ee({map:Bg(s.toName||"\u4F60",s.fromName),roughness:.8,transparent:!0,side:pn}));Z.position.set(.05,-.55,.02),Z.rotation.z=-.12;let X=new Et(new Ge(.008,.008,.32,6),new ee({color:b}));X.position.set(0,-.14,.02),V.add(Z,X),ht.add(V)}let G=new Ae({map:Xh(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),L=new Et(new Ve(1,1),G);L.rotation.x=-Math.PI/2,L.position.y=.005,h.add(L);let B=new ce;B.position.y=v;let E=new Ae({map:kg(),color:b.clone().lerp(new rt("#fff"),.5),transparent:!0,opacity:0,blending:Se,depthWrite:!1,side:pn});for(let Z=0;Z<14;Z++){let X=new Et(new Ve(.5+Math.random()*.4,7),E);X.geometry.translate(0,3.5,0),X.rotation.set((Math.random()-.5)*.9,Z/14*Math.PI,(Math.random()-.5)*.9),B.add(X)}B.scale.setScalar(.001),j.add(B);let F=new hi({map:Xh(),color:b.clone().lerp(new rt("#fff"),.6),transparent:!0,opacity:0,blending:Se,depthWrite:!1}),U=new Li(F);U.position.y=v,j.add(U);let $=900,z=new Float32Array($*3),J=new Float32Array($*3),P=new Float32Array($),I=new Float32Array($*3),Y=new $t;Y.setAttribute("position",new Yt(z,3)),Y.setAttribute("color",new Yt(I,3));let q=new zr({size:.12,map:Xh(),vertexColors:!0,transparent:!0,blending:Se,depthWrite:!1}),tt=new Un(Y,q);tt.frustumCulled=!1,h.add(tt);let ot=0,pt=b.clone().lerp(new rt("#fff"),.3),xt=new rt("#ffffff"),ft=_.clone().lerp(new rt("#fff"),.4),Pt=(Z,X,lt,St,Ct)=>{for(let It=0;It<Z;It++){let Ot=ot;ot=(ot+1)%$;let At=Math.random()*jo,Rt=Math.random()*2-1,Vt=Math.sqrt(1-Rt*Rt);z[Ot*3]=X.x+Math.cos(At)*lt*Math.random(),z[Ot*3+1]=X.y+Math.random()*.2,z[Ot*3+2]=X.z+Math.sin(At)*lt*Math.random();let he=Ct*(.4+Math.random()*.8);J[Ot*3]=Math.cos(At)*Vt*he,J[Ot*3+1]=St*(.5+Math.random())+Rt*he*.4,J[Ot*3+2]=Math.sin(At)*Vt*he,P[Ot]=1+Math.random()*1.2;let re=[pt,xt,ft][Math.floor(Math.random()*3)];I[Ot*3]=re.r,I[Ot*3+1]=re.g,I[Ot*3+2]=re.b}},Lt=new bn(260,9),Bt=new bn(320,9),gt=new bn(200,7),wt=new bn(160,5),Nt=new bn(160,5),Ht=new bn(60,2.2),Mt=new bn(90,11),bt=new bn(90,11),Xt=new bn(40,9,-.55),ne=new bn(30,10),W=0,fe=0,zn=0,Jt=0,vn=!1,Xe=!1,sn=0,Jn=0,Vn=0,as=-28,os=()=>{let Z=r.clientWidth||innerWidth,X=r.clientHeight||innerHeight;c.setSize(Z,X,!1),u.aspect=Z/X;let lt=Math.max(m,x)*.95,St=Math.tan(Kn.degToRad(u.fov/2)),Ct=u.aspect>1.05,It=Math.max(lt/(St*u.aspect),(v+1.2)/St*(Ct?.98:.72));u.position.set(0,It*.32,It),u.lookAt(0,v*(Ct?.86:.62),0),u.updateProjectionMatrix(),lr=u.position.clone()},lr;os(),addEventListener("resize",os);let He=null,cr=Z=>{let X=a.getBoundingClientRect();return{x:(Z.clientX-X.left)/X.width*2-1,y:-((Z.clientY-X.top)/X.height)*2+1}};a.addEventListener("pointerdown",Z=>{Xe||(He={x:Z.clientX,y:Z.clientY,moved:0,t:performance.now()},vn=!0,Lt.target=-.16-Jt*.06,gt.v+=(Math.random()-.5)*2,a.setPointerCapture?.(Z.pointerId))}),a.addEventListener("pointermove",Z=>{let X=cr(Z);if(!He){Mt.target=-X.y*.12,bt.target=-X.x*.1;return}let lt=Z.clientX-He.x;He.moved+=Math.abs(Z.movementX||0)+Math.abs(Z.movementY||0),Math.abs(lt)>6&&(zn=lt*.012,Xt.x+=(Z.movementX||0)*.012,Xt.target=Xt.x)});let la=()=>{if(!He)return;let Z=He.moved<14;He=null,vn=!1,Lt.target=0,Z?hr():Lt.v+=2};a.addEventListener("pointerup",la),a.addEventListener("pointercancel",()=>{He=null,vn=!1,Lt.target=0}),a.addEventListener("pointerleave",()=>{Mt.target=0,bt.target=0}),a.addEventListener("keydown",Z=>{(Z.key==="Enter"||Z.key===" ")&&(Z.preventDefault(),hr())});function hr(){if(Xe)return;i===0&&t.onFirstTap&&t.onFirstTap(),i++,Jt=i/n,Jn=0;let Z=i>=n;if(Lt.v+=7+Jt*4,fe=4.2+Jt*2.2,Bt.v+=3.5+Jt*3,gt.v+=(i%2?1:-1)*(5+Jt*6),wt.v+=(Math.random()-.5)*14,Nt.v+=(i%2?1:-1)*12,Ht.v+=(Math.random()<.5?-1:1)*6,bt.v+=(i%2?1:-1)*3.5,Xt.v+=(i%2?1:-1)*2.5,ne.target=Jt*.85,Pt(30+i*14,new w(0,v*.7,0),Math.max(m,x)*.7,2.5,3+Jt*2),dp(1+i*.12),navigator.vibrate)try{navigator.vibrate(Z?[20,30,40]:15)}catch{}l.classList.remove("bump"),l.offsetWidth,l.classList.add("bump");let X=n-i;Z?ls():l.innerHTML=X===1?"\u6700\u540E\u4E00\u4E0B\uFF01":`\u8FD8\u8981 <b>${X}</b> \u4E0B`}function ls(){Xe=!0,sn=0,l.innerHTML="&nbsp;",r.classList.add("opening")}let ur=!1,Bi=()=>{ur||(ur=!0,r.classList.add("gone"),e(),setTimeout(()=>{cancelAnimationFrame(R),removeEventListener("resize",os),h.traverse(Z=>{Z.geometry?.dispose(),Z.material&&(Z.material.map?.dispose(),Z.material.dispose())}),c.dispose(),c.forceContextLoss?.(),r.remove()},950))},dr=r.querySelector(".gift-skip");dr&&(dr.onclick=Z=>{Z.stopPropagation(),Xe||(Xe=!0,Bi())});let pr=performance.now(),R,K=new w;function at(Z){let X=(Z-pr)/1e3,lt=Math.min(.033,X);pr=Z,Vn+=lt,Jn+=lt,(!Xe||sn<.25)&&(fe+=as*lt,W+=fe*lt,W<0&&(fe<-2.5&&(Lt.v+=fe*.55,Bt.v+=fe*-.25,wt.v+=fe*.6,fe<-4&&pp()),W=0,fe=Math.abs(fe)>2.5?-fe*.28:0));let St=Math.sin(Vn*2.1)*.012;!Xe&&!vn&&Jn>3.2&&W===0&&(Jn=0,fe=2.4,Lt.v+=4,Bt.v+=2,Nt.v+=6,Ht.v+=3),Lt.step(lt),Bt.step(lt),gt.step(lt),wt.step(lt),Nt.step(lt),Ht.step(lt),Mt.step(lt),bt.step(lt),Xt.step(lt),ne.step(lt),He||(zn*=Math.pow(.05,lt),Xt.target+=zn*lt*8),Xe||(Xt.target+=lt*.12);let Ct=Math.max(-.45,Math.min(.5,Lt.x+St));j.scale.set(1-Ct*.55,1+Ct,1-Ct*.55);let It=vn?.01+Jt*.025:0;N.position.set((Math.random()-.5)*It,W+Math.sin(Vn*1.3)*.03,(Math.random()-.5)*It),N.rotation.set(Mt.x,Xt.x,bt.x*.35+(vn?(Math.random()-.5)*It*3:0)),ht.position.y=v-.05+Math.max(-.02,Bt.x*.12),ht.rotation.z=gt.x*.03,ht.rotation.x=gt.x*.015,mt.rotation.x=wt.x*.04,mt.rotation.z=Nt.x*.04,mt.scale.setScalar(1+Math.max(-.2,-Lt.x*.15)),V&&(V.rotation.z=Math.sin(Vn*1.4)*.08+Ht.x*.06);let Ot=qh(ne.x)*(.75+.25*Math.sin(Vn*9));if(it.opacity=Ot,g.position.set(0,v+.2+W,0),g.intensity=Ot*6,L.scale.set(Math.max(m,x)*1.9*(1-W*.12),Math.max(m,x)*1.9*(1-W*.12),1),G.opacity=.55/(1+W*.6),Xe)if(sn+=Math.min(.1,X),sn<.28)Lt.target=-.3,ne.target=1.2,N.position.x+=(Math.random()-.5)*.05;else{if(!ht.userData.flying&&(ht.userData.flying=!0,ht.userData.v=new w(-1.2,10.5,2.2),ht.userData.w=new w(-3.2,1.5,2.6),Lt.target=0,Lt.v+=12,Pt(420,new w(0,v,0),Math.min(m,x)*.4,9,2.6),Te(784),setTimeout(()=>qe(1568,.1,2.2),260),setTimeout(()=>r.classList.add("flash"),650),navigator.vibrate))try{navigator.vibrate([30,40,60])}catch{}let At=ht.userData;At.v.y+=as*.55*lt,ht.position.addScaledVector(At.v,lt),ht.rotation.x+=At.w.x*lt,ht.rotation.y+=At.w.y*lt,ht.rotation.z+=At.w.z*lt;let Rt=qh((sn-.28)/.9);B.scale.setScalar(.001+Rt*1.3),B.rotation.y+=lt*.8,E.opacity=Math.min(1,Rt*2)*(1-qh((sn-1.3)/.6)),U.scale.setScalar(1+Rt*Rt*22),F.opacity=Math.min(1,Rt*1.6),sn<1.1&&Pt(8,new w(0,v,0),Math.min(m,x)*.3,7,1.5),K.copy(lr).lerp(new w(0,v+1.5,3),Rt*Rt*.55),u.position.copy(K),u.lookAt(0,v*.62+Rt*1.2,0),sn>1.35&&Bi()}for(let At=0;At<$;At++){if(P[At]<=0){z[At*3+1]=-999;continue}P[At]-=lt,J[At*3+1]-=3.2*lt;let Rt=Math.pow(.35,lt);J[At*3]*=Rt,J[At*3+2]*=Rt,z[At*3]+=J[At*3]*lt,z[At*3+1]+=J[At*3+1]*lt,z[At*3+2]+=J[At*3+2]*lt}!Xe&&Math.random()<lt*(6+Jt*25)&&Pt(1,new w(0,v*.4,0),Math.max(m,x)*.9,.6,.6),Y.attributes.position.needsUpdate=!0,Y.attributes.color.needsUpdate=!0,c.render(h,u),R=requestAnimationFrame(at)}R=requestAnimationFrame(at)})}var on=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Hg={flip:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',voice:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',prev:'<path d="m15 18-6-6 6-6"/>',next:'<path d="m9 18 6-6-6-6"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>'},mn=s=>`<svg viewBox="0 0 24 24">${Hg[s]}</svg>`;function zp(s){let{scene:t,cfg:e}=s,n=document.body,i=document.getElementById("counter");i||(i=document.createElement("div"),i.id="counter",i.innerHTML='<span class="c-label"></span><span class="c-main"><b class="c-num"></b><span class="c-unit"></span></span><span class="c-clock"></span>',(document.getElementById("greeting")||n).appendChild(i));let r="";function o(){if(!e.counterOn||!e.counterDate)return null;let P=new Date(`${e.counterDate}T${e.counterTime||"00:00"}:00`);if(isNaN(P))return null;let I=new Date,Y=P>I,q=Y?I:P,tt=Y?P:I,ot=tt-q,pt=Math.floor(ot/864e5),xt=ot-pt*864e5,ft=Math.floor(xt/36e5),Pt=Math.floor(xt/6e4)%60,Lt=Math.floor(xt/1e3)%60,Bt=wt=>String(wt).padStart(2,"0");if(e.counterStyle==="ymd"){let wt=tt.getFullYear()-q.getFullYear(),Nt=tt.getMonth()-q.getMonth(),Ht=tt.getDate()-q.getDate();Ht<0&&(Nt--,Ht+=new Date(tt.getFullYear(),tt.getMonth(),0).getDate()),Nt<0&&(wt--,Nt+=12);let Mt=[];return wt&&Mt.push(`<b class="c-num">${wt}</b><span class="c-unit">\u5E74</span>`),(wt||Nt)&&Mt.push(`<b class="c-num">${Nt}</b><span class="c-unit">\u4E2A\u6708</span>`),Mt.push(`<b class="c-num">${Ht}</b><span class="c-unit">\u5929</span>`),{html:Mt.join(""),clock:"",future:Y}}return{num:pt.toLocaleString("en-US"),unit:e.counterUnit||"\u5929",future:Y,clock:e.counterStyle==="full"?`${Bt(ft)} \u65F6 ${Bt(Pt)} \u5206 ${Bt(Lt)} \u79D2`:""}}function a(){let P=o();if(i.classList.toggle("on",!!P),!P)return;i.querySelector(".c-label").textContent=e.counterLabel||"";let I=i.querySelector(".c-main");if(P.html)I.innerHTML!==P.html&&(I.innerHTML=P.html);else{(!I.querySelector(".c-num")||I.children.length!==2)&&(I.innerHTML='<b class="c-num"></b><span class="c-unit"></span>');let Y=I.querySelector(".c-num");Y.textContent!==P.num&&(Y.textContent=P.num,r&&(Y.classList.remove("tick"),Y.offsetWidth,Y.classList.add("tick")),r=P.num),I.querySelector(".c-unit").textContent=P.unit}i.querySelector(".c-clock").textContent=P.clock}a(),setInterval(a,1e3);let l=document.createElement("div");l.id="photo-hud",l.innerHTML=`
    <button data-h="prev" title="\u4E0A\u4E00\u5F20">${mn("prev")}</button>
    <button data-h="flip" class="pill">${mn("flip")}<span>\u7FFB\u9762</span></button>
    <button data-h="voice" class="pill voice">${mn("voice")}<span>\u542C\u8BED\u97F3</span></button>
    <button data-h="next" title="\u4E0B\u4E00\u5F20">${mn("next")}</button>
    ${s.onEditPhoto?`<button data-h="edit" class="pill edit">${mn("edit")}<span>\u80CC\u9762\xB7\u8BED\u97F3</span></button>`:""}
    <button data-h="close" title="\u6536\u8D77">${mn("close")}</button>`,n.appendChild(l);let c=l.querySelector("[data-h=voice]"),h;async function u(P){let I=t.photos[P];if(!I||!I.hasVoice)return;let Y=await s.getVoice("photo:"+I.id);Y&&t.focusIdx===P&&Oo(Y,"photo:"+I.id)}function d(){let P=t.focusIdx,I=t.photos[P];if(l.classList.toggle("on",!!I),!I)return;l.querySelector("[data-h=flip] span").textContent=I.flipTarget?"\u7FFB\u56DE\u6B63\u9762":I.hasBack?"\u770B\u80CC\u9762":"\u7FFB\u9762",l.querySelector("[data-h=flip]").classList.toggle("has",I.hasBack&&!I.flipTarget),c.hidden=!I.hasVoice,c.classList.toggle("playing",Qr("photo:"+I.id));let Y=t.photos.length>1;l.querySelector("[data-h=prev]").hidden=l.querySelector("[data-h=next]").hidden=!Y}Nh(d);let p=t.onFocusChange;t.onFocusChange=P=>{p&&p(P),clearTimeout(h),tr(),d(),P>=0&&t.photos[P]&&t.photos[P].hasVoice&&(h=setTimeout(()=>u(P),650)),s.onChange&&s.onChange()},l.addEventListener("click",P=>{let I=P.target.closest("button");if(!I)return;let Y=t.focusIdx;switch(I.dataset.h){case"flip":f();break;case"voice":{let q=t.photos[Y];q&&Qr("photo:"+q.id)?tr():u(Y);break}case"prev":t.focus(Y-1);break;case"next":t.focus(Y+1);break;case"edit":s.onEditPhoto(Y);break;case"close":t.unfocus();break}d(),s.onChange&&s.onChange()});function f(){let P=t.flipFocused(),I=t.photos[t.focusIdx];er(.55),P&&I&&!I.hasBack&&!I.toldEmpty&&(I.toldEmpty=!0),d()}function g(P,I,{lock:Y=!1}={}){let q=document.createElement("div");q.className="modal egg-modal "+P,q.innerHTML=I,n.appendChild(q),requestAnimationFrame(()=>requestAnimationFrame(()=>q.classList.add("show")));let tt=()=>{tr(),q.classList.remove("show"),setTimeout(()=>q.remove(),400)};return q.addEventListener("click",ot=>{(ot.target.closest("[data-x]")||!Y&&ot.target===q)&&tt()}),{m:q,close:tt}}async function m({title:P,text:I,voiceKey:Y,seal:q="\u2661"}){let tt=Y?await s.getVoice(Y):null,{m:ot}=g("note",`
      <div class="env-wrap">
        <div class="env">
          <div class="env-back"></div>
          <div class="env-paper">
            <p class="np-title">${on(P)}</p>
            ${I?`<p class="np-text">${on(I)}</p>`:""}
            ${tt?`<button class="np-voice">${mn("voice")}<span>\u542C ta \u8BF4</span></button>`:""}
          </div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
          <div class="env-seal">${q}</div>
        </div>
      </div>
      <button class="egg-x" data-x>${mn("close")}</button>`),pt=ot.querySelector(".np-voice");if(pt){let xt=Y,Pt=Nh(()=>pt.classList.toggle("playing",Qr(xt)));pt.onclick=Lt=>{Lt.stopPropagation(),Qr(xt)?tr():Oo(tt,xt)},setTimeout(()=>{ot.isConnected&&Oo(tt,xt)},1500),new MutationObserver(()=>{ot.isConnected||Pt()}).observe(n,{childList:!0})}setTimeout(()=>ot.classList.add("opened"),450),Te(880)}function v(P,I){if(e.eggStar&&t.pickStar(P,I))return t.starBurst(),setTimeout(()=>m({title:`\u2728 \u4F60\u53D1\u73B0\u4E86${kh[e.topper]||"\u661F\u661F"}\u7684\u79D8\u5BC6`,text:Pp(e),voiceKey:s.hasVoice?.("star")?"star":null,seal:"\u2605"}),650),!0;let Y=t.pickNote(P,I);if(Y>=0){let tt=$[Y];return t.noteKick(Y),tt&&setTimeout(()=>m({title:tt.title||"\u7ED9\u4F60\u7684\u5C0F\u7EB8\u6761",text:tt.text,voiceKey:s.hasVoice?.("note:"+tt.id)?"note:"+tt.id:null}),380),!0}let q=t.pickBaseGift(P,I);if(q>=0){if(qe([523,659,784,1046][q%4],.14,1.4),Te(1318),navigator.vibrate)try{navigator.vibrate(12)}catch{}return!0}if(e.eggBells){let tt=t.pickOrnament(P,I);if(tt){t.ringOrnament(tt);let ot=[523,587,659,784,880,1046,1175,1318];if(qe(ot[tt.index%ot.length]*(tt.kind==="gift"?.5:1),.16,1.8),navigator.vibrate)try{navigator.vibrate(8)}catch{}return!0}}return!1}function x(P,I){if(!e.eggHearts)return;let Y=["#ff4d6d","#ff8fa3","#ffd36b","#ffffff","#ff6b9a",e.textColor];for(let q=0;q<26;q++){let tt=document.createElement("i");tt.className="heart-fly",tt.textContent=Math.random()<.8?"\u2665":"\u2726",tt.style.left=P+"px",tt.style.top=I+"px",tt.style.color=Y[q%Y.length],tt.style.fontSize=14+Math.random()*26+"px",tt.style.setProperty("--dx",(Math.random()-.5)*260+"px"),tt.style.setProperty("--dy",-(140+Math.random()*320)+"px"),tt.style.setProperty("--r",(Math.random()-.5)*80+"deg"),tt.style.animationDelay=Math.random()*.25+"s",tt.style.animationDuration=1.4+Math.random()*1.2+"s",n.appendChild(tt),setTimeout(()=>tt.remove(),3e3)}if(e.toName){let q=document.createElement("div");q.className="heart-name",q.textContent=`\u2661 ${e.toName} \u2661`,q.style.left=P+"px",q.style.top=I+"px",n.appendChild(q),setTimeout(()=>q.remove(),2400)}if(Te(1046),navigator.vibrate)try{navigator.vibrate([10,40,10])}catch{}}function y(){let{m:P,close:I}=g("wish",`
      <div class="card wish-card">
        <h2>\u{1F3EE} \u8BB8\u4E2A\u613F\u5427</h2>
        <p class="hint">\u5199\u4E0B\u4F60\u7684\u5FC3\u613F\uFF0C\u70B9\u4EAE\u4E00\u76CF\u706F\uFF0C\u8BA9\u5B83\u98DE\u5411\u661F\u7A7A</p>
        <textarea maxlength="60" placeholder="\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u5E0C\u671B\u2026\u2026"></textarea>
        <button class="btn primary block" data-go>\u70B9\u4EAE\u8BB8\u613F\u706F</button>
        <button class="btn ghost block" data-x>\u53D6\u6D88</button>
      </div>`),Y=P.querySelector("textarea");setTimeout(()=>Y.focus(),300),P.querySelector("[data-go]").onclick=()=>{let q=Y.value.trim()||"\u613F\u671B";I(),M(q)}}function M(P){let I=document.createElement("div");I.className="lantern",I.innerHTML=`<div class="ln-body"><span>${on(P.slice(0,16))}</span></div><div class="ln-glow"></div>`,I.style.left=40+Math.random()*20+"%",n.appendChild(I);for(let Y=0;Y<6;Y++){let q=document.createElement("div");q.className="lantern small",q.innerHTML='<div class="ln-body"></div><div class="ln-glow"></div>',q.style.left=8+Math.random()*84+"%",q.style.animationDelay=.6+Math.random()*2.5+"s",q.style.setProperty("--s",.35+Math.random()*.3),n.appendChild(q),setTimeout(()=>q.remove(),12e3)}setTimeout(()=>I.remove(),11e3),Te(659),setTimeout(()=>{t.fireworksShow(3,.4)},3800);{let Y=Cp(e);setTimeout(()=>s.toast(Y,3600),4500)}}function _(){let P=String(e.fortunes||"").split(`
`).map(I=>I.trim()).filter(Boolean);return P.length?P:_n(e).fortunes}function b(){let P=_(),I=Mt=>{let bt="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";return Mt<10?bt[Mt]:Mt<20?"\u5341"+(Mt%10?bt[Mt%10]:""):bt[Math.floor(Mt/10)]+"\u5341"+(Mt%10?bt[Mt%10]:"")},Y=Array.from({length:11},(Mt,bt)=>`<i style="--x:${(bt-5)*9}px;--h:${150+bt*37%5*9}px;--r:${(bt-5)*1.6}deg;--d:${bt%4*.05}s"></i>`).join(""),{m:q}=g("fortune ft",`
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
            <small>\u2014 ${on(e.fromName?e.fromName+" \u4E3A\u4F60\u6C42\u5F97":"\u65B0\u5E74\u7B7E")} \u2014</small>
          </div>
        </div>
        <div class="ft-btns"><button class="btn" data-again>\u518D\u62BD\u4E00\u652F</button><button class="btn ghost" data-x>\u6536\u4E0B\u4E86</button></div>
      </div>
      <button class="egg-x" data-x>${mn("close")}</button>`,{lock:!0}),tt=q.querySelector(".ft-tube"),ot=q.querySelector(".ft-tip"),pt=q.querySelectorAll(".ft-dots i"),xt=3,ft=0,Pt=!1,Lt=!1,Bt=()=>{for(let Mt=0;Mt<6;Mt++)setTimeout(()=>qe(900+Math.random()*700,.035,.06),Mt*55+Math.random()*20)},gt=()=>{if(!(Pt||Lt)){if(Pt=!0,ft++,pt.forEach((Mt,bt)=>Mt.classList.toggle("on",bt<ft)),tt.classList.remove("shake"),tt.offsetWidth,tt.classList.add("shake"),Bt(),navigator.vibrate)try{navigator.vibrate([15,40,15,40,15])}catch{}ot.textContent=ft<xt?`\u518D\u6447 ${xt-ft} \u4E0B`:"\u6709\u4E00\u652F\u7B7E\u6389\u51FA\u6765\u4E86\uFF01",setTimeout(()=>{Pt=!1,ft>=xt&&wt()},560)}},wt=()=>{Lt=!0;let Mt=1+Math.floor(Math.random()*64);q.querySelector(".ft-no").textContent=`\u7B2C${I(Mt)}\u7B7E`,q.querySelector(".ft-text").textContent=P[Math.floor(Math.random()*P.length)];let bt=String(e.fortuneStamps||"").split(`
`).map(W=>W.trim()).filter(Boolean),Xt=bt.length?bt:_n(e).stamps,ne=q.querySelector(".ft-stamp");ne.textContent=Xt[Math.floor(Math.random()*Xt.length)],ne.style.display=e.fortuneStampOn===!1?"none":"",q.querySelector(".ft-pick span").textContent=`\u7B2C${I(Mt)}\u7B7E`,q.classList.add("tilt"),qe(700,.06,.3),setTimeout(()=>{q.classList.add("out"),qe(1046,.1,.8)},450),setTimeout(()=>{q.classList.add("slip"),er(.5),Te(784),setTimeout(()=>Te(1046),160)},1500)},Nt=()=>{q.classList.remove("tilt","out","slip"),ft=0,Lt=!1,pt.forEach(Mt=>Mt.classList.remove("on")),ot.textContent="\u70B9\u4E00\u4E0B\u5C4F\u5E55\uFF0C\u6447\u52A8\u7B7E\u7B52"};q.addEventListener("pointerdown",Mt=>{Mt.target.closest("button")||q.classList.contains("slip")||gt()}),q.querySelector("[data-again]").onclick=Mt=>{Mt.stopPropagation(),Nt()};let Ht=Mt=>{let bt=Mt.accelerationIncludingGravity;!bt||bt.x==null||(Ht.l&&Math.abs(bt.x-Ht.l.x)+Math.abs(bt.y-Ht.l.y)+Math.abs(bt.z-Ht.l.z)>28&&gt(),Ht.l={x:bt.x,y:bt.y,z:bt.z})};addEventListener("devicemotion",Ht),new MutationObserver((Mt,bt)=>{q.isConnected||(removeEventListener("devicemotion",Ht),bt.disconnect())}).observe(n,{childList:!0})}let T=(()=>{let P=0,I=`${e.toName}|${e.couponTitle}|${e.coupons}`;for(let Y=0;Y<I.length;Y++)P=P*31+I.charCodeAt(Y)|0;return(P>>>0).toString(36)})();function S(P,I,Y=18,q="\u2665\u2726"){let tt=["#ff4d6d","#ffd36b","#ffffff","#ff8fa3",e.textColor];for(let ot=0;ot<Y;ot++){let pt=document.createElement("i");pt.className="heart-fly",pt.textContent=q[Math.floor(Math.random()*q.length)],pt.style.left=P+"px",pt.style.top=I+"px",pt.style.color=tt[ot%tt.length],pt.style.fontSize=12+Math.random()*20+"px",pt.style.setProperty("--dx",(Math.random()-.5)*240+"px"),pt.style.setProperty("--dy",-(60+Math.random()*220)+"px"),pt.style.setProperty("--r",(Math.random()-.5)*90+"deg"),pt.style.animationDuration=1+Math.random()*.9+"s",n.appendChild(pt),setTimeout(()=>pt.remove(),2200)}}function D(){let P=String(e.coupons||"").split(`
`).map(I=>I.trim()).filter(Boolean);return P.length?P:_n(e).coupons}function H(){let P=D(),I="coupons-used-"+T,Y={};try{Y=JSON.parse(localStorage.getItem(I)||"{}")}catch{}let{m:q}=g("coupons",`
      <div class="cp-wrap">
        <h2 class="cp-title">${on(Hh(e))}</h2>
        <p class="cp-sub">${e.fromName?`\u7531 ${on(e.fromName)} \u65E0\u9650\u671F\u5151\u73B0`:"\u51ED\u5238\u627E\u6211\u5151\u6362\uFF0C\u6C38\u4E45\u6709\u6548"} \xB7 \u70B9\u4E00\u5F20\u4F7F\u7528</p>
        <div class="cp-list">${P.map((ot,pt)=>`
          <button class="cp" data-i="${pt}" style="--d:${pt*.06}s">
            <span class="cp-no">No.${String(pt+1).padStart(3,"0")}</span>
            <b>${on(ot)}</b>
            <small>${e.toName?`\u4EC5\u9650 ${on(e.toName)} \u4F7F\u7528`:"\u4EC5\u9650\u4F60\u4F7F\u7528"}</small>
            <span class="cp-stamp">\u5DF2\u5151\u6362<em></em></span>
          </button>`).join("")}
        </div>
      </div>
      <button class="egg-x" data-x>${mn("close")}</button>`),tt=()=>q.querySelectorAll(".cp").forEach(ot=>{let pt=Y[ot.dataset.i];ot.classList.toggle("used",!!pt),ot.querySelector(".cp-stamp em").textContent=pt||""});tt(),setTimeout(()=>q.querySelectorAll(".cp").forEach(ot=>ot.classList.add("shown")),600+P.length*60),q.querySelectorAll(".cp").forEach(ot=>ot.onclick=pt=>{pt.stopPropagation();let xt=ot.dataset.i;if(Y[xt]){s.toast("\u8FD9\u5F20\u5DF2\u7ECF\u7528\u8FC7\u5566\uFF0C\u622A\u56FE\u7ED9 ta \u770B\u770B\u5427",2200);return}if(!ot.classList.contains("arm")){q.querySelectorAll(".cp.arm").forEach(Lt=>Lt.classList.remove("arm")),ot.classList.add("arm"),qe(880,.05,.3);return}ot.classList.remove("arm");let ft=new Date;Y[xt]=`${ft.getMonth()+1}/${ft.getDate()}`;try{localStorage.setItem(I,JSON.stringify(Y))}catch{}tt(),ot.classList.add("stamping"),setTimeout(()=>ot.classList.remove("stamping"),700);let Pt=ot.getBoundingClientRect();if(setTimeout(()=>S(Pt.left+Pt.width/2,Pt.top+Pt.height/2,20),250),Te(784),navigator.vibrate)try{navigator.vibrate([20,60,30])}catch{}s.toast(`\u300C${P[xt]}\u300D\u5DF2\u5151\u6362\uFF01\u622A\u56FE\u53D1\u7ED9 ta \u5151\u73B0\u5427 \u{1F4F8}`,3200)})}async function O(){let P=s.hasVoice?.("img:scratch")?await s.getVoice("img:scratch"):null,{m:I}=g("scratch"+(P?" has-img":""),`
      <div class="sc-wrap">
        <p class="sc-title">${on(e.scratchTitle||"\u5723\u8BDE\u522E\u522E\u4E50")}</p>
        <div class="sc-card">
          <div class="sc-prize">${P?`<img src="${P}" alt="">`:""}<small>\u{1F389} \u606D\u559C\u4F60\u522E\u4E2D</small><b>${on(Ip(e))}</b></div>
          <canvas></canvas>
        </div>
        <p class="sc-tip">\u7528\u624B\u6307\u522E\u5F00\u94F6\u8272\u6D82\u5C42</p>
      </div>
      <button class="egg-x" data-x>${mn("close")}</button>`),Y=I.querySelector(".sc-card"),q=I.querySelector("canvas"),tt=I.querySelector(".sc-tip"),ot,pt,xt,ft=!1,Pt=0,Lt=null;setTimeout(()=>{let Mt=Y.getBoundingClientRect(),bt=Math.min(2,devicePixelRatio||1);pt=q.width=Math.round(Mt.width*bt),xt=q.height=Math.round(Mt.height*bt),ot=q.getContext("2d",{willReadFrequently:!0});let Xt=ot.createLinearGradient(0,0,pt,xt);Xt.addColorStop(0,"#c9ccd3"),Xt.addColorStop(.45,"#f4f5f8"),Xt.addColorStop(.55,"#b5b8c0"),Xt.addColorStop(1,"#e3e5ea"),ot.fillStyle=Xt,ot.fillRect(0,0,pt,xt),ot.fillStyle="rgba(120,125,135,.35)";for(let ne=0;ne<260;ne++)ot.fillRect(Math.random()*pt,Math.random()*xt,2*bt,2*bt);ot.fillStyle="rgba(90,95,105,.75)",ot.font=`600 ${Math.round(Math.min(xt*.16,pt*.1))}px -apple-system, 'PingFang SC', sans-serif`,ot.textAlign="center",ot.textBaseline="middle",ot.fillText("\u522E \u5F00 \u6709 \u60CA \u559C",pt/2,xt/2),ot.globalCompositeOperation="destination-out",ot.lineCap=ot.lineJoin="round",ot.lineWidth=Math.round(xt*.2)},60);let gt=Mt=>{let bt=q.getBoundingClientRect();return[(Mt.clientX-bt.left)*pt/bt.width,(Mt.clientY-bt.top)*xt/bt.height]},wt=()=>{let Mt=ot.getImageData(0,0,pt,xt).data,bt=0,Xt=0;for(let ne=3;ne<Mt.length;ne+=4*37)Xt++,Mt[ne]<40&&bt++;return bt/Xt},Nt=()=>{if(ft)return;ft=!0,q.classList.add("gone"),Y.classList.add("won"),tt.textContent=e.scratchTip||"\u622A\u56FE\u53D1\u7ED9 ta \u5151\u5956\u5427 \u{1F4F8}";let Mt=Y.getBoundingClientRect();S(Mt.left+Mt.width/2,Mt.top+Mt.height/2,34,"\u2665\u2726\u2605"),Te(1046),setTimeout(()=>Te(1318),160),t.fireworksShow(2,.3)};q.addEventListener("pointerdown",Mt=>{Mt.stopPropagation(),q.setPointerCapture(Mt.pointerId),Lt=gt(Mt),Ht(Mt)}),q.addEventListener("pointermove",Mt=>{Lt&&Ht(Mt)}),q.addEventListener("pointerup",()=>{Lt=null,!ft&&wt()>.5&&Nt()});function Ht(Mt){if(!ot||ft)return;let bt=gt(Mt);if(ot.beginPath(),ot.moveTo(Lt[0],Lt[1]),ot.lineTo(bt[0],bt[1]),ot.stroke(),Lt=bt,++Pt%6===0&&navigator.vibrate)try{navigator.vibrate(3)}catch{}Pt%25===0&&wt()>.5&&Nt()}}function N(){return(e.quiz||[]).filter(P=>P&&P.q&&(P.opts||[]).filter(Boolean).length>=2)}async function j({gate:P=!1}={}){let I=N();if(!I.length)return;let Y=s.hasVoice?.("img:quiz")?await s.getVoice("img:quiz"):null;return new Promise(q=>{let{m:tt,close:ot}=g("quiz"+(P?" gate":""),`
        <div class="card qz-card">
          <div class="qz-top"><span class="qz-step"></span><div class="qz-bar"><i></i></div></div>
          <h2 class="qz-q"></h2>
          <div class="qz-opts"></div>
          <p class="qz-msg"></p>
        </div>
        ${P?"":`<button class="egg-x" data-x>${mn("close")}</button>`}`,{lock:P}),pt=tt.querySelector(".qz-card"),xt=0,ft=0,Pt=()=>{let Bt=I[xt];tt.querySelector(".qz-step").textContent=`${P?"\u5148\u7B54\u5BF9\u624D\u80FD\u62C6\u793C\u7269 \xB7 ":""}\u7B2C ${xt+1} / ${I.length} \u9898`,tt.querySelector(".qz-bar i").style.width=`${xt/I.length*100}%`,tt.querySelector(".qz-q").textContent=Bt.q,tt.querySelector(".qz-msg").textContent="";let gt=tt.querySelector(".qz-opts");gt.innerHTML="",Bt.opts.forEach((wt,Nt)=>{if(!wt)return;let Ht=document.createElement("button");Ht.className="qz-opt",Ht.innerHTML=`<i>${"ABCD"[Nt]}</i><span>${on(wt)}</span>`,Ht.onclick=Mt=>{if(Mt.stopPropagation(),!pt.classList.contains("busy")){if(Nt===(Bt.a||0)){Ht.classList.add("right"),pt.classList.add("busy"),Te(880+xt*60);let bt=Ht.getBoundingClientRect();S(bt.left+bt.width/2,bt.top,10),setTimeout(()=>{pt.classList.remove("busy"),xt++,xt<I.length?(pt.classList.add("next"),setTimeout(()=>{pt.classList.remove("next"),Pt()},220)):Lt()},750)}else if(ft++,Ht.classList.add("wrong"),Ht.disabled=!0,pt.classList.remove("shake"),pt.offsetWidth,pt.classList.add("shake"),tt.querySelector(".qz-msg").textContent=["\u4E0D\u5BF9\u54E6\uFF0C\u518D\u60F3\u60F3\uFF5E","\u54FC\uFF0C\u8FD9\u90FD\u80FD\u9519\uFF01","\u518D\u7ED9\u4F60\u4E00\u6B21\u673A\u4F1A \u{1F624}","\u8BA4\u771F\u60F3\u60F3\u6211\u4EEC\u7684\u4E8B\uFF01"][Math.min(ft-1,3)],qe(220,.08,.4),navigator.vibrate)try{navigator.vibrate(80)}catch{}}},gt.appendChild(Ht)})},Lt=()=>{tt.querySelector(".qz-bar i").style.width="100%",pt.innerHTML=`<div class="qz-done"><div class="qz-medal">${ft?"\u{1F497}":"\u{1F4AF}"}</div>
          <h2>${ft?"\u5168\u90E8\u7B54\u5BF9\u5566":"\u6EE1\u5206\uFF01\u4E00\u9898\u90FD\u6CA1\u9519"}</h2>
          <p>${on(Dp(e))}</p>
          ${Y?`<div class="qz-gift"><img src="${Y}" alt=""><span>\u8F7B\u70B9\u63ED\u5F00</span></div>`:""}
          <button class="btn primary block" data-ok>${P?"\u53BB\u62C6\u793C\u7269 \u{1F381}":"\u6536\u4E0B\u4E86"}</button></div>`;let Bt=pt.getBoundingClientRect();S(Bt.left+Bt.width/2,Bt.top+Bt.height/3,40,"\u2665\u2726\u2605"),Te(1046),setTimeout(()=>Te(1318),180),setTimeout(()=>Te(1568),360),pt.querySelector("[data-ok]").onclick=wt=>{wt.stopPropagation(),ot(),q()};let gt=pt.querySelector(".qz-gift");gt&&(gt.onclick=wt=>{if(wt.stopPropagation(),gt.classList.contains("open"))return;gt.classList.add("open"),Te(1046);let Nt=gt.getBoundingClientRect();S(Nt.left+Nt.width/2,Nt.top+Nt.height/2,30,"\u2665\u2726\u2605")})};Pt(),P||tt.addEventListener("click",Bt=>{(Bt.target===tt||Bt.target.closest("[data-x]"))&&q()})})}let k=null,nt=0,st=!1,it=!!s.editor;function Q(){let P=String(e.words||"").split(`
`).map(I=>I.trim()).filter(Boolean);return P.length?P:_n(e).words}function ht(){if(!k||document.hidden||n.querySelector(".egg-modal")||t.focusIdx>=0)return;let P=Q(),I=document.createElement("span");I.className="fw-word",I.textContent=P[Math.floor(Math.random()*P.length)],Math.random()<.5?I.style.left=3+Math.random()*22+"%":I.style.right=3+Math.random()*22+"%",I.style.setProperty("--sway",(Math.random()-.5)*60+"px"),I.style.setProperty("--sz",(.85+Math.random()*.5).toFixed(2)),I.style.animationDuration=9+Math.random()*5+"s",I.onpointerdown=Y=>{if(Y.stopPropagation(),I.classList.contains("pop"))return;let q=I.getBoundingClientRect();I.classList.add("pop"),S(q.left+q.width/2,q.top+q.height/2,12,_n(e).pop),qe(1046+Math.random()*400,.1,.9),setTimeout(()=>I.remove(),500)},I.addEventListener("animationend",()=>I.remove()),k.appendChild(I)}function dt(){let P=e.eggWords&&it;if(P===st&&(!P||nt)){P&&et();return}if(st=P,clearInterval(nt),nt=0,!P){k?.remove(),k=null;return}k||(k=document.createElement("div"),k.id="float-words",n.appendChild(k)),et(),ht()}function et(){clearInterval(nt),nt=setInterval(ht,2600/Math.max(.3,e.wordsDensity||1))}function ct(P=!0){it=P,dt()}let mt=!1,yt=0,vt=null;function C(P){let I=P.accelerationIncludingGravity;!I||I.x==null||(vt&&Math.abs(I.x-vt.x)+Math.abs(I.y-vt.y)+Math.abs(I.z-vt.z)>32&&performance.now()-yt>3500&&(yt=performance.now(),V()),vt={x:I.x,y:I.y,z:I.z})}async function A(){if(!(!e.eggShake||mt||typeof DeviceMotionEvent>"u")){mt=!0;try{if(typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",C)}}function V(){if(t.giftRain(innerWidth<600?32:46),setTimeout(()=>t.fireworksShow(3,.3),1800),Te(988),setTimeout(()=>Te(1318),200),navigator.vibrate)try{navigator.vibrate([30,50,30,50,60])}catch{}e.shakeText&&setTimeout(()=>s.toast(e.shakeText,3400),600)}function G(){let P=[];return e.eggWish&&P.push(["wish","\u{1F3EE}","\u8BB8\u613F\u706F","\u5199\u4E0B\u5FC3\u613F\u653E\u98DE\u4E00\u76CF\u706F",y]),e.eggFortune&&P.push(["fortune","\u{1F38B}","\u65B0\u5E74\u7B7E","\u6447\u4E00\u6447\u7B7E\u7B52\u62BD\u4E00\u652F",b]),e.eggCoupon&&P.push(["coupon","\u{1F39F}\uFE0F",Hh(e),"\u70B9\u4E00\u5F20\uFF0C\u627E ta \u5151\u73B0",H]),e.eggScratch&&P.push(["scratch","\u{1FA99}",e.scratchTitle||"\u522E\u522E\u4E50","\u522E\u5F00\u6709\u60CA\u559C",O]),e.eggQuiz&&N().length&&!e.quizGate&&P.push(["quiz","\u{1F4AF}","\u9ED8\u5951\u95EE\u7B54",`${N().length} \u9053\u9898\uFF0C\u770B\u770B\u4F60\u591A\u61C2\u6211`,()=>j()]),e.eggShake&&P.push(["shake","\u{1F4F3}","\u793C\u7269\u96E8","\u6447\u4E00\u6447\u624B\u673A\uFF08\u6216\u70B9\u8FD9\u91CC\uFF09",()=>{A(),V()}]),P}function L(){let P=G(),{m:I,close:Y}=g("games",`
      <div class="gm-wrap">
        <h2>\u{1F381} \u5F69\u86CB\u5C0F\u6E38\u620F</h2>
        <div class="gm-grid">${P.map(([q,tt,ot,pt],xt)=>`<button data-g="${q}" style="--d:${xt*.05}s"><span class="gm-ic">${tt}</span><b>${on(ot)}</b><small>${on(pt)}</small></button>`).join("")}</div>
      </div>
      <button class="egg-x" data-x>${mn("close")}</button>`);I.querySelectorAll("[data-g]").forEach(q=>q.onclick=tt=>{tt.stopPropagation();let ot=P.find(pt=>pt[0]===q.dataset.g);Y(),setTimeout(()=>ot[4](),300)})}let B=document.createElement("button");B.id="ui-restore",B.title="\u663E\u793A\u754C\u9762",B.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8z"/><circle cx="12" cy="12" r="3"/></svg>',B.onclick=P=>{P.stopPropagation(),E(!1)},n.appendChild(B);function E(P){n.classList.toggle("ui-hidden",P),P&&(B.classList.add("wake"),setTimeout(()=>B.classList.remove("wake"),2200)),s.onChange&&s.onChange()}function F(){let P=[];return e.eggStar&&e.showStar&&P.push(`\u70B9\u4E00\u70B9\u6811\u9876\u7684${kh[e.topper]||"\u661F\u661F"}`),e.eggNotes&&P.push("\u6811\u4E0A\u6302\u7740\u5C0F\u4FE1\u5C01"),e.eggBells&&P.push("\u88C5\u9970\u7403\u4F1A\u54CD"),e.eggHearts&&P.push("\u957F\u6309\u5C4F\u5E55"),e.baseGifts&&P.push("\u70B9\u6811\u4E0B\u7684\u793C\u7269"),e.eggWords&&P.push("\u70B9\u98D8\u8FC7\u7684\u5B57"),e.eggShake&&P.push("\u6447\u4E00\u6447\u624B\u673A"),G().length&&P.push("\u5E95\u90E8\u300C\u5F69\u86CB\u300D\u91CC\u6709\u5C0F\u6E38\u620F"),P}function U(){let P=F();P.length&&s.toast(`\u{1F381} \u6811\u4E0A\u85CF\u7740\u5F69\u86CB\uFF1A${P.join(" \xB7 ")}`,4200)}let $=[];function z(){a(),$=e.eggNotes?Lp(e):[],t.setNotes($),d(),dt()}z();function J(){if(t.focusIdx>=0)return f(),!0;let P=t.frontPhotoIndex();return P<0||!t.photos.length?!1:(t.focus(P),d(),s.onChange&&s.onChange(),setTimeout(()=>{t.focusIdx===P&&f()},900),!0)}return{hideUI:E,flipOrFocus:J,openCoupons:H,openScratch:O,openQuiz:j,openGames:L,gameList:G,quizList:N,allowWords:ct,armShake:A,giftRain:V,onPick:v,onFocusedTap:()=>f(),onLongPress:x,openWish:y,openFortune:b,announce:U,refresh:z,syncHud:d,renderCounter:a}}var Gp=new TextEncoder,$h=new TextDecoder;function Wp(s,t){let e=s.length,n=new Uint8Array(e+3&-4);n.set(s);let i=new Uint32Array(n.buffer),r=new Uint32Array(t.slice(0,16).buffer),o=r[0]|1,a=r[1]|0,l=r[2]|0,c=r[3]|0;for(let h=0;h<i.length;h++){let u=c,d=o;c=l,l=a,a=d,u^=u<<11,u^=u>>>8,o=u^d^d>>>19,i[h]^=o}return n.subarray(0,e)}var sa=async s=>{let t=atob(s.replace(/\s+/g,"")),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e},Vp=s=>new Promise((t,e)=>{let n=new FileReader;n.onload=()=>t(String(n.result).split(",")[1]),n.onerror=()=>e(n.error),n.readAsDataURL(new Blob([s]))}),zg=s=>s.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((s.length+3)%4);async function qp(s){let t=crypto.getRandomValues(new Uint8Array(16)),e=await Vp(Wp(Gp.encode(s),t));return`<script type="application/octet-stream" id="xmas-enc" data-m="x" data-k="${await Vp(t)}">${e}<\/script>`}async function Xp(){let s=document.getElementById("xmas-data");if(s)return JSON.parse(s.textContent);let t=document.getElementById("xmas-enc");if(!t)throw new Error("\u6587\u4EF6\u91CC\u6CA1\u6709\u793C\u7269\u6570\u636E");let e=await sa(t.textContent.trim());if(t.dataset.m==="x")return JSON.parse($h.decode(Wp(e,await sa(t.dataset.k))));let n=location.hash.replace(/^#(k=)?/,"");if(!n)throw new Error("NOKEY");if(!crypto.subtle)throw new Error("\u8BF7\u7528 https \u94FE\u63A5\u6253\u5F00");let i=await crypto.subtle.importKey("raw",await sa(zg(n)),"AES-GCM",!1,["decrypt"]),r;try{r=await crypto.subtle.decrypt({name:"AES-GCM",iv:await sa(t.dataset.iv)},i,e)}catch{throw new Error("NOKEY")}return JSON.parse($h.decode(r))}var Zh=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[\s\-_/\\.,，。、:：'"年月日号]/g,""),Vg=15e4,Gg=s=>btoa(Array.from(s,t=>String.fromCharCode(t)).join("")),Yh=s=>Uint8Array.from(atob(s),t=>t.charCodeAt(0));async function Wg(s,t){let e=await crypto.subtle.importKey("raw",Gp.encode(Zh(s)),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:t,iterations:Vg,hash:"SHA-256"},e,256))}async function Kh(s,t,e){let n=e?Yh(e):await Wg(t,Yh(s.salt)),i=await crypto.subtle.importKey("raw",n,"AES-GCM",!1,["decrypt"]),r=await crypto.subtle.decrypt({name:"AES-GCM",iv:Yh(s.iv)},i,await sa(s.ct));return{data:JSON.parse($h.decode(r)),raw:Gg(n)}}var qg=async(s,t)=>(await fetch(`data:${t};base64,${s}`)).blob();function Xg(s){return!!$p(s)}async function jp(s,t,e="application/octet-stream"){let n=$p(s);if(n)return qg(n.textContent.trim(),e);let i=await fetch(new URL(s,t));if(!i.ok)throw new Error(`${s}: ${i.status}`);return i.blob()}var gi={bundle:"vendor/mediapipe/vision_bundle.mjs",loader:"vendor/mediapipe/wasm/vision_wasm_internal.js",wasm:"vendor/mediapipe/wasm/vision_wasm_internal.wasm",model:"models/hand_landmarker.task"},Yp={[gi.bundle]:"mp-bundle",[gi.loader]:"mp-loader",[gi.wasm]:"mp-wasm",[gi.model]:"mp-model"};function $p(s){return document.querySelector(`script[data-asset="${s}"]`)||Yp[s]&&document.getElementById(Yp[s])}function Zp(){if(!Xg(gi.model))return;let s=async(t,e)=>URL.createObjectURL(await jp(t,location.href,e));return async()=>{let t=await import(await s(gi.bundle,"text/javascript")),e={wasmLoaderPath:await s(gi.loader,"text/javascript"),wasmBinaryPath:await s(gi.wasm,"application/wasm")},n=new Uint8Array(await(await jp(gi.model,location.href)).arrayBuffer());return{vision:t,fileset:e,models:[{modelAssetBuffer:n}]}}}var jg=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#ff2442"/><text x="12" y="15.4" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff" font-family="-apple-system,'PingFang SC','Microsoft YaHei',sans-serif">\u5C0F\u7EA2\u4E66</text></svg>`,Yg="M13.2 4.5v10.3a3.1 3.1 0 1 1-2.4-3",$g="M13.2 4.5c.5 2.1 2 3.4 4.2 3.6",Jh=(s,t,e)=>`<g transform="translate(${s} ${t})" stroke="${e}"><path d="${Yg}"/><path d="${$g}"/></g>`,Zg=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#111"/><g fill="none" stroke-width="2.3" stroke-linecap="round">${Jh(-.7,-.7,"#25f4ee")}${Jh(.7,.7,"#fe2c55")}${Jh(0,0,"#fff")}</g></svg>`;function Kp(s){let t=document.getElementById("wm");if(!(s.wmOn&&(s.wmName||s.wmXhs||s.wmDy))){t?.remove();return}if(t||(t=document.createElement("div"),t.id="wm",document.body.appendChild(t)),t.className="wm-"+(s.wmPos||"tl"),t.innerHTML=(s.wmXhs?jg:"")+(s.wmDy?Zg:""),s.wmName){let n=document.createElement("span");n.textContent=s.wmName,t.appendChild(n)}t.title=`${s.wmXhs?"\u5C0F\u7EA2\u4E66":""}${s.wmXhs&&s.wmDy?" / ":""}${s.wmDy?"\u6296\u97F3":""}${s.wmName?"\uFF1A"+s.wmName:""}`}var ra=s=>String(s??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Jp(s){let{cfg:t,scene:e}=s,n=null,i=!1,r=[],o=(T,S)=>r.push(setTimeout(T,S)),a=()=>{r.forEach(clearTimeout),r=[]},l=T=>String(T||"").replace(/\r/g,"").split(`
`).map(S=>{let D=S.match(/^[ \t\u3000\u00a0]+/);return D&&[...D[0]].reduce((O,N)=>O+(N==="\u3000"?2:N==="	"?4:1),0)>4?S.slice(D[0].length):S}).join(`
`),c=()=>l(t.message),h=()=>!!(t.message||t.toName||t.fromName),u=()=>!!n&&n.classList.contains("show");function d(){let T=new Date,S=T.getMonth()===11&&(T.getDate()===24||T.getDate()===25);return`${T.getFullYear()} \u5E74 ${T.getMonth()+1} \u6708 ${T.getDate()} \u65E5${S?T.getDate()===24?" \xB7 \u5E73\u5B89\u591C":" \xB7 \u5723\u8BDE\u8282":""}`}function p(T,S,{speed:D,done:H}={}){let O=D||Math.max(22,Math.min(80,6e3/Math.max(1,S.length)));T.textContent="",T.classList.add("typing");let N=0,j=()=>{if(!n)return;if(N>=S.length){T.classList.remove("typing"),H&&H();return}T.textContent=S.slice(0,++N);let k=T.closest(".lt-scroll");k&&!(k._userAt&&performance.now()-k._userAt<2500)&&(k.scrollTop=k.scrollHeight),o(j,/[，。！？、,.!?\n…]/.test(S[N-1])?O*4:O)};j()}function f(){if(!n||!n.classList.contains("lt-text"))return;let T=innerWidth>innerHeight*1.05;if(n.classList.toggle("land",T),n.classList.toggle("port",!T),!(s.canShift&&!s.canShift()))if(T){let S=n.offsetWidth+innerWidth*.05;e.setShift(S/2,0,1),document.documentElement.style.setProperty("--shift",S+"px")}else{let S=innerHeight*.42;e.setShift(0,S/2,innerHeight/Math.max(120,innerHeight-S)*.92),document.documentElement.style.setProperty("--shift","0px")}}function g(){s.canShift&&!s.canShift()||(e.setShift(0,0,1),document.documentElement.style.setProperty("--shift","0px"))}addEventListener("resize",()=>{u()&&f()});function m(){n=document.createElement("section"),n.className="lt-root lt-text",n.innerHTML=`
      <button class="lt-x" title="\u6536\u8D77">\xD7</button>
      ${t.toName?'<p class="lt-to"></p>':""}
      <div class="lt-scroll"><p class="lt-msg"></p></div>
      ${t.fromName?'<p class="lt-sign"></p>':""}`,document.body.appendChild(n),n.querySelector(".lt-x").onclick=M,f(),requestAnimationFrame(()=>n&&n.classList.add("show"));let T=n.querySelector(".lt-to"),S=n.querySelector(".lt-msg"),D=n.querySelector(".lt-sign"),H=()=>{T&&(T.textContent=`To ${t.toName}\uFF1A`),S.textContent=c(),D&&(D.textContent=`\u2014\u2014 ${t.fromName}`,D.classList.add("on"))};if(i){H(),f();return}i=!0;let O=()=>{D&&(D.textContent=`\u2014\u2014 ${t.fromName}`,D.classList.add("on"))},N=()=>t.message?p(S,c(),{done:()=>o(O,300)}):O();o(()=>T?p(T,`To ${t.toName}\uFF1A`,{speed:90,done:()=>o(N,350)}):N(),500)}function v(T){n=document.createElement("div"),n.className="lt-root lt-modal"+(T?" with-env":"");let S=new Date().getFullYear();n.innerHTML=`
      <div class="lt-stage">
        ${T?'<div class="lt-env lt-env-b"><div class="lt-env-back"></div><div class="lt-env-flap"></div></div>':""}
        <article class="lt-paper">
          <button class="lt-close" title="\u6536\u8D77\uFF0C\u53EF\u4EE5\u5728\u4E0B\u9762\u300C\u4FE1\u300D\u91CC\u518D\u770B" aria-label="\u5173\u95ED">\xD7</button>
          <i class="lt-corner tl"></i><i class="lt-corner tr"></i><i class="lt-corner bl"></i><i class="lt-corner br"></i>
          <p class="lt-orn"><span></span>\u2726<span></span></p>
          <p class="lt-kicker">MERRY CHRISTMAS \xB7 ${S}</p>
          <h2 class="lt-title">${ra(t.letterTitle||"\u5723\u8BDE\u5FEB\u4E50")}</h2>
          <div class="lt-scroll">
            ${t.toName?`<p class="lt-to">\u4EB2\u7231\u7684 ${ra(t.toName)}\uFF1A</p>`:""}
            <p class="lt-msg"></p>
          </div>
          <div class="lt-sign">${t.fromName?`<b>${ra(t.fromName)} \xB7 \u656C\u4E0A</b>`:""}<small>${d()}</small></div>
          <button class="lt-ok">${ra(t.letterButton||"\u6536\u4E0B\u8FD9\u4EFD\u5FC3\u610F")} \u2726</button>
        </article>
        ${T?`<div class="lt-env lt-env-f"><div class="lt-env-front"></div>
          <button class="lt-seal" title="\u62C6\u5F00">${ra((t.toName||"\u2665").slice(0,1))}</button><p class="lt-env-tip">\u8F7B\u70B9\u706B\u6F06\uFF0C\u62C6\u5F00\u8FD9\u5C01\u4FE1</p></div>`:""}
      </div>`,document.body.appendChild(n);let D=n.querySelector(".lt-msg");n.querySelector(".lt-ok").onclick=M,n.querySelector(".lt-close").onclick=st=>{st.stopPropagation(),M()};let H=n.querySelector(".lt-scroll"),O=()=>{H._userAt=performance.now()};H.addEventListener("touchstart",O,{passive:!0}),H.addEventListener("touchmove",O,{passive:!0}),H.addEventListener("wheel",O,{passive:!0});let N=()=>n&&n.querySelector(".lt-close").classList.add("on");n.addEventListener("click",st=>{st.target===n&&n.classList.contains("free")&&M()});let j=()=>{if(i||!t.message){D.textContent=c(),n.querySelector(".lt-sign").classList.add("on"),n.querySelector(".lt-ok").classList.add("on"),N();return}i=!0,p(D,c(),{done:()=>{n.querySelector(".lt-sign").classList.add("on"),N(),o(()=>n&&n.querySelector(".lt-ok").classList.add("on"),400)}})};if(requestAnimationFrame(()=>requestAnimationFrame(()=>n&&n.classList.add("show"))),!T){n.classList.add("free"),er(.4),o(j,700);return}let k=!1,nt=()=>{k||!n||(k=!0,n.classList.add("open"),er(.5),o(()=>n&&n.classList.add("rise"),650),o(()=>{n&&(n.classList.add("free"),Te(988))},1500),o(j,2300))};n.querySelector(".lt-seal").onclick=st=>{st.stopPropagation(),nt()},n.querySelector(".lt-env-f").onclick=nt,o(nt,3200)}function x(){h()&&(u()||(a(),n?.remove(),t.letterStyle==="text"?m():v(t.letterStyle!=="card"),s.onChange&&s.onChange()))}let y=!1;function M(){if(!n)return;let T=n;!y&&s.onFirstClose&&(y=!0,setTimeout(s.onFirstClose,450)),a(),T.classList.remove("show"),T.classList.add("closing"),T.classList.contains("lt-text")&&g(),setTimeout(()=>T.remove(),600),n=null,s.onChange&&s.onChange()}function _(){u()?M():x()}function b(){M(),i=!1}return{open:x,close:M,toggle:_,isOpen:u,reset:b,has:h}}var vi=s=>`${(+s).toFixed(1)}\xD7`,aa=s=>`${Math.round(s*100)}%`,Me=(s,t,e,n,i,r)=>({type:"range",key:s,label:t,min:e,max:n,step:i,fmt:r}),Qh=(s,t)=>({type:"toggle",key:s,label:t}),Kg=(s,t)=>({type:"color",key:s,label:t}),Yo=s=>({type:"sec",title:s}),$o={gesture:{name:"\u624B\u52BF",items:[Me("sensitivity","\u634F\u5408\u7075\u654F\u5EA6",.6,1.6,.05,vi),Me("handRotate","\u79FB\u52A8\u624B\u638C\u65CB\u8F6C\uFF080 = \u5173\u95ED\uFF09",0,3,.1,vi),Me("waveSpin","\u5DE6\u53F3\u6446\u624B\u7529\u52A8\uFF080 = \u5173\u95ED\uFF09",0,3,.1,vi),Qh("showPreview","\u663E\u793A\u6444\u50CF\u5934\u5C0F\u7A97"),Yo("\u624B\u52BF \u2192 \u52A8\u4F5C"),{type:"mapping"}]},fx:{name:"\u7279\u6548",items:[Me("scatterRange","\u6563\u5F00\u8303\u56F4",.6,1.8,.05,vi),Me("morphSpeed","\u53D8\u5F62\u901F\u5EA6",.3,3,.1,vi),Yo("\u5149\u6548"),Me("bloom","\u8F89\u5149\u5F3A\u5EA6",0,3,.05,s=>(+s).toFixed(2)),Me("twinkle","\u95EA\u70C1",0,1.5,.05,aa),Me("particleSize","\u7C92\u5B50\u5927\u5C0F",.4,2.5,.05,vi),Me("autoRotate","\u81EA\u52A8\u65CB\u8F6C\uFF08\u8D1F\u6570\u53CD\u5411\uFF09",-1,1,.05,s=>(+s).toFixed(2)),Yo("\u6C1B\u56F4"),Me("snow","\u96EA\u82B1\u6570\u91CF",0,5e3,100,s=>s),Me("snowSpeed","\u4E0B\u96EA\u901F\u5EA6",0,3,.1,vi),Me("snowSize","\u96EA\u82B1\u5927\u5C0F\uFF08\u5C0F = \u96EA\u7C92\uFF0C\u5927 = \u9E45\u6BDB\u5927\u96EA\uFF09",0,1,.05,aa),Qh("showStarfield","\u8FDC\u5904\u661F\u7A7A"),Qh("showAurora","\u6781\u5149"),Kg("auroraColor","\u6781\u5149\u989C\u8272")]},light:{name:"\u5149\u6548",items:[Me("bloom","\u8F89\u5149\u5F3A\u5EA6",0,3,.05,s=>(+s).toFixed(2)),Me("twinkle","\u95EA\u70C1",0,1.5,.05,aa),Me("particleSize","\u7C92\u5B50\u5927\u5C0F",.4,2.5,.05,vi),Me("autoRotate","\u81EA\u52A8\u65CB\u8F6C\uFF08\u8D1F\u6570\u53CD\u5411\uFF09",-1,1,.05,s=>(+s).toFixed(2)),Me("snowSize","\u96EA\u82B1\u5927\u5C0F\uFF08\u5C0F = \u96EA\u7C92\uFF0C\u5927 = \u9E45\u6BDB\u5927\u96EA\uFF09",0,1,.05,aa)]},shape:{name:"\u6811\u578B",items:[Me("height","\u9AD8\u5EA6",6,14,.5,s=>s),Me("width","\u5BBD\u5EA6",2.5,6,.1,s=>(+s).toFixed(1)),Me("particles","\u7C92\u5B50\u6570\u91CF",4e3,6e4,1e3,s=>`${Math.round(s/1e3)}k`),Me("layers","\u5C42\u6570\uFF08\u5C42\u53E0 / \u5EFA\u6A21\u6811\uFF09",3,10,1,s=>s),Yo("\u88C5\u9970"),Me("ornaments","\u88C5\u9970\u6570\u91CF",0,400,5,s=>s),Me("ornamentSize","\u88C5\u9970\u5927\u5C0F",.4,2,.05,vi),Me("giftRatio","\u793C\u7269\u76D2\u6BD4\u4F8B",0,.7,.05,aa)]}},Qp=s=>"g"+s[0].toUpperCase()+s.slice(1),tf={particles:"P",layers:"POL",height:"POL",width:"POL",ornaments:"O",ornamentSize:"O",giftRatio:"O",scatterRange:"X",snow:"N",quality:"QPO"};function ef(s){let t=[];for(let e of s)for(let n of $o[e].items)if(n.key&&t.push(n.key),n.type==="mapping")for(let i of Object.keys(ia))t.push(Qp(i));return t}var De=(s,t={},...e)=>{let n=document.createElement(s);for(let[i,r]of Object.entries(t))r!=null&&(i==="class"?n.className=r:i.startsWith("on")?n[i]=r:n.setAttribute(i,r));for(let i of e)i!=null&&n.append(i);return n};function nf(s,t,e){let n=document.createDocumentFragment();for(let i of $o[s].items){if(i.type==="sec"){n.append(De("div",{class:"sec-title"},i.title));continue}if(i.type==="range"){let r=t[i.key]??Oi[i.key],o=De("span",{class:"val"},String(i.fmt(r))),a=De("input",{type:"range",min:i.min,max:i.max,step:i.step});a.value=r;let l=()=>a.style.setProperty("--p",`${(a.value-i.min)/(i.max-i.min)*100}%`);l(),a.oninput=()=>{let c=parseFloat(a.value);o.textContent=i.fmt(c),l(),e(i.key,c)},n.append(De("div",{class:"ctl"},De("label",{},i.label),o,a))}else if(i.type==="toggle"){let r=De("input",{type:"checkbox"});r.checked=!!(t[i.key]??Oi[i.key]),r.onchange=()=>e(i.key,r.checked),n.append(De("div",{class:"ctl"},De("label",{},i.label),De("label",{class:"switch"},r,De("span"))))}else if(i.type==="color"){let r=De("input",{type:"color"});r.value=t[i.key]??Oi[i.key],r.oninput=()=>e(i.key,r.value),n.append(De("div",{class:"ctl"},De("label",{},i.label),De("div",{class:"color"},r)))}else if(i.type==="mapping")for(let[r,o]of Object.entries(ia)){let a=Qp(r),l=De("select");for(let[c,h]of Object.entries(Wo))l.append(De("option",{value:c},h));l.value=t[a]??Oi[a],l.onchange=()=>e(a,l.value),n.append(De("div",{class:"map-row"},De("span",{class:"emo"},o.icon),De("span",{},o.name),l))}}return n}var Jg=["classic","sakura","ice"],Qg=[["trail","\u5149\u8F68\u7EC7\u6811"],["rose","\u73AB\u7470\u82B1\u96E8"]],eu=3,rf="xmas-free-draft-v1",af=[["nebula","\u661F\u4E91"],["snowflake","\u96EA\u82B1"],["maple","\u4E00\u7247\u67AB\u53F6"]],tv="\u66F4\u591A\u7167\u7247\u3001\u7167\u7247\u80CC\u9762\u3001\u4E00\u5C01\u4FE1\u3001\u6536\u793C\u4EBA\u53E3\u4EE4\u3001\u6811\u4E0A\u7684\u5F69\u86CB\u3001\u9694\u7A7A\u624B\u52BF\u3001\u66F4\u591A\u4E3B\u9898\u548C\u81EA\u5DF1\u642D\u914D\u989C\u8272\u3001\u66F4\u591A\u5F00\u573A\u548C\u6563\u5F00\u5F62\u72B6\u3001\u7EAA\u5FF5\u65E5\u8BA1\u65F6\u3001\u8BED\u97F3\u548C\u6B4C";function of(s,t){let e=nn[t.theme]?t.theme:"classic",{name:n,...i}=nn[e],r=(t.toName||"").trim();return{...s,cfg:{...s.cfg,...i,theme:e,intro:t.intro||"trail",scatterShape:af.some(o=>o[0]===t.scatter)?t.scatter:"nebula",toName:r,title:"Merry Christmas",subtitle:r?`\u9001\u7ED9 ${r}`:"\u5723\u8BDE\u5FEB\u4E50"},photos:(t.photos||[]).slice(0,eu).map(o=>({src:o}))}}var ev=()=>{try{return JSON.parse(localStorage.getItem(rf))||{}}catch{return{}}},nv=s=>{try{return localStorage.setItem(rf,JSON.stringify(s)),!0}catch{return!1}};async function iv(s,t=1e3){let e;try{e=await createImageBitmap(s,{imageOrientation:"from-image"})}catch{e=await new Promise((l,c)=>{let h=new Image;h.onload=()=>l(h),h.onerror=()=>c(new Error("\u8BFB\u4E0D\u4E86\u8FD9\u5F20\u56FE\u7247")),h.src=URL.createObjectURL(s)})}let n=e.width||e.naturalWidth,i=e.height||e.naturalHeight,r=Math.min(1,t/Math.max(n,i)),o=document.createElement("canvas");return o.width=Math.round(n*r),o.height=Math.round(i*r),o.getContext("2d").drawImage(e,0,0,o.width,o.height),o.toDataURL("image/jpeg",.85)}var sv=`
.fr{position:fixed;inset:0;z-index:200;overflow-y:auto;-webkit-overflow-scrolling:touch;background:radial-gradient(120% 80% at 50% 0%,#2a0d18 0%,#0b0610 55%,#05030a 100%);color:#f3e9dc;font:15px/1.6 -apple-system,'PingFang SC','Microsoft YaHei',sans-serif}
.fr *{box-sizing:border-box}
.fr .in{max-width:520px;margin:0 auto;padding:28px 18px 120px}
.fr header{text-align:center;margin:6px 0 18px}
.fr header .k{font:italic 34px 'Great Vibes',Georgia,serif;color:#f5cf7a;text-shadow:0 0 18px rgba(255,190,90,.35)}
.fr header h1{font-size:21px;letter-spacing:.25em;margin:2px 0 4px;font-weight:600}
.fr header p{color:#b9a99a;font-size:13px;margin:0}
.fr .card{border:1px solid rgba(255,220,170,.14);background:rgba(255,255,255,.035);border-radius:18px;padding:16px;margin:14px 0}
.fr .lb{font-weight:600;margin-bottom:8px;display:flex;align-items:baseline;gap:8px}
.fr .lb small{color:#a8998b;font-weight:400;font-size:12px}
.fr input[type=text]{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,220,170,.2);background:rgba(0,0,0,.35);color:#fff;font-size:16px;outline:none}
.fr input[type=text]:focus{border-color:#f5cf7a}
.fr .chips{display:flex;flex-wrap:wrap;gap:8px}
.fr .chip{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;border:1px solid rgba(255,220,170,.2);background:rgba(255,255,255,.04);color:#f3e9dc;font-size:14px;cursor:pointer}
.fr .chip.on{border-color:#f5cf7a;background:linear-gradient(180deg,rgba(200,16,46,.4),rgba(120,20,40,.15));box-shadow:0 0 0 1px #f5cf7a inset}
.fr .chip i{display:inline-flex;gap:2px}.fr .chip i b{width:10px;height:10px;border-radius:50%;display:block}
.fr .slots{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.fr .slot{position:relative;aspect-ratio:3/4;border-radius:14px;border:1px dashed rgba(255,220,170,.35);display:grid;place-items:center;color:#c9b8a6;font-size:13px;background:rgba(0,0,0,.25) center/cover no-repeat;cursor:pointer;text-align:center}
.fr .slot.has{border-style:solid}
.fr .slot .x{position:absolute;top:-8px;right:-8px;width:26px;height:26px;border-radius:50%;border:0;background:#c8102e;color:#fff;font-size:15px;line-height:26px;cursor:pointer}
.fr .more{font-size:14px;line-height:1.7;color:#f3e9dc}.fr .more span{color:#9a948c;font-size:12.5px}
.fr .tip{font-size:12.5px;color:#b9a99a;line-height:1.7}
.fr .bar{position:fixed;left:0;right:0;bottom:0;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(5,3,10,0),rgba(5,3,10,.95) 35%);display:flex;gap:10px;justify-content:center;z-index:201}
.fr .btn{flex:1;max-width:240px;padding:14px;border-radius:999px;border:0;font-size:16px;font-weight:600;cursor:pointer}
.fr .btn.go{background:linear-gradient(180deg,#e2384f,#a40f2a);color:#fff;box-shadow:0 6px 24px rgba(200,16,46,.4)}
.fr .btn.ghost{background:rgba(255,255,255,.08);color:#f3e9dc;border:1px solid rgba(255,220,170,.25)}
.fr-toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:rgba(20,10,16,.92);color:#fff;padding:10px 16px;border-radius:999px;font:14px -apple-system,'PingFang SC',sans-serif;z-index:300;pointer-events:none;max-width:86vw;text-align:center}
.fr-modal{position:fixed;inset:0;z-index:300;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:20px}
.fr-modal .box{max-width:420px;width:100%;background:#160b12;border:1px solid rgba(255,220,170,.2);border-radius:20px;padding:20px;color:#f3e9dc;font:15px/1.7 -apple-system,'PingFang SC',sans-serif}
.fr-modal h3{margin:0 0 8px;font-size:18px}.fr-modal .acts{display:flex;gap:10px;margin-top:14px}
.fr-back{position:fixed;top:calc(10px + env(safe-area-inset-top));right:10px;z-index:250;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.fr-back button{white-space:nowrap;padding:7px 13px;font-size:13px!important;border-radius:999px;border:1px solid rgba(255,220,170,.35);background:rgba(15,8,14,.75);color:#fff;font:14px -apple-system,'PingFang SC',sans-serif;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);cursor:pointer}
`,kt=(s,t={},...e)=>{let n=document.createElement(s);for(let[i,r]of Object.entries(t))r!=null&&(i==="class"?n.className=r:i.startsWith("on")?n.addEventListener(i.slice(2),r):n.setAttribute(i,r));for(let i of e.flat())i!=null&&n.append(i);return n};function Zo(s,t=2200){let e=kt("div",{class:"fr-toast"},s);document.body.append(e),setTimeout(()=>e.remove(),t)}var rv=()=>new Promise(s=>{let t=kt("input",{type:"file",accept:"image/*"});t.onchange=()=>s(t.files[0]||null),t.click()});async function sf(s,t,e){let n=of(t,e);n.cfg={...n.cfg,freeMade:!0};let i=await qp(JSON.stringify(n)),r=document.getElementById("xmas-enc"),o=s.indexOf(r.outerHTML);if(o<0)throw new Error("\u6A21\u677F\u6587\u4EF6\u4E0D\u5B8C\u6574\uFF0C\u8BF7\u91CD\u65B0\u4E0B\u8F7D");let a=s.slice(0,o)+i+s.slice(o+r.outerHTML.length),l=n.cfg.toName;a=a.replace(/<title>[^<]*<\/title>/,`<title>${l?"\u9001\u7ED9"+l.replace(/[<&>]/g,"")+"\u7684\u5723\u8BDE\u793C\u7269":"\u4E00\u4EFD\u5723\u8BDE\u793C\u7269"} \u{1F381}</title>`);let c=`${l?`\u5723\u8BDE\u793C\u7269-\u7ED9${l}`:"\u5723\u8BDE\u793C\u7269"}.html`.replace(/[\\/:*?"<>|]/g,"");return{file:new File([a],c,{type:"text/html"}),name:c}}async function tu(s){if(window.claude&&window.claude.use)try{let i=await window.claude.use("downloads");if(i)return await i.save({filename:s.name,data:s}),"download"}catch{}if(matchMedia("(pointer: coarse)").matches&&navigator.canShare&&navigator.canShare({files:[s]}))try{return await navigator.share({files:[s],title:s.name}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancel"}if(location.protocol==="file:"&&window.showSaveFilePicker)try{let r=await(await showSaveFilePicker({suggestedName:s.name,types:[{description:"\u7F51\u9875\u6587\u4EF6",accept:{"text/html":[".html"]}}]})).createWritable();return await r.write(s),await r.close(),"download"}catch(i){if(i&&i.name==="AbortError")return"cancel"}let e=URL.createObjectURL(s),n=kt("a",{href:e,download:s.name});return document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),6e4),"download"}async function lf({data:s,snapshot:t}){document.head.append(kt("style",{},sv));let e=Object.assign({toName:"",theme:"classic",intro:"trail",scatter:"nebula",photos:[]},ev()),n=()=>{let f=kt("div",{class:"fr-back"},kt("button",{type:"button",onclick:()=>location.reload()},"\u2190 \u8FD4\u56DE\u4FEE\u6539"),kt("button",{type:"button",onclick:async()=>{let{file:m}=await sf(t,s,e);await tu(m)}},"\u751F\u6210\u793C\u7269\u6587\u4EF6")),g=()=>document.body.append(f);return document.readyState==="loading"?addEventListener("DOMContentLoaded",g):g(),of(s,e)},i,r=new Promise(f=>{i=f});document.getElementById("boot")?.remove();let o=()=>{nv(e)||Zo("\u624B\u673A\u5B58\u50A8\u7A7A\u95F4\u4E0D\u591F\uFF0C\u8349\u7A3F\u6CA1\u4FDD\u5B58\u4E0A")},a=(f,g)=>{let m=kt("div",{class:"chips"});for(let[v,x,y]of f){let M=kt("button",{type:"button",class:"chip"+(e[g]===v?" on":"")},y?kt("i",{},...y.map(_=>{let b=kt("b");return b.style.background=_,b})):null,x);M.onclick=()=>{e[g]=v,m.querySelectorAll(".chip").forEach(_=>_.classList.toggle("on",_===M)),o()},m.append(M)}return m},l=kt("input",{type:"text",maxlength:"12",placeholder:"\u6BD4\u5982\uFF1A\u5C0F\u7EA2\u3001\u5B9D\u8D1D\u3001\u8001\u7238"});l.value=e.toName,l.oninput=()=>{e.toName=l.value,o()};let c=kt("div",{class:"slots"}),h=()=>{c.innerHTML="";for(let f=0;f<eu;f++){let g=e.photos[f],m=kt("div",{class:"slot"+(g?" has":"")},g?null:`\uFF0B
\u7B2C ${f+1} \u5F20`);m.style.whiteSpace="pre-line",g&&(m.style.backgroundImage=`url(${g})`,m.append(kt("button",{type:"button",class:"x",onclick:v=>{v.stopPropagation(),e.photos.splice(f,1),o(),h()}},"\xD7"))),m.onclick=async()=>{let v=await rv();if(v)try{let x=await iv(v);g?e.photos[f]=x:e.photos.push(x),o(),h()}catch(x){Zo(x.message||"\u8BFB\u4E0D\u4E86\u8FD9\u5F20\u56FE\u7247")}},c.append(m)}};h();let u=kt("div",{class:"fr"},kt("div",{class:"in"},kt("header",{},kt("div",{class:"k"},"Merry Christmas"),kt("h1",{},"\u505A\u4E00\u68F5\u5723\u8BDE\u6811"),kt("p",{},"\u586B\u597D\u540D\u5B57\u3001\u653E\u4E0A\u7167\u7247\uFF0C\u751F\u6210\u4E00\u4E2A\u6587\u4EF6\u53D1\u7ED9 ta")),kt("div",{class:"card"},kt("div",{class:"lb"},"\u9001\u7ED9\u8C01",kt("small",{},"\u4F1A\u5199\u5728\u793C\u7269\u76D2\u548C\u6811\u4E0A")),l),kt("div",{class:"card"},kt("div",{class:"lb"},"\u4E3B\u9898\u914D\u8272"),a(Jg.map(f=>[f,nn[f].name,[nn[f].foliageB,nn[f].orn1,nn[f].star]]),"theme")),kt("div",{class:"card"},kt("div",{class:"lb"},"\u5F00\u573A\u52A8\u753B"),a(Qg.map(([f,g])=>[f,g]),"intro")),kt("div",{class:"card"},kt("div",{class:"lb"},"\u6563\u5F00\u7684\u5F62\u72B6",kt("small",{},"\u70B9\u300C\u6563\u5F00\u300D\u65F6\u53D8\u6210\u7684\u6837\u5B50")),a(af.map(([f,g])=>[f,g]),"scatter")),kt("div",{class:"card"},kt("div",{class:"lb"},"\u6302\u5728\u6811\u4E0A\u7684\u7167\u7247",kt("small",{},`\u6700\u591A ${eu} \u5F20`)),c,kt("p",{class:"tip",style:"margin:10px 0 0"},"\u8FD9\u4E2A\u7248\u672C\u6CA1\u6709\u53E3\u4EE4\uFF0C\u62FF\u5230\u6587\u4EF6\u7684\u4EBA\u90FD\u80FD\u6253\u5F00\uFF0C\u522B\u653E\u592A\u79C1\u5BC6\u7684\u7167\u7247\u3002")),kt("div",{class:"card more"},"\u60F3\u8981\u5B8C\u6574\u7248\u8BF7\u544A\u8BC9\u4F5C\u8005",kt("span",{},`\uFF08${tv}\uFF09`)),kt("div",{class:"card tip"},kt("b",{style:"color:#f3e9dc"},"\u600E\u4E48\u53D1\u7ED9 ta\uFF1A"),kt("br"),"\u5B89\u5353\uFF1A\u70B9\u300C\u751F\u6210\u793C\u7269\u6587\u4EF6\u300D\uFF0C\u4FDD\u5B58\u540E\u5728\u5FAE\u4FE1\u91CC\u5F53\u6587\u4EF6\u53D1\u9001\u3002",kt("br"),"iPhone\uFF1A\u5728\u5FAE\u4FE1\u6216\u300C\u6587\u4EF6\u300D\u91CC\u70B9\u5F00\u53EA\u80FD\u9884\u89C8\u3001\u52A8\u4E0D\u8D77\u6765\u3002\u8BF7\u7528 Safari \u6253\u5F00 tibai5.github.io/gifts/free/ \u5728\u7EBF\u5236\u4F5C\uFF0C\u751F\u6210\u540E\u9009\u300C\u5B58\u50A8\u5230\u201C\u6587\u4EF6\u201D\u300D\uFF0C\u518D\u5728\u5FAE\u4FE1\u91CC\u9009\u6587\u4EF6\u53D1\u9001\u3002",kt("br"),"ta \u6536\u5230\u540E\uFF1A\u5B89\u5353\u5728\u5FAE\u4FE1\u91CC\u70B9\u53F3\u4E0A\u89D2\u300C\u7528\u5176\u4ED6\u5E94\u7528\u6253\u5F00\u300D\u9009\u6D4F\u89C8\u5668\uFF1BiPhone \u5148\u628A\u6587\u4EF6\u5B58\u5230\u300C\u6587\u4EF6\u300D\uFF0C\u518D\u7528 Safari \u6253\u5F00 tibai5.github.io/gifts/open/ \u9009\u8FD9\u4E2A\u6587\u4EF6\u3002\u6253\u4E0D\u5F00\u65F6\uFF0C\u6587\u4EF6\u91CC\u4E5F\u4F1A\u663E\u793A\u8FD9\u4E9B\u6B65\u9AA4\u3002"))),d=kt("button",{type:"button",class:"btn ghost",onclick:()=>{o(),u.remove(),i(n())}},"\u9884\u89C8\u6548\u679C"),p=kt("button",{type:"button",class:"btn go"},"\u751F\u6210\u793C\u7269\u6587\u4EF6");return p.onclick=async()=>{if(!e.toName.trim()){Zo("\u5148\u5199\u4E0A\u9001\u7ED9\u8C01\u5427"),l.focus();return}p.disabled=!0,p.textContent="\u6B63\u5728\u751F\u6210\u2026";try{let{file:f}=await sf(t,s,e);if(await tu(f)!=="cancel"){let m=kt("div",{class:"fr-modal",onclick:v=>{v.target===m&&m.remove()}},kt("div",{class:"box"},kt("h3",{},"\u505A\u597D\u5566 \u{1F384}"),kt("p",{},`\u6587\u4EF6\u300C${f.name}\u300D\u5DF2\u7ECF\u751F\u6210\u3002`),kt("p",{class:"tip"},"\u5982\u679C\u6CA1\u770B\u5230\u4E0B\u8F7D\uFF0CiPhone \u8BF7\u7528 Safari \u6253\u5F00\u8FD9\u4E2A\u6587\u4EF6\u518D\u8BD5\uFF1B\u7535\u8111\u5728\u6D4F\u89C8\u5668\u7684\u4E0B\u8F7D\u5217\u8868\u91CC\u627E\u3002"),kt("div",{class:"acts"},kt("button",{type:"button",class:"btn ghost",onclick:()=>m.remove()},"\u597D\u7684"),kt("button",{type:"button",class:"btn go",onclick:()=>tu(f)},"\u518D\u4FDD\u5B58\u4E00\u6B21"))));document.body.append(m)}}catch(f){Zo("\u751F\u6210\u5931\u8D25\uFF1A"+(f.message||f))}p.disabled=!1,p.textContent="\u751F\u6210\u793C\u7269\u6587\u4EF6"},u.append(kt("div",{class:"bar"},d,p)),document.body.append(u),r}var av=`<!DOCTYPE html>
`+document.documentElement.outerHTML;async function ov(s){let t="gift-pass-"+s.salt,e=null;try{e=localStorage.getItem(t)}catch{}if(e)try{return(await Kh(s,null,e)).data}catch{try{localStorage.removeItem(t)}catch{}}let n=document.getElementById("boot");n.innerHTML="";let i=document.createElement("form");i.className="pass-lock",i.innerHTML=`<div class="pl-ic">\u{1F381}</div><h2>\u6709\u4E00\u4EFD\u793C\u7269\u5728\u7B49\u4F60</h2><p class="pl-hint"></p>
    <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="\u8F93\u5165\u53E3\u4EE4" required>
    <button>\u6253\u5F00\u793C\u7269</button><p class="pl-err"></p>`,i.querySelector(".pl-hint").textContent=s.hint?"\u63D0\u793A\uFF1A"+s.hint:"\u8BF7\u8F93\u5165\u9001\u793C\u4EBA\u544A\u8BC9\u4F60\u7684\u53E3\u4EE4",n.appendChild(i);let r=i.querySelector("input"),o=i.querySelector(".pl-err"),a=i.querySelector("button");return setTimeout(()=>r.focus(),300),new Promise(l=>{i.onsubmit=async c=>{if(c.preventDefault(),!!Zh(r.value)){a.disabled=!0,o.textContent="";try{let{data:h,raw:u}=await Kh(s,r.value);try{localStorage.setItem(t,u)}catch{}i.classList.add("ok"),setTimeout(()=>{n.innerHTML="\u6B63\u5728\u6253\u5F00\u793C\u7269\u2026",l(h)},450)}catch{o.textContent="\u53E3\u4EE4\u4E0D\u5BF9\uFF0C\u518D\u60F3\u60F3\uFF5E",i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake"),navigator.vibrate&&navigator.vibrate(60),a.disabled=!1,r.select()}}}})}var ke;try{ke=await Xp()}catch(s){let t=document.getElementById("boot");throw t&&(t.innerHTML=s.message==="NOKEY"?'<div style="text-align:center;line-height:2;letter-spacing:.1em">\u{1F381}<br>\u94FE\u63A5\u4E0D\u5B8C\u6574\uFF0C\u6253\u4E0D\u5F00\u8FD9\u4EFD\u793C\u7269<br><small style="opacity:.6">\u8BF7\u590D\u5236\u5B8C\u6574\u7684\u94FE\u63A5\uFF08\u5305\u62EC # \u540E\u9762\u7684\u90E8\u5206\uFF09\u518D\u6253\u5F00</small></div>':`<div style="text-align:center;line-height:2">\u{1F381}<br>\u793C\u7269\u6253\u4E0D\u5F00\u4E86\uFF1A${String(s.message||s).replace(/</g,"&lt;")}</div>`),s}ke.locked&&(ke=await ov(ke.locked));ke.cfg&&ke.cfg.freeMode&&!ke.cfg.freeMade&&(ke=await lf({data:ke,snapshot:av}));var Ut={...Oi,...ke.cfg},cu=Ut.freeMode?["light"]:Ut.exportGestures?["gesture","fx"]:["fx"],lv=new Set(ef(cu)),au="gift-tune-"+[...JSON.stringify(ke.cfg)].reduce((s,t)=>s*31+t.charCodeAt(0)|0,7).toString(36),rs={};try{rs=JSON.parse(localStorage.getItem(au)||"{}")}catch{rs={}}for(let[s,t]of Object.entries(rs))lv.has(s)&&(Ut[s]=t);document.title=(Ut.toName?`\u9001\u7ED9${Ut.toName}\u7684\u5723\u8BDE\u793C\u7269`:"\u4E00\u4EFD\u5723\u8BDE\u793C\u7269")+" \u{1F381}";var Ue=s=>document.querySelector(s),cv={toggle:'<path d="M12 2l3.5 6h-2l3.5 6h-2.5l3.5 6H6l3.5-6H7l3.5-6h-2z"/><path d="M12 20v2"/>',fireworks:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',letter:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',wish:'<path d="M8 4h8l2 5-2 9H8L6 9z"/><path d="M6 9h12M12 18v3M10 21h4"/>',games:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8c-1.5-3-5-4-5.5-2S9 8 12 8zM12 8c1.5-3 5-4 5.5-2S15 8 12 8z"/>',fortune:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',gesture:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',tune:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',hide:'<path d="M9.9 4.24A9 9 0 0 1 12 4c7 0 10 8 10 8a13.2 13.2 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.39-1.61"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24M2 2l20 20"/>',replay:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',theme:'<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'},gn=(s,t)=>`<button data-act="${s}" title="${t}"><svg viewBox="0 0 24 24">${cv[s]}</svg><span>${t}</span></button>`,pf=!!Ut.freeMode,ou=!pf&&!!(Ut.message||Ut.toName||Ut.fromName),hv=Object.keys(nn.classic).filter(s=>s!=="name"),uv=Object.fromEntries(hv.map(s=>[s,Ut[s]])),Jo=[{key:Ut.theme,colors:uv,name:nn[Ut.theme]?.name||"\u539F\u6765\u7684\u914D\u8272"},...(Ut.themePool||[]).filter(s=>nn[s]&&s!==Ut.theme).map(s=>{let{name:t,...e}=nn[s];return{key:s,colors:e,name:t}})],nu=0;function dv(){let s=[Ut.eggWish,Ut.eggFortune,Ut.eggCoupon,Ut.eggScratch,Ut.eggQuiz&&!Ut.quizGate&&(Ut.quiz||[]).length,Ut.eggShake].filter(Boolean).length;return s?s===1&&Ut.eggWish?gn("wish","\u8BB8\u613F"):s===1&&Ut.eggFortune?gn("fortune","\u62BD\u7B7E"):gn("games","\u5F69\u86CB"):""}function pv(){if(!Ut.unlockOn||!Ut.unlockDate)return Promise.resolve();let s=new Date(`${Ut.unlockDate}T${Ut.unlockTime||"00:00"}:00`);if(isNaN(s)||s<=new Date)return Promise.resolve();let t=document.createElement("div");t.className="time-lock";let e=n=>String(n).padStart(2,"0");return t.innerHTML=`<div class="tl-gift">\u{1F381}</div><p class="tl-to"></p><h2></h2>
    <div class="tl-cd"><span><b data-u="d">0</b><small>\u5929</small></span><span><b data-u="h">00</b><small>\u65F6</small></span><span><b data-u="m">00</b><small>\u5206</small></span><span><b data-u="s">00</b><small>\u79D2</small></span></div>
    <p class="tl-at"></p>`,t.querySelector("h2").textContent=Ut.unlockText||"\u793C\u7269\u8FD8\u5728\u8DEF\u4E0A\uFF0C\u5230\u65F6\u95F4\u624D\u80FD\u62C6\u5F00\u54E6",t.querySelector(".tl-to").textContent=Ut.toName?`To ${Ut.toName}`:"",t.querySelector(".tl-at").textContent=`${s.getMonth()+1} \u6708 ${s.getDate()} \u65E5 ${e(s.getHours())}:${e(s.getMinutes())} \u51C6\u65F6\u5F00\u542F`,document.body.appendChild(t),document.getElementById("boot")?.remove(),t.querySelector(".tl-gift").onclick=n=>{let i=n.currentTarget;i.classList.remove("wig"),i.offsetWidth,i.classList.add("wig")},new Promise(n=>{let i=()=>{let o=s-new Date;if(o<=0){clearInterval(r),t.classList.add("open"),setTimeout(()=>{t.remove(),n()},900);return}let a=Math.floor(o/864e5),l=Math.floor(o/36e5)%24,c=Math.floor(o/6e4)%60,h=Math.floor(o/1e3)%60;t.querySelector("[data-u=d]").textContent=a,t.querySelector("[data-u=h]").textContent=e(l),t.querySelector("[data-u=m]").textContent=e(c),t.querySelector("[data-u=s]").textContent=e(h)},r=setInterval(i,1e3);i()})}document.body.insertAdjacentHTML("afterbegin",`
  <canvas id="scene" aria-label="3D \u5723\u8BDE\u6811"></canvas>
  <div id="vignette"></div>
  <header id="greeting" class="pos-${Ut.textPos} pre"><h1 id="title"></h1><p id="subtitle"></p></header>
  <div id="toast" role="status"></div>
  <div id="hand-cursor"></div>
  <div id="cam" class="hidden"><video id="video" playsinline muted></video><canvas id="cam-overlay"></canvas><div id="cam-label">\u7B49\u5F85\u624B\u52BF\u2026</div></div>
  <nav id="dock" aria-label="\u5DE5\u5177\u680F" style="opacity:0">
    ${gn("toggle","\u6563\u5F00")}${ou?gn("letter","\u4FE1"):""}${Ut.exportGestures?gn("gesture","\u624B\u52BF"):""}${gn("fireworks","\u70DF\u82B1")}${Jo.length>1?gn("theme","\u6362\u8272"):""}${dv()}${gn("music","\u97F3\u4E50")}${gn("tune",pf?"\u5149\u6548":"\u8C03\u8282")}${gn("hide","\u9690\u85CF")}${gn("replay","\u91CD\u64AD")}${document.fullscreenEnabled||document.webkitFullscreenEnabled?gn("fullscreen","\u5168\u5C4F"):""}
  </nav>`);Kp(Ut);Ue("#title").textContent=Ut.title;Ue("#subtitle").textContent=Ut.subtitle;Ut.showText||(Ue("#greeting").style.display="none");var cf={"great-vibes":"'Great Vibes', cursive",dancing:"'Dancing Script', cursive",cinzel:"'Cinzel', serif",kai:"'Kaiti SC','STKaiti','KaiTi','\u6977\u4F53',serif",song:"'Songti SC','STSong','SimSun',serif",sans:"-apple-system,'PingFang SC','Microsoft YaHei',sans-serif"},lu=cf[Ut.font]||cf["great-vibes"];document.documentElement.style.setProperty("--title-font",lu);document.documentElement.style.setProperty("--accent",Ut.textColor);Ut.font==="cinzel"&&document.body.classList.add("font-cinzel");var Ft=new zo(Ue("#scene"),Ut);window.__gift={scene:Ft,get extras(){return Ne},get music(){return kn},doAction:s=>hu(s),get letter(){return oa}};var oa=Jp({cfg:Ut,scene:Ft,onChange:()=>Hn(),onFirstClose:()=>{let s=Ue("[data-act=letter]");s&&(s.scrollIntoView?.({inline:"center",block:"nearest",behavior:"smooth"}),s.classList.remove("pulse"),s.offsetWidth,s.classList.add("pulse"),el("\u4FE1\u6536\u5728\u4E0B\u9762\u7684\u300C\u4FE1\u300D\u91CC\uFF0C\u968F\u65F6\u53EF\u4EE5\u518D\u770B \u{1F48C}",3200))}}),fv=()=>oa.open();Ft.group.visible=!1;var kn=new Vo;kn.setVolume(Ut.musicVolume);up(kn);var iu=new Map,ff=s=>{if(s.startsWith("photo:")){let t=+s.slice(6);return(ke.photos||[])[t]?.voice||null}return(ke.voices||{})[s]||null},mv=s=>!!ff(s);async function gv(s){if(iu.has(s))return iu.get(s);let t=ff(s);if(!t)return null;let e=t;try{e=URL.createObjectURL(await(await fetch(t)).blob())}catch{}return iu.set(s,e),e}async function vv(){if(ke.music)try{kn.setCustom(await(await fetch(ke.music)).blob()),kn.source="custom"}catch{}}async function xv(){let s=[],t=ke.photos||[];for(let n=0;n<t.length;n++){let i=t[n],r=new Image;r.src=i.src;try{await r.decode()}catch{continue}let o={type:"none"};if(i.back&&i.back.type==="photo"){let a=new Image;a.src=i.back.src;try{await a.decode(),o={type:"photo",text:i.back.text||"",image:a}}catch{}}else i.back&&(o={type:i.back.type,text:i.back.text});s.push({image:r,caption:i.caption,id:String(n),back:o,voice:!!i.voice})}try{await document.fonts.load(`40px ${lu}`)}catch{}let e=s;Ft.setPhotoSources(e,lu)}var hf;function el(s,t=1600){let e=Ue("#toast");e.textContent=s,e.classList.add("low","show"),clearTimeout(hf),hf=setTimeout(()=>e.classList.remove("show"),t)}var nl=Up({scene:Ft,cfg:Ut,toast:s=>el(s),onChange:()=>Hn(),doAction:s=>hu(s),assets:Zp()}),su=Object.keys(nn);function hu(s){if(Xo()&&["tree","scatter","toggle","focus","next","prev","flip"].includes(s)){Gh();return}switch(s){case"tree":Ft.setState("tree");break;case"scatter":Ft.setState("scatter");break;case"toggle":Ft.setState(Ft.state==="tree"?"scatter":"tree");break;case"focus":Ft.focus(Ft.focusIdx>=0?Ft.focusIdx+1:Ft.frontPhotoIndex());break;case"next":Ft.focus(Ft.focusIdx>=0?Ft.focusIdx+1:Ft.frontPhotoIndex());break;case"prev":Ft.focus(Ft.focusIdx>=0?Ft.focusIdx-1:Ft.frontPhotoIndex());break;case"music":kn.toggle();break;case"fireworks":Ft.fireworksShow(5,.3);break;case"flip":Ne.flipOrFocus();break;case"theme":{let t,e,n;Jo.length>1?(nu=(nu+1)%Jo.length,{key:n,colors:e,name:t}=Jo[nu]):(n=su[(su.indexOf(Ut.theme)+1)%su.length],{name:t,...e}=nn[n]),Object.assign(Ut,e,{theme:n}),Ft.buildBackground(),Ft.buildParticles(),Ft.buildOrnaments(),Ft.buildStar(),Ft.buildBaseGifts(),Ft.bloomKick=Math.max(Ft.bloomKick||0,.35),Ft.sweepRing?.(),document.documentElement.style.setProperty("--accent",Ut.textColor),el(`\u4E3B\u9898\uFF1A${t}`);break}}Hn()}function uf(s){let t=tf[s]||"";t.includes("P")&&Ft.buildParticles(),t.includes("O")&&(Ft.buildOrnaments(),Ft.buildBaseGifts()),t.includes("N")&&Ft.buildSnow(),t.includes("X")&&!t.includes("P")&&Ft.reshapeScatter(),(t.includes("P")||t.includes("L"))&&Ft.layoutPhotos(),s==="showPreview"&&nl.running&&Ue("#cam").classList.toggle("hidden",!Ut.showPreview)}var Ko=cu[0];function yv(){let s=Ue("#panel");s||(document.body.insertAdjacentHTML("beforeend",`<aside id="panel" class="tune-panel" aria-label="\u8C03\u8282">
      <div class="panel-head"><div class="grab"></div><h2>\u8C03\u8282</h2><button class="icon-btn" data-close title="\u5173\u95ED"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
      <div class="tabs" role="tablist"></div><div class="panel-body"></div></aside>`),s=Ue("#panel"),s.querySelector("[data-close]").onclick=()=>s.classList.remove("open"));let t=s.querySelector(".tabs"),e=s.querySelector(".panel-body"),n=()=>{t.innerHTML="";for(let o of cu){let a=document.createElement("button");a.textContent=$o[o].name,a.className=o===Ko?"on":"",a.onclick=()=>{Ko=o,n()},t.append(a)}e.innerHTML="";let i=document.createElement("p");i.className="hint",i.textContent=Ko==="gesture"?"\u6253\u5F00\u300C\u624B\u52BF\u300D\u540E\uFF0C\u5BF9\u7740\u6444\u50CF\u5934\u505A\u52A8\u4F5C\u3002\u6BCF\u4E2A\u624B\u52BF\u505A\u4EC0\u4E48\uFF0C\u90FD\u53EF\u4EE5\u81EA\u5DF1\u6362\u3002":"\u8C03\u6210\u4F60\u559C\u6B22\u7684\u6837\u5B50\uFF0C\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002",e.append(i,nf(Ko,Ut,(o,a)=>{Ut[o]=a,rs[o]=a;try{localStorage.setItem(au,JSON.stringify(rs))}catch{}uf(o)}));let r=document.createElement("button");r.className="btn block",r.textContent="\u6062\u590D\u539F\u6837",r.style.marginTop="16px",r.onclick=()=>{let o=Object.keys(rs);rs={};try{localStorage.removeItem(au)}catch{}for(let a of o)Ut[a]=a in ke.cfg?ke.cfg[a]:Oi[a],uf(a);n()},e.append(r)};n(),requestAnimationFrame(()=>s.classList.add("open"))}function Hn(){let s=Ue("[data-act=gesture]");s&&s.classList.toggle("on",nl.running),Ue("[data-act=toggle] span").textContent=Ft.state==="scatter"||Ft.state==="focus"?"\u6210\u6811":"\u6563\u5F00",Ue("[data-act=music]").classList.toggle("on",kn.playing),Ue("#vignette").classList.toggle("on",Ft.focusIdx>=0);let t=Ue("[data-act=letter]");t&&t.classList.toggle("on",oa.isOpen())}function uu(){if(Xo()){Gh();return}Ft.setState(Ft.state==="tree"?"scatter":"tree"),Hn()}Ue("#dock").addEventListener("click",s=>{let t=s.target.closest("button");if(t)switch(t.dataset.act){case"toggle":uu();break;case"fireworks":Ft.fireworksShow(5,.3);break;case"theme":hu("theme");break;case"music":kn.toggle(),Hn();break;case"letter":oa.toggle();break;case"hide":Ne.hideUI(!0);break;case"tune":yv();break;case"wish":Ne.openWish();break;case"fortune":Ne.openFortune();break;case"games":Ne.openGames();break;case"gesture":nl.toggle();break;case"replay":bv();break;case"fullscreen":{let e=document,n=e.documentElement;try{!e.fullscreenElement&&!e.webkitFullscreenElement?(n.requestFullscreen||n.webkitRequestFullscreen)?.call(n)?.catch?.(()=>{}):(e.exitFullscreen||e.webkitExitFullscreen)?.call(e)}catch{}break}}});var Ne=zp({scene:Ft,cfg:Ut,getVoice:gv,hasVoice:mv,toast:(s,t=2600)=>el(s,t),onChange:()=>Hn()});Np(Ft,Ue("#scene"),{onToggle:uu,onChange:Hn,onPick:(s,t)=>!Xo()&&Ne.onPick(s,t),onFocusedTap:()=>Ne.onFocusedTap(),onLongPress:(s,t)=>Ne.onLongPress(s,t)});addEventListener("resize",()=>Ft.resize());addEventListener("keydown",s=>{s.target.matches&&s.target.matches("input, textarea, select")||(s.key===" "&&(s.preventDefault(),uu()),s.key==="ArrowRight"&&Ft.focus(Ft.focusIdx>=0?Ft.focusIdx+1:Ft.frontPhotoIndex()),s.key==="ArrowLeft"&&Ft.focus(Ft.focusIdx>=0?Ft.focusIdx-1:Ft.frontPhotoIndex()),s.key==="Escape"&&(Ft.unfocus(),Ne.hideUI(!1)),(s.key==="h"||s.key==="H")&&Ne.hideUI(!document.body.classList.contains("ui-hidden")),Hn())});var wn=null;function Mv(){wn||(wn={t:0,n:0,wait:1.5})}var ru=["high","medium","low"];function _v(s){if(!wn||document.hidden||window.__noAutoQuality)return;if(wn.wait>0){wn.wait-=s;return}if(wn.t+=s,wn.n++,wn.t<3)return;let t=wn.n/wn.t,e=ru.indexOf(Ut.quality);t<32&&e>=0&&e<ru.length-1?(Ut.quality=ru[e+1],Ft.setQuality(),Ut.quality==="low"&&Ut.snow>600&&(Ut.snow=600,Ft.buildSnow()),wn={t:0,n:0,wait:1}):wn={done:!0,wait:1e9}}var tl=performance.now();function Qo(s){let t=Math.min(.05,(s-tl)/1e3);tl=s,_v((s-(Qo.prev||s))/1e3),Qo.prev=s,nl.update(s,t),Ft.update(t),requestAnimationFrame(Qo)}document.addEventListener("visibilitychange",()=>{tl=performance.now()});async function mf(){Ue("#dock").style.opacity="0",oa.close(),await Fp(Ft,Ut),Ue("#dock").style.transition="opacity .8s",Ue("#dock").style.opacity="1",Hn(),ou&&setTimeout(fv,1500),Ne.allowWords(!0),Mv(),df||(df=!0,setTimeout(()=>Ne.announce(),ou?5e3:2e3))}var df=!1;async function bv(){Wh(),Ne.allowWords(!1),Ft.group.visible=!1,await jh(Ut,{onFirstTap:()=>Ne.armShake()}),mf()}(async function(){if(await Promise.all([xv(),vv()]),requestAnimationFrame(t=>{tl=t,Qo(t)}),await pv(),document.getElementById("boot")?.remove(),Ut.eggQuiz&&Ut.quizGate&&Ne.quizList().length&&await Ne.openQuiz({gate:!0}),Ut.giftEnabled)await jh(Ut,{onFirstTap:()=>{Ne.armShake(),Ut.musicOn&&(kn.play(),Hn())}});else{let t=()=>{Ne.armShake(),Ut.musicOn&&!kn.playing&&(kn.play(),Hn()),removeEventListener("pointerdown",t)};addEventListener("pointerdown",t)}mf()})();
