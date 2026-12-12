var Cl="170";var nh=0,ih=1,rn=2,dd=0;var Se=2;var Hi=100,kp=101,Vp=102;var Gp=200,Wp=201,qp=202,Xp=203,Pl=204,Il=205,jp=206,Yp=207,$p=208,Zp=209,Kp=210,Jp=211,Qp=212,tf=213,ef=214,nf=0,rf=1,sf=2,af=3,of=4,lf=5,cf=6,hf=7;var pd=0,fd=1,md=2,gd=3,co=4;var vd=6,yd=7;var xd=300,Sr=301,wr=302,Ll=303,Dl=304,ho=306,Qn=1e3,Ms=1001,Ul=1002,Sn=1003,uf=1004;var $s=1005;var Kn=1006,Xo=1007;var gi=1008;var yi=1009,_d=1010,Md=1011,bs=1012,rh=1013,Vi=1014,On=1015,An=1016,sh=1017,ah=1018,Tr=1020,bd=35902,Sd=1021,wd=1022,Fn=1023,Td=1024,Ed=1025,Ss=1026,Er=1027,oh=1028,lh=1029,Ad=1030,ch=1031;var hh=1033,Ia=33776,La=33777,Da=33778,Ua=33779,Nl=35840,Ol=35841,Fl=35842,Bl=35843,Hl=36196,zl=37492,kl=37496,Vl=37808,Gl=37809,Wl=37810,ql=37811,Xl=37812,jl=37813,Yl=37814,$l=37815,Zl=37816,Kl=37817,Jl=37818,Ql=37819,tc=37820,ec=37821,Na=36492,nc=36494,ic=36495,Rd=36283,rc=36284,sc=36285,ac=36286;var Oa=2300,oc=2301,jo=2302,Kh=2400,Jh=2401,Qh=2402;var yr="",ce="srgb",Or="srgb-linear",uo="linear",ne="srgb";var tr=7680;var df=512,pf=513,ff=514,mf=515,gf=516,vf=517,yf=518,xf=519,lc=35044,Fr=35048;var tu="300 es",Ar=2e3,Fa=2001,xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let i=n.indexOf(e);i!==-1&&n.splice(i,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let e=this._listeners[t.type];if(e!==void 0){t.target=this;let n=e.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,_r=Math.PI/180,ws=180/Math.PI;function Bn(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Ge[255&r]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[255&t]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[63&e|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[255&n]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Te(r,t,e){return Math.max(t,Math.min(e,r))}function cc(r,t){return(r%t+t)%t}function vs(r,t,e){return(1-e)*r+e*t}function bn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function se(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ni={DEG2RAD:_r,RAD2DEG:ws,generateUUID:Bn,clamp:Te,euclideanModulo:cc,mapLinear:function(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)},inverseLerp:function(r,t,e){return r!==t?(e-r)/(t-r):0},lerp:vs,damp:function(r,t,e,n){return vs(r,t,1-Math.exp(-e*n))},pingpong:function(r,t=1){return t-Math.abs(cc(r,2*t)-t)},smoothstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)},smootherstep:function(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)},randInt:function(r,t){return r+Math.floor(Math.random()*(t-r+1))},randFloat:function(r,t){return r+Math.random()*(t-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(eu=r);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(r){return r*_r},radToDeg:function(r){return r*ws},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),u=o((t-n)/2),p=s((n-t)/2),f=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*f,l*p,a*c);break;case"YXY":r.set(l*p,a*h,l*f,a*c);break;case"ZYZ":r.set(l*f,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:se,denormalize:bn},ct=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],g=i[0],m=i[3],v=i[6],y=i[1],x=i[4],_=i[7],M=i[2],b=i[5],P=i[8];return s[0]=o*g+a*y+l*M,s[3]=o*m+a*x+l*b,s[6]=o*v+a*_+l*P,s[1]=c*g+h*y+d*M,s[4]=c*m+h*x+d*b,s[7]=c*v+h*_+d*P,s[2]=u*g+p*y+f*M,s[5]=u*m+p*x+f*b,s[8]=u*v+p*_+f*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,p=c*s-o*l,f=e*d+n*u+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=u*g,t[4]=(h*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new Gt;function Cd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ba(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _f(){let r=Ba("canvas");return r.style.display="block",r}var nu={};function gs(r){r in nu||(nu[r]=!0,console.warn(r))}var Qt={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(r,t,e){return this.enabled!==!1&&t!==e&&t&&e&&(this.spaces[t].transfer===ne&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yr?uo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Jn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Mr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var iu=[.64,.33,.3,.6,.15,.06],ru=[.2126,.7152,.0722],su=[.3127,.329],au=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er;Qt.define({[Or]:{primaries:iu,whitePoint:su,transfer:uo,toXYZ:au,fromXYZ:ou,luminanceCoefficients:ru,workingColorSpaceConfig:{unpackColorSpace:ce},outputColorSpaceConfig:{drawingBufferColorSpace:ce}},[ce]:{primaries:iu,whitePoint:su,transfer:ne,toXYZ:au,fromXYZ:ou,luminanceCoefficients:ru,outputColorSpaceConfig:{drawingBufferColorSpace:ce}}});var hc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Ba("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=255*Jn(s[o]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*Jn(e[n]/255)):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mf=0,Ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push($o(i[o].image)):s.push($o(i[o]))}else s=$o(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function $o(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,Ze=class r extends xi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,o=1008,a=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Bn(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null,Ze.DEFAULT_MAPPING=xd,Ze.DEFAULT_ANISOTROPY=1;var ie=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(p+1)/2,M=(v+1)/2,b=(h+u)/4,P=(d+g)/4,w=(f+m)/4;return x>_&&x>M?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=b/n,s=P/n):_>M?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=b/i,s=w/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=P/s,i=w/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(d-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ye=class extends uc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},za=class extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var de=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],p=s[o+1],f=s[o+2],g=s[o+3];if(a===0)return t[e+0]=l,t[e+1]=c,t[e+2]=h,void(t[e+3]=d);if(a===1)return t[e+0]=u,t[e+1]=p,t[e+2]=f,void(t[e+3]=g);if(d!==g||l!==u||c!==p||h!==f){let m=1-a,v=l*u+c*p+h*f+d*g,y=v>=0?1:-1,x=1-v*v;if(x>Number.EPSILON){let M=Math.sqrt(x),b=Math.atan2(M,v*y);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let _=a*y;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+g*_,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],p=s[o+2],f=s[o+3];return t[e]=a*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-a*p,t[e+2]=c*f+h*p+a*u-l*d,t[e+3]=h*f-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),p=l(i/2),f=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zo=new S,lu=new de,Tn=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xn):xn.fromBufferAttribute(s,o),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),Ks.subVectors(this.max,is),nr.subVectors(t.a,is),ir.subVectors(t.b,is),rr.subVectors(t.c,is),hi.subVectors(ir,nr),ui.subVectors(rr,ir),Li.subVectors(nr,rr);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Li.z,Li.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Li.y,Li.x,0];return!!Ko(e,nr,ir,rr,Ks)&&(e=[1,0,0,0,1,0,0,0,1],!!Ko(e,nr,ir,rr,Ks)&&(Js.crossVectors(hi,ui),e=[Js.x,Js.y,Js.z],Ko(e,nr,ir,rr,Ks)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(xn).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new S,new S,new S,new S,new S,new S,new S,new S],xn=new S,Zs=new Tn,nr=new S,ir=new S,rr=new S,hi=new S,ui=new S,Li=new S,is=new S,Ks=new S,Js=new S,Di=new S;function Ko(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Di.fromArray(r,s);let a=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Sf=new Tn,rs=new S,Jo=new S,tn=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rs.subVectors(t,this.center);let e=rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(rs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rs.copy(t.center).add(Jo)),this.expandByPoint(rs.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new S,Qo=new S,Qs=new S,di=new S,tl=new S,ta=new S,el=new S,Gi=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Qo.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Qo);let s=.5*t.distanceTo(e),o=-this.direction.dot(Qs),a=di.dot(this.direction),l=-di.dot(Qs),c=di.lengthSq(),h=Math.abs(1-o*o),d,u,p,f;if(h>0)if(d=o*l-a,u=o*a-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Qo).addScaledVector(Qs,u),p}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i?null:((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i?null:((a>n||n!=n)&&(n=a),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,s){tl.subVectors(e,t),ta.subVectors(n,t),el.crossVectors(tl,ta);let o,a=this.direction.dot(el);if(a>0){if(i)return null;o=1}else{if(!(a<0))return null;o=-1,a=-a}di.subVectors(this.origin,t);let l=o*this.direction.dot(ta.crossVectors(di,ta));if(l<0)return null;let c=o*this.direction.dot(tl.cross(di));if(c<0||l+c>a)return null;let h=-o*di.dot(el);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class r{constructor(t,e,n,i,s,o,a,l,c,h,d,u,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,p,f,g,m)}set(t,e,n,i,s,o,a,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=s,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/sr.setFromMatrixColumn(t,0).length(),s=1/sr.setFromMatrixColumn(t,1).length(),o=1/sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*d,f=a*h,g=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-g*c,e[9]=-a*l,e[2]=g-u*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;e[0]=u+g*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=g+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;e[0]=u-g*a,e[4]=-o*d,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*d,f=a*h,g=a*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+g,e[1]=l*d,e[5]=g*c+u,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,f=a*l,g=a*c;e[0]=l*h,e[4]=g-u*d,e[8]=f*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-g*d}else if(t.order==="XZY"){let u=o*l,p=o*c,f=a*l,g=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+g,e[5]=o*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=a*h,e[10]=g*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wf,t,Tf)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),pi.crossVectors(n,Je),pi.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),pi.crossVectors(n,Je)),pi.normalize(),ea.crossVectors(Je,pi),i[0]=pi.x,i[4]=ea.x,i[8]=Je.x,i[1]=pi.y,i[5]=ea.y,i[9]=Je.y,i[2]=pi.z,i[6]=ea.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],g=n[6],m=n[10],v=n[14],y=n[3],x=n[7],_=n[11],M=n[15],b=i[0],P=i[4],w=i[8],F=i[12],N=i[1],z=i[5],D=i[9],q=i[13],H=i[2],tt=i[6],et=i[10],at=i[14],lt=i[3],mt=i[7],Et=i[11],ot=i[15];return s[0]=o*b+a*N+l*H+c*lt,s[4]=o*P+a*z+l*tt+c*mt,s[8]=o*w+a*D+l*et+c*Et,s[12]=o*F+a*q+l*at+c*ot,s[1]=h*b+d*N+u*H+p*lt,s[5]=h*P+d*z+u*tt+p*mt,s[9]=h*w+d*D+u*et+p*Et,s[13]=h*F+d*q+u*at+p*ot,s[2]=f*b+g*N+m*H+v*lt,s[6]=f*P+g*z+m*tt+v*mt,s[10]=f*w+g*D+m*et+v*Et,s[14]=f*F+g*q+m*at+v*ot,s[3]=y*b+x*N+_*H+M*lt,s[7]=y*P+x*z+_*tt+M*mt,s[11]=y*w+x*D+_*et+M*Et,s[15]=y*F+x*q+_*at+M*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14];return t[3]*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*p-n*l*p)+t[7]*(+e*l*p-e*c*u+s*o*u-i*o*p+i*c*h-s*l*h)+t[11]*(+e*c*d-e*a*p-s*o*d+n*o*p+s*a*h-n*c*h)+t[15]*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],g=t[13],m=t[14],v=t[15],y=d*m*c-g*u*c+g*l*p-a*m*p-d*l*v+a*u*v,x=f*u*c-h*m*c-f*l*p+o*m*p+h*l*v-o*u*v,_=h*g*c-f*d*c+f*a*p-o*g*p-h*a*v+o*d*v,M=f*d*l-h*g*l-f*a*u+o*g*u+h*a*m-o*d*m,b=e*y+n*x+i*_+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return t[0]=y*P,t[1]=(g*u*s-d*m*s-g*i*p+n*m*p+d*i*v-n*u*v)*P,t[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*v+n*l*v)*P,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*p-n*l*p)*P,t[4]=x*P,t[5]=(h*m*s-f*u*s+f*i*p-e*m*p-h*i*v+e*u*v)*P,t[6]=(f*l*s-o*m*s-f*i*c+e*m*c+o*i*v-e*l*v)*P,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*p+e*l*p)*P,t[8]=_*P,t[9]=(f*d*s-h*g*s-f*n*p+e*g*p+h*n*v-e*d*v)*P,t[10]=(o*g*s-f*a*s+f*n*c-e*g*c-o*n*v+e*a*v)*P,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*p-e*a*p)*P,t[12]=M*P,t[13]=(h*g*i-f*d*i+f*n*u-e*g*u-h*n*m+e*d*m)*P,t[14]=(f*a*i-o*g*i-f*n*l+e*g*l+o*n*m-e*a*m)*P,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,p=s*h,f=s*d,g=o*h,m=o*d,v=a*d,y=l*c,x=l*h,_=l*d,M=n.x,b=n.y,P=n.z;return i[0]=(1-(g+v))*M,i[1]=(p+_)*M,i[2]=(f-x)*M,i[3]=0,i[4]=(p-_)*b,i[5]=(1-(u+v))*b,i[6]=(m+y)*b,i[7]=0,i[8]=(f+x)*P,i[9]=(m-y)*P,i[10]=(1-(u+g))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=sr.set(i[0],i[1],i[2]).length(),o=sr.set(i[4],i[5],i[6]).length(),a=sr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);let l=1/s,c=1/o,h=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,e.setFromRotationMatrix(_n),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=2e3){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),p,f;if(a===Ar)p=-(o+s)/(o-s),f=-2*o*s/(o-s);else{if(a!==Fa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);p=-o/(o-s),f=-o*s/(o-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=2e3){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*c,p=(n+i)*h,f,g;if(a===Ar)f=(o+s)*d,g=-2*d;else{if(a!==Fa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);f=s*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sr=new S,_n=new zt,wf=new S(0,0,0),Tf=new S(1,1,1),pi=new S,ea=new S,Je=new S,cu=new zt,hu=new de,Ee=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ee.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return!!(this.mask&t.mask)}isEnabled(t){return!!(this.mask&1<<t)}},Ef=0,uu=new S,ar=new de,Xn=new zt,na=new S,ss=new S,Af=new S,Rf=new de,du=new S(1,0,0),pu=new S(0,1,0),fu=new S(0,0,1),mu={type:"added"},Cf={type:"removed"},or={type:"childadded",child:null},nl={type:"childremoved",child:null},De=class r extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new S,e=new Ee,n=new de,i=new S(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new zt},normalMatrix:{value:new Gt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(ss,na,this.up):Xn.lookAt(na,ss,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ar.setFromRotationMatrix(Xn),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cf),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};De.DEFAULT_UP=new S(0,1,0),De.DEFAULT_MATRIX_AUTO_UPDATE=!0,De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new S,jn=new S,il=new S,Yn=new S,lr=new S,cr=new S,gu=new S,rl=new S,sl=new S,al=new S,ol=new ie,ll=new ie,cl=new ie,Zn=class r{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Mn.subVectors(i,e),jn.subVectors(n,e),il.subVectors(t,e);let o=Mn.dot(Mn),a=Mn.dot(jn),l=Mn.dot(il),c=jn.dot(jn),h=jn.dot(il),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,f=(o*h-a*l)*u;return s.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)!==null&&Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ol,s.x),o.addScaledVector(ll,s.y),o.addScaledVector(cl,s.z),o}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),jn.subVectors(t,e),Mn.cross(jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),.5*Mn.cross(jn).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;lr.subVectors(i,n),cr.subVectors(s,n),rl.subVectors(t,n);let l=lr.dot(rl),c=cr.dot(rl);if(l<=0&&c<=0)return e.copy(n);sl.subVectors(t,i);let h=lr.dot(sl),d=cr.dot(sl);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(lr,o);al.subVectors(t,s);let p=lr.dot(al),f=cr.dot(al);if(f>=0&&p<=f)return e.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(cr,a);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return gu.subVectors(s,i),a=(d-h)/(d-h+(p-f)),e.copy(i).addScaledVector(gu,a);let v=1/(m+g+u);return o=g*v,a=u*v,e.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function hl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var it=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=cc(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=hl(o,s,t+1/3),this.g=hl(o,s,t),this.b=hl(o,s,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=ce){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ce){let n=Pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ce){return Qt.fromWorkingColorSpace(We.copy(this),t),65536*Math.round(Te(255*We.r,0,255))+256*Math.round(Te(255*We.g,0,255))+Math.round(Te(255*We.b,0,255))}getHexString(t=ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,s=We.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ce){Qt.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(ia);let n=vs(fi.h,ia.h,e),i=vs(fi.s,ia.s,e),s=vs(fi.l,ia.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new it;it.NAMES=Pd;var Pf=0,Hn=class extends xi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Bn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ee,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fg=If();function If(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}var Me=new S,ra=new ct,Yt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}};var ka=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lf=0,un=new zt,ul=new De,hr=new S,Qe=new Tn,as=new Tn,Ie=new S,Xt=class r extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?Va:ka)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Gt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(Qe.min,as.min),Qe.expandByPoint(Ie),Ie.addVectors(Qe.max,as.max),Qe.expandByPoint(Ie)):(Qe.expandByPoint(as.min),Qe.expandByPoint(as.max))}Qe.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ie.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(hr.fromBufferAttribute(t,c),Ie.add(hr)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new S,l[w]=new S;let c=new S,h=new S,d=new S,u=new ct,p=new ct,f=new ct,g=new S,m=new S;function v(w,F,N){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,w),p.fromBufferAttribute(s,F),f.fromBufferAttribute(s,N),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let z=1/(p.x*f.y-f.x*p.y);isFinite(z)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(z),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(z),a[w].add(g),a[F].add(g),a[N].add(g),l[w].add(m),l[F].add(m),l[N].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,F=y.length;w<F;++w){let N=y[w],z=N.start;for(let D=z,q=z+N.count;D<q;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new S,_=new S,M=new S,b=new S;function P(w){M.fromBufferAttribute(i,w),b.copy(M);let F=a[w];x.copy(F),x.sub(M.multiplyScalar(M.dot(F))).normalize(),_.crossVectors(b,F);let N=_.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,N)}for(let w=0,F=y.length;w<F;++w){let N=y[w],z=N.start;for(let D=z,q=z+N.count;D<q;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new S,s=new S,o=new S,a=new S,l=new S,c=new S,h=new S,d=new S;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=a.isInterleavedBufferAttribute?l[g]*a.data.stride+a.offset:l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new Yt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=t(i[a],n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=t(c[h],n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new zt,Ui=new Gi,sa=new tn,yu=new S,aa=new S,oa=new S,la=new S,dl=new S,ca=new S,xu=new S,ha=new S,Tt=class extends De{constructor(t=new Xt,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ca.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(dl.fromBufferAttribute(d,t),o?ca.addScaledVector(dl,h):ca.addScaledVector(dl.sub(e),h))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),Ui.copy(t.ray).recast(t.near),sa.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(sa,yu)===null||Ui.origin.distanceToSquared(yu)>(t.far-t.near)**2))return;vu.copy(s).invert(),Ui.copy(t.ray).applyMatrix4(vu),n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Ui)}}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=o[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)i=ua(this,v,t,n,c,h,d,a.getX(y),a.getX(y+1),a.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);f<g;f+=3)i=ua(this,o,t,n,c,h,d,a.getX(f),a.getX(f+1),a.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),e.push(i));else if(l!==void 0)if(Array.isArray(o))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=o[m.materialIndex];for(let y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<x;y+=3)i=ua(this,v,t,n,c,h,d,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=ua(this,o,t,n,c,h,d,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}};function ua(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,aa),r.getVertexPosition(l,oa),r.getVertexPosition(c,la);let h=function(d,u,p,f,g,m,v,y){let x;if(x=u.side===1?f.intersectTriangle(v,m,g,!0,y):f.intersectTriangle(g,m,v,u.side===0,y),x===null)return null;ha.copy(y),ha.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(ha);return _<p.near||_>p.far?null:{distance:_,point:ha.clone(),object:d}}(r,t,e,n,aa,oa,la,xu);if(h){let d=new S;Zn.getBarycoord(xu,aa,oa,la,d),i&&(h.uv=Zn.getInterpolatedAttribute(i,a,l,c,d,new ct)),s&&(h.uv1=Zn.getInterpolatedAttribute(s,a,l,c,d,new ct)),o&&(h.normal=Zn.getInterpolatedAttribute(o,a,l,c,d,new S),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new S,materialIndex:0};Zn.getNormal(aa,oa,la,u.normal),h.face=u,h.barycoord=d}return h}var pe=class r extends Xt{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;function f(g,m,v,y,x,_,M,b,P,w,F){let N=_/P,z=M/w,D=_/2,q=M/2,H=b/2,tt=P+1,et=w+1,at=0,lt=0,mt=new S;for(let Et=0;Et<et;Et++){let ot=Et*z-q;for(let ut=0;ut<tt;ut++){let vt=ut*N-D;mt[g]=vt*y,mt[m]=ot*x,mt[v]=H,c.push(mt.x,mt.y,mt.z),mt[g]=0,mt[m]=0,mt[v]=b>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(ut/P),d.push(1-Et/w),at+=1}}for(let Et=0;Et<w;Et++)for(let ot=0;ot<P;ot++){let ut=u+ot+tt*Et,vt=u+ot+tt*(Et+1),yt=u+(ot+1)+tt*(Et+1),gt=u+(ot+1)+tt*Et;l.push(ut,vt,gt),l.push(vt,yt,gt),lt+=6}a.addGroup(p,lt,F),p+=lt,u+=at}f("z","y","x",-1,-1,n,e,t,o,s,0),f("z","y","x",1,-1,n,e,-t,o,s,1),f("x","z","y",1,1,t,n,e,i,o,2),f("x","z","y",1,-1,t,n,-e,i,o,3),f("x","y","z",1,-1,t,e,n,i,s,4),f("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(r){let t={};for(let e=0;e<r.length;e++){let n=Rr(r[e]);for(let i in n)t[i]=n[i]}return t}function Id(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Si={clone:Rr,merge:je},le=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=function(e){let n=[];for(let i=0;i<e.length;i++)n.push(e[i].clone());return n}(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Es=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ar}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new S,_u=new ct,Mu=new ct,Le=class extends Es{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*ws*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*_r*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*ws*Math.atan(Math.tan(.5*_r*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,_u,Mu),e.subVectors(Mu,_u)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*_r*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ur=-90,pc=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Le(ur,1,t,e);i.layers=this.layers,this.add(i);let s=new Le(ur,1,t,e);s.layers=this.layers,this.add(s);let o=new Le(ur,1,t,e);o.layers=this.layers,this.add(o);let a=new Le(ur,1,t,e);a.layers=this.layers,this.add(a);let l=new Le(ur,1,t,e);l.layers=this.layers,this.add(l);let c=new Le(ur,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ar)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==Fa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ga=class extends Ze{constructor(t,e,n,i,s,o,a,l,c,h){super(t=t!==void 0?t:[],e=e!==void 0?e:Sr,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fc=class extends Ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ga(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0&&e.generateMipmaps,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pe(5,5,5),s=new le({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let o=new Tt(i,s),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=Kn),new pc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},pl=new S,Df=new S,Uf=new Gt,$n=class{constructor(t=new S(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=pl.subVectors(n,e).cross(Df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Uf.getNormalMatrix(t),i=this.coplanarPoint(pl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new tn,da=new S,Cr=class{constructor(t=new $n,e=new $n,n=new $n,i=new $n,s=new $n,o=new $n){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],f=i[9],g=i[10],m=i[11],v=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,m-p,_-v).normalize(),n[1].setComponents(l+s,u+c,m+p,_+v).normalize(),n[2].setComponents(l+o,u+h,m+f,_+y).normalize(),n[3].setComponents(l-o,u-h,m-f,_-y).normalize(),n[4].setComponents(l-a,u-d,m-g,_-x).normalize(),e===Ar)n[5].setComponents(l+a,u+d,m+g,_+x).normalize();else{if(e!==Fa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);n[5].setComponents(a,d,g,x).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(da.x=i.normal.x>0?t.max.x:t.min.x,da.y=i.normal.y>0?t.max.y:t.min.y,da.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ld(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Nf(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,function(s,o){let a=s.array,l=s.usage,c=a.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(o,h),r.bufferData(o,a,l),s.onUploadCallback(),a instanceof Float32Array)d=r.FLOAT;else if(a instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=r.SHORT;else if(a instanceof Uint32Array)d=r.UNSIGNED_INT;else if(a instanceof Int32Array)d=r.INT;else if(a instanceof Int8Array)d=r.BYTE;else if(a instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:s.version,size:c}}(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,a){let l=o.array,c=o.updateRanges;if(r.bindBuffer(a,s),c.length===0)r.bufferSubData(a,0,l);else{c.sort((d,u)=>d.start-u.start);let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var Be=class r extends Xt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let y=v*u-o;for(let x=0;x<c;x++){let _=x*d-s;f.push(_,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let y=0;y<a;y++){let x=y+c*v,_=y+c*(v+1),M=y+1+c*(v+1),b=y+1+c*v;p.push(x,_,b),p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Wt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},wt={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Nn={basic:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:je([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:je([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new it(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:je([wt.points,wt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:je([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:je([wt.common,wt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:je([wt.sprite,wt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:je([wt.common,wt.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:je([wt.lights,wt.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Nn.physical={uniforms:je([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var pa={r:0,b:0,g:0},Oi=new Ee,Of=new zt;function Ff(r,t,e,n,i,s,o){let a=new it(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v}function g(m,v){m.getRGB(pa,Id(r)),n.buffers.color.setClear(pa.r,pa.g,pa.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(m,v=1){a.set(m),h=v,g(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(a,h)},render:function(m){let v=!1,y=f(m);y===null?g(a,h):y&&y.isColor&&(g(y,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,v){let y=f(v);y&&(y.isCubeTexture||y.mapping===ho)?(c===void 0&&(c=new Tt(new pe(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:Rr(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Oi.copy(v.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Of.makeRotationFromEuler(Oi)),c.material.toneMapped=Qt.getTransfer(y.colorSpace)!==ne,d===y&&u===y.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=y,u=y.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Tt(new Be(2,2),new le({name:"BackgroundMaterial",uniforms:Rr(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&u===y.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=y,u=y.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function Bf(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,o=!1;function a(v){return r.bindVertexArray(v)}function l(v){return r.deleteVertexArray(v)}function c(v){let y=[],x=[],_=[];for(let M=0;M<e;M++)y[M]=0,x[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let y=0,x=v.length;y<x;y++)v[y]=0}function d(v){u(v,0)}function u(v,y){let x=s.newAttributes,_=s.enabledAttributes,M=s.attributeDivisors;x[v]=1,_[v]===0&&(r.enableVertexAttribArray(v),_[v]=1),M[v]!==y&&(r.vertexAttribDivisor(v,y),M[v]=y)}function p(){let v=s.newAttributes,y=s.enabledAttributes;for(let x=0,_=y.length;x<_;x++)y[x]!==v[x]&&(r.disableVertexAttribArray(x),y[x]=0)}function f(v,y,x,_,M,b,P){P===!0?r.vertexAttribIPointer(v,y,x,M,b):r.vertexAttribPointer(v,y,x,_,M,b)}function g(){m(),o=!0,s!==i&&(s=i,a(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(v,y,x,_,M){let b=!1,P=function(w,F,N){let z=N.wireframe===!0,D=n[w.id];D===void 0&&(D={},n[w.id]=D);let q=D[F.id];q===void 0&&(q={},D[F.id]=q);let H=q[z];return H===void 0&&(H=c(r.createVertexArray()),q[z]=H),H}(_,x,y);s!==P&&(s=P,a(s.object)),b=function(w,F,N,z){let D=s.attributes,q=F.attributes,H=0,tt=N.getAttributes();for(let et in tt)if(tt[et].location>=0){let at=D[et],lt=q[et];if(lt===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),at===void 0||at.attribute!==lt||lt&&at.data!==lt.data)return!0;H++}return s.attributesNum!==H||s.index!==z}(v,_,x,M),b&&function(w,F,N,z){let D={},q=F.attributes,H=0,tt=N.getAttributes();for(let et in tt)if(tt[et].location>=0){let at=q[et];at===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let lt={};lt.attribute=at,at&&at.data&&(lt.data=at.data),D[et]=lt,H++}s.attributes=D,s.attributesNum=H,s.index=z}(v,_,x,M),M!==null&&t.update(M,r.ELEMENT_ARRAY_BUFFER),(b||o)&&(o=!1,function(w,F,N,z){h();let D=z.attributes,q=N.getAttributes(),H=F.defaultAttributeValues;for(let tt in q){let et=q[tt];if(et.location>=0){let at=D[tt];if(at===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),at!==void 0){let lt=at.normalized,mt=at.itemSize,Et=t.get(at);if(Et===void 0)continue;let ot=Et.buffer,ut=Et.type,vt=Et.bytesPerElement,yt=ut===r.INT||ut===r.UNSIGNED_INT||at.gpuType===rh;if(at.isInterleavedBufferAttribute){let gt=at.data,R=gt.stride,E=at.offset;if(gt.isInstancedInterleavedBuffer){for(let V=0;V<et.locationSize;V++)u(et.location+V,gt.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let V=0;V<et.locationSize;V++)d(et.location+V);r.bindBuffer(r.ARRAY_BUFFER,ot);for(let V=0;V<et.locationSize;V++)f(et.location+V,mt/et.locationSize,ut,lt,R*vt,(E+mt/et.locationSize*V)*vt,yt)}else{if(at.isInstancedBufferAttribute){for(let gt=0;gt<et.locationSize;gt++)u(et.location+gt,at.meshPerAttribute);w.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let gt=0;gt<et.locationSize;gt++)d(et.location+gt);r.bindBuffer(r.ARRAY_BUFFER,ot);for(let gt=0;gt<et.locationSize;gt++)f(et.location+gt,mt/et.locationSize,ut,lt,mt*vt,mt/et.locationSize*gt*vt,yt)}}else if(H!==void 0){let lt=H[tt];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(et.location,lt);break;case 3:r.vertexAttrib3fv(et.location,lt);break;case 4:r.vertexAttrib4fv(et.location,lt);break;default:r.vertexAttrib1fv(et.location,lt)}}}}p()}(v,y,x,_),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(M).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in n){let y=n[v];for(let x in y){let _=y[x];for(let M in _)l(_[M].object),delete _[M];delete y[x]}delete n[v]}},releaseStatesOfGeometry:function(v){if(n[v.id]===void 0)return;let y=n[v.id];for(let x in y){let _=y[x];for(let M in _)l(_[M].object),delete _[M];delete y[x]}delete n[v.id]},releaseStatesOfProgram:function(v){for(let y in n){let x=n[y];if(x[v.id]===void 0)continue;let _=x[v.id];for(let M in _)l(_[M].object),delete _[M];delete x[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Hf(r,t,e){let n;function i(s,o,a){a!==0&&(r.drawArraysInstanced(n,s,o,a),e.update(o,n,a))}this.setMode=function(s){n=s},this.render=function(s,o){r.drawArrays(n,s,o),e.update(o,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,o,a){if(a===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,o,0,a);let l=0;for(let c=0;c<a;c++)l+=o[c];e.update(l,n,1)},this.renderMultiDrawInstances=function(s,o,a,l){if(a===0)return;let c=t.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],o[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,o,0,l,0,a);let h=0;for(let d=0;d<a;d++)h+=o[d]*l[d];e.update(h,n,1)}}}function zf(r,t,e,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",a=s(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===Fn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==yi&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==On&&!p)},precision:o,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function kf(r){let t=this,e=null,n=0,i=!1,s=!1,o=new $n,a=new Gt,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=u+4*f,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,x=u;y!==f;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=f,t.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?c(null):function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}();else{let v=s?0:n,y=4*v,x=m.clippingState||null;l.value=x,x=c(p,d,y,u);for(let _=0;_!==y;++_)x[_]=e[_];m.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function Vf(r){let t=new WeakMap;function e(i,s){return s===Ll?i.mapping=Sr:s===Dl&&(i.mapping=wr),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let o=t.get(s);o!==void 0&&(t.delete(s),o.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Ll||s===Dl){if(t.has(i))return e(t.get(i).texture,i.mapping);{let o=i.image;if(o&&o.height>0){let a=new fc(o.height);return a.fromEquirectangularTexture(r,i),t.set(i,a),i.addEventListener("dispose",n),e(a.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var Pr=class extends Es{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bu=[.125,.215,.35,.446,.526,.582],os=20,fl=new Pr,Su=new it,ml=null,gl=0,vl=0,yl=!1,Bi=(1+Math.sqrt(5))/2,dr=1/Bi,wu=[new S(-Bi,dr,0),new S(Bi,dr,0),new S(-dr,0,Bi),new S(dr,0,Bi),new S(0,Bi,-dr),new S(0,Bi,dr),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],_i=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,vl),this._renderer.xr.enabled=yl,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),vl=this._renderer.getActiveMipmapLevel(),yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:An,format:Fn,colorSpace:Or,depthBuffer:!1},i=Tu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(o){let a=[],l=[],c=[],h=o,d=o-4+1+bu.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>o-4?f=bu[u-o+4-1]:u===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,y=[m,m,v,m,v,v,m,m,v,v,m,v],x=6,_=6,M=3,b=2,P=1,w=new Float32Array(M*_*x),F=new Float32Array(b*_*x),N=new Float32Array(P*_*x);for(let D=0;D<x;D++){let q=D%3*2/3-1,H=D>2?0:-1,tt=[q,H,0,q+2/3,H,0,q+2/3,H+1,0,q,H,0,q+2/3,H+1,0,q,H+1,0];w.set(tt,M*_*D),F.set(y,b*_*D);let et=[D,D,D,D,D,D];N.set(et,P*_*D)}let z=new Xt;z.setAttribute("position",new Yt(w,M)),z.setAttribute("uv",new Yt(F,b)),z.setAttribute("faceIndex",new Yt(N,P)),a.push(z),h>4&&h--}return{lodPlanes:a,sizeLods:l,sigmas:c}}(s)),this._blurMaterial=function(o,a,l){let c=new Float32Array(os),h=new S(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/a,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:uh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,t,e)}return i}_compileMaterial(t){let e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,i){let s=new Le(90,1,e,n),o=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Su),l.toneMapping=0,l.autoClear=!1;let d=new be({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new Tt(new pe,d),p=!1,f=t.background;f?f.isColor&&(d.color.copy(f),t.background=null,p=!0):(d.color.copy(Su),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,o[g],0),s.lookAt(a[g],0,0)):m===1?(s.up.set(0,0,o[g]),s.lookAt(0,a[g],0)):(s.up.set(0,o[g],0),s.lookAt(0,0,a[g]));let v=this._cubeSize;fa(i,m*v,g>2?v:0,v,v),l.setRenderTarget(i),p&&l.render(u,s),l.render(t,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Sr||t.mapping===wr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],s);s.uniforms.envMap.value=t;let a=this._cubeSize;fa(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(o,fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wu[(i-s-1)%wu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Tt(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):os;g>os&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<os;++_){let M=_/f,b=Math.exp(-M*M/2);m.push(b),_===0?v+=b:_<g&&(v+=2*b)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let x=this._sizeLods[i];fa(e,3*x*(i>y-4?i-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(e),l.render(h,fl)}};function Tu(r,t,e){let n=new Ye(r,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Eu(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Au(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function Gf(r){let t=new WeakMap,e=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let o=t.get(s);o!==void 0&&(t.delete(s),o.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,o=s===Ll||s===Dl,a=s===Sr||s===wr;if(o||a){let l=t.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return e===null&&(e=new _i(r)),l=o?e.fromEquirectangular(i,l):e.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,t.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return o&&h&&h.height>0||a&&h&&function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p}(h)?(e===null&&(e=new _i(r)),l=o?e.fromEquirectangular(i):e.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,t.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}}}function Wf(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qf(r,t,e,n){let i={},s=new WeakMap;function o(l){let c=l.target;c.index!==null&&t.remove(c.index);for(let d in c.attributes)t.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)t.remove(u[p])}c.removeEventListener("dispose",o),delete i[c.id];let h=s.get(c);h&&(t.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,v=g.length;m<v;m+=3){let y=g[m+0],x=g[m+1],_=g[m+2];c.push(y,x,x,_,_,y)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let y=m+0,x=m+1,_=m+2;c.push(y,x,x,_,_,y)}}}let p=new(Cd(c)?Va:ka)(c,1);p.version=u;let f=s.get(l);f&&t.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",o),i[c.id]=!0,e.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)t.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)t.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&a(l)}else a(l);return s.get(l)}}}function Xf(r,t,e){let n,i,s;function o(a,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,a*s,c),e.update(l,n,c))}this.setMode=function(a){n=a},this.setIndex=function(a){i=a.type,s=a.bytesPerElement},this.render=function(a,l){r.drawElements(n,l,i,a*s),e.update(l,n,1)},this.renderInstances=o,this.renderMultiDraw=function(a,l,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,a,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];e.update(h,n,1)},this.renderMultiDrawInstances=function(a,l,c,h){if(c===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<a.length;u++)o(a[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,i,a,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];e.update(u,n,1)}}}function jf(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Yf(r,t,e){let n=new WeakMap,i=new ie;return{update:function(s,o,a){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==h){let w=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),f===!0&&(y=3);let x=o.attributes.position.count*y,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*_*4*h),b=new za(M,x,_,h);b.type=On,b.needsUpdate=!0;let P=4*y;for(let F=0;F<h;F++){let N=g[F],z=m[F],D=v[F],q=x*_*4*F;for(let H=0;H<N.count;H++){let tt=H*P;u===!0&&(i.fromBufferAttribute(N,H),M[q+tt+0]=i.x,M[q+tt+1]=i.y,M[q+tt+2]=i.z,M[q+tt+3]=0),p===!0&&(i.fromBufferAttribute(z,H),M[q+tt+4]=i.x,M[q+tt+5]=i.y,M[q+tt+6]=i.z,M[q+tt+7]=0),f===!0&&(i.fromBufferAttribute(D,H),M[q+tt+8]=i.x,M[q+tt+9]=i.y,M[q+tt+10]=i.z,M[q+tt+11]=D.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new ct(x,_)},n.set(o,d),o.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)a.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=o.morphTargetsRelative?1:1-u;a.getUniforms().setValue(r,"morphTargetBaseInfluence",p),a.getUniforms().setValue(r,"morphTargetInfluences",l)}a.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function $f(r,t,e,n){let i=new WeakMap;function s(o){let a=o.target;a.removeEventListener("dispose",s),e.remove(a.instanceMatrix),a.instanceColor!==null&&e.remove(a.instanceColor)}return{update:function(o){let a=n.render.frame,l=o.geometry,c=t.get(o,l);if(i.get(c)!==a&&(t.update(c),i.set(c,a)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),i.get(o)!==a&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),i.set(o,a))),o.isSkinnedMesh){let h=o.skeleton;i.get(h)!==a&&(h.update(),i.set(h,a))}return c},dispose:function(){i=new WeakMap}}}var Wa=class extends Ze{constructor(t,e,n,i,s,o,a,l,c,h=1026){if(h!==Ss&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Vi),n===void 0&&h===Er&&(n=Tr),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dd=new Ze,Ru=new Wa(1,1),Ud=new za,Nd=new dc,Od=new Ga,Cu=[],Pu=[],Iu=new Float32Array(16),Lu=new Float32Array(9),Du=new Float32Array(4);function Br(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Cu[i];if(s===void 0&&(s=new Float32Array(i),Cu[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ae(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Re(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function po(r,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Zf(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Kf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2fv(this.addr,t),Re(e,t)}}function Jf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;r.uniform3fv(this.addr,t),Re(e,t)}}function Qf(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4fv(this.addr,t),Re(e,t)}}function tm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Du.set(n),r.uniformMatrix2fv(this.addr,!1,Du),Re(e,n)}}function em(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Lu.set(n),r.uniformMatrix3fv(this.addr,!1,Lu),Re(e,n)}}function nm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Iu.set(n),r.uniformMatrix4fv(this.addr,!1,Iu),Re(e,n)}}function im(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function rm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2iv(this.addr,t),Re(e,t)}}function sm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;r.uniform3iv(this.addr,t),Re(e,t)}}function am(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4iv(this.addr,t),Re(e,t)}}function om(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function lm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;r.uniform2uiv(this.addr,t),Re(e,t)}}function cm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;r.uniform3uiv(this.addr,t),Re(e,t)}}function hm(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;r.uniform4uiv(this.addr,t),Re(e,t)}}function um(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Ru.compareFunction=515,s=Ru):s=Dd,e.setTexture2D(t||s,i)}function dm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nd,i)}function pm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function fm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ud,i)}function mm(r,t){r.uniform1fv(this.addr,t)}function gm(r,t){let e=Br(t,this.size,2);r.uniform2fv(this.addr,e)}function vm(r,t){let e=Br(t,this.size,3);r.uniform3fv(this.addr,e)}function ym(r,t){let e=Br(t,this.size,4);r.uniform4fv(this.addr,e)}function xm(r,t){let e=Br(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function _m(r,t){let e=Br(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Mm(r,t){let e=Br(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function bm(r,t){r.uniform1iv(this.addr,t)}function Sm(r,t){r.uniform2iv(this.addr,t)}function wm(r,t){r.uniform3iv(this.addr,t)}function Tm(r,t){r.uniform4iv(this.addr,t)}function Em(r,t){r.uniform1uiv(this.addr,t)}function Am(r,t){r.uniform2uiv(this.addr,t)}function Rm(r,t){r.uniform3uiv(this.addr,t)}function Cm(r,t){r.uniform4uiv(this.addr,t)}function Pm(r,t,e){let n=this.cache,i=t.length,s=po(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Dd,s[o])}function Im(r,t,e){let n=this.cache,i=t.length,s=po(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Nd,s[o])}function Lm(r,t,e){let n=this.cache,i=t.length,s=po(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Od,s[o])}function Dm(r,t,e){let n=this.cache,i=t.length,s=po(e,i);Ae(n,s)||(r.uniform1iv(this.addr,s),Re(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ud,s[o])}var mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=function(i){switch(i){case 5126:return Zf;case 35664:return Kf;case 35665:return Jf;case 35666:return Qf;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return rm;case 35668:case 35672:return sm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return fm}}(e.type)}},gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=function(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return ym;case 35674:return xm;case 35675:return _m;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return Am;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},xl=/(\w+)(\])?(\[|\.)?/g;function Uu(r,t){r.seq.push(t),r.map[t.id]=t}function Um(r,t,e){let n=r.name,i=n.length;for(xl.lastIndex=0;;){let s=xl.exec(n),o=xl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===i){Uu(e,c===void 0?new mc(a,r,t):new gc(a,r,t));break}{let h=e.map[a];h===void 0&&(h=new vc(a),Uu(e,h)),e=h}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i);Um(s,t.getUniformLocation(e,s.name),this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Nu(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Nm=0,Ou=new Gt;function Fu(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+function(a,l){let c=a.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(t),o)}return i}function Om(r,t){let e=function(n){Qt._getMatrix(Ou,Qt.workingColorSpace,n);let i=`mat3( ${Ou.elements.map(s=>s.toFixed(4))} )`;switch(Qt.getTransfer(n)){case uo:return[i,"LinearTransferOETF"];case ne:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}}(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(r,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ma=new S;function Bm(){return Qt.getLuminanceCoefficients(ma),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ma.x.toFixed(4)}, ${ma.y.toFixed(4)}, ${ma.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ls(r){return r!==""}function Bu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(r){return r.replace(Hm,km)}var zm=new Map;function km(r,t){let e=Wt[t];if(e===void 0){let n=zm.get(t);if(n===void 0)throw new Error("Can not resolve #include <"+t+">");e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n)}return yc(e)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(r){return r.replace(Vm,Gm)}function Gm(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ku(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wm(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=function(z){let D="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===1?D="SHADOWMAP_TYPE_PCF":z.shadowMapType===2?D="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===3&&(D="SHADOWMAP_TYPE_VSM"),D}(e),c=function(z){let D="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case Sr:case wr:D="ENVMAP_TYPE_CUBE";break;case ho:D="ENVMAP_TYPE_CUBE_UV"}return D}(e),h=function(z){let D="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===wr&&(D="ENVMAP_MODE_REFRACTION"),D}(e),d=function(z){let D="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case 0:D="ENVMAP_BLENDING_MULTIPLY";break;case 1:D="ENVMAP_BLENDING_MIX";break;case 2:D="ENVMAP_BLENDING_ADD"}return D}(e),u=function(z){let D=z.envMapCubeUVHeight;if(D===null)return null;let q=Math.log2(D)-2,H=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:H,maxMip:q}}(e),p=function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}(e),f=function(z){let D=[];for(let q in z){let H=z[q];H!==!1&&D.push("#define "+q+" "+H)}return D.join(`
`)}(s),g=i.createProgram(),m,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ls).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ls).join(`
`),v.length>0&&(v+=`
`)):(m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),v=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Wt.tonemapping_pars_fragment:"",e.toneMapping!==0?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Om("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),o=yc(o),o=Bu(o,e),o=Hu(o,e),a=yc(a),a=Bu(a,e),a=Hu(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=y+m+o,_=y+v+a,M=Nu(i,i.VERTEX_SHADER,x),b=Nu(i,i.FRAGMENT_SHADER,_);function P(z){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(g).trim(),q=i.getShaderInfoLog(M).trim(),H=i.getShaderInfoLog(b).trim(),tt=!0,et=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(tt=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,M,b);else{let at=Fu(i,M,"vertex"),lt=Fu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+D+`
`+at+`
`+lt)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):q!==""&&H!==""||(et=!1);et&&(z.diagnostics={runnable:tt,programLog:D,vertexShader:{log:q,prefix:m},fragmentShader:{log:H,prefix:v}})}i.deleteShader(M),i.deleteShader(b),w=new br(i,g),F=function(D,q){let H={},tt=D.getProgramParameter(q,D.ACTIVE_ATTRIBUTES);for(let et=0;et<tt;et++){let at=D.getActiveAttrib(q,et),lt=at.name,mt=1;at.type===D.FLOAT_MAT2&&(mt=2),at.type===D.FLOAT_MAT3&&(mt=3),at.type===D.FLOAT_MAT4&&(mt=4),H[lt]={type:at.type,location:D.getAttribLocation(q,lt),locationSize:mt}}return H}(i,g)}let w,F;i.attachShader(g,M),i.attachShader(g,b),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return w===void 0&&P(this),w},this.getAttributes=function(){return F===void 0&&P(this),F};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(g,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var qm=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _c(t),e.set(t,n)),n}},_c=class{constructor(t){this.id=qm++,this.code=t,this.usedTimes=0}};function Xm(r,t,e,n,i,s,o){let a=new Ts,l=new xc,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,y,x,_){let M=x.fog,b=_.geometry,P=m.isMeshStandardMaterial?x.environment:null,w=(m.isMeshStandardMaterial?e:t).get(m.envMap||P),F=w&&w.mapping===ho?w.image.height:null,N=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,D=z!==void 0?z.length:0,q,H,tt,et,at=0;if(b.morphAttributes.position!==void 0&&(at=1),b.morphAttributes.normal!==void 0&&(at=2),b.morphAttributes.color!==void 0&&(at=3),N){let he=Nn[N];q=he.vertexShader,H=he.fragmentShader}else q=m.vertexShader,H=m.fragmentShader,l.update(m),tt=l.getVertexShaderID(m),et=l.getFragmentShaderID(m);let lt=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Et=_.isInstancedMesh===!0,ot=_.isBatchedMesh===!0,ut=!!m.map,vt=!!m.matcap,yt=!!w,gt=!!m.aoMap,R=!!m.lightMap,E=!!m.bumpMap,V=!!m.normalMap,G=!!m.displacementMap,L=!!m.emissiveMap,B=!!m.metalnessMap,T=!!m.roughnessMap,O=m.anisotropy>0,U=m.clearcoat>0,$=m.dispersion>0,k=m.iridescence>0,J=m.sheen>0,C=m.transmission>0,I=O&&!!m.anisotropyMap,Y=U&&!!m.clearcoatMap,X=U&&!!m.clearcoatNormalMap,Q=U&&!!m.clearcoatRoughnessMap,rt=k&&!!m.iridescenceMap,ht=k&&!!m.iridescenceThicknessMap,ft=J&&!!m.sheenColorMap,dt=J&&!!m.sheenRoughnessMap,Pt=!!m.specularMap,It=!!m.specularColorMap,Bt=!!m.specularIntensityMap,pt=C&&!!m.transmissionMap,bt=C&&!!m.thicknessMap,Ut=!!m.gradientMap,Ht=!!m.alphaMap,xt=m.alphaTest>0,_t=!!m.alphaHash,$t=!!m.extensions,re=0;m.toneMapped&&(lt!==null&&lt.isXRRenderTarget!==!0||(re=r.toneMapping));let W={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:H,defines:m.defines,customVertexShaderID:tt,customFragmentShaderID:et,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ot,batchingColor:ot&&_._colorsTexture!==null,instancing:Et,instancingColor:Et&&_.instanceColor!==null,instancingMorph:Et&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Or,alphaToCoverage:!!m.alphaToCoverage,map:ut,matcap:vt,envMap:yt,envMapMode:yt&&w.mapping,envMapCubeUVHeight:F,aoMap:gt,lightMap:R,bumpMap:E,normalMap:V,displacementMap:u&&G,emissiveMap:L,normalMapObjectSpace:V&&m.normalMapType===1,normalMapTangentSpace:V&&m.normalMapType===0,metalnessMap:B,roughnessMap:T,anisotropy:O,anisotropyMap:I,clearcoat:U,clearcoatMap:Y,clearcoatNormalMap:X,clearcoatRoughnessMap:Q,dispersion:$,iridescence:k,iridescenceMap:rt,iridescenceThicknessMap:ht,sheen:J,sheenColorMap:ft,sheenRoughnessMap:dt,specularMap:Pt,specularColorMap:It,specularIntensityMap:Bt,transmission:C,transmissionMap:pt,thicknessMap:bt,gradientMap:Ut,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ht,alphaTest:xt,alphaHash:_t,combine:m.combine,mapUv:ut&&g(m.map.channel),aoMapUv:gt&&g(m.aoMap.channel),lightMapUv:R&&g(m.lightMap.channel),bumpMapUv:E&&g(m.bumpMap.channel),normalMapUv:V&&g(m.normalMap.channel),displacementMapUv:G&&g(m.displacementMap.channel),emissiveMapUv:L&&g(m.emissiveMap.channel),metalnessMapUv:B&&g(m.metalnessMap.channel),roughnessMapUv:T&&g(m.roughnessMap.channel),anisotropyMapUv:I&&g(m.anisotropyMap.channel),clearcoatMapUv:Y&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:X&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:dt&&g(m.sheenRoughnessMap.channel),specularMapUv:Pt&&g(m.specularMap.channel),specularColorMapUv:It&&g(m.specularColorMap.channel),specularIntensityMapUv:Bt&&g(m.specularIntensityMap.channel),transmissionMapUv:pt&&g(m.transmissionMap.channel),thicknessMapUv:bt&&g(m.thicknessMap.channel),alphaMapUv:Ht&&g(m.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(V||O),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&(ut||Ht),fog:!!M,useFog:m.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:mt,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:at,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:re,decodeVideoTexture:ut&&m.map.isVideoTexture===!0&&Qt.getTransfer(m.map.colorSpace)===ne,decodeVideoTextureEmissive:L&&m.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(m.emissiveMap.colorSpace)===ne,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:$t&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&m.extensions.multiDraw===!0||ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return W.vertexUv1s=c.has(1),W.vertexUv2s=c.has(2),W.vertexUv3s=c.has(3),c.clear(),W},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let y in m.defines)v.push(y),v.push(m.defines[y]);return m.isRawShaderMaterial===!1&&(function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}(v,m),function(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}(v,m),v.push(r.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],y;if(v){let x=Nn[v];y=Si.clone(x.uniforms)}else y=m.uniforms;return y},acquireProgram:function(m,v){let y;for(let x=0,_=h.length;x<_;x++){let M=h[x];if(M.cacheKey===v){y=M,++y.usedTimes;break}}return y===void 0&&(y=new Wm(r,v,m,s),h.push(y)),y},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function jm(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function Ym(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Vu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gu(){let r=[],t=0,e=[],n=[],i=[];function s(o,a,l,c,h,d){let u=r[t];return u===void 0?(u={id:o.id,object:o,geometry:a,material:l,groupOrder:c,renderOrder:o.renderOrder,z:h,group:d},r[t]=u):(u.id=o.id,u.object=o,u.geometry=a,u.material=l,u.groupOrder=c,u.renderOrder=o.renderOrder,u.z=h,u.group=d),t++,u}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):e.push(u)},unshift:function(o,a,l,c,h,d){let u=s(o,a,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):e.unshift(u)},finish:function(){for(let o=t,a=r.length;o<a;o++){let l=r[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,a){e.length>1&&e.sort(o||Ym),n.length>1&&n.sort(a||Vu),i.length>1&&i.sort(a||Vu)}}}function $m(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new Gu,r.set(t,[i])):e>=n.length?(i=new Gu,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function Zm(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new S,color:new it};break;case"SpotLight":e={position:new S,direction:new S,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new S,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new S,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new S,halfWidth:new S,halfHeight:new S}}return r[t.id]=e,e}}}var Km=0;function Jm(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Qm(r){let t=new Zm,e=function(){let a={};return{get:function(l){if(a[l.id]!==void 0)return a[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3}}return a[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new S);let i=new S,s=new zt,o=new zt;return{setup:function(a){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,u=0,p=0,f=0,g=0,m=0,v=0,y=0,x=0,_=0,M=0;a.sort(Jm);for(let P=0,w=a.length;P<w;P++){let F=a[P],N=F.color,z=F.intensity,D=F.distance,q=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)l+=N.r*z,c+=N.g*z,h+=N.b*z;else if(F.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(F.sh.coefficients[H],z);M++}else if(F.isDirectionalLight){let H=t.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let tt=F.shadow,et=e.get(F);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=F.shadow.matrix,m++}n.directional[d]=H,d++}else if(F.isSpotLight){let H=t.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(N).multiplyScalar(z),H.distance=D,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[p]=H;let tt=F.shadow;if(F.map&&(n.spotLightMap[x]=F.map,x++,tt.updateMatrices(F),F.castShadow&&_++),n.spotLightMatrix[p]=tt.matrix,F.castShadow){let et=e.get(F);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,n.spotShadow[p]=et,n.spotShadowMap[p]=q,y++}p++}else if(F.isRectAreaLight){let H=t.get(F);H.color.copy(N).multiplyScalar(z),H.halfWidth.set(.5*F.width,0,0),H.halfHeight.set(0,.5*F.height,0),n.rectArea[f]=H,f++}else if(F.isPointLight){let H=t.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let tt=F.shadow,et=e.get(F);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,n.pointShadow[u]=et,n.pointShadowMap[u]=q,n.pointShadowMatrix[u]=F.shadow.matrix,v++}n.point[u]=H,u++}else if(F.isHemisphereLight){let H=t.get(F);H.skyColor.copy(F.color).multiplyScalar(z),H.groundColor.copy(F.groundColor).multiplyScalar(z),n.hemi[g]=H,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===d&&b.pointLength===u&&b.spotLength===p&&b.rectAreaLength===f&&b.hemiLength===g&&b.numDirectionalShadows===m&&b.numPointShadows===v&&b.numSpotShadows===y&&b.numSpotMaps===x&&b.numLightProbes===M||(n.directional.length=d,n.spot.length=p,n.rectArea.length=f,n.point.length=u,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+x-_,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=M,b.directionalLength=d,b.pointLength=u,b.spotLength=p,b.rectAreaLength=f,b.hemiLength=g,b.numDirectionalShadows=m,b.numPointShadows=v,b.numSpotShadows=y,b.numSpotMaps=x,b.numLightProbes=M,n.version=Km++)},setupView:function(a,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=a.length;g<m;g++){let v=a[g];if(v.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),c++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let y=n.rectArea[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),o.identity(),s.copy(v.matrixWorld),s.premultiply(f),o.extractRotation(s),y.halfWidth.set(.5*v.width,0,0),y.halfHeight.set(0,.5*v.height,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),u++}else if(v.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(f),p++}}},state:n}}function Wu(r){let t=new Qm(r),e=[],n=[],i={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,e.length=0,n.length=0},state:i,setupLights:function(){t.setup(e)},setupLightsView:function(s){t.setupView(e,s)},pushLight:function(s){e.push(s)},pushShadow:function(s){n.push(s)}}}function t0(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new Wu(r),t.set(e,[s])):n>=i.length?(s=new Wu(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var Mc=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function e0(r,t,e){let n=new Cr,i=new ct,s=new ct,o=new ie,a=new Mc({depthPacking:3201}),l=new bc,c={},h=e.maxTextureSize,d={[nh]:1,[ih]:0,[rn]:2},u=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Xt;f.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Tt(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function y(b,P){let w=t.update(g);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ye(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(P,null,w,u,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(P,null,w,p,g,null)}function x(b,P,w,F){let N=null,z=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)N=z;else if(N=w.isPointLight===!0?l:a,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let D=N.uuid,q=P.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let tt=H[q];tt===void 0&&(tt=N.clone(),H[q]=tt,P.addEventListener("dispose",M)),N=tt}return N.visible=P.visible,N.wireframe=P.wireframe,N.side=F===3?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:d[P.side],N.alphaMap=P.alphaMap,N.alphaTest=P.alphaTest,N.map=P.map,N.clipShadows=P.clipShadows,N.clippingPlanes=P.clippingPlanes,N.clipIntersection=P.clipIntersection,N.displacementMap=P.displacementMap,N.displacementScale=P.displacementScale,N.displacementBias=P.displacementBias,N.wireframeLinewidth=P.wireframeLinewidth,N.linewidth=P.linewidth,w.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(r.properties.get(N).light=w),N}function _(b,P,w,F,N){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===3)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let D=t.update(b),q=b.material;if(Array.isArray(q)){let H=D.groups;for(let tt=0,et=H.length;tt<et;tt++){let at=H[tt],lt=q[at.materialIndex];if(lt&&lt.visible){let mt=x(b,lt,F,N);b.onBeforeShadow(r,b,P,w,D,mt,at),r.renderBufferDirect(w,null,D,mt,b,at),b.onAfterShadow(r,b,P,w,D,mt,at)}}}else if(q.visible){let H=x(b,q,F,N);b.onBeforeShadow(r,b,P,w,D,H,null),r.renderBufferDirect(w,null,D,H,b,null),b.onAfterShadow(r,b,P,w,D,H,null)}}let z=b.children;for(let D=0,q=z.length;D<q;D++)_(z[D],P,w,F,N)}function M(b){b.target.removeEventListener("dispose",M);for(let P in c){let w=c[P],F=b.target.uuid;F in w&&(w[F].dispose(),delete w[F])}}this.render=function(b,P,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let F=r.getRenderTarget(),N=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),D=r.state;D.setBlending(0),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let q=v!==3&&this.type===3,H=v===3&&this.type!==3;for(let tt=0,et=b.length;tt<et;tt++){let at=b[tt],lt=at.shadow;if(lt===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(lt.autoUpdate===!1&&lt.needsUpdate===!1)continue;i.copy(lt.mapSize);let mt=lt.getFrameExtents();if(i.multiply(mt),s.copy(lt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/mt.x),i.x=s.x*mt.x,lt.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/mt.y),i.y=s.y*mt.y,lt.mapSize.y=s.y)),lt.map===null||q===!0||H===!0){let ot=this.type!==3?{minFilter:Sn,magFilter:Sn}:{};lt.map!==null&&lt.map.dispose(),lt.map=new Ye(i.x,i.y,ot),lt.map.texture.name=at.name+".shadowMap",lt.camera.updateProjectionMatrix()}r.setRenderTarget(lt.map),r.clear();let Et=lt.getViewportCount();for(let ot=0;ot<Et;ot++){let ut=lt.getViewport(ot);o.set(s.x*ut.x,s.y*ut.y,s.x*ut.z,s.y*ut.w),D.viewport(o),lt.updateMatrices(at,ot),n=lt.getFrustum(),_(P,w,lt.camera,at,this.type)}lt.isPointLightShadow!==!0&&this.type===3&&y(lt,w),lt.needsUpdate=!1}v=this.type,m.needsUpdate=!1,r.setRenderTarget(F,N,z)}}var n0={[nf]:1,[sf]:6,[of]:7,[af]:5,[rf]:0,[cf]:2,[hf]:4,[lf]:3};function i0(r,t){let e=new function(){let T=!1,O=new ie,U=null,$=new ie(0,0,0,0);return{setMask:function(k){U===k||T||(r.colorMask(k,k,k,k),U=k)},setLocked:function(k){T=k},setClear:function(k,J,C,I,Y){Y===!0&&(k*=I,J*=I,C*=I),O.set(k,J,C,I),$.equals(O)===!1&&(r.clearColor(k,J,C,I),$.copy(O))},reset:function(){T=!1,U=null,$.set(-1,0,0,0)}}},n=new function(){let T=!1,O=!1,U=null,$=null,k=null;return{setReversed:function(J){if(O!==J){let C=t.get("EXT_clip_control");O?C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT):C.clipControlEXT(C.LOWER_LEFT_EXT,C.NEGATIVE_ONE_TO_ONE_EXT);let I=k;k=null,this.setClear(I)}O=J},getReversed:function(){return O},setTest:function(J){J?yt(r.DEPTH_TEST):gt(r.DEPTH_TEST)},setMask:function(J){U===J||T||(r.depthMask(J),U=J)},setFunc:function(J){if(O&&(J=n0[J]),$!==J){switch(J){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}$=J}},setLocked:function(J){T=J},setClear:function(J){k!==J&&(O&&(J=1-J),r.clearDepth(J),k=J)},reset:function(){T=!1,U=null,$=null,k=null,O=!1}}},i=new function(){let T=!1,O=null,U=null,$=null,k=null,J=null,C=null,I=null,Y=null;return{setTest:function(X){T||(X?yt(r.STENCIL_TEST):gt(r.STENCIL_TEST))},setMask:function(X){O===X||T||(r.stencilMask(X),O=X)},setFunc:function(X,Q,rt){U===X&&$===Q&&k===rt||(r.stencilFunc(X,Q,rt),U=X,$=Q,k=rt)},setOp:function(X,Q,rt){J===X&&C===Q&&I===rt||(r.stencilOp(X,Q,rt),J=X,C=Q,I=rt)},setLocked:function(X){T=X},setClear:function(X){Y!==X&&(r.clearStencil(X),Y=X)},reset:function(){T=!1,O=null,U=null,$=null,k=null,J=null,C=null,I=null,Y=null}}},s=new WeakMap,o=new WeakMap,a={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,x=null,_=new it(0,0,0),M=0,b=!1,P=null,w=null,F=null,N=null,z=null,D=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,H=0,tt=r.getParameter(r.VERSION);tt.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(tt)[1]),q=H>=1):tt.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),q=H>=2);let et=null,at={},lt=r.getParameter(r.SCISSOR_BOX),mt=r.getParameter(r.VIEWPORT),Et=new ie().fromArray(lt),ot=new ie().fromArray(mt);function ut(T,O,U,$){let k=new Uint8Array(4),J=r.createTexture();r.bindTexture(T,J),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let C=0;C<U;C++)T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY?r.texImage3D(O,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,k):r.texImage2D(O+C,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,k);return J}let vt={};function yt(T){a[T]!==!0&&(r.enable(T),a[T]=!0)}function gt(T){a[T]!==!1&&(r.disable(T),a[T]=!1)}vt[r.TEXTURE_2D]=ut(r.TEXTURE_2D,r.TEXTURE_2D,1),vt[r.TEXTURE_CUBE_MAP]=ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[r.TEXTURE_2D_ARRAY]=ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),vt[r.TEXTURE_3D]=ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),yt(r.DEPTH_TEST),n.setFunc(3),G(!1),L(1),yt(r.CULL_FACE),V(0);let R={[Hi]:r.FUNC_ADD,[kp]:r.FUNC_SUBTRACT,[Vp]:r.FUNC_REVERSE_SUBTRACT};R[103]=r.MIN,R[104]=r.MAX;let E={[Gp]:r.ZERO,[Wp]:r.ONE,[qp]:r.SRC_COLOR,[Pl]:r.SRC_ALPHA,[Kp]:r.SRC_ALPHA_SATURATE,[$p]:r.DST_COLOR,[jp]:r.DST_ALPHA,[Xp]:r.ONE_MINUS_SRC_COLOR,[Il]:r.ONE_MINUS_SRC_ALPHA,[Zp]:r.ONE_MINUS_DST_COLOR,[Yp]:r.ONE_MINUS_DST_ALPHA,[Jp]:r.CONSTANT_COLOR,[Qp]:r.ONE_MINUS_CONSTANT_COLOR,[tf]:r.CONSTANT_ALPHA,[ef]:r.ONE_MINUS_CONSTANT_ALPHA};function V(T,O,U,$,k,J,C,I,Y,X){if(T!==0){if(u===!1&&(yt(r.BLEND),u=!0),T===5)k=k||O,J=J||U,C=C||$,O===f&&k===v||(r.blendEquationSeparate(R[O],R[k]),f=O,v=k),U===g&&$===m&&J===y&&C===x||(r.blendFuncSeparate(E[U],E[$],E[J],E[C]),g=U,m=$,y=J,x=C),I.equals(_)!==!1&&Y===M||(r.blendColor(I.r,I.g,I.b,Y),_.copy(I),M=Y),p=T,b=!1;else if(T!==p||X!==b){if(f===Hi&&v===Hi||(r.blendEquation(r.FUNC_ADD),f=Hi,v=Hi),X)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}g=null,m=null,y=null,x=null,_.set(0,0,0),M=0,p=T,b=X}}else u===!0&&(gt(r.BLEND),u=!1)}function G(T){P!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),P=T)}function L(T){T!==0?(yt(r.CULL_FACE),T!==w&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):gt(r.CULL_FACE),w=T}function B(T,O,U){T?(yt(r.POLYGON_OFFSET_FILL),N===O&&z===U||(r.polygonOffset(O,U),N=O,z=U)):gt(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:yt,disable:gt,bindFramebuffer:function(T,O){return l[T]!==O&&(r.bindFramebuffer(T,O),l[T]=O,T===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=O),T===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=O),!0)},drawBuffers:function(T,O){let U=h,$=!1;if(T){U=c.get(O),U===void 0&&(U=[],c.set(O,U));let k=T.textures;if(U.length!==k.length||U[0]!==r.COLOR_ATTACHMENT0){for(let J=0,C=k.length;J<C;J++)U[J]=r.COLOR_ATTACHMENT0+J;U.length=k.length,$=!0}}else U[0]!==r.BACK&&(U[0]=r.BACK,$=!0);$&&r.drawBuffers(U)},useProgram:function(T){return d!==T&&(r.useProgram(T),d=T,!0)},setBlending:V,setMaterial:function(T,O){T.side===2?gt(r.CULL_FACE):yt(r.CULL_FACE);let U=T.side===1;O&&(U=!U),G(U),T.blending===1&&T.transparent===!1?V(0):V(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),n.setFunc(T.depthFunc),n.setTest(T.depthTest),n.setMask(T.depthWrite),e.setMask(T.colorWrite);let $=T.stencilWrite;i.setTest($),$&&(i.setMask(T.stencilWriteMask),i.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),i.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),B(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?yt(r.SAMPLE_ALPHA_TO_COVERAGE):gt(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:G,setCullFace:L,setLineWidth:function(T){T!==F&&(q&&r.lineWidth(T),F=T)},setPolygonOffset:B,setScissorTest:function(T){T?yt(r.SCISSOR_TEST):gt(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+D-1),et!==T&&(r.activeTexture(T),et=T)},bindTexture:function(T,O,U){U===void 0&&(U=et===null?r.TEXTURE0+D-1:et);let $=at[U];$===void 0&&($={type:void 0,texture:void 0},at[U]=$),$.type===T&&$.texture===O||(et!==U&&(r.activeTexture(U),et=U),r.bindTexture(T,O||vt[T]),$.type=T,$.texture=O)},unbindTexture:function(){let T=at[et];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,O){let U=o.get(O);U===void 0&&(U=new WeakMap,o.set(O,U));let $=U.get(T);$===void 0&&($=r.getUniformBlockIndex(O,T.name),U.set(T,$))},uniformBlockBinding:function(T,O){let U=o.get(O).get(T);s.get(O)!==U&&(r.uniformBlockBinding(O,U,T.__bindingPointIndex),s.set(O,U))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){Et.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),Et.copy(T))},viewport:function(T){ot.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),ot.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),a={},et=null,at={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,y=null,x=null,_=new it(0,0,0),M=0,b=!1,P=null,w=null,F=null,N=null,z=null,Et.set(0,0,r.canvas.width,r.canvas.height),ot.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function qu(r,t,e,n){let i=function(s){switch(s){case yi:case _d:return{byteLength:1,components:1};case bs:case Md:case An:return{byteLength:2,components:1};case sh:case ah:return{byteLength:2,components:4};case Vi:case rh:case On:return{byteLength:4,components:1};case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(e){case Sd:case Td:return r*t;case Ed:return r*t*2;case oh:case lh:return r*t/i.components*i.byteLength;case Ad:case ch:return r*t*2/i.components*i.byteLength;case wd:return r*t*3/i.components*i.byteLength;case Fn:case hh:return r*t*4/i.components*i.byteLength;case Ia:case La:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Da:case Ua:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Bl:return Math.max(r,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(r,8)*Math.max(t,8)/2;case Hl:case zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kl:case Vl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Na:case nc:case ic:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Rd:case rc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case sc:case ac:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return p?new OffscreenCanvas(R,E):Ba("canvas")}function g(R,E,V){let G=1,L=gt(R);if((L.width>V||L.height>V)&&(G=V/Math.max(L.width,L.height)),G<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let B=Math.floor(G*L.width),T=Math.floor(G*L.height);d===void 0&&(d=f(B,T));let O=E?f(B,T):d;return O.width=B,O.height=T,O.getContext("2d").drawImage(R,0,0,B,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+B+"x"+T+")."),O}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),R}return R}function m(R){return R.generateMipmaps}function v(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(R,E,V,G,L=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let B=E;if(E===r.RED&&(V===r.FLOAT&&(B=r.R32F),V===r.HALF_FLOAT&&(B=r.R16F),V===r.UNSIGNED_BYTE&&(B=r.R8)),E===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.R8UI),V===r.UNSIGNED_SHORT&&(B=r.R16UI),V===r.UNSIGNED_INT&&(B=r.R32UI),V===r.BYTE&&(B=r.R8I),V===r.SHORT&&(B=r.R16I),V===r.INT&&(B=r.R32I)),E===r.RG&&(V===r.FLOAT&&(B=r.RG32F),V===r.HALF_FLOAT&&(B=r.RG16F),V===r.UNSIGNED_BYTE&&(B=r.RG8)),E===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.RG8UI),V===r.UNSIGNED_SHORT&&(B=r.RG16UI),V===r.UNSIGNED_INT&&(B=r.RG32UI),V===r.BYTE&&(B=r.RG8I),V===r.SHORT&&(B=r.RG16I),V===r.INT&&(B=r.RG32I)),E===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.RGB8UI),V===r.UNSIGNED_SHORT&&(B=r.RGB16UI),V===r.UNSIGNED_INT&&(B=r.RGB32UI),V===r.BYTE&&(B=r.RGB8I),V===r.SHORT&&(B=r.RGB16I),V===r.INT&&(B=r.RGB32I)),E===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(B=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(B=r.RGBA16UI),V===r.UNSIGNED_INT&&(B=r.RGBA32UI),V===r.BYTE&&(B=r.RGBA8I),V===r.SHORT&&(B=r.RGBA16I),V===r.INT&&(B=r.RGBA32I)),E===r.RGB&&V===r.UNSIGNED_INT_5_9_9_9_REV&&(B=r.RGB9_E5),E===r.RGBA){let T=L?uo:Qt.getTransfer(G);V===r.FLOAT&&(B=r.RGBA32F),V===r.HALF_FLOAT&&(B=r.RGBA16F),V===r.UNSIGNED_BYTE&&(B=T===ne?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(B=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(B=r.RGB5_A1)}return B!==r.R16F&&B!==r.R32F&&B!==r.RG16F&&B!==r.RG32F&&B!==r.RGBA16F&&B!==r.RGBA32F||t.get("EXT_color_buffer_float"),B}function _(R,E){let V;return R?E===null||E===Vi||E===Tr?V=r.DEPTH24_STENCIL8:E===On?V=r.DEPTH32F_STENCIL8:E===bs&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vi||E===Tr?V=r.DEPTH_COMPONENT24:E===On?V=r.DEPTH_COMPONENT32F:E===bs&&(V=r.DEPTH_COMPONENT16),V}function M(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Kn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function b(R){let E=R.target;E.removeEventListener("dispose",b),function(V){let G=n.get(V);if(G.__webglInit===void 0)return;let L=V.source,B=u.get(L);if(B){let T=B[G.__cacheKey];T.usedTimes--,T.usedTimes===0&&w(V),Object.keys(B).length===0&&u.delete(L)}n.remove(V)}(E),E.isVideoTexture&&h.delete(E)}function P(R){let E=R.target;E.removeEventListener("dispose",P),function(V){let G=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(G.__webglFramebuffer[B]))for(let T=0;T<G.__webglFramebuffer[B].length;T++)r.deleteFramebuffer(G.__webglFramebuffer[B][T]);else r.deleteFramebuffer(G.__webglFramebuffer[B]);G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer[B])}else{if(Array.isArray(G.__webglFramebuffer))for(let B=0;B<G.__webglFramebuffer.length;B++)r.deleteFramebuffer(G.__webglFramebuffer[B]);else r.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&r.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let B=0;B<G.__webglColorRenderbuffer.length;B++)G.__webglColorRenderbuffer[B]&&r.deleteRenderbuffer(G.__webglColorRenderbuffer[B]);G.__webglDepthRenderbuffer&&r.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let L=V.textures;for(let B=0,T=L.length;B<T;B++){let O=n.get(L[B]);O.__webglTexture&&(r.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(L[B])}n.remove(V)}(E)}function w(R){let E=n.get(R);r.deleteTexture(E.__webglTexture);let V=R.source;delete u.get(V)[E.__cacheKey],o.memory.textures--}let F=0;function N(R,E){let V=n.get(R);if(R.isVideoTexture&&function(G){let L=o.render.frame;h.get(G)!==L&&(h.set(G,L),G.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let G=R.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void et(V,R,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}e.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+E)}let z={[Qn]:r.REPEAT,[Ms]:r.CLAMP_TO_EDGE,[Ul]:r.MIRRORED_REPEAT},D={[Sn]:r.NEAREST,[uf]:r.NEAREST_MIPMAP_NEAREST,[$s]:r.NEAREST_MIPMAP_LINEAR,[Kn]:r.LINEAR,[Xo]:r.LINEAR_MIPMAP_NEAREST,[gi]:r.LINEAR_MIPMAP_LINEAR},q={[df]:r.NEVER,[xf]:r.ALWAYS,[pf]:r.LESS,[mf]:r.LEQUAL,[ff]:r.EQUAL,[yf]:r.GEQUAL,[gf]:r.GREATER,[vf]:r.NOTEQUAL};function H(R,E){if(E.type!==On||t.has("OES_texture_float_linear")!==!1||E.magFilter!==Kn&&E.magFilter!==Xo&&E.magFilter!==$s&&E.magFilter!==gi&&E.minFilter!==Kn&&E.minFilter!==Xo&&E.minFilter!==$s&&E.minFilter!==gi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,z[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,z[E.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,z[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,D[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,D[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==$s&&E.minFilter!==gi||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function tt(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",b));let G=E.source,L=u.get(G);L===void 0&&(L={},u.set(G,L));let B=function(T){let O=[];return O.push(T.wrapS),O.push(T.wrapT),O.push(T.wrapR||0),O.push(T.magFilter),O.push(T.minFilter),O.push(T.anisotropy),O.push(T.internalFormat),O.push(T.format),O.push(T.type),O.push(T.generateMipmaps),O.push(T.premultiplyAlpha),O.push(T.flipY),O.push(T.unpackAlignment),O.push(T.colorSpace),O.join()}(E);if(B!==R.__cacheKey){L[B]===void 0&&(L[B]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),L[B].usedTimes++;let T=L[R.__cacheKey];T!==void 0&&(L[R.__cacheKey].usedTimes--,T.usedTimes===0&&w(E)),R.__cacheKey=B,R.__webglTexture=L[B].texture}return V}function et(R,E,V){let G=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(G=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(G=r.TEXTURE_3D);let L=tt(R,E),B=E.source;e.bindTexture(G,R.__webglTexture,r.TEXTURE0+V);let T=n.get(B);if(B.version!==T.__version||L===!0){e.activeTexture(r.TEXTURE0+V);let O=Qt.getPrimaries(Qt.workingColorSpace),U=E.colorSpace===yr?null:Qt.getPrimaries(E.colorSpace),$=E.colorSpace===yr||O===U?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let k=g(E.image,!1,i.maxTextureSize);k=yt(E,k);let J=s.convert(E.format,E.colorSpace),C=s.convert(E.type),I,Y=x(E.internalFormat,J,C,E.colorSpace,E.isVideoTexture);H(G,E);let X=E.mipmaps,Q=E.isVideoTexture!==!0,rt=T.__version===void 0||L===!0,ht=B.dataReady,ft=M(E,k);if(E.isDepthTexture)Y=_(E.format===Er,E.type),rt&&(Q?e.texStorage2D(r.TEXTURE_2D,1,Y,k.width,k.height):e.texImage2D(r.TEXTURE_2D,0,Y,k.width,k.height,0,J,C,null));else if(E.isDataTexture)if(X.length>0){Q&&rt&&e.texStorage2D(r.TEXTURE_2D,ft,Y,X[0].width,X[0].height);for(let dt=0,Pt=X.length;dt<Pt;dt++)I=X[dt],Q?ht&&e.texSubImage2D(r.TEXTURE_2D,dt,0,0,I.width,I.height,J,C,I.data):e.texImage2D(r.TEXTURE_2D,dt,Y,I.width,I.height,0,J,C,I.data);E.generateMipmaps=!1}else Q?(rt&&e.texStorage2D(r.TEXTURE_2D,ft,Y,k.width,k.height),ht&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,k.width,k.height,J,C,k.data)):e.texImage2D(r.TEXTURE_2D,0,Y,k.width,k.height,0,J,C,k.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Q&&rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Y,X[0].width,X[0].height,k.depth);for(let dt=0,Pt=X.length;dt<Pt;dt++)if(I=X[dt],E.format!==Fn)if(J!==null)if(Q){if(ht)if(E.layerUpdates.size>0){let It=qu(I.width,I.height,E.format,E.type);for(let Bt of E.layerUpdates){let pt=I.data.subarray(Bt*It/I.data.BYTES_PER_ELEMENT,(Bt+1)*It/I.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,dt,0,0,Bt,I.width,I.height,1,J,pt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,dt,0,0,0,I.width,I.height,k.depth,J,I.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,dt,Y,I.width,I.height,k.depth,0,I.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?ht&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,dt,0,0,0,I.width,I.height,k.depth,J,C,I.data):e.texImage3D(r.TEXTURE_2D_ARRAY,dt,Y,I.width,I.height,k.depth,0,J,C,I.data)}else{Q&&rt&&e.texStorage2D(r.TEXTURE_2D,ft,Y,X[0].width,X[0].height);for(let dt=0,Pt=X.length;dt<Pt;dt++)I=X[dt],E.format!==Fn?J!==null?Q?ht&&e.compressedTexSubImage2D(r.TEXTURE_2D,dt,0,0,I.width,I.height,J,I.data):e.compressedTexImage2D(r.TEXTURE_2D,dt,Y,I.width,I.height,0,I.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?ht&&e.texSubImage2D(r.TEXTURE_2D,dt,0,0,I.width,I.height,J,C,I.data):e.texImage2D(r.TEXTURE_2D,dt,Y,I.width,I.height,0,J,C,I.data)}else if(E.isDataArrayTexture)if(Q){if(rt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ft,Y,k.width,k.height,k.depth),ht)if(E.layerUpdates.size>0){let dt=qu(k.width,k.height,E.format,E.type);for(let Pt of E.layerUpdates){let It=k.data.subarray(Pt*dt/k.data.BYTES_PER_ELEMENT,(Pt+1)*dt/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Pt,k.width,k.height,1,J,C,It)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,J,C,k.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Y,k.width,k.height,k.depth,0,J,C,k.data);else if(E.isData3DTexture)Q?(rt&&e.texStorage3D(r.TEXTURE_3D,ft,Y,k.width,k.height,k.depth),ht&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,J,C,k.data)):e.texImage3D(r.TEXTURE_3D,0,Y,k.width,k.height,k.depth,0,J,C,k.data);else if(E.isFramebufferTexture){if(rt)if(Q)e.texStorage2D(r.TEXTURE_2D,ft,Y,k.width,k.height);else{let dt=k.width,Pt=k.height;for(let It=0;It<ft;It++)e.texImage2D(r.TEXTURE_2D,It,Y,dt,Pt,0,J,C,null),dt>>=1,Pt>>=1}}else if(X.length>0){if(Q&&rt){let dt=gt(X[0]);e.texStorage2D(r.TEXTURE_2D,ft,Y,dt.width,dt.height)}for(let dt=0,Pt=X.length;dt<Pt;dt++)I=X[dt],Q?ht&&e.texSubImage2D(r.TEXTURE_2D,dt,0,0,J,C,I):e.texImage2D(r.TEXTURE_2D,dt,Y,J,C,I);E.generateMipmaps=!1}else if(Q){if(rt){let dt=gt(k);e.texStorage2D(r.TEXTURE_2D,ft,Y,dt.width,dt.height)}ht&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,J,C,k)}else e.texImage2D(r.TEXTURE_2D,0,Y,J,C,k);m(E)&&v(G),T.__version=B.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function at(R,E,V,G,L,B){let T=s.convert(V.format,V.colorSpace),O=s.convert(V.type),U=x(V.internalFormat,T,O,V.colorSpace),$=n.get(E),k=n.get(V);if(k.__renderTarget=E,!$.__hasExternalTextures){let J=Math.max(1,E.width>>B),C=Math.max(1,E.height>>B);L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?e.texImage3D(L,B,U,J,C,E.depth,0,T,O,null):e.texImage2D(L,B,U,J,C,0,T,O,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),vt(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,G,L,k.__webglTexture,0,ut(E)):(L===r.TEXTURE_2D||L>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,G,L,k.__webglTexture,B),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(R,E,V){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){let G=E.depthTexture,L=G&&G.isDepthTexture?G.type:null,B=_(E.stencilBuffer,L),T=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,O=ut(E);vt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,O,B,E.width,E.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,O,B,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,B,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,T,r.RENDERBUFFER,R)}else{let G=E.textures;for(let L=0;L<G.length;L++){let B=G[L],T=s.convert(B.format,B.colorSpace),O=s.convert(B.type),U=x(B.internalFormat,T,O,B.colorSpace),$=ut(E);V&&vt(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,U,E.width,E.height):vt(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,U,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,U,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function mt(R){let E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),G){let L=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,G.removeEventListener("dispose",L)};G.addEventListener("dispose",L),E.__depthDisposeCallback=L}E.__boundDepthTexture=G}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");(function(G,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,G),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(L.depthTexture);B.__renderTarget=L,B.__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),N(L.depthTexture,0);let T=B.__webglTexture,O=ut(L);if(L.depthTexture.format===Ss)vt(L)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,T,0);else{if(L.depthTexture.format!==Er)throw new Error("Unknown depthTexture format");vt(L)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,T,0)}})(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[G]),E.__webglDepthbuffer[G]===void 0)E.__webglDepthbuffer[G]=r.createRenderbuffer(),lt(E.__webglDepthbuffer[G],R,!1);else{let L=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer[G];r.bindRenderbuffer(r.RENDERBUFFER,B),r.framebufferRenderbuffer(r.FRAMEBUFFER,L,r.RENDERBUFFER,B)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),lt(E.__webglDepthbuffer,R,!1);else{let G=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,L),r.framebufferRenderbuffer(r.FRAMEBUFFER,G,r.RENDERBUFFER,L)}e.bindFramebuffer(r.FRAMEBUFFER,null)}let Et=[],ot=[];function ut(R){return Math.min(i.maxSamples,R.samples)}function vt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function yt(R,E){let V=R.colorSpace,G=R.format,L=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Or&&V!==yr&&(Qt.getTransfer(V)===ne?G===Fn&&L===yi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=F;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),F+=1,R},this.resetTextureUnits=function(){F=0},this.setTexture2D=N,this.setTexture2DArray=function(R,E){let V=n.get(R);R.version>0&&V.__version!==R.version?et(V,R,E):e.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(R,E){let V=n.get(R);R.version>0&&V.__version!==R.version?et(V,R,E):e.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(R,E){let V=n.get(R);R.version>0&&V.__version!==R.version?function(G,L,B){if(L.image.length!==6)return;let T=tt(G,L),O=L.source;e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+B);let U=n.get(O);if(O.version!==U.__version||T===!0){e.activeTexture(r.TEXTURE0+B);let $=Qt.getPrimaries(Qt.workingColorSpace),k=L.colorSpace===yr?null:Qt.getPrimaries(L.colorSpace),J=L.colorSpace===yr||$===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let C=L.isCompressedTexture||L.image[0].isCompressedTexture,I=L.image[0]&&L.image[0].isDataTexture,Y=[];for(let pt=0;pt<6;pt++)Y[pt]=C||I?I?L.image[pt].image:L.image[pt]:g(L.image[pt],!0,i.maxCubemapSize),Y[pt]=yt(L,Y[pt]);let X=Y[0],Q=s.convert(L.format,L.colorSpace),rt=s.convert(L.type),ht=x(L.internalFormat,Q,rt,L.colorSpace),ft=L.isVideoTexture!==!0,dt=U.__version===void 0||T===!0,Pt=O.dataReady,It,Bt=M(L,X);if(H(r.TEXTURE_CUBE_MAP,L),C){ft&&dt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Bt,ht,X.width,X.height);for(let pt=0;pt<6;pt++){It=Y[pt].mipmaps;for(let bt=0;bt<It.length;bt++){let Ut=It[bt];L.format!==Fn?Q!==null?ft?Pt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt,0,0,Ut.width,Ut.height,Q,Ut.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt,ht,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?Pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt,0,0,Ut.width,Ut.height,Q,rt,Ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt,ht,Ut.width,Ut.height,0,Q,rt,Ut.data)}}}else{if(It=L.mipmaps,ft&&dt){It.length>0&&Bt++;let pt=gt(Y[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Bt,ht,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(I){ft?Pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Y[pt].width,Y[pt].height,Q,rt,Y[pt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,Y[pt].width,Y[pt].height,0,Q,rt,Y[pt].data);for(let bt=0;bt<It.length;bt++){let Ut=It[bt].image[pt].image;ft?Pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt+1,0,0,Ut.width,Ut.height,Q,rt,Ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt+1,ht,Ut.width,Ut.height,0,Q,rt,Ut.data)}}else{ft?Pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Q,rt,Y[pt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,Q,rt,Y[pt]);for(let bt=0;bt<It.length;bt++){let Ut=It[bt];ft?Pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt+1,0,0,Q,rt,Ut.image[pt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,bt+1,ht,Q,rt,Ut.image[pt])}}}m(L)&&v(r.TEXTURE_CUBE_MAP),U.__version=O.version,L.onUpdate&&L.onUpdate(L)}G.__version=L.version}(V,R,E):e.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(R,E,V){let G=n.get(R);E!==void 0&&at(G.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&mt(R)},this.setupRenderTarget=function(R){let E=R.texture,V=n.get(R),G=n.get(E);R.addEventListener("dispose",P);let L=R.textures,B=R.isWebGLCubeRenderTarget===!0,T=L.length>1;if(T||(G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture()),G.__version=E.version,o.memory.textures++),B){V.__webglFramebuffer=[];for(let O=0;O<6;O++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[O]=[];for(let U=0;U<E.mipmaps.length;U++)V.__webglFramebuffer[O][U]=r.createFramebuffer()}else V.__webglFramebuffer[O]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let O=0;O<E.mipmaps.length;O++)V.__webglFramebuffer[O]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(T)for(let O=0,U=L.length;O<U;O++){let $=n.get(L[O]);$.__webglTexture===void 0&&($.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let O=0;O<L.length;O++){let U=L[O];V.__webglColorRenderbuffer[O]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[O]);let $=s.convert(U.format,U.colorSpace),k=s.convert(U.type),J=x(U.internalFormat,$,k,U.colorSpace,R.isXRRenderTarget===!0),C=ut(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,C,J,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,V.__webglColorRenderbuffer[O])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(B){e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture),H(r.TEXTURE_CUBE_MAP,E);for(let O=0;O<6;O++)if(E.mipmaps&&E.mipmaps.length>0)for(let U=0;U<E.mipmaps.length;U++)at(V.__webglFramebuffer[O][U],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,U);else at(V.__webglFramebuffer[O],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);m(E)&&v(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(T){for(let O=0,U=L.length;O<U;O++){let $=L[O],k=n.get($);e.bindTexture(r.TEXTURE_2D,k.__webglTexture),H(r.TEXTURE_2D,$),at(V.__webglFramebuffer,R,$,r.COLOR_ATTACHMENT0+O,r.TEXTURE_2D,0),m($)&&v(r.TEXTURE_2D)}e.unbindTexture()}else{let O=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(O=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(O,G.__webglTexture),H(O,E),E.mipmaps&&E.mipmaps.length>0)for(let U=0;U<E.mipmaps.length;U++)at(V.__webglFramebuffer[U],R,E,r.COLOR_ATTACHMENT0,O,U);else at(V.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,O,0);m(E)&&v(O),e.unbindTexture()}R.depthBuffer&&mt(R)},this.updateRenderTargetMipmap=function(R){let E=R.textures;for(let V=0,G=E.length;V<G;V++){let L=E[V];if(m(L)){let B=y(R),T=n.get(L).__webglTexture;e.bindTexture(B,T),v(B),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(vt(R)===!1){let E=R.textures,V=R.width,G=R.height,L=r.COLOR_BUFFER_BIT,B=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,T=n.get(R),O=E.length>1;if(O)for(let U=0;U<E.length;U++)e.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let U=0;U<E.length;U++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(L|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(L|=r.STENCIL_BUFFER_BIT)),O){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,T.__webglColorRenderbuffer[U]);let $=n.get(E[U]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$,0)}r.blitFramebuffer(0,0,V,G,0,0,V,G,L,r.NEAREST),l===!0&&(Et.length=0,ot.length=0,Et.push(r.COLOR_ATTACHMENT0+U),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Et.push(B),ot.push(B),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ot)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),O)for(let U=0;U<E.length;U++){e.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.RENDERBUFFER,T.__webglColorRenderbuffer[U]);let $=n.get(E[U]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+U,r.TEXTURE_2D,$,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=vt}function s0(r,t){return{convert:function(e,n=""){let i,s=Qt.getTransfer(n);if(e===yi)return r.UNSIGNED_BYTE;if(e===sh)return r.UNSIGNED_SHORT_4_4_4_4;if(e===ah)return r.UNSIGNED_SHORT_5_5_5_1;if(e===bd)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===_d)return r.BYTE;if(e===Md)return r.SHORT;if(e===bs)return r.UNSIGNED_SHORT;if(e===rh)return r.INT;if(e===Vi)return r.UNSIGNED_INT;if(e===On)return r.FLOAT;if(e===An)return r.HALF_FLOAT;if(e===Sd)return r.ALPHA;if(e===wd)return r.RGB;if(e===Fn)return r.RGBA;if(e===Td)return r.LUMINANCE;if(e===Ed)return r.LUMINANCE_ALPHA;if(e===Ss)return r.DEPTH_COMPONENT;if(e===Er)return r.DEPTH_STENCIL;if(e===oh)return r.RED;if(e===lh)return r.RED_INTEGER;if(e===Ad)return r.RG;if(e===ch)return r.RG_INTEGER;if(e===hh)return r.RGBA_INTEGER;if(e===Ia||e===La||e===Da||e===Ua)if(s===ne){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===Ia)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===La)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===Da)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===Ua)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===Ia)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===La)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===Da)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===Ua)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===Nl||e===Ol||e===Fl||e===Bl){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===Nl)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Ol)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Fl)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Bl)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===Hl||e===zl||e===kl){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===Hl||e===zl)return s===ne?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===kl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(e===Vl||e===Gl||e===Wl||e===ql||e===Xl||e===jl||e===Yl||e===$l||e===Zl||e===Kl||e===Jl||e===Ql||e===tc||e===ec){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Vl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Gl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===Wl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===ql)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Xl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===jl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Yl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===$l)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Zl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Kl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Jl)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Ql)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===tc)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===ec)return s===ne?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Na||e===nc||e===ic){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===Na)return s===ne?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===nc)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===ic)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Rd||e===rc||e===sc||e===ac){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===Na)return i.COMPRESSED_RED_RGTC1_EXT;if(e===rc)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===sc)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===ac)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Tr?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var Sc=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oe=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ze;t.properties.get(i).__webglTexture=e.texture,e.depthNear==n.depthNear&&e.depthFar==n.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new le({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends xi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,g=new wc,m=e.getContextAttributes(),v=null,y=null,x=[],_=[],M=new ct,b=null,P=new Le;P.viewport=new ie;let w=new Le;w.viewport=new ie;let F=[P,w],N=new Sc,z=null,D=null;function q(ot){let ut=_.indexOf(ot.inputSource);if(ut===-1)return;let vt=x[ut];vt!==void 0&&(vt.update(ot.inputSource,ot.frame,c||o),vt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function H(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",tt);for(let ot=0;ot<x.length;ot++){let ut=_[ot];ut!==null&&(_[ot]=null,x[ot].disconnect(ut))}z=null,D=null,g.reset(),t.setRenderTarget(v),p=null,u=null,d=null,i=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}function tt(ot){for(let ut=0;ut<ot.removed.length;ut++){let vt=ot.removed[ut],yt=_.indexOf(vt);yt>=0&&(_[yt]=null,x[yt].disconnect(vt))}for(let ut=0;ut<ot.added.length;ut++){let vt=ot.added[ut],yt=_.indexOf(vt);if(yt===-1){for(let R=0;R<x.length;R++){if(R>=_.length){_.push(vt),yt=R;break}if(_[R]===null){_[R]=vt,yt=R;break}}if(yt===-1)break}let gt=x[yt];gt&&gt.connect(vt)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let ut=x[ot];return ut===void 0&&(ut=new ys,x[ot]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(ot){let ut=x[ot];return ut===void 0&&(ut=new ys,x[ot]=ut),ut.getGripSpace()},this.getHand=function(ot){let ut=x[ot];return ut===void 0&&(ut=new ys,x[ot]=ut),ut.getHandSpace()},this.setFramebufferScaleFactor=function(ot){s=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ot){if(i=ot,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",H),i.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),i.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ye(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,vt=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Er:Ss,vt=m.stencil?Tr:Vi);let gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ye(u.textureWidth,u.textureHeight,{format:Fn,type:yi,depthTexture:new Wa(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Et.setContext(i),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let et=new S,at=new S;function lt(ot,ut){ut===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(ut.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(i===null)return;let ut=ot.near,vt=ot.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(vt=g.depthFar)),N.near=w.near=P.near=ut,N.far=w.far=P.far=vt,z===N.near&&D===N.far||(i.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,D=N.far),P.layers.mask=2|ot.layers.mask,w.layers.mask=4|ot.layers.mask,N.layers.mask=P.layers.mask|w.layers.mask;let yt=ot.parent,gt=N.cameras;lt(N,yt);for(let R=0;R<gt.length;R++)lt(gt[R],yt);gt.length===2?function(R,E,V){et.setFromMatrixPosition(E.matrixWorld),at.setFromMatrixPosition(V.matrixWorld);let G=et.distanceTo(at),L=E.projectionMatrix.elements,B=V.projectionMatrix.elements,T=L[14]/(L[10]-1),O=L[14]/(L[10]+1),U=(L[9]+1)/L[5],$=(L[9]-1)/L[5],k=(L[8]-1)/L[0],J=(B[8]+1)/B[0],C=T*k,I=T*J,Y=G/(-k+J),X=Y*-k;if(E.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(X),R.translateZ(Y),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),L[10]===-1)R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let Q=T+Y,rt=O+Y,ht=C-X,ft=I+(G-X),dt=U*O/rt*Q,Pt=$*O/rt*Q;R.projectionMatrix.makePerspective(ht,ft,dt,Pt,Q,rt),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}(N,P,w):N.projectionMatrix.copy(P.projectionMatrix),function(R,E,V){V===null?R.matrix.copy(E.matrixWorld):(R.matrix.copy(V.matrixWorld),R.matrix.invert(),R.matrix.multiply(E.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*ws*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}(ot,N,yt)},this.getCamera=function(){return N},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(ot){l=ot,u!==null&&(u.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)};let mt=null,Et=new Ld;Et.setAnimationLoop(function(ot,ut){if(h=ut.getViewerPose(c||o),f=ut,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let yt=!1;vt.length!==N.cameras.length&&(N.cameras.length=0,yt=!0);for(let R=0;R<vt.length;R++){let E=vt[R],V=null;if(p!==null)V=p.getViewport(E);else{let L=d.getViewSubImage(u,E);V=L.viewport,R===0&&(t.setRenderTargetTextures(y,L.colorTexture,u.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(y))}let G=F[R];G===void 0&&(G=new Le,G.layers.enable(R),G.viewport=new ie,F[R]=G),G.matrix.fromArray(E.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(E.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(V.x,V.y,V.width,V.height),R===0&&(N.matrix.copy(G.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),yt===!0&&N.cameras.push(G)}let gt=i.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let R=d.getDepthInformation(vt[0]);R&&R.isValid&&R.texture&&g.init(t,R,i.renderState)}}for(let vt=0;vt<x.length;vt++){let yt=_[vt],gt=x[vt];yt!==null&&gt!==void 0&&gt.update(yt,ut,c||o)}mt&&mt(ot,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),f=null}),this.setAnimationLoop=function(ot){mt=ot},this.dispose=function(){}}},Fi=new Ee,o0=new zt;function l0(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let o=t.get(s),a=o.envMap,l=o.envMapRotation;a&&(i.envMap.value=a,Fi.copy(l),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),i.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(Fi)),i.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Id(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,o,a,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))}(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(c,h){let d=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))}(i,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(i,s)):s.isPointsMaterial?function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s,o,a):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function c0(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=o.indexOf(u.__bindingPointIndex);o.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&(function(m){let v=m.uniforms,y=0,x=16;for(let M=0,b=v.length;M<b;M++){let P=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,F=P.length;w<F;w++){let N=P[w],z=Array.isArray(N.value)?N.value:[N.value];for(let D=0,q=z.length;D<q;D++){let H=c(z[D]),tt=y%x,et=tt%H.boundary,at=tt+et;y+=et,at!==0&&x-at<H.storage&&(y+=x-at),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=H.storage}}}let _=y%x;_>0&&(y+=x-_),m.__size=y,m.__cache={}}(d),p=function(m){let v=function(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=v;let y=r.createBuffer(),x=m.__size,_=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,x,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,y),y}(d),i[d.id]=p,d.addEventListener("dispose",h));let f=u.program;n.updateUBOMapping(d,f);let g=t.render.frame;s[d.id]!==g&&(function(m){let v=i[m.id],y=m.uniforms,x=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let _=0,M=y.length;_<M;_++){let b=Array.isArray(y[_])?y[_]:[y[_]];for(let P=0,w=b.length;P<w;P++){let F=b[P];if(l(F,_,P,x)===!0){let N=F.__offset,z=Array.isArray(F.value)?F.value:[F.value],D=0;for(let q=0;q<z.length;q++){let H=z[q],tt=c(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,N+D,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,D),D+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(d),s[d.id]=g)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);o=[],i={},s={}}}}var Ir=class{constructor(t={}){let{canvas:e=_f(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ce,this.toneMapping=0,this.toneMappingExposure=1;let _=this,M=!1,b=0,P=0,w=null,F=-1,N=null,z=new ie,D=new ie,q=null,H=new it(0),tt=0,et=e.width,at=e.height,lt=1,mt=null,Et=null,ot=new ie(0,0,et,at),ut=new ie(0,0,et,at),vt=!1,yt=new Cr,gt=!1,R=!1,E=new zt,V=new zt,G=new S,L=new ie,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function O(){return w===null?lt:1}let U,$,k,J,C,I,Y,X,Q,rt,ht,ft,dt,Pt,It,Bt,pt,bt,Ut,Ht,xt,_t,$t,re,W=n;function he(A,K){return e.getContext(A,K)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",cn,!1),e.addEventListener("webglcontextrestored",Ve,!1),e.addEventListener("webglcontextcreationerror",$e,!1),W===null){let K="webgl2";if(W=he(K,A),W===null)throw he(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}function Ln(){U=new Wf(W),U.init(),_t=new s0(W,U),$=new zf(W,U,t,_t),k=new i0(W,U),$.reverseDepthBuffer&&u&&k.buffers.depth.setReversed(!0),J=new jf(W),C=new jm,I=new r0(W,U,k,C,$,_t,J),Y=new Vf(_),X=new Gf(_),Q=new Nf(W),$t=new Bf(W,Q),rt=new qf(W,Q,J,$t),ht=new $f(W,rt,Q,J),Ut=new Yf(W,$,I),Bt=new kf(C),ft=new Xm(_,Y,X,U,$,$t,Bt),dt=new l0(_,C),Pt=new $m,It=new t0(U),bt=new Ff(_,Y,X,k,ht,p,l),pt=new e0(_,ht,$),re=new c0(W,J,$,k),Ht=new Hf(W,U,J),xt=new Xf(W,U,J),J.programs=ft.programs,_.capabilities=$,_.extensions=U,_.properties=C,_.renderLists=Pt,_.shadowMap=pt,_.state=k,_.info=J}Ln();let Kt=new Tc(_,W);function cn(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=J.autoReset,K=pt.enabled,nt=pt.autoUpdate,Z=pt.needsUpdate,j=pt.type;Ln(),J.autoReset=A,pt.enabled=K,pt.autoUpdate=nt,pt.needsUpdate=Z,pt.type=j}function $e(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gn(A){let K=A.target;K.removeEventListener("dispose",Gn),function(nt){(function(Z){let j=C.get(Z).programs;j!==void 0&&(j.forEach(function(st){ft.releaseProgram(st)}),Z.isShaderMaterial&&ft.releaseShaderCache(Z))})(nt),C.remove(nt)}(K)}function Dn(A,K,nt){A.transparent===!0&&A.side===2&&A.forceSinglePass===!1?(A.side=1,A.needsUpdate=!0,Ci(A,K,nt),A.side=0,A.needsUpdate=!0,Ci(A,K,nt),A.side=2):Ci(A,K,nt)}this.xr=Kt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let A=U.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=U.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(A){A!==void 0&&(lt=A,this.setSize(et,at,!1))},this.getSize=function(A){return A.set(et,at)},this.setSize=function(A,K,nt=!0){Kt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(et=A,at=K,e.width=Math.floor(A*lt),e.height=Math.floor(K*lt),nt===!0&&(e.style.width=A+"px",e.style.height=K+"px"),this.setViewport(0,0,A,K))},this.getDrawingBufferSize=function(A){return A.set(et*lt,at*lt).floor()},this.setDrawingBufferSize=function(A,K,nt){et=A,at=K,lt=nt,e.width=Math.floor(A*nt),e.height=Math.floor(K*nt),this.setViewport(0,0,A,K)},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,K,nt,Z){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,K,nt,Z),k.viewport(z.copy(ot).multiplyScalar(lt).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,K,nt,Z){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,K,nt,Z),k.scissor(D.copy(ut).multiplyScalar(lt).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){k.setScissorTest(vt=A)},this.setOpaqueSort=function(A){mt=A},this.setTransparentSort=function(A){Et=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(A=!0,K=!0,nt=!0){let Z=0;if(A){let j=!1;if(w!==null){let st=w.texture.format;j=st===hh||st===ch||st===lh}if(j){let st=w.texture.type,St=st===yi||st===Vi||st===bs||st===Tr||st===sh||st===ah,Ct=bt.getClearColor(),Lt=bt.getClearAlpha(),Ot=Ct.r,At=Ct.g,Rt=Ct.b;St?(f[0]=Ot,f[1]=At,f[2]=Rt,f[3]=Lt,W.clearBufferuiv(W.COLOR,0,f)):(g[0]=Ot,g[1]=At,g[2]=Rt,g[3]=Lt,W.clearBufferiv(W.COLOR,0,g))}else Z|=W.COLOR_BUFFER_BIT}K&&(Z|=W.DEPTH_BUFFER_BIT),nt&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",cn,!1),e.removeEventListener("webglcontextrestored",Ve,!1),e.removeEventListener("webglcontextcreationerror",$e,!1),Pt.dispose(),It.dispose(),C.dispose(),Y.dispose(),X.dispose(),ht.dispose(),$t.dispose(),re.dispose(),ft.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",Ki),Kt.removeEventListener("sessionend",$r),Oe.stop()},this.renderBufferDirect=function(A,K,nt,Z,j,st){K===null&&(K=B);let St=j.isMesh&&j.matrixWorld.determinant()<0,Ct=function(Jt,qe,Fe,qt,Vt){qe.isScene!==!0&&(qe=B),I.resetTextureUnits();let gn=qe.fog,zo=qt.isMeshStandardMaterial?qe.environment:null,es=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Or,Qi=(qt.isMeshStandardMaterial?X:Y).get(qt.envMap||zo),ko=qt.vertexColors===!0&&!!Fe.attributes.color&&Fe.attributes.color.itemSize===4,Vo=!!Fe.attributes.tangent&&(!!qt.normalMap||qt.anisotropy>0),Go=!!Fe.morphAttributes.position,li=!!Fe.morphAttributes.normal,Bp=!!Fe.morphAttributes.color,jh=0;qt.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||(jh=_.toneMapping));let Yh=Fe.morphAttributes.position||Fe.morphAttributes.normal||Fe.morphAttributes.color,Hp=Yh!==void 0?Yh.length:0,Zt=C.get(qt),zp=v.state.lights;if(gt===!0&&(R===!0||Jt!==N)){let hn=Jt===N&&qt.id===F;Bt.setState(qt,Jt,hn)}let vn=!1;qt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==zp.state.version||Zt.outputColorSpace!==es||Vt.isBatchedMesh&&Zt.batching===!1?vn=!0:Vt.isBatchedMesh||Zt.batching!==!0?Vt.isBatchedMesh&&Zt.batchingColor===!0&&Vt.colorTexture===null||Vt.isBatchedMesh&&Zt.batchingColor===!1&&Vt.colorTexture!==null||Vt.isInstancedMesh&&Zt.instancing===!1?vn=!0:Vt.isInstancedMesh||Zt.instancing!==!0?Vt.isSkinnedMesh&&Zt.skinning===!1?vn=!0:Vt.isSkinnedMesh||Zt.skinning!==!0?Vt.isInstancedMesh&&Zt.instancingColor===!0&&Vt.instanceColor===null||Vt.isInstancedMesh&&Zt.instancingColor===!1&&Vt.instanceColor!==null||Vt.isInstancedMesh&&Zt.instancingMorph===!0&&Vt.morphTexture===null||Vt.isInstancedMesh&&Zt.instancingMorph===!1&&Vt.morphTexture!==null||Zt.envMap!==Qi||qt.fog===!0&&Zt.fog!==gn?vn=!0:Zt.numClippingPlanes===void 0||Zt.numClippingPlanes===Bt.numPlanes&&Zt.numIntersection===Bt.numIntersection?(Zt.vertexAlphas!==ko||Zt.vertexTangents!==Vo||Zt.morphTargets!==Go||Zt.morphNormals!==li||Zt.morphColors!==Bp||Zt.toneMapping!==jh||Zt.morphTargetsCount!==Hp)&&(vn=!0):vn=!0:vn=!0:vn=!0:vn=!0:(vn=!0,Zt.__version=qt.version);let Pi=Zt.currentProgram;vn===!0&&(Pi=Ci(qt,qe,Vt));let $h=!1,ns=!1,Wo=!1,ve=Pi.getUniforms(),ci=Zt.uniforms;if(k.useProgram(Pi.program)&&($h=!0,ns=!0,Wo=!0),qt.id!==F&&(F=qt.id,ns=!0),$h||N!==Jt){k.buffers.depth.getReversed()?(E.copy(Jt.projectionMatrix),function(Ii){let fe=Ii.elements;fe[2]=.5*fe[2]+.5*fe[3],fe[6]=.5*fe[6]+.5*fe[7],fe[10]=.5*fe[10]+.5*fe[11],fe[14]=.5*fe[14]+.5*fe[15]}(E),function(Ii){let fe=Ii.elements;fe[11]===-1?(fe[10]=-fe[10]-1,fe[14]=-fe[14]):(fe[10]=-fe[10],fe[14]=1-fe[14])}(E),ve.setValue(W,"projectionMatrix",E)):ve.setValue(W,"projectionMatrix",Jt.projectionMatrix),ve.setValue(W,"viewMatrix",Jt.matrixWorldInverse);let hn=ve.map.cameraPosition;hn!==void 0&&hn.setValue(W,G.setFromMatrixPosition(Jt.matrixWorld)),$.logarithmicDepthBuffer&&ve.setValue(W,"logDepthBufFC",2/(Math.log(Jt.far+1)/Math.LN2)),(qt.isMeshPhongMaterial||qt.isMeshToonMaterial||qt.isMeshLambertMaterial||qt.isMeshBasicMaterial||qt.isMeshStandardMaterial||qt.isShaderMaterial)&&ve.setValue(W,"isOrthographic",Jt.isOrthographicCamera===!0),N!==Jt&&(N=Jt,ns=!0,Wo=!0)}if(Vt.isSkinnedMesh){ve.setOptional(W,Vt,"bindMatrix"),ve.setOptional(W,Vt,"bindMatrixInverse");let hn=Vt.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ve.setValue(W,"boneTexture",hn.boneTexture,I))}Vt.isBatchedMesh&&(ve.setOptional(W,Vt,"batchingTexture"),ve.setValue(W,"batchingTexture",Vt._matricesTexture,I),ve.setOptional(W,Vt,"batchingIdTexture"),ve.setValue(W,"batchingIdTexture",Vt._indirectTexture,I),ve.setOptional(W,Vt,"batchingColorTexture"),Vt._colorsTexture!==null&&ve.setValue(W,"batchingColorTexture",Vt._colorsTexture,I));let qo=Fe.morphAttributes;qo.position===void 0&&qo.normal===void 0&&qo.color===void 0||Ut.update(Vt,Fe,Pi),(ns||Zt.receiveShadow!==Vt.receiveShadow)&&(Zt.receiveShadow=Vt.receiveShadow,ve.setValue(W,"receiveShadow",Vt.receiveShadow)),qt.isMeshGouraudMaterial&&qt.envMap!==null&&(ci.envMap.value=Qi,ci.flipEnvMap.value=Qi.isCubeTexture&&Qi.isRenderTargetTexture===!1?-1:1),qt.isMeshStandardMaterial&&qt.envMap===null&&qe.environment!==null&&(ci.envMapIntensity.value=qe.environmentIntensity),ns&&(ve.setValue(W,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&(yn=Wo,(Un=ci).ambientLightColor.needsUpdate=yn,Un.lightProbe.needsUpdate=yn,Un.directionalLights.needsUpdate=yn,Un.directionalLightShadows.needsUpdate=yn,Un.pointLights.needsUpdate=yn,Un.pointLightShadows.needsUpdate=yn,Un.spotLights.needsUpdate=yn,Un.spotLightShadows.needsUpdate=yn,Un.rectAreaLights.needsUpdate=yn,Un.hemisphereLights.needsUpdate=yn),gn&&qt.fog===!0&&dt.refreshFogUniforms(ci,gn),dt.refreshMaterialUniforms(ci,qt,lt,at,v.state.transmissionRenderTarget[Jt.id]),br.upload(W,Qr(Zt),ci,I));var Un,yn;if(qt.isShaderMaterial&&qt.uniformsNeedUpdate===!0&&(br.upload(W,Qr(Zt),ci,I),qt.uniformsNeedUpdate=!1),qt.isSpriteMaterial&&ve.setValue(W,"center",Vt.center),ve.setValue(W,"modelViewMatrix",Vt.modelViewMatrix),ve.setValue(W,"normalMatrix",Vt.normalMatrix),ve.setValue(W,"modelMatrix",Vt.matrixWorld),qt.isShaderMaterial||qt.isRawShaderMaterial){let hn=qt.uniformsGroups;for(let Ii=0,fe=hn.length;Ii<fe;Ii++){let Zh=hn[Ii];re.update(Zh,Pi),re.bind(Zh,Pi)}}return Pi}(A,K,nt,Z,j);k.setMaterial(Z,St);let Lt=nt.index,Ot=1;if(Z.wireframe===!0){if(Lt=rt.getWireframeAttribute(nt),Lt===void 0)return;Ot=2}let At=nt.drawRange,Rt=nt.attributes.position,kt=At.start*Ot,ae=(At.start+At.count)*Ot;st!==null&&(kt=Math.max(kt,st.start*Ot),ae=Math.min(ae,(st.start+st.count)*Ot)),Lt!==null?(kt=Math.max(kt,0),ae=Math.min(ae,Lt.count)):Rt!=null&&(kt=Math.max(kt,0),ae=Math.min(ae,Rt.count));let ee=ae-kt;if(ee<0||ee===1/0)return;let we;$t.setup(j,Z,Ct,nt,Lt);let ue=Ht;if(Lt!==null&&(we=Q.get(Lt),ue=xt,ue.setIndex(we)),j.isMesh)Z.wireframe===!0?(k.setLineWidth(Z.wireframeLinewidth*O()),ue.setMode(W.LINES)):ue.setMode(W.TRIANGLES);else if(j.isLine){let Jt=Z.linewidth;Jt===void 0&&(Jt=1),k.setLineWidth(Jt*O()),j.isLineSegments?ue.setMode(W.LINES):j.isLineLoop?ue.setMode(W.LINE_LOOP):ue.setMode(W.LINE_STRIP)}else j.isPoints?ue.setMode(W.POINTS):j.isSprite&&ue.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ue.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))ue.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Jt=j._multiDrawStarts,qe=j._multiDrawCounts,Fe=j._multiDrawCount,qt=Lt?Q.get(Lt).bytesPerElement:1,Vt=C.get(Z).currentProgram.getUniforms();for(let gn=0;gn<Fe;gn++)Vt.setValue(W,"_gl_DrawID",gn),ue.render(Jt[gn]/qt,qe[gn])}else if(j.isInstancedMesh)ue.renderInstances(kt,ee,j.count);else if(nt.isInstancedBufferGeometry){let Jt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,qe=Math.min(nt.instanceCount,Jt);ue.renderInstances(kt,ee,qe)}else ue.render(kt,ee)},this.compile=function(A,K,nt=null){nt===null&&(nt=A),v=It.get(nt),v.init(K),x.push(v),nt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),A!==nt&&A.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(v.pushLight(j),j.castShadow&&v.pushShadow(j))}),v.setupLights();let Z=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let st=j.material;if(st)if(Array.isArray(st))for(let St=0;St<st.length;St++){let Ct=st[St];Dn(Ct,nt,j),Z.add(Ct)}else Dn(st,nt,j),Z.add(st)}),x.pop(),v=null,Z},this.compileAsync=function(A,K,nt=null){let Z=this.compile(A,K,nt);return new Promise(j=>{function st(){Z.forEach(function(St){C.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size!==0?setTimeout(st,10):j(A)}U.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Zi=null;function Ki(){Oe.stop()}function $r(){Oe.start()}let Oe=new Ld;function Zr(A,K,nt,Z){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||yt.intersectsSprite(A)){Z&&L.setFromMatrixPosition(A.matrixWorld).applyMatrix4(V);let st=ht.update(A),St=A.material;St.visible&&m.push(A,st,St,nt,L.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||yt.intersectsObject(A))){let st=ht.update(A),St=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),L.copy(A.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),L.copy(st.boundingSphere.center)),L.applyMatrix4(A.matrixWorld).applyMatrix4(V)),Array.isArray(St)){let Ct=st.groups;for(let Lt=0,Ot=Ct.length;Lt<Ot;Lt++){let At=Ct[Lt],Rt=St[At.materialIndex];Rt&&Rt.visible&&m.push(A,st,Rt,nt,L.z,At)}}else St.visible&&m.push(A,st,St,nt,L.z,null)}}let j=A.children;for(let st=0,St=j.length;st<St;st++)Zr(j[st],K,nt,Z)}function Ys(A,K,nt,Z){let j=A.opaque,st=A.transmissive,St=A.transparent;v.setupLightsView(nt),gt===!0&&Bt.setGlobalState(_.clippingPlanes,nt),Z&&k.viewport(z.copy(Z)),j.length>0&&Ji(j,K,nt),st.length>0&&Ji(st,K,nt),St.length>0&&Ji(St,K,nt),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Kr(A,K,nt,Z){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Z.id]===void 0&&(v.state.transmissionRenderTarget[Z.id]=new Ye(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?An:yi,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let j=v.state.transmissionRenderTarget[Z.id],st=Z.viewport||z;j.setSize(st.z,st.w);let St=_.getRenderTarget();_.setRenderTarget(j),_.getClearColor(H),tt=_.getClearAlpha(),tt<1&&_.setClearColor(16777215,.5),_.clear(),T&&bt.render(nt);let Ct=_.toneMapping;_.toneMapping=0;let Lt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),gt===!0&&Bt.setGlobalState(_.clippingPlanes,Z),Ji(A,nt,Z),I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j),U.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let At=0,Rt=K.length;At<Rt;At++){let kt=K[At],ae=kt.object,ee=kt.geometry,we=kt.material,ue=kt.group;if(we.side===2&&ae.layers.test(Z.layers)){let Jt=we.side;we.side=1,we.needsUpdate=!0,Jr(ae,nt,Z,ee,we,ue),we.side=Jt,we.needsUpdate=!0,Ot=!0}}Ot===!0&&(I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j))}_.setRenderTarget(St),_.setClearColor(H,tt),Lt!==void 0&&(Z.viewport=Lt),_.toneMapping=Ct}function Ji(A,K,nt){let Z=K.isScene===!0?K.overrideMaterial:null;for(let j=0,st=A.length;j<st;j++){let St=A[j],Ct=St.object,Lt=St.geometry,Ot=Z===null?St.material:Z,At=St.group;Ct.layers.test(nt.layers)&&Jr(Ct,K,nt,Lt,Ot,At)}}function Jr(A,K,nt,Z,j,st){A.onBeforeRender(_,K,nt,Z,j,st),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(_,K,nt,Z,A,st),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=1,j.needsUpdate=!0,_.renderBufferDirect(nt,K,Z,j,A,st),j.side=0,j.needsUpdate=!0,_.renderBufferDirect(nt,K,Z,j,A,st),j.side=2):_.renderBufferDirect(nt,K,Z,j,A,st),A.onAfterRender(_,K,nt,Z,j,st)}function Ci(A,K,nt){K.isScene!==!0&&(K=B);let Z=C.get(A),j=v.state.lights,st=v.state.shadowsArray,St=j.state.version,Ct=ft.getParameters(A,j.state,st,K,nt),Lt=ft.getProgramCacheKey(Ct),Ot=Z.programs;Z.environment=A.isMeshStandardMaterial?K.environment:null,Z.fog=K.fog,Z.envMap=(A.isMeshStandardMaterial?X:Y).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",Gn),Ot=new Map,Z.programs=Ot);let At=Ot.get(Lt);if(At!==void 0){if(Z.currentProgram===At&&Z.lightsStateVersion===St)return ts(A,Ct),At}else Ct.uniforms=ft.getUniforms(A),A.onBeforeCompile(Ct,_),At=ft.acquireProgram(Ct,Lt),Ot.set(Lt,At),Z.uniforms=Ct.uniforms;let Rt=Z.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Rt.clippingPlanes=Bt.uniform),ts(A,Ct),Z.needsLights=function(kt){return kt.isMeshLambertMaterial||kt.isMeshToonMaterial||kt.isMeshPhongMaterial||kt.isMeshStandardMaterial||kt.isShadowMaterial||kt.isShaderMaterial&&kt.lights===!0}(A),Z.lightsStateVersion=St,Z.needsLights&&(Rt.ambientLightColor.value=j.state.ambient,Rt.lightProbe.value=j.state.probe,Rt.directionalLights.value=j.state.directional,Rt.directionalLightShadows.value=j.state.directionalShadow,Rt.spotLights.value=j.state.spot,Rt.spotLightShadows.value=j.state.spotShadow,Rt.rectAreaLights.value=j.state.rectArea,Rt.ltc_1.value=j.state.rectAreaLTC1,Rt.ltc_2.value=j.state.rectAreaLTC2,Rt.pointLights.value=j.state.point,Rt.pointLightShadows.value=j.state.pointShadow,Rt.hemisphereLights.value=j.state.hemi,Rt.directionalShadowMap.value=j.state.directionalShadowMap,Rt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Rt.spotShadowMap.value=j.state.spotShadowMap,Rt.spotLightMatrix.value=j.state.spotLightMatrix,Rt.spotLightMap.value=j.state.spotLightMap,Rt.pointShadowMap.value=j.state.pointShadowMap,Rt.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.currentProgram=At,Z.uniformsList=null,At}function Qr(A){if(A.uniformsList===null){let K=A.currentProgram.getUniforms();A.uniformsList=br.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function ts(A,K){let nt=C.get(A);nt.outputColorSpace=K.outputColorSpace,nt.batching=K.batching,nt.batchingColor=K.batchingColor,nt.instancing=K.instancing,nt.instancingColor=K.instancingColor,nt.instancingMorph=K.instancingMorph,nt.skinning=K.skinning,nt.morphTargets=K.morphTargets,nt.morphNormals=K.morphNormals,nt.morphColors=K.morphColors,nt.morphTargetsCount=K.morphTargetsCount,nt.numClippingPlanes=K.numClippingPlanes,nt.numIntersection=K.numClipIntersection,nt.vertexAlphas=K.vertexAlphas,nt.vertexTangents=K.vertexTangents,nt.toneMapping=K.toneMapping}Oe.setAnimationLoop(function(A){Zi&&Zi(A)}),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(A){Zi=A,Kt.setAnimationLoop(A),A===null?Oe.stop():Oe.start()},Kt.addEventListener("sessionstart",Ki),Kt.addEventListener("sessionend",$r),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(K),K=Kt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,K,w),v=It.get(A,x.length),v.init(K),x.push(v),V.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),yt.setFromProjectionMatrix(V),R=this.localClippingEnabled,gt=Bt.init(this.clippingPlanes,R),m=Pt.get(A,y.length),m.init(),y.push(m),Kt.enabled===!0&&Kt.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&Zr(st,K,-1/0,_.sortObjects)}Zr(A,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(mt,Et),T=Kt.enabled===!1||Kt.isPresenting===!1||Kt.hasDepthSensing()===!1,T&&bt.addToRenderList(m,A),this.info.render.frame++,gt===!0&&Bt.beginShadows();let nt=v.state.shadowsArray;pt.render(nt,A,K),gt===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,j=m.transmissive;if(v.setupLights(),K.isArrayCamera){let st=K.cameras;if(j.length>0)for(let St=0,Ct=st.length;St<Ct;St++)Kr(Z,j,A,st[St]);T&&bt.render(A);for(let St=0,Ct=st.length;St<Ct;St++){let Lt=st[St];Ys(m,A,Lt,Lt.viewport)}}else j.length>0&&Kr(Z,j,A,K),T&&bt.render(A),Ys(m,A,K);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(_,A,K),$t.resetDefaultState(),F=-1,N=null,x.pop(),x.length>0?(v=x[x.length-1],gt===!0&&Bt.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,y.pop(),m=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,K,nt){C.get(A.texture).__webglTexture=K,C.get(A.depthTexture).__webglTexture=nt;let Z=C.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=nt===void 0,Z.__autoAllocateDepthBuffer||U.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,K){let nt=C.get(A);nt.__webglFramebuffer=K,nt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(A,K=0,nt=0){w=A,b=K,P=nt;let Z=!0,j=null,st=!1,St=!1;if(A){let Ct=C.get(A);if(Ct.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(W.FRAMEBUFFER,null),Z=!1;else if(Ct.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Ct.__hasExternalTextures)I.rebindTextures(A,C.get(A.texture).__webglTexture,C.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let At=A.depthTexture;if(Ct.__boundDepthTexture!==At){if(At!==null&&C.has(At)&&(A.width!==At.image.width||A.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(St=!0);let Ot=C.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(j=Array.isArray(Ot[K])?Ot[K][nt]:Ot[K],st=!0):j=A.samples>0&&I.useMultisampledRTT(A)===!1?C.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?Ot[nt]:Ot,z.copy(A.viewport),D.copy(A.scissor),q=A.scissorTest}else z.copy(ot).multiplyScalar(lt).floor(),D.copy(ut).multiplyScalar(lt).floor(),q=vt;if(k.bindFramebuffer(W.FRAMEBUFFER,j)&&Z&&k.drawBuffers(A,j),k.viewport(z),k.scissor(D),k.setScissorTest(q),st){let Ct=C.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct.__webglTexture,nt)}else if(St){let Ct=C.get(A.texture),Lt=K||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ct.__webglTexture,nt||0,Lt)}F=-1},this.readRenderTargetPixels=function(A,K,nt,Z,j,st,St){if(!A||!A.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=C.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){k.bindFramebuffer(W.FRAMEBUFFER,Ct);try{let Lt=A.texture,Ot=Lt.format,At=Lt.type;if(!$.textureFormatReadable(Ot))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(At))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=A.width-Z&&nt>=0&&nt<=A.height-j&&W.readPixels(K,nt,Z,j,_t.convert(Ot),_t.convert(At),st)}finally{let Lt=w!==null?C.get(w).__webglFramebuffer:null;k.bindFramebuffer(W.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,K,nt,Z,j,st,St){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=C.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(Ct=Ct[St]),Ct){let Lt=A.texture,Ot=Lt.format,At=Lt.type;if(!$.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=A.width-Z&&nt>=0&&nt<=A.height-j){k.bindFramebuffer(W.FRAMEBUFFER,Ct);let Rt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Rt),W.bufferData(W.PIXEL_PACK_BUFFER,st.byteLength,W.STREAM_READ),W.readPixels(K,nt,Z,j,_t.convert(Ot),_t.convert(At),0);let kt=w!==null?C.get(w).__webglFramebuffer:null;k.bindFramebuffer(W.FRAMEBUFFER,kt);let ae=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await function(ee,we,ue){return new Promise(function(Jt,qe){setTimeout(function Fe(){switch(ee.clientWaitSync(we,ee.SYNC_FLUSH_COMMANDS_BIT,0)){case ee.WAIT_FAILED:qe();break;case ee.TIMEOUT_EXPIRED:setTimeout(Fe,ue);break;default:Jt()}},ue)})}(W,ae,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Rt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,st),W.deleteBuffer(Rt),W.deleteSync(ae),st}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,K=null,nt=0){A.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-nt),j=Math.floor(A.image.width*Z),st=Math.floor(A.image.height*Z),St=K!==null?K.x:0,Ct=K!==null?K.y:0;I.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,nt,0,0,St,Ct,j,st),k.unbindTexture()},this.copyTextureToTexture=function(A,K,nt=null,Z=null,j=0){let st,St,Ct,Lt,Ot,At,Rt,kt,ae;A.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],K=arguments[2],j=arguments[3]||0,nt=null);let ee=A.isCompressedTexture?A.mipmaps[j]:A.image;nt!==null?(st=nt.max.x-nt.min.x,St=nt.max.y-nt.min.y,Ct=nt.isBox3?nt.max.z-nt.min.z:1,Lt=nt.min.x,Ot=nt.min.y,At=nt.isBox3?nt.min.z:0):(st=ee.width,St=ee.height,Ct=ee.depth||1,Lt=0,Ot=0,At=0),Z!==null?(Rt=Z.x,kt=Z.y,ae=Z.z):(Rt=0,kt=0,ae=0);let we=_t.convert(K.format),ue=_t.convert(K.type),Jt;K.isData3DTexture?(I.setTexture3D(K,0),Jt=W.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(I.setTexture2DArray(K,0),Jt=W.TEXTURE_2D_ARRAY):(I.setTexture2D(K,0),Jt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,K.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,K.unpackAlignment);let qe=W.getParameter(W.UNPACK_ROW_LENGTH),Fe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),qt=W.getParameter(W.UNPACK_SKIP_PIXELS),Vt=W.getParameter(W.UNPACK_SKIP_ROWS),gn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,ee.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ee.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Lt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ot),W.pixelStorei(W.UNPACK_SKIP_IMAGES,At);let zo=A.isDataArrayTexture||A.isData3DTexture,es=K.isDataArrayTexture||K.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Qi=C.get(A),ko=C.get(K),Vo=C.get(Qi.__renderTarget),Go=C.get(ko.__renderTarget);k.bindFramebuffer(W.READ_FRAMEBUFFER,Vo.__webglFramebuffer),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let li=0;li<Ct;li++)zo&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,C.get(A).__webglTexture,j,At+li),A.isDepthTexture?(es&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,C.get(K).__webglTexture,j,ae+li),W.blitFramebuffer(Lt,Ot,st,St,Rt,kt,st,St,W.DEPTH_BUFFER_BIT,W.NEAREST)):es?W.copyTexSubImage3D(Jt,j,Rt,kt,ae+li,Lt,Ot,st,St):W.copyTexSubImage2D(Jt,j,Rt,kt,ae+li,Lt,Ot,st,St);k.bindFramebuffer(W.READ_FRAMEBUFFER,null),k.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else es?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(Jt,j,Rt,kt,ae,st,St,Ct,we,ue,ee.data):K.isCompressedArrayTexture?W.compressedTexSubImage3D(Jt,j,Rt,kt,ae,st,St,Ct,we,ee.data):W.texSubImage3D(Jt,j,Rt,kt,ae,st,St,Ct,we,ue,ee):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,j,Rt,kt,st,St,we,ue,ee.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,j,Rt,kt,ee.width,ee.height,we,ee.data):W.texSubImage2D(W.TEXTURE_2D,j,Rt,kt,st,St,we,ue,ee);W.pixelStorei(W.UNPACK_ROW_LENGTH,qe),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,qt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Vt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,gn),j===0&&K.generateMipmaps&&W.generateMipmap(Jt),k.unbindTexture()},this.copyTextureToTexture3D=function(A,K,nt=null,Z=null,j=0){return A.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],K=arguments[3],j=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,K,nt,Z,j)},this.initRenderTarget=function(A){C.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),k.unbindTexture()},this.resetState=function(){b=0,P=0,w=null,k.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var ti=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ee,this.environmentIntensity=1,this.environmentRotation=new Ee,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xe=new S,qa=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ei=class extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pr,cs=new S,fr=new S,mr=new S,gr=new ct,hs=new ct,Fd=new zt,ga=new S,us=new S,va=new S,Xu=new ct,_l=new ct,ju=new ct,Mi=class extends De{constructor(t=new ei){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new Xt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ec(e,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new qa(n,3,0,!1)),pr.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=pr,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-mr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;ya(ga.set(-.5,-.5,0),mr,o,fr,i,s),ya(us.set(.5,-.5,0),mr,o,fr,i,s),ya(va.set(.5,.5,0),mr,o,fr,i,s),Xu.set(0,0),_l.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(ga,us,va,!1,cs);if(a===null&&(ya(us.set(-.5,.5,0),mr,o,fr,i,s),_l.set(0,1),a=t.ray.intersectTriangle(ga,va,us,!1,cs),a===null))return;let l=t.ray.origin.distanceTo(cs);l<t.near||l>t.far||e.push({distance:l,point:cs.clone(),uv:Zn.getInterpolation(cs,ga,us,va,Xu,_l,ju,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ya(r,t,e,n,i,s){gr.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(hs.x=s*gr.x-i*gr.y,hs.y=i*gr.x+s*gr.y):hs.copy(gr),r.copy(t),r.x+=hs.x,r.y+=hs.y,r.applyMatrix4(Fd)}var Bg=new S,Hg=new S;var zg=new S,kg=new ie,Vg=new ie,Gg=new S,Wg=new zt,qg=new S,Xg=new tn,jg=new zt,Yg=new Gi;var Ac=class extends Ze{constructor(t=null,e=1,n=1,i,s,o,a,l,c=1003,h=1003,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$g=new zt,Zg=new zt;var Xa=class extends Yt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new zt,Yu=new zt,xa=[],$u=new Tn,h0=new zt,ds=new Tt,ps=new tn,en=class extends Tt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,h0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),$u.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union($u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vr),ps.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=i[s+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,vr),Yu.multiplyMatrices(n,vr),ds.matrixWorld=Yu,ds.raycast(t,xa);for(let o=0,a=xa.length;o<a;o++){let l=xa[o];l.instanceId=s,l.object=this,e.push(l)}xa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,16*t)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ac(new Float32Array(i*this.count),i,this.count,oh,On));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Kg=new zt,Jg=new it(1,1,1),Qg=new Cr,tv=new Tn,ev=new tn,nv=new S,iv=new S,rv=new S,sv=new Rc,av=new Tt;var As=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ja=new S,Ya=new S,Zu=new zt,fs=new Gi,_a=new tn,Ml=new S,Ku=new S,$a=class extends De{constructor(t=new Xt,e=new As){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ja.fromBufferAttribute(e,i-1),Ya.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ja.distanceTo(Ya);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=s,t.ray.intersectsSphere(_a)===!1)return;Zu.copy(i).invert(),fs.copy(t.ray).applyMatrix4(Zu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=u,g=p-1;f<g;f+=c){let m=h.getX(f),v=h.getX(f+1),y=Ma(this,t,fs,l,m,v);y&&e.push(y)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(u),m=Ma(this,t,fs,l,f,g);m&&e.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let f=u,g=p-1;f<g;f+=c){let m=Ma(this,t,fs,l,f,f+1);m&&e.push(m)}if(this.isLineLoop){let f=Ma(this,t,fs,l,p-1,u);f&&e.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Ma(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(ja.fromBufferAttribute(o,i),Ya.fromBufferAttribute(o,s),e.distanceSqToSegment(ja,Ya,Ml,Ku)>n)return;Ml.applyMatrix4(r.matrixWorld);let a=t.ray.origin.distanceTo(Ml);return a<t.near||a>t.far?void 0:{distance:a,point:Ku.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var ov=new S,lv=new S;var Rs=class extends Hn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ju=new zt,Cc=new Gi,ba=new tn,Sa=new S,zn=class extends De{constructor(t=new Xt,e=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ba.radius+=s,t.ray.intersectsSphere(ba)===!1)return;Ju.copy(i).invert(),Cc.copy(t.ray).applyMatrix4(Ju);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null)for(let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);d<u;d++){let p=c.getX(d);Sa.fromBufferAttribute(h,p),Qu(Sa,p,l,i,t,e,this)}else for(let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);d<u;d++)Sa.fromBufferAttribute(h,d),Qu(Sa,d,l,i,t,e,this)}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}};function Qu(r,t,e,n,i,s,o){let a=Cc.distanceSqToPoint(r);if(a<e){let l=new S;Cc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ye=class extends Ze{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;o=e||t*n[s-1];let a,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),a=n[i]-o,a<0)l=i+1;else{if(!(a>0)){c=i;break}c=i-1}if(i=c,n[i]===o)return i/(s-1);let h=n[i];return(i+(o-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ct:new S);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new S,i=[],s=[],o=[],a=new S,l=new zt;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new S)}s[0]=new S,o[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Te(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(Te(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let f=1;f<=t;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),o[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Cs=class extends dn{constructor(t=0,e=0,n=1,i=1,s=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=o?0:i),this.aClockwise!==!0||o||(s===i?s=-i:s-=i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Cs{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,i(o,a,u,p)},calc:function(s){let o=s*s;return r+t*s+e*o+n*(o*s)}}}var wa=new S,bl=new dh,Sl=new dh,wl=new dh,kn=class extends dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new S){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?a=i[(c-1)%s]:(wa.subVectors(i[0],i[1]).add(i[0]),a=wa);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(wa.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=wa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(a.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),bl.initNonuniformCatmullRom(a.x,d.x,u.x,l.x,f,g,m),Sl.initNonuniformCatmullRom(a.y,d.y,u.y,l.y,f,g,m),wl.initNonuniformCatmullRom(a.z,d.z,u.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(a.x,d.x,u.x,l.x,this.tension),Sl.initCatmullRom(a.y,d.y,u.y,l.y,this.tension),wl.initCatmullRom(a.z,d.z,u.z,l.z,this.tension));return n.set(bl.calc(h),Sl.calc(h),wl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new S().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function td(r,t,e,n,i){let s=.5*(n-t),o=.5*(i-e),a=r*r;return(2*e-2*n+s+o)*(r*a)+(-3*e+3*n-2*s-o)*a+s*r+e}function xs(r,t,e,n){return function(i,s){let o=1-i;return o*o*s}(r,t)+function(i,s){return 2*(1-i)*i*s}(r,e)+function(i,s){return i*i*s}(r,n)}function _s(r,t,e,n,i){return function(s,o){let a=1-s;return a*a*a*o}(r,t)+function(s,o){let a=1-s;return 3*a*a*s*o}(r,e)+function(s,o){return 3*(1-s)*s*s*o}(r,n)+function(s,o){return s*s*s*o}(r,i)}var Za=class extends dn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,i.x,s.x,o.x,a.x),_s(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends dn{constructor(t=new S,e=new S,n=new S,i=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new S){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,i.x,s.x,o.x,a.x),_s(t,i.y,s.y,o.y,a.y),_s(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends dn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends dn{constructor(t=new S,e=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new S){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new S){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends dn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xs(t,i.x,s.x,o.x),xs(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends dn{constructor(t=new S,e=new S,n=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new S){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(xs(t,i.x,s.x,o.x),xs(t,i.y,s.y,o.y),xs(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(td(a,l.x,c.x,h.x,d.x),td(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},eo=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:kn,CubicBezierCurve:Za,CubicBezierCurve3:Ic,EllipseCurve:Cs,LineCurve:Ka,LineCurve3:Lc,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Qa,SplineCurve:to}),Dc=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?2*t:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new eo[i.type]().fromJSON(i))}return this}},Ps=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ka(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ja(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Za(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new to(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Cs(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Lr=class r extends Xt{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Te(i,0,2*Math.PI);let s=[],o=[],a=[],l=[],c=[],h=1/e,d=new S,u=new ct,p=new S,f=new S,g=new S,m=0,v=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,v=t[y+1].y-t[y].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,v=t[y+1].y-t[y].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let y=0;y<=e;y++){let x=n+y*h*i,_=Math.sin(x),M=Math.cos(x);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*_,d.y=t[b].y,d.z=t[b].x*M,o.push(d.x,d.y,d.z),u.x=y/e,u.y=b/(t.length-1),a.push(u.x,u.y);let P=l[3*b+0]*_,w=l[3*b+1],F=l[3*b+0]*M;c.push(P,w,F)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let _=x+y*t.length,M=_,b=_+t.length,P=_+t.length+1,w=_+1;s.push(M,b,w),s.push(P,w,b)}this.setIndex(s),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Is=class r extends Lr{constructor(t=1,e=1,n=4,i=8){let s=new Ps;s.absarc(0,-e/2,t,1.5*Math.PI,0),s.absarc(0,e/2,t,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},Uc=class r extends Xt{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new S,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let p=n+d/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class r extends Xt{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=n/2,v=0;function y(x){let _=f,M=new ct,b=new S,P=0,w=x===!0?t:e,F=x===!0?1:-1;for(let z=1;z<=i;z++)d.push(0,m*F,0),u.push(0,F,0),p.push(.5,.5),f++;let N=f;for(let z=0;z<=i;z++){let D=z/i*l+a,q=Math.cos(D),H=Math.sin(D);b.x=w*H,b.y=m*F,b.z=w*q,d.push(b.x,b.y,b.z),u.push(0,F,0),M.x=.5*q+.5,M.y=.5*H*F+.5,p.push(M.x,M.y),f++}for(let z=0;z<i;z++){let D=_+z,q=N+z;x===!0?h.push(q,q+1,D):h.push(q+1,q,D),P+=3}c.addGroup(v,P,x===!0?1:2),v+=P}(function(){let x=new S,_=new S,M=0,b=(e-t)/n;for(let P=0;P<=s;P++){let w=[],F=P/s,N=F*(e-t)+t;for(let z=0;z<=i;z++){let D=z/i,q=D*l+a,H=Math.sin(q),tt=Math.cos(q);_.x=N*H,_.y=-F*n+m,_.z=N*tt,d.push(_.x,_.y,_.z),x.set(H,b,tt).normalize(),u.push(x.x,x.y,x.z),p.push(D,1-F),w.push(f++)}g.push(w)}for(let P=0;P<i;P++)for(let w=0;w<s;w++){let F=g[w][P],N=g[w+1][P],z=g[w+1][P+1],D=g[w][P+1];(t>0||w!==0)&&(h.push(F,N,D),M+=3),(e>0||w!==s-1)&&(h.push(N,z,D),M+=3)}c.addGroup(v,M,0),v+=M})(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ls=class r extends He{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=2*Math.PI){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wi=class r extends Xt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];function a(u,p,f,g){let m=g+1,v=[];for(let y=0;y<=m;y++){v[y]=[];let x=u.clone().lerp(f,y/m),_=p.clone().lerp(f,y/m),M=m-y;for(let b=0;b<=M;b++)v[y][b]=b===0&&y===m?x:x.clone().lerp(_,b/M)}for(let y=0;y<m;y++)for(let x=0;x<2*(m-y)-1;x++){let _=Math.floor(x/2);x%2==0?(l(v[y][_+1]),l(v[y+1][_]),l(v[y][_])):(l(v[y][_+1]),l(v[y+1][_+1]),l(v[y+1][_]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=t[f+0],p.y=t[f+1],p.z=t[f+2]}function h(u,p,f,g){g<0&&u.x===1&&(o[p]=u.x-1),f.x===0&&f.z===0&&(o[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new S,f=new S,g=new S;for(let m=0;m<e.length;m+=3)c(e[m+0],p),c(e[m+1],f),c(e[m+2],g),a(p,f,g,u)})(i),function(u){let p=new S;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z}(n),function(){let u=new S;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let g=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);o.push(g,1-m)}var p;(function(){let f=new S,g=new S,m=new S,v=new S,y=new ct,x=new ct,_=new ct;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),m.set(s[M+6],s[M+7],s[M+8]),y.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),_.set(o[b+4],o[b+5]),v.copy(f).add(g).add(m).divideScalar(3);let P=d(v);h(y,b+0,f,P),h(x,b+2,g,P),h(_,b+4,m,P)}})(),function(){for(let f=0;f<o.length;f+=6){let g=o[f+0],m=o[f+2],v=o[f+4],y=Math.max(g,m,v),x=Math.min(g,m,v);y>.9&&x<.1&&(g<.2&&(o[f+0]+=1),m<.2&&(o[f+2]+=1),v<.2&&(o[f+4]+=1))}}()}(),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(s.slice(),3)),this.setAttribute("uv",new Dt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}},Nc=class r extends Wi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Ta=new S,Ea=new S,Tl=new S,Aa=new Zn,Oc=class extends Xt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(_r*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=Aa;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),v.fromBufferAttribute(a,c[2]),Aa.getNormal(Tl),d[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let x=(y+1)%3,_=d[y],M=d[x],b=Aa[h[y]],P=Aa[h[x]],w=`${_}_${M}`,F=`${M}_${_}`;F in u&&u[F]?(Tl.dot(u[F].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(P.x,P.y,P.z)),u[F]=null):w in u||(u[w]={index0:c[y],index1:c[x],normal:Tl.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];Ta.fromBufferAttribute(a,g),Ea.fromBufferAttribute(a,m),p.push(Ta.x,Ta.y,Ta.z),p.push(Ea.x,Ea.y,Ea.z)}this.setAttribute("position",new Dt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ze=class extends Ps{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ps().fromJSON(i))}return this}},u0=function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=ed(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,p;if(n&&(s=function(f,g,m,v){let y=[],x,_,M,b,P;for(x=0,_=g.length;x<_;x++)M=g[x]*v,b=x<_-1?g[x+1]*v:f.length,P=ed(f,M,b,v,!1),P===P.next&&(P.steiner=!0),y.push(x0(P));for(y.sort(g0),x=0;x<y.length;x++)m=v0(y[x],m);return m}(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let f=e;f<i;f+=e)d=r[f],u=r[f+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ds(s,o,e,a,l,p,0),o};function ed(r,t,e,n,i){let s,o;if(i===function(a,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(a[p]-a[u])*(a[u+1]+a[p+1]),p=u;return d}(r,t,e,n)>0)for(s=t;s<e;s+=n)o=nd(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=nd(s,r[s],r[s+1],o);return o&&fo(o,o.next)&&(Ns(o),o=o.next),o}function qi(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!fo(n,n.next)&&ge(n.prev,n,n.next)!==0)n=n.next;else{if(Ns(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function Ds(r,t,e,n,i,s,o){if(!r)return;!o&&s&&function(h,d,u,p){let f=h;do f.z===0&&(f.z=Fc(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(g){let m,v,y,x,_,M,b,P,w=1;do{for(v=g,g=null,_=null,M=0;v;){for(M++,y=v,b=0,m=0;m<w&&(b++,y=y.nextZ,y);m++);for(P=w;b>0||P>0&&y;)b!==0&&(P===0||!y||v.z<=y.z)?(x=v,v=v.nextZ,b--):(x=y,y=y.nextZ,P--),_?_.nextZ=x:g=x,x.prevZ=_,_=x;v=y}_.nextZ=null,w*=2}while(M>1)}(f)}(r,n,i,s);let a,l,c=r;for(;r.prev!==r.next;)if(a=r.prev,l=r.next,s?p0(r,n,i,s):d0(r))t.push(a.i/e|0),t.push(r.i/e|0),t.push(l.i/e|0),Ns(r),r=l.next,c=l.next;else if((r=l)===c){o?o===1?Ds(r=f0(qi(r),t,e),t,e,n,i,s,2):o===2&&m0(r,t,e,n,i,s):Ds(qi(r),t,e,n,i,s,1);break}}function d0(r){let t=r.prev,e=r,n=r.next;if(ge(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,u=i>s?i>o?i:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&xr(i,a,s,l,o,c,f.x,f.y)&&ge(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function p0(r,t,e,n){let i=r.prev,s=r,o=r.next;if(ge(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,d=s.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,g=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,v=Fc(p,f,t,e,n),y=Fc(g,m,t,e,n),x=r.prevZ,_=r.nextZ;for(;x&&x.z>=v&&_&&_.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==i&&x!==o&&xr(a,h,l,d,c,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==o&&xr(a,h,l,d,c,u,_.x,_.y)&&ge(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=v;){if(x.x>=p&&x.x<=g&&x.y>=f&&x.y<=m&&x!==i&&x!==o&&xr(a,h,l,d,c,u,x.x,x.y)&&ge(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==i&&_!==o&&xr(a,h,l,d,c,u,_.x,_.y)&&ge(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function f0(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!fo(i,s)&&Bd(i,n,n.next,s)&&Us(i,s)&&Us(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ns(n),Ns(n.next),n=r=s),n=n.next}while(n!==r);return qi(n)}function m0(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_0(o,a)){let l=Hd(o,a);return o=qi(o,o.next),l=qi(l,l.next),Ds(o,t,e,n,i,s,0),void Ds(l,t,e,n,i,s,0)}a=a.next}o=o.next}while(o!==r)}function g0(r,t){return r.x-t.x}function v0(r,t){let e=function(i,s){let o,a=s,l=-1/0,c=i.x,h=i.y;do{if(h<=a.y&&h>=a.next.y&&a.next.y!==a.y){let m=a.x+(h-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(m<=c&&m>l&&(l=m,o=a.x<a.next.x?a:a.next,m===c))return o}a=a.next}while(a!==s);if(!o)return null;let d=o,u=o.x,p=o.y,f,g=1/0;a=o;do c>=a.x&&a.x>=u&&c!==a.x&&xr(h<p?c:l,h,u,p,h<p?l:c,h,a.x,a.y)&&(f=Math.abs(h-a.y)/(c-a.x),Us(a,i)&&(f<g||f===g&&(a.x>o.x||a.x===o.x&&y0(o,a)))&&(o=a,g=f)),a=a.next;while(a!==d);return o}(r,t);if(!e)return t;let n=Hd(e,r);return qi(n,n.next),qi(e,e.next)}function y0(r,t){return ge(r.prev,r,t.prev)<0&&ge(t.next,r,r.next)<0}function Fc(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function x0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function xr(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function _0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!function(e,n){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==n.i&&i.next.i!==n.i&&Bd(i,i.next,e,n))return!0;i=i.next}while(i!==e);return!1}(r,t)&&(Us(r,t)&&Us(t,r)&&function(e,n){let i=e,s=!1,o=(e.x+n.x)/2,a=(e.y+n.y)/2;do i.y>a!=i.next.y>a&&i.next.y!==i.y&&o<(i.next.x-i.x)*(a-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==e);return s}(r,t)&&(ge(r.prev,r,t.prev)||ge(r,t.prev,t))||fo(r,t)&&ge(r.prev,r,r.next)>0&&ge(t.prev,t,t.next)>0)}function ge(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function fo(r,t){return r.x===t.x&&r.y===t.y}function Bd(r,t,e,n){let i=Ca(ge(r,t,e)),s=Ca(ge(r,t,n)),o=Ca(ge(e,n,r)),a=Ca(ge(e,n,t));return i!==s&&o!==a||!(i!==0||!Ra(r,e,t))||!(s!==0||!Ra(r,n,t))||!(o!==0||!Ra(e,r,n))||!(a!==0||!Ra(e,t,n))}function Ra(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ca(r){return r>0?1:r<0?-1:0}function Us(r,t){return ge(r.prev,r,r.next)<0?ge(r,t,r.next)>=0&&ge(r,r.prev,t)>=0:ge(r,t,r.prev)<0||ge(r,r.next,t)<0}function Hd(r,t){let e=new Bc(r.i,r.x,r.y),n=new Bc(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function nd(r,t,e,n){let i=new Bc(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ns(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Bc(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var vi=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];id(t),rd(n,t);let o=t.length;e.forEach(id);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,rd(n,e[l]);let a=u0(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function id(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function rd(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var En=class r extends Xt{constructor(t=new ze([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++)o(t[a]);function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:M0,x,_,M,b,P,w=!1;v&&(x=v.getSpacedPoints(h),w=!0,u=!1,_=v.computeFrenetFrames(h,!1),M=new S,b=new S,P=new S),u||(m=0,p=0,f=0,g=0);let F=a.extractPoints(c),N=F.shape,z=F.holes;if(!vi.isClockWise(N)){N=N.reverse();for(let G=0,L=z.length;G<L;G++){let B=z[G];vi.isClockWise(B)&&(z[G]=B.reverse())}}let D=vi.triangulateShape(N,z),q=N;for(let G=0,L=z.length;G<L;G++){let B=z[G];N=N.concat(B)}function H(G,L,B){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(L,B)}let tt=N.length,et=D.length;function at(G,L,B){let T,O,U,$=G.x-L.x,k=G.y-L.y,J=B.x-G.x,C=B.y-G.y,I=$*$+k*k,Y=$*C-k*J;if(Math.abs(Y)>Number.EPSILON){let X=Math.sqrt(I),Q=Math.sqrt(J*J+C*C),rt=L.x-k/X,ht=L.y+$/X,ft=((B.x-C/Q-rt)*C-(B.y+J/Q-ht)*J)/($*C-k*J);T=rt+$*ft-G.x,O=ht+k*ft-G.y;let dt=T*T+O*O;if(dt<=2)return new ct(T,O);U=Math.sqrt(dt/2)}else{let X=!1;$>Number.EPSILON?J>Number.EPSILON&&(X=!0):$<-Number.EPSILON?J<-Number.EPSILON&&(X=!0):Math.sign(k)===Math.sign(C)&&(X=!0),X?(T=-k,O=$,U=Math.sqrt(I)):(T=$,O=k,U=Math.sqrt(I/2))}return new ct(T/U,O/U)}let lt=[];for(let G=0,L=q.length,B=L-1,T=G+1;G<L;G++,B++,T++)B===L&&(B=0),T===L&&(T=0),lt[G]=at(q[G],q[B],q[T]);let mt=[],Et,ot=lt.concat();for(let G=0,L=z.length;G<L;G++){let B=z[G];Et=[];for(let T=0,O=B.length,U=O-1,$=T+1;T<O;T++,U++,$++)U===O&&(U=0),$===O&&($=0),Et[T]=at(B[T],B[U],B[$]);mt.push(Et),ot=ot.concat(Et)}for(let G=0;G<m;G++){let L=G/m,B=p*Math.cos(L*Math.PI/2),T=f*Math.sin(L*Math.PI/2)+g;for(let O=0,U=q.length;O<U;O++){let $=H(q[O],lt[O],T);yt($.x,$.y,-B)}for(let O=0,U=z.length;O<U;O++){let $=z[O];Et=mt[O];for(let k=0,J=$.length;k<J;k++){let C=H($[k],Et[k],T);yt(C.x,C.y,-B)}}}let ut=f+g;for(let G=0;G<tt;G++){let L=u?H(N[G],ot[G],ut):N[G];w?(b.copy(_.normals[0]).multiplyScalar(L.x),M.copy(_.binormals[0]).multiplyScalar(L.y),P.copy(x[0]).add(b).add(M),yt(P.x,P.y,P.z)):yt(L.x,L.y,0)}for(let G=1;G<=h;G++)for(let L=0;L<tt;L++){let B=u?H(N[L],ot[L],ut):N[L];w?(b.copy(_.normals[G]).multiplyScalar(B.x),M.copy(_.binormals[G]).multiplyScalar(B.y),P.copy(x[G]).add(b).add(M),yt(P.x,P.y,P.z)):yt(B.x,B.y,d/h*G)}for(let G=m-1;G>=0;G--){let L=G/m,B=p*Math.cos(L*Math.PI/2),T=f*Math.sin(L*Math.PI/2)+g;for(let O=0,U=q.length;O<U;O++){let $=H(q[O],lt[O],T);yt($.x,$.y,d+B)}for(let O=0,U=z.length;O<U;O++){let $=z[O];Et=mt[O];for(let k=0,J=$.length;k<J;k++){let C=H($[k],Et[k],T);w?yt(C.x,C.y+x[h-1].y,x[h-1].x+B):yt(C.x,C.y,d+B)}}}function vt(G,L){let B=G.length;for(;--B>=0;){let T=B,O=B-1;O<0&&(O=G.length-1);for(let U=0,$=h+2*m;U<$;U++){let k=tt*U,J=tt*(U+1);R(L+T+k,L+O+k,L+O+J,L+T+J)}}}function yt(G,L,B){l.push(G),l.push(L),l.push(B)}function gt(G,L,B){E(G),E(L),E(B);let T=i.length/3,O=y.generateTopUV(n,i,T-3,T-2,T-1);V(O[0]),V(O[1]),V(O[2])}function R(G,L,B,T){E(G),E(L),E(T),E(L),E(B),E(T);let O=i.length/3,U=y.generateSideWallUV(n,i,O-6,O-3,O-2,O-1);V(U[0]),V(U[1]),V(U[3]),V(U[1]),V(U[2]),V(U[3])}function E(G){i.push(l[3*G+0]),i.push(l[3*G+1]),i.push(l[3*G+2])}function V(G){s.push(G.x),s.push(G.y)}(function(){let G=i.length/3;if(u){let L=0,B=tt*L;for(let T=0;T<et;T++){let O=D[T];gt(O[2]+B,O[1]+B,O[0]+B)}L=h+2*m,B=tt*L;for(let T=0;T<et;T++){let O=D[T];gt(O[0]+B,O[1]+B,O[2]+B)}}else{for(let L=0;L<et;L++){let B=D[L];gt(B[2],B[1],B[0])}for(let L=0;L<et;L++){let B=D[L];gt(B[0]+tt*h,B[1]+tt*h,B[2]+tt*h)}}n.addGroup(G,i.length/3-G,0)})(),function(){let G=i.length/3,L=0;vt(q,L),L+=q.length;for(let B=0,T=z.length;B<T;B++){let O=z[B];vt(O,L),L+=O.length}n.addGroup(G,i.length/3-G,1)}()}this.setAttribute("position",new Dt(i,3)),this.setAttribute("uv",new Dt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return function(e,n,i){if(i.shapes=[],Array.isArray(e))for(let s=0,o=e.length;s<o;s++){let a=e[s];i.shapes.push(a.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new eo[i.type]().fromJSON(i)),new r(n,t.options)}},M0={generateTopUV:function(r,t,e,n,i){let s=t[3*e],o=t[3*e+1],a=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new ct(s,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[3*e],a=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],d=t[3*n+2],u=t[3*i],p=t[3*i+1],f=t[3*i+2],g=t[3*s],m=t[3*s+1],v=t[3*s+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-d),new ct(u,1-f),new ct(g,1-v)]:[new ct(a,1-l),new ct(h,1-d),new ct(p,1-f),new ct(m,1-v)]}},Hc=class r extends Wi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Dr=class r extends Wi{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Os=class r extends Xt{constructor(t=.5,e=1,n=32,i=1,s=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/(i=Math.max(1,i)),p=new S,f=new ct;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let v=s+m/n*o;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<i;g++){let m=g*(n+1);for(let v=0;v<n;v++){let y=v+m,x=y,_=y+n+1,M=y+n+2,b=y+1;a.push(x,_,b),a.push(_,M,b)}}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zc=class r extends Xt{constructor(t=new ze([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(e),p=u.shape,f=u.holes;vi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let y=f[m];vi.isClockWise(y)===!0&&(f[m]=y.reverse())}let g=vi.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let y=f[m];p=p.concat(y)}for(let m=0,v=p.length;m<v;m++){let y=p[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,v=g.length;m<v;m++){let y=g[m],x=y[0]+d,_=y[1]+d,M=y[2]+d;n.push(x,_,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Dt(i,3)),this.setAttribute("normal",new Dt(s,3)),this.setAttribute("uv",new Dt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return function(e,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let o=e[i];n.shapes.push(o.uuid)}else n.shapes.push(e.uuid);return n}(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}},nn=class r extends Xt{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new S,u=new S,p=[],f=[],g=[],m=[];for(let v=0;v<=n;v++){let y=[],x=v/n,_=0;v===0&&o===0?_=.5/e:v===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let b=M/e;d.x=-t*Math.cos(i+b*s)*Math.sin(o+x*a),d.y=t*Math.cos(o+x*a),d.z=t*Math.sin(i+b*s)*Math.sin(o+x*a),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(b+_,1-x),y.push(c++)}h.push(y)}for(let v=0;v<n;v++)for(let y=0;y<e;y++){let x=h[v][y+1],_=h[v][y],M=h[v+1][y],b=h[v+1][y+1];(v!==0||o>0)&&p.push(x,_,b),(v!==n-1||l<Math.PI)&&p.push(_,M,b)}this.setIndex(p),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},kc=class r extends Wi{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Vn=class r extends Xt{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new S,d=new S,u=new S;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*s,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(g),d.y=(t+e*Math.cos(m))*Math.sin(g),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,v=(i+1)*(p-1)+f,y=(i+1)*p+f;o.push(g,m,y),o.push(m,v,y)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Vc=class r extends Xt{constructor(t=1,e=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new S,u=new S,p=new S,f=new S,g=new S,m=new S,v=new S;for(let x=0;x<=n;++x){let _=x/n*s*Math.PI*2;y(_,s,o,t,p),y(_+.01,s,o,t,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,P=-e*Math.cos(b),w=e*Math.sin(b);d.x=p.x+(P*v.x+w*g.x),d.y=p.y+(P*v.y+w*g.y),d.z=p.z+(P*v.z+w*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(x/n),h.push(M/i)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let M=(i+1)*(x-1)+(_-1),b=(i+1)*x+(_-1),P=(i+1)*x+_,w=(i+1)*(x-1)+_;a.push(M,b,w),a.push(b,P,w)}function y(x,_,M,b,P){let w=Math.cos(x),F=Math.sin(x),N=M/_*x,z=Math.cos(N);P.x=b*(2+z)*.5*w,P.y=b*(2+z)*F*.5,P.z=b*Math.sin(N)*.5}this.setIndex(a),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Xi=class r extends Xt{constructor(t=new Qa(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new S,l=new S,c=new ct,h=new S,d=[],u=[],p=[],f=[];function g(m){h=t.getPointAt(m/e,h);let v=o.normals[m],y=o.binormals[m];for(let x=0;x<=i;x++){let _=x/i*Math.PI*2,M=Math.sin(_),b=-Math.cos(_);l.x=b*v.x+M*y.x,l.y=b*v.y+M*y.y,l.z=b*v.z+M*y.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<e;m++)g(m);g(s===!1?e:0),function(){for(let m=0;m<=e;m++)for(let v=0;v<=i;v++)c.x=m/e,c.y=v/i,p.push(c.x,c.y)}(),function(){for(let m=1;m<=e;m++)for(let v=1;v<=i;v++){let y=(i+1)*(m-1)+(v-1),x=(i+1)*m+(v-1),_=(i+1)*m+v,M=(i+1)*(m-1)+v;f.push(y,x,M),f.push(x,_,M)}}()})(),this.setIndex(f),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new eo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Gc=class extends Xt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new S,s=new S;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),v=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),s.fromBufferAttribute(o,v),sd(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,d),sd(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Dt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function sd(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var cv=Object.freeze({__proto__:null,BoxGeometry:pe,CapsuleGeometry:Is,CircleGeometry:Uc,ConeGeometry:Ls,CylinderGeometry:He,DodecahedronGeometry:Nc,EdgesGeometry:Oc,ExtrudeGeometry:En,IcosahedronGeometry:Hc,LatheGeometry:Lr,OctahedronGeometry:Dr,PlaneGeometry:Be,PolyhedronGeometry:Wi,RingGeometry:Os,ShapeGeometry:zc,SphereGeometry:nn,TetrahedronGeometry:kc,TorusGeometry:Vn,TorusKnotGeometry:Vc,TubeGeometry:Xi,WireframeGeometry:Gc});var no=class extends le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},te=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ee,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ji=class extends te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Pa(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function b0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ur=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];e:{t:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break n}if(t>=s)break e;{let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0}}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Ur{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:s=t,a=2*e-n;break;case Qh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,l=2*n-e;break;case Qh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),g=f*f,m=g*f,v=-u*m+2*u*g-u*f,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,x=(-1-p)*m+(1.5+p)*g+.5*f,_=p*m-p*g;for(let M=0;M!==a;++M)s[M]=v*o[h+M]+y*o[c+M]+x*o[l+M]+_*o[d+M];return s}},qc=class extends Ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Xc=class extends Ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Oa:e=this.InterpolantFactoryMethodDiscrete;break;case oc:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oa;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&b0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a];if(c!==t[a+1]&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let f=e[h+p];if(f!==e[d+p]||f!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};wn.prototype.TimeBufferType=Float32Array,wn.prototype.ValueBufferType=Float32Array,wn.prototype.DefaultInterpolation=oc;var zi=class extends wn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool",zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=Oa,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends wn{};jc.prototype.ValueTypeName="color";var Yc=class extends wn{};Yc.prototype.ValueTypeName="number";var $c=class extends Ur{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)de.slerpFlat(s,0,o,c-a,o,c,l);return s}},io=class extends wn{InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion",io.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends wn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string",ki.prototype.ValueBufferType=Array,ki.prototype.DefaultInterpolation=Oa,ki.prototype.InterpolantFactoryMethodLinear=void 0,ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends wn{};Zc.prototype.ValueTypeName="vector";var Kc=class{constructor(t,e,n){let i=this,s,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){l++,o===!1&&i.onStart!==void 0&&i.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},S0=new Kc,Jc=class{constructor(t){this.manager=t!==void 0?t:S0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ro=class extends Nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},El=new zt,ad=new S,od=new S,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(ad),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ld=new zt,ms=new S,Al=new S,Qc=class extends so{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(ms),Al.copy(n.position),Al.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Al),n.updateMatrixWorld(),i.makeTranslation(-ms.x,-ms.y,-ms.z),ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld)}},bi=class extends Nr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qc}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},th=class extends so{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ao=class extends Nr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var hv=new zt,uv=new zt,dv=new zt;var oo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=cd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=cd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function cd(){return performance.now()}var pv=new S,fv=new de,mv=new S,gv=new S;var vv=new S,yv=new de,xv=new S,_v=new S;var ph="\\[\\]\\.:\\/",w0=new RegExp("["+ph+"]","g"),Rl="[^"+ph+"]",T0="[^"+ph.replace("\\.","")+"]",E0=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Rl)+/(WCOD+)?/.source.replace("WCOD",T0)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl)+"$"),A0=["material","materials","bones","map"],me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=E0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);A0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t)}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=class{constructor(r,t,e){let n=e||me.parseTrackName(t);this._targetGroup=r,this._bindings=r.subscribe_(t,n)}getValue(r,t){this.bind();let e=this._targetGroup.nCachedObjects_,n=this._bindings[e];n!==void 0&&n.getValue(r,t)}setValue(r,t){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].setValue(r,t)}bind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].bind()}unbind(){let r=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=r.length;t!==e;++t)r[t].unbind()}},me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray],me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var hd=new zt,lo=class{constructor(t,e,n=0,i=1/0){this.ray=new Gi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(t,e=!0,n=[]){return eh(t,this,n,e),n.sort(ud),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)eh(t[i],this,n,e);return n.sort(ud),n}};function ud(r,t){return r.distance-t.distance}function eh(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)eh(s[o],t,e,!0)}}var bv=new ct;var Sv=new S,wv=new S;var Tv=new S;var Ev=new S,Av=new zt,Rv=new zt;var Cv=new S,Pv=new it,Iv=new it;var Lv=new S,Dv=new S,Uv=new S;var Nv=new S,Ov=new Es;var Fv=new Tn;var Bv=new S;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);var mo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},R0=new Pr(-1,1,1,-1,0,1),fh=class extends Xt{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},C0=new fh,wi=class{constructor(t){this._mesh=new Tt(C0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,R0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var go=class extends sn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Si.clone(t.uniforms),this.material=new le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new wi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Bs=class extends sn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},vo=class extends sn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var yo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new Ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new go(mo),this.copyPass.material.blending=dd,this.clock=new oo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bs!==void 0&&(o instanceof Bs?n=!0:o instanceof vo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hs=class extends sn{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var kd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hr=class r extends sn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new it(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ye(s,o,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new Ye(s,o,{type:An});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Ye(s,o,{type:An});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),o=Math.round(o/2)}let a=kd;this.highPassUniforms=Si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ct(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=mo;this.copyUniforms=Si.clone(h.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Se,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new it,this.oldClearAlpha=1,this.basic=new be,this.fsQuad=new wi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ct(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Hr.BlurDirectionX=new ct(1,0);Hr.BlurDirectionY=new ct(0,1);var Vd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xo=class extends sn{constructor(){super();let t=Vd;this.uniforms=Si.clone(t.uniforms),this.material=new no({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new wi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===ne&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===md?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gd?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===co?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vd?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var kr=class extends ti{constructor(){super();let t=new pe;t.deleteAttribute("uv");let e=new te({side:ih}),n=new te,i=new bi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Tt(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Tt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Tt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Tt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Tt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Tt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new Tt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new Tt(t,zr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new Tt(t,zr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let f=new Tt(t,zr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let g=new Tt(t,zr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Tt(t,zr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let v=new Tt(t,zr(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zr(r){let t=new be;return t.color.setScalar(r),t}var P0="photos",I0="media";var vy={[P0]:new Map,[I0]:new Map};function Gd(r,t,e,n,i,s={}){let o=D0(r,t,e,n,i),a=o.canvas.getContext("2d"),l=o.canvas.width-46,c=e==="gold"?58:46;for(let h of[s.voice&&"voice",s.back&&"back"].filter(Boolean))a.save(),a.shadowColor="rgba(0,0,0,.35)",a.shadowBlur=8,a.fillStyle=h==="voice"?"rgba(255,90,106,.95)":"rgba(255,211,107,.95)",a.beginPath(),a.arc(l,c,22,0,Math.PI*2),a.fill(),a.restore(),a.strokeStyle="#fff",a.fillStyle="#fff",a.lineWidth=3.2,a.lineCap="round",a.lineJoin="round",h==="voice"?(a.beginPath(),a.moveTo(l-10,c-5),a.lineTo(l-5,c-5),a.lineTo(l+1,c-11),a.lineTo(l+1,c+11),a.lineTo(l-5,c+5),a.lineTo(l-10,c+5),a.closePath(),a.fill(),a.beginPath(),a.arc(l+3,c,7,-.9,.9),a.stroke(),a.beginPath(),a.arc(l+3,c,12,-.9,.9),a.stroke()):(a.beginPath(),a.arc(l,c,9,-2.6,1.6),a.stroke(),a.beginPath(),a.moveTo(l-13,c-9),a.lineTo(l-8,c-2),a.lineTo(l-2,c-9),a.stroke()),l-=52;return o}function Wd(r,t,e,n){let i=r.width,s=r.height,o=document.createElement("canvas");o.width=i,o.height=s;let a=o.getContext("2d"),l=t&&t.type==="photo"&&t.image?"photo":t&&t.type==="text"&&t.text?"text":"none",c=`${n}, "Kaiti SC", "STKaiti", "KaiTi", cursive`,h=(g,m,v,y,x="#fbf6ea")=>{a.fillStyle=x,a.fillRect(g,m,v,y);for(let _=0;_<v*y/220;_++)a.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,a.fillRect(g+Math.random()*v,m+Math.random()*y,1.5,1.5)},d,u,p,f;if(e==="polaroid"){h(0,0,i,s,"#f6f1e4");let g=r.__img||{x:30,y:30,w:i-60,h:i-60};d=g.x,u=g.y,p=g.w,f=g.h}else if(e==="gold"){let g=a.createLinearGradient(0,0,i,s);g.addColorStop(0,"#6e4a12"),g.addColorStop(.3,"#e9c76d"),g.addColorStop(.6,"#9a6b1c"),g.addColorStop(1,"#f2d98f"),a.fillStyle=g,a.fillRect(0,0,i,s),d=34,u=34,p=i-68,f=s-68}else a.beginPath(),a.roundRect?a.roundRect(0,0,i,s,28):a.rect(0,0,i,s),a.clip(),d=0,u=0,p=i,f=s;if(l==="photo"){let g=Math.max(p/t.image.width,f/t.image.height),m=p/g,v=f/g;if(a.drawImage(t.image,(t.image.width-m)/2,(t.image.height-v)/2,m,v,d,u,p,f),t.text){let y=a.createLinearGradient(0,u+f-120,0,u+f);y.addColorStop(0,"rgba(0,0,0,0)"),y.addColorStop(1,"rgba(0,0,0,.6)"),a.fillStyle=y,a.fillRect(d,u+f-120,p,120),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",_o(a,t.text,p-50,40,c),a.fillText(t.text,d+p/2,u+f-42)}e==="polaroid"&&(a.strokeStyle="rgba(0,0,0,.12)",a.lineWidth=2,a.strokeRect(d,u,p,f))}else{e==="polaroid"&&(d=0,u=0,p=i,f=s),e!=="polaroid"&&h(d,u,p,f);let g=()=>{a.save(),a.translate(d+p-92,u+82),a.rotate(.18),a.strokeStyle="rgba(180,60,60,.5)",a.lineWidth=3,a.beginPath(),a.arc(0,0,46,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(0,0,37,0,Math.PI*2),a.stroke(),a.fillStyle="rgba(180,60,60,.58)",a.font="600 14px Georgia, serif",a.textAlign="center",a.fillText("MERRY",0,-5),a.fillText("XMAS",0,14),a.restore()};if(l==="text"){let m=p-76,v=f-210,y=String(t.text).split(`
`).length,x=66,_,M;do a.font=`${x}px ${c}`,_=L0(a,t.text,m),M=x*1.55,x-=2;while((_.length*M>v||_.length>y&&x>34)&&x>18);let b=_.length<=4,P=_.length*M,w=b?u+60+(f-60-P)/2+M*.7:u+150+x;a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;let F=w+x*.3;for(let N=F-Math.floor((F-u-40)/M)*M;N<u+f-30;N+=M)a.beginPath(),a.moveTo(d+34,N),a.lineTo(d+p-34,N),a.stroke();g(),a.fillStyle="#3a2a22",a.textBaseline="alphabetic",a.textAlign=b?"center":"left",_.forEach((N,z)=>a.fillText(N,b?d+p/2:d+50,w+z*M)),a.fillStyle="rgba(180,70,70,.7)",a.textAlign="right",a.font=`${Math.round(x*.6)}px ${c}`,a.fillText("\u2661",d+p-50,Math.min(u+f-40,w+(_.length-1)*M+M*.95))}else{a.strokeStyle="rgba(160,120,90,.22)",a.lineWidth=1.5;for(let m=u+70;m<u+f-30;m+=54)a.beginPath(),a.moveTo(d+34,m),a.lineTo(d+p-34,m),a.stroke();g(),a.fillStyle="rgba(120,90,70,.45)",a.textAlign="center",a.font=`34px ${c}`,a.fillText("\u2661",d+p/2,u+f*.6)}}return o}function L0(r,t,e){let n=[];for(let i of String(t).split(`
`)){let s="";for(let o of i)r.measureText(s+o).width>e&&s?(n.push(s),s=o):s+=o;n.push(s)}return n}function D0(r,t,e,n,i){let s=r.width,o=r.height,a=document.createElement("canvas"),l=a.getContext("2d");if(e==="polaroid"){let h=n?120:70,d=520,u=Math.min(1.6,Math.max(.62,s/o)),p=u>=1?d:Math.round(d*u),f=u>=1?Math.round(d/u):d,g=p+30*2;a.width=g,a.height=30+f+h,a.__img={x:30,y:30,w:p,h:f},l.fillStyle="#fbf8f1",l.fillRect(0,0,a.width,a.height);for(let m=0;m<1400;m++)l.fillStyle=`rgba(120,100,70,${Math.random()*.05})`,l.fillRect(Math.random()*a.width,Math.random()*a.height,1.5,1.5);mh(l,r,s,o,30,30,p,f),l.strokeStyle="rgba(0,0,0,0.12)",l.lineWidth=2,l.strokeRect(30,30,p,f),n&&t&&(l.fillStyle="#3a2f28",l.textAlign="center",l.textBaseline="middle",_o(l,t,g-60,52,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(t,g/2,30+f+h/2+4))}else if(e==="gold"){let h=s/o,d=h>=1?560:Math.round(560*h),u=h>=1?Math.round(560/h):560,p=34;a.width=d+p*2,a.height=u+p*2+(n&&t?64:0);let f=l.createLinearGradient(0,0,a.width,a.height);f.addColorStop(0,"#7a5214"),f.addColorStop(.25,"#f7dc8a"),f.addColorStop(.5,"#a8741e"),f.addColorStop(.75,"#ffe9a8"),f.addColorStop(1,"#6e4a12"),l.fillStyle=f,l.fillRect(0,0,a.width,a.height),l.strokeStyle="rgba(60,35,5,0.6)",l.lineWidth=3,l.strokeRect(p*.35,p*.35,a.width-p*.7,a.height-p*.7),l.fillStyle="#1a1208",l.fillRect(p-6,p-6,d+12,u+12),mh(l,r,s,o,p,p,d,u),n&&t&&(l.fillStyle="#3b2606",l.textAlign="center",l.textBaseline="middle",_o(l,t,a.width-60,40,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(t,a.width/2,u+p*2+22))}else{let h=s/o;a.width=h>=1?600:Math.round(600*h),a.height=h>=1?Math.round(600/h):600;let d=28;if(l.beginPath(),l.roundRect?l.roundRect(0,0,a.width,a.height,d):l.rect(0,0,a.width,a.height),l.clip(),mh(l,r,s,o,0,0,a.width,a.height),n&&t){let u=l.createLinearGradient(0,a.height-110,0,a.height);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.6)"),l.fillStyle=u,l.fillRect(0,a.height-110,a.width,110),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle",_o(l,t,a.width-60,44,`${i}, "Kaiti SC", "STKaiti", "KaiTi", cursive`),l.fillText(t,a.width/2,a.height-42)}}return{canvas:a,aspect:a.width/a.height}}function mh(r,t,e,n,i,s,o,a){let l=Math.max(o/e,a/n),c=o/l,h=a/l;r.drawImage(t,(e-c)/2,(n-h)/2,c,h,i,s,o,a)}function _o(r,t,e,n,i){let s=n;do r.font=`${s}px ${i}`,s-=2;while(r.measureText(t).width>e&&s>14)}var Rn=null,Mo=null,gh=new Set;function Xd(r){Mo=r}function yh(r){return gh.add(r),()=>gh.delete(r)}var vh=()=>gh.forEach(r=>{try{r(Rn?Rn.key:null)}catch{}});function bo(r,t=r){if(Gr(),!r)return Promise.resolve();let e=new Audio(r);return e.playsInline=!0,Rn={a:e,key:t},Mo?.duck?.(!0),vh(),new Promise(n=>{let i=()=>{Rn&&Rn.a===e&&(Rn=null,Mo?.duck?.(!1),vh()),n()};e.onended=i,e.onerror=i,e.play().catch(i)})}function Gr(){if(!Rn)return;let{a:r}=Rn;Rn=null;try{r.pause()}catch{}Mo?.duck?.(!1),vh()}var ks=r=>!!Rn&&(r==null||Rn.key===r),zs;function Vs(){if(!zs){let r=window.AudioContext||window.webkitAudioContext;if(!r)return null;zs=new r}return zs.state==="suspended"&&zs.resume(),zs}function ke(r=880,t=.18,e=1.6){let n=Vs();if(!n)return;let i=n.currentTime,s=n.createGain();s.gain.value=t,s.connect(n.destination),[[1,1],[2.76,.45],[5.4,.22],[8.93,.1]].forEach(([o,a])=>{let l=n.createOscillator(),c=n.createGain();l.type="sine",l.frequency.value=r*o,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(a,i+.004),c.gain.exponentialRampToValueAtTime(5e-4,i+e/Math.sqrt(o)),l.connect(c),c.connect(s),l.start(i),l.stop(i+e+.1)})}function jd(r=1){let t=Vs();if(!t)return;let e=t.currentTime,n=t.createOscillator(),i=t.createGain();n.type="triangle",n.frequency.setValueAtTime(260*r,e),n.frequency.exponentialRampToValueAtTime(620*r,e+.08),i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(.22,e+.01),i.gain.exponentialRampToValueAtTime(1e-4,e+.22),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.25),ke(1046*r,.06,.9)}function xe(r=784){[0,4,7,12,16].forEach((t,e)=>setTimeout(()=>ke(r*Math.pow(2,t/12),.1,1.8),e*70))}function Yd(){let r=Vs();if(!r)return;let t=r.currentTime,e=r.createOscillator(),n=r.createGain();e.type="sine",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(60,t+.15),n.gain.setValueAtTime(.25,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.2),e.connect(n),n.connect(r.destination),e.start(t),e.stop(t+.22)}var ii;function Wr(r=.5){let t=Vs();if(!t)return;if(!ii){ii=t.createBuffer(1,t.sampleRate*.6,t.sampleRate);let s=ii.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=Math.random()*2-1}let e=t.currentTime,n=t.createGain();n.gain.value=r,n.connect(t.destination);let i=(s,o,a,l,c,h=.9)=>{let d=t.createBufferSource();d.buffer=ii;let u=t.createBiquadFilter();u.type="bandpass",u.Q.value=h,u.frequency.setValueAtTime(a,e+s),u.frequency.exponentialRampToValueAtTime(l,e+s+o);let p=t.createBiquadFilter();p.type="highpass",p.frequency.value=700;let f=t.createGain();f.gain.setValueAtTime(1e-4,e+s),f.gain.exponentialRampToValueAtTime(c,e+s+o*.35),f.gain.exponentialRampToValueAtTime(1e-4,e+s+o),d.connect(u),u.connect(p),p.connect(f),f.connect(n),d.start(e+s,Math.random()*.2,o+.05)};i(0,.28,1400,4200,.35),i(.05,.22,2600,6e3,.12,1.6);for(let s=0;s<5;s++)i(.03+Math.random()*.2,.025+Math.random()*.03,3e3+Math.random()*3e3,5e3+Math.random()*3e3,.08+Math.random()*.08,3);i(.27,.06,900,600,.12,1.2)}var Vr=.8,$d=!0;function Zd(r,t=.8){$d=r,Vr=t}function qr(r,t){let e=r.createGain();return e.gain.value=t*Vr,e.connect(r.destination),e}function Kd(r){if(!ii){ii=r.createBuffer(1,r.sampleRate*.6,r.sampleRate);let e=ii.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}let t=r.createBufferSource();return t.buffer=ii,t.loop=!0,t}var ri=()=>$d&&Vs();function Cn(r=.9,t=!0,e=.35){let n=ri();if(!n)return;let i=n.currentTime,s=qr(n,e),o=Kd(n),a=n.createBiquadFilter(),l=n.createGain();a.type="bandpass",a.Q.value=1.4,a.frequency.setValueAtTime(t?300:3e3,i),a.frequency.exponentialRampToValueAtTime(t?3200:260,i+r),l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(1,i+r*.45),l.gain.exponentialRampToValueAtTime(1e-4,i+r),o.connect(a),a.connect(l),l.connect(s),o.start(i),o.stop(i+r+.05)}function Yi(r=1.5,t=14,e=.05){if(!ri())return;let n=Math.round(r*t),i=[1568,1760,2093,2349,2637,3136,3520];for(let s=0;s<n;s++)setTimeout(()=>ke(i[Math.floor(Math.random()*i.length)],e*Vr*(.5+Math.random()*.6),.8),s/n*r*1e3+Math.random()*60)}function xh(r=2,t=.12){let e=ri();if(!e)return;let n=e.currentTime,i=qr(e,t);[0,7,12].forEach((s,o)=>{let a=e.createOscillator(),l=e.createGain();a.type=o?"sine":"triangle",a.frequency.setValueAtTime(110*Math.pow(2,s/12),n),a.frequency.exponentialRampToValueAtTime(440*Math.pow(2,s/12),n+r),l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(o?.35:.6,n+r*.9),l.gain.exponentialRampToValueAtTime(1e-4,n+r+.15),a.connect(l),l.connect(i),a.start(n),a.stop(n+r+.2)}),Cn(r,!0,t*1.6)}var qd=0;function Jd(r=1){let t=ri();if(!t||performance.now()-qd<110)return;qd=performance.now();let e=t.currentTime,n=qr(t,.32*Math.min(1.4,r)),i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(90+Math.random()*30,e),i.frequency.exponentialRampToValueAtTime(38,e+.45),s.gain.setValueAtTime(1,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.6),i.connect(s),s.connect(n),i.start(e),i.stop(e+.65);let o=Kd(t),a=t.createBiquadFilter(),l=t.createGain();a.type="lowpass",a.frequency.setValueAtTime(2400,e),a.frequency.exponentialRampToValueAtTime(300,e+.5),l.gain.setValueAtTime(.7,e),l.gain.exponentialRampToValueAtTime(1e-4,e+.55),o.connect(a),a.connect(l),l.connect(n),o.start(e),o.stop(e+.6);for(let c=0;c<10;c++){let h=t.createBufferSource(),d=t.createBiquadFilter(),u=t.createGain(),p=e+.25+Math.random()*.9;h.buffer=ii,d.type="highpass",d.frequency.value=3e3+Math.random()*3e3,u.gain.setValueAtTime(1e-4,p),u.gain.exponentialRampToValueAtTime(.25+Math.random()*.3,p+.004),u.gain.exponentialRampToValueAtTime(1e-4,p+.04),h.connect(d),d.connect(u),u.connect(n),h.start(p,Math.random()*.4,.06)}}function Qd(r=.8){let t=ri();if(!t)return;let e=t.currentTime,n=qr(t,.08),i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.setValueAtTime(700,e),i.frequency.exponentialRampToValueAtTime(2400,e+r),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(1,e+.08),s.gain.exponentialRampToValueAtTime(1e-4,e+r),i.connect(s),s.connect(n),i.start(e),i.stop(e+r+.05),Cn(r,!0,.12)}function tp(r=!1){let t=ri();if(!t)return;let e=t.currentTime,n=qr(t,.18),i=t.createOscillator(),s=t.createGain();i.type="sine",i.frequency.value=r?1320:880,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(1,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+(r?.6:.25)),i.connect(s),s.connect(n),i.start(e),i.stop(e+.7)}function ep(r=1){ri()&&(ke(2093,.12*r*Vr,2.2),setTimeout(()=>ke(3136,.07*r*Vr,1.8),60),Yi(.8,18,.035*r))}function si(r=3,t=.09){let e=ri();if(!e)return;let n=e.currentTime,i=qr(e,t);[262,330,392,523,659].forEach((s,o)=>{let a=e.createOscillator(),l=e.createGain();a.type="sine",a.frequency.value=s,a.detune.value=(Math.random()-.5)*12,l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(.5/(1+o*.3),n+r*.5),l.gain.exponentialRampToValueAtTime(1e-4,n+r),a.connect(l),l.connect(i),a.start(n),a.stop(n+r+.1)})}function np(){ri()&&[0,4,7,11,14,19].forEach((r,t)=>setTimeout(()=>ke(784*Math.pow(2,r/12),.09*Vr,2),t*90))}var So=.35,Mt=Math.PI*2,_e=r=>r<0?0:r>1?1:r,Xr=r=>r*r*(3-2*r);var ip=["swirl","burst","spiral","wave","rain"],U0=[.35,.3,.5,.5,.45],Gs={snow:"#a8dcff",sakura:"#ff9ccf",rose:"#ff3d63",lily:"#fff1d6",maple:"#ff7a2e"},N0={petalOrbit:[{t:0,d:1.75,el:.62,az:-1.7,look:.55,w:1},{t:.55,d:1.2,el:.24,az:-.55,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],crane:[{t:0,d:.34,el:.02,az:-.5,look:.04,w:1},{t:.55,d:.42,el:-.1,az:.35,look:.8,w:1},{t:.72,d:.55,el:-.14,az:.45,look:1,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],orbit:[{t:0,d:.8,el:.3,az:-2.2,look:.45,w:1},{t:.78,d:.9,el:.12,az:.15,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],dolly:[{t:0,d:2.3,el:.42,az:.25,look:.55,w:1},{t:.75,d:1.05,el:.12,az:0,look:.5,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}],swoop:[{t:0,d:1.5,el:1.3,az:.9,look:.35,w:1},{t:.55,d:.7,el:.05,az:-.35,look:.45,w:1},{t:1,d:1,el:.1,az:0,look:.5,w:0}]},O0=new Set(["model","pine","cedar","holly"]),wo=new Set(["heart","text","star","snowflake"]),jt=()=>{let r=0,t=0;for(;r===0;)r=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(r))*Math.cos(Mt*t)},F0={low:1,medium:1.5,high:2};function B0(r){let t=[],e=[];for(let i of r){let s=i.index?i.toNonIndexed():i;t.push(...s.attributes.position.array),e.push(...s.attributes.normal.array)}let n=new Xt;return n.setAttribute("position",new Dt(t,3)),n.setAttribute("normal",new Dt(e,3)),n}function jr(r){let t=[],e=[],n=[];for(let s of r){let o=s.index?s.toNonIndexed():s;if(t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array),o.attributes.uv)n.push(...o.attributes.uv.array);else for(let a=0;a<o.attributes.position.count;a++)n.push(.5,.5)}let i=new Xt;return i.setAttribute("position",new Dt(t,3)),i.setAttribute("normal",new Dt(e,3)),i.setAttribute("uv",new Dt(n,2)),i}function To(r,t,e=.25,n=0,i=6){let s=new Be(r,t,4,i);s.translate(0,t/2,0);let o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/t;o.setZ(a,e*r*(l*l*4)*(.4+c)-n*t*c*c)}return s.computeVertexNormals(),s}var H0=`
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
`,z0=`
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
`,k0=`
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
`,V0=`
  attribute float aRand;
  uniform float uTime, uPR;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aRand * 2.2) * uPR;
    vAlpha = 0.25 + 0.6 * (0.5 + 0.5 * sin(uTime * (0.5 + aRand * 2.0) + aRand * 80.0));
  }
`,rp=`
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uColor, smoothstep(0.5, 0.05, d) * vAlpha);
  }
`,Eo=class{constructor(t,e){this.cfg=e,this.canvas=t,this.renderer=new Ir({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=ce,this.renderer.toneMapping=pd,this.scene=new ti,this.camera=new Le(45,1,.1,400);let n=new _i(this.renderer);this.scene.environment=n.fromScene(new kr,.04).texture,n.dispose(),this.scene.add(new ao(16777215,.35)),this.starLight=new bi(16765562,8,14,1.6),this.scene.add(this.starLight),this.group=new oe,this.group.position.y=-.3,this.scene.add(this.group),this.composer=new yo(this.renderer),this.composer.addPass(new Hs(this.scene,this.camera)),this.bloom=new Hr(new ct(256,256),e.bloom,.42,.68),this.composer.addPass(this.bloom),this.overlayScene=new ti,this.overlayGroup=new oe,this.overlayScene.add(this.overlayGroup);let i=new Hs(this.overlayScene,this.camera);i.clear=!1,i.clearDepth=!0,this.composer.addPass(i),this.composer.addPass(new xo),this.state="tree",this.mix=0,this.mixTarget=0,this.time=0,this.snowTime=0,this.rotVel=0,this.rotTarget=0,this.spin=0,this.tilt=.08,this.tiltTarget=.08,this.zoom=1,this.focusIdx=-1,this.photos=[],this.photoSources=[],this.spread=So,this.mixSpeed=null,this.intro=null,this.starAppear=1,this.starDrop=0,this.fx=[],this.rotScale=1,this._q=new de,this._q2=new de,this._v=new S,this._v2=new S,this._m=new zt,this._m2=new zt,this._e=new Ee,this._q2=new de,this._e2=new Ee,this._s=new S,this.raycaster=new lo,this._yAxis=new S(0,1,0),this._qf=new de,this.notes=[],this._seed=Math.random()*4294967296>>>0;for(let s of["buildParticles","buildOrnaments","buildStar","buildBaseGifts"]){let o=this[s].bind(this),a=0;for(let l of s)a=a*31+l.charCodeAt(0)>>>0;this[s]=(...l)=>this.seeded(a,()=>o(...l))}this.buildAll(),this.buildFx(),this.resize()}get H(){return this.cfg.height}get R(){return this.cfg.width}get baseY(){return-this.cfg.height/2}get isFir(){return O0.has(this.cfg.treeStyle)}get isModel(){return this.isFir||this.cfg.treeStyle==="lowpoly"}modelLayer(t){let e=Math.max(3,Math.round(this.cfg.layers)),n=t/e,i=(t+1)/e,s=this.R*Math.pow(1-n,.95)*1.02+.08,o=t===e-1?0:this.R*Math.pow(1-i,.95)*.42;return{L:e,f0:n,f1:i,rb:s,rt:o}}modelRadius(t){let e=Math.max(3,Math.round(this.cfg.layers)),n=Math.min(e-1,Math.floor(t*e)),{f0:i,f1:s,rb:o,rt:a}=this.modelLayer(n);return o+(a-o)*((t-i)/(s-i))}radiusAt(t){let e=this.R;if(this.isFir)return this.firEnvelope(t)*.9;if(this.isModel)return this.modelRadius(t);switch(this.cfg.treeStyle){case"tiered":{let n=Math.max(2,Math.round(this.cfg.layers)),i=t*n%1;return e*Math.pow(1-t,.95)*(1-.42*i)+.05}case"plump":return e*Math.pow(1-t,.72);case"slim":return e*.7*(1-t);default:return e*(1-t)}}envelopeAt(t){let e=this.R;if(this.isFir)return this.firEnvelope(t);if(this.isModel)return e*Math.pow(1-t,.95)*.95+.1;switch(this.cfg.treeStyle){case"plump":return e*Math.pow(1-t,.72);case"slim":return e*.7*(1-t);case"tiered":return e*Math.pow(1-t,.95)*.9;default:return e*(1-t)}}scatterPoint(t,e,n){let i=this.cfg.scatterShape,s=11*this.cfg.scatterRange*(i==="text"?.52:wo.has(i)?.64:1);switch(this.cfg.scatterShape){case"galaxy":{let a=e%3,l=s*1.15*Math.pow(Math.random(),.65)+.6,c=a*Mt/3+l*.42+jt()*.35/(.4+l*.08);t.set(Math.cos(c)*l,jt()*.45*(1.2-l/(s*1.5)),Math.sin(c)*l),t.applyAxisAngle(new S(1,0,0),.38);break}case"heart":{let o=Math.random()*Mt,a=Math.pow(Math.random(),.45),l=s/17,c=16*Math.pow(Math.sin(o),3),h=13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o);t.set(c*l*a,h*l*a+s*.12,jt()*s*.12*(1.1-a*.6));break}case"shell":{let o=Math.random()*2-1,a=Math.random()*Mt,l=s*(.85+Math.random()*.15),c=Math.sqrt(1-o*o);t.set(Math.cos(a)*c*l,o*l*.85,Math.sin(a)*c*l);break}case"star":{let o=Math.floor(Math.random()*10),a=u=>{let p=u%2?s*.36:s*.86,f=Math.PI/2+u*Math.PI/5;return[Math.cos(f)*p,Math.sin(f)*p]},[l,c]=a(o),[h,d]=a(o+1);if(Math.random()<.45){let u=Math.random();t.set(l+(h-l)*u+jt()*.08,c+(d-c)*u+jt()*.08,jt()*.15)}else{let u=Math.random(),p=Math.random();u+p>1&&(u=1-u,p=1-p),t.set(l*u+h*p,c*u+d*p,jt()*s*.05)}t.y+=s*.05;break}case"snowflake":{let o=Math.floor(Math.random()*6)*Math.PI/3+Math.PI/2,a=s*.9,l,c,h=Math.random();if(h<.5){let d=Math.pow(Math.random(),.8);l=Math.cos(o)*a*d,c=Math.sin(o)*a*d}else if(h<.92){let d=Math.random()<.5?.42:.7,u=Math.random()<.5?1:-1,p=a*(d<.5?.3:.2)*Math.random(),f=o+u*Math.PI/3;l=Math.cos(o)*a*d+Math.cos(f)*p,c=Math.sin(o)*a*d+Math.sin(f)*p}else{let d=Math.random()*Mt,u=a*.16;l=Math.cos(d)*u,c=Math.sin(d)*u}t.set(l+jt()*.07,c+jt()*.07+s*.05,jt()*.12);break}case"text":{let o=this.textPoints();if(!o.length){t.set(jt()*s*.3,jt()*s*.3,jt());break}let a=Math.floor(Math.random()*o.length/2)*2;t.set(o[a]*s+jt()*.05,o[a+1]*s+jt()*.05+s*.05,jt()*.18);break}case"ring":{let o=Math.random()*Mt,a=s*(.7+jt()*.12);t.set(Math.cos(o)*a,jt()*.6,Math.sin(o)*a),t.applyAxisAngle(new S(1,0,0),.3);break}default:{let o=Math.random()*2-1,a=Math.random()*Mt,l=s*(.22+.78*Math.cbrt(Math.random())),c=Math.sqrt(1-o*o);t.set(Math.cos(a)*c*l,o*l*.75,Math.sin(a)*c*l)}}return t}behindFlat(t){return wo.has(this.cfg.scatterShape)&&(t.z=-3.5-Math.abs(t.z)*.5,t.x*=1.15),t}textPoints(){let t=(this.cfg.scatterText||this.cfg.toName||"LOVE").trim().slice(0,8)||"LOVE";if(this._textKey===t)return this._textPts;let e=512,n=256,i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d"),o=200,a=h=>`900 ${h}px -apple-system, 'PingFang SC', 'Microsoft YaHei', 'Arial Black', sans-serif`;for(s.font=a(o);o>30&&s.measureText(t).width>e*.92;)o-=6,s.font=a(o);s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.fillText(t,e/2,n/2+o*.04);let l=s.getImageData(0,0,e,n).data,c=[];for(let h=0;h<n;h+=2)for(let d=0;d<e;d+=2)l[(h*e+d)*4+3]>128&&c.push((d-e/2)/(e/2)*1.05,-(h-n/2)/(e/2)*1.05);return this._textKey=t,this._textPts=c,c}seeded(t,e){let n=Math.random,i=(this._seed^t)>>>0;Math.random=()=>{i=i+1831565813>>>0;let s=i;return s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296};try{return e()}finally{Math.random=n}}buildAll(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar(),this.buildBaseGifts(),this.buildSnow(),this.buildStarfield(),this.layoutPhotos()}buildBackground(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=new it(this.cfg.bg),i=n.clone().lerp(new it("#ffffff"),.06),s=n.clone().multiplyScalar(.45),o=e.createRadialGradient(256,210,10,256,256,380);o.addColorStop(0,"#"+i.getHexString()),o.addColorStop(.55,"#"+n.getHexString()),o.addColorStop(1,"#"+s.getHexString()),e.fillStyle=o,e.fillRect(0,0,512,512),this.scene.background&&this.scene.background.dispose&&this.scene.background.dispose();let a=new ye(t);a.colorSpace=ce,this.scene.background=a}buildParticles(){let t=this.cfg;this.introKind&&(this.introKind=null,this.introShrink=!1,this.spread=So,this.mixSpeed=null,this.mix=this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0),this.points&&(this.group.remove(this.points),this.points.geometry.dispose());let e=Math.round(t.particles),n=this.ribbonStyle==="light"?Math.round(e*.08):0,i=t.showBaseRing?Math.round(e*.06):0,s=Math.round((e-n-i)*(this.isFir?.22:this.isModel?.4:1)),o=this.isModel?Math.round((e-n-i-s)*.9):0;e=s+n+i+o;let a=new Float32Array(e*3),l=new Float32Array(e*3),c=new Float32Array(e*3),h=new Float32Array(e),d=new Float32Array(e),u=new Float32Array(e),p=new Float32Array(e),f=new it(t.foliageA),g=new it(t.foliageB),m=new it(t.sparkle),v=new it(t.ribbon),y=new it,x=new S,_=this.H,M=this.baseY,b=t.treeStyle==="spiral",P=4,w=0;for(;w<s;w++){let N=1-Math.sqrt(1-Math.random()*.995),z,D;if(b&&Math.random()<.88){let et=Math.floor(Math.random()*P);z=N*t.spiralTurns*Mt*.5+et*Mt/P+jt()*.11,D=.86+Math.random()*.14}else this.isModel?(z=Math.random()*Mt,D=1+Math.random()*.07):(z=Math.random()*Mt,D=Math.pow(Math.random(),.35));let q=this.radiusAt(N)*D,H=M+N*_+jt()*.06;a[w*3]=Math.cos(z)*q,a[w*3+1]=H,a[w*3+2]=Math.sin(z)*q,Math.random()<(this.isModel?.12:.045)?(y.copy(m),h[w]=1+Math.random()*.8):this.isModel?(y.copy(g).lerp(m,Math.random()*.5),h[w]=.4+Math.random()*.5):(y.copy(f).lerp(g,Math.pow(Math.random(),1.2)*.85+D*.15),h[w]=.55+Math.random()*.7),c[w*3]=y.r,c[w*3+1]=y.g,c[w*3+2]=y.b,d[w]=Math.random(),u[w]=0,p[w]=N,this.scatterPoint(x,w,e),l[w*3]=x.x,l[w*3+1]=x.y,l[w*3+2]=x.z}for(let N=0;N<n;N++,w++){let z=N/n,D=z*.96,q=z*t.spiralTurns*Mt,H=this.envelopeAt(D)+.18+Math.abs(jt())*.04;a[w*3]=Math.cos(q)*H+jt()*.03,a[w*3+1]=this.baseY+D*_+jt()*.05,a[w*3+2]=Math.sin(q)*H+jt()*.03,y.copy(v).lerp(m,Math.random()*.3),c[w*3]=y.r,c[w*3+1]=y.g,c[w*3+2]=y.b,h[w]=.9+Math.random()*.6,d[w]=Math.random(),u[w]=1,p[w]=z,this.scatterPoint(x,w,e),l[w*3]=x.x,l[w*3+1]=x.y,l[w*3+2]=x.z}for(let N=0;N<i;N++,w++){let z=Math.random()*Mt,D=this.R*1.2+jt()*.35+Math.random()*.6;a[w*3]=Math.cos(z)*D,a[w*3+1]=this.baseY-.35+jt()*.05,a[w*3+2]=Math.sin(z)*D,y.copy(v).lerp(m,Math.random()),c[w*3]=y.r,c[w*3+1]=y.g,c[w*3+2]=y.b,h[w]=.5+Math.random()*.8,d[w]=Math.random(),u[w]=2,p[w]=z/Mt,this.scatterPoint(x,w,e),l[w*3]=x.x,l[w*3+1]=x.y,l[w*3+2]=x.z}for(let N=0;N<o;N++,w++){let z=1-Math.sqrt(1-Math.random()*.995),D=Math.random()*Mt,q=this.radiusAt(z)*(.2+Math.random()*.6);a[w*3]=Math.cos(D)*q,a[w*3+1]=M+z*_,a[w*3+2]=Math.sin(D)*q,Math.random()<.07?(y.copy(m),h[w]=.9+Math.random()*.7):(y.copy(f).lerp(g,Math.random()).lerp(m,Math.random()*.55),h[w]=.45+Math.random()*.6),c[w*3]=y.r,c[w*3+1]=y.g,c[w*3+2]=y.b,d[w]=Math.random(),u[w]=3,p[w]=z,this.scatterPoint(x,w,e),l[w*3]=x.x,l[w*3+1]=x.y,l[w*3+2]=x.z}let F=new Xt;F.setAttribute("position",new Yt(a,3)),F.setAttribute("aScatter",new Yt(l,3)),F.setAttribute("color",new Yt(c,3)),F.setAttribute("aSize",new Yt(h,1)),F.setAttribute("aRand",new Yt(d,1)),F.setAttribute("aKind",new Yt(u,1)),F.setAttribute("aT",new Yt(p,1)),F.setAttribute("aOrder",new Yt(d.slice(),1)),this.scatterBase=l.slice(),this.introKind=null,F.boundingSphere=new tn(new S,40),this.particleMat||(this.particleMat=new le({vertexShader:H0,fragmentShader:z0,uniforms:{uTime:{value:0},uMix:{value:0},uSize:{value:1},uPR:{value:1},uTwinkle:{value:.7},uSpread:{value:So},uSwirl:{value:1},uStyle:{value:0},uDir:{value:1},uBaseY:{value:this.baseY||0},uH:{value:this.H||1},uLift:{value:1},uFade:{value:1},uHQ:{value:0}},transparent:!0,depthWrite:!1,blending:Se})),this.particleMat.uniforms.uHQ.value=this.cfg.quality==="high"?1:0,this.points=new zn(F,this.particleMat),this.points.frustumCulled=!1,this.group.add(this.points),this.buildModel(),this.buildWrap()}get ribbonStyle(){let t=this.cfg.ribbonStyle;return this.cfg.showRibbon===!1&&(!t||t==="light")?"none":t||"light"}buildWrap(){this.wrap&&(this.group.remove(this.wrap),this.wrap.traverse(d=>{d.geometry?.dispose(),d.material?.dispose()}),this.wrap=null),this.wrapLights=null;let t=this.ribbonStyle;if(t==="none"||t==="light")return;let e=this.cfg,n=this.H,i=this.baseY,s=e.quality==="high",o=Math.max(1.5,e.spiralTurns*.55),a=new oe,l=(d,u=.22,p=0)=>{let f=.02+d*.9,g=d*o*Mt,m=this.envelopeAt(f)+u*(1-f*.5),v=i+f*n-p;return new S(Math.cos(g)*m,v,Math.sin(g)*m)},c=new it(e.ribbon),h=new it("#e9c46a");if(t==="satin"){let d=s?900:520,u=.34*(this.R/4)+.12,p=[],f=[],g=[],m=[],v=new S,y=new S,x=new S,_=new S,M=[-.5,-.42,.42,.5];for(let P=0;P<=d;P++){let w=P/d,F=l(w,.2);v.subVectors(l(Math.min(1,w+.002),.2),l(Math.max(0,w-.002),.2)).normalize(),y.set(F.x,0,F.z).normalize(),x.crossVectors(v,y).normalize();let N=Math.sin(w*o*9)*.35;x.applyAxisAngle(v,N),_.crossVectors(x,v).normalize(),_.dot(y)<0&&_.negate();let z=u*(1-w*.45);for(let D of M){let q=F.clone().addScaledVector(x,D*z).addScaledVector(_,Math.cos(D*Math.PI)*.03);p.push(q.x,q.y,q.z),f.push(_.x,_.y,_.z);let H=Math.abs(D)>.45?h:c;g.push(H.r,H.g,H.b)}if(P<d)for(let D=0;D<3;D++){let q=P*4+D,H=q+4;m.push(q,H,q+1,q+1,H,H+1)}}let b=new Xt;b.setAttribute("position",new Dt(p,3)),b.setAttribute("normal",new Dt(f,3)),b.setAttribute("color",new Dt(g,3)),b.setIndex(m),a.add(new Tt(b,new te({vertexColors:!0,roughness:.32,metalness:.25,side:rn,envMapIntensity:1.3,transparent:!0})))}else if(t==="beads"||t==="lights"){let d=t==="lights",u=o*7,p=Math.round((d?24:s?70:52)*o),f=[];for(let M=0;M<p;M++){let b=M/p,P=b*u%1;f.push(l(b,d?.32:.3,Math.sin(P*Math.PI)*.26*(1-b*.6)))}let g=(d?.13:.08)*(this.R/4*.6+.4),m=new nn(g,s?16:10,s?12:8),v=d?new be({transparent:!0}):new te({color:h,roughness:.18,metalness:.9,envMapIntensity:1.6,transparent:!0}),y=new en(m,v,f.length),x=new zt,_=[e.orn1,e.orn2,"#ff5a5a","#7fd4ff","#9cff8a","#ffd36b"].map(M=>new it(M).multiplyScalar(1.6));if(f.forEach((M,b)=>{x.makeTranslation(M.x,M.y,M.z),d&&x.multiply(new zt().makeScale(.8,1.15,.8)),y.setMatrixAt(b,x),d&&y.setColorAt(b,_[b%_.length])}),a.add(y),d){let M=new kn(f);a.add(new Tt(new Xi(M,f.length*4,.012,4,!1),new te({color:"#1d3a22",roughness:.8,transparent:!0}))),this.wrapLights=y}}else if(t==="tinsel"){let d=s?5200:2800,u=new Be(.025,.16),p=new te({color:h.clone().lerp(c,.25),roughness:.12,metalness:1,envMapIntensity:2.2,side:rn,transparent:!0}),f=new en(u,p,d),g=new zt,m=new de,v=new Ee,y=new S(1,1,1);for(let x=0;x<d;x++){let _=Math.random(),M=l(_,.2),b=.13*Math.sqrt(Math.random()),P=Math.random()*Mt;M.x+=Math.cos(P)*b,M.y+=Math.sin(P)*b,M.z+=(Math.random()-.5)*b*2,v.set(Math.random()*Mt,Math.random()*Mt,Math.random()*Mt),m.setFromEuler(v),y.setScalar(.7+Math.random()*.6),g.compose(M,m,y),f.setMatrixAt(x,g)}a.add(f)}this.wrap=a,this.group.add(a)}updateWrap(){if(!this.wrap)return;let e=1-this.ease(this.introKind?.75:.3);if(this.wrap.visible=e>.01,this.wrap.scale.set(Math.max(.001,.6+.4*e),1,Math.max(.001,.6+.4*e)),this.wrap.traverse(n=>{n.material&&(n.material.opacity=Math.min(1,e*1.3))}),this.wrapLights){let n=.75+.25*Math.sin(this.time*2.2);this.wrapLights.material.color.setScalar(n)}}buildOrnaments(){let t=this.cfg;for(let d of[this.balls,this.gifts,this.giftRibbons,this.ballCaps])d&&(this.group.remove(d),d.geometry.dispose(),d.material.dispose(),d.dispose());this.ballCaps=null;let e=Math.round(t.ornaments),n=Math.round(e*t.giftRatio),i=e-n,s=[t.orn1,t.orn2,t.orn3].map(d=>new it(d).multiplyScalar(.78)),o=(d,u,p,f)=>{let g=new S;for(let m=0;m<d;m++){let v=.04+.86*(1-Math.sqrt(1-(m+Math.random())/d*.98)),y=m*2.39996+Math.random()*.6,x=this.radiusAt(v)*(.92+Math.random()*.1)+.08,_=new S(Math.cos(y)*x,this.baseY+v*this.H,Math.sin(y)*x),M=this.scatterPoint(g,m,d).clone().multiplyScalar(.92);if(t.scatterShape==="text"){let P=Math.random()*Mt,w=11*t.scatterRange*(.45+Math.random()*.4);M=new S(Math.cos(P)*w,Math.sin(P)*w*.8,-4-Math.random()*4)}let b=(u+Math.random()*(p-u))*t.ornamentSize*(1.15-.4*v);f.push({tree:_,sc:M,s:b,rand:Math.random(),rot:new Ee(Math.random()*Mt,Math.random()*Mt,Math.random()*Mt),spin:(Math.random()-.5)*1.6})}};this.ballData=[],o(i,.11,.22,this.ballData);let a=t.quality==="high",l=a?new ji({metalness:.7,roughness:.3,clearcoat:.8,clearcoatRoughness:.08,envMapIntensity:.32}):new te({metalness:.75,roughness:.3,envMapIntensity:.38});this.balls=new en(new nn(1,a?40:28,a?28:18),l,Math.max(1,i)),this.balls.count=i,this.ballData.forEach((d,u)=>this.balls.setColorAt(u,s[u%3])),this.balls.instanceColor&&(this.balls.instanceColor.needsUpdate=!0),this.giftData=[],o(n,.16,.26,this.giftData);let c=new te({metalness:.2,roughness:.55,envMapIntensity:.45});this.gifts=new en(new pe(1.4,1.4,1.4),c,Math.max(1,n)),this.gifts.count=n,this.giftData.forEach((d,u)=>this.gifts.setColorAt(u,s[(u+1)%3])),this.gifts.instanceColor&&(this.gifts.instanceColor.needsUpdate=!0);let h=new te({color:new it(t.ribbon),metalness:.8,roughness:.3,envMapIntensity:.6,emissive:new it(t.ribbon),emissiveIntensity:.1});if(this.giftRibbons=new en(new pe(1.45,1.45,1.45),h,Math.max(1,n*2)),this.giftRibbons.count=n*2,this.ribA=new zt().makeScale(1,1.02,.22),this.ribB=new zt().makeScale(.22,1.02,1),t.quality==="high"&&i){let d=new He(.26,.3,.26,16);d.translate(0,1.04,0);let u=new Vn(.12,.035,8,16);u.translate(0,1.26,0);let p=B0([d,u]);this.ballCaps=new en(p,new te({color:"#d9c38a",metalness:.95,roughness:.28,envMapIntensity:.8}),i),this.ballCaps.count=i}for(let d of[this.balls,this.gifts,this.giftRibbons,this.ballCaps].filter(Boolean))d.frustumCulled=!1,d.instanceMatrix.setUsage(Fr),this.group.add(d);this.buildFlowers(),this.updateOrnaments(0)}flowerParts(t){let e=this.cfg.quality==="high",n=[],i=a=>new te({side:rn,roughness:.6,metalness:0,envMapIntensity:.5,...a}),s=(a,l)=>{let c=this.petalTexture(a);return i({map:c,alphaTest:.35,emissive:new it("#ffffff"),emissiveMap:c,emissiveIntensity:l})},o=(a,{tilt:l=0,yaw:c=0,r:h=0,y:d=0,roll:u=0})=>(a.rotateZ(u),a.rotateX(l),a.translate(0,d,h),a.rotateY(c),a);if(t==="rose"){let a=[];[[3,.32,.42,.12,.02,.5],[5,.42,.5,.5,.05,.35],[6,.5,.55,.95,.09,.25],[7,.56,.56,1.3,.12,.2]].forEach(([d,u,p,f,g,m],v)=>{if(!(!e&&v===3))for(let y=0;y<d;y++)a.push(o(To(u,p,m,v>1?.12:0),{tilt:f,yaw:y/d*Mt+v*.7,r:g,y:-v*.03}))}),n.push({geo:jr(a),mat:s("rose",.12)});let c=new Ls(.13,.22,10);c.rotateX(Math.PI),c.translate(0,-.09,0);let h=[0,1,2].map(d=>o(To(.22,.42,.1,.1),{tilt:1.75,yaw:d/3*Mt+.4,y:-.06}));n.push({geo:jr([c,...h]),mat:i({color:"#1f6b2c",roughness:.7})})}else if(t==="lily"){let a=[];for(let c=0;c<6;c++)a.push(o(To(.42,.95,.3,.35,8),{tilt:.85+c%2*.15,yaw:c/6*Mt,y:0}));{let c=s("lily",0);c.color.setRGB(.5,.5,.48),c.envMapIntensity=.15,n.push({geo:jr(a),mat:c})}let l=[];for(let c=0;c<6;c++){let h=new He(.008,.01,.55,5);h.translate(0,.27,0),h.rotateX(.28),h.rotateY(c/6*Mt),l.push(h);let d=new Is(.022,.05,3,6);d.rotateZ(Math.PI/2),d.translate(0,.54,.15),d.rotateY(c/6*Mt),l.push(d)}n.push({geo:jr(l),mat:i({color:"#d9822b",roughness:.5,emissive:new it("#5a2a00"),emissiveIntensity:.3})})}else{let a=[new S(0,0,0),new S(.05,.45,.06),new S(-.08,.9,.02),new S(.02,1.35,-.05)],l=new kn(a),c=[new Xi(l,24,.035,6)],h=new kn([l.getPoint(.45),l.getPoint(.45).add(new S(.3,.25,.05)),l.getPoint(.45).add(new S(.45,.55,0))]);c.push(new Xi(h,12,.022,5)),n.push({geo:jr(c),mat:i({color:"#4a2a1c",roughness:.9})});let d=[],u=(p,f)=>{for(let g=0;g<5;g++){let m=To(.2*f,.22*f,.3,.05);m.rotateX(1.15),m.rotateY(g/5*Mt);let v=new de().setFromEuler(new Ee(Math.random()-.5,Math.random()*Mt,Math.random()-.5));m.applyQuaternion(v),m.translate(p.x,p.y,p.z),d.push(m)}};[.15,.32,.52,.7,.86,1].forEach((p,f)=>{let g=l.getPoint(p);g.x+=f%2?.07:-.07,u(g,.9+Math.random()*.3)}),[.55,1].forEach(p=>u(h.getPoint(p),.85));{let p=s("sakura",0);p.color.setRGB(.62,.5,.55),p.envMapIntensity=.15,n.push({geo:jr(d),mat:p})}}return n}buildFlowers(){for(let a of this.flowerMeshes||[])this.group.remove(a),a.geometry.dispose(),a.material.dispose(),a.dispose();this.flowerMeshes=[],this.flowerData=[];let t=this.cfg,e=t.flowerDeco;if(!e||e==="none")return;let n=Math.max(0,Math.round(t.flowerCount??22));if(!n)return;let i=(e==="sakura"?.85:e==="lily"?.8:.7)*(t.flowerSize??1),s=new S,o=new S(0,1,0);for(let a=0;a<n;a++){let l=.08+.8*(1-Math.sqrt(1-(a+Math.random())/n*.98)),c=a*2.39996+1.2+Math.random()*.5,h=this.radiusAt(l)*.96+.05,d=new S(Math.cos(c)*h,this.baseY+l*this.H,Math.sin(c)*h),u=this.scatterPoint(s,a+7,n+7).clone().multiplyScalar(.9),p=new S(Math.cos(c),e==="sakura"?.9:.35,Math.sin(c)).normalize(),f=new de().setFromUnitVectors(o,p);f.multiply(new de().setFromAxisAngle(o,Math.random()*Mt)),this.flowerData.push({tree:d,sc:u,q:f,s:i*(.85+Math.random()*.35)*(1.1-.3*l),rand:Math.random(),spin:(Math.random()-.5)*1.4})}for(let{geo:a,mat:l}of this.flowerParts(e)){let c=new en(a,l,n);c.frustumCulled=!1,c.instanceMatrix.setUsage(Fr),this.group.add(c),this.flowerMeshes.push(c)}}buildTopperShape(t,e){let n=new oe,i=(a,l=.12,c=.06)=>{let h=new En(a,{depth:l,bevelEnabled:!0,bevelThickness:c,bevelSize:c*.7,bevelSegments:3,curveSegments:28});return h.center(),h},s=(a,l=0,c=0,h=0,d=0,u=e)=>{let p=new Tt(a,u);return p.position.set(l,c,h),p.rotation.z=d,n.add(p),p},o=(a,l,c,h=Math.PI/2)=>{let d=new ze;for(let u=0;u<a*2;u++){let p=u%2?c:l,f=h+u*Math.PI/a;u===0?d.moveTo(Math.cos(f)*p,Math.sin(f)*p):d.lineTo(Math.cos(f)*p,Math.sin(f)*p)}return d.closePath(),d};switch(t){case"sparkle":{let a=new ze;for(let c=0;c<=4;c++){let h=Math.PI/2+c*Math.PI/2,d=c%2?.5:.72,u=Math.cos(h)*d,p=Math.sin(h)*d;if(c===0)a.moveTo(u,p);else{let f=h-Math.PI/4;a.quadraticCurveTo(Math.cos(f)*.07,Math.sin(f)*.07,u,p)}}s(i(a,.1,.07));let l=new ze;for(let c=0;c<=4;c++){let h=c*Math.PI/2,d=Math.cos(h)*.2,u=Math.sin(h)*.2;if(c===0)l.moveTo(d,u);else{let p=h-Math.PI/4;l.quadraticCurveTo(Math.cos(p)*.02,Math.sin(p)*.02,d,u)}}s(i(l,.05,.03),.48,.42,.05),s(i(l,.05,.03),-.42,-.38,.05,.4).scale.setScalar(.7);break}case"heart":{let a=new ze;a.moveTo(0,-.58),a.bezierCurveTo(-.16,-.42,-.68,-.12,-.64,.22),a.bezierCurveTo(-.6,.52,-.24,.64,0,.36),a.bezierCurveTo(.24,.64,.6,.52,.64,.22),a.bezierCurveTo(.68,-.12,.16,-.42,0,-.58),s(i(a,.16,.1));break}case"snowflake":{let a=new pe(.075,.66,.07);a.translate(0,.33,0);let l=new pe(.055,.2,.06);l.translate(0,.1,0);for(let c=0;c<6;c++){let h=c*Math.PI/3;s(a,0,0,0,h);for(let[u,p]of[[.3,1],[.48,.7]])for(let f of[-1,1]){let g=s(l,-Math.sin(h)*u,Math.cos(h)*u,0,h+f*.75);g.scale.y=p}let d=s(new Dr(.06),-Math.sin(h)*.68,Math.cos(h)*.68,0,h);d.scale.y=1.5}s(new He(.15,.15,.09,6).rotateX(Math.PI/2));break}case"moon":{let h=.33999999999999997,d=Math.sqrt(Math.max(0,.62*.62-h*h)),u=new ze,p=Math.atan2(d,h),f=Math.atan2(-d,h);u.absarc(0,0,.62,p,f+Math.PI*2,!1),u.absarc(.3,0,.52,Math.atan2(-d,h-.3),Math.atan2(d,h-.3),!0);let g=s(i(u,.14,.07));g.rotation.z=.5;let m=o(5,.16,.07);s(i(m,.05,.03),.28,.08,.04);break}case"crown":{let a=new ze,l=[[-.6,.42],[-.3,.3],[0,.56],[.3,.3],[.6,.42]];a.moveTo(-.52,-.36),a.lineTo(.52,-.36),a.lineTo(.6,.42);for(let u=l.length-2;u>=0;u--){let[p]=l[u+1],[f,g]=l[u];a.lineTo((p+f)/2,.02),a.lineTo(f,g)}a.closePath(),s(i(a,.12,.05));let c=new nn(.065,16,12);for(let[u,p]of l)s(c,u,p+.06,.02);let h=new pe(1.08,.12,.26);s(h,0,-.26,0);let d=new Dr(.09);for(let u of[-.32,0,.32])s(d,u,-.26,.14);break}case"bell":{let a=[[.001,.5],[.1,.5],[.17,.44],[.22,.28],[.25,.06],[.3,-.14],[.42,-.32],[.5,-.4],[.47,-.45],[.3,-.42],[.001,-.42]].map(([c,h])=>new ct(c,h));s(new Lr(a,40)),s(new nn(.1,16,12),0,-.48,0),s(new Vn(.09,.03,10,24),0,.57,0);let l=new Vn(.1,.035,8,20);s(l,-.12,.47,.05).scale.set(1.3,.7,1),s(l,.12,.47,.05).scale.set(1.3,.7,1);break}case"bow":{let a=h=>{let d=h?-1:1,u=new ze;return u.moveTo(0,0),u.bezierCurveTo(.18*d,.5,.7*d,.5,.64*d,.08),u.bezierCurveTo(.62*d,-.3,.2*d,-.2,0,0),u},l=h=>{let d=h?-1:1,u=new ze;return u.moveTo(.02*d,-.02),u.lineTo(.16*d,-.06),u.lineTo(.42*d,-.66),u.lineTo(.3*d,-.6),u.lineTo(.22*d,-.72),u.lineTo(0,-.08),u.closePath(),u};for(let h of[!1,!0]){let d=new En(a(h),{depth:.12,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:3,curveSegments:24});s(d,0,.05,-.06);let u=new En(l(h),{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:2});s(u,0,0,-.04)}s(new nn(.13,20,16),0,.04,.04).scale.set(1,1.15,.9);break}case"gem":{let a=e.clone();a.flatShading=!0,a.metalness=.3,a.roughness=.08,a.emissiveIntensity=.35,s(new He(.56,.001,.62,10,1),0,-.14,0,0,a),s(new He(.34,.56,.24,10,1),0,.3,0,0,a);break}default:s(i(o(5,.62,.26),.12,.08))}return n}buildBaseGifts(){this.baseG&&(this.group.remove(this.baseG),this.baseG.traverse(s=>{s.geometry?.dispose(),s.material?.dispose()}),this.baseG=null),this.baseGifts=[];let t=this.cfg;if(!t.baseGifts&&!t.basePlatform)return;let e=new oe,n=this.R,i=this.baseY;if(t.basePlatform){let s=new Tt(new He(n*1.55,n*1.62,.16,64),new te({color:new it(t.bg).lerp(new it("#2a3550"),.55),metalness:.5,roughness:.35}));s.position.y=i-.1,e.add(s);let o=new te({color:new it(t.ribbon).multiplyScalar(.7),emissive:new it(t.ribbon),emissiveIntensity:.06,metalness:.9,roughness:.35});for(let[a,l]of[[n*1.6,.07],[n*1.28,.03]]){let c=new Tt(new Vn(a,l,12,96),o);c.rotation.x=Math.PI/2,c.position.y=i-.01,e.add(c)}}if(t.baseGifts){let s=Math.round(t.baseGiftCount),o=[t.giftColor,t.orn1,t.orn2,"#2f5fa8","#cdb48a",t.foliageA],a=[t.giftRibbon,t.ribbon,"#ffffff","#c8102e"],l=Math.max(.6,n/4),c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let d=0;d<s;d++){let u=d/s*Mt+h()*.5+.3,p=n*(.82+h()*.5),f=(.55+h()*.55)*l,g=(.45+h()*.6)*l,m=(.55+h()*.5)*l,v=new oe,y=new it(o[d%o.length]).multiplyScalar(.72),x=new Tt(new pe(f,g,m),new te({color:y,metalness:.15,roughness:.55}));x.position.y=g/2;let _=new it(a[(d+1)%a.length]).multiplyScalar(.85),M=new te({color:_,emissive:_,emissiveIntensity:.05,metalness:.75,roughness:.3}),b=new Tt(new pe(f*1.02,g*1.02,m*.16),M);b.position.y=g/2;let P=new Tt(new pe(f*.16,g*1.02,m*1.02),M);P.position.y=g/2,v.add(x,b,P);let w=new Vn(.11*l,.035*l,8,20);for(let N of[-1,1]){let z=new Tt(w,M);z.position.set(N*.1*l,g+.07*l,0),z.rotation.set(0,N*.5,N*.6),v.add(z)}let F=new Tt(new nn(.05*l,10,8),M);if(F.position.y=g+.03*l,v.add(F),v.position.set(Math.cos(u)*p,i,Math.sin(u)*p),v.rotation.y=h()*Mt,e.add(v),this.baseGifts.push({g:v,h:g,hop:0,vy:0,y0:i,order:h()*.5}),h()<.3&&g<.8*l){let N=v.clone(!0);N.scale.setScalar(.55),N.position.y=i+g,N.rotation.y+=.7,e.add(N),this.baseGifts.push({g:N,h:g*.55,hop:0,vy:0,y0:i+g,order:.5+h()*.3})}}}this.baseG=e,this.group.add(e)}giftRain(t=40){let e=this.cfg;if(!this.rain){let l=new pe(1,1,1),c=new pe(1.03,1.03,.18),h=new Vn(.16,.055,8,18),d=new ze;d.moveTo(0,-.5),d.bezierCurveTo(-.14,-.36,-.58,-.1,-.55,.19),d.bezierCurveTo(-.52,.45,-.2,.55,0,.31),d.bezierCurveTo(.2,.55,.52,.45,.55,.19),d.bezierCurveTo(.58,-.1,.14,-.36,0,-.5);let u=new En(d,{depth:.22,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3,curveSegments:18});u.center();let p=new ze;for(let g=0;g<10;g++){let m=g%2?.24:.56,v=Math.PI/2+g*Math.PI/5;g?p.lineTo(Math.cos(v)*m,Math.sin(v)*m):p.moveTo(Math.cos(v)*m,Math.sin(v)*m)}let f=new En(p,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.04,bevelSegments:2});f.center(),this.rain={geo:{box:l,rib:c,loop:h,heart:u,star:f},items:[]}}let n=this.rain.geo,i=[e.giftColor,e.orn1,e.orn2,"#2f5fa8","#cdb48a","#e0457f",e.foliageA,"#7a5cff"],s=[e.giftRibbon,e.ribbon,"#ffffff","#ffd36b"],o=Math.max(.6,this.R/4),a=this.baseY+this.H+5;for(let l=0;l<t;l++){let c=l%7===3?"heart":l%7===6?"star":"gift",h=new oe,d=new it(c==="heart"?"#ff3d6e":c==="star"?e.star:i[l%i.length]).multiplyScalar(.8),u=new te({color:d,metalness:c==="gift"?.2:.6,roughness:c==="gift"?.5:.25,emissive:d,emissiveIntensity:c==="gift"?.08:.35,transparent:!0}),p=[u],f=o*(.45+Math.random()*.45);if(c==="gift"){let g=.8+Math.random()*.5,m=.6+Math.random()*.6,v=.8+Math.random()*.4,y=new Tt(n.box,u);y.scale.set(g,m,v),h.add(y);let x=new it(s[l%s.length]),_=new te({color:x,emissive:x,emissiveIntensity:.1,metalness:.8,roughness:.3,transparent:!0});p.push(_);let M=new Tt(n.rib,_);M.scale.set(g,m,1),h.add(M);let b=new Tt(n.rib,_);b.rotation.y=Math.PI/2,b.scale.set(v,m,1),h.add(b);for(let P of[-1,1]){let w=new Tt(n.loop,_);w.position.set(P*.15,m/2+.1,0),w.rotation.set(0,P*.4,P*.7),h.add(w)}}else h.add(new Tt(c==="heart"?n.heart:n.star,u));h.scale.setScalar(f),h.position.set((Math.random()-.5)*this.R*5,a+Math.random()*10,(Math.random()-.5)*this.R*2.5+1),h.rotation.set(Math.random()*Mt,Math.random()*Mt,Math.random()*Mt),this.scene.add(h),this.rain.items.push({g:h,mats:p,vy:-2-Math.random()*3,vx:(Math.random()-.5)*.6,spin:new S((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*5),r:f*.45,life:0,max:6+Math.random()*2,bounces:0})}}updateRain(t){if(!this.rain||!this.rain.items.length)return;let e=this.baseY+this.group.position.y;this.rain.items=this.rain.items.filter(n=>{n.life+=t;let i=n.g;n.vy-=9.5*t,i.position.y+=n.vy*t,i.position.x+=n.vx*t,i.rotation.x+=n.spin.x*t,i.rotation.y+=n.spin.y*t,i.rotation.z+=n.spin.z*t,i.position.y-n.r<e&&n.vy<0&&(i.position.y=e+n.r,n.bounces++,n.vy=-n.vy*(n.bounces<3?.42:0),n.vx*=.6,n.spin.multiplyScalar(.45),n.bounces===1&&Math.random()<.3&&this.sparkAt(this.group.worldToLocal(this._v.copy(i.position)),this.cfg.ribbon,8,.8));let s=_e((n.max-n.life)/1.2);for(let o of n.mats)o.opacity=s;if(n.life>n.max){this.scene.remove(i);for(let o of n.mats)o.dispose();return!1}return!0})}spinKick(t){this.spin=Math.sign(t)===Math.sign(this.spin)?Math.max(-14,Math.min(14,this.spin+t*.7)):t,this.bloomKick=Math.max(this.bloomKick||0,this.state==="tree"?.15:.35),this.cfg.introSfx!==!1&&(Cn(.7,t>0,.22),this.state!=="tree"&&Yi(.9,10,.04))}pickBaseGift(t,e){if(!this.baseGifts||!this.baseGifts.length||this.mix>.3)return-1;this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.raycaster.intersectObjects(this.baseGifts.map(o=>o.g),!0)[0];if(!n)return-1;let i=n.object,s=this.baseGifts.findIndex(o=>{let a=i;for(;a;){if(a===o.g)return!0;a=a.parent}return!1});if(s>=0){let o=this.baseGifts[s];o.hop<=0&&(o.vy=4.2,o.hop=1),o.g.getWorldPosition(this._v),this.firework(this._v.x,this._v.y+o.h,this._v.z,this.cfg.ribbon,70,2)}return s}updateBaseGifts(t){if(!this.baseG)return;let e=this.mix;for(let n of this.baseGifts){let i=_e((1-e-n.order*.5)/.5),s=i>=1?1:1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),o=n.g.userData.s??(n.g.userData.s=n.g.scale.x);n.g.scale.setScalar(Math.max(1e-4,o*s)),n.hop>0?(n.vy-=14*t,n.hop+=n.vy*t,n.hop<=1&&n.vy<0&&(n.hop=0,n.vy=0),n.g.position.y=n.y0+Math.max(0,n.hop-1)*.6+(n.hop>0,0),n.g.rotation.z=n.hop>1?Math.sin(this.time*20)*.08:0):n.g.position.y=n.y0}this.baseG.visible=e<.98}buildStar(){this.star&&(this.group.remove(this.star),this.star.traverse(h=>{h.geometry?.dispose(),h.material?.map?.dispose(),h.material?.dispose()}));let t=new it(this.cfg.star),e={star:.9,sparkle:.8,heart:.32,snowflake:.55,moon:.35,crown:.22,bell:.18,bow:.25,gem:.3},n=new te({color:t,emissive:t,emissiveIntensity:e[this.cfg.topper]??.9,metalness:.65,roughness:.28}),i=new oe;i.add(this.buildTopperShape(this.cfg.topper,n));let s=document.createElement("canvas");s.width=s.height=128;let o=s.getContext("2d"),a=o.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(.2,"rgba(255,255,255,0.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,128,128);let l=new ye(s),c=new Mi(new ei({map:l,color:t,opacity:["star","sparkle"].includes(this.cfg.topper)?.55:.3,blending:Se,depthWrite:!1,transparent:!0}));c.scale.setScalar(2.8),i.add(c),this.star=i,this.star.visible=this.cfg.showStar,this.starLight.color.copy(t),this.group.add(i)}buildSnow(){this.snow&&(this.scene.remove(this.snow),this.snow.geometry.dispose());let t=Math.round(this.cfg.snow),e=new Float32Array(Math.max(1,t)*3),n=new Float32Array(Math.max(1,t)),i=40,s=30;for(let a=0;a<t;a++)e[a*3]=(Math.random()-.5)*i,e[a*3+1]=(Math.random()-.5)*s,e[a*3+2]=(Math.random()-.5)*i*.8,n[a]=Math.random();let o=new Xt;o.setAttribute("position",new Yt(e,3)),o.setAttribute("aRand",new Yt(n,1)),o.setDrawRange(0,t),this.snowMat||(this.snowMat=new le({vertexShader:k0,fragmentShader:rp,uniforms:{uTime:{value:0},uH:{value:s},uPR:{value:1},uSize:{value:1.3},uColor:{value:new it(16777215)}},transparent:!0,depthWrite:!1,blending:Se})),this.snow=new zn(o,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=t>0,this.scene.add(this.snow)}buildStarfield(){if(this.starfield)return;let t=1400,e=new Float32Array(t*3),n=new Float32Array(t);for(let s=0;s<t;s++){let o=Math.random()*2-1,a=Math.random()*Mt,l=70+Math.random()*60,c=Math.sqrt(1-o*o);e[s*3]=Math.cos(a)*c*l,e[s*3+1]=o*l,e[s*3+2]=Math.sin(a)*c*l,n[s]=Math.random()}let i=new Xt;i.setAttribute("position",new Yt(e,3)),i.setAttribute("aRand",new Yt(n,1)),this.starfieldMat=new le({vertexShader:V0,fragmentShader:rp,uniforms:{uTime:{value:0},uPR:{value:1},uColor:{value:new it(14674175)}},transparent:!0,depthWrite:!1,blending:Se}),this.starfield=new zn(i,this.starfieldMat),this.starfield.frustumCulled=!1,this.scene.add(this.starfield)}setPhotoSources(t,e){this.photoSources=t,this.photoFont=e,this.rebuildPhotoMeshes()}rebuildPhotoMeshes(){for(let n of this.photos)n.mesh.removeFromParent(),n.mesh.traverse(i=>{i.material&&(i.material.map?.dispose(),i.material.dispose()),i.geometry?.dispose()});this.photos=[];let t=this.cfg;this.photoSources.slice(0,40).forEach((n,i)=>{let s=!!(n.back&&(n.back.type==="photo"&&n.back.image||n.back.type==="text"&&n.back.text)),{canvas:o,aspect:a}=Gd(n.image,n.caption,t.frameStyle,t.showCaptions,this.photoFont,{voice:!!n.voice,back:s}),l=Wd(o,n.back,t.frameStyle,this.photoFont),c=new ye(l);c.colorSpace=ce,c.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let h=new ye(o);h.colorSpace=ce,h.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),h.generateMipmaps=!0,h.minFilter=gi;let d=new Be(a,1),u=new Tt(d,new be({map:h,transparent:t.frameStyle==="none",color:new it(.5,.5,.5)})),p=new Tt(d,new be({map:c,transparent:t.frameStyle==="none",color:new it(.5,.5,.5)}));p.rotation.y=Math.PI;let f=new oe;f.add(u,p),f.userData.index=i,u.userData.index=i,p.userData.index=i,this.group.add(f),this.photos.push({mesh:f,front:u,back:p,aspect:a,focus:0,rand:Math.random(),caption:n.caption,id:n.id,hasBack:s,hasVoice:!!n.voice,flip:0,flipV:0,flipTarget:0})}),this.layoutPhotos(),this.focusIdx>=this.photos.length&&(this.focusIdx=-1)}reshapeScatter(){let t=new S;if(this.points){let i=this.points.geometry,s=i.attributes.aScatter.array,o=s.length/3;for(let a=0;a<o;a++)this.scatterPoint(t,a,o),s[a*3]=t.x,s[a*3+1]=t.y,s[a*3+2]=t.z;this.scatterBase=s.slice(),i.attributes.aScatter.needsUpdate=!0}for(let i of[this.ballData,this.giftData])(i||[]).forEach((s,o)=>{if(this.cfg.scatterShape==="text"){let a=Math.random()*Mt,l=11*this.cfg.scatterRange*(.45+Math.random()*.4);s.sc=new S(Math.cos(a)*l,Math.sin(a)*l*.8,-4-Math.random()*4)}else s.sc=this.scatterPoint(t,o,i.length).clone().multiplyScalar(.92)});let e=this.photos.length,n=11*this.cfg.scatterRange;this.photos.forEach((i,s)=>{let o=s/Math.max(1,e)*Mt+Math.random()*.3,a=n*(.45+Math.random()*.25);i.scPos=this.behindFlat(new S(Math.sin(o)*a,(Math.random()-.5)*n*.55,Math.cos(o)*a))})}layoutPhotos(){let t=this.photos.length,e=11*this.cfg.scatterRange;this.photos.forEach((n,i)=>{let s=.1+.68*(i+.5)/Math.max(1,t),o=i*2.39996+.4,a=this.envelopeAt(s)+.35;n.treePos=new S(Math.sin(o)*a,this.baseY+s*this.H,Math.cos(o)*a),n.treeQuat=new de().setFromEuler(new Ee(-.12,o,(Math.random()-.5)*.3,"YXZ")),n.treeScale=1.3*this.cfg.photoSize*(1.15-.5*s);let l=i/Math.max(1,t)*Mt+Math.random()*.3,c=e*(.45+Math.random()*.25);n.scPos=this.behindFlat(new S(Math.sin(l)*c,(Math.random()-.5)*e*.55,Math.cos(l)*c)),n.scScale=1.7*this.cfg.photoSize}),this.notes&&this.notes.length&&this.layoutNotes()}setState(t){let e=this.focusIdx,n=this.mixTarget;t==="tree"?(this.state="tree",this.mixTarget=0,this.focusIdx=-1):t==="scatter"&&(this.state="scatter",this.mixTarget=1,this.focusIdx=-1),n!==this.mixTarget&&!this.introKind&&this.morphFx(this.mixTarget>n?1:-1),e!==this.focusIdx&&this.focusChanged()}focus(t){return this.photos.length?(this.focusIdx=(t%this.photos.length+this.photos.length)%this.photos.length,this.state="focus",this.mixTarget=1,this.focusChanged(),!0):!1}unfocus(){this.focusIdx>=0&&(this.focusIdx=-1,this.state="scatter",this.mixTarget=1,this.focusChanged())}focusChanged(){for(let t=0;t<this.photos.length;t++)t!==this.focusIdx&&(this.photos[t].flipTarget=0);this.onFocusChange&&this.onFocusChange(this.focusIdx)}flipFocused(t){let e=this.photos[this.focusIdx];return e?(e.flipTarget=t==null?e.flipTarget?0:1:t?1:0,e.flipV+=e.flipTarget?2.5:-2.5,!!e.flipTarget):!1}pickStar(t,e){if(!this.star||!this.star.visible)return!1;this.raycaster.setFromCamera({x:t,y:e},this.camera),this.star.getWorldPosition(this._v);let n=.9*this.star.scale.x;return this.raycaster.ray.distanceSqToPoint(this._v)<n*n}starBurst(){this.starKick=this.time,this.star.getWorldPosition(this._v);let t=this.cfg.star;this.firework(this._v.x,this._v.y,this._v.z,t,220,4.5),setTimeout(()=>this.firework(this._v.x,this._v.y+.2,this._v.z,"#ffffff",120,2.6),160)}pickOrnament(t,e){this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=[this.balls,this.gifts].filter(Boolean),i=this.raycaster.intersectObjects(n,!1)[0];return!i||i.instanceId==null?null:{kind:i.object===this.balls?"ball":"gift",index:i.instanceId,point:i.point}}ringOrnament(t){let e=(t.kind==="ball"?this.ballData:this.giftData)[t.index];if(!e)return;e.hitT=this.time;let n=t.kind==="ball"?this.balls:this.gifts,i=new it;n.getColorAt(t.index,i),this.firework(t.point.x,t.point.y,t.point.z,"#"+i.clone().multiplyScalar(1.3).getHexString(),50,1.6)}setNotes(t){for(let i of this.notes||[])i.mesh.removeFromParent(),i.mesh.traverse(s=>{s.geometry?.dispose(),s.material?.map?.dispose(),s.material?.dispose()});if(this.notes=[],!t||!t.length)return;let e=this.envelopeTextures(),n=new Be(1.4,1);t.forEach((i,s)=>{let o=new Tt(n,new be({map:e.front,transparent:!0,color:new it(.62,.62,.62)})),a=new Tt(n,new be({map:e.back,transparent:!0,color:new it(.62,.62,.62)}));a.rotation.y=Math.PI;let l=new oe;l.add(o,a),o.userData.note=a.userData.note=s,this.group.add(l),this.notes.push({mesh:l,id:i.id,rand:Math.random(),front:o,back:a})}),this.layoutNotes()}layoutNotes(){let t=(this.notes||[]).length,e=11*this.cfg.scatterRange;this.notes.forEach((n,i)=>{let s=.2+.6*(i+.5)/t,o=i*2.39996+2.1,a=this.envelopeAt(s)+.3;n.treePos=new S(Math.sin(o)*a,this.baseY+s*this.H,Math.cos(o)*a),n.treeQuat=new de().setFromEuler(new Ee(-.1,o,(Math.random()-.5)*.4,"YXZ"));let l=i/t*Mt+1+Math.random()*.3,c=e*(.35+Math.random()*.2);n.scPos=this.behindFlat(new S(Math.sin(l)*c,(Math.random()-.3)*e*.4,Math.cos(l)*c)),n.scale=.6*(1.1-.4*s)})}envelopeTextures(){if(this._envTex)return this._envTex;let t=s=>{let o=document.createElement("canvas");o.width=280,o.height=200;let a=o.getContext("2d");s(a);let l=new ye(o);return l.colorSpace=ce,l},e=s=>{let o=s.createLinearGradient(0,0,0,200);o.addColorStop(0,"#fff6e6"),o.addColorStop(1,"#efdcc0"),s.fillStyle=o,s.beginPath(),s.roundRect?s.roundRect(4,4,272,192,14):s.rect(4,4,272,192),s.fill(),s.strokeStyle="rgba(140,100,60,.35)",s.lineWidth=3,s.stroke()},n=t(s=>{e(s),s.strokeStyle="rgba(150,110,70,.45)",s.lineWidth=3,s.beginPath(),s.moveTo(8,10),s.lineTo(140,112),s.lineTo(272,10),s.stroke(),s.beginPath(),s.moveTo(8,192),s.lineTo(110,100),s.moveTo(272,192),s.lineTo(170,100),s.stroke(),s.fillStyle="#c8243a",s.beginPath(),s.arc(140,112,30,0,Mt),s.fill(),s.fillStyle="#e9576a",s.beginPath();for(let o=0;o<=Mt+.01;o+=.1){let a=16*Math.sin(o)**3,l=-(13*Math.cos(o)-5*Math.cos(2*o)-2*Math.cos(3*o)-Math.cos(4*o));s.lineTo(140+a*1.15,112+l*1.15)}s.fill()}),i=t(s=>{e(s),s.fillStyle="rgba(120,80,50,.55)",s.font="italic 30px Georgia, serif",s.textAlign="center",s.fillText("for you \u2661",140,112)});return this._envTex={front:n,back:i},this._envTex}pickNote(t,e){if(!this.notes||!this.notes.length)return-1;this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.raycaster.intersectObjects(this.notes.flatMap(i=>[i.front,i.back]),!1)[0];return n?n.object.userData.note:-1}noteKick(t){let e=this.notes[t];e&&(e.kick=this.time)}updateNotes(){if(!this.notes||!this.notes.length)return;let t=this._q2.copy(this.group.quaternion).invert(),e=new de().multiplyQuaternions(t,this.camera.quaternion),n=this.time;this.notes.forEach(i=>{let s=this.morphTo(i.mesh.position,i.treePos,i.scPos,i.order??i.rand*.6,i.rand);i.mesh.position.y+=Math.sin(n*.8+i.rand*9)*(.04+.3*s),i.mesh.quaternion.slerpQuaternions(i.treeQuat,e,s);let o=Math.sin(n*1.6+i.rand*7)*.12,a=0;if(i.kick!=null){let c=n-i.kick;a=Math.exp(-c*4)*Math.sin(c*22)}i.mesh.rotateZ(o+a*.5);let l=i.scale*(this.introShrink?1-.97*s:1+.3*s)*(1+a*.25);i.mesh.scale.setScalar(Math.max(.001,l))})}frontPhotoIndex(){let t=-1,e=1/0,n=this.camera.position;return this.photos.forEach((i,s)=>{if(s===this.focusIdx)return;i.mesh.getWorldPosition(this._v);let o=this._v.distanceToSquared(n);o<e&&(e=o,t=s)}),t}pickPhoto(t,e){this.raycaster.setFromCamera({x:t,y:e},this.camera);let n=this.photos.flatMap(s=>[s.front,s.back]),i=this.raycaster.intersectObjects(n,!1)[0];return i?i.object.userData.index:-1}update(t){let e=this.cfg;this.time+=t,this.snowTime+=t*e.snowSpeed;let n=this.mixSpeed??.55*e.morphSpeed;this.mix<this.mixTarget?(this.mix=Math.min(this.mixTarget,this.mix+t*n),this.dir=1):this.mix>this.mixTarget&&(this.mix=Math.max(this.mixTarget,this.mix-t*n),this.dir=-1),this.styleIdx=this.introKind||ip.indexOf(e.morphStyle)<0?0:ip.indexOf(e.morphStyle),this.introKind||(this.spread=U0[this.styleIdx]),this.bloomKick=Math.max(0,(this.bloomKick||0)-t*1.6);let i=this.state==="scatter"&&this.focusIdx<0&&!this.introKind&&!this.shot&&this.scatterZoomTarget||1;this.scatterZoom=(this.scatterZoom||1)+(i-(this.scatterZoom||1))*(1-Math.exp(-t*1.6)),this.rotVel*=Math.pow(.12,t),this.spin*=Math.pow(this.state==="tree"?.32:.45,t),Math.abs(this.spin)<.01&&(this.spin=0);let s=e.autoRotate*(this.focusIdx>=0?.15:1);if(wo.has(e.scatterShape)&&!this.introKind&&this.mix>.6&&this.focusIdx<0&&this.state!=="tree"){let d=this.group.rotation.y,u=(s*this.rotScale>=0?Math.ceil(d/Mt-.02):Math.floor(d/Mt+.02))*Mt;this.group.rotation.y+=(this.rotVel+this.rotTarget+this.spin)*t,Math.abs(this.rotVel)+Math.abs(this.rotTarget)+Math.abs(this.spin)<.05&&(this.group.rotation.y+=(u-d)*Math.min(1,t*1.8))}else this.group.rotation.y+=(s*this.rotScale+this.rotVel+this.rotTarget+this.spin)*t;this.tilt+=(this.tiltTarget-this.tilt)*Math.min(1,t*3);let a=this.shiftTarget||0,l=this.shiftYTarget||0,c=Math.min(1,t*6);this.zoomMul=(this.zoomMul||1)+((this.zoomMulTarget||1)-(this.zoomMul||1))*c,(Math.abs((this.shift||0)-a)>.3||Math.abs((this.shiftY||0)-l)>.3)&&(this.shift=(this.shift||0)+(a-(this.shift||0))*c,this.shiftY=(this.shiftY||0)+(l-(this.shiftY||0))*c,this.applyShift()),this.shot&&(this.shot.t+=t),this.updateCamera(),this.overlayGroup.position.copy(this.group.position),this.overlayGroup.quaternion.copy(this.group.quaternion);let h=this.particleMat.uniforms;h.uTime.value=this.time,h.uMix.value=this.mix,h.uTwinkle.value=e.twinkle,h.uSpread.value=this.spread,h.uStyle.value=this.styleIdx,h.uDir.value=this.dir||1,h.uBaseY.value=this.baseY,h.uH.value=this.H,this.updateFx(t),h.uSize.value=e.particleSize,this.snowMat.uniforms.uTime.value=this.snowTime,this.starfieldMat.uniforms.uTime.value=this.time,this.starfield.visible=e.showStarfield,this.bloom.strength=e.bloom*(1+.9*this.bloomKick)*(1-.55*(this.shotClose||0)),this.updateOrnaments(t),this.updateModel(),this.updateWrap(),this.updateNotes(),this.updateStar(t),this.updateBaseGifts(t),this.updateRain(t),this.updatePhotos(t),this.composer.render()}updateCamera(){let t=this.width,e=this.height,n=t/e,i=Math.tan(ni.degToRad(this.camera.fov/2)),s=(this.H/2+.9)/(i*(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.57:.62)),o=(this.R+1.4)/(i*n*.92),a=Math.max(s,o)*this.zoom*(this.zoomMul||1);{let d=this.cfg.scatterShape,u=11*this.cfg.scatterRange*(d==="text"?.58:wo.has(d)?.72:.82),p=Math.max(u/(i*n*.95),u/(i*.85))*this.zoom;this.scatterZoomTarget=Math.min(2.4,Math.max(1,p/a)),a*=this.scatterZoom||1}let l=this.tilt,c=(this.cfg.counterOn&&this.cfg.counterDate&&this.cfg.showText?.1:.06)*a*i;this.camera.position.set(0,Math.sin(l)*a+c,Math.cos(l)*a),this.camDist=a,this.shotClose=0;let h=this.shot&&this.shotPose(a);h?(this.camera.position.lerp(h.pos,h.w),this._look.set(0,c,0).lerp(h.look,h.w),this.camera.lookAt(this._look)):this.camera.lookAt(0,c,0)}camShot(t,e){let n=N0[t];if(!n||e<=0){this.shot=null;return}this.shot={keys:n,t:0,dur:e}}shotPose(t){let e=this.shot,n=Math.min(1,e.t/e.dur),i=e.keys,s=0;for(;s<i.length-2&&n>i[s+1].t;)s++;let o=i[s],a=i[s+1],l=Xr(_e((n-o.t)/Math.max(1e-4,a.t-o.t))),c=(m,v)=>{let y=o[m]??v,x=a[m]??y;return y+(x-y)*l};this.shotClose=_e((1-c("d",1))*1.6)*c("w",1);let h=c("d",1)*t,d=c("el",.1),u=c("az",0),p=c("look",.5),f=c("w",1);this._look||(this._look=new S,this._shotPos=new S,this._shotLook=new S);let g=this.baseY+p*this.H+this.group.position.y;return this._shotLook.set(0,g,0),this._shotPos.set(Math.sin(u)*Math.cos(d)*h,g+Math.sin(d)*h,Math.cos(u)*Math.cos(d)*h),n>=1&&(this.shot=null),{pos:this._shotPos,look:this._shotLook,w:f}}updateOrnaments(t){let e=this._m,n=this._q,i=this._s,s=this._v,o=this._e,a=this.time,l=(c,h,d)=>{h.forEach((u,p)=>{let f=this.morphTo(s,u.tree,u.sc,u.order??u.rand,u.rand);f>0&&(s.x+=Math.sin(a*.5+u.rand*40)*.25*f,s.y+=Math.cos(a*.4+u.rand*30)*.25*f);let g=0,m=0;if(u.hitT!=null){let v=a-u.hitT;v<2.5?(g=Math.exp(-v*4.5)*Math.sin(v*26),m=Math.exp(-v*3)*Math.sin(v*9)*.35):u.hitT=null}s.y+=m*u.s,o.set(u.rot.x+a*u.spin*(.25+f)+g*.8,u.rot.y+a*u.spin*.6,u.rot.z+g*.5),n.setFromEuler(o),i.setScalar(u.s*(this.introShrink?1-.97*f:1+.25*f)*(1+g*.4)),g&&(i.y*=1-g*.25),e.compose(s,n,i),c.setMatrixAt(p,e),c===this.balls&&this.ballCaps&&(this._q2.setFromEuler(this._e2.set(Math.sin(a*1.3+u.rand*20)*.08+g*.4,u.rand*Mt,Math.cos(a*1.1+u.rand*9)*.08)),this.ballCaps.setMatrixAt(p,this._m2.compose(s,this._q2,i))),d&&(d.setMatrixAt(p*2,this._m2.multiplyMatrices(e,this.ribA)),d.setMatrixAt(p*2+1,this._m2.multiplyMatrices(e,this.ribB)))}),c.instanceMatrix.needsUpdate=!0,d&&(d.instanceMatrix.needsUpdate=!0)};if(l(this.balls,this.ballData),this.ballCaps&&(this.ballCaps.instanceMatrix.needsUpdate=!0),l(this.gifts,this.giftData,this.giftRibbons),this.flowerData&&this.flowerData.length){let c=this._q2;this.flowerData.forEach((h,d)=>{let u=this.morphTo(s,h.tree,h.sc,h.rand,h.rand);u>0&&(s.x+=Math.sin(a*.5+h.rand*40)*.25*u,s.y+=Math.cos(a*.4+h.rand*30)*.25*u),c.setFromEuler(this._e2.set(Math.sin(a*.9+h.rand*20)*.05+a*h.spin*u,a*h.spin*u*.7,Math.cos(a*.7+h.rand*9)*.05)),n.copy(h.q).premultiply(c),i.setScalar(h.s*(this.introShrink?1-.97*u:1+.2*u)),e.compose(s,n,i);for(let p of this.flowerMeshes)p.setMatrixAt(d,e)});for(let h of this.flowerMeshes)h.instanceMatrix.needsUpdate=!0}}updateStar(t){if(!this.star)return;let e=Xr(this.mix),n=this.baseY+this.H+.45+((this.cfg.topperSize||1)-1)*.5,i=11*this.cfg.scatterRange;this.star.position.set(0,ni.lerp(n,i*.55,e)+Math.sin(this.time*1.2)*.08,0);let s=this.cfg.topperSpin;this.star.children[0].rotation.y=s==="spin"?this.time*1.4:s==="still"?0:Math.sin(this.time*.8)*.55;let o=1+Math.sin(this.time*2.2)*.06;this.star.children[1].scale.setScalar((this.cfg.topper==="star"||this.cfg.topper==="sparkle"?2.8:2.1)*o*(1+e*.6));let a=0;if(this.starKick!=null){let l=this.time-this.starKick;a=Math.exp(-l*3.5)*Math.sin(l*18),this.star.children[0].rotation.y+=Math.exp(-l*2)*l*14}this.star.scale.setScalar((1+e*.4)*this.starAppear*(1+a*.45)*(this.cfg.topperSize||1)),this.star.position.y+=this.starDrop,this.star.visible=this.cfg.showStar,this.star.getWorldPosition(this.starLight.position),this.starLight.position.z-=.9*(this.cfg.topperSize||1),this.starLight.intensity=this.cfg.showStar?8*Math.min(1,this.starAppear):0}updatePhotos(t){if(!this.photos.length)return;let e=this.camera.quaternion,n=this._q2.copy(this.group.quaternion).invert(),i=new de().multiplyQuaternions(n,e),s=ni.degToRad(this.camera.fov),o=9,a=2*o*Math.tan(s/2),l=a*this.camera.aspect,c=new S(0,0,-1).applyQuaternion(e),h=new S(0,1,0).applyQuaternion(e),d=this.camera.position.clone().addScaledVector(c,o).addScaledVector(h,-a*.035),u=this.group.worldToLocal(d.clone()),p=new S,f=new de;this.photos.forEach((g,m)=>{let v=m===this.focusIdx?1:0;g.focus+=(v-g.focus)*Math.min(1,t*4.5);let y=this.morphTo(p,g.treePos,g.scPos,g.order??g.rand*.6,g.rand);y>0&&(p.y+=Math.sin(this.time*.6+g.rand*10)*.3*y),f.slerpQuaternions(g.treeQuat,i,y);let x=this.introShrink?g.treeScale*(1-.97*y):ni.lerp(g.treeScale,g.scScale,y);if(g.flipV+=((g.flipTarget-g.flip)*120-g.flipV*14)*t,g.flip+=g.flipV*t,g.focus>.001){let P=Xr(_e(g.focus)),w=Math.min(a*.54,l*.82/g.aspect);p.lerp(u,P),f.slerp(i,P),x=ni.lerp(x,w,P)}Math.abs(g.flip)>5e-4&&(this._qf.setFromAxisAngle(this._yAxis,Math.PI*g.flip),f.multiply(this._qf),x*=1+.08*Math.sin(Math.PI*_e(g.flip))),g.mesh.position.copy(p),g.mesh.quaternion.copy(f),g.mesh.scale.setScalar(x);let _=g.focus>.25,M=_?this.overlayGroup:this.group;g.mesh.parent!==M&&M.add(g.mesh);let b=_?.5+.5*Xr(_e((g.focus-.25)/.75)):.5;g.front.material.color.setRGB(b,b,b),g.back.material.color.setRGB(b,b,b)})}sprigTexture(t="model",e=!1){this._sprigTexs=this._sprigTexs||{};let n=t+(e?":hq":"");if(this._sprigTexs[n])return this._sprigTexs[n];let i=e?2.5:1.34,s=Math.round(192*i),o=Math.round(384*i),a=document.createElement("canvas");a.width=s,a.height=o;let l=a.getContext("2d");l.lineCap="round";let c=s/2;if(t!=="model")this.drawSprig(l,t,s,o,i);else{l.strokeStyle="rgb(120,96,70)",l.lineWidth=3.5*i,l.beginPath(),l.moveTo(c,o-2),l.quadraticCurveTo(c+3*i,o/2,c,6),l.stroke();for(let d=o-6;d>10;d-=3.2*i/(e?1.35:1.1)){let u=1-d/o,p=s*.46*(.55+.45*Math.sin(Math.min(1,u*1.25)*Math.PI*.85))*(1-u*.35);for(let f of[-1,1]){let g=(.55+Math.random()*.3)*f,m=p*(.8+Math.random()*.3),v=c+Math.sin(g)*m,y=d-Math.cos(g)*m,x=150+Math.random()*105,_=(1.5+Math.random()*.7)*i*.8,M=c+Math.sin(g)*m*.55,b=d-Math.cos(g)*m*.4;l.strokeStyle=`rgb(${x*.45|0},${x*.45|0},${x*.45|0})`,l.lineWidth=_*1.55,l.beginPath(),l.moveTo(c+f*1.2*i,d),l.quadraticCurveTo(M,b,v,y),l.stroke(),l.strokeStyle=`rgb(${x},${x},${x})`,l.lineWidth=_*.75,l.beginPath(),l.moveTo(c+f*1.2*i,d),l.quadraticCurveTo(M,b,v,y),l.stroke()}}l.fillStyle="rgb(255,255,255)",l.beginPath(),l.ellipse(c,14,4*i,11*i,0,0,Mt),l.fill()}let h=new ye(a);return h.colorSpace=ce,h.anisotropy=Math.min(e?16:8,this.renderer.capabilities.getMaxAnisotropy()),h.userData.normal=this.heightToNormal(a,e?3.2:2.4,!0),this._sprigTexs[n]=h,h}heightToNormal(t,e=2,n=!1){let i=t.width,s=t.height,o=t.getContext("2d").getImageData(0,0,i,s).data,a=new Float32Array(i*s);for(let f=0;f<i*s;f++){let g=(o[f*4]+o[f*4+1]+o[f*4+2])/765;a[f]=n?o[f*4+3]/255*(.55+.45*g):g}let l=document.createElement("canvas");l.width=i,l.height=s;let c=l.getContext("2d"),h=c.createImageData(i,s),d=h.data,u=(f,g)=>a[Math.min(s-1,Math.max(0,g))*i+Math.min(i-1,Math.max(0,f))];for(let f=0;f<s;f++)for(let g=0;g<i;g++){let m=(u(g+1,f)-u(g-1,f))*e,v=(u(g,f+1)-u(g,f-1))*e,y=Math.hypot(m,v,1),x=(f*i+g)*4;d[x]=(-m/y*.5+.5)*255,d[x+1]=(v/y*.5+.5)*255,d[x+2]=(1/y*.5+.5)*255,d[x+3]=255}c.putImageData(h,0,0);let p=new ye(l);return p.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),p}barkTexture(t){let e=t?"hq":"mq";if(this._barkTexs=this._barkTexs||{},this._barkTexs[e])return this._barkTexs[e];let n=t?256:128,i=n*2,s=document.createElement("canvas");s.width=n,s.height=i;let o=s.getContext("2d");o.fillStyle="rgb(150,150,150)",o.fillRect(0,0,n,i);for(let c=0;c<n*.9;c++){let h=Math.random()*n,d=Math.random()*i,u=n*(.05+Math.random()*.08),p=i*(.03+Math.random()*.06),f=120+Math.random()*110|0;o.fillStyle=`rgb(${f},${f},${f})`;for(let g of[-n,0,n])o.beginPath(),o.ellipse(h+g,d,u,p,0,0,Mt),o.fill()}o.lineCap="round";for(let c=0;c<14;c++){let h=Math.random()*n,d=-10;for(o.strokeStyle=`rgba(30,30,30,${.55+Math.random()*.4})`,o.lineWidth=n/90*(1+Math.random()*2),o.beginPath(),o.moveTo(h,d);d<i+10;)d+=i*.04,h+=(Math.random()-.5)*n*.05,o.lineTo(h,d);o.stroke(),o.save(),o.translate(h>n/2?-n:n,0),o.stroke(),o.restore()}let a=new ye(s);a.colorSpace=ce,a.wrapS=a.wrapT=Qn,a.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let l=this.heightToNormal(s,t?4:3);return l.wrapS=l.wrapT=Qn,a.userData.normal=l,this._barkTexs[e]=a,a}drawSprig(t,e,n,i,s){let o=n/2,a=(l,c)=>{t.strokeStyle=`rgb(${l},${l},${l})`,t.lineWidth=c};if(e==="pine"){a(115,4*s),t.beginPath(),t.moveTo(o,i-2),t.lineTo(o,i*.55),t.stroke();for(let l=0;l<5;l++){let c=i-6-l*i*.1,h=.75-l*.08;for(let d=0;d<46;d++){let u=(Math.random()-.5)*2*h,p=i*(.38+Math.random()*.5)*(1-l*.06),f=o+Math.sin(u)*p,g=c-Math.cos(u)*p;if(g<4||f<2||f>n-2)continue;let m=140+Math.random()*115,v=(1+Math.random()*.6)*s,y=o+Math.sin(u)*p*.5+(Math.random()-.5)*6*s,x=c-Math.cos(u)*p*.55;a(m*.45|0,v*1.5),t.beginPath(),t.moveTo(o,c),t.quadraticCurveTo(y,x,f,g),t.stroke(),a(m|0,v*.7),t.beginPath(),t.moveTo(o,c),t.quadraticCurveTo(y,x,f,g),t.stroke()}}}else if(e==="cedar"){a(120,3*s),t.beginPath(),t.moveTo(o,i-2),t.quadraticCurveTo(o-4,i/2,o,8),t.stroke();for(let l=i-10;l>14;l-=9*s){let c=1-l/i,h=n*.45*(.5+.5*Math.sin(Math.min(1,c*1.2)*Math.PI*.85));for(let d of[-1,1]){let u=(.9+Math.random()*.25)*d,p=o+Math.sin(u)*h,f=l-Math.cos(u)*h;a(170,2.2*s),t.beginPath(),t.moveTo(o,l),t.lineTo(p,f),t.stroke();for(let g=.15;g<1;g+=.07){let m=o+Math.sin(u)*h*g,v=l-Math.cos(u)*h*g,y=170+Math.random()*85;t.fillStyle=`rgb(${y},${y},${y})`;for(let x of[-1,1])t.beginPath(),t.ellipse(m+x*3*s,v-2*s,2.6*s*(1.1-g*.5),5*s*(1.1-g*.5),u+x*.7,0,Mt),t.fill()}}}}else if(e==="holly"){a(110,3.5*s),t.beginPath(),t.moveTo(o,i-2),t.lineTo(o,i*.2),t.stroke();let l=(d,u,p,f,g)=>{t.save(),t.translate(d,u),t.rotate(p);let m=6,v=[];for(let x=0;x<=m;x++){let _=x/m,M=Math.sin(_*Math.PI)*g;v.push([M*(x%2?1.25:.85),-_*f])}let y=175+Math.random()*40;t.fillStyle=`rgb(${y},${y},${y})`,t.beginPath(),t.moveTo(0,0);for(let[x,_]of v)t.lineTo(x,_);for(let x=v.length-1;x>=0;x--)t.lineTo(-v[x][0],v[x][1]);t.closePath(),t.fill(),t.strokeStyle="rgb(240,240,240)",t.lineWidth=1.6*s,t.beginPath(),t.moveTo(0,0),t.lineTo(0,-f*.92),t.stroke(),t.lineWidth=.8*s,t.strokeStyle="rgb(225,225,225)";for(let x=1;x<6;x++){let _=-f*x/6.5,M=Math.sin(x/6.5*Math.PI)*g*.8;for(let b of[-1,1])t.beginPath(),t.moveTo(0,_),t.quadraticCurveTo(b*M*.5,_-f*.03,b*M,_-f*.08),t.stroke()}t.strokeStyle="rgb(90,90,90)",t.lineWidth=1.2*s,t.beginPath(),t.moveTo(0,0);for(let[x,_]of v)t.lineTo(x,_);for(let x=v.length-1;x>=0;x--)t.lineTo(-v[x][0],v[x][1]);t.closePath(),t.stroke(),t.restore()},c=i*.36,h=n*.17;l(o,i*.32,0,c,h);for(let[d,u]of[[.55,-.85],[.6,.9],[.82,-.7],[.86,.75]])l(o,i*d,u+(Math.random()-.5)*.2,c*.92,h*.95)}}makeBerries(t,e,n){let i=t.length/3,s=3,o=new nn(.055*e,n?14:8,n?10:6),a=new te({color:"#c3121e",roughness:.25,metalness:.05,emissive:new it("#3a0204"),envMapIntensity:1.2}),l=new en(o,a,i*s),c=new zt;for(let h=0;h<i;h++)for(let d=0;d<s;d++){let u=d/s*Mt+h;c.makeTranslation(t[h*3]+Math.cos(u)*.06*e,t[h*3+1]+(d===2?.05*e:0),t[h*3+2]+Math.sin(u)*.06*e),l.setMatrixAt(h*s+d,c)}return l}makeBulbs(t){let e=t.length/3,n=new Float32Array(e*3),i=new Float32Array(e),s=new it("#ffd49a"),o=new it,a=[this.cfg.orn1,this.cfg.orn2,this.cfg.star||"#ffd36b"].map(d=>new it(d));for(let d=0;d<e;d++)o.copy(Math.random()<.72?s:a[d%3]).lerp(new it("#ffffff"),.15),n.set([o.r,o.g,o.b],d*3),i[d]=Math.random();let l=new Xt;l.setAttribute("position",new Dt(t,3)),l.setAttribute("color",new Yt(n,3)),l.setAttribute("aRand",new Yt(i,1));let c=new le({uniforms:{uTime:{value:0},uPR:{value:this.renderer.getPixelRatio()},uOpacity:{value:1}},vertexShader:`attribute vec3 color; attribute float aRand; uniform float uTime, uPR; varying vec3 vC; varying float vB;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          vB = 0.55 + 0.45 * sin(uTime * (0.9 + aRand * 1.6) + aRand * 40.0);
          vC = color; gl_PointSize = (11.0 + 7.0 * vB) * uPR * (12.0 / -mv.z); }`,fragmentShader:`uniform float uOpacity; varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          float core = exp(-d * d * 70.0), halo = exp(-d * d * 12.0) * 0.45;
          gl_FragColor = vec4(vC * (core * 1.6 + halo) * (0.5 + vB), (core + halo) * uOpacity); }`,transparent:!0,depthWrite:!1,blending:Se}),h=new zn(l,c);return h.userData.bulb=!0,h.frustumCulled=!1,(this.bulbMats||=[]).push(c),h}firEnvelope(t){return this.R*Math.pow(1-t,.92)*1+.06}buildFir(t){let e=this.cfg,n=this.H,i=this.R,s=this.baseY,o=new it(e.foliageA),a=new it(e.foliageB),l=new it("#e6eef8"),c=new it("#0b2414").lerp(o,.2),h=new it("#285530").lerp(a,.22),d=new it("#6f9a45").lerp(a,.3),u=new it("#7a5638"),p=new it("#9c7552"),f=new it("#6a4122"),g=new it("#8a5a32"),m=i/4,v=e.quality==="high",y=e.treeStyle,x={model:{step:.16,droop:-.42,tipUp:.55,size:.48,asp:.62,side:1,rough:.8,whorl:1,roll:1.3},pine:{step:.26,droop:-.05,tipUp:.75,size:.78,asp:.9,side:.35,rough:.72,whorl:.62,roll:2.2,tuft:!0},cedar:{step:.14,droop:-.18,tipUp:-.42,size:.58,asp:.9,side:1.2,rough:.85,whorl:.55,roll:.35,flat:!0},holly:{step:.15,droop:-.3,tipUp:.4,size:.44,asp:.8,side:.8,rough:.55,whorl:.95,roll:1.6,berries:!0}}[y]||null,_=x||{step:.16,droop:-.42,tipUp:.55,size:.48,asp:.62,side:1,rough:.8,whorl:1,roll:1.3};y==="pine"&&(c.lerp(new it("#0d2a22"),.5),h.lerp(new it("#2f6a4e"),.45)),y==="cedar"&&(c.lerp(new it("#14261a"),.4),h.lerp(new it("#5b7a4a"),.45),d.lerp(new it("#9fb27a"),.4)),y==="holly"&&(c.set("#041a0b").lerp(o,.1),h.set("#14491f").lerp(a,.12),d.set("#24672c"));let M=_.step*(v?.8:1),b=this.sprigTexture(x?y:"model",v),P=new te({map:b,normalMap:b.userData.normal,normalScale:new ct(v?1:.8,v?1:.8),alphaTest:.42,alphaToCoverage:v,vertexColors:!0,roughness:v?_.rough:_.rough+.08,metalness:0,envMapIntensity:(v?.22:.15)*(y==="holly"?.9:1),side:nh,emissive:v?new it("#3a2a08"):new it("#000000"),emissiveIntensity:v?.35:0}),w=this.barkTexture(v),F=new te({vertexColors:!0,map:w,normalMap:w.userData.normal,normalScale:new ct(1.2,1.2),roughness:.95,metalness:0,envMapIntensity:.2}),N=[],z=(U,$)=>{let k={y:U,f:$,leaf:{p:[],n:[],c:[],uv:[],i:[]},bark:{p:[],n:[],c:[],uv:[],i:[]},bulbs:[],berries:[]};return N.push(k),k},D=new S(0,1,0),q=new it,H=new S,tt=new S,et=new S,at=new S,lt=(U,$,k,J,C,I,Y,X)=>{let Q=U.leaf;tt.copy(k).normalize(),H.copy(J).normalize().multiplyScalar(I/2),et.copy(tt).multiplyScalar(C),at.crossVectors(H,tt).normalize(),at.dot(X)<0&&at.negate(),at.multiplyScalar(.35).add(X).normalize();let rt=U.y;for(let ht of[0,1]){let ft=Q.p.length/3,dt=[[$.x-H.x,$.y-H.y-rt,$.z-H.z,0,0],[$.x+H.x,$.y+H.y-rt,$.z+H.z,1,0],[$.x+H.x+et.x,$.y+H.y+et.y-rt,$.z+H.z+et.z,1,1],[$.x-H.x+et.x,$.y-H.y+et.y-rt,$.z-H.z+et.z,0,1]];for(let Pt of dt)Q.p.push(Pt[0],Pt[1],Pt[2]),Q.uv.push(Pt[3],Pt[4]),Q.n.push(at.x,at.y,at.z),Q.c.push(Y.r,Y.g,Y.b);ht?Q.i.push(ft,ft+2,ft+1,ft,ft+3,ft+2):Q.i.push(ft,ft+1,ft+2,ft,ft+2,ft+3)}},mt=v?10:6,Et=(U,$,k,J,C,I)=>{let Y=U.bark;tt.subVectors(k,$);let X=tt.length();if(X<1e-4)return;tt.divideScalar(X),H.set(0,1,0),Math.abs(tt.y)>.9&&H.set(1,0,0),et.crossVectors(tt,H).normalize(),H.crossVectors(et,tt).normalize();let Q=Y.p.length/3,rt=mt+1,ht=Math.max(1,Math.round(J/(.08*m))),ft=($.y+$.x*.7+$.z*.3)/(.9*m);for(let dt=0;dt<2;dt++){let Pt=dt?k:$,It=dt?C:J;for(let Bt=0;Bt<=mt;Bt++){let pt=Bt/mt*Mt,bt=Math.cos(pt),Ut=Math.sin(pt),Ht=H.x*bt+et.x*Ut,xt=H.y*bt+et.y*Ut,_t=H.z*bt+et.z*Ut;Y.p.push(Pt.x+Ht*It,Pt.y+xt*It-U.y,Pt.z+_t*It),Y.n.push(Ht,xt,_t),Y.c.push(I.r,I.g,I.b),Y.uv.push(Bt/mt*ht,ft+(dt?X/(.9*m):0))}}for(let dt=0;dt<mt;dt++)Y.i.push(Q+dt,Q+rt+dt,Q+dt+1,Q+dt+1,Q+rt+dt,Q+rt+dt+1)},ot=(U,$,k,J)=>(q.copy(c).lerp(h,.2+.6*$+(Math.random()-.5)*.3),q.multiplyScalar(.55+.45*(1-U)+Math.random()*.1),$>.88&&Math.random()<.6&&q.lerp(d,.5),J&&q.lerp(l.clone().multiplyScalar(.62),.85),q.clone()),ut=(U,$,k,J,C,I)=>{let Y=new S,X=new S,Q=new S,rt=Math.max(4,Math.round(J/(M*m))),ht=I?.05:_.droop*(1-C)+.12*C,ft=ht+_.tipUp,dt=new S(Math.cos(k),0,Math.sin(k)),Pt=new S(-Math.sin(k),0,Math.cos(k));Y.copy($);let It=J/rt,Bt=(I?.018:.045)*m*(.6+.6*(1-C));for(let pt=0;pt<rt;pt++){let bt=(pt+.5)/rt,Ut=ht+(ft-ht)*bt*bt+(Math.random()-.5)*.08;Q.copy(dt).multiplyScalar(Math.cos(Ut)).addScaledVector(D,Math.sin(Ut)),X.copy(Y).addScaledVector(Q,It/Math.cos(Ut*.6));let Ht=Bt*(1-pt/rt*.85),xt=Bt*(1-(pt+1)/rt*.85);bt<.85&&Et(U,Y,X,Ht,xt,p);let _t=1-bt,$t=dt.clone().multiplyScalar(.75).addScaledVector(D,.65).normalize();if(!I&&bt>.1&&bt<.9)for(let W of[-1,1]){if(Math.random()<1-(1-(v?.08:.3))*Math.min(1,_.side))continue;let he=k+W*(.75+Math.random()*.25),Ln=Math.min(.7*m,J*(.18+.3*_t))*(.75+Math.random()*.4);ut(U,X,he,Ln,C,1)}let re=I?v&&Math.random()<.7?2:1:v?4:2;for(let W=0;W<re;W++){let he=W%2?1:-1,Ln=W>=2?(Math.random()-.5)*(W===3?1.1:.3):(I?.35:.55)*he+(Math.random()-.5)*.4,Kt=Q.clone().applyAxisAngle(D,Ln);Kt.y+=_.flat?Math.random()*.06:W===2?.35+Math.random()*.2:W===3?-.1+Math.random()*.15:.12+Math.random()*.12,Kt.normalize();let cn=new S().crossVectors(D,Kt).normalize(),Ve=(Math.random()-.5)*_.roll;cn.applyAxisAngle(Kt,Ve);let $e=(I?.4:.48)/.48*_.size*m*(.75+.35*_t)*(1-C*.35)*(.85+Math.random()*.3)*(W===3?.8:1),Gn=e.modelSnow&&Math.abs(Ve)<.45&&Math.random()<.75-C*.2,Dn=I?.35:Math.max(0,.6-bt);lt(U,X,Kt,cn,$e,$e*_.asp,ot(Dn,I?bt*.8:bt,C,Gn),$t),_.berries&&!I&&W===0&&Math.random()<(v?.22:.14)&&U.berries.push(X.x,X.y-U.y+.02*m,X.z)}Y.copy(X)}if(!I){let pt=Q.clone();pt.y+=.1,pt.normalize();let bt=new S().crossVectors(D,pt).normalize(),Ut=.5/.48*_.size*m*(1-C*.3);if(_.tuft)for(let Ht=0;Ht<(v?6:4);Ht++){let xt=Ht/(v?6:4)*Mt,_t=pt.clone().addScaledVector(Pt,Math.cos(xt)*.55).addScaledVector(D,.25+Math.sin(xt)*.45).normalize(),$t=new S().crossVectors(D,_t).normalize().applyAxisAngle(_t,xt);lt(U,Y,_t,$t,Ut*.85,Ut*.85*_.asp,ot(.1,.9,C,e.modelSnow&&Ht===1),dt.clone().addScaledVector(D,.5).normalize())}if(lt(U,Y,pt,bt,Ut,Ut*_.asp,ot(0,1,C,e.modelSnow&&Math.random()<.5),dt.clone().addScaledVector(D,.5).normalize()),Math.random()<(v?.8:.45)&&U.bulbs.push(Y.x*.9,Y.y-U.y-.06*m,Y.z*.9),v&&J>1.2*m&&Math.random()<.6){let Ht=.55+Math.random()*.2;U.bulbs.push(Y.x*Ht,Y.y-U.y-.1*m,Y.z*Ht)}if(v&&C<.8&&Math.random()<.13){let Ht=Y.clone().addScaledVector(dt,-.12*m);Ht.y-=.03*m;let xt=5,_t=.3*m*(.8+Math.random()*.4),$t=[.25,.75,1,.85,.5,.15];for(let re=0;re<xt;re++){let W=Ht.clone(),he=Ht.clone();W.y-=_t*re/xt,he.y-=_t*(re+1)/xt,Et(U,W,he,.075*m*$t[re],.075*m*$t[re+1],re%2?f:g)}}}},vt=z(s,0),yt=s+n*.93,gt=s-1.05,R=10;for(let U=0;U<R;U++){let $=new S(0,gt+(yt-gt)*U/R,0),k=new S(0,gt+(yt-gt)*(U+1)/R,0);Et(vt,$,k,.17*m*(1-U/R*.85),.17*m*(1-(U+1)/R*.85),u)}let E=Math.max(7,Math.round((e.layers*2.4+n*.4)*_.whorl)),V=Math.random()*Mt;for(let U=0;U<E;U++){let $=.02+.9*Math.pow(U/E,.92),k=s+$*n,J=z(k,$),C=this.firEnvelope($),I=Math.round((5+3*(1-$)+Math.random())*(v?1.2:1));V+=2.39996;for(let Y=0;Y<I;Y++){let X=V+Y/I*Mt+(Math.random()-.5)*.35,Q=C*(.8+Math.random()*.15);ut(J,new S(0,k,0),X,Q,$,0)}if(U<E-2){let Y=$+.45/E,X=s+Y*n,Q=Math.round(3+2*(1-$));for(let rt=0;rt<Q;rt++){let ht=Math.random()*Mt;ut(J,new S(0,X,0),ht,this.firEnvelope(Y)*(.55+Math.random()*.2),Y,0)}}}let G=z(s+n*.93,.97);for(let U=0;U<6;U++){let $=s+n*(.9+U*.017);for(let k=0;k<3;k++){let J=Math.random()*Mt,C=new S(Math.cos(J)*.5,1,Math.sin(J)*.5).normalize(),I=new S(-Math.sin(J),0,Math.cos(J));lt(G,new S(0,$,0),C,I,.4*m,.26*m,ot(.2,.8,.95,e.modelSnow&&k===0),C)}}let L=(U,$,k)=>{if(!U.i.length)return null;let J=new Xt;return J.setAttribute("position",new Dt(U.p,3)),J.setAttribute("normal",new Dt(U.n,3)),J.setAttribute("color",new Dt(U.c,3)),k&&J.setAttribute("uv",new Dt(U.uv,2)),J.setIndex(U.i),new Tt(J,$.clone())},B=0;for(let U of N){let $=new oe;$.position.y=U.y,$.userData.f=U.f;let k=L(U.leaf,P,!0),J=L(U.bark,F,!0);k&&($.add(k),B+=U.leaf.i.length/12),J&&$.add(J),U.bulbs.length&&$.add(this.makeBulbs(U.bulbs)),U.berries.length&&$.add(this.makeBerries(U.berries,m,v)),t.add($),this.modelLayers.push($)}this.modelStats={cards:B,tiers:N.length},P.dispose(),F.dispose();let T=new Tt(new He(i*.5,i*.72,.14,48),new te({color:new it(e.orn1).multiplyScalar(.8),roughness:.6,metalness:.1})),O=new oe;O.position.y=s-1,O.userData.f=0,O.add(T),t.add(O),this.modelLayers.push(O)}needleTexture(){if(this._needleTex)return this._needleTex;let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let i=0;i<2600;i++){let s=Math.random()*256,o=Math.random()*256,a=6+Math.random()*12,l=Math.PI/2+(Math.random()-.5)*1.1,c=90+Math.random()*130;e.strokeStyle=`rgba(${c},${c},${c},${.35+Math.random()*.5})`,e.lineWidth=1+Math.random()*1.2,e.beginPath(),e.moveTo(s,o),e.lineTo(s+Math.cos(l)*a,o+Math.sin(l)*a),e.stroke()}let n=new ye(t);return n.wrapS=n.wrapT=Qn,n.repeat.set(6,1.5),n.anisotropy=4,this._needleTex=n,n}buildModel(){if(this.model&&(this.group.remove(this.model),this.model.traverse(m=>{m.geometry?.dispose(),m.material&&m.material!==this._modelMat&&m.material.dispose()}),this.model=null),this.bulbMats=[],!this.isModel)return;let t=this.cfg,e=t.treeStyle==="lowpoly",n=new oe;if(this.modelLayers=[],!e){this.buildFir(n),this.model=n,this.group.add(n);return}let i=new it(t.foliageA),s=new it(t.foliageB),o=new it("#f4f8ff"),a=new te({vertexColors:!0,roughness:e?.8:.92,metalness:0,flatShading:e,side:rn,envMapIntensity:.28,map:e?null:this.needleTexture(),bumpMap:e?null:this.needleTexture(),bumpScale:1.2});this.modelLayers=[];let{L:l}=this.modelLayer(0),c=e?9:64,h=e?2:6,d=e?9:11+Math.round(this.R),u=new it;for(let m=0;m<l;m++){let{f0:v,f1:y,rb:x,rt:_}=this.modelLayer(m),M=(y-v)*this.H,b=m===l-1,P=b?0:.45,w=M*(1+P)+M*.18,F=b?0:Math.max(.02,_+(_-x)*P),N=new He(F,x,w,c,h,!0),z=N.attributes.position,D=new Float32Array(z.count*3),q=Math.random()*Mt,H=Array.from({length:c},()=>Math.random());for(let at=0;at<z.count;at++){let lt=at%(c+1),mt=Math.floor(at/(c+1)),Et=mt/h,ot=lt%c/c*Mt,ut=z.getX(at),vt=z.getY(at),yt=z.getZ(at),gt=Math.pow(Math.max(0,Math.sin(ot*d/2+q)),e?1:3),R=Et*Et,E=1+R*(.16*gt-.04+(e?(H[lt%c]-.5)*.25:(H[lt%c]-.5)*.06));if(ut*=E,yt*=E,vt-=R*M*.22*gt,e&&mt>0&&mt<h&&(ut*=1+(H[(lt+3)%c]-.5)*.18,yt*=1+(H[(lt+3)%c]-.5)*.18),z.setXYZ(at,ut,vt,yt),u.copy(i).lerp(s,Math.min(1,Et*.45+gt*R*.3)).multiplyScalar(.56),t.modelSnow){let V=Math.max(0,(1-Et)*.9-.15)*(.6+.4*Math.sin(ot*5+q))+(Et>.8?gt*.5:0);u.lerp(o.clone().multiplyScalar(.8),Math.min(.92,V*1.3))}D[at*3]=u.r,D[at*3+1]=u.g,D[at*3+2]=u.b}N.setAttribute("color",new Yt(D,3)),N.computeVertexNormals();let tt=new Tt(N,a.clone()),et=this.baseY+v*this.H-M*.18;tt.position.y=et+w/2,tt.userData.f=(v+y)/2,n.add(tt),this.modelLayers.push(tt)}let p=1.2,f=new Tt(new He(this.R*.07,this.R*.1,p+this.H*.3,e?7:20),new te({color:"#5a3a22",roughness:.9,flatShading:e,transparent:!0}));f.position.y=this.baseY-p/2+this.H*.15,f.userData.f=0,n.add(f),this.modelLayers.push(f);let g=new Tt(new He(this.R*.55,this.R*.78,.18,e?10:48),new te({color:t.orn1,roughness:.6,metalness:.1,flatShading:e,transparent:!0}));g.position.y=this.baseY-p+.09,g.userData.f=0,n.add(g),this.modelLayers.push(g),this._modelMat=a,this.model=n,this.group.add(n)}updateModel(){if(this.model)for(let t of this.modelLayers){let e=t.userData.f,n=this.introKind?this.introShrink?.88*e+.06:.5:.15+.6*e,s=1-this.ease(n);t.scale.set(Math.max(.001,s),Math.max(.001,Math.pow(s,.6)),Math.max(.001,s));let o=Math.min(1,s*1.4);for(let a of t.isGroup?t.children:[t]){if(a.userData.bulb){a.material.uniforms.uOpacity.value=o,a.material.uniforms.uTime.value=this.time;continue}a.material.opacity=o,a.material.transparent=o<.999}t.visible=s>.01}}ease(t){return Xr(_e((this.mix-t*this.spread)/(1-this.spread)))}morphTo(t,e,n,i,s){if(this.introKind){let f=this.ease(i);return t.lerpVectors(e,n,f),f}let o=this.styleIdx||0,a=this.dir||1,l=_e((e.y-this.baseY)/this.H),c=i;o===1?c=s*.25:o===2?c=1-l*.92-s*.08:o===3?c=l*.9+s*.1:o===4&&(c=s);let h=_e((this.mix-c*this.spread)/(1-this.spread)),d=Xr(h),u=Math.sin(d*Math.PI);switch(o){case 1:{let f=a>0?1-Math.pow(1-h,3):Math.pow(h,3);t.lerpVectors(e,n,f);break}case 2:{let f=Math.hypot(e.x,e.z),g=Math.hypot(n.x,n.z),m=Math.atan2(e.z,e.x),y=Math.atan2(n.z,n.x)-m+Math.PI;y=y-Mt*Math.floor(y/Mt)-Math.PI+Mt*a;let x=m+y*d,_=f+(g-f)*d+u*(.4+s*.5);t.set(Math.cos(x)*_,e.y+(n.y-e.y)*d+u*.6,Math.sin(x)*_);break}case 3:t.lerpVectors(e,n,d),t.y+=u*Math.sin(l*12+s*2)*.9,t.x*=1+u*.2,t.z*=1+u*.2;break;case 4:{let f=this._v2.lerpVectors(e,n,.5);f.y+=9+s*8;let g=1-d;t.set(g*g*e.x+2*g*d*f.x+d*d*n.x,g*g*e.y+2*g*d*f.y+d*d*n.y,g*g*e.z+2*g*d*f.z+d*d*n.z);break}default:{let f=(1.6+s*2.4)*(this.particleMat.uniforms.uSwirl.value??1),g=Math.cos(-f),m=Math.sin(-f);t.set(e.x+(g*n.x-m*n.z-e.x)*d,e.y+(n.y-e.y)*d,e.z+(m*n.x+g*n.z-e.z)*d);let v=Math.cos(f*d),y=Math.sin(f*d),x=t.x,_=t.z;t.x=v*x-y*_,t.z=y*x+v*_,t.y+=u*(.15+s*.5)*(this.particleMat.uniforms.uLift.value??1)}}let p=u*u*.9;if(p>.001){let f=t.x*.32+s*6,g=t.y*.32+this.time*.15,m=t.z*.32+s*3;t.x+=(Math.cos(g)*Math.cos(m)+Math.sin(f)*Math.sin(g))*p,t.y+=(Math.cos(m)*Math.cos(f)+Math.sin(g)*Math.sin(m))*p,t.z+=(Math.cos(f)*Math.cos(g)+Math.sin(m)*Math.sin(f))*p}return d}morphFx(t){this.cfg.introSfx!==!1&&!this.introKind&&Cn(.9,t<0,.25);let e=new it(this.cfg.star||"#ffd27a"),n=()=>{let o=new Tt(new Os(.86,1,96),new be({color:e,transparent:!0,opacity:0,blending:Se,depthWrite:!1,side:rn}));return o.rotation.x=-Math.PI/2,this.group.add(o),o},i=o=>{this.group.remove(o),o.geometry.dispose(),o.material.dispose()},s=1/Math.max(.1,.55*this.cfg.morphSpeed);if(t>0){this.bloomKick=this.cfg.morphStyle==="burst"?1.2:.8;let o=11*this.cfg.scatterRange;[0,.12].forEach((a,l)=>{let c=n();c.position.y=this.baseY+this.H*.4,this.tween(.9+a+l*.2,h=>{let d=_e((h*(.9+a+l*.2)-a)/(.9+l*.2)),u=1-Math.pow(1-d,3);c.scale.setScalar(.5+u*o*(1.1-l*.25)),c.material.opacity=d>0?(1-d)*(.75-l*.3):0}).then(()=>i(c))})}else{let o=n();this.tween(s*1.15,a=>{let l=_e(a*1.08);o.position.y=this.baseY+l*this.H,o.scale.setScalar(this.radiusAt(l)*1.12+.15),o.material.opacity=Math.sin(a*Math.PI)*.8}).then(()=>{i(o),this.starKick=this.time,this.bloomKick=.6})}}beginIntro(t){this._bursts=null;let e=this.points.geometry,n=e.attributes.position.array,i=e.attributes.aScatter.array,s=e.attributes.aOrder.array,o=e.attributes.aRand.array,a=o.length,l=new S,c=this.baseY+this.H+.45+((this.cfg.topperSize||1)-1)*.5,h=this.introLayout(t,c);for(let u=0;u<a;u++){let p=_e((n[u*3+1]-this.baseY)/this.H),f=h(l,p,o[u],u,n[u*3],n[u*3+2]);i[u*3]=l.x,i[u*3+1]=l.y,i[u*3+2]=l.z,s[u]=f}e.attributes.aScatter.needsUpdate=!0,e.attributes.aOrder.needsUpdate=!0;let d=new S;for(let u of[...this.ballData,...this.giftData]){let p=_e((u.tree.y-this.baseY)/this.H);u.scSaved=u.scSaved||u.sc,u.order=h(d,p,u.rand,0,u.tree.x,u.tree.z),u.sc=d.clone()}this.photos.forEach(u=>{let p=_e((u.treePos.y-this.baseY)/this.H);u.scSaved=u.scSaved||u.scPos,u.order=Math.min(1,h(d,p,u.rand,0,u.treePos.x,u.treePos.z)+.15),u.scPos=d.clone()}),this.introKind=t,this.introShrink=["comet","grow","heart","trail","fireworks","vortex","ribbon"].includes(t)||t in Gs,this.spread={comet:.8,grow:.85,countdown:.45,heart:.55,nebula:.5,trail:.82,fireworks:.5,vortex:.72,ribbon:.9}[t]??(t in Gs?.8:.5),this.particleMat.uniforms.uSwirl.value={comet:2.2,grow:1.6,trail:2,vortex:3.6,fireworks:1.2,ribbon:.4}[t]??(t in Gs?2.6:1),this.particleMat.uniforms.uFade.value=["trail","fireworks","ribbon"].includes(t)||t in Gs?0:1,this.focusIdx=-1,this.state="intro",this.mix=1,this.mixTarget=1,this.mixSpeed=null}introLayout(t,e){switch(t){case"comet":{let i=new S(-26,-16,14);return(s,o,a)=>(s.set(i.x+jt()*2.5,i.y+jt()*2.5,i.z+jt()*2.5),_e(.88*o+.12*a))}case"grow":return(i,s,o)=>(i.set(jt()*.15,e+jt()*.15,jt()*.15),_e(.9*s+.1*o));case"countdown":return(i,s,o)=>(i.set((Math.random()-.5)*50,(Math.random()-.5)*30,(Math.random()-.5)*24),o);case"heart":return(i,s,o)=>{let a=Math.random()*Mt,l=Math.pow(Math.random(),.4),c=6.6/17,h=16*Math.pow(Math.sin(a),3),d=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);return i.set(h*c*l,d*c*l+1.2,jt()*.8*(1.1-l*.6)),i.applyAxisAngle(new S(0,1,0),-this.group.rotation.y),o};case"ribbon":return(i,s,o)=>{let a=Math.PI/2+s*3.3*Mt+(o-.5)*.5,l=this.radiusAt(Math.min(s,.98))*1.15+.3;return i.set(Math.cos(a)*l+jt()*.15,this.baseY-.2+s*(this.H+.5)+jt()*.15,Math.sin(a)*l+jt()*.15),_e(.92*(1-s)+.08*o)};case"trail":return(i,s,o)=>{let a=Math.random()*Mt,l=this.R*1.8*Math.sqrt(Math.random())+.2;return i.set(Math.cos(a)*l,this.baseY-.25+jt()*.12*(1+l*.1),Math.sin(a)*l),_e(.88*(1-s)+.12*o)};case"fireworks":{let i=this.burstCenters();return(s,o,a,l)=>{let c=i[(l||Math.floor(Math.random()*997))%i.length],h=Math.random()*2-1,d=Math.random()*Mt,u=Math.sqrt(1-h*h),p=.4+Math.pow(Math.random(),.6)*3.2;return s.set(c.x+Math.cos(d)*u*p,c.y+h*p,c.z+Math.sin(d)*u*p),a}}case"vortex":{let s=new S(1,0,0);return(o,a,l,c)=>{let h=(c||0)%4,d=11*Math.pow(Math.random(),.75)+.6,u=h*Mt/4+d*.5+jt()*.28;return o.set(Math.cos(u)*d,jt()*.25*(1.3-d/11),Math.sin(u)*d),o.applyAxisAngle(s,.75),o.y+=this.baseY+this.H*.55,_e(.82*(d/11)+.18*l)}}default:return t in Gs?(i,s,o)=>{let a=Math.random()*Mt,l=5.5+Math.pow(Math.random(),.7)*7;return i.set(Math.cos(a)*l,this.baseY-1+Math.random()*(this.H+3),Math.sin(a)*l),_e(.85*(1-s)+.15*o)}:(i,s,o,a)=>(this.scatterPoint(i,a,1),i.multiplyScalar(1.1),o)}}petalTexture(t){if(this._petalTex=this._petalTex||{},this._petalTex[t])return this._petalTex[t];let e=256,n=document.createElement("canvas");n.width=n.height=e;let i=n.getContext("2d");i.translate(e/2,e/2);let s=(a,l=0,c=e*.5,h=0)=>{let d=i.createRadialGradient(0,h,l,0,h,c);a.forEach(([u,p])=>d.addColorStop(u,p)),i.fillStyle=d,i.fill()};if(t==="sakura"){i.beginPath(),i.moveTo(0,e*.46),i.bezierCurveTo(-e*.42,e*.2,-e*.36,-e*.36,-e*.08,-e*.44),i.lineTo(0,-e*.34),i.lineTo(e*.08,-e*.44),i.bezierCurveTo(e*.36,-e*.36,e*.42,e*.2,0,e*.46),i.closePath(),s([[0,"#fff6fa"],[.45,"#ffc4de"],[1,"#ff7fb6"]],0,e*.5,e*.4),i.strokeStyle="rgba(255,120,170,0.35)",i.lineWidth=2;for(let a=-2;a<=2;a++)i.beginPath(),i.moveTo(0,e*.42),i.quadraticCurveTo(a*e*.06,0,a*e*.09,-e*.3),i.stroke()}else if(t==="rose"){i.beginPath(),i.moveTo(0,e*.46),i.bezierCurveTo(-e*.5,e*.24,-e*.5,-e*.42,0,-e*.42),i.bezierCurveTo(e*.5,-e*.42,e*.5,e*.24,0,e*.46),i.closePath(),s([[0,"#ff6f8f"],[.55,"#e0163f"],[1,"#7a0420"]],0,e*.52,e*.2),i.globalCompositeOperation="source-atop";let a=i.createLinearGradient(-e*.3,-e*.3,e*.2,e*.2);a.addColorStop(0,"rgba(255,255,255,0.28)"),a.addColorStop(.5,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(-e/2,-e/2,e,e)}else if(t==="lily"){i.beginPath(),i.moveTo(0,e*.48),i.bezierCurveTo(-e*.24,e*.2,-e*.2,-e*.25,0,-e*.48),i.bezierCurveTo(e*.2,-e*.25,e*.24,e*.2,0,e*.48),i.closePath();let a=i.createLinearGradient(0,e*.48,0,-e*.48);a.addColorStop(0,"#d9f0a8"),a.addColorStop(.3,"#fffbe9"),a.addColorStop(1,"#ffffff"),i.fillStyle=a,i.fill(),i.strokeStyle="rgba(200,170,120,0.45)",i.lineWidth=2,i.beginPath(),i.moveTo(0,e*.45),i.lineTo(0,-e*.42),i.stroke(),i.fillStyle="rgba(210,90,90,0.55)";for(let l=0;l<14;l++)i.beginPath(),i.arc((Math.random()-.5)*e*.16,e*.05+Math.random()*e*.25,1.6+Math.random()*1.6,0,Mt),i.fill()}else if(t==="maple"){let a=[],l=[[90,.48],[55,.22],[35,.44],[10,.2],[-15,.3],[-30,.12],[-60,.1]];for(let[c,h]of l)a.push([Math.cos(c*Math.PI/180)*h,-Math.sin(c*Math.PI/180)*h]);i.beginPath(),i.moveTo(0,-e*.48);for(let[c,h]of a)i.lineTo(c*e,h*e);i.lineTo(e*.03,e*.1),i.lineTo(e*.02,e*.46),i.lineTo(-e*.02,e*.46),i.lineTo(-e*.03,e*.1);for(let[c,h]of a.slice().reverse())i.lineTo(-c*e,h*e);i.closePath(),s([[0,"#ffd04a"],[.45,"#ff7a22"],[1,"#c4231b"]],0,e*.5,0),i.strokeStyle="rgba(120,30,10,0.5)",i.lineWidth=2;for(let c of[90,35,-15,145,195])i.beginPath(),i.moveTo(0,e*.1),i.lineTo(Math.cos(c*Math.PI/180)*e*.38,-Math.sin(c*Math.PI/180)*e*.38+e*.05),i.stroke()}else{i.strokeStyle="#ffffff",i.lineCap="round",i.shadowColor="#bfe6ff",i.shadowBlur=14;for(let a=0;a<6;a++){i.save(),i.rotate(a*Math.PI/3),i.lineWidth=9,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e*.44),i.stroke(),i.lineWidth=6;for(let[l,c]of[[.18,.12],[.3,.09]])i.beginPath(),i.moveTo(0,-e*l),i.lineTo(-e*c,-e*(l+c)),i.moveTo(0,-e*l),i.lineTo(e*c,-e*(l+c)),i.stroke();i.restore()}}let o=new ye(n);return o.colorSpace=ce,o.anisotropy=4,this._petalTex[t]=o}petalStorm(t,e){let i=this.cfg.quality==="high"?900:480,s=Math.round(i*.22),o=this.petalTexture(t),a=t==="snow",l=new Be(1,1,6,2);if(!a){let N=l.attributes.position;for(let z=0;z<N.count;z++){let D=N.getX(z);N.setZ(z,-.22*D*D+(t==="rose"?.08*N.getY(z)*N.getY(z):0))}l.computeVertexNormals()}let c=()=>new be({map:o,transparent:!0,alphaTest:.04,side:rn,depthWrite:!1,color:new it().setScalar(a?.8:t==="lily"?.6:1)}),h=new en(l,c(),i),d=new en(l,c(),s);h.frustumCulled=d.frustumCulled=!1,this.group.add(h),this.group.add(d);let u=this.points.geometry.attributes.position,p=this.points.geometry.attributes.aOrder,f={snow:.7,sakura:.72,rose:1,lily:1,maple:.9}[t]||.75,g=N=>{let z=Math.floor(Math.random()*u.count),D=Math.random()*Mt,q=3.5+Math.pow(Math.random(),.8)*8,H=new S().fromBufferAttribute(u,z);if(N){let tt=Math.random()*Mt,et=this.R*(1.3+Math.random()*1.8);H.set(Math.cos(tt)*et,this.baseY+Math.random()*this.H*1.2,Math.sin(tt)*et)}return{a0:D,r0:q,y0:this.baseY-1+Math.random()*(this.H+3),drop:4+Math.random()*6,phi:0,w:(N?.6:1)*2.6/Math.sqrt(q),T:H,aT:Math.atan2(H.z,H.x),rT:Math.hypot(H.x,H.z),order:N?Math.random()*.6:p.getX(z),turns:1+Math.random()*1.2,spin:new S(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),sp:1.5+Math.random()*3,ph:Math.random()*10,s:f*(.7+Math.random()*.6)}},m=Array.from({length:i},()=>g(!1)),v=Array.from({length:s},()=>g(!0)),y=new zt,x=new de,_=new S,M=new S;this._petalE=this._petalE||new Ee;let b=(N,z,D,q,H,tt,et,at)=>{D.phi+=et*D.w*(1-q);let lt=D.a0+D.phi+(((D.aT-D.a0-D.phi)%Mt+Mt)%Mt+D.turns*Mt)*q,mt=Math.pow(Math.max(0,1-at*e/2.6),2)*D.drop,Et=D.r0+(D.rT-D.r0)*q,ot=D.y0+mt*(1-q)+(D.T.y-D.y0)*q+H;M.set(Math.cos(lt)*Et,ot,Math.sin(lt)*Et);let ut=this.time*D.sp*.55+D.ph,vt=Math.sin(ut)*1.15,yt=Math.cos(ut*1.37)*.75;x.setFromEuler(this._petalE.set(vt,this.time*.6*(D.spin.x>0?1:-1)+D.ph,yt)),M.x+=Math.sin(vt)*.18*(1-q),M.z+=Math.sin(yt)*.18*(1-q),_.setScalar(D.s*tt),N.setMatrixAt(z,y.compose(M,x,_))},P=0,w=this.time,F=N=>{let z=Math.min(.05,this.time-w);w=this.time;for(let D=0;D<i;D++){let q=m[D],H=this.introKind?1-this.ease(q.order):1,tt=Math.min(1,N*e/.8);b(h,D,q,H,Math.sin(this.time*1.3+q.ph)*.3*(1-H),tt*(H>.82?Math.max(0,1-(H-.82)/.18):1),z,N)}P+=z;for(let D=0;D<s;D++){let q=v[D],H=this.introKind?(1-this.ease(q.order))*.9:.9;b(d,D,q,H,-Math.max(0,P-e*.75)*.5+Math.sin(this.time+q.ph)*.25,Math.min(1,N*5),z,N)}h.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0};this.tween(e,F).then(()=>{this.group.remove(h),h.geometry.dispose,h.material.dispose();let N=this.time;return this.tween(3.2,z=>{F(1),d.material.opacity=1-z})}).then(()=>{this.group.remove(d),d.material.dispose(),l.dispose()}),this.cfg.introSfx!==!1&&(Cn(Math.min(3,e*.6),!1,.35),Yi(e*.8,14,.03))}burstCenters(){if(!this._bursts){let t=this.H,e=this.baseY;this._bursts=[new S(-this.R*1.5,e+t*.75,-1.5),new S(this.R*1.6,e+t*.95,-2.5),new S(-this.R*.4,e+t*1.25,1),new S(this.R*.7,e+t*.45,2),new S(-this.R*1.1,e+t*.3,1.8)]}return this._bursts}glowTexture(){if(this._glowTex)return this._glowTex;let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.55)"),n.addColorStop(.45,"rgba(255,255,255,0.12)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),this._glowTex=new ye(t)}makeOrb(t,e=1.6){let n=new it(t),i=(o,a,l)=>{let c=new Mi(new ei({map:this.glowTexture(),color:o,opacity:l,blending:Se,depthWrite:!1,transparent:!0}));return c.scale.setScalar(a),c},s=new oe;return s.add(i(n,e*2.4,.55),i(n,e,1),i(new it("#ffffff"),e*.35,1)),this.group.add(s),s.dispose=()=>{this.group.remove(s),s.children.forEach(o=>o.material.dispose())},s}sparkAt(t,e,n,i){let s=this.group.localToWorld(this._v2.copy(t));this.firework(s.x,s.y,s.z,e,n,i)}lightTrail(t,e,n=!1){this.cfg.introSfx!==!1&&(Cn(Math.min(2.5,t*.6),!0,.3),Yi(t,10,.03));let i=new it(e),s=this.makeOrb(i,1.3),o=360,a=3.3,l=Math.PI/2,c=new S(this.R*2.6,this.baseY-1.2,this.R*3.2),h=(m,v)=>{if(n&&(m=.12+m*.88),m<.12){let M=m/.12,b=1-Math.pow(1-M,2),P=this.radiusAt(0)*1.15+.3;return v.set(c.x+(Math.cos(l)*P-c.x)*b,c.y+(this.baseY-.2-c.y)*b+Math.sin(M*Math.PI)*1.2,c.z+(Math.sin(l)*P-c.z)*b)}let y=(m-.12)/.88,x=this.radiusAt(Math.min(y,.98))*1.15+.3,_=l+y*a*Mt;return v.set(Math.cos(_)*x,this.baseY-.2+y*(this.H+.5),Math.sin(_)*x)},d=new Float32Array(o*3),u=new S;for(let m=0;m<o;m++)h(m/(o-1),u),d.set([u.x,u.y,u.z],m*3);let p=new Xt;p.setAttribute("position",new Yt(d,3)),p.setDrawRange(0,0);let f=new $a(p,new As({color:i,transparent:!0,opacity:.9,blending:Se,depthWrite:!1}));this.group.add(f);let g=0;return this.tween(t,m=>{let v=m<.5?2*m*m:1-Math.pow(-2*m+2,2)/2;h(v,s.position),s.children[0].scale.setScalar(3.1*(1+Math.sin(this.time*18)*.08)),p.setDrawRange(0,Math.floor(v*o)),this.time-g>.016&&(g=this.time,this.sparkAt(s.position,i,5,.35))}).then(()=>{this.sparkAt(s.position,i,n?260:520,n?4:6),this.sparkAt(s.position,"#ffffff",n?60:160,3.5),this.bloomKick=n?.4:1.3,s.dispose(),this.tween(1.4,m=>{f.material.opacity=.9*(1-m)}).then(()=>{this.group.remove(f),p.dispose(),f.material.dispose()})})}rocket(t,e,n=.85){this.cfg.introSfx!==!1&&Qd(n);let i=new it(e),s=this.makeOrb(i,.55),o=new S(t.x*.6,this.baseY-2.5,t.z*.6+1.5),a=0;return this.tween(n,l=>{let c=1-Math.pow(1-l,2.2);s.position.lerpVectors(o,t,c),s.position.x+=Math.sin(l*9)*.08*(1-l),this.time-a>.016&&(a=this.time,this.sparkAt(s.position,"#ffd9a0",3,.5))}).then(()=>{s.dispose(),this.sparkAt(t,i,460,6.5),this.sparkAt(t,"#ffffff",120,3),this.bloomKick=Math.max(this.bloomKick||0,.5)})}fadeInParticles(t=.8){let e=this.particleMat.uniforms.uFade,n=e.value;return this.tween(t,i=>{e.value=n+(1-n)*i})}release(t){this.mixTarget=0,this.mixSpeed=1/Math.max(.3,t)}endIntro(){if(!this.introKind)return;let t=this.points.geometry;t.attributes.aScatter.array.set(this.scatterBase),t.attributes.aOrder.array.set(t.attributes.aRand.array),t.attributes.aScatter.needsUpdate=!0,t.attributes.aOrder.needsUpdate=!0;for(let e of[...this.ballData,...this.giftData])e.scSaved&&(e.sc=e.scSaved),delete e.scSaved,delete e.order;this.photos.forEach(e=>{e.scSaved&&(e.scPos=e.scSaved),delete e.scSaved,delete e.order}),this.introKind=null,this.introShrink=!1,this.spread=So,this.mixSpeed=null,this.particleMat.uniforms.uSwirl.value=1,this.particleMat.uniforms.uFade.value=1,this.mix=0,this.mixTarget=0,this.state="tree",this.starAppear=1,this.starDrop=0,this.group.visible=!0}tween(t,e){return new Promise(n=>this.fx.push({t:0,dur:t,fn:e,done:n}))}starFlare(t){if(!this.star)return;let e=document.createElement("canvas");e.width=e.height=256;let n=e.getContext("2d"),i=n.createRadialGradient(128,128,0,128,128,128);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.08,"rgba(255,255,255,.8)"),i.addColorStop(.3,"rgba(255,255,255,.15)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,256,256),n.globalCompositeOperation="lighter";for(let a=0;a<8;a++){n.save(),n.translate(128,128),n.rotate(a*Math.PI/4+(a%2?.2:0));let l=a%2?70:125,c=n.createLinearGradient(0,0,l,0);c.addColorStop(0,"rgba(255,255,255,.9)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.beginPath(),n.moveTo(0,-3),n.lineTo(l,0),n.lineTo(0,3),n.fill(),n.restore()}let s=new ye(e),o=new Mi(new ei({map:s,color:new it(t||this.cfg.star),blending:Se,depthWrite:!1,transparent:!0}));return this.star.getWorldPosition(o.position),this.scene.add(o),this.bloomKick=Math.max(this.bloomKick||0,.5),this.tween(2.2,a=>{let l=a<.15?a/.15:1;o.scale.setScalar((2+14*Math.sin(Math.min(1,a*1.6)*Math.PI/2))*(1-.6*a)),o.material.opacity=l*(1-a)*1.2,o.material.rotation=a*.6,this.star.getWorldPosition(o.position)}).then(()=>{this.scene.remove(o),s.dispose(),o.material.dispose()})}starPop(){return this.cfg.introSfx!==!1&&setTimeout(()=>ep(),250),this.starAppear=0,this.tween(.9,t=>{this.starAppear=t>=1?1:1+(1.7+1)*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)})}dropStar(t=1.3){return this.starAppear=1,this.tween(t,e=>{this.starDrop=22*Math.pow(1-e,2.2)})}buildFx(){let t=new le({uniforms:{uOpacity:{value:0},uColor:{value:new it(this.cfg.ribbon)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv;
        void main(){ float d = abs(length(vUv - 0.5) * 2.0 - 0.92); float a = smoothstep(0.08, 0.0, d) + 0.25 * smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(uColor * 1.6, a * uOpacity); }`,transparent:!0,depthWrite:!1,blending:Se,side:rn});this.ring=new Tt(new Be(2,2),t),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,this.group.add(this.ring);let e=4e3;this.fw={n:e,next:0,pos:new Float32Array(e*3),vel:new Float32Array(e*3),col:new Float32Array(e*3),life:new Float32Array(e),max:new Float32Array(e)};let n=new Xt;n.setAttribute("position",new Yt(this.fw.pos,3).setUsage(Fr)),n.setAttribute("color",new Yt(this.fw.col,3).setUsage(Fr)),n.setAttribute("aLife",new Yt(this.fw.life,1).setUsage(Fr)),this.fwMat=new le({uniforms:{uPR:{value:1}},vertexShader:`attribute float aLife; attribute vec3 color; uniform float uPR; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = (aLife > 0.0 ? 1.0 : 0.0) * uPR * (70.0 / -mv.z) * (0.4 + aLife); vC = color; vA = clamp(aLife * 1.4, 0.0, 1.0); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        gl_FragColor = vec4(vC * (0.6 + 1.4 * pow(1.0 - d * 2.0, 3.0)), smoothstep(0.5, 0.0, d) * vA); }`,transparent:!0,depthWrite:!1,blending:Se}),this.fwPoints=new zn(n,this.fwMat),this.fwPoints.frustumCulled=!1,this.scene.add(this.fwPoints),this.fwActive=0,this.scene.add(this.camera),this.auroraMat=new le({uniforms:{uTime:{value:0},uA:{value:new it(this.cfg.auroraColor||"#38f2b0")},uB:{value:new it("#7a5cff")},uOpacity:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime, uOpacity; uniform vec3 uA, uB; varying vec2 vUv;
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
        }`,transparent:!0,depthWrite:!1,blending:Se}),this.aurora=new Tt(new Be(1,1),this.auroraMat),this.aurora.position.z=-150,this.aurora.renderOrder=-1,this.camera.add(this.aurora)}sweepRing(){return this.ring.visible=!0,this.ring.material.uniforms.uColor.value.set(this.cfg.ribbon),this.tween(2.2,t=>{let e=Math.min(1,t*1.25),n=this.baseY+e*this.H*.82,i=this.envelopeAt(e*.82)+.6+Math.max(0,t-.8)*30;this.ring.position.y=n,this.ring.scale.setScalar(i),this.ring.material.uniforms.uOpacity.value=Math.sin(Math.PI*Math.min(1,t*1.05))*.9,t>=1&&(this.ring.visible=!1)})}firework(t,e,n,i,s=260,o=null){this.cfg.introSfx!==!1&&s>=150&&Jd(s/300);let a=this.fw,l=new it(i||["#ffd36b","#ff5a7a","#7fd8ff","#b48cff","#9dff9a","#ffffff"][Math.floor(Math.random()*6)]),c=new it("#ffffff"),h=o??5+Math.random()*3;for(let d=0;d<s;d++){let u=a.next;a.next=(a.next+1)%a.n;let p=Math.random()*2-1,f=Math.random()*Mt,g=Math.sqrt(1-p*p),m=h*(.75+Math.random()*.25);a.pos[u*3]=t,a.pos[u*3+1]=e,a.pos[u*3+2]=n,a.vel[u*3]=Math.cos(f)*g*m,a.vel[u*3+1]=p*m,a.vel[u*3+2]=Math.sin(f)*g*m;let v=Math.random()<.2?c:l;a.col[u*3]=v.r,a.col[u*3+1]=v.g,a.col[u*3+2]=v.b,a.max[u]=a.life[u]=1.2+Math.random()*.8}this.fwActive=3}fireworksShow(t=5,e=.35){let n=9+this.R;for(let i=0;i<t;i++)setTimeout(()=>this.firework((Math.random()-.5)*n*2,2+Math.random()*5,-4-Math.random()*6),i*e*1e3)}updateFx(t){for(let i=this.fx.length-1;i>=0;i--){let s=this.fx[i];s.t+=t/s.dur;let o=Math.min(1,s.t);s.fn(o),o>=1&&(this.fx.splice(i,1),s.done())}if(this.fwActive>0){let i=this.fw,s=Math.pow(.35,t),o=0;for(let l=0;l<i.n;l++)i.life[l]<=0||(o++,i.life[l]-=t*.8,i.life[l]<0&&(i.life[l]=0),i.vel[l*3]*=s,i.vel[l*3+1]=i.vel[l*3+1]*s-2.2*t,i.vel[l*3+2]*=s,i.pos[l*3]+=i.vel[l*3]*t,i.pos[l*3+1]+=i.vel[l*3+1]*t,i.pos[l*3+2]+=i.vel[l*3+2]*t);let a=this.fwPoints.geometry.attributes;a.position.needsUpdate=a.aLife.needsUpdate=a.color.needsUpdate=!0,o||(this.fwActive-=t)}let e=this.cfg.showAurora,n=this.auroraMat.uniforms.uOpacity;if(n.value+=((e?1:0)-n.value)*Math.min(1,t*1.5),this.aurora.visible=n.value>.01,this.aurora.visible){this.auroraMat.uniforms.uTime.value=this.time,this.auroraMat.uniforms.uA.value.set(this.cfg.auroraColor||"#38f2b0");let i=2*150*Math.tan(ni.degToRad(this.camera.fov/2));this.aurora.scale.set(i*this.camera.aspect*1.3,i,1)}}applyColors(){this.buildBackground(),this.buildParticles(),this.buildOrnaments(),this.buildStar()}setQuality(){let t=Math.min(window.devicePixelRatio||1,window.__recPR||F0[this.cfg.quality]||1.5);this.pr=t,this.renderer.setPixelRatio(t),this.composer.setPixelRatio(t);let e=this.cfg.quality==="high"&&this.renderer.capabilities.isWebGL2?4:0;for(let n of[this.composer.renderTarget1,this.composer.renderTarget2])n.samples!==e&&(n.samples=e,n.dispose());this.particleMat.uniforms.uPR.value=t,this.snowMat.uniforms.uPR.value=t,this.starfieldMat.uniforms.uPR.value=t,this.fwMat&&(this.fwMat.uniforms.uPR.value=t),this.resize()}resize(){let t=this.canvas.clientWidth||window.innerWidth,e=this.canvas.clientHeight||window.innerHeight;if(this.width=t,this.height=e,!this.pr){this.setQuality();return}this.renderer.setSize(t,e,!1),this.composer.setSize(t,e),this.bloom.resolution.set(t/2,e/2),this.camera.aspect=t/e,this.applyShift()}setShift(t,e=0,n=1){this.shiftTarget=t,this.shiftYTarget=e,this.zoomMulTarget=n}applyShift(){let t=this.shift||0,e=this.shiftY||0;Math.abs(t)<.5&&Math.abs(e)<.5?this.camera.clearViewOffset():this.camera.setViewOffset(this.width,this.height,t,e,this.width,this.height),this.camera.updateProjectionMatrix()}snapshot(){return this.composer.render(),this.canvas.toDataURL("image/png")}};var G0={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2},_h=r=>{let t=r.match(/^([A-G])(#?)(\d)$/),e=G0[t[1]]+(t[2]?1:0)+(parseInt(t[3],10)-4)*12;return 440*Math.pow(2,e/12)},sp="E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:0.5 E5:4 F5:1 F5:1 F5:1.5 F5:0.5 F5:1 E5:1 E5:1 E5:0.5 E5:0.5 G5:1 G5:1 F5:1 D5:1 C5:4".split(" ").map(r=>{let[t,e]=r.split(":");return[t,parseFloat(e)]}),ap=["C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","C3","G3","D3","G3","C3","G3","C3","G3","C3","G3","C3","E3","F3","C3","F3","C3","G3","G3","C3","C3"],Ao=class{constructor(t={}){this.opts=t,this.ducked=!1,this.playing=!1,this.volume=.5,this.source="builtin",this.audioEl=new Audio,this.audioEl.loop=!0,this.customURL=null}ensureCtx(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;this.ctx=this.opts.ctx||new t,this.master=this.ctx.createGain(),this.master.gain.value=this.gainValue();let e=this.ctx.createDelay();e.delayTime.value=.28;let n=this.ctx.createGain();n.gain.value=.28;let i=this.ctx.createGain();i.gain.value=.35;for(let s of this.opts.outputs||[this.ctx.destination])this.master.connect(s),i.connect(s);this.master.connect(e),e.connect(n),n.connect(e),e.connect(i)}return this.ctx}setCustom(t){this.customURL&&URL.revokeObjectURL(this.customURL),this.customURL=t?URL.createObjectURL(t):null,this.audioEl.src=this.customURL||""}gainValue(){return this.volume*.5*(this.ducked?.18:1)}elVolume(){return Math.min(1,this.volume*(this.ducked?.18:1))}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.05),this.audioEl.volume=this.elVolume()}duck(t){this.ducked=t,this.master&&this.master.gain.setTargetAtTime(this.gainValue(),this.ctx.currentTime,.25);let e=this.audioEl.volume,n=this.elVolume(),i=0;clearInterval(this._duckT),this._duckT=setInterval(()=>{i++,this.audioEl.volume=e+(n-e)*Math.min(1,i/8),i>=8&&clearInterval(this._duckT)},40)}setSource(t){let e=this.playing;e&&this.stop(),this.source=t,e&&this.play()}play(){if(this.playing)return;if(this.playing=!0,this.source==="custom"&&this.customURL){this.audioEl.volume=this.elVolume(),this.audioEl.play().catch(()=>{this.playing=!1});return}let t=this.ensureCtx();t.state==="suspended"&&t.resume(),this.beat=.36,this.noteIdx=0,this.nextTime=t.currentTime+.1,this.beatPos=0,this.timer=setInterval(()=>this.schedule(),50),this.schedule()}stop(){this.playing=!1,clearInterval(this.timer),this.audioEl.pause()}toggle(){return this.playing?this.stop():this.play(),this.playing}schedule(){let t=this.ctx;for(;this.nextTime<t.currentTime+.4;){let[e,n]=sp[this.noteIdx];this.pluck(_h(e),this.nextTime,.5,1.6),this.pluck(_h(e)*2,this.nextTime,.08,.8);let i=this.beatPos,s=this.beatPos+n;for(let o=Math.ceil(i/2)*2;o<s;o+=2){let a=o/2%ap.length;this.pluck(_h(ap[a]),this.nextTime+(o-i)*this.beat,.22,1.2,"triangle")}this.beatPos=s,this.nextTime+=n*this.beat,this.noteIdx++,this.noteIdx>=sp.length&&(this.noteIdx=0,this.beatPos=0,this.nextTime+=this.beat*2)}}pluck(t,e,n,i,s="sine"){let o=this.ctx,a=o.createOscillator(),l=o.createOscillator(),c=o.createGain();a.type=s,a.frequency.value=t,l.type="sine",l.frequency.value=t*3.01;let h=o.createGain();h.gain.value=.12,c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(n,e+.005),c.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(c),l.connect(h),h.connect(c),c.connect(this.master),a.start(e),l.start(e),a.stop(e+i+.05),l.stop(e+i+.05)}};var Ro=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600,Ti={classic:{name:"\u7ECF\u5178\u7EA2\u7EFF",foliageA:"#0b6b34",foliageB:"#2fd16a",sparkle:"#fff1c2",ribbon:"#ffd36b",orn1:"#e3262f",orn2:"#ffc93c",orn3:"#f4f4f4",star:"#ffd75e",bg:"#04070d",textColor:"#ffe3a1"},gold:{name:"\u9999\u69DF\u91D1",foliageA:"#8a5a12",foliageB:"#ffd27a",sparkle:"#fff6e0",ribbon:"#fff3cf",orn1:"#ffcc33",orn2:"#fff1c1",orn3:"#c9c9c9",star:"#fff0a8",bg:"#080502",textColor:"#ffe9b8"},ice:{name:"\u51B0\u96EA\u84DD",foliageA:"#1f5fd0",foliageB:"#8fdcff",sparkle:"#ffffff",ribbon:"#d4f2ff",orn1:"#ffffff",orn2:"#9ad7ff",orn3:"#c3b5ff",star:"#e9f8ff",bg:"#02050d",textColor:"#dff4ff"},sakura:{name:"\u6A31\u82B1\u7C89",foliageA:"#e0457f",foliageB:"#ffc0da",sparkle:"#fff5fa",ribbon:"#ffe3ef",orn1:"#ff3d7f",orn2:"#fff0f6",orn3:"#ffd36b",star:"#ffe1ef",bg:"#0d0308",textColor:"#ffd6e7"},aurora:{name:"\u6781\u5149",foliageA:"#0fbf92",foliageB:"#7a5cff",sparkle:"#d0fff3",ribbon:"#ff8bd9",orn1:"#7a5cff",orn2:"#19e6b0",orn3:"#ffffff",star:"#c4fff2",bg:"#020711",textColor:"#c9fff0"},midnight:{name:"\u5348\u591C\u7D2B\u91D1",foliageA:"#4a22b8",foliageB:"#b48cff",sparkle:"#ffe7a6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#b48cff",orn3:"#ffffff",star:"#ffd36b",bg:"#05020d",textColor:"#ffe2a0"},ruby:{name:"\u9152\u7EA2\u4E1D\u7ED2",foliageA:"#6e0f24",foliageB:"#ff5c7a",sparkle:"#ffe8d6",ribbon:"#ffd36b",orn1:"#ffd36b",orn2:"#ff6b81",orn3:"#fff4e6",star:"#ffd36b",bg:"#0a0205",textColor:"#ffd9c2"},mint:{name:"\u8584\u8377\u5976\u6CB9",foliageA:"#0f8a6e",foliageB:"#a6f5d6",sparkle:"#fffbe8",ribbon:"#fff1c9",orn1:"#ff8fa3",orn2:"#fff6dc",orn3:"#7fe0c0",star:"#fff3c4",bg:"#020907",textColor:"#d8fff0"},silver:{name:"\u661F\u7A7A\u94F6",foliageA:"#6a7486",foliageB:"#eef3fb",sparkle:"#ffffff",ribbon:"#cfd8e6",orn1:"#ffffff",orn2:"#aeb8c8",orn3:"#8ec9ff",star:"#ffffff",bg:"#03050a",textColor:"#eef3ff"},sunset:{name:"\u843D\u65E5\u6A59",foliageA:"#b8430f",foliageB:"#ffb347",sparkle:"#fff0d6",ribbon:"#ff7a59",orn1:"#ff5e3a",orn2:"#ffd36b",orn3:"#fff1e0",star:"#ffc46b",bg:"#0b0402",textColor:"#ffd9b0"},ocean:{name:"\u6DF1\u6D77",foliageA:"#06708e",foliageB:"#46eee6",sparkle:"#e6fffd",ribbon:"#7fd9ff",orn1:"#46eee6",orn2:"#ffffff",orn3:"#3a86ff",star:"#c8fbff",bg:"#010509",textColor:"#cffaff"},blackgold:{name:"\u9ED1\u91D1",foliageA:"#2a2418",foliageB:"#8a7338",sparkle:"#ffe3a1",ribbon:"#e0b23c",orn1:"#e0b23c",orn2:"#f6dc8f",orn3:"#fff4d6",star:"#ffd36b",bg:"#030303",textColor:"#f3d27a"},candy:{name:"\u7CD6\u679C\u5F69\u8679",foliageA:"#ff4f9a",foliageB:"#59d2ff",sparkle:"#fffde8",ribbon:"#ffe066",orn1:"#ffe066",orn2:"#7cff9b",orn3:"#b388ff",star:"#fff2a8",bg:"#07030a",textColor:"#ffe6f6"}},Co={none:"\u65E0",tree:"\u805A\u5408\u6210\u6811",scatter:"\u6563\u5F00\u661F\u4E91",toggle:"\u6811 / \u661F\u4E91 \u5207\u6362",focus:"\u6293\u53D6\u7167\u7247 / \u4E0B\u4E00\u5F20",next:"\u4E0B\u4E00\u5F20\u7167\u7247",prev:"\u4E0A\u4E00\u5F20\u7167\u7247",flip:"\u7167\u7247\u7FFB\u9762",theme:"\u5207\u6362\u4E3B\u9898",music:"\u64AD\u653E / \u6682\u505C\u97F3\u4E50",shot:"\u622A\u56FE\u4FDD\u5B58",fireworks:"\u653E\u70DF\u82B1"};var Ws={fist:{icon:"\u270A",name:"\u63E1\u62F3"},open:{icon:"\u{1F590}",name:"\u5F20\u5F00\u624B\u638C"},pinch:{icon:"\u{1F90F}",name:"\u634F\u5408"},victory:{icon:"\u270C\uFE0F",name:"\u526A\u5200\u624B"},point:{icon:"\u261D\uFE0F",name:"\u98DF\u6307"},thumb:{icon:"\u{1F44D}",name:"\u70B9\u8D5E"}},Ei={theme:"classic",...W0(Ti.classic),themePool:[],treeStyle:"cone",modelSnow:!1,particles:Ro?16e3:26e3,height:10,width:4,layers:6,spiralTurns:6,ornaments:Ro?110:160,ornamentSize:1,giftRatio:.2,showRibbon:!0,ribbonStyle:"light",flowerDeco:"none",flowerCount:22,flowerSize:1,showStar:!0,topper:"star",topperSize:1,topperSpin:"sway",showBaseRing:!0,scatterShape:"nebula",scatterText:"",morphStyle:"swirl",scatterRange:1,morphSpeed:1,bloom:.9,twinkle:.7,particleSize:1,snow:Ro?900:1600,snowSpeed:1,autoRotate:.25,quality:Ro?"medium":"high",showStarfield:!0,photoSize:1,frameStyle:"polaroid",showCaptions:!0,photoCount:12,showText:!0,title:"Merry Christmas",subtitle:"\u613F\u4F60\u88AB\u6E29\u67D4\u4E0E\u661F\u5149\u73AF\u7ED5",font:"great-vibes",textPos:"top",showPreview:!0,sensitivity:1,handRotate:1,waveSpin:1,gFist:"tree",gOpen:"scatter",gPinch:"focus",gVictory:"next",gPoint:"flip",gThumb:"theme",intro:"comet",introSpeed:1,titleAnim:!0,showAurora:!1,auroraColor:"#38f2b0",introCode:!0,introCamera:"auto",introSfx:!0,sfxVolume:.8,giftEnabled:!0,exportGestures:!0,selfPhotos:"",passcode:"",passHint:"",wmOn:!0,wmName:"\u767D\u6E7E",wmXhs:!0,wmDy:!0,wmPos:"tl",giftTaps:3,giftColor:"#c8102e",giftRibbon:"#ffd36b",toName:"",fromName:"",message:"",letterStyle:"envelope",letterTitle:"\u5723\u8BDE\u5FEB\u4E50",letterButton:"\u6536\u4E0B\u8FD9\u4EFD\u5FC3\u610F",baseGifts:!0,baseGiftCount:7,basePlatform:!0,giftPattern:"stars",giftShape:"cube",counterOn:!1,counterLabel:"\u6211\u4EEC\u5728\u4E00\u8D77\u5DF2\u7ECF",counterDate:"",counterTime:"",counterStyle:"full",counterUnit:"\u5929",eggStar:!0,eggStarText:"",eggBells:!0,eggNotes:!1,notes:[],eggWish:!0,eggWishReply:"",eggFortune:!0,fortunes:"",eggHearts:!0,eggCoupon:!1,eggTone:"love",eggFunny:!1,couponTitle:"",coupons:"",eggScratch:!1,scratchTitle:"\u5723\u8BDE\u522E\u522E\u4E50",scratchText:"",scratchTip:"\u622A\u56FE\u53D1\u7ED9 ta \u5151\u5956\u5427 \u{1F4F8}",eggQuiz:!1,quiz:[],quizGate:!1,quizReward:"",eggWords:!1,words:"",wordsDensity:1,eggShake:!1,shakeText:"\u5723\u8BDE\u5FEB\u4E50\uFF01\u793C\u7269\u96E8\u6765\u5566 \u{1F381}",unlockOn:!1,unlockDate:"",unlockTime:"00:00",unlockText:"\u5723\u8BDE\u793C\u7269\u8FD8\u5728\u8DEF\u4E0A\uFF0C\u5230\u65F6\u95F4\u624D\u80FD\u62C6\u5F00\u54E6",musicOn:!1,musicVolume:.5,musicSource:"builtin"};function W0(r){let{name:t,...e}=r;return e}var Mh={star:"\u661F\u661F",sparkle:"\u95EA\u661F",heart:"\u7231\u5FC3",snowflake:"\u96EA\u82B1",moon:"\u6708\u4EAE",crown:"\u7687\u51A0",bell:"\u94C3\u94DB",bow:"\u8774\u8776\u7ED3",gem:"\u94BB\u77F3"},Yr={love:{name:"\u604B\u4EBA",couponTitle:"\u604B\u7231\u5151\u6362\u5238",pop:"\u2665",coupons:["\u62B1\u62B1\u5238","\u4EB2\u4EB2\u5238","\u966A\u4F60\u770B\u7535\u5F71\u5238","\u8BF7\u4F60\u5403\u5927\u9910\u5238","\u4E0D\u8BB8\u751F\u6C14\u5238","\u542C\u4F60\u7684\u5238","\u65E9\u9910\u9001\u5230\u5E8A\u8FB9\u5238","\u539F\u8C05\u6211\u4E00\u6B21\u5238","\u966A\u4F60\u901B\u8857\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u548C ta \u7684\u6BCF\u4E00\u5929\u90FD\u95EA\u95EA\u53D1\u5149 \u2728","\u4ECA\u5E74\u4E5F\u4F1A\u88AB ta \u504F\u7231","\u4E00\u8D77\u5403\u5F88\u591A\u5F88\u591A\u987F\u597D\u5403\u7684","\u60F3\u53BB\u7684\u5730\u65B9\uFF0C\u90FD\u6709\u4EBA\u966A","\u5435\u67B6\u4E0D\u8FC7\u591C\uFF0C\u62E5\u62B1\u4E0D\u6253\u70CA","\u5C81\u5C81\u5E74\u5E74\uFF0C\u671D\u671D\u66AE\u66AE","\u4F60\u7684\u624B\uFF0C\u4ECA\u5E74\u4E5F\u6709\u4EBA\u7275","\u7231\u4F60\u7684\u4EBA\u4E00\u76F4\u5728\u8EAB\u8FB9","\u4E00\u8D77\u770B\u4E0B\u4E00\u573A\u521D\u96EA \u2744\uFE0F","\u4F59\u751F\u8BF7\u591A\u6307\u6559"],funnyFortunes:["\u4ECA\u5E74\u7684\u996D ta \u4E70\u5355 \u{1F4B0}","\u5435\u67B6\u5FC5\u8D62\u7B7E\uFF08\u9650\u4E00\u6B21\uFF09","ta \u4ECA\u5E74\u4F1A\u53D8\u5F97\u66F4\u7C98\u4F60","\u94B1\u5305\u5F52\u4F60\u7BA1\uFF0Cta \u53EA\u7BA1\u7231\u4F60","\u6E38\u620F\u53EF\u4EE5\u6253\uFF0C\u4F46\u8981\u5148\u54C4\u4F60","\u4ECA\u5E74\u80D6\u4E86\u4E5F\u662F ta \u5582\u7684","\u6492\u5A07\u6210\u529F\u7387 100%","\u606D\u559C\u83B7\u5F97\u7EC8\u8EAB\u996D\u7968\u4E00\u5F20"],stamps:["\u5929\u751F\u4E00\u5BF9","\u60C5\u6BD4\u91D1\u575A","\u4E0A\u4E0A\u7B7E","\u6069\u7231\u7B7E","\u5927\u5409"],wishes:["\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}","\u4F60\u8BB8\u7684\u613F\uFF0C\u6211\u6765\u5E2E\u4F60\u5B9E\u73B0","\u613F\u671B\u6536\u5230\uFF0C\u4F59\u751F\u90FD\u966A\u4F60","\u6709\u6211\u5728\uFF0C\u613F\u671B\u90FD\u4F1A\u6210\u771F \u2661"],funnyWishes:["\u613F\u671B\u5DF2\u6536\u5230\uFF0C\u5956\u52B1\u4F60\u4E00\u4E2A\u4EB2\u4EB2","\u8BB8\u613F\u53EF\u4EE5\uFF0C\u5148\u53EB\u58F0\u8001\u516C/\u8001\u5A46\u542C\u542C","\u6536\u5230\uFF01\u4F46\u5148\u628A\u6211\u54C4\u5F00\u5FC3\u4E86\u518D\u8BF4"],starTexts:["\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728","\u4ECA\u5E74\u6700\u597D\u7684\u793C\u7269\uFF0C\u662F\u9047\u89C1\u4F60","\u60F3\u548C\u4F60\u8FC7\u5F88\u591A\u5F88\u591A\u4E2A\u5723\u8BDE\u8282","\u4F60\u7B11\u8D77\u6765\uFF0C\u6BD4\u661F\u661F\u8FD8\u597D\u770B"],notes:["\u7B2C\u4E00\u6B21\u89C1\u4F60\uFF0C\u6211\u5C31\u60F3\u597D\u4E86\u8981\u548C\u4F60\u8FC7\u5723\u8BDE","\u8C22\u8C22\u4F60\u51FA\u73B0\u5728\u6211\u7684\u751F\u6D3B\u91CC\uFF0C\u4EE5\u540E\u7684\u8DEF\u4E00\u8D77\u8D70","\u4E0D\u7BA1\u591A\u5FD9\uFF0C\u8BB0\u5F97\u4F60\u662F\u6211\u6700\u91CD\u8981\u7684\u4EBA","\u4E0B\u4E00\u4E2A\u51AC\u5929\uFF0C\u4E5F\u8981\u7275\u7740\u4F60\u7684\u624B","\u4F60\u4E0D\u7528\u5F88\u5389\u5BB3\uFF0C\u6709\u6211\u5BA0\u7740\u5C31\u597D"],funnyLetters:["\u606D\u559C\u4F60\u627E\u5230\u4E86\u9690\u85CF\u7684\u79D8\u5BC6\uFF1A\u6211\u8D85\u7231\u4F60\uFF0C\u5C31\u8FD9\u6837","\u4F60\u662F\u732A\uFF0C\u4F46\u662F\u662F\u6211\u7684\u732A \u{1F437}","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u4ECA\u5929\u4F60\u6700\u597D\u770B\uFF08\u6BCF\u5929\u90FD\u662F\uFF09"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u4E2A\u5927\u5927\u7684\u62E5\u62B1 \u{1F917}",quizPrize:"\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF0C\u5956\u52B1\u4E00\u4E2A\u4EB2\u4EB2 \u{1F618}",words:["\u5723\u8BDE\u5FEB\u4E50","\u60F3\u4F60\u4E86","\u4F60\u6700\u53EF\u7231","\u6C38\u8FDC\u7231\u4F60","\u65B0\u5E74\u5FEB\u4E50","\u6BD4\u5FC3 \u2661","\u6709\u4F60\u771F\u597D","\u62B1\u62B1","\u5E73\u5B89\u559C\u4E50","\u4E00\u76F4\u5728","Merry Christmas","\u4F60\u662F\u793C\u7269"],funnyCoupons:["\u6253\u6E38\u620F\u4E0D\u8BB8\u50AC\u5238","\u5269\u4E0B\u7684\u996D\u6211\u5403\u5238","\u5435\u67B6\u5148\u8BA4\u9519\u5238","\u67E5\u624B\u673A\u514D\u68C0\u5238","\u5916\u5356\u4F60\u70B9\u6211\u4ED8\u5238","\u7761\u61D2\u89C9\u4E0D\u53EB\u9192\u5238","\u5E2E\u4F60\u6324\u75D8\u75D8\u5238","\u966A\u4F60\u71AC\u591C\u8FFD\u5267\u5238"],funnyWords:["\u4F60\u662F\u732A \u{1F437}","\u672C\u5B9D\u5B9D\u997F\u4E86","\u4E0D\u8BB8\u770B\u522B\u4EBA","\u518D\u51F6\u6211\u5C31\u54ED","\u4F60\u6B20\u6211\u4E00\u4E2A\u4EB2\u4EB2","\u6211\u7684\u4EBA \u76D6\u7AE0 \u2705","\u4ECA\u5929\u4E5F\u60F3\u4F60\u4E00\u767E\u904D","\u7B28\u86CB\uFF0C\u5723\u8BDE\u5FEB\u4E50"]},friend:{name:"\u5144\u5F1F",couponTitle:"\u5144\u5F1F\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u8BF7\u4F60\u559D\u5976\u8336\u5238","\u706B\u9505\u6211\u4E70\u5355\u5238","\u5F00\u9ED1\u5E26\u98DE\u5238","\u6DF1\u591C\u966A\u804A\u5238","\u5E2E\u4F60\u6321\u9152\u5238","\u4EE3\u53D6\u5FEB\u9012\u5238","\u65E0\u6761\u4EF6\u7AD9\u4F60\u8FD9\u8FB9\u5238","\u8BF4\u8D70\u5C31\u8D70\u65C5\u884C\u5238","\u501F\u4F60\u80A9\u8180\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u65B0\u7684\u4E00\u5E74\uFF0C\u5144\u5F1F\u53D1\u5927\u8D22 \u{1F4B0}","\u60F3\u53BB\u7684\u5730\u65B9\uFF0C\u8BF4\u8D70\u5C31\u8D70","\u4E07\u4E8B\u987A\u610F\uFF0C\u4E8B\u4E1A\u9AD8\u5347","\u8EAB\u4F53\u500D\u68D2\uFF0C\u5403\u561B\u561B\u9999","\u597D\u8FD0\u5E38\u5728\uFF0C\u70E6\u607C\u8D70\u5F00","\u5144\u5F1F\u4E00\u573A\uFF0C\u4E00\u8DEF\u540C\u884C","\u4ECA\u5E74\u6240\u6709\u7684\u5C40\u90FD\u6709\u4F60","\u8003\u7684\u5168\u8FC7\uFF0C\u5E72\u7684\u5168\u6210","\u5347\u804C\u52A0\u85AA\uFF0C\u5E73\u6B65\u9752\u4E91","\u6C38\u8FDC\u5E74\u8F7B\uFF0C\u6C38\u8FDC\u70ED\u6CEA\u76C8\u7736"],funnyFortunes:["\u4ECA\u5E74\u7EC8\u4E8E\u8131\u5355\u4E86\uFF08\u5927\u6982\uFF09","\u6E38\u620F\u8FDE\u80DC\uFF0C\u4E0D\u518D\u5F53\u6DF7\u5B50","\u5934\u53D1\u4FDD\u4F4F\u4E86 \u{1F468}\u200D\u{1F9B2}","\u4ECA\u5E74\u8BF7\u5BA2\u7684\u90FD\u662F\u4F60","\u9152\u91CF +1\uFF0C\u725B\u76AE +10","\u8FD0\u6C14\u597D\u5230\u53EF\u4EE5\u53BB\u4E70\u5F69\u7968","\u4ECA\u5E74\u4E0D\u80CC\u9505\uFF08\u9664\u975E\u4F60\u771F\u83DC\uFF09","\u53EB\u58F0\u7238\u7238\uFF0C\u4FDD\u4F60\u4E00\u5E74\u987A"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u53D1\u8D22\u7B7E","\u5144\u5F1F\u7B7E","\u987A\u98CE\u987A\u6C34"],wishes:["\u5144\u5F1F\u7684\u613F\u671B\uFF0C\u6211\u5E2E\u4F60\u625B","\u613F\u671B\u6536\u5230\uFF0C\u795D\u4F60\u5FC3\u60F3\u4E8B\u6210","\u51B2\uFF01\u4F60\u7684\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0","\u6709\u5144\u5F1F\u5728\uFF0C\u6CA1\u6709\u8FC7\u4E0D\u53BB\u7684\u574E"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u8BB0\u5F97\u8BF7\u6211\u5403\u996D","\u8BB8\u613F\u53EF\u4EE5\uFF0C\u5148\u53EB\u58F0\u7238\u7238","\u5929\u4E0A\u7684\u661F\u661F\u8BF4\uFF1A\u5148\u628A\u6B20\u6211\u7684\u94B1\u8FD8\u4E86"],starTexts:["\u5144\u5F1F\uFF0C\u8BA4\u8BC6\u4F60\u662F\u6211\u7684\u798F\u6C14","\u8FD9\u4E48\u591A\u5E74\uFF0C\u6709\u4F60\u771F\u597D","\u4E0D\u7BA1\u8D70\u591A\u8FDC\uFF0C\u5144\u5F1F\u6C38\u8FDC\u5728","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E00\u8D77\u53D8\u5F97\u66F4\u597D"],notes:["\u8FD9\u4E9B\u5E74\u4E00\u8D77\u71AC\u8FC7\u7684\u591C\u3001\u559D\u8FC7\u7684\u9152\uFF0C\u6211\u90FD\u8BB0\u5F97","\u6709\u4E8B\u8BF4\u4E00\u58F0\uFF0C\u5144\u5F1F\u968F\u53EB\u968F\u5230","\u613F\u4F60\u6240\u6709\u7684\u52AA\u529B\u90FD\u6709\u56DE\u62A5\uFF0C\u6240\u6709\u7684\u68A6\u90FD\u80FD\u5B9E\u73B0","\u4E0B\u6B21\u89C1\u9762\uFF0C\u8001\u5730\u65B9\uFF0C\u6211\u8BF7"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u6211\u662F\u4F60\u7239","\u522B\u627E\u4E86\uFF0C\u8FD9\u5C01\u4FE1\u91CC\u6CA1\u6709\u94B1","\u5144\u5F1F\uFF0C\u4ECA\u5E74\u8BB0\u5F97\u8131\u5355\uFF0C\u6211\u7B49\u7740\u5403\u5E2D"],scratchPrize:"\u4E0B\u987F\u996D\u6211\u8BF7\uFF0C\u968F\u4FBF\u70B9 \u{1F356}",quizPrize:"\u4E0D\u6127\u662F\u6211\u5144\u5F1F\uFF0C\u61C2\u6211\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u597D\u5144\u5F1F\u4E00\u8F88\u5B50","\u53CB\u8C0A\u4E07\u5C81","\u65B0\u5E74\u66B4\u5BCC","\u51B2\u51B2\u51B2","\u6C38\u8FDC\u7AD9\u4F60\u8FD9\u8FB9","\u4E0B\u6B21\u706B\u9505\u8D70\u8D77","\u6709\u4F60\u771F\u597D","\u5E73\u5B89\u559C\u4E50","\u5929\u5929\u5F00\u5FC3","Merry Christmas","\u5E72\u676F \u{1F37B}"],funnyCoupons:["\u53EB\u7238\u7238\u514D\u5355\u5238","\u6E38\u620F\u80CC\u9505\u5238","\u9ED1\u5386\u53F2\u4FDD\u5BC6\u5238","\u5E2E\u4F60\u8FFD\u5973\u751F\u5238","\u5206\u624B\u966A\u559D\u5238","\u5439\u725B\u5E2E\u5706\u5238","\u501F\u94B1\u4E0D\u50AC\u5238","\u4E00\u8D77\u6328\u9A82\u5238"],funnyWords:["\u53EB\u7238\u7238","\u513F\u5B50\u5723\u8BDE\u5FEB\u4E50","\u4ECA\u5E74\u8131\u5355\u4E86\u5417","\u522B\u83DC\u4E86\u5144\u5F1F","\u4E0A\u53F7\uFF01","\u4F60\u7684\u5934\u53D1\u8FD8\u597D\u5417","\u6211\u6C38\u8FDC\u662F\u4F60\u7239","\u5BCC\u8D35\u4E86\u522B\u5FD8\u4E86\u6211"]},bestie:{name:"\u59D0\u59B9\xB7\u95FA\u871C",couponTitle:"\u95FA\u871C\u5151\u6362\u5238",pop:"\u2665\u2726",coupons:["\u966A\u4F60\u901B\u8857\u5238","\u4E0B\u5348\u8336\u6211\u8BF7\u5238","\u5E2E\u4F60\u62CD\u7F8E\u7167\u5238","\u6DF1\u591C\u6811\u6D1E\u5238","\u4E00\u8D77\u8FFD\u5267\u5238","\u966A\u4F60\u5410\u69FD\u5238","\u5403\u4E0D\u80D6\u751C\u54C1\u5238","\u5E2E\u4F60\u9009\u8863\u670D\u5238","\u59D0\u59B9\u65C5\u884C\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u59D0\u59B9\u4ECA\u5E74\u7F8E\u7FFB\u5168\u573A \u{1F484}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u94B1\u5305\u9F13\u9F13\uFF0C\u5FEB\u4E50\u591A\u591A","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u60F3\u8981\u7684\u90FD\u4F1A\u62E5\u6709","\u5403\u4E0D\u80D6\uFF0C\u7761\u5F97\u9999","\u4E00\u8D77\u53BB\u770B\u66F4\u5927\u7684\u4E16\u754C","\u597D\u8FD0\u548C\u6843\u82B1\u90FD\u6765\u627E\u4F60","\u6C38\u8FDC\u505A\u81EA\u5DF1\u7684\u5973\u4E3B\u89D2","\u59D0\u59B9\u4E00\u8D77\u53D8\u6210\u5BCC\u5A46"],funnyFortunes:["\u6843\u82B1\u6735\u6735\u5F00\uFF0C\u6E23\u7537\u5168\u8D70\u5F00","\u4ECA\u5E74\u51CF\u80A5\u6210\u529F\uFF08\u660E\u5929\u5F00\u59CB\uFF09","\u66B4\u5BCC\u7B7E\uFF1A\u94B1\u591A\u5230\u82B1\u4E0D\u5B8C","\u7D20\u989C\u4E5F\u662F\u5929\u82B1\u677F","\u5976\u8336\u559D\u4E0D\u80D6\u7B7E","\u4ECA\u5E74\u4E70\u4E70\u4E70\u90FD\u4E0D\u5FC3\u75BC","\u524D\u4EFB\u5168\u90FD\u8FC7\u5F97\u4E0D\u5982\u4F60","\u81EA\u62CD\u5F20\u5F20\u90FD\u662F\u795E\u56FE"],stamps:["\u4E0A\u4E0A\u7B7E","\u6843\u82B1\u7B7E","\u66B4\u5BCC\u7B7E","\u7F8E\u8C8C\u7B7E","\u5927\u5409"],wishes:["\u59D0\u59B9\u7684\u613F\u671B\uFF0C\u5B87\u5B99\u90FD\u542C\u89C1\u4E86 \u2728","\u613F\u671B\u6536\u5230\uFF0C\u4F60\u503C\u5F97\u6240\u6709\u7684\u597D","\u8BB8\u7684\u613F\u90FD\u4F1A\u5B9E\u73B0\uFF0C\u6211\u4FDD\u8BC1","\u59D0\u59B9\u966A\u4F60\u4E00\u8D77\u7B49\u5B83\u6210\u771F"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u66B4\u5BCC\u4E86\u5E26\u6211\u4E00\u4E2A","\u613F\u671B\u5DF2\u63A5\u6536\uFF0C\u6E23\u7537\u5DF2\u62C9\u9ED1","\u5B9E\u73B0\u4E86\u8BB0\u5F97\u8BF7\u6211\u559D\u5976\u8336"],starTexts:["\u59D0\u59B9\uFF0C\u9047\u89C1\u4F60\u771F\u597D \u2661","\u4F60\u6C38\u8FDC\u662F\u6211\u6700\u60F3\u5206\u4EAB\u4E00\u5207\u7684\u4EBA","\u6709\u4F60\u5728\uFF0C\u4EC0\u4E48\u90FD\u4E0D\u6015","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u4EEC\u90FD\u8981\u95EA\u95EA\u53D1\u5149"],notes:["\u8C22\u8C22\u4F60\u542C\u6211\u8BF4\u4E86\u90A3\u4E48\u591A\u5E9F\u8BDD\uFF0C\u8FD8\u966A\u6211\u54ED\u966A\u6211\u7B11","\u4E0D\u7BA1\u53D1\u751F\u4EC0\u4E48\uFF0C\u6211\u90FD\u7AD9\u4F60\u8FD9\u8FB9","\u613F\u4F60\u88AB\u8FD9\u4E2A\u4E16\u754C\u6E29\u67D4\u4EE5\u5F85","\u7B49\u6211\u4EEC\u90FD\u53D8\u6210\u5BCC\u5A46\uFF0C\u4E00\u8D77\u53BB\u73AF\u6E38\u4E16\u754C"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u4F60\u7684\u4E11\u7167\u6211\u8FD8\u5B58\u7740 \u{1F4F8}","\u7537\u4EBA\u4F1A\u53D8\u5FC3\uFF0C\u59D0\u59B9\u4E0D\u4F1A","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u4F60\u662F\u6211\u89C1\u8FC7\u6700\u53EF\u7231\u7684\u7B28\u86CB"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u676F\u5976\u8336 + \u4E00\u6B21\u901B\u8857 \u{1F9CB}",quizPrize:"\u4E0D\u6127\u662F\u6211\u7684\u597D\u59D0\u59B9\uFF0C\u6700\u61C2\u6211\u4E86 \u2661",words:["\u5723\u8BDE\u5FEB\u4E50","\u59D0\u59B9\u4E00\u751F\u63A8","\u6C38\u8FDC\u7F8E\u4E3D","\u65B0\u5E74\u66B4\u5BCC","\u6700\u7231\u4F60\u4E86\u5B9D","\u8D34\u8D34","\u4F60\u6700\u597D\u770B","\u6709\u4F60\u771F\u597D","\u5C81\u5C81\u5E73\u5B89","\u4E00\u8D77\u53D8\u8001","Merry Christmas","\u5E72\u676F \u{1F942}"],funnyCoupons:["\u4E11\u7167\u6C38\u4E0D\u5916\u4F20\u5238","\u4E00\u8D77\u9A82\u6E23\u7537\u5238","\u5E2E\u4F60P\u56FE\u5238","\u51CF\u80A5\u76D1\u7763\uFF08\u968F\u65F6\u4F5C\u5E9F\uFF09\u5238","\u5E2E\u4F60\u8003\u5BDF\u7537\u670B\u53CB\u5238","\u5976\u8336\u7B2C\u4E8C\u676F\u534A\u4EF7\u5238","\u5E2E\u4F60\u56DE\u524D\u4EFB\u6D88\u606F\uFF08\u4E0D\u56DE\uFF09\u5238","\u516B\u5366\u4F18\u5148\u542C\u5238"],funnyWords:["\u5BCC\u5A46\u59D0\u59B9","\u4ECA\u5929\u4E5F\u7F8E\u7FFB\u4E86","\u6E23\u7537\u9000\u6563","\u59D0\u59B9\u4F60\u80D6\u4E86\uFF08\u5047\u7684\uFF09","\u66B4\u5BCC\u66B4\u7F8E","\u4F60\u7684\u4E11\u7167\u6211\u8FD8\u7559\u7740","\u7537\u4EBA\u54EA\u6709\u59D0\u59B9\u9999","\u4E00\u8D77\u5F53\u5BCC\u5A46"]},classmate:{name:"\u540C\u5B66",couponTitle:"\u540C\u5B66\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u6284\u4F5C\u4E1A\u5238","\u5360\u5EA7\u5238","\u501F\u7B14\u8BB0\u5238","\u5E2E\u4F60\u5E26\u996D\u5238","\u8003\u524D\u5212\u91CD\u70B9\u5238","\u4E00\u8D77\u81EA\u4E60\u5238","\u4EE3\u7B7E\u5230\uFF08\u5047\u7684\uFF09\u5238","\u8BF7\u4F60\u559D\u5976\u8336\u5238","\u6BD5\u4E1A\u65C5\u884C\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u9022\u8003\u5FC5\u8FC7\uFF0C\u95E8\u95E8\u9AD8\u5206 \u{1F4DA}","\u5B66\u4E1A\u6709\u6210\uFF0C\u524D\u7A0B\u4F3C\u9526","\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u60F3\u53BB\u7684\u5B66\u6821\uFF0C\u90FD\u80FD\u8003\u4E0A","\u4F5C\u4E1A\u5C11\u4E00\u70B9\uFF0C\u5FEB\u4E50\u591A\u4E00\u70B9","\u65E9\u516B\u4E0D\u8FDF\u5230\uFF0C\u671F\u672B\u4E0D\u71AC\u591C","\u540C\u684C\u6C38\u8FDC\u662F\u597D\u670B\u53CB","\u68A6\u60F3\u6210\u771F\uFF0C\u91D1\u699C\u9898\u540D","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4E00\u8D77\u5954\u5411\u66F4\u597D\u7684\u672A\u6765"],funnyFortunes:["\u8003\u7684\u5168\u4F1A\uFF0C\u8499\u7684\u5168\u5BF9","\u8001\u5E08\u70B9\u540D\u6C38\u8FDC\u70B9\u4E0D\u5230\u4F60","\u671F\u672B\u5468\u4E0D\u6302\u79D1\u7B7E","\u5C0F\u7EC4\u4F5C\u4E1A\u9047\u5230\u5927\u795E","\u65E9\u516B\u6709\u4EBA\u5E2E\u4F60\u5360\u5EA7","\u98DF\u5802\u4ECA\u5929\u6709\u4F60\u7231\u5403\u7684","\u8BBA\u6587\u4E00\u7A3F\u5C31\u8FC7\u7B7E","\u4E0A\u8BFE\u7761\u89C9\u8001\u5E08\u770B\u4E0D\u89C1"],stamps:["\u4E0A\u4E0A\u7B7E","\u5B66\u9738\u7B7E","\u9AD8\u5206\u7B7E","\u4E0D\u6302\u79D1","\u5927\u5409"],wishes:["\u613F\u671B\u6536\u5230\uFF0C\u9022\u8003\u5FC5\u8FC7\uFF01","\u4F60\u7684\u52AA\u529B\uFF0C\u661F\u661F\u90FD\u770B\u89C1\u4E86","\u613F\u4F60\u524D\u7A0B\u4F3C\u9526\uFF0C\u68A6\u60F3\u6210\u771F","\u4E00\u8D77\u52A0\u6CB9\uFF0C\u613F\u671B\u90FD\u4F1A\u5B9E\u73B0"],funnyWishes:["\u613F\u671B\u6536\u5230\uFF0C\u4F46\u4F5C\u4E1A\u8FD8\u662F\u8981\u5199\u7684","\u8001\u5929\u8BF4\uFF1A\u5148\u628A\u65E9\u516B\u8D77\u6765\u518D\u8BF4","\u613F\u671B\u5DF2\u63D0\u4EA4\uFF0C\u7B49\u5F85\u8001\u5E08\u6279\u6539"],starTexts:["\u540C\u5B66\u4E00\u573A\uFF0C\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60","\u8C22\u8C22\u4F60\u4E00\u8DEF\u7684\u966A\u4F34\u548C\u5E2E\u5FD9","\u613F\u4F60\u524D\u7A0B\u4F3C\u9526\uFF0C\u68A6\u60F3\u6210\u771F","\u4E0D\u7BA1\u4EE5\u540E\u53BB\u54EA\uFF0C\u90FD\u8981\u5E38\u8054\u7CFB"],notes:["\u4E00\u8D77\u4E0A\u8FC7\u7684\u8BFE\u3001\u71AC\u8FC7\u7684\u591C\u3001\u5403\u8FC7\u7684\u98DF\u5802\uFF0C\u90FD\u662F\u6700\u597D\u7684\u56DE\u5FC6","\u8003\u8BD5\u52A0\u6CB9\uFF0C\u4F60\u4E00\u5B9A\u53EF\u4EE5\u7684","\u613F\u4F60\u8003\u4E0A\u60F3\u53BB\u7684\u5B66\u6821\uFF0C\u89C1\u5230\u66F4\u5927\u7684\u4E16\u754C","\u4EE5\u540E\u7684\u65E5\u5B50\uFF0C\u4E5F\u8BF7\u591A\u591A\u5173\u7167"],funnyLetters:["\u606D\u559C\u4F60\u53D1\u73B0\u4E86\u79D8\u5BC6\uFF1A\u4F5C\u4E1A\u501F\u6211\u6284\u4E00\u4E0B","\u8001\u5E08\u8BF4\uFF1A\u8FD9\u5C01\u4FE1\u4E0D\u7B97\u5E73\u65F6\u5206","\u5077\u5077\u544A\u8BC9\u4F60\uFF1A\u671F\u672B\u4E0D\u4F1A\u6302\u7684\uFF08\u5927\u6982\uFF09"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u676F\u5976\u8336\uFF0C\u8003\u8BD5\u52A0\u6CB9 \u{1F9CB}",quizPrize:"\u5B66\u9738\u5C31\u662F\u4F60\uFF0C\u5956\u52B1\u4E00\u676F\u5976\u8336\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u9022\u8003\u5FC5\u8FC7","\u53CB\u8C0A\u957F\u5B58","\u524D\u7A0B\u4F3C\u9526","\u65B0\u5E74\u5FEB\u4E50","\u5B66\u4E1A\u6709\u6210","\u5929\u5929\u5F00\u5FC3","\u4E0D\u6302\u79D1","\u5E73\u5B89\u559C\u4E50","\u9AD8\u5206\u98D8\u8FC7","Merry Christmas","\u4E00\u8D77\u52A0\u6CB9"],funnyCoupons:["\u4E0A\u8BFE\u53EB\u9192\u5238","\u8001\u5E08\u70B9\u540D\u66FF\u4F60\u7B54\u5230\u5238","\u4F5C\u4E1A\u501F\u4F60\u6284\uFF08\u4E0D\u4FDD\u5BF9\uFF09\u5238","\u65E9\u516B\u5E2E\u4F60\u5360\u5EA7\u5238","\u5C0F\u7EC4\u4F5C\u4E1A\u6211\u8EBA\u5238","\u8003\u8BD5\u4F20\u7EB8\u6761\uFF08\u4E0D\u884C\uFF09\u5238","\u98DF\u5802\u63D2\u961F\u5238","\u671F\u672B\u4E00\u8D77\u54ED\u5238"],funnyWords:["\u4F5C\u4E1A\u5199\u5B8C\u4E86\u5417","\u65E9\u516B\u51B2\u51B2\u51B2","\u522B\u6302\u79D1","\u8001\u5E08\u6765\u4E86\uFF01","\u671F\u672B\u52A0\u6CB9\u9E2D","\u5B66\u9738\u5E26\u5E26\u6211","\u4ECA\u5929\u53C8\u8FDF\u5230\u4E86\u5427","\u8003\u7684\u5168\u4F1A \u8499\u7684\u5168\u5BF9"]},family:{name:"\u5BB6\u4EBA",couponTitle:"\u5B5D\u5FC3\u5151\u6362\u5238",pop:"\u2726\u2665",coupons:["\u966A\u60A8\u6563\u6B65\u5238","\u6D17\u7897\u5168\u5305\u5238","\u6376\u80CC\u6309\u6469\u5238","\u505A\u4E00\u987F\u996D\u5238","\u966A\u60A8\u804A\u5929\u4E00\u5C0F\u65F6\u5238","\u5E26\u60A8\u53BB\u65C5\u884C\u5238","\u542C\u60A8\u5520\u53E8\u5238","\u65E9\u70B9\u56DE\u5BB6\u5238","\u5E2E\u60A8\u62CD\u7167\u5238","\u968F\u53EB\u968F\u5230\u5238"],fortunes:["\u8EAB\u4F53\u5065\u5EB7\uFF0C\u5E73\u5B89\u559C\u4E50","\u5BB6\u548C\u4E07\u4E8B\u5174","\u798F\u5982\u4E1C\u6D77\uFF0C\u5BFF\u6BD4\u5357\u5C71","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E07\u4E8B\u5982\u610F","\u7B11\u53E3\u5E38\u5F00\uFF0C\u597D\u8FD0\u5E38\u5728","\u4E00\u5BB6\u4EBA\u6574\u6574\u9F50\u9F50","\u5403\u5F97\u9999\uFF0C\u7761\u5F97\u597D","\u5C81\u5C81\u5E73\u5B89\uFF0C\u5E74\u5E74\u6709\u4F59","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u798F\u6C14\u6EE1\u6EE1","\u5E78\u798F\u5B89\u5EB7\uFF0C\u9616\u5BB6\u56E2\u5706"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u798F\u7B7E","\u5E73\u5B89\u7B7E","\u5409\u7965\u5982\u610F"],wishes:["\u613F\u671B\u6536\u5230\uFF0C\u795D\u60A8\u8EAB\u4F53\u5065\u5EB7","\u60A8\u7684\u5FC3\u613F\uFF0C\u6211\u4EEC\u4E00\u8D77\u5B9E\u73B0","\u613F\u5BB6\u91CC\u5E73\u5E73\u5B89\u5B89\uFF0C\u5C81\u5C81\u56E2\u5706","\u8C22\u8C22\u60A8\uFF0C\u613F\u671B\u4E00\u5B9A\u4F1A\u6210\u771F"],starTexts:["\u8C22\u8C22\u4F60\u4EEC\u4E00\u76F4\u4EE5\u6765\u7684\u7167\u987E","\u613F\u4F60\u4EEC\u8EAB\u4F53\u5065\u5EB7\uFF0C\u5E73\u5B89\u559C\u4E50","\u5BB6\u6C38\u8FDC\u662F\u6700\u6E29\u6696\u7684\u5730\u65B9","\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u4F1A\u591A\u966A\u966A\u4F60\u4EEC"],notes:["\u5C0F\u65F6\u5019\u4F60\u4EEC\u966A\u6211\u957F\u5927\uFF0C\u73B0\u5728\u6362\u6211\u966A\u4F60\u4EEC\u53D8\u8001","\u4E0D\u7BA1\u8D70\u591A\u8FDC\uFF0C\u5BB6\u91CC\u6C38\u8FDC\u662F\u6211\u6700\u60F3\u56DE\u7684\u5730\u65B9","\u8981\u597D\u597D\u7167\u987E\u81EA\u5DF1\uFF0C\u6309\u65F6\u5403\u996D\uFF0C\u65E9\u70B9\u4F11\u606F","\u6211\u7231\u4F60\u4EEC\uFF0C\u53EA\u662F\u5E73\u65F6\u4E0D\u597D\u610F\u601D\u8BF4"],scratchPrize:"\u5956\u52B1\u4E00\u6B21\u5168\u5BB6\u51FA\u6E38 \u{1F9F3}",quizPrize:"\u4F60\u4EEC\u6700\u61C2\u6211\u4E86\uFF0C\u7231\u4F60\u4EEC \u2661",words:["\u5723\u8BDE\u5FEB\u4E50","\u8EAB\u4F53\u5065\u5EB7","\u5E73\u5B89\u559C\u4E50","\u6C38\u8FDC\u7231\u4F60\u4EEC","\u65B0\u5E74\u5FEB\u4E50","\u8F9B\u82E6\u5566","\u4E07\u4E8B\u5982\u610F","\u7B11\u53E3\u5E38\u5F00","\u5BB6\u548C\u4E07\u4E8B\u5174","\u6709\u4F60\u4EEC\u771F\u597D","Merry Christmas","\u5C81\u5C81\u5E73\u5B89"]},general:{name:"\u901A\u7528",couponTitle:"\u4E13\u5C5E\u5151\u6362\u5238",pop:"\u2726\u2605",coupons:["\u8BF7\u4F60\u5403\u996D\u5238","\u5976\u8336\u4E00\u676F\u5238","\u5E2E\u5FD9\u4E00\u6B21\u5238","\u966A\u4F60\u804A\u5929\u5238","\u4E00\u8D77\u770B\u7535\u5F71\u5238","\u8BB8\u613F\u4E00\u6B21\u5238","\u597D\u8FD0\u52A0\u500D\u5238","\u5F00\u5FC3\u4E00\u6574\u5929\u5238","\u968F\u53EB\u968F\u5230\u5238","\u60CA\u559C\u4E00\u4EFD\u5238"],fortunes:["\u65B0\u7684\u4E00\u5E74\uFF0C\u597D\u8FD0\u5E38\u5728 \u{1F340}","\u6240\u6C42\u7686\u6240\u613F\uFF0C\u6240\u884C\u7686\u5766\u9014","\u4ECA\u5E74\u4F1A\u88AB\u5F88\u591A\u4EBA\u5077\u5077\u559C\u6B22","\u5065\u5EB7\u5E73\u5B89\uFF0C\u559C\u4E50\u5E38\u4F34","\u94B1\u5305\u9F13\u9F13\uFF0C\u70E6\u607C\u7A7A\u7A7A \u{1F4B0}","\u60F3\u89C1\u7684\u4EBA\uFF0C\u90FD\u4F1A\u518D\u89C1","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u6BCF\u5929\u90FD\u6709\u597D\u5403\u7684 \u{1F370}","\u4F1A\u9047\u5230\u5F88\u591A\u6E29\u67D4\u7684\u77AC\u95F4","\u4F60\u503C\u5F97\u4E16\u754C\u4E0A\u6240\u6709\u7684\u597D"],stamps:["\u4E0A\u4E0A\u7B7E","\u5927\u5409","\u4E0A\u5409","\u5409","\u5FC3\u60F3\u4E8B\u6210"],wishes:["\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}","\u613F\u671B\u5DF2\u9001\u8FBE\uFF0C\u9759\u5019\u597D\u8FD0","\u5FC3\u60F3\u4E8B\u6210\uFF0C\u4E07\u4E8B\u80DC\u610F","\u661F\u661F\u6536\u5230\u4E86\u4F60\u7684\u613F\u671B"],starTexts:["\u613F\u4F60\u88AB\u8FD9\u4E2A\u4E16\u754C\u6E29\u67D4\u4EE5\u5F85 \u2728","\u65B0\u7684\u4E00\u5E74\uFF0C\u4E07\u4E8B\u80DC\u610F","\u8C22\u8C22\u4F60\u7684\u51FA\u73B0","\u613F\u4F60\u6240\u6C42\u7686\u5982\u613F"],notes:["\u613F\u4F60\u6BCF\u5929\u90FD\u6709\u597D\u5FC3\u60C5","\u65B0\u7684\u4E00\u5E74\uFF0C\u613F\u4F60\u5E73\u5B89\u559C\u4E50","\u8C22\u8C22\u4F60\uFF0C\u8BA9\u8FD9\u4E00\u5E74\u53D8\u5F97\u66F4\u597D","\u613F\u6240\u6709\u7F8E\u597D\u90FD\u5982\u671F\u800C\u81F3"],scratchPrize:"\u5956\u52B1\u4F60\u4E00\u4EFD\u5C0F\u60CA\u559C \u{1F381}",quizPrize:"\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF01",words:["\u5723\u8BDE\u5FEB\u4E50","\u65B0\u5E74\u5FEB\u4E50","\u5E73\u5B89\u559C\u4E50","\u5929\u5929\u5F00\u5FC3","\u4E07\u4E8B\u80DC\u610F","\u597D\u8FD0\u8FDE\u8FDE","\u5FC3\u60F3\u4E8B\u6210","\u8EAB\u4F53\u5065\u5EB7","\u66B4\u5BCC\u66B4\u7F8E","\u5C81\u5C81\u5E73\u5B89","Merry Christmas","\u4F60\u662F\u6700\u68D2\u7684"]}},pn=r=>{let t=Yr[r.eggTone]||Yr.love;return!r.eggFunny||!t.funnyCoupons?t:{...t,coupons:[...t.funnyCoupons.slice(0,5),...t.coupons.slice(0,5)],words:[...t.funnyWords,...t.words.slice(0,6)],fortunes:[...t.funnyFortunes,...t.fortunes.slice(0,6)],wishes:[...t.funnyWishes,...t.wishes.slice(0,2)],starTexts:[...t.funnyLetters,...t.starTexts.slice(0,2)],notes:[t.funnyLetters[0],...t.notes.slice(0,2),t.funnyLetters[1],...t.notes.slice(2),t.funnyLetters[2]]}},Cy=Yr.love.coupons,Py=Yr.love.words,Iy=Yr.general.fortunes,q0=Object.values(Yr).map(r=>r.couponTitle),op=r=>{let t=String(r.eggWishReply||"").trim();if(t&&t!=="\u4F60\u7684\u613F\u671B\uFF0C\u6211\u90FD\u542C\u89C1\u5566 \u{1F31F}")return t;let e=pn(r).wishes;return e[Math.floor(Math.random()*e.length)]},lp=r=>{let t=String(r.eggStarText||"").trim();if(t&&t!=="\u4F60\u662F\u6211\u5FC3\u91CC\u6700\u4EAE\u7684\u90A3\u9897\u661F \u2728")return t;let e=pn(r).starTexts;return e[Math.floor(Math.random()*e.length)]},cp=r=>{let t=pn(r).notes,e=r.notes||[];return e.length?e.map((n,i)=>n.text&&n.text.trim()?n:{...n,text:t[i%t.length],builtin:!0}):t.slice(0,3).map((n,i)=>({id:"tone"+i,text:n,builtin:!0}))},hp=r=>{let t=String(r.scratchText||"").trim();return t&&t!=="\u5956\u52B1\u4F60\u4E00\u4E2A\u5927\u5927\u7684\u62E5\u62B1 \u{1F917}"?t:pn(r).scratchPrize},up=r=>{let t=String(r.quizReward||"").trim();return t&&t!=="\u4F60\u679C\u7136\u6700\u61C2\u6211\uFF0C\u5956\u52B1\u4E00\u4E2A\u4EB2\u4EB2 \u{1F618}"?t:pn(r).quizPrize},bh=r=>r.couponTitle&&!q0.includes(r.couponTitle)?r.couponTitle:pn(r).couponTitle;var Sh=globalThis.XMAS_ROOT?new URL(globalThis.XMAS_ROOT,location.href):new URL("../",import.meta.url),X0=new URL("vendor/mediapipe/vision_bundle.mjs",Sh).href,j0=new URL("vendor/mediapipe/wasm",Sh).href,Y0=new URL("models/hand_landmarker.task",Sh).href,$0="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs",Z0="https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",K0="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",J0=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]],Po=class{constructor({video:t,overlay:e,onGesture:n,onStatus:i,assets:s}){this.assets=s,this.lastDetect=0,this.video=t,this.overlay=e,this.ctx=e.getContext("2d"),this.onGesture=n,this.onStatus=i||(()=>{}),this.running=!1,this.sensitivity=1,this.stableFrames=5,this.raw=null,this.rawCount=0,this.current=null,this.hand={present:!1,x:.5,y:.5,gesture:null,swipe:null,speed:0},this.trail=[],this.lastSwipe=0,this.lastVideoTime=-1,this.color="#ffd36b"}async start(){if(!this.running){if(this.onStatus("loading","\u6B63\u5728\u52A0\u8F7D\u624B\u52BF\u6A21\u578B\u2026"),!this.landmarker){let t,e,n;this.assets&&({vision:t,fileset:e,models:n}=await this.assets()),t||(t=await import(X0).catch(()=>import($0)),e=await t.FilesetResolver.forVisionTasks(j0).catch(()=>t.FilesetResolver.forVisionTasks(Z0)),n=[{modelAssetPath:Y0},{modelAssetPath:K0}]);let{HandLandmarker:i}=t,s=(l,c)=>i.createFromOptions(e,{baseOptions:l.modelAssetBuffer?{modelAssetBuffer:l.modelAssetBuffer.slice(),delegate:c}:{modelAssetPath:l.modelAssetPath,delegate:c},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),o=n.flatMap(l=>[[l,"GPU"],[l,"CPU"]]),a;for(let[l,c]of o)try{this.landmarker=await s(l,c);break}catch(h){a=h}if(!this.landmarker)throw a||new Error("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25")}this.onStatus("camera","\u6B63\u5728\u6253\u5F00\u6444\u50CF\u5934\u2026"),this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.running=!0,this.onStatus("running","\u624B\u52BF\u5DF2\u5F00\u542F")}}stop(){this.running=!1,this.stream&&this.stream.getTracks().forEach(t=>t.stop()),this.stream=null,this.video.srcObject=null,this.hand.present=!1,this.current=null,this.ctx.clearRect(0,0,this.overlay.width,this.overlay.height),this.onStatus("stopped","\u624B\u52BF\u5DF2\u5173\u95ED")}update(t){if(!this.running||this.video.readyState<2)return this.hand;if(this.video.currentTime===this.lastVideoTime)return this.hand;if(t-this.lastDetect<32)return this.hand;this.lastDetect=t,this.lastVideoTime=this.video.currentTime;let e;try{e=this.landmarker.detectForVideo(this.video,t)}catch{return this.hand}let n=e&&e.landmarks&&e.landmarks[0];if(this.draw(n),!n)return this.hand.present=!1,this.trail.length=0,this.feed(null),this.hand;let i=0,s=0;for(let u of[0,5,9,13,17])i+=n[u].x,s+=n[u].y;i/=5,s/=5;let o=1-i;for(this.hand.present=!0,this.hand.x+=(o-this.hand.x)*.5,this.hand.y+=(s-this.hand.y)*.5,this.hand.tipX=1-n[8].x,this.hand.tipY=n[8].y,this.trail.push({t,x:o,y:s});this.trail.length&&t-this.trail[0].t>250;)this.trail.shift();let a=this.trail[0],l=(t-a.t)/1e3,c=o-a.x,h=s-a.y,d=l>.05?c/l:0;return this.hand.speed=l>.05?Math.hypot(c,h)/l:0,Math.abs(d)>1.3&&Math.abs(c)>.16&&Math.abs(c)>Math.abs(h)*1.4&&t-this.lastSwipe>450&&(this.lastSwipe=t,this.hand.swipe={dir:Math.sign(d),v:d,t},this.trail.length=0),this.hand.speed<1.1&&this.feed(Q0(n,this.sensitivity,this.current)),this.hand.gesture=this.current,this.hand}feed(t){if(t===this.raw?this.rawCount++:(this.raw=t,this.rawCount=1),this.rawCount===this.stableFrames&&t!==this.current){let e=this.current;this.current=t,t&&this.onGesture(t,e)}t===null&&this.rawCount>=this.stableFrames&&(this.current=null)}draw(t){let e=this.overlay,n=this.ctx,i=this.video.videoWidth||640,s=this.video.videoHeight||480;if(e.width!==i&&(e.width=i,e.height=s),n.clearRect(0,0,i,s),!!t){n.lineWidth=3,n.strokeStyle=this.color,n.globalAlpha=.85,n.beginPath();for(let[o,a]of J0)n.moveTo(t[o].x*i,t[o].y*s),n.lineTo(t[a].x*i,t[a].y*s);n.stroke(),n.fillStyle="#fff";for(let o of t)n.beginPath(),n.arc(o.x*i,o.y*s,3.5,0,7),n.fill();n.globalAlpha=1}}},ai=(r,t)=>Math.hypot(r.x-t.x,r.y-t.y,(r.z-t.z)*.5);function Q0(r,t=1,e=null){let n=r[0],i=ai(n,r[9])||.001,s=(g,m)=>ai(r[g],n)>ai(r[m],n)*1.12,o=(g,m)=>ai(r[g],n)<ai(r[m],n)*1.25,a=s(8,6),l=s(12,10),c=s(16,14),h=s(20,18),d=a+l+c+h,u=ai(r[4],r[8])/i,p=(e==="pinch"?.42:.3)*t,f=ai(r[8],n)>ai(r[5],n)*1.1;if(u<p&&f&&(l||c||h||d<=1))return"pinch";if(d>=4)return"open";if(d===0||o(8,5)&&o(12,9)&&o(16,13)&&o(20,17)){let g=ai(r[4],r[5])/i>.6*Math.min(1.2,t),m=r[4].y<r[3].y&&r[3].y<r[2].y&&r[4].y<r[5].y-i*.35;return g&&m?"thumb":"fist"}return a&&l&&!c&&!h?"victory":a&&!l&&!c&&!h?"point":d===3&&e==="open"?"open":null}function dp({scene:r,cfg:t,doAction:e,toast:n,onChange:i=()=>{},assets:s}){let o=u=>document.querySelector(u),a=null,l=null;function c(){return a||(a=new Po({video:o("#video"),overlay:o("#cam-overlay"),assets:s,onGesture:u=>{let p=t["g"+u[0].toUpperCase()+u.slice(1)]||"none",f=Ws[u];o("#cam-label").textContent=`${f.icon} ${f.name}`,p!=="none"&&(e(p),n(`${f.icon} ${f.name} \xB7 ${Co[p].replace(/ \/ .*/,"")}`,{low:!0,ms:1200}))},onStatus:(u,p)=>{o("#cam-label").textContent=p,(u==="loading"||u==="camera")&&n(p,{low:!0,ms:8e3}),i()}}),a)}async function h(u){let p=c();if(p.color=t.textColor,p.sensitivity=t.sensitivity,!(u??!p.running)){p.stop(),o("#cam").classList.add("hidden"),o("#hand-cursor").classList.remove("on"),i();return}if(!window.isSecureContext){n("\u624B\u52BF\u9700\u8981 HTTPS \u624D\u80FD\u4F7F\u7528\u6444\u50CF\u5934",{low:!0,ms:3e3});return}try{o("#cam").classList.toggle("hidden",!t.showPreview),await p.start(),n("\u{1F590} \u624B\u52BF\u5DF2\u5F00\u542F\uFF0C\u5F20\u5F00\u624B\u638C\u8BD5\u8BD5",{low:!0,ms:2200})}catch(g){console.warn(g),o("#cam").classList.add("hidden");let m=g&&(g.name==="NotAllowedError"||g.name==="SecurityError");n(m?"\u6CA1\u6709\u6444\u50CF\u5934\u6743\u9650\uFF0C\u53EF\u4EE5\u5728\u6D4F\u89C8\u5668\u8BBE\u7F6E\u91CC\u5141\u8BB8":"\u624B\u52BF\u542F\u52A8\u5931\u8D25\uFF1A"+(g.message||g.name||g),{low:!0,ms:3500})}i()}function d(u,p){let f=a&&a.running?a.update(u):null,g=o("#hand-cursor");if(!f||!f.present){r.rotTarget*=Math.pow(.05,p),g.classList.remove("on"),a&&a.running&&l!=="none"&&(o("#cam-label").textContent="\u628A\u624B\u653E\u5230\u955C\u5934\u524D",l="none");return}if(l=f.gesture,f.swipe&&r.focusIdx<0&&(t.waveSpin??1)>0){let x=f.swipe;f.swipe=null;let _=t.waveSpin??1,M=Math.min(2.4,Math.abs(x.v))/1.3;r.spinKick(x.dir*M*5.5*_),g.classList.remove("swipe"),g.offsetWidth,g.classList.add("swipe"),o("#cam-label").textContent=x.dir>0?"\u{1F44B} \u5411\u53F3\u7529":"\u{1F44B} \u5411\u5DE6\u7529"}else f.swipe&&(f.swipe=null);let m=f.gesture==="point"||f.gesture==="pinch",v=m?f.tipX:f.x,y=m?f.tipY:f.y;if(g.classList.add("on"),g.classList.toggle("pinch",f.gesture==="pinch"),g.style.transform=`translate(${v*innerWidth}px, ${y*innerHeight}px)`,r.focusIdx<0&&t.handRotate>0){let x=f.x-.5,_=Math.abs(x)<.08?0:(x-Math.sign(x)*.08)/.42;r.rotTarget+=(_*2.2*t.handRotate-r.rotTarget)*Math.min(1,p*5),r.tiltTarget=Math.max(-.25,Math.min(.6,.08+(f.y-.5)*.8*t.handRotate))}else r.rotTarget*=Math.pow(.05,p)}return{toggle:h,update:d,get running(){return!!(a&&a.running)},get controller(){return a}}}function pp(r,t,{onToggle:e,onChange:n,onPointerDown:i,onPick:s,onFocusedTap:o,onLongPress:a}={}){let l=new Map,c=null,h=null,d=0,u=0,p=!1,f=()=>{clearTimeout(u),u=0};t.addEventListener("contextmenu",v=>v.preventDefault()),t.addEventListener("selectstart",v=>v.preventDefault()),t.addEventListener("pointerdown",v=>{if(t.setPointerCapture(v.pointerId),l.set(v.pointerId,{x:v.clientX,y:v.clientY}),l.size===1){if(c={x:v.clientX,y:v.clientY,t:performance.now(),moved:0},p=!1,a){let y=v.clientX,x=v.clientY;u=setTimeout(()=>{u=0,c&&c.moved<12&&(p=!0,a(y,x))},550)}}else f();if(l.size===2){let[y,x]=[...l.values()];h={d:Math.hypot(y.x-x.x,y.y-x.y),zoom:r.zoom},c=null}i&&i(v)}),t.addEventListener("pointermove",v=>{if(!l.has(v.pointerId))return;if(l.set(v.pointerId,{x:v.clientX,y:v.clientY}),l.size===2&&h){let[_,M]=[...l.values()],b=Math.hypot(_.x-M.x,_.y-M.y);r.zoom=Math.max(.45,Math.min(1.9,h.zoom*h.d/b));return}if(!c)return;let y=v.clientX-c.x,x=v.clientY-c.y;c.x=v.clientX,c.y=v.clientY,c.moved+=Math.abs(y)+Math.abs(x),c.moved>12&&f(),!p&&(r.group.rotation.y+=y*.006,r.rotVel=y*.35,r.tiltTarget=Math.max(-.3,Math.min(.75,r.tiltTarget+x*.003)))});let g=v=>{if(l.delete(v.pointerId),f(),p){c=null,l.size===0&&(p=!1);return}l.size<2&&(h=null),c&&l.size===0&&(performance.now()-c.t<350&&c.moved<10&&m(v.clientX,v.clientY),c=null)};t.addEventListener("pointerup",g),t.addEventListener("pointercancel",g),t.addEventListener("wheel",v=>{v.preventDefault(),r.zoom=Math.max(.45,Math.min(1.9,r.zoom*(1+v.deltaY*.0012)))},{passive:!1});function m(v,y){let x=performance.now(),_=v/innerWidth*2-1,M=-(y/innerHeight)*2+1,b=r.pickPhoto(_,M);b>=0?(b===r.focusIdx?o?o(b):r.unfocus():r.focus(b),d=0):r.focusIdx<0&&s&&s(_,M)?d=0:r.focusIdx>=0?(r.unfocus(),d=0):x-d<320?(e&&e(),d=0):d=x,n&&n()}}var tg={comet:["dolly",6.5],grow:["crane",7],countdown:["orbit",6],heart:["dolly",7],trail:["orbit",9.5],fireworks:["swoop",7.5],vortex:["swoop",7],nebula:["dolly",4],ribbon:["crane",8.5]},Ai=null,fp={snow:["Snow",520],sakura:["Sakura",520],rose:["Rose",365],lily:["Lily",99],maple:["Maple",1024]};function eg(){let r=document.getElementById("intro-layer");return r||(r=document.createElement("div"),r.id="intro-layer",document.body.appendChild(r)),r}function Th(){Ai&&Ai.cancel()}function Io(){return!!Ai}function Eh(){let r=document.getElementById("greeting");r&&(r.classList.remove("reveal","reveal-fade"),r.classList.add("pre"))}function wh(r){let t=document.getElementById("greeting");t&&(t.classList.remove("pre","reveal","reveal-fade"),t.offsetWidth,t.classList.add(r.titleAnim?"reveal":"reveal-fade"))}async function mp(r,t,e={}){Ai&&Ai.cancel();let n=t.intro||"comet",i=Math.max(.3,t.introSpeed||1),s=!1,o=new Set,a=eg();a.innerHTML="",a.className="";let l=_=>new Promise(M=>{if(s)return M();let b=setTimeout(()=>{o.delete(b),M()},_/i*1e3);o.add(b),o.add({res:M})}),c={cancel(){if(!s){s=!0;for(let _ of o)_.res?_.res():clearTimeout(_);o.clear()}}};Ai=c,document.querySelectorAll(".intro-code").forEach(_=>_.remove()),r.endIntro(),r.setState("tree"),Zd(t.introSfx!==!1,t.sfxVolume??.8);let h=tg[n],d=!h||t.introCamera==="none"?null:t.introCamera&&t.introCamera!=="auto"?t.introCamera:h[0];r.camShot(d,h?h[1]/i:0),Eh(),r.group.visible=!0;let u=(_,M)=>{let b=document.createElement("div");return b.className="intro-text "+(M||""),b.innerHTML=_,a.appendChild(b),requestAnimationFrame(()=>b.classList.add("in")),b},p=_=>String(_).replace(/[&<>"']/g,M=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[M]),f=null,g=()=>{let _=document.createElement("pre");return _.className="intro-code",_.innerHTML='<div class="ic-tab">merry.js</div><div class="ic-body"></div>',document.body.appendChild(_),requestAnimationFrame(()=>_.classList.add("in")),{el:_,body:_.querySelector(".ic-body"),n:0}},m=_=>p(_).replace(/(\/\/.*)$/,'<i class="c">$1</i>').replace(/(&quot;.*?&quot;)/g,'<i class="s">$1</i>').replace(/\b(const|await|new|for|of)\b/g,'<i class="k">$1</i>').replace(/\.(\w+)\(/g,'.<i class="f">$1</i>('),v=async(_,M=55)=>{if(!f||s)return;let b=document.createElement("div");b.className="ic-line typing",b.innerHTML=`<b>${++f.n}</b><span></span>`,f.body.appendChild(b);let P=b.querySelector("span");for(let w=1;w<=_.length&&!s;w++)P.textContent=_.slice(0,w),await new Promise(F=>setTimeout(F,1e3/M/i));P.innerHTML=m(_),b.classList.remove("typing")},y=async _=>{for(let M of _)await v(M)},x=async(_,M=0)=>{r.release(_/i),await l(_+M)};try{if(n==="none"){wh({...t,titleAnim:!1});return}if(r.beginIntro(n),n==="comet")r.starAppear=0,xh(1.6),await l(.5),si(4.5),setTimeout(()=>!s&&r.starPop(),600/i),await x(4.6,-.6),s||r.sweepRing(),await l(.9);else if(n==="grow")r.starAppear=1,r.starDrop=22,await l(.3),Cn(1.3/i,!1,.35),s||await r.dropStar(1.3/i),si(4.5),s||r.firework(0,r.baseY+r.H+.2+r.group.position.y,0,t.star),await x(4.4,-.5),s||r.sweepRing(),await l(.8);else if(n==="countdown"){r.starAppear=0,r.rotScale=.3,a.className="dim";for(let _ of[3,2,1]){if(s)break;let M=u(String(_),"count");tp(_===1),await l(1),M.classList.add("out"),setTimeout(()=>M.remove(),600)}a.className="",r.rotScale=1,setTimeout(()=>!s&&r.starPop(),900/i),r.release(1.6/i),await l(1.1),s||r.fireworksShow(7,.32/i),await l(1.2)}else if(n==="heart"){r.starAppear=0,r.rotScale=0;let _=t.toName?p(t.toName):"For You",M=u(`<span class="heart-to">${_}</span>`,"heart");Yi(2.5,12,.04),await l(3.4),M.classList.add("out"),r.rotScale=1,si(3.5),setTimeout(()=>!s&&r.starPop(),1800/i),await x(3.2,-.4),setTimeout(()=>M.remove(),800)}else if(fp[n]){r.starAppear=0,r.rotScale=.3;let _=t.toName?t.toName:"\u4F60";t.introCode&&(f=g());let[M,b]=fp[n],P=y([`// \u5723\u8BDE\u5FEB\u4E50 \xB7 \u7ED9${_}`,`const petals = ${M}.bloom(${b});`,"await petals.swirl(around = tree);"]);t.introCamera!=="none"&&r.camShot("petalOrbit",8.8/i),r.petalStorm(n,8.4/i),si(8),await l(2.3),Cn(2.2/i,!1,.4),r.fadeInParticles(2/i),setTimeout(()=>!s&&r.starPop(),4500/i);let w=(async()=>{await P,await y(["await petals.gather().into(tree);",`write("Merry Christmas, ${_}");`])})();await x(5,-.2),s||r.sweepRing(),r.rotScale=1,await w,await l(.4)}else if(n==="trail"){r.starAppear=0,r.rotScale=.35;let _=t.toName?t.toName:"\u4F60";t.introCode&&(f=g());let M=y([`// \u5723\u8BDE\u5FEB\u4E50 \xB7 \u7ED9${_}`,"const tree = new Pine();","const light = gift.open();","await light.spiral(tree);"]);await l(.6),s||await r.lightTrail(3.4/i,t.ribbon||t.star),await M,s||r.fadeInParticles(.9/i);let b=y(["const dust = light.scatter();","await tree.growFrom(dust);"]);await l(.5),setTimeout(()=>!s&&r.starPop(),3300/i),si(4),await x(3.8,-.3),await b,s||r.sweepRing(),r.rotScale=1,await y(["tree.top = new Star();",`write("Merry Christmas, ${_}");`]),await l(.4)}else if(n==="fireworks"){r.starAppear=0,r.rotScale=.25,a.className="dim";let _=r.burstCenters(),M=["#ff5a7a","#ffd36b","#7fd8ff","#b48cff","#9dff9a"],b=!0;for(let P=0;P<_.length&&!s;P++)r.rocket(_[P],M[P%M.length],.85/i).then(()=>{b&&!s&&(b=!1,r.fadeInParticles(1.6/i))}),await l(.42);if(await l(1),a.className="",r.rotScale=1,await x(3,-.6),!s){let P=new r.star.position.constructor(0,r.baseY+r.H+.5,0);await r.rocket(P.clone().setY(P.y+1.5),t.star,.7/i),r.starPop(),r.sweepRing(),r.fireworksShow(4,.25/i)}await l(.8)}else if(n==="vortex"){r.starAppear=0,r.rotScale=.6,xh(2.6/i);let _=r.tween(2.6/i,M=>{r.rotScale=.6+7*M*M});await l(2.2),r.bloomKick=.9,Cn(2,!0,.4),si(3.5),setTimeout(()=>!s&&r.starPop(),2600/i),r.release(3.4/i),await _,r.tween(2.4/i,M=>{r.rotScale=7.6-6.6*(1-Math.pow(1-M,3))}),await l(3),s||(r.sweepRing(),r.firework(0,r.baseY+r.H+.3+r.group.position.y,0,t.star,380)),await l(.8)}else if(n==="ribbon"){r.starAppear=0,r.rotScale=.15,r.fadeInParticles(4.5/i),await l(.4);let _=r.lightTrail(5/i,t.ribbon||t.star,!0);r.release(5.2/i),si(6),await _,s||(r.starPop(),r.starFlare()),r.rotScale=1,await l(1.6),s||r.sweepRing(),await l(.5)}else si(3.5),r.starAppear=0,await l(.4),setTimeout(()=>!s&&r.starPop(),1500/i),await x(2.8,-.3);wh(t),s||setTimeout(np,300);for(let _=0;_<60&&r.mix>.001&&!s;_++)await l(.1*i)}finally{let _=Ai!==c;if(s&&!_&&(a.innerHTML="",a.className="",wh({...t,titleAnim:!1})),f){let M=f.el,b=s?0:innerWidth<700?1200:4500;setTimeout(()=>M.classList.add("out"),b),setTimeout(()=>M.remove(),b+900)}_||(s&&r.camShot(null),r.endIntro(),r.rotScale=1,Ai=null),e.onFinish&&!_&&e.onFinish()}}var ng=r=>String(r).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Lo=Math.PI*2,Ah=r=>r<0?0:r>1?1:r,fn=class{constructor(t=180,e=12,n=0){this.k=t,this.c=e,this.x=n,this.v=0,this.target=n}step(t){let e=Math.ceil(t/.004166666666666667),n=t/e;for(let i=0;i<e;i++)this.v+=(this.k*(this.target-this.x)-this.c*this.v)*n,this.x+=this.v*n;return this.x}};function gp(r,t,e,n){n=Math.min(n,r/2-.01,t/2-.01,e/2-.01);let i=new ze,s=-r/2+n,o=-t/2+n,a=r-2*n,l=t-2*n;i.moveTo(s,o),i.lineTo(s+a,o),i.lineTo(s+a,o+l),i.lineTo(s,o+l),i.lineTo(s,o);let c=new En(i,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:5,curveSegments:4,steps:1});c.translate(0,0,-(e-2*n)/2);let h=c.attributes.position,d=c.attributes.normal,u=new Float32Array(h.count*2);for(let p=0;p<h.count;p++){let f=Math.abs(d.getX(p)),g=Math.abs(d.getY(p)),m=f>.6?h.getZ(p):h.getX(p),v=g>.6?h.getZ(p):h.getY(p);u[p*2]=m*.45+.5,u[p*2+1]=v*.45+.5}return c.setAttribute("uv",new Yt(u,2)),c.computeVertexNormals(),c}function vp(r,t,e,n,i=s=>1){let s=[],o=[],a=[],l=[],c=new S,h=new S,d=new S;for(let p=0;p<=e;p++){let f=p/e,g=r.getPointAt(f);r.getTangentAt(f,c),n(f,h,g,c),h.addScaledVector(c,-h.dot(c)).normalize(),d.crossVectors(c,h).normalize();let m=t*i(f)/2;if(s.push(g.x-h.x*m,g.y-h.y*m,g.z-h.z*m,g.x+h.x*m,g.y+h.y*m,g.z+h.z*m),o.push(d.x,d.y,d.z,d.x,d.y,d.z),a.push(0,f,1,f),p<e){let v=p*2;l.push(v,v+1,v+2,v+1,v+3,v+2)}}let u=new Xt;return u.setAttribute("position",new Dt(s,3)),u.setAttribute("normal",new Dt(o,3)),u.setAttribute("uv",new Dt(a,2)),u.setIndex(l),u}function ig(r,t,e){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle=r,i.fillRect(0,0,512,512);for(let a=0;a<5e3;a++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.04})`,i.fillRect(Math.random()*512,Math.random()*512,2,2);i.fillStyle=t,i.strokeStyle=t;let s=(a,l,c)=>{i.beginPath();for(let h=0;h<10;h++){let d=h%2?c*.42:c,u=-Math.PI/2+h*Math.PI/5;i.lineTo(a+Math.cos(u)*d,l+Math.sin(u)*d)}i.closePath(),i.fill()};if(i.globalAlpha=.85,e==="stars")for(let a=0;a<8;a++)for(let l=0;l<8;l++)s(l*64+a%2*32+16,a*64+32,9+(l*7+a*3)%3*2);else if(e==="dots")for(let a=0;a<10;a++)for(let l=0;l<10;l++)i.beginPath(),i.arc(l*51.2+a%2*25.6,a*51.2+25,8,0,Lo),i.fill();else if(e==="stripes"){i.lineWidth=22;for(let a=-512;a<1024;a+=72)i.beginPath(),i.moveTo(a,0),i.lineTo(a+512,512),i.stroke()}else if(e==="snow"){i.lineWidth=3,i.lineCap="round";for(let a=0;a<18;a++){let l=a*137%512,c=a*211%512,h=14+a%3*6;for(let d=0;d<6;d++){let u=d*Math.PI/3;i.beginPath(),i.moveTo(l,c),i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),i.stroke(),i.beginPath(),i.moveTo(l+Math.cos(u)*h*.6,c+Math.sin(u)*h*.6),i.lineTo(l+Math.cos(u+.5)*h*.85,c+Math.sin(u+.5)*h*.85),i.stroke()}}}i.globalAlpha=1;let o=new ye(n);return o.colorSpace=ce,o.wrapS=o.wrapT=Qn,o.anisotropy=8,o}function rg(){let r=document.createElement("canvas");r.width=64,r.height=4;let t=r.getContext("2d"),e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"#bbb"),e.addColorStop(.08,"#fff"),e.addColorStop(.5,"#eee"),e.addColorStop(.92,"#fff"),e.addColorStop(1,"#bbb"),t.fillStyle=e,t.fillRect(0,0,64,4);let n=new ye(r);return n.colorSpace=ce,n}function sg(r,t){let e=document.createElement("canvas");e.width=360,e.height=220;let n=e.getContext("2d");n.fillStyle="#fbf4e4",n.beginPath(),n.moveTo(60,10),n.lineTo(350,10),n.lineTo(350,210),n.lineTo(60,210),n.lineTo(10,110),n.closePath(),n.fill(),n.strokeStyle="rgba(160,120,70,.5)",n.lineWidth=3,n.setLineDash([8,6]),n.beginPath(),n.moveTo(66,22),n.lineTo(338,22),n.lineTo(338,198),n.lineTo(66,198),n.lineTo(24,110),n.closePath(),n.stroke(),n.setLineDash([]),n.fillStyle="#c9b89a",n.beginPath(),n.arc(46,110,10,0,Lo),n.fill(),n.fillStyle="#5a2a1a",n.textAlign="center",n.textBaseline="middle";let i=(o,a,l)=>{let c=a;do n.font=`${c}px 'Dancing Script', 'Kaiti SC', 'STKaiti', 'KaiTi', cursive`,c-=2;while(n.measureText(o).width>250&&c>14);n.fillText(o,205,l)};i(`To ${r}`,54,t?90:110),t&&(n.globalAlpha=.7,i(`From ${t}`,34,155),n.globalAlpha=1);let s=new ye(e);return s.colorSpace=ce,s}function Rh(){let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new ye(r)}function ag(){let r=document.createElement("canvas");r.width=64,r.height=256;let t=r.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,256),t.globalCompositeOperation="destination-in";let n=t.createLinearGradient(0,0,64,0);return n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.5,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,256),new ye(r)}var yp={cube:[2,1.7,2],tall:[1.6,2.3,1.6],wide:[2.6,1.25,1.9]};function Ch(r,t={}){return new Promise(e=>{let n=Math.max(1,Math.round(r.giftTaps||1)),i=0,s=document.createElement("div");s.id="gift",s.style.setProperty("--rib",r.giftRibbon);let o=r.toName?`${ng(r.toName)}\uFF0C`:"";s.innerHTML=`
      <div class="gift-sky"></div>
      <canvas class="gift-canvas" aria-label="\u793C\u7269\u76D2\uFF0C\u8F7B\u70B9\u62C6\u5F00" role="button" tabindex="0"></canvas>
      <div class="gift-head">
        <p class="gift-kicker">Merry Christmas</p>
        <h2>${o}\u4F60\u6709\u4E00\u4EFD\u5723\u8BDE\u793C\u7269</h2>
      </div>
      <p class="gift-hint">\u8F7B\u70B9\u793C\u7269\u62C6\u5F00${n>1?` \xB7 \u8FD8\u8981 <b>${n}</b> \u4E0B`:""}</p>
      <div class="gift-flash"></div>
      ${t.preview?'<button class="gift-skip">\u8DF3\u8FC7\u9884\u89C8</button>':""}`,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("show"));let a=s.querySelector(".gift-canvas"),l=s.querySelector(".gift-hint"),c;try{c=new Ir({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{a.onclick=()=>{t.onFirstTap?.(),s.classList.add("gone"),setTimeout(()=>s.remove(),900),e()};return}c.setPixelRatio(Math.min(2,devicePixelRatio||1)),c.outputColorSpace=ce,c.toneMapping=co,c.toneMappingExposure=.9;let h=new ti,d=new Le(32,1,.1,100),u=new _i(c);h.environment=u.fromScene(new kr,.03).texture,u.dispose(),h.add(new ro(16773597,2232344,.6));let p=new Fs(16773336,2.2);p.position.set(3,6,5),h.add(p);let f=new Fs(10470655,1.4);f.position.set(-5,3,-4),h.add(f);let g=new bi(new it(r.giftRibbon),0,8,1.5);h.add(g);let[m,v,y]=yp[r.giftShape]||yp.cube,x=.34,_=.07,M=new it(r.giftColor),b=new it(r.giftRibbon),P="#"+b.clone().lerp(new it("#ffffff"),.25).getHexString(),w=ig("#"+M.getHexString(),P,r.giftPattern||"stars"),F=new ji({map:w,color:13684944,roughness:.62,metalness:0,sheen:.5,sheenColor:M.clone().lerp(new it("#fff"),.35),sheenRoughness:.6,clearcoat:.2,clearcoatRoughness:.5,envMapIntensity:.55}),N=rg(),z=new ji({color:b,map:N,roughness:.3,metalness:.55,sheen:1,sheenColor:b,sheenRoughness:.35,clearcoat:.5,envMapIntensity:.9,side:rn}),D=new oe;h.add(D);let q=new oe;D.add(q);let H=new Tt(gp(m,v,y,.09),F);H.position.y=v/2,q.add(H);let tt=new Tt(new pe(.34,v+.01,y+.014),z);tt.position.y=v/2;let et=new Tt(new pe(m+.014,v+.01,.34),z);et.position.y=v/2,q.add(tt,et);let at=new be({color:b.clone().lerp(new it("#fff"),.5),transparent:!0,opacity:0,blending:Se,depthWrite:!1}),lt=new Tt(new pe(m+.05,.06,y+.05),at);lt.position.y=v-.02,q.add(lt);let mt=new oe;mt.position.y=v-.05,q.add(mt);let Et=new Tt(gp(m+_*2,x,y+_*2,.07),F);Et.position.y=x/2;let ot=new Tt(new pe(.34,x+.012,y+_*2+.014),z);ot.position.y=x/2;let ut=new Tt(new pe(m+_*2+.014,x+.012,.34),z);ut.position.y=x/2,mt.add(Et,ot,ut);let vt=new oe;vt.position.y=x+.02,mt.add(vt);let yt=Math.min(m,y)*.5,gt=(Z,j,st,St)=>{let Ct=[[0,0,0],[.25,.12,0],[.62,.34,0],[.98,.36,0],[1.08,.18,0],[.9,.02,0],[.5,.02,0],[.12,.01,0],[0,0,0]].map(([Rt,kt,ae])=>new S(Rt*Z,kt*j,ae)),Lt=new kn(Ct,!1,"catmullrom",.5),Ot=vp(Lt,.3,60,(Rt,kt)=>kt.set(0,Math.sin(Rt*Lo)*.15,1),Rt=>.75+.35*Math.sin(Rt*Math.PI)),At=new Tt(Ot,z);return At.rotation.set(0,st,St),At};vt.add(gt(yt,yt,.35,.18),gt(yt,yt,Math.PI+.35,.18),gt(yt*.78,yt*.85,Math.PI/2+.35,.28),gt(yt*.78,yt*.85,-Math.PI/2+.35,.28));let R=Z=>{let j=(m/2+_)*.95,st=[[0,0,0],[.25,-.01,.18],[.55,-.02,.36],[j*.8,-.03,.5],[j*1.02,-.22,.56],[j*1.08,-.6,.6]].map(([Lt,Ot,At])=>new S(Lt*Z,Ot,At)),St=new kn(st);return new Tt(vp(St,.26,40,(Lt,Ot,At,Rt)=>Ot.set(0,1,0).cross(Rt),Lt=>1-Lt*.15),z)};vt.add(R(1),R(-1));let E=new Tt(new nn(.17,24,16),z);E.scale.set(1,.75,1.1),E.position.y=.05,vt.add(E);let V=null;if(r.toName||r.fromName){V=new oe,V.position.set(m*.28,x*.5,y/2+_+.02);let Z=new Tt(new Be(.9,.55),new te({map:sg(r.toName||"\u4F60",r.fromName),roughness:.8,transparent:!0,side:rn}));Z.position.set(.05,-.55,.02),Z.rotation.z=-.12;let j=new Tt(new He(.008,.008,.32,6),new te({color:b}));j.position.set(0,-.14,.02),V.add(Z,j),mt.add(V)}let G=new be({map:Rh(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),L=new Tt(new Be(1,1),G);L.rotation.x=-Math.PI/2,L.position.y=.005,h.add(L);let B=new oe;B.position.y=v;let T=new be({map:ag(),color:b.clone().lerp(new it("#fff"),.5),transparent:!0,opacity:0,blending:Se,depthWrite:!1,side:rn});for(let Z=0;Z<14;Z++){let j=new Tt(new Be(.5+Math.random()*.4,7),T);j.geometry.translate(0,3.5,0),j.rotation.set((Math.random()-.5)*.9,Z/14*Math.PI,(Math.random()-.5)*.9),B.add(j)}B.scale.setScalar(.001),q.add(B);let O=new ei({map:Rh(),color:b.clone().lerp(new it("#fff"),.6),transparent:!0,opacity:0,blending:Se,depthWrite:!1}),U=new Mi(O);U.position.y=v,q.add(U);let $=900,k=new Float32Array($*3),J=new Float32Array($*3),C=new Float32Array($),I=new Float32Array($*3),Y=new Xt;Y.setAttribute("position",new Yt(k,3)),Y.setAttribute("color",new Yt(I,3));let X=new Rs({size:.12,map:Rh(),vertexColors:!0,transparent:!0,blending:Se,depthWrite:!1}),Q=new zn(Y,X);Q.frustumCulled=!1,h.add(Q);let rt=0,ht=b.clone().lerp(new it("#fff"),.3),ft=new it("#ffffff"),dt=M.clone().lerp(new it("#fff"),.4),Pt=(Z,j,st,St,Ct)=>{for(let Lt=0;Lt<Z;Lt++){let Ot=rt;rt=(rt+1)%$;let At=Math.random()*Lo,Rt=Math.random()*2-1,kt=Math.sqrt(1-Rt*Rt);k[Ot*3]=j.x+Math.cos(At)*st*Math.random(),k[Ot*3+1]=j.y+Math.random()*.2,k[Ot*3+2]=j.z+Math.sin(At)*st*Math.random();let ae=Ct*(.4+Math.random()*.8);J[Ot*3]=Math.cos(At)*kt*ae,J[Ot*3+1]=St*(.5+Math.random())+Rt*ae*.4,J[Ot*3+2]=Math.sin(At)*kt*ae,C[Ot]=1+Math.random()*1.2;let ee=[ht,ft,dt][Math.floor(Math.random()*3)];I[Ot*3]=ee.r,I[Ot*3+1]=ee.g,I[Ot*3+2]=ee.b}},It=new fn(260,9),Bt=new fn(320,9),pt=new fn(200,7),bt=new fn(160,5),Ut=new fn(160,5),Ht=new fn(60,2.2),xt=new fn(90,11),_t=new fn(90,11),$t=new fn(40,9,-.55),re=new fn(30,10),W=0,he=0,Ln=0,Kt=0,cn=!1,Ve=!1,$e=0,Gn=0,Dn=0,Zi=-28,Ki=()=>{let Z=s.clientWidth||innerWidth,j=s.clientHeight||innerHeight;c.setSize(Z,j,!1),d.aspect=Z/j;let st=Math.max(m,y)*.95,St=Math.tan(ni.degToRad(d.fov/2)),Ct=d.aspect>1.05,Lt=Math.max(st/(St*d.aspect),(v+1.2)/St*(Ct?.98:.72));d.position.set(0,Lt*.32,Lt),d.lookAt(0,v*(Ct?.86:.62),0),d.updateProjectionMatrix(),$r=d.position.clone()},$r;Ki(),addEventListener("resize",Ki);let Oe=null,Zr=Z=>{let j=a.getBoundingClientRect();return{x:(Z.clientX-j.left)/j.width*2-1,y:-((Z.clientY-j.top)/j.height)*2+1}};a.addEventListener("pointerdown",Z=>{Ve||(Oe={x:Z.clientX,y:Z.clientY,moved:0,t:performance.now()},cn=!0,It.target=-.16-Kt*.06,pt.v+=(Math.random()-.5)*2,a.setPointerCapture?.(Z.pointerId))}),a.addEventListener("pointermove",Z=>{let j=Zr(Z);if(!Oe){xt.target=-j.y*.12,_t.target=-j.x*.1;return}let st=Z.clientX-Oe.x;Oe.moved+=Math.abs(Z.movementX||0)+Math.abs(Z.movementY||0),Math.abs(st)>6&&(Ln=st*.012,$t.x+=(Z.movementX||0)*.012,$t.target=$t.x)});let Ys=()=>{if(!Oe)return;let Z=Oe.moved<14;Oe=null,cn=!1,It.target=0,Z?Kr():It.v+=2};a.addEventListener("pointerup",Ys),a.addEventListener("pointercancel",()=>{Oe=null,cn=!1,It.target=0}),a.addEventListener("pointerleave",()=>{xt.target=0,_t.target=0}),a.addEventListener("keydown",Z=>{(Z.key==="Enter"||Z.key===" ")&&(Z.preventDefault(),Kr())});function Kr(){if(Ve)return;i===0&&t.onFirstTap&&t.onFirstTap(),i++,Kt=i/n,Gn=0;let Z=i>=n;if(It.v+=7+Kt*4,he=4.2+Kt*2.2,Bt.v+=3.5+Kt*3,pt.v+=(i%2?1:-1)*(5+Kt*6),bt.v+=(Math.random()-.5)*14,Ut.v+=(i%2?1:-1)*12,Ht.v+=(Math.random()<.5?-1:1)*6,_t.v+=(i%2?1:-1)*3.5,$t.v+=(i%2?1:-1)*2.5,re.target=Kt*.85,Pt(30+i*14,new S(0,v*.7,0),Math.max(m,y)*.7,2.5,3+Kt*2),jd(1+i*.12),navigator.vibrate)try{navigator.vibrate(Z?[20,30,40]:15)}catch{}l.classList.remove("bump"),l.offsetWidth,l.classList.add("bump");let j=n-i;Z?Ji():l.innerHTML=j===1?"\u6700\u540E\u4E00\u4E0B\uFF01":`\u8FD8\u8981 <b>${j}</b> \u4E0B`}function Ji(){Ve=!0,$e=0,l.innerHTML="&nbsp;",s.classList.add("opening")}let Jr=!1,Ci=()=>{Jr||(Jr=!0,s.classList.add("gone"),e(),setTimeout(()=>{cancelAnimationFrame(A),removeEventListener("resize",Ki),h.traverse(Z=>{Z.geometry?.dispose(),Z.material&&(Z.material.map?.dispose(),Z.material.dispose())}),c.dispose(),c.forceContextLoss?.(),s.remove()},950))},Qr=s.querySelector(".gift-skip");Qr&&(Qr.onclick=Z=>{Z.stopPropagation(),Ve||(Ve=!0,Ci())});let ts=performance.now(),A,K=new S;function nt(Z){let j=(Z-ts)/1e3,st=Math.min(.033,j);ts=Z,Dn+=st,Gn+=st,(!Ve||$e<.25)&&(he+=Zi*st,W+=he*st,W<0&&(he<-2.5&&(It.v+=he*.55,Bt.v+=he*-.25,bt.v+=he*.6,he<-4&&Yd()),W=0,he=Math.abs(he)>2.5?-he*.28:0));let St=Math.sin(Dn*2.1)*.012;!Ve&&!cn&&Gn>3.2&&W===0&&(Gn=0,he=2.4,It.v+=4,Bt.v+=2,Ut.v+=6,Ht.v+=3),It.step(st),Bt.step(st),pt.step(st),bt.step(st),Ut.step(st),Ht.step(st),xt.step(st),_t.step(st),$t.step(st),re.step(st),Oe||(Ln*=Math.pow(.05,st),$t.target+=Ln*st*8),Ve||($t.target+=st*.12);let Ct=Math.max(-.45,Math.min(.5,It.x+St));q.scale.set(1-Ct*.55,1+Ct,1-Ct*.55);let Lt=cn?.01+Kt*.025:0;D.position.set((Math.random()-.5)*Lt,W+Math.sin(Dn*1.3)*.03,(Math.random()-.5)*Lt),D.rotation.set(xt.x,$t.x,_t.x*.35+(cn?(Math.random()-.5)*Lt*3:0)),mt.position.y=v-.05+Math.max(-.02,Bt.x*.12),mt.rotation.z=pt.x*.03,mt.rotation.x=pt.x*.015,vt.rotation.x=bt.x*.04,vt.rotation.z=Ut.x*.04,vt.scale.setScalar(1+Math.max(-.2,-It.x*.15)),V&&(V.rotation.z=Math.sin(Dn*1.4)*.08+Ht.x*.06);let Ot=Ah(re.x)*(.75+.25*Math.sin(Dn*9));if(at.opacity=Ot,g.position.set(0,v+.2+W,0),g.intensity=Ot*6,L.scale.set(Math.max(m,y)*1.9*(1-W*.12),Math.max(m,y)*1.9*(1-W*.12),1),G.opacity=.55/(1+W*.6),Ve)if($e+=Math.min(.1,j),$e<.28)It.target=-.3,re.target=1.2,D.position.x+=(Math.random()-.5)*.05;else{if(!mt.userData.flying&&(mt.userData.flying=!0,mt.userData.v=new S(-1.2,10.5,2.2),mt.userData.w=new S(-3.2,1.5,2.6),It.target=0,It.v+=12,Pt(420,new S(0,v,0),Math.min(m,y)*.4,9,2.6),xe(784),setTimeout(()=>ke(1568,.1,2.2),260),setTimeout(()=>s.classList.add("flash"),650),navigator.vibrate))try{navigator.vibrate([30,40,60])}catch{}let At=mt.userData;At.v.y+=Zi*.55*st,mt.position.addScaledVector(At.v,st),mt.rotation.x+=At.w.x*st,mt.rotation.y+=At.w.y*st,mt.rotation.z+=At.w.z*st;let Rt=Ah(($e-.28)/.9);B.scale.setScalar(.001+Rt*1.3),B.rotation.y+=st*.8,T.opacity=Math.min(1,Rt*2)*(1-Ah(($e-1.3)/.6)),U.scale.setScalar(1+Rt*Rt*22),O.opacity=Math.min(1,Rt*1.6),$e<1.1&&Pt(8,new S(0,v,0),Math.min(m,y)*.3,7,1.5),K.copy($r).lerp(new S(0,v+1.5,3),Rt*Rt*.55),d.position.copy(K),d.lookAt(0,v*.62+Rt*1.2,0),$e>1.35&&Ci()}for(let At=0;At<$;At++){if(C[At]<=0){k[At*3+1]=-999;continue}C[At]-=st,J[At*3+1]-=3.2*st;let Rt=Math.pow(.35,st);J[At*3]*=Rt,J[At*3+2]*=Rt,k[At*3]+=J[At*3]*st,k[At*3+1]+=J[At*3+1]*st,k[At*3+2]+=J[At*3+2]*st}!Ve&&Math.random()<st*(6+Kt*25)&&Pt(1,new S(0,v*.4,0),Math.max(m,y)*.9,.6,.6),Y.attributes.position.needsUpdate=!0,Y.attributes.color.needsUpdate=!0,c.render(h,d),A=requestAnimationFrame(nt)}A=requestAnimationFrame(nt)})}var Ke=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),og={flip:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',voice:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',prev:'<path d="m15 18-6-6 6-6"/>',next:'<path d="m9 18 6-6-6-6"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>'},an=r=>`<svg viewBox="0 0 24 24">${og[r]}</svg>`;function xp(r){let{scene:t,cfg:e}=r,n=document.body,i=document.getElementById("counter");i||(i=document.createElement("div"),i.id="counter",i.innerHTML='<span class="c-label"></span><span class="c-main"><b class="c-num"></b><span class="c-unit"></span></span><span class="c-clock"></span>',(document.getElementById("greeting")||n).appendChild(i));let s="";function o(){if(!e.counterOn||!e.counterDate)return null;let C=new Date(`${e.counterDate}T${e.counterTime||"00:00"}:00`);if(isNaN(C))return null;let I=new Date,Y=C>I,X=Y?I:C,Q=Y?C:I,rt=Q-X,ht=Math.floor(rt/864e5),ft=rt-ht*864e5,dt=Math.floor(ft/36e5),Pt=Math.floor(ft/6e4)%60,It=Math.floor(ft/1e3)%60,Bt=bt=>String(bt).padStart(2,"0");if(e.counterStyle==="ymd"){let bt=Q.getFullYear()-X.getFullYear(),Ut=Q.getMonth()-X.getMonth(),Ht=Q.getDate()-X.getDate();Ht<0&&(Ut--,Ht+=new Date(Q.getFullYear(),Q.getMonth(),0).getDate()),Ut<0&&(bt--,Ut+=12);let xt=[];return bt&&xt.push(`<b class="c-num">${bt}</b><span class="c-unit">\u5E74</span>`),(bt||Ut)&&xt.push(`<b class="c-num">${Ut}</b><span class="c-unit">\u4E2A\u6708</span>`),xt.push(`<b class="c-num">${Ht}</b><span class="c-unit">\u5929</span>`),{html:xt.join(""),clock:"",future:Y}}return{num:ht.toLocaleString("en-US"),unit:e.counterUnit||"\u5929",future:Y,clock:e.counterStyle==="full"?`${Bt(dt)} \u65F6 ${Bt(Pt)} \u5206 ${Bt(It)} \u79D2`:""}}function a(){let C=o();if(i.classList.toggle("on",!!C),!C)return;i.querySelector(".c-label").textContent=e.counterLabel||"";let I=i.querySelector(".c-main");if(C.html)I.innerHTML!==C.html&&(I.innerHTML=C.html);else{(!I.querySelector(".c-num")||I.children.length!==2)&&(I.innerHTML='<b class="c-num"></b><span class="c-unit"></span>');let Y=I.querySelector(".c-num");Y.textContent!==C.num&&(Y.textContent=C.num,s&&(Y.classList.remove("tick"),Y.offsetWidth,Y.classList.add("tick")),s=C.num),I.querySelector(".c-unit").textContent=C.unit}i.querySelector(".c-clock").textContent=C.clock}a(),setInterval(a,1e3);let l=document.createElement("div");l.id="photo-hud",l.innerHTML=`
    <button data-h="prev" title="\u4E0A\u4E00\u5F20">${an("prev")}</button>
    <button data-h="flip" class="pill">${an("flip")}<span>\u7FFB\u9762</span></button>
    <button data-h="voice" class="pill voice">${an("voice")}<span>\u542C\u8BED\u97F3</span></button>
    <button data-h="next" title="\u4E0B\u4E00\u5F20">${an("next")}</button>
    ${r.onEditPhoto?`<button data-h="edit" class="pill edit">${an("edit")}<span>\u80CC\u9762\xB7\u8BED\u97F3</span></button>`:""}
    <button data-h="close" title="\u6536\u8D77">${an("close")}</button>`,n.appendChild(l);let c=l.querySelector("[data-h=voice]"),h;async function d(C){let I=t.photos[C];if(!I||!I.hasVoice)return;let Y=await r.getVoice("photo:"+I.id);Y&&t.focusIdx===C&&bo(Y,"photo:"+I.id)}function u(){let C=t.focusIdx,I=t.photos[C];if(l.classList.toggle("on",!!I),!I)return;l.querySelector("[data-h=flip] span").textContent=I.flipTarget?"\u7FFB\u56DE\u6B63\u9762":I.hasBack?"\u770B\u80CC\u9762":"\u7FFB\u9762",l.querySelector("[data-h=flip]").classList.toggle("has",I.hasBack&&!I.flipTarget),c.hidden=!I.hasVoice,c.classList.toggle("playing",ks("photo:"+I.id));let Y=t.photos.length>1;l.querySelector("[data-h=prev]").hidden=l.querySelector("[data-h=next]").hidden=!Y}yh(u);let p=t.onFocusChange;t.onFocusChange=C=>{p&&p(C),clearTimeout(h),Gr(),u(),C>=0&&t.photos[C]&&t.photos[C].hasVoice&&(h=setTimeout(()=>d(C),650)),r.onChange&&r.onChange()},l.addEventListener("click",C=>{let I=C.target.closest("button");if(!I)return;let Y=t.focusIdx;switch(I.dataset.h){case"flip":f();break;case"voice":{let X=t.photos[Y];X&&ks("photo:"+X.id)?Gr():d(Y);break}case"prev":t.focus(Y-1);break;case"next":t.focus(Y+1);break;case"edit":r.onEditPhoto(Y);break;case"close":t.unfocus();break}u(),r.onChange&&r.onChange()});function f(){let C=t.flipFocused(),I=t.photos[t.focusIdx];Wr(.55),C&&I&&!I.hasBack&&!I.toldEmpty&&(I.toldEmpty=!0),u()}function g(C,I,{lock:Y=!1}={}){let X=document.createElement("div");X.className="modal egg-modal "+C,X.innerHTML=I,n.appendChild(X),requestAnimationFrame(()=>requestAnimationFrame(()=>X.classList.add("show")));let Q=()=>{Gr(),X.classList.remove("show"),setTimeout(()=>X.remove(),400)};return X.addEventListener("click",rt=>{(rt.target.closest("[data-x]")||!Y&&rt.target===X)&&Q()}),{m:X,close:Q}}async function m({title:C,text:I,voiceKey:Y,seal:X="\u2661"}){let Q=Y?await r.getVoice(Y):null,{m:rt}=g("note",`
      <div class="env-wrap">
        <div class="env">
          <div class="env-back"></div>
          <div class="env-paper">
            <p class="np-title">${Ke(C)}</p>
            ${I?`<p class="np-text">${Ke(I)}</p>`:""}
            ${Q?`<button class="np-voice">${an("voice")}<span>\u542C ta \u8BF4</span></button>`:""}
          </div>
          <div class="env-front"></div>
          <div class="env-flap"></div>
          <div class="env-seal">${X}</div>
        </div>
      </div>
      <button class="egg-x" data-x>${an("close")}</button>`),ht=rt.querySelector(".np-voice");if(ht){let ft=Y,Pt=yh(()=>ht.classList.toggle("playing",ks(ft)));ht.onclick=It=>{It.stopPropagation(),ks(ft)?Gr():bo(Q,ft)},setTimeout(()=>{rt.isConnected&&bo(Q,ft)},1500),new MutationObserver(()=>{rt.isConnected||Pt()}).observe(n,{childList:!0})}setTimeout(()=>rt.classList.add("opened"),450),xe(880)}function v(C,I){if(e.eggStar&&t.pickStar(C,I))return t.starBurst(),setTimeout(()=>m({title:`\u2728 \u4F60\u53D1\u73B0\u4E86${Mh[e.topper]||"\u661F\u661F"}\u7684\u79D8\u5BC6`,text:lp(e),voiceKey:r.hasVoice?.("star")?"star":null,seal:"\u2605"}),650),!0;let Y=t.pickNote(C,I);if(Y>=0){let Q=$[Y];return t.noteKick(Y),Q&&setTimeout(()=>m({title:Q.title||"\u7ED9\u4F60\u7684\u5C0F\u7EB8\u6761",text:Q.text,voiceKey:r.hasVoice?.("note:"+Q.id)?"note:"+Q.id:null}),380),!0}let X=t.pickBaseGift(C,I);if(X>=0){if(ke([523,659,784,1046][X%4],.14,1.4),xe(1318),navigator.vibrate)try{navigator.vibrate(12)}catch{}return!0}if(e.eggBells){let Q=t.pickOrnament(C,I);if(Q){t.ringOrnament(Q);let rt=[523,587,659,784,880,1046,1175,1318];if(ke(rt[Q.index%rt.length]*(Q.kind==="gift"?.5:1),.16,1.8),navigator.vibrate)try{navigator.vibrate(8)}catch{}return!0}}return!1}function y(C,I){if(!e.eggHearts)return;let Y=["#ff4d6d","#ff8fa3","#ffd36b","#ffffff","#ff6b9a",e.textColor];for(let X=0;X<26;X++){let Q=document.createElement("i");Q.className="heart-fly",Q.textContent=Math.random()<.8?"\u2665":"\u2726",Q.style.left=C+"px",Q.style.top=I+"px",Q.style.color=Y[X%Y.length],Q.style.fontSize=14+Math.random()*26+"px",Q.style.setProperty("--dx",(Math.random()-.5)*260+"px"),Q.style.setProperty("--dy",-(140+Math.random()*320)+"px"),Q.style.setProperty("--r",(Math.random()-.5)*80+"deg"),Q.style.animationDelay=Math.random()*.25+"s",Q.style.animationDuration=1.4+Math.random()*1.2+"s",n.appendChild(Q),setTimeout(()=>Q.remove(),3e3)}if(e.toName){let X=document.createElement("div");X.className="heart-name",X.textContent=`\u2661 ${e.toName} \u2661`,X.style.left=C+"px",X.style.top=I+"px",n.appendChild(X),setTimeout(()=>X.remove(),2400)}if(xe(1046),navigator.vibrate)try{navigator.vibrate([10,40,10])}catch{}}function x(){let{m:C,close:I}=g("wish",`
      <div class="card wish-card">
        <h2>\u{1F3EE} \u8BB8\u4E2A\u613F\u5427</h2>
        <p class="hint">\u5199\u4E0B\u4F60\u7684\u5FC3\u613F\uFF0C\u70B9\u4EAE\u4E00\u76CF\u706F\uFF0C\u8BA9\u5B83\u98DE\u5411\u661F\u7A7A</p>
        <textarea maxlength="60" placeholder="\u65B0\u7684\u4E00\u5E74\uFF0C\u6211\u5E0C\u671B\u2026\u2026"></textarea>
        <button class="btn primary block" data-go>\u70B9\u4EAE\u8BB8\u613F\u706F</button>
        <button class="btn ghost block" data-x>\u53D6\u6D88</button>
      </div>`),Y=C.querySelector("textarea");setTimeout(()=>Y.focus(),300),C.querySelector("[data-go]").onclick=()=>{let X=Y.value.trim()||"\u613F\u671B";I(),_(X)}}function _(C){let I=document.createElement("div");I.className="lantern",I.innerHTML=`<div class="ln-body"><span>${Ke(C.slice(0,16))}</span></div><div class="ln-glow"></div>`,I.style.left=40+Math.random()*20+"%",n.appendChild(I);for(let Y=0;Y<6;Y++){let X=document.createElement("div");X.className="lantern small",X.innerHTML='<div class="ln-body"></div><div class="ln-glow"></div>',X.style.left=8+Math.random()*84+"%",X.style.animationDelay=.6+Math.random()*2.5+"s",X.style.setProperty("--s",.35+Math.random()*.3),n.appendChild(X),setTimeout(()=>X.remove(),12e3)}setTimeout(()=>I.remove(),11e3),xe(659),setTimeout(()=>{t.fireworksShow(3,.4)},3800);{let Y=op(e);setTimeout(()=>r.toast(Y,3600),4500)}}function M(){let C=String(e.fortunes||"").split(`
`).map(I=>I.trim()).filter(Boolean);return C.length?C:pn(e).fortunes}function b(){let C=M(),I=xt=>{let _t="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";return xt<10?_t[xt]:xt<20?"\u5341"+(xt%10?_t[xt%10]:""):_t[Math.floor(xt/10)]+"\u5341"+(xt%10?_t[xt%10]:"")},Y=Array.from({length:11},(xt,_t)=>`<i style="--x:${(_t-5)*9}px;--h:${150+_t*37%5*9}px;--r:${(_t-5)*1.6}deg;--d:${_t%4*.05}s"></i>`).join(""),{m:X}=g("fortune ft",`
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
            <small>\u2014 ${Ke(e.fromName?e.fromName+" \u4E3A\u4F60\u6C42\u5F97":"\u65B0\u5E74\u7B7E")} \u2014</small>
          </div>
        </div>
        <div class="ft-btns"><button class="btn" data-again>\u518D\u62BD\u4E00\u652F</button><button class="btn ghost" data-x>\u6536\u4E0B\u4E86</button></div>
      </div>
      <button class="egg-x" data-x>${an("close")}</button>`,{lock:!0}),Q=X.querySelector(".ft-tube"),rt=X.querySelector(".ft-tip"),ht=X.querySelectorAll(".ft-dots i"),ft=3,dt=0,Pt=!1,It=!1,Bt=()=>{for(let xt=0;xt<6;xt++)setTimeout(()=>ke(900+Math.random()*700,.035,.06),xt*55+Math.random()*20)},pt=()=>{if(!(Pt||It)){if(Pt=!0,dt++,ht.forEach((xt,_t)=>xt.classList.toggle("on",_t<dt)),Q.classList.remove("shake"),Q.offsetWidth,Q.classList.add("shake"),Bt(),navigator.vibrate)try{navigator.vibrate([15,40,15,40,15])}catch{}rt.textContent=dt<ft?`\u518D\u6447 ${ft-dt} \u4E0B`:"\u6709\u4E00\u652F\u7B7E\u6389\u51FA\u6765\u4E86\uFF01",setTimeout(()=>{Pt=!1,dt>=ft&&bt()},560)}},bt=()=>{It=!0;let xt=1+Math.floor(Math.random()*64);X.querySelector(".ft-no").textContent=`\u7B2C${I(xt)}\u7B7E`,X.querySelector(".ft-text").textContent=C[Math.floor(Math.random()*C.length)],X.querySelector(".ft-stamp").textContent=(_t=>_t[Math.floor(Math.random()*_t.length)])(pn(e).stamps),X.querySelector(".ft-pick span").textContent=`\u7B2C${I(xt)}\u7B7E`,X.classList.add("tilt"),ke(700,.06,.3),setTimeout(()=>{X.classList.add("out"),ke(1046,.1,.8)},450),setTimeout(()=>{X.classList.add("slip"),Wr(.5),xe(784),setTimeout(()=>xe(1046),160)},1500)},Ut=()=>{X.classList.remove("tilt","out","slip"),dt=0,It=!1,ht.forEach(xt=>xt.classList.remove("on")),rt.textContent="\u70B9\u4E00\u4E0B\u5C4F\u5E55\uFF0C\u6447\u52A8\u7B7E\u7B52"};X.addEventListener("pointerdown",xt=>{xt.target.closest("button")||X.classList.contains("slip")||pt()}),X.querySelector("[data-again]").onclick=xt=>{xt.stopPropagation(),Ut()};let Ht=xt=>{let _t=xt.accelerationIncludingGravity;!_t||_t.x==null||(Ht.l&&Math.abs(_t.x-Ht.l.x)+Math.abs(_t.y-Ht.l.y)+Math.abs(_t.z-Ht.l.z)>28&&pt(),Ht.l={x:_t.x,y:_t.y,z:_t.z})};addEventListener("devicemotion",Ht),new MutationObserver((xt,_t)=>{X.isConnected||(removeEventListener("devicemotion",Ht),_t.disconnect())}).observe(n,{childList:!0})}let P=(()=>{let C=0,I=`${e.toName}|${e.couponTitle}|${e.coupons}`;for(let Y=0;Y<I.length;Y++)C=C*31+I.charCodeAt(Y)|0;return(C>>>0).toString(36)})();function w(C,I,Y=18,X="\u2665\u2726"){let Q=["#ff4d6d","#ffd36b","#ffffff","#ff8fa3",e.textColor];for(let rt=0;rt<Y;rt++){let ht=document.createElement("i");ht.className="heart-fly",ht.textContent=X[Math.floor(Math.random()*X.length)],ht.style.left=C+"px",ht.style.top=I+"px",ht.style.color=Q[rt%Q.length],ht.style.fontSize=12+Math.random()*20+"px",ht.style.setProperty("--dx",(Math.random()-.5)*240+"px"),ht.style.setProperty("--dy",-(60+Math.random()*220)+"px"),ht.style.setProperty("--r",(Math.random()-.5)*90+"deg"),ht.style.animationDuration=1+Math.random()*.9+"s",n.appendChild(ht),setTimeout(()=>ht.remove(),2200)}}function F(){let C=String(e.coupons||"").split(`
`).map(I=>I.trim()).filter(Boolean);return C.length?C:pn(e).coupons}function N(){let C=F(),I="coupons-used-"+P,Y={};try{Y=JSON.parse(localStorage.getItem(I)||"{}")}catch{}let{m:X}=g("coupons",`
      <div class="cp-wrap">
        <h2 class="cp-title">${Ke(bh(e))}</h2>
        <p class="cp-sub">${e.fromName?`\u7531 ${Ke(e.fromName)} \u65E0\u9650\u671F\u5151\u73B0`:"\u51ED\u5238\u627E\u6211\u5151\u6362\uFF0C\u6C38\u4E45\u6709\u6548"} \xB7 \u70B9\u4E00\u5F20\u4F7F\u7528</p>
        <div class="cp-list">${C.map((rt,ht)=>`
          <button class="cp" data-i="${ht}" style="--d:${ht*.06}s">
            <span class="cp-no">No.${String(ht+1).padStart(3,"0")}</span>
            <b>${Ke(rt)}</b>
            <small>${e.toName?`\u4EC5\u9650 ${Ke(e.toName)} \u4F7F\u7528`:"\u4EC5\u9650\u4F60\u4F7F\u7528"}</small>
            <span class="cp-stamp">\u5DF2\u5151\u6362<em></em></span>
          </button>`).join("")}
        </div>
      </div>
      <button class="egg-x" data-x>${an("close")}</button>`),Q=()=>X.querySelectorAll(".cp").forEach(rt=>{let ht=Y[rt.dataset.i];rt.classList.toggle("used",!!ht),rt.querySelector(".cp-stamp em").textContent=ht||""});Q(),setTimeout(()=>X.querySelectorAll(".cp").forEach(rt=>rt.classList.add("shown")),600+C.length*60),X.querySelectorAll(".cp").forEach(rt=>rt.onclick=ht=>{ht.stopPropagation();let ft=rt.dataset.i;if(Y[ft]){r.toast("\u8FD9\u5F20\u5DF2\u7ECF\u7528\u8FC7\u5566\uFF0C\u622A\u56FE\u7ED9 ta \u770B\u770B\u5427",2200);return}if(!rt.classList.contains("arm")){X.querySelectorAll(".cp.arm").forEach(It=>It.classList.remove("arm")),rt.classList.add("arm"),ke(880,.05,.3);return}rt.classList.remove("arm");let dt=new Date;Y[ft]=`${dt.getMonth()+1}/${dt.getDate()}`;try{localStorage.setItem(I,JSON.stringify(Y))}catch{}Q(),rt.classList.add("stamping"),setTimeout(()=>rt.classList.remove("stamping"),700);let Pt=rt.getBoundingClientRect();if(setTimeout(()=>w(Pt.left+Pt.width/2,Pt.top+Pt.height/2,20),250),xe(784),navigator.vibrate)try{navigator.vibrate([20,60,30])}catch{}r.toast(`\u300C${C[ft]}\u300D\u5DF2\u5151\u6362\uFF01\u622A\u56FE\u53D1\u7ED9 ta \u5151\u73B0\u5427 \u{1F4F8}`,3200)})}async function z(){let C=r.hasVoice?.("img:scratch")?await r.getVoice("img:scratch"):null,{m:I}=g("scratch"+(C?" has-img":""),`
      <div class="sc-wrap">
        <p class="sc-title">${Ke(e.scratchTitle||"\u5723\u8BDE\u522E\u522E\u4E50")}</p>
        <div class="sc-card">
          <div class="sc-prize">${C?`<img src="${C}" alt="">`:""}<small>\u{1F389} \u606D\u559C\u4F60\u522E\u4E2D</small><b>${Ke(hp(e))}</b></div>
          <canvas></canvas>
        </div>
        <p class="sc-tip">\u7528\u624B\u6307\u522E\u5F00\u94F6\u8272\u6D82\u5C42</p>
      </div>
      <button class="egg-x" data-x>${an("close")}</button>`),Y=I.querySelector(".sc-card"),X=I.querySelector("canvas"),Q=I.querySelector(".sc-tip"),rt,ht,ft,dt=!1,Pt=0,It=null;setTimeout(()=>{let xt=Y.getBoundingClientRect(),_t=Math.min(2,devicePixelRatio||1);ht=X.width=Math.round(xt.width*_t),ft=X.height=Math.round(xt.height*_t),rt=X.getContext("2d",{willReadFrequently:!0});let $t=rt.createLinearGradient(0,0,ht,ft);$t.addColorStop(0,"#c9ccd3"),$t.addColorStop(.45,"#f4f5f8"),$t.addColorStop(.55,"#b5b8c0"),$t.addColorStop(1,"#e3e5ea"),rt.fillStyle=$t,rt.fillRect(0,0,ht,ft),rt.fillStyle="rgba(120,125,135,.35)";for(let re=0;re<260;re++)rt.fillRect(Math.random()*ht,Math.random()*ft,2*_t,2*_t);rt.fillStyle="rgba(90,95,105,.75)",rt.font=`600 ${Math.round(Math.min(ft*.16,ht*.1))}px -apple-system, 'PingFang SC', sans-serif`,rt.textAlign="center",rt.textBaseline="middle",rt.fillText("\u522E \u5F00 \u6709 \u60CA \u559C",ht/2,ft/2),rt.globalCompositeOperation="destination-out",rt.lineCap=rt.lineJoin="round",rt.lineWidth=Math.round(ft*.2)},60);let pt=xt=>{let _t=X.getBoundingClientRect();return[(xt.clientX-_t.left)*ht/_t.width,(xt.clientY-_t.top)*ft/_t.height]},bt=()=>{let xt=rt.getImageData(0,0,ht,ft).data,_t=0,$t=0;for(let re=3;re<xt.length;re+=4*37)$t++,xt[re]<40&&_t++;return _t/$t},Ut=()=>{if(dt)return;dt=!0,X.classList.add("gone"),Y.classList.add("won"),Q.textContent=e.scratchTip||"\u622A\u56FE\u53D1\u7ED9 ta \u5151\u5956\u5427 \u{1F4F8}";let xt=Y.getBoundingClientRect();w(xt.left+xt.width/2,xt.top+xt.height/2,34,"\u2665\u2726\u2605"),xe(1046),setTimeout(()=>xe(1318),160),t.fireworksShow(2,.3)};X.addEventListener("pointerdown",xt=>{xt.stopPropagation(),X.setPointerCapture(xt.pointerId),It=pt(xt),Ht(xt)}),X.addEventListener("pointermove",xt=>{It&&Ht(xt)}),X.addEventListener("pointerup",()=>{It=null,!dt&&bt()>.5&&Ut()});function Ht(xt){if(!rt||dt)return;let _t=pt(xt);if(rt.beginPath(),rt.moveTo(It[0],It[1]),rt.lineTo(_t[0],_t[1]),rt.stroke(),It=_t,++Pt%6===0&&navigator.vibrate)try{navigator.vibrate(3)}catch{}Pt%25===0&&bt()>.5&&Ut()}}function D(){return(e.quiz||[]).filter(C=>C&&C.q&&(C.opts||[]).filter(Boolean).length>=2)}async function q({gate:C=!1}={}){let I=D();if(!I.length)return;let Y=r.hasVoice?.("img:quiz")?await r.getVoice("img:quiz"):null;return new Promise(X=>{let{m:Q,close:rt}=g("quiz"+(C?" gate":""),`
        <div class="card qz-card">
          <div class="qz-top"><span class="qz-step"></span><div class="qz-bar"><i></i></div></div>
          <h2 class="qz-q"></h2>
          <div class="qz-opts"></div>
          <p class="qz-msg"></p>
        </div>
        ${C?"":`<button class="egg-x" data-x>${an("close")}</button>`}`,{lock:C}),ht=Q.querySelector(".qz-card"),ft=0,dt=0,Pt=()=>{let Bt=I[ft];Q.querySelector(".qz-step").textContent=`${C?"\u5148\u7B54\u5BF9\u624D\u80FD\u62C6\u793C\u7269 \xB7 ":""}\u7B2C ${ft+1} / ${I.length} \u9898`,Q.querySelector(".qz-bar i").style.width=`${ft/I.length*100}%`,Q.querySelector(".qz-q").textContent=Bt.q,Q.querySelector(".qz-msg").textContent="";let pt=Q.querySelector(".qz-opts");pt.innerHTML="",Bt.opts.forEach((bt,Ut)=>{if(!bt)return;let Ht=document.createElement("button");Ht.className="qz-opt",Ht.innerHTML=`<i>${"ABCD"[Ut]}</i><span>${Ke(bt)}</span>`,Ht.onclick=xt=>{if(xt.stopPropagation(),!ht.classList.contains("busy")){if(Ut===(Bt.a||0)){Ht.classList.add("right"),ht.classList.add("busy"),xe(880+ft*60);let _t=Ht.getBoundingClientRect();w(_t.left+_t.width/2,_t.top,10),setTimeout(()=>{ht.classList.remove("busy"),ft++,ft<I.length?(ht.classList.add("next"),setTimeout(()=>{ht.classList.remove("next"),Pt()},220)):It()},750)}else if(dt++,Ht.classList.add("wrong"),Ht.disabled=!0,ht.classList.remove("shake"),ht.offsetWidth,ht.classList.add("shake"),Q.querySelector(".qz-msg").textContent=["\u4E0D\u5BF9\u54E6\uFF0C\u518D\u60F3\u60F3\uFF5E","\u54FC\uFF0C\u8FD9\u90FD\u80FD\u9519\uFF01","\u518D\u7ED9\u4F60\u4E00\u6B21\u673A\u4F1A \u{1F624}","\u8BA4\u771F\u60F3\u60F3\u6211\u4EEC\u7684\u4E8B\uFF01"][Math.min(dt-1,3)],ke(220,.08,.4),navigator.vibrate)try{navigator.vibrate(80)}catch{}}},pt.appendChild(Ht)})},It=()=>{Q.querySelector(".qz-bar i").style.width="100%",ht.innerHTML=`<div class="qz-done"><div class="qz-medal">${dt?"\u{1F497}":"\u{1F4AF}"}</div>
          <h2>${dt?"\u5168\u90E8\u7B54\u5BF9\u5566":"\u6EE1\u5206\uFF01\u4E00\u9898\u90FD\u6CA1\u9519"}</h2>
          <p>${Ke(up(e))}</p>
          ${Y?`<div class="qz-gift"><img src="${Y}" alt=""><span>\u8F7B\u70B9\u63ED\u5F00</span></div>`:""}
          <button class="btn primary block" data-ok>${C?"\u53BB\u62C6\u793C\u7269 \u{1F381}":"\u6536\u4E0B\u4E86"}</button></div>`;let Bt=ht.getBoundingClientRect();w(Bt.left+Bt.width/2,Bt.top+Bt.height/3,40,"\u2665\u2726\u2605"),xe(1046),setTimeout(()=>xe(1318),180),setTimeout(()=>xe(1568),360),ht.querySelector("[data-ok]").onclick=bt=>{bt.stopPropagation(),rt(),X()};let pt=ht.querySelector(".qz-gift");pt&&(pt.onclick=bt=>{if(bt.stopPropagation(),pt.classList.contains("open"))return;pt.classList.add("open"),xe(1046);let Ut=pt.getBoundingClientRect();w(Ut.left+Ut.width/2,Ut.top+Ut.height/2,30,"\u2665\u2726\u2605")})};Pt(),C||Q.addEventListener("click",Bt=>{(Bt.target===Q||Bt.target.closest("[data-x]"))&&X()})})}let H=null,tt=0,et=!1,at=!!r.editor;function lt(){let C=String(e.words||"").split(`
`).map(I=>I.trim()).filter(Boolean);return C.length?C:pn(e).words}function mt(){if(!H||document.hidden||n.querySelector(".egg-modal")||t.focusIdx>=0)return;let C=lt(),I=document.createElement("span");I.className="fw-word",I.textContent=C[Math.floor(Math.random()*C.length)],Math.random()<.5?I.style.left=3+Math.random()*22+"%":I.style.right=3+Math.random()*22+"%",I.style.setProperty("--sway",(Math.random()-.5)*60+"px"),I.style.setProperty("--sz",(.85+Math.random()*.5).toFixed(2)),I.style.animationDuration=9+Math.random()*5+"s",I.onpointerdown=Y=>{if(Y.stopPropagation(),I.classList.contains("pop"))return;let X=I.getBoundingClientRect();I.classList.add("pop"),w(X.left+X.width/2,X.top+X.height/2,12,pn(e).pop),ke(1046+Math.random()*400,.1,.9),setTimeout(()=>I.remove(),500)},I.addEventListener("animationend",()=>I.remove()),H.appendChild(I)}function Et(){let C=e.eggWords&&at;if(C===et&&(!C||tt)){C&&ot();return}if(et=C,clearInterval(tt),tt=0,!C){H?.remove(),H=null;return}H||(H=document.createElement("div"),H.id="float-words",n.appendChild(H)),ot(),mt()}function ot(){clearInterval(tt),tt=setInterval(mt,2600/Math.max(.3,e.wordsDensity||1))}function ut(C=!0){at=C,Et()}let vt=!1,yt=0,gt=null;function R(C){let I=C.accelerationIncludingGravity;!I||I.x==null||(gt&&Math.abs(I.x-gt.x)+Math.abs(I.y-gt.y)+Math.abs(I.z-gt.z)>32&&performance.now()-yt>3500&&(yt=performance.now(),V()),gt={x:I.x,y:I.y,z:I.z})}async function E(){if(!(!e.eggShake||vt||typeof DeviceMotionEvent>"u")){vt=!0;try{if(typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted")return}catch{return}addEventListener("devicemotion",R)}}function V(){if(t.giftRain(innerWidth<600?32:46),setTimeout(()=>t.fireworksShow(3,.3),1800),xe(988),setTimeout(()=>xe(1318),200),navigator.vibrate)try{navigator.vibrate([30,50,30,50,60])}catch{}e.shakeText&&setTimeout(()=>r.toast(e.shakeText,3400),600)}function G(){let C=[];return e.eggWish&&C.push(["wish","\u{1F3EE}","\u8BB8\u613F\u706F","\u5199\u4E0B\u5FC3\u613F\u653E\u98DE\u4E00\u76CF\u706F",x]),e.eggFortune&&C.push(["fortune","\u{1F38B}","\u65B0\u5E74\u7B7E","\u6447\u4E00\u6447\u7B7E\u7B52\u62BD\u4E00\u652F",b]),e.eggCoupon&&C.push(["coupon","\u{1F39F}\uFE0F",bh(e),"\u70B9\u4E00\u5F20\uFF0C\u627E ta \u5151\u73B0",N]),e.eggScratch&&C.push(["scratch","\u{1FA99}",e.scratchTitle||"\u522E\u522E\u4E50","\u522E\u5F00\u6709\u60CA\u559C",z]),e.eggQuiz&&D().length&&!e.quizGate&&C.push(["quiz","\u{1F4AF}","\u9ED8\u5951\u95EE\u7B54",`${D().length} \u9053\u9898\uFF0C\u770B\u770B\u4F60\u591A\u61C2\u6211`,()=>q()]),e.eggShake&&C.push(["shake","\u{1F4F3}","\u793C\u7269\u96E8","\u6447\u4E00\u6447\u624B\u673A\uFF08\u6216\u70B9\u8FD9\u91CC\uFF09",()=>{E(),V()}]),C}function L(){let C=G(),{m:I,close:Y}=g("games",`
      <div class="gm-wrap">
        <h2>\u{1F381} \u5F69\u86CB\u5C0F\u6E38\u620F</h2>
        <div class="gm-grid">${C.map(([X,Q,rt,ht],ft)=>`<button data-g="${X}" style="--d:${ft*.05}s"><span class="gm-ic">${Q}</span><b>${Ke(rt)}</b><small>${Ke(ht)}</small></button>`).join("")}</div>
      </div>
      <button class="egg-x" data-x>${an("close")}</button>`);I.querySelectorAll("[data-g]").forEach(X=>X.onclick=Q=>{Q.stopPropagation();let rt=C.find(ht=>ht[0]===X.dataset.g);Y(),setTimeout(()=>rt[4](),300)})}let B=document.createElement("button");B.id="ui-restore",B.title="\u663E\u793A\u754C\u9762",B.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8z"/><circle cx="12" cy="12" r="3"/></svg>',B.onclick=C=>{C.stopPropagation(),T(!1)},n.appendChild(B);function T(C){n.classList.toggle("ui-hidden",C),C&&(B.classList.add("wake"),setTimeout(()=>B.classList.remove("wake"),2200)),r.onChange&&r.onChange()}function O(){let C=[];return e.eggStar&&e.showStar&&C.push(`\u70B9\u4E00\u70B9\u6811\u9876\u7684${Mh[e.topper]||"\u661F\u661F"}`),e.eggNotes&&C.push("\u6811\u4E0A\u6302\u7740\u5C0F\u4FE1\u5C01"),e.eggBells&&C.push("\u88C5\u9970\u7403\u4F1A\u54CD"),e.eggHearts&&C.push("\u957F\u6309\u5C4F\u5E55"),e.baseGifts&&C.push("\u70B9\u6811\u4E0B\u7684\u793C\u7269"),e.eggWords&&C.push("\u70B9\u98D8\u8FC7\u7684\u5B57"),e.eggShake&&C.push("\u6447\u4E00\u6447\u624B\u673A"),G().length&&C.push("\u5E95\u90E8\u300C\u5F69\u86CB\u300D\u91CC\u6709\u5C0F\u6E38\u620F"),C}function U(){let C=O();C.length&&r.toast(`\u{1F381} \u6811\u4E0A\u85CF\u7740\u5F69\u86CB\uFF1A${C.join(" \xB7 ")}`,4200)}let $=[];function k(){a(),$=e.eggNotes?cp(e):[],t.setNotes($),u(),Et()}k();function J(){if(t.focusIdx>=0)return f(),!0;let C=t.frontPhotoIndex();return C<0||!t.photos.length?!1:(t.focus(C),u(),r.onChange&&r.onChange(),setTimeout(()=>{t.focusIdx===C&&f()},900),!0)}return{hideUI:T,flipOrFocus:J,openCoupons:N,openScratch:z,openQuiz:q,openGames:L,gameList:G,quizList:D,allowWords:ut,armShake:E,giftRain:V,onPick:v,onFocusedTap:()=>f(),onLongPress:y,openWish:x,openFortune:b,announce:U,refresh:k,syncHud:u,renderCounter:a}}var lg=new TextEncoder,Ih=new TextDecoder;function cg(r,t){let e=r.length,n=new Uint8Array(e+3&-4);n.set(r);let i=new Uint32Array(n.buffer),s=new Uint32Array(t.slice(0,16).buffer),o=s[0]|1,a=s[1]|0,l=s[2]|0,c=s[3]|0;for(let h=0;h<i.length;h++){let d=c,u=o;c=l,l=a,a=u,d^=d<<11,d^=d>>>8,o=d^u^u>>>19,i[h]^=o}return n.subarray(0,e)}var qs=async r=>new Uint8Array(await(await fetch("data:application/octet-stream;base64,"+r)).arrayBuffer());var hg=r=>r.replace(/-/g,"+").replace(/_/g,"/")+"===".slice((r.length+3)%4);async function _p(){let r=document.getElementById("xmas-data");if(r)return JSON.parse(r.textContent);let t=document.getElementById("xmas-enc");if(!t)throw new Error("\u6587\u4EF6\u91CC\u6CA1\u6709\u793C\u7269\u6570\u636E");let e=await qs(t.textContent.trim());if(t.dataset.m==="x")return JSON.parse(Ih.decode(cg(e,await qs(t.dataset.k))));let n=location.hash.replace(/^#(k=)?/,"");if(!n)throw new Error("NOKEY");if(!crypto.subtle)throw new Error("\u8BF7\u7528 https \u94FE\u63A5\u6253\u5F00");let i=await crypto.subtle.importKey("raw",await qs(hg(n)),"AES-GCM",!1,["decrypt"]),s;try{s=await crypto.subtle.decrypt({name:"AES-GCM",iv:await qs(t.dataset.iv)},i,e)}catch{throw new Error("NOKEY")}return JSON.parse(Ih.decode(s))}var Lh=r=>String(r||"").normalize("NFKC").toLowerCase().replace(/[\s\-_/\\.,，。、:：'"年月日号]/g,""),ug=15e4,dg=r=>btoa(Array.from(r,t=>String.fromCharCode(t)).join("")),Ph=r=>Uint8Array.from(atob(r),t=>t.charCodeAt(0));async function pg(r,t){let e=await crypto.subtle.importKey("raw",lg.encode(Lh(r)),"PBKDF2",!1,["deriveBits"]);return new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",salt:t,iterations:ug,hash:"SHA-256"},e,256))}async function Dh(r,t,e){let n=e?Ph(e):await pg(t,Ph(r.salt)),i=await crypto.subtle.importKey("raw",n,"AES-GCM",!1,["decrypt"]),s=await crypto.subtle.decrypt({name:"AES-GCM",iv:Ph(r.iv)},i,await qs(r.ct));return{data:JSON.parse(Ih.decode(s)),raw:dg(n)}}var fg=async(r,t)=>(await fetch(`data:${t};base64,${r}`)).blob();function mg(r){return!!Sp(r)}async function Mp(r,t,e="application/octet-stream"){let n=Sp(r);if(n)return fg(n.textContent.trim(),e);let i=await fetch(new URL(r,t));if(!i.ok)throw new Error(`${r}: ${i.status}`);return i.blob()}var oi={bundle:"vendor/mediapipe/vision_bundle.mjs",loader:"vendor/mediapipe/wasm/vision_wasm_internal.js",wasm:"vendor/mediapipe/wasm/vision_wasm_internal.wasm",model:"models/hand_landmarker.task"},bp={[oi.bundle]:"mp-bundle",[oi.loader]:"mp-loader",[oi.wasm]:"mp-wasm",[oi.model]:"mp-model"};function Sp(r){return document.querySelector(`script[data-asset="${r}"]`)||bp[r]&&document.getElementById(bp[r])}function wp(){if(!mg(oi.model))return;let r=async(t,e)=>URL.createObjectURL(await Mp(t,location.href,e));return async()=>{let t=await import(await r(oi.bundle,"text/javascript")),e={wasmLoaderPath:await r(oi.loader,"text/javascript"),wasmBinaryPath:await r(oi.wasm,"application/wasm")},n=new Uint8Array(await(await Mp(oi.model,location.href)).arrayBuffer());return{vision:t,fileset:e,models:[{modelAssetBuffer:n}]}}}var gg=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#ff2442"/><text x="12" y="15.4" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff" font-family="-apple-system,'PingFang SC','Microsoft YaHei',sans-serif">\u5C0F\u7EA2\u4E66</text></svg>`,vg="M13.2 4.5v10.3a3.1 3.1 0 1 1-2.4-3",yg="M13.2 4.5c.5 2.1 2 3.4 4.2 3.6",Uh=(r,t,e)=>`<g transform="translate(${r} ${t})" stroke="${e}"><path d="${vg}"/><path d="${yg}"/></g>`,xg=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#111"/><g fill="none" stroke-width="2.3" stroke-linecap="round">${Uh(-.7,-.7,"#25f4ee")}${Uh(.7,.7,"#fe2c55")}${Uh(0,0,"#fff")}</g></svg>`;function Tp(r){let t=document.getElementById("wm");if(!(r.wmOn&&(r.wmName||r.wmXhs||r.wmDy))){t?.remove();return}if(t||(t=document.createElement("div"),t.id="wm",document.body.appendChild(t)),t.className="wm-"+(r.wmPos||"tl"),t.innerHTML=(r.wmXhs?gg:"")+(r.wmDy?xg:""),r.wmName){let n=document.createElement("span");n.textContent=r.wmName,t.appendChild(n)}t.title=`${r.wmXhs?"\u5C0F\u7EA2\u4E66":""}${r.wmXhs&&r.wmDy?" / ":""}${r.wmDy?"\u6296\u97F3":""}${r.wmName?"\uFF1A"+r.wmName:""}`}var Xs=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ep(r){let{cfg:t,scene:e}=r,n=null,i=!1,s=[],o=(_,M)=>s.push(setTimeout(_,M)),a=()=>{s.forEach(clearTimeout),s=[]},l=()=>!!(t.message||t.toName||t.fromName),c=()=>!!n&&n.classList.contains("show");function h(){let _=new Date,M=_.getMonth()===11&&(_.getDate()===24||_.getDate()===25);return`${_.getFullYear()} \u5E74 ${_.getMonth()+1} \u6708 ${_.getDate()} \u65E5${M?_.getDate()===24?" \xB7 \u5E73\u5B89\u591C":" \xB7 \u5723\u8BDE\u8282":""}`}function d(_,M,{speed:b,done:P}={}){let w=b||Math.max(22,Math.min(80,6e3/Math.max(1,M.length)));_.textContent="",_.classList.add("typing");let F=0,N=()=>{if(!n)return;if(F>=M.length){_.classList.remove("typing"),P&&P();return}_.textContent=M.slice(0,++F);let z=_.closest(".lt-scroll");z&&(z.scrollTop=z.scrollHeight),o(N,/[，。！？、,.!?\n…]/.test(M[F-1])?w*4:w)};N()}function u(){if(!n||!n.classList.contains("lt-text"))return;let _=innerWidth>innerHeight*1.05;if(n.classList.toggle("land",_),n.classList.toggle("port",!_),!(r.canShift&&!r.canShift()))if(_){let M=n.offsetWidth+innerWidth*.05;e.setShift(M/2,0,1),document.documentElement.style.setProperty("--shift",M+"px")}else{let M=innerHeight*.42;e.setShift(0,M/2,innerHeight/Math.max(120,innerHeight-M)*.92),document.documentElement.style.setProperty("--shift","0px")}}function p(){r.canShift&&!r.canShift()||(e.setShift(0,0,1),document.documentElement.style.setProperty("--shift","0px"))}addEventListener("resize",()=>{c()&&u()});function f(){n=document.createElement("section"),n.className="lt-root lt-text",n.innerHTML=`
      <button class="lt-x" title="\u6536\u8D77">\xD7</button>
      ${t.toName?'<p class="lt-to"></p>':""}
      <div class="lt-scroll"><p class="lt-msg"></p></div>
      ${t.fromName?'<p class="lt-sign"></p>':""}`,document.body.appendChild(n),n.querySelector(".lt-x").onclick=v,u(),requestAnimationFrame(()=>n&&n.classList.add("show"));let _=n.querySelector(".lt-to"),M=n.querySelector(".lt-msg"),b=n.querySelector(".lt-sign"),P=()=>{_&&(_.textContent=`To ${t.toName}\uFF1A`),M.textContent=t.message||"",b&&(b.textContent=`\u2014\u2014 ${t.fromName}`,b.classList.add("on"))};if(i){P(),u();return}i=!0;let w=()=>{b&&(b.textContent=`\u2014\u2014 ${t.fromName}`,b.classList.add("on"))},F=()=>t.message?d(M,t.message,{done:()=>o(w,300)}):w();o(()=>_?d(_,`To ${t.toName}\uFF1A`,{speed:90,done:()=>o(F,350)}):F(),500)}function g(_){n=document.createElement("div"),n.className="lt-root lt-modal"+(_?" with-env":"");let M=new Date().getFullYear();n.innerHTML=`
      <div class="lt-stage">
        ${_?'<div class="lt-env lt-env-b"><div class="lt-env-back"></div><div class="lt-env-flap"></div></div>':""}
        <article class="lt-paper">
          <i class="lt-corner tl"></i><i class="lt-corner tr"></i><i class="lt-corner bl"></i><i class="lt-corner br"></i>
          <p class="lt-orn"><span></span>\u2726<span></span></p>
          <p class="lt-kicker">MERRY CHRISTMAS \xB7 ${M}</p>
          <h2 class="lt-title">${Xs(t.letterTitle||"\u5723\u8BDE\u5FEB\u4E50")}</h2>
          <div class="lt-scroll">
            ${t.toName?`<p class="lt-to">\u4EB2\u7231\u7684 ${Xs(t.toName)}\uFF1A</p>`:""}
            <p class="lt-msg"></p>
          </div>
          <div class="lt-sign">${t.fromName?`<b>${Xs(t.fromName)} \xB7 \u656C\u4E0A</b>`:""}<small>${h()}</small></div>
          <button class="lt-ok">${Xs(t.letterButton||"\u6536\u4E0B\u8FD9\u4EFD\u5FC3\u610F")} \u2726</button>
        </article>
        ${_?`<div class="lt-env lt-env-f"><div class="lt-env-front"></div>
          <button class="lt-seal" title="\u62C6\u5F00">${Xs((t.toName||"\u2665").slice(0,1))}</button><p class="lt-env-tip">\u8F7B\u70B9\u706B\u6F06\uFF0C\u62C6\u5F00\u8FD9\u5C01\u4FE1</p></div>`:""}
      </div>`,document.body.appendChild(n);let b=n.querySelector(".lt-msg");n.querySelector(".lt-ok").onclick=v,n.addEventListener("click",N=>{N.target===n&&n.classList.contains("free")&&v()});let P=()=>{if(i||!t.message){b.textContent=t.message||"",n.querySelector(".lt-sign").classList.add("on"),n.querySelector(".lt-ok").classList.add("on");return}i=!0,d(b,t.message,{done:()=>{n.querySelector(".lt-sign").classList.add("on"),o(()=>n&&n.querySelector(".lt-ok").classList.add("on"),400)}})};if(requestAnimationFrame(()=>requestAnimationFrame(()=>n&&n.classList.add("show"))),!_){n.classList.add("free"),Wr(.4),o(P,700);return}let w=!1,F=()=>{w||!n||(w=!0,n.classList.add("open"),Wr(.5),o(()=>n&&n.classList.add("rise"),650),o(()=>{n&&(n.classList.add("free"),xe(988))},1500),o(P,2300))};n.querySelector(".lt-seal").onclick=N=>{N.stopPropagation(),F()},n.querySelector(".lt-env-f").onclick=F,o(F,3200)}function m(){l()&&(c()||(a(),n?.remove(),t.letterStyle==="text"?f():g(t.letterStyle!=="card"),r.onChange&&r.onChange()))}function v(){if(!n)return;let _=n;a(),_.classList.remove("show"),_.classList.add("closing"),_.classList.contains("lt-text")&&p(),setTimeout(()=>_.remove(),600),n=null,r.onChange&&r.onChange()}function y(){c()?v():m()}function x(){v(),i=!1}return{open:m,close:v,toggle:y,isOpen:c,reset:x,has:l}}var Ri=r=>`${(+r).toFixed(1)}\xD7`,Ap=r=>`${Math.round(r*100)}%`,Ue=(r,t,e,n,i,s)=>({type:"range",key:r,label:t,min:e,max:n,step:i,fmt:s}),Nh=(r,t)=>({type:"toggle",key:r,label:t}),_g=(r,t)=>({type:"color",key:r,label:t}),Do=r=>({type:"sec",title:r}),Uo={gesture:{name:"\u624B\u52BF",items:[Ue("sensitivity","\u634F\u5408\u7075\u654F\u5EA6",.6,1.6,.05,Ri),Ue("handRotate","\u79FB\u52A8\u624B\u638C\u65CB\u8F6C\uFF080 = \u5173\u95ED\uFF09",0,3,.1,Ri),Ue("waveSpin","\u5DE6\u53F3\u6446\u624B\u7529\u52A8\uFF080 = \u5173\u95ED\uFF09",0,3,.1,Ri),Nh("showPreview","\u663E\u793A\u6444\u50CF\u5934\u5C0F\u7A97"),Do("\u624B\u52BF \u2192 \u52A8\u4F5C"),{type:"mapping"}]},fx:{name:"\u7279\u6548",items:[Ue("scatterRange","\u6563\u5F00\u8303\u56F4",.6,1.8,.05,Ri),Ue("morphSpeed","\u53D8\u5F62\u901F\u5EA6",.3,3,.1,Ri),Do("\u5149\u6548"),Ue("bloom","\u8F89\u5149\u5F3A\u5EA6",0,3,.05,r=>(+r).toFixed(2)),Ue("twinkle","\u95EA\u70C1",0,1.5,.05,Ap),Ue("particleSize","\u7C92\u5B50\u5927\u5C0F",.4,2.5,.05,Ri),Ue("autoRotate","\u81EA\u52A8\u65CB\u8F6C\uFF08\u8D1F\u6570\u53CD\u5411\uFF09",-1,1,.05,r=>(+r).toFixed(2)),Do("\u6C1B\u56F4"),Ue("snow","\u96EA\u82B1\u6570\u91CF",0,5e3,100,r=>r),Ue("snowSpeed","\u4E0B\u96EA\u901F\u5EA6",0,3,.1,Ri),Nh("showStarfield","\u8FDC\u5904\u661F\u7A7A"),Nh("showAurora","\u6781\u5149"),_g("auroraColor","\u6781\u5149\u989C\u8272")]},shape:{name:"\u6811\u578B",items:[Ue("height","\u9AD8\u5EA6",6,14,.5,r=>r),Ue("width","\u5BBD\u5EA6",2.5,6,.1,r=>(+r).toFixed(1)),Ue("particles","\u7C92\u5B50\u6570\u91CF",4e3,6e4,1e3,r=>`${Math.round(r/1e3)}k`),Ue("layers","\u5C42\u6570\uFF08\u5C42\u53E0 / \u5EFA\u6A21\u6811\uFF09",3,10,1,r=>r),Do("\u88C5\u9970"),Ue("ornaments","\u88C5\u9970\u6570\u91CF",0,400,5,r=>r),Ue("ornamentSize","\u88C5\u9970\u5927\u5C0F",.4,2,.05,Ri),Ue("giftRatio","\u793C\u7269\u76D2\u6BD4\u4F8B",0,.7,.05,Ap)]}},Rp=r=>"g"+r[0].toUpperCase()+r.slice(1),Cp={particles:"P",layers:"POL",height:"POL",width:"POL",ornaments:"O",ornamentSize:"O",giftRatio:"O",scatterRange:"X",snow:"N",quality:"QPO"};function Pp(r){let t=[];for(let e of r)for(let n of Uo[e].items)if(n.key&&t.push(n.key),n.type==="mapping")for(let i of Object.keys(Ws))t.push(Rp(i));return t}var Ce=(r,t={},...e)=>{let n=document.createElement(r);for(let[i,s]of Object.entries(t))s!=null&&(i==="class"?n.className=s:i.startsWith("on")?n[i]=s:n.setAttribute(i,s));for(let i of e)i!=null&&n.append(i);return n};function Ip(r,t,e){let n=document.createDocumentFragment();for(let i of Uo[r].items){if(i.type==="sec"){n.append(Ce("div",{class:"sec-title"},i.title));continue}if(i.type==="range"){let s=t[i.key]??Ei[i.key],o=Ce("span",{class:"val"},String(i.fmt(s))),a=Ce("input",{type:"range",min:i.min,max:i.max,step:i.step});a.value=s;let l=()=>a.style.setProperty("--p",`${(a.value-i.min)/(i.max-i.min)*100}%`);l(),a.oninput=()=>{let c=parseFloat(a.value);o.textContent=i.fmt(c),l(),e(i.key,c)},n.append(Ce("div",{class:"ctl"},Ce("label",{},i.label),o,a))}else if(i.type==="toggle"){let s=Ce("input",{type:"checkbox"});s.checked=!!(t[i.key]??Ei[i.key]),s.onchange=()=>e(i.key,s.checked),n.append(Ce("div",{class:"ctl"},Ce("label",{},i.label),Ce("label",{class:"switch"},s,Ce("span"))))}else if(i.type==="color"){let s=Ce("input",{type:"color"});s.value=t[i.key]??Ei[i.key],s.oninput=()=>e(i.key,s.value),n.append(Ce("div",{class:"ctl"},Ce("label",{},i.label),Ce("div",{class:"color"},s)))}else if(i.type==="mapping")for(let[s,o]of Object.entries(Ws)){let a=Rp(s),l=Ce("select");for(let[c,h]of Object.entries(Co))l.append(Ce("option",{value:c},h));l.value=t[a]??Ei[a],l.onchange=()=>e(a,l.value),n.append(Ce("div",{class:"map-row"},Ce("span",{class:"emo"},o.icon),Ce("span",{},o.name),l))}}return n}async function Mg(r){let t="gift-pass-"+r.salt,e=localStorage.getItem(t);if(e)try{return(await Dh(r,null,e)).data}catch{localStorage.removeItem(t)}let n=document.getElementById("boot");n.innerHTML="";let i=document.createElement("form");i.className="pass-lock",i.innerHTML=`<div class="pl-ic">\u{1F381}</div><h2>\u6709\u4E00\u4EFD\u793C\u7269\u5728\u7B49\u4F60</h2><p class="pl-hint"></p>
    <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="\u8F93\u5165\u53E3\u4EE4" required>
    <button>\u6253\u5F00\u793C\u7269</button><p class="pl-err"></p>`,i.querySelector(".pl-hint").textContent=r.hint?"\u63D0\u793A\uFF1A"+r.hint:"\u8BF7\u8F93\u5165\u9001\u793C\u4EBA\u544A\u8BC9\u4F60\u7684\u53E3\u4EE4",n.appendChild(i);let s=i.querySelector("input"),o=i.querySelector(".pl-err"),a=i.querySelector("button");return setTimeout(()=>s.focus(),300),new Promise(l=>{i.onsubmit=async c=>{if(c.preventDefault(),!!Lh(s.value)){a.disabled=!0,o.textContent="";try{let{data:h,raw:d}=await Dh(r,s.value);try{localStorage.setItem(t,d)}catch{}i.classList.add("ok"),setTimeout(()=>{n.innerHTML="\u6B63\u5728\u6253\u5F00\u793C\u7269\u2026",l(h)},450)}catch{o.textContent="\u53E3\u4EE4\u4E0D\u5BF9\uFF0C\u518D\u60F3\u60F3\uFF5E",i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake"),navigator.vibrate&&navigator.vibrate(60),a.disabled=!1,s.select()}}}})}var ln;try{ln=await _p()}catch(r){let t=document.getElementById("boot");throw t&&(t.innerHTML=r.message==="NOKEY"?'<div style="text-align:center;line-height:2;letter-spacing:.1em">\u{1F381}<br>\u94FE\u63A5\u4E0D\u5B8C\u6574\uFF0C\u6253\u4E0D\u5F00\u8FD9\u4EFD\u793C\u7269<br><small style="opacity:.6">\u8BF7\u590D\u5236\u5B8C\u6574\u7684\u94FE\u63A5\uFF08\u5305\u62EC # \u540E\u9762\u7684\u90E8\u5206\uFF09\u518D\u6253\u5F00</small></div>':`<div style="text-align:center;line-height:2">\u{1F381}<br>\u793C\u7269\u6253\u4E0D\u5F00\u4E86\uFF1A${String(r.message||r).replace(/</g,"&lt;")}</div>`),r}ln.locked&&(ln=await Mg(ln.locked));var Nt={...Ei,...ln.cfg},Gh=Nt.exportGestures?["gesture","fx"]:["fx"],bg=new Set(Pp(Gh)),zh="gift-tune-"+[...JSON.stringify(ln.cfg)].reduce((r,t)=>r*31+t.charCodeAt(0)|0,7).toString(36),$i={};try{$i=JSON.parse(localStorage.getItem(zh)||"{}")}catch{$i={}}for(let[r,t]of Object.entries($i))bg.has(r)&&(Nt[r]=t);document.title=(Nt.toName?`\u9001\u7ED9${Nt.toName}\u7684\u5723\u8BDE\u793C\u7269`:"\u4E00\u4EFD\u5723\u8BDE\u793C\u7269")+" \u{1F381}";var Ne=r=>document.querySelector(r),Sg={toggle:'<path d="M12 2l3.5 6h-2l3.5 6h-2.5l3.5 6H6l3.5-6H7l3.5-6h-2z"/><path d="M12 20v2"/>',fireworks:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',letter:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',wish:'<path d="M8 4h8l2 5-2 9H8L6 9z"/><path d="M6 9h12M12 18v3M10 21h4"/>',games:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8c-1.5-3-5-4-5.5-2S9 8 12 8zM12 8c1.5-3 5-4 5.5-2S15 8 12 8z"/>',fortune:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',gesture:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',tune:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',hide:'<path d="M9.9 4.24A9 9 0 0 1 12 4c7 0 10 8 10 8a13.2 13.2 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.39-1.61"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24M2 2l20 20"/>',replay:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',theme:'<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'},on=(r,t)=>`<button data-act="${r}" title="${t}"><svg viewBox="0 0 24 24">${Sg[r]}</svg><span>${t}</span></button>`,kh=!!(Nt.message||Nt.toName||Nt.fromName),wg=Object.keys(Ti.classic).filter(r=>r!=="name"),Tg=Object.fromEntries(wg.map(r=>[r,Nt[r]])),Oo=[{key:Nt.theme,colors:Tg,name:Ti[Nt.theme]?.name||"\u539F\u6765\u7684\u914D\u8272"},...(Nt.themePool||[]).filter(r=>Ti[r]&&r!==Nt.theme).map(r=>{let{name:t,...e}=Ti[r];return{key:r,colors:e,name:t}})],Oh=0;function Eg(){let r=[Nt.eggWish,Nt.eggFortune,Nt.eggCoupon,Nt.eggScratch,Nt.eggQuiz&&!Nt.quizGate&&(Nt.quiz||[]).length,Nt.eggShake].filter(Boolean).length;return r?r===1&&Nt.eggWish?on("wish","\u8BB8\u613F"):r===1&&Nt.eggFortune?on("fortune","\u62BD\u7B7E"):on("games","\u5F69\u86CB"):""}function Ag(){if(!Nt.unlockOn||!Nt.unlockDate)return Promise.resolve();let r=new Date(`${Nt.unlockDate}T${Nt.unlockTime||"00:00"}:00`);if(isNaN(r)||r<=new Date)return Promise.resolve();let t=document.createElement("div");t.className="time-lock";let e=n=>String(n).padStart(2,"0");return t.innerHTML=`<div class="tl-gift">\u{1F381}</div><p class="tl-to"></p><h2></h2>
    <div class="tl-cd"><span><b data-u="d">0</b><small>\u5929</small></span><span><b data-u="h">00</b><small>\u65F6</small></span><span><b data-u="m">00</b><small>\u5206</small></span><span><b data-u="s">00</b><small>\u79D2</small></span></div>
    <p class="tl-at"></p>`,t.querySelector("h2").textContent=Nt.unlockText||"\u793C\u7269\u8FD8\u5728\u8DEF\u4E0A\uFF0C\u5230\u65F6\u95F4\u624D\u80FD\u62C6\u5F00\u54E6",t.querySelector(".tl-to").textContent=Nt.toName?`To ${Nt.toName}`:"",t.querySelector(".tl-at").textContent=`${r.getMonth()+1} \u6708 ${r.getDate()} \u65E5 ${e(r.getHours())}:${e(r.getMinutes())} \u51C6\u65F6\u5F00\u542F`,document.body.appendChild(t),document.getElementById("boot")?.remove(),t.querySelector(".tl-gift").onclick=n=>{let i=n.currentTarget;i.classList.remove("wig"),i.offsetWidth,i.classList.add("wig")},new Promise(n=>{let i=()=>{let o=r-new Date;if(o<=0){clearInterval(s),t.classList.add("open"),setTimeout(()=>{t.remove(),n()},900);return}let a=Math.floor(o/864e5),l=Math.floor(o/36e5)%24,c=Math.floor(o/6e4)%60,h=Math.floor(o/1e3)%60;t.querySelector("[data-u=d]").textContent=a,t.querySelector("[data-u=h]").textContent=e(l),t.querySelector("[data-u=m]").textContent=e(c),t.querySelector("[data-u=s]").textContent=e(h)},s=setInterval(i,1e3);i()})}document.body.insertAdjacentHTML("afterbegin",`
  <canvas id="scene" aria-label="3D \u5723\u8BDE\u6811"></canvas>
  <div id="vignette"></div>
  <header id="greeting" class="pos-${Nt.textPos} pre"><h1 id="title"></h1><p id="subtitle"></p></header>
  <div id="toast" role="status"></div>
  <div id="hand-cursor"></div>
  <div id="cam" class="hidden"><video id="video" playsinline muted></video><canvas id="cam-overlay"></canvas><div id="cam-label">\u7B49\u5F85\u624B\u52BF\u2026</div></div>
  <nav id="dock" aria-label="\u5DE5\u5177\u680F" style="opacity:0">
    ${on("toggle","\u6563\u5F00")}${Nt.exportGestures?on("gesture","\u624B\u52BF"):""}${on("fireworks","\u70DF\u82B1")}${Oo.length>1?on("theme","\u6362\u8272"):""}${Eg()}${on("music","\u97F3\u4E50")}${kh?on("letter","\u4FE1"):""}${on("tune","\u8C03\u8282")}${on("hide","\u9690\u85CF")}${on("replay","\u91CD\u64AD")}${document.fullscreenEnabled||document.webkitFullscreenEnabled?on("fullscreen","\u5168\u5C4F"):""}
  </nav>`);Tp(Nt);Ne("#title").textContent=Nt.title;Ne("#subtitle").textContent=Nt.subtitle;Nt.showText||(Ne("#greeting").style.display="none");var Lp={"great-vibes":"'Great Vibes', cursive",dancing:"'Dancing Script', cursive",cinzel:"'Cinzel', serif",kai:"'Kaiti SC','STKaiti','KaiTi','\u6977\u4F53',serif",song:"'Songti SC','STSong','SimSun',serif",sans:"-apple-system,'PingFang SC','Microsoft YaHei',sans-serif"},Vh=Lp[Nt.font]||Lp["great-vibes"];document.documentElement.style.setProperty("--title-font",Vh);document.documentElement.style.setProperty("--accent",Nt.textColor);Nt.font==="cinzel"&&document.body.classList.add("font-cinzel");var Ft=new Eo(Ne("#scene"),Nt);window.__gift={scene:Ft,get extras(){return Pe},get music(){return Pn},doAction:r=>qh(r),get letter(){return js}};var js=Ep({cfg:Nt,scene:Ft,onChange:()=>In()}),Rg=()=>js.open();Ft.group.visible=!1;var Pn=new Ao;Pn.setVolume(Nt.musicVolume);Xd(Pn);var Fh=new Map,Op=r=>{if(r.startsWith("photo:")){let t=+r.slice(6);return(ln.photos||[])[t]?.voice||null}return(ln.voices||{})[r]||null},Cg=r=>!!Op(r);async function Pg(r){if(Fh.has(r))return Fh.get(r);let t=Op(r);if(!t)return null;let e=t;try{e=URL.createObjectURL(await(await fetch(t)).blob())}catch{}return Fh.set(r,e),e}async function Ig(){if(ln.music)try{Pn.setCustom(await(await fetch(ln.music)).blob()),Pn.source="custom"}catch{}}async function Lg(){let r=[],t=ln.photos||[];for(let n=0;n<t.length;n++){let i=t[n],s=new Image;s.src=i.src;try{await s.decode()}catch{continue}let o={type:"none"};if(i.back&&i.back.type==="photo"){let a=new Image;a.src=i.back.src;try{await a.decode(),o={type:"photo",text:i.back.text||"",image:a}}catch{}}else i.back&&(o={type:i.back.type,text:i.back.text});r.push({image:s,caption:i.caption,id:String(n),back:o,voice:!!i.voice})}try{await document.fonts.load(`40px ${Vh}`)}catch{}let e=r;Ft.setPhotoSources(e,Vh)}var Dp;function Wh(r,t=1600){let e=Ne("#toast");e.textContent=r,e.classList.add("low","show"),clearTimeout(Dp),Dp=setTimeout(()=>e.classList.remove("show"),t)}var Ho=dp({scene:Ft,cfg:Nt,toast:r=>Wh(r),onChange:()=>In(),doAction:r=>qh(r),assets:wp()}),Bh=Object.keys(Ti);function qh(r){if(Io()&&["tree","scatter","toggle","focus","next","prev","flip"].includes(r)){Th();return}switch(r){case"tree":Ft.setState("tree");break;case"scatter":Ft.setState("scatter");break;case"toggle":Ft.setState(Ft.state==="tree"?"scatter":"tree");break;case"focus":Ft.focus(Ft.focusIdx>=0?Ft.focusIdx+1:Ft.frontPhotoIndex());break;case"next":Ft.focus(Ft.focusIdx>=0?Ft.focusIdx+1:Ft.frontPhotoIndex());break;case"prev":Ft.focus(Ft.focusIdx>=0?Ft.focusIdx-1:Ft.frontPhotoIndex());break;case"music":Pn.toggle();break;case"fireworks":Ft.fireworksShow(5,.3);break;case"flip":Pe.flipOrFocus();break;case"theme":{let t,e,n;Oo.length>1?(Oh=(Oh+1)%Oo.length,{key:n,colors:e,name:t}=Oo[Oh]):(n=Bh[(Bh.indexOf(Nt.theme)+1)%Bh.length],{name:t,...e}=Ti[n]),Object.assign(Nt,e,{theme:n}),Ft.buildBackground(),Ft.buildParticles(),Ft.buildOrnaments(),Ft.buildStar(),Ft.buildBaseGifts(),Ft.bloomKick=Math.max(Ft.bloomKick||0,.35),Ft.sweepRing?.(),document.documentElement.style.setProperty("--accent",Nt.textColor),Wh(`\u4E3B\u9898\uFF1A${t}`);break}}In()}function Up(r){let t=Cp[r]||"";t.includes("P")&&Ft.buildParticles(),t.includes("O")&&(Ft.buildOrnaments(),Ft.buildBaseGifts()),t.includes("N")&&Ft.buildSnow(),t.includes("X")&&!t.includes("P")&&Ft.reshapeScatter(),(t.includes("P")||t.includes("L"))&&Ft.layoutPhotos(),r==="showPreview"&&Ho.running&&Ne("#cam").classList.toggle("hidden",!Nt.showPreview)}var No=Gh[0];function Dg(){let r=Ne("#panel");r||(document.body.insertAdjacentHTML("beforeend",`<aside id="panel" class="tune-panel" aria-label="\u8C03\u8282">
      <div class="panel-head"><div class="grab"></div><h2>\u8C03\u8282</h2><button class="icon-btn" data-close title="\u5173\u95ED"><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
      <div class="tabs" role="tablist"></div><div class="panel-body"></div></aside>`),r=Ne("#panel"),r.querySelector("[data-close]").onclick=()=>r.classList.remove("open"));let t=r.querySelector(".tabs"),e=r.querySelector(".panel-body"),n=()=>{t.innerHTML="";for(let o of Gh){let a=document.createElement("button");a.textContent=Uo[o].name,a.className=o===No?"on":"",a.onclick=()=>{No=o,n()},t.append(a)}e.innerHTML="";let i=document.createElement("p");i.className="hint",i.textContent=No==="gesture"?"\u6253\u5F00\u300C\u624B\u52BF\u300D\u540E\uFF0C\u5BF9\u7740\u6444\u50CF\u5934\u505A\u52A8\u4F5C\u3002\u6BCF\u4E2A\u624B\u52BF\u505A\u4EC0\u4E48\uFF0C\u90FD\u53EF\u4EE5\u81EA\u5DF1\u6362\u3002":"\u8C03\u6210\u4F60\u559C\u6B22\u7684\u6837\u5B50\uFF0C\u53EA\u4FDD\u5B58\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002",e.append(i,Ip(No,Nt,(o,a)=>{Nt[o]=a,$i[o]=a;try{localStorage.setItem(zh,JSON.stringify($i))}catch{}Up(o)}));let s=document.createElement("button");s.className="btn block",s.textContent="\u6062\u590D\u539F\u6837",s.style.marginTop="16px",s.onclick=()=>{let o=Object.keys($i);$i={};try{localStorage.removeItem(zh)}catch{}for(let a of o)Nt[a]=a in ln.cfg?ln.cfg[a]:Ei[a],Up(a);n()},e.append(s)};n(),requestAnimationFrame(()=>r.classList.add("open"))}function In(){let r=Ne("[data-act=gesture]");r&&r.classList.toggle("on",Ho.running),Ne("[data-act=toggle] span").textContent=Ft.state==="scatter"||Ft.state==="focus"?"\u6210\u6811":"\u6563\u5F00",Ne("[data-act=music]").classList.toggle("on",Pn.playing),Ne("#vignette").classList.toggle("on",Ft.focusIdx>=0);let t=Ne("[data-act=letter]");t&&t.classList.toggle("on",js.isOpen())}function Xh(){if(Io()){Th();return}Ft.setState(Ft.state==="tree"?"scatter":"tree"),In()}Ne("#dock").addEventListener("click",r=>{let t=r.target.closest("button");if(t)switch(t.dataset.act){case"toggle":Xh();break;case"fireworks":Ft.fireworksShow(5,.3);break;case"theme":qh("theme");break;case"music":Pn.toggle(),In();break;case"letter":js.toggle();break;case"hide":Pe.hideUI(!0);break;case"tune":Dg();break;case"wish":Pe.openWish();break;case"fortune":Pe.openFortune();break;case"games":Pe.openGames();break;case"gesture":Ho.toggle();break;case"replay":Og();break;case"fullscreen":{let e=document,n=e.documentElement;try{!e.fullscreenElement&&!e.webkitFullscreenElement?(n.requestFullscreen||n.webkitRequestFullscreen)?.call(n)?.catch?.(()=>{}):(e.exitFullscreen||e.webkitExitFullscreen)?.call(e)}catch{}break}}});var Pe=xp({scene:Ft,cfg:Nt,getVoice:Pg,hasVoice:Cg,toast:(r,t=2600)=>Wh(r,t),onChange:()=>In()});pp(Ft,Ne("#scene"),{onToggle:Xh,onChange:In,onPick:(r,t)=>!Io()&&Pe.onPick(r,t),onFocusedTap:()=>Pe.onFocusedTap(),onLongPress:(r,t)=>Pe.onLongPress(r,t)});addEventListener("resize",()=>Ft.resize());addEventListener("keydown",r=>{r.target.matches&&r.target.matches("input, textarea, select")||(r.key===" "&&(r.preventDefault(),Xh()),r.key==="ArrowRight"&&Ft.focus(Ft.focusIdx>=0?Ft.focusIdx+1:Ft.frontPhotoIndex()),r.key==="ArrowLeft"&&Ft.focus(Ft.focusIdx>=0?Ft.focusIdx-1:Ft.frontPhotoIndex()),r.key==="Escape"&&(Ft.unfocus(),Pe.hideUI(!1)),(r.key==="h"||r.key==="H")&&Pe.hideUI(!document.body.classList.contains("ui-hidden")),In())});var mn=null;function Ug(){mn||(mn={t:0,n:0,wait:1.5})}var Hh=["high","medium","low"];function Ng(r){if(!mn||document.hidden||window.__noAutoQuality)return;if(mn.wait>0){mn.wait-=r;return}if(mn.t+=r,mn.n++,mn.t<3)return;let t=mn.n/mn.t,e=Hh.indexOf(Nt.quality);t<32&&e>=0&&e<Hh.length-1?(Nt.quality=Hh[e+1],Ft.setQuality(),Nt.quality==="low"&&Nt.snow>600&&(Nt.snow=600,Ft.buildSnow()),mn={t:0,n:0,wait:1}):mn={done:!0,wait:1e9}}var Bo=performance.now();function Fo(r){let t=Math.min(.05,(r-Bo)/1e3);Bo=r,Ng((r-(Fo.prev||r))/1e3),Fo.prev=r,Ho.update(r,t),Ft.update(t),requestAnimationFrame(Fo)}document.addEventListener("visibilitychange",()=>{Bo=performance.now()});async function Fp(){Ne("#dock").style.opacity="0",js.close(),await mp(Ft,Nt),Ne("#dock").style.transition="opacity .8s",Ne("#dock").style.opacity="1",In(),kh&&setTimeout(Rg,1500),Pe.allowWords(!0),Ug(),Np||(Np=!0,setTimeout(()=>Pe.announce(),kh?5e3:2e3))}var Np=!1;async function Og(){Eh(),Pe.allowWords(!1),Ft.group.visible=!1,await Ch(Nt,{onFirstTap:()=>Pe.armShake()}),Fp()}(async function(){if(await Promise.all([Lg(),Ig()]),requestAnimationFrame(t=>{Bo=t,Fo(t)}),await Ag(),document.getElementById("boot")?.remove(),Nt.eggQuiz&&Nt.quizGate&&Pe.quizList().length&&await Pe.openQuiz({gate:!0}),Nt.giftEnabled)await Ch(Nt,{onFirstTap:()=>{Pe.armShake(),Nt.musicOn&&(Pn.play(),In())}});else{let t=()=>{Pe.armShake(),Nt.musicOn&&!Pn.playing&&(Pn.play(),In()),removeEventListener("pointerdown",t)};addEventListener("pointerdown",t)}Fp()})();
