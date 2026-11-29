var Gf=Object.defineProperty;var Wf=(o,e,t)=>e in o?Gf(o,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[e]=t;var oh=(o,e,t)=>Wf(o,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();const oc="187",Xf=0,ah=1,qf=2,Sr=1,ud=2,Ds=3,wn=0,xi=1,ui=2,It=0,Os=1,rs=2,lh=3,ch=4,ac=5,Ri=100,Yf=101,Kf=102,$f=103,Zf=104,ns=200,jf=201,Jf=202,Qf=203,dd=204,fd=205,$o=206,ep=207,Zo=208,tp=209,ip=210,np=211,sp=212,rp=213,op=214,ml=0,gl=1,_l=2,Ar=3,vl=4,xl=5,yl=6,Ml=7,pd=0,ap=1,lp=2,Mn=0,lc=1,cc=2,hc=3,da=4,uc=5,dc=6,fc=7,hh="attached",cp="detached",md=300,Vs=301,Rr=302,Vo=303,Sa=304,fi=1e3,Pi=1001,jo=1002,wt=1003,gd=1004,xr=1005,Rt=1006,Go=1007,Ii=1008,_i=1009,_d=1010,vd=1011,Cr=1012,pc=1013,nn=1014,di=1015,Ct=1016,mc=1017,gc=1018,Vn=1020,xd=35902,yd=35899,Md=1021,Sd=1022,Li=1023,Gn=1026,en=1027,fa=1028,_c=1029,os=1030,vc=1031,xc=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Sl=35840,bl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Pl=37489,Jo=37490,Il=37491,Ll=37808,Dl=37809,Nl=37810,Fl=37811,Ul=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,Kl=36495,$l=36283,Zl=36284,Qo=36285,jl=36286,bd=2200,yc=2201,hp=2202,Pr=2300,Ir=2301,ba=2302,uh=2303,Ns=2400,Fs=2401,ea=2402,Mc=2500,up=2501,dp=0,wd=1,Jl=2,fp=3200,ta=0,pp=1,zn="",Lt="srgb",Gt="srgb-linear",ia="linear",rt="srgb",wa=7680,mp=519,gp=512,_p=513,vp=514,Ed=515,xp=516,yp=517,Td=518,Ad=519,Rd=35044,dh="300 es",Vi=2e3,Lr=2001;function Mp(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Sp(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Dr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function bp(){const o=Dr("canvas");return o.style.display="block",o}const fh={};function na(...o){const e="THREE."+o.shift();console.log(e,...o)}function Cd(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=o[1];t&&t.isStackTrace?o[0]+=" "+t.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Le(...o){o=Cd(o);const e="THREE."+o.shift();{const t=o[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...o)}}function He(...o){o=Cd(o);const e="THREE."+o.shift();{const t=o[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...o)}}function Bs(...o){const e=o.join(" ");e in fh||(fh[e]=!0,Le(...o))}function wp(o,e,t){return new Promise(function(i,n){function s(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:n();break;case o.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const Ep={[ml]:ml,[_l]:yl,[vl]:vl,[Ar]:xl,[gl]:gl,[yl]:_l,[Ml]:Ml,[xl]:Ar};class En{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,e);e.target=null}}}const ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ph=1234567;const br=Math.PI/180,Gs=180/Math.PI;function sn(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[o&255]+ri[o>>8&255]+ri[o>>16&255]+ri[o>>24&255]+"-"+ri[e&255]+ri[e>>8&255]+"-"+ri[e>>16&15|64]+ri[e>>24&255]+"-"+ri[t&63|128]+ri[t>>8&255]+"-"+ri[t>>16&255]+ri[t>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Ze(o,e,t){return Math.max(e,Math.min(t,o))}function Sc(o,e){return(o%e+e)%e}function Tp(o,e,t,i,n){return i+(o-e)*(n-i)/(t-e)}function Ap(o,e,t){return o!==e?(t-o)/(e-o):0}function wr(o,e,t){return(1-t)*o+t*e}function Rp(o,e,t,i){return wr(o,e,1-Math.exp(-t*i))}function Cp(o,e=1){return e-Math.abs(Sc(o,e*2)-e)}function Pp(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Ip(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Lp(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Dp(o,e){return o+Math.random()*(e-o)}function Np(o){return o*(.5-Math.random())}function Fp(o){o!==void 0&&(ph=o);let e=ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Up(o){return o*br}function Op(o){return o*Gs}function Bp(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function zp(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Pd(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function kp(o,e,t,i,n){const s=Math.cos,r=Math.sin,a=s(t/2),l=r(t/2),c=s((e+i)/2),h=r((e+i)/2),d=s((e-i)/2),u=r((e-i)/2),f=s((i-e)/2),p=r((i-e)/2);switch(n){case"XYX":o.set(a*h,l*d,l*u,a*c);break;case"YZY":o.set(l*u,a*h,l*d,a*c);break;case"ZXZ":o.set(l*d,l*u,a*h,a*c);break;case"XZX":o.set(a*h,l*p,l*f,a*c);break;case"YXY":o.set(l*f,a*h,l*p,a*c);break;case"ZYZ":o.set(l*p,l*f,a*h,a*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function pa(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bc(o,e){if(e.constructor===Float32Array)return o;const t=pa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/t,-1)}function wc(o,e){if(e.constructor===Float32Array)return o;const t=pa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*t)}const sa={DEG2RAD:br,RAD2DEG:Gs,generateUUID:sn,clamp:Ze,euclideanModulo:Sc,mapLinear:Tp,inverseLerp:Ap,lerp:wr,damp:Rp,pingpong:Cp,smoothstep:Pp,smootherstep:Ip,randInt:Lp,randFloat:Dp,randFloatSpread:Np,seededRandom:Fp,degToRad:Up,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:zp,floorPowerOfTwo:Pd,setQuaternionFromProperEuler:kp,normalize:wc,denormalize:bc},Xc=class Xc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*n+e.x,this.y=s*n+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xc.prototype.isVector2=!0;let we=Xc,Si=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,r,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[r+0],f=s[r+1],p=s[r+2],_=s[r+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+_*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+_*a;const v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,r){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[r],u=s[r+1],f=s[r+2],p=s[r+3];return e[t]=a*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-a*f,e[t+2]=c*p+h*f+a*u-l*d,e[t+3]=h*p-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),f=l(n/2),p=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-n)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(s+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(r-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*a+n*c-s*l,this._y=n*h+r*l+s*a-i*c,this._z=s*h+r*c+i*l-n*a,this._w=r*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,r=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,r=-r,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};const qc=class qc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*n-a*i),h=2*(a*t-s*n),d=2*(s*i-r*t);return this.x=t+l*c+r*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*r-i*l,this.z=i*a-n*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ea.copy(this).projectOnVector(e),this.sub(Ea)}reflect(e){return this.sub(Ea.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qc.prototype.isVector3=!0;let O=qc;const Ea=new O,mh=new Si,Yc=class Yc{constructor(e,t,i,n,s,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,a,l,c)}set(e,t,i,n,s,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],_=n[0],m=n[3],g=n[6],v=n[1],M=n[4],y=n[7],b=n[2],w=n[5],x=n[8];return s[0]=r*_+a*v+l*b,s[3]=r*m+a*M+l*w,s[6]=r*g+a*y+l*x,s[1]=c*_+h*v+d*b,s[4]=c*m+h*M+d*w,s[7]=c*g+h*y+d*x,s[2]=u*_+f*v+p*b,s[5]=u*m+f*M+p*w,s[8]=u*g+f*y+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-i*s*h+i*a*l+n*s*c-n*r*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*r-a*c,u=a*l-h*s,f=c*s-r*l,p=t*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=d*_,e[1]=(n*c-h*i)*_,e[2]=(a*i-n*r)*_,e[3]=u*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(r*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-n*c,n*l,-n*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yc.prototype.isMatrix3=!0;let Ve=Yc;const Ta=new Ve,gh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){const o={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===rt&&(n.r=Sn(n.r),n.g=Sn(n.g),n.b=Sn(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===rt&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zn?ia:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return o.define({[Gt]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:gh,fromXYZ:_h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:gh,fromXYZ:_h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),o}const $e=Hp();function Sn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function zs(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ls;class Vp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ls===void 0&&(ls=Dr("canvas")),ls.width=e.width,ls.height=e.height;const n=ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=Dr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Sn(s[r]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sn(t[i]/255)*255):t[i]=Sn(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gp=0;class Ec{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?s.push(Aa(n[r].image)):s.push(Aa(n[r]))}else s=Aa(n);i.url=s}return t||(e.images[this.uuid]=i),i}}function Aa(o){return typeof HTMLImageElement!="undefined"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&o instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&o instanceof ImageBitmap?Vp.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let Wp=0;const Ra=new O;class Ht extends En{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,i=Pi,n=Pi,s=Rt,r=Ii,a=Li,l=_i,c=Ht.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=sn(),this.name="",this.source=new Ec(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=md;Ht.DEFAULT_ANISOTROPY=1;const Kc=class Kc{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*n+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(f+1)/2,b=(g+1)/2,w=(h+u)/4,x=(d+_)/4,S=(p+m)/4;return M>y&&M>b?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=w/i,s=x/i):y>b?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=S/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=x/s,n=S/s),this.set(i,n,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kc.prototype.isVector4=!0;let ft=Kc;class Xp extends En{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];const n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Ht({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ec(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vt extends Xp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Id extends Ht{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qp extends Ht{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ua=class ua{constructor(e,t,i,n,s,r,a,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,r,a,l,c,h,d,u,f,p,_,m)}set(e,t,i,n,s,r,a,l,c,h,d,u,f,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ua().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/cs.setFromMatrixColumn(e,0).length(),s=1/cs.setFromMatrixColumn(e,1).length(),r=1/cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,s=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=r*h,f=r*d,p=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,_=c*d;t[0]=u+_*a,t[4]=p*a-f,t[8]=r*c,t[1]=r*d,t[5]=r*h,t[9]=-a,t[2]=f*a-p,t[6]=_+u*a,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,_=c*d;t[0]=u-_*a,t[4]=-r*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=r*h,t[9]=_-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,f=r*d,p=a*h,_=a*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,f=r*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=p*d+f,t[1]=d,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-_*d}else if(e.order==="XZY"){const u=r*l,f=r*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=r*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,Kp)}lookAt(e,t,i){const n=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Cn.crossVectors(i,yi),Cn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Cn.crossVectors(i,yi)),Cn.normalize(),$r.crossVectors(yi,Cn),n[0]=Cn.x,n[4]=$r.x,n[8]=yi.x,n[1]=Cn.y,n[5]=$r.y,n[9]=yi.y,n[2]=Cn.z,n[6]=$r.z,n[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],v=i[3],M=i[7],y=i[11],b=i[15],w=n[0],x=n[4],S=n[8],P=n[12],T=n[1],I=n[5],F=n[9],L=n[13],C=n[2],N=n[6],U=n[10],B=n[14],G=n[3],k=n[7],Y=n[11],Q=n[15];return s[0]=r*w+a*T+l*C+c*G,s[4]=r*x+a*I+l*N+c*k,s[8]=r*S+a*F+l*U+c*Y,s[12]=r*P+a*L+l*B+c*Q,s[1]=h*w+d*T+u*C+f*G,s[5]=h*x+d*I+u*N+f*k,s[9]=h*S+d*F+u*U+f*Y,s[13]=h*P+d*L+u*B+f*Q,s[2]=p*w+_*T+m*C+g*G,s[6]=p*x+_*I+m*N+g*k,s[10]=p*S+_*F+m*U+g*Y,s[14]=p*P+_*L+m*B+g*Q,s[3]=v*w+M*T+y*C+b*G,s[7]=v*x+M*I+y*N+b*k,s[11]=v*S+M*F+y*U+b*Y,s[15]=v*P+M*L+y*B+b*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],v=l*f-c*u,M=a*f-c*d,y=a*u-l*d,b=r*f-c*h,w=r*u-l*h,x=r*d-a*h;return t*(_*v-m*M+g*y)-i*(p*v-m*b+g*w)+n*(p*M-_*b+g*x)-s*(p*y-_*w+m*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],r=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-a*c)-i*(s*h-a*l)+n*(s*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],v=t*a-i*r,M=t*l-n*r,y=t*c-s*r,b=i*l-n*a,w=i*c-s*a,x=n*c-s*l,S=h*_-d*p,P=h*m-u*p,T=h*g-f*p,I=d*m-u*_,F=d*g-f*_,L=u*g-f*m,C=v*L-M*F+y*I+b*T-w*P+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/C;return e[0]=(a*L-l*F+c*I)*N,e[1]=(n*F-i*L-s*I)*N,e[2]=(_*x-m*w+g*b)*N,e[3]=(u*w-d*x-f*b)*N,e[4]=(l*T-r*L-c*P)*N,e[5]=(t*L-n*T+s*P)*N,e[6]=(m*y-p*x-g*M)*N,e[7]=(h*x-u*y+f*M)*N,e[8]=(r*F-a*T+c*S)*N,e[9]=(i*T-t*F-s*S)*N,e[10]=(p*w-_*y+g*v)*N,e[11]=(d*y-h*w-f*v)*N,e[12]=(a*P-r*I-l*S)*N,e[13]=(t*I-i*P+n*S)*N,e[14]=(_*M-p*b-m*v)*N,e[15]=(h*b-d*M+u*v)*N,this}scale(e){const t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),s=1-i,r=e.x,a=e.y,l=e.z,c=s*r,h=s*a;return this.set(c*r+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*r,0,c*l-n*a,h*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,r){return this.set(1,i,s,0,e,1,r,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,h=r+r,d=a+a,u=s*c,f=s*h,p=s*d,_=r*h,m=r*d,g=a*d,v=l*c,M=l*h,y=l*d,b=i.x,w=i.y,x=i.z;return n[0]=(1-(_+g))*b,n[1]=(f+y)*b,n[2]=(p-M)*b,n[3]=0,n[4]=(f-y)*w,n[5]=(1-(u+g))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(p+M)*x,n[9]=(m-v)*x,n[10]=(1-(u+_))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let r=cs.set(n[0],n[1],n[2]).length();const a=cs.set(n[4],n[5],n[6]).length(),l=cs.set(n[8],n[9],n[10]).length();s<0&&(r=-r),Fi.copy(this);const c=1/r,h=1/a,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,t.setFromRotationMatrix(Fi),i.x=r,i.y=a,i.z=l,this}makePerspective(e,t,i,n,s,r,a=Vi,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n);let p,_;if(l)p=s/(r-s),_=r*s/(r-s);else if(a===Vi)p=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===Lr)p=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,r,a=Vi,l=!1){const c=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n);let p,_;if(l)p=1/(r-s),_=r/(r-s);else if(a===Vi)p=-2/(r-s),_=-(r+s)/(r-s);else if(a===Lr)p=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ua.prototype.isMatrix4=!0;let Fe=ua;const cs=new O,Fi=new Fe,Yp=new O(0,0,0),Kp=new O(1,1,1),Cn=new O,$r=new O,yi=new O,vh=new Fe,xh=new Si;class bi{constructor(e=0,t=0,i=0,n=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,s=n[0],r=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Tc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $p=0;const yh=new O,hs=new Si,on=new Fe,Zr=new O,Qs=new O,Zp=new O,jp=new Si,Mh=new O(1,0,0),Sh=new O(0,1,0),bh=new O(0,0,1),wh={type:"added"},Jp={type:"removed"},us={type:"childadded",child:null},Ca={type:"childremoved",child:null};class gt extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new O,t=new bi,i=new Si,n=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ve}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(bh,e)}translateOnAxis(e,t){return yh.copy(e).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zr.copy(e):Zr.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Qs,Zr,this.up):on.lookAt(Zr,Qs,this.up),this.quaternion.setFromRotationMatrix(on),n&&(on.extractRotation(n.matrixWorld),hs.setFromRotationMatrix(on),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wh),us.child=e,this.dispatchEvent(us),us.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),on.multiply(e.parent.matrixWorld)),e.applyMatrix4(on),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wh),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,jp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),d=r(e.shapes),u=r(e.skeletons),f=r(e.animations),p=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}gt.DEFAULT_UP=new O(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Jt extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Ia(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class Me{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=$e.workingColorSpace){if(e=Sc(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=Ia(r,s,e+1/3),this.g=Ia(r,s,e),this.b=Ia(r,s,e-1/3)}return $e.colorSpaceToWorking(this,n),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const i=Ld[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return $e.workingToColorSpace(oi.copy(this),e),Math.round(Ze(oi.r*255,0,255))*65536+Math.round(Ze(oi.g*255,0,255))*256+Math.round(Ze(oi.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(oi.copy(this),t);const i=oi.r,n=oi.g,s=oi.b,r=Math.max(i,n,s),a=Math.min(i,n,s);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=Lt){$e.workingToColorSpace(oi.copy(this),e);const t=oi.r,i=oi.g,n=oi.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(jr);const i=wr(Pn.h,jr.h,t),n=wr(Pn.s,jr.s,t),s=wr(Pn.l,jr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const oi=new Me;Me.NAMES=Ld;class Ac{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=i}clone(){return new Ac(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Eh extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ui=new O,an=new O,La=new O,ln=new O,ds=new O,fs=new O,Th=new O,Da=new O,Na=new O,Fa=new O,Ua=new ft,Oa=new ft,Ba=new ft;class Ci{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Ui.subVectors(e,t),n.cross(Ui);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Ui.subVectors(n,t),an.subVectors(i,t),La.subVectors(e,t);const r=Ui.dot(Ui),a=Ui.dot(an),l=Ui.dot(La),c=an.dot(an),h=an.dot(La),d=r*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,p=(r*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,ln)===null?!1:ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,i,n,s,r,a,l){return this.getBarycoord(e,t,i,n,ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ln.x),l.addScaledVector(r,ln.y),l.addScaledVector(a,ln.z),l)}static getInterpolatedAttribute(e,t,i,n,s,r){return Ua.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Ua.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,n),r.setScalar(0),r.addScaledVector(Ua,s.x),r.addScaledVector(Oa,s.y),r.addScaledVector(Ba,s.z),r}static isFrontFacing(e,t,i,n){return Ui.subVectors(i,t),an.subVectors(e,t),Ui.cross(an).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Ui.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return Ci.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,s=this.c;let r,a;ds.subVectors(n,i),fs.subVectors(s,i),Da.subVectors(e,i);const l=ds.dot(Da),c=fs.dot(Da);if(l<=0&&c<=0)return t.copy(i);Na.subVectors(e,n);const h=ds.dot(Na),d=fs.dot(Na);if(h>=0&&d<=h)return t.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(ds,r);Fa.subVectors(e,s);const f=ds.dot(Fa),p=fs.dot(Fa);if(p>=0&&f<=p)return t.copy(s);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(fs,a);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Th.subVectors(s,n),a=(d-h)/(d-h+(f-p)),t.copy(n).addScaledVector(Th,a);const g=1/(m+_+u);return r=_*g,a=u*g,t.copy(i).addScaledVector(ds,r).addScaledVector(fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kt{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Oi):Oi.fromBufferAttribute(s,r),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jr.copy(i.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}const n=e.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),Qr.subVectors(this.max,er),ps.subVectors(e.a,er),ms.subVectors(e.b,er),gs.subVectors(e.c,er),In.subVectors(ms,ps),Ln.subVectors(gs,ms),$n.subVectors(ps,gs);let t=[0,-In.z,In.y,0,-Ln.z,Ln.y,0,-$n.z,$n.y,In.z,0,-In.x,Ln.z,0,-Ln.x,$n.z,0,-$n.x,-In.y,In.x,0,-Ln.y,Ln.x,0,-$n.y,$n.x,0];return!za(t,ps,ms,gs,Qr)||(t=[1,0,0,0,1,0,0,0,1],!za(t,ps,ms,gs,Qr))?!1:(eo.crossVectors(In,Ln),t=[eo.x,eo.y,eo.z],za(t,ps,ms,gs,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const cn=[new O,new O,new O,new O,new O,new O,new O,new O],Oi=new O,Jr=new kt,ps=new O,ms=new O,gs=new O,In=new O,Ln=new O,$n=new O,er=new O,Qr=new O,eo=new O,Zn=new O;function za(o,e,t,i,n){for(let s=0,r=o.length-3;s<=r;s+=3){Zn.fromArray(o,s);const a=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=e.dot(Zn),c=t.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const vn=em();function em(){const o=new ArrayBuffer(4),e=new Float32Array(o),t=new Uint32Array(o),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:r,offsetTable:a}}function tm(o){Math.abs(o)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),o=Ze(o,-65504,65504),vn.floatView[0]=o;const e=vn.uint32View[0],t=e>>23&511;return vn.baseTable[t]+((e&8388607)>>vn.shiftTable[t])}function im(o){const e=o>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[e]+(o&1023)]+vn.exponentTable[e],vn.floatView[0]}class to{static toHalfFloat(e){return tm(e)}static fromHalfFloat(e){return im(e)}}const Nt=new O,io=new we;let nm=0;class At extends En{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?pa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):wc(e,this.array)}}class Dd extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Nd extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}}const sm=new kt,tr=new O,ka=new O;let Wi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):sm.setFromPoints(e).getCenter(i);let n=0;for(let s=0,r=e.length;s<r;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);const t=tr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(tr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(ka)),this.expandByPoint(tr.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rm=0;const Ei=new Fe,Ha=new gt,_s=new O,Mi=new kt,ir=new kt,Zt=new O;class qt extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mp(e)?Nd:Dd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,i){return Ei.makeTranslation(e,t,i),this.applyMatrix4(Ei),this}scale(e,t,i){return Ei.makeScale(e,t,i),this.applyMatrix4(Ei),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new yt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const s=t[i];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Mi.min,ir.min),Mi.expandByPoint(Zt),Zt.addVectors(Mi.max,ir.max),Mi.expandByPoint(Zt)):(Mi.expandByPoint(ir.min),Mi.expandByPoint(ir.max))}Mi.getCenter(i);let n=0;for(let s=0,r=e.count;s<r;s++)Zt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Zt));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zt.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(e,c),Zt.add(_s)),n=Math.max(n,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,s=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new At(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new O,l[P]=new O;const h=new O,d=new O,u=new O,f=new we,p=new we,_=new we,m=new O,g=new O;function v(P,T,I){c[P]=c[T]=c[I]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,I),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,T),_.fromBufferAttribute(s,I),d.sub(h),u.sub(h),p.sub(f),_.sub(f);const F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),a[P].add(m),a[T].add(m),a[I].add(m),l[P].add(g),l[T].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,T=M.length;P<T;++P){const I=M[P],F=I.start,L=I.count;for(let C=F,N=F+L;C<N;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const y=new O,b=new O,w=new O,x=new O;function S(P){w.fromBufferAttribute(n,P),x.copy(w);const T=a[P];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(x,T);const F=b.dot(l[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,F)}for(let P=0,T=i.count;P<T;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new O,s=new O,r=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,m),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new At(u,h,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rd,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ah(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ah(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Ah(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=sn()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}const ci=new O;class Nr{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?pa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Nr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):wc(e,this.data.array)}}const Va=new O,om=new O,am=new Ve;let On=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=Va.subVectors(i,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(Va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||am.getNormalMatrix(e),n=this.coplanarPoint(Va).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lm=0,Di=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=sn(),this.name="",this.type="Material",this.blending=Os,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=fd,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=n(e.textures),r=n(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new On().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};class Rc extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let vs;const nr=new O,xs=new O,ys=new O,Ms=new we,sr=new we,Ud=new Fe,no=new O,rr=new O,so=new O,Rh=new we,Ga=new we,Ch=new we;class Od extends gt{constructor(e=new Rc){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Fd(t,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Nr(i,3,0,!1)),vs.setAttribute("uv",new Nr(i,2,3,!1))}this.geometry=vs,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&He('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Ud.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;ro(no.set(-.5,-.5,0),ys,r,xs,n,s),ro(rr.set(.5,-.5,0),ys,r,xs,n,s),ro(so.set(.5,.5,0),ys,r,xs,n,s),Rh.set(0,0),Ga.set(1,0),Ch.set(1,1);let a=e.ray.intersectTriangle(no,rr,so,!1,nr);if(a===null&&(ro(rr.set(-.5,.5,0),ys,r,xs,n,s),Ga.set(0,1),a=e.ray.intersectTriangle(no,so,rr,!1,nr),a===null))return;const l=e.ray.origin.distanceTo(nr);l<e.near||l>e.far||t.push({distance:l,point:nr.clone(),uv:Ci.getInterpolation(nr,no,rr,so,Rh,Ga,Ch,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function ro(o,e,t,i,n,s){Ms.subVectors(o,t).addScalar(.5).multiply(i),n!==void 0?(sr.x=s*Ms.x-n*Ms.y,sr.y=n*Ms.x+s*Ms.y):sr.copy(Ms),o.copy(e),o.x+=sr.x,o.y+=sr.y,o.applyMatrix4(Ud)}const hn=new O,Wa=new O,oo=new O,ao=new O;let Hr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Wa.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Wa);const s=e.distanceTo(t)*.5,r=-this.direction.dot(oo),a=ao.dot(this.direction),l=-ao.dot(oo),c=ao.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*l-a,u=r*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){const _=1/h;d*=_,u*=_,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Wa).addScaledVector(oo,u),f}intersectSphere(e,t){if(e.radius<0)return null;hn.subVectors(e.center,this.origin);const i=hn.dot(this.direction),n=hn.dot(hn)-i*i,s=e.radius*e.radius;if(n>s)return null;const r=Math.sqrt(s-n),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,i,n,s){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-r.x,u=e.y-r.y,f=e.z-r.z,p=t.x-r.x,_=t.y-r.y,m=t.z-r.z,g=i.x-r.x,v=i.y-r.y,M=i.z-r.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(h);let x,S,P,T,I,F,L,C,N,U,B,G;if(y>=b&&y>=w?(P=l,F=d,N=p,G=g,l>=0?(x=c,S=h,T=u,I=f,L=_,C=m,U=v,B=M):(x=h,S=c,T=f,I=u,L=m,C=_,U=M,B=v)):b>=w?(P=c,F=u,N=_,G=v,c>=0?(x=h,S=l,T=f,I=d,L=m,C=p,U=M,B=g):(x=l,S=h,T=d,I=f,L=p,C=m,U=g,B=M)):(P=h,F=f,N=m,G=M,h>=0?(x=l,S=c,T=d,I=u,L=p,C=_,U=g,B=v):(x=c,S=l,T=u,I=d,L=_,C=p,U=v,B=g)),P===0)return null;const k=x/P,Y=S/P,Q=1/P,ee=T-k*F,Ee=I-Y*F,$=L-k*N,ue=C-Y*N,ye=U-k*G,Ae=B-Y*G,fe=ye*ue-Ae*$,Oe=ee*Ae-Ee*ye,at=$*Ee-ue*ee;if(n){if(fe<0||Oe<0||at<0)return null}else if((fe<0||Oe<0||at<0)&&(fe>0||Oe>0||at>0))return null;const Be=fe+Oe+at;if(Be===0)return null;const Qe=Q*(fe*F+Oe*N+at*G);return(Be>0?Qe<0:Qe>0)?null:this.at(Qe/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};class xn extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ph=new Fe,jn=new Hr,lo=new Wi,Ih=new O,co=new O,ho=new O,uo=new O,Xa=new O,fo=new O,Lh=new O,po=new O;class ke extends gt{constructor(e=new qt,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const a=this.morphTargetInfluences;if(s&&a){fo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(Xa.fromBufferAttribute(d,e),r?fo.addScaledVector(Xa,h):fo.addScaledVector(Xa.sub(t),h))}t.add(fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),jn.copy(e.ray).recast(e.near),!(lo.containsPoint(jn.origin)===!1&&(jn.intersectSphere(lo,Ih)===null||jn.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Ph.copy(s).invert(),jn.copy(e.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,i){let n;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=M;y<b;y+=3){const w=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);n=mo(this,g,e,i,c,h,d,w,x,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const v=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);n=mo(this,r,e,i,c,h,d,v,M,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,_=u.length;p<_;p++){const m=u[p],g=r[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=M;y<b;y+=3){const w=y,x=y+1,S=y+2;n=mo(this,g,e,i,c,h,d,w,x,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const v=m,M=m+1,y=m+2;n=mo(this,r,e,i,c,h,d,v,M,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}}function cm(o,e,t,i,n,s,r,a){let l;if(e.side===xi?l=i.intersectTriangle(r,s,n,!0,a):l=i.intersectTriangle(n,s,r,e.side===wn,a),l===null)return null;po.copy(a),po.applyMatrix4(o.matrixWorld);const c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:o}}function mo(o,e,t,i,n,s,r,a,l,c){o.getVertexPosition(a,co),o.getVertexPosition(l,ho),o.getVertexPosition(c,uo);const h=cm(o,e,t,i,co,ho,uo,Lh);if(h){const d=new O;Ci.getBarycoord(Lh,co,ho,uo,d),n&&(h.uv=Ci.getInterpolatedAttribute(n,a,l,c,d,new we)),s&&(h.uv1=Ci.getInterpolatedAttribute(s,a,l,c,d,new we)),r&&(h.normal=Ci.getInterpolatedAttribute(r,a,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new O,materialIndex:0};Ci.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=d}return h}const or=new ft,Dh=new ft,Nh=new ft,hm=new ft,Fh=new Fe,go=new O,qa=new Wi,Uh=new Fe,Ya=new Hr;class Bd extends ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,go),this.boundingBox.expandByPoint(go)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,go),this.boundingSphere.expandByPoint(go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(n),e.ray.intersectsSphere(qa)!==!1&&(Uh.copy(n).invert(),Ya.copy(e.ray).applyMatrix4(Uh),!(this.boundingBox!==null&&Ya.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ya)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,n=this.geometry;Dh.fromBufferAttribute(n.attributes.skinIndex,e),Nh.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(or.copy(t),t.set(0,0,0,0)):(or.set(t.x,t.y,t.z,1),t.set(0,0,0)),or.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){const r=Nh.getComponent(s);if(r!==0){const a=Dh.getComponent(s);Fh.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(hm.copy(or).applyMatrix4(Fh),r)}}return t.isVector4&&(t.w=or.w),t.applyMatrix4(this.bindMatrixInverse)}}class zd extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Wn extends Ht{constructor(e=null,t=1,i=1,n,s,r,a,l,c=wt,h=wt,d,u){super(null,r,a,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oh=new Fe,um=new Fe;class Cc{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,r=e.length;s<r;s++){const a=e[s]?e[s].matrixWorld:um;Oh.multiplyMatrices(a,t[s]),Oh.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Cc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new Wn(t,e,e,Li,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){const s=e.bones[i];let r=t[s];r===void 0&&(Le("Skeleton: No bone found with UUID:",s),r=new zd),this.bones.push(r),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){const r=t[n];e.bones.push(r.uuid);const a=i[n];e.boneInverses.push(a.toArray())}return e}}class ra extends At{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ss=new Fe,Bh=new Fe,_o=[],zh=new kt,dm=new Fe,ar=new ke,lr=new Wi;class kd extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,dm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),zh.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(zh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ss),lr.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(e,t){const i=this.matrixWorld,n=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),e.ray.intersectsSphere(lr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ss),Bh.multiplyMatrices(i,Ss),ar.matrixWorld=Bh,ar.raycast(e,_o);for(let r=0,a=_o.length;r<a;r++){const l=_o[r];l.instanceId=s,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wn(new Float32Array(n*this.count),n,this.count,fa,di));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=n*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jn=new Wi,fm=new we(.5,.5),vo=new O;class Fr{constructor(e=new On,t=new On,i=new On,n=new On,s=new On,r=new On){this.planes=[e,t,i,n,s,r]}set(e,t,i,n,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){const n=this.planes,s=e.elements,r=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],M=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-r,f-h,g-p,b-v).normalize(),n[1].setComponents(c+r,f+h,g+p,b+v).normalize(),n[2].setComponents(c+a,f+d,g+_,b+M).normalize(),n[3].setComponents(c-a,f-d,g-_,b-M).normalize(),i)n[4].setComponents(l,u,m,y).normalize(),n[5].setComponents(c-l,f-u,g-m,b-y).normalize();else if(n[4].setComponents(c-l,f-u,g-m,b-y).normalize(),t===Vi)n[5].setComponents(c+l,f+u,g+m,b+y).normalize();else if(t===Lr)n[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);const t=fm.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(vo.x=n.normal.x>0?e.max.x:e.min.x,vo.y=n.normal.y>0?e.max.y:e.min.y,vo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const kh=new Fe;class Pc{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){const s=t[n];kh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Fr),i[n].setFromProjectionMatrix(kh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Fr),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new Pc().copy(this)}}class Ic extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oa=new O,aa=new O,Hh=new Fe,cr=new Hr,xo=new Wi,Ka=new O,Vh=new O;class Lc extends gt{constructor(e=new qt,t=new Ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)oa.fromBufferAttribute(t,n-1),aa.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=oa.distanceTo(aa);e.setAttribute("lineDistance",new yt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(n),xo.radius+=s,e.ray.intersectsSphere(xo)===!1)return;Hh.copy(n).invert(),cr.copy(e.ray).applyMatrix4(Hh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let _=f,m=p-1;_<m;_+=c){const g=h.getX(_),v=h.getX(_+1),M=yo(this,e,cr,l,g,v,_);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(f),g=yo(this,e,cr,l,_,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let _=f,m=p-1;_<m;_+=c){const g=yo(this,e,cr,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=yo(this,e,cr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function yo(o,e,t,i,n,s,r){const a=o.geometry.attributes.position;if(oa.fromBufferAttribute(a,n),aa.fromBufferAttribute(a,s),t.distanceSqToSegment(oa,aa,Ka,Vh)>i)return;Ka.applyMatrix4(o.matrixWorld);const c=e.ray.origin.distanceTo(Ka);if(!(c<e.near||c>e.far))return{distance:c,point:Vh.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const Gh=new O,Wh=new O;class Hd extends Lc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Gh.fromBufferAttribute(t,n),Wh.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Gh.distanceTo(Wh);e.setAttribute("lineDistance",new yt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pm extends Lc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Vd extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xh=new Fe,Ql=new Hr,Mo=new Wi,So=new O;class Gd extends gt{constructor(e=new qt,t=new Vd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mo.copy(i.boundingSphere),Mo.applyMatrix4(n),Mo.radius+=s,e.ray.intersectsSphere(Mo)===!1)return;Xh.copy(n).invert(),Ql.copy(e.ray).applyMatrix4(Xh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=u,_=f;p<_;p++){const m=c.getX(p);So.fromBufferAttribute(d,m),qh(So,m,l,n,e,t,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,_=f;p<_;p++)So.fromBufferAttribute(d,p),qh(So,p,l,n,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qh(o,e,t,i,n,s,r){const a=Ql.distanceSqToPoint(o);if(a<t){const l=new O;Ql.closestPointToPoint(o,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Wd extends Ht{constructor(e=[],t=Vs,i,n,s,r,a,l,c,h){super(e,t,i,n,s,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xd extends Ht{constructor(e,t,i,n,s,r,a,l,c){super(e,t,i,n,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xn extends Ht{constructor(e,t,i=nn,n,s,r,a=wt,l=wt,c,h=Gn,d=1){if(h!==Gn&&h!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,n,s,r,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ec(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class qd extends Xn{constructor(e,t=nn,i=Vs,n,s,r=wt,a=wt,l,c=Gn){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,s,r,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yd extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ct extends qt{constructor(e=1,t=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const a=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,t,e,r,s,0),p("z","y","x",1,-1,i,t,-e,r,s,1),p("x","z","y",1,1,e,i,t,n,r,2),p("x","z","y",1,-1,e,i,-t,n,r,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function p(_,m,g,v,M,y,b,w,x,S,P){const T=y/x,I=b/S,F=y/2,L=b/2,C=w/2,N=x+1,U=S+1;let B=0,G=0;const k=new O;for(let Y=0;Y<U;Y++){const Q=Y*I-L;for(let ee=0;ee<N;ee++){const Ee=ee*T-F;k[_]=Ee*v,k[m]=Q*M,k[g]=C,c.push(k.x,k.y,k.z),k[_]=0,k[m]=0,k[g]=w>0?1:-1,h.push(k.x,k.y,k.z),d.push(ee/x),d.push(1-Y/S),B+=1}}for(let Y=0;Y<S;Y++)for(let Q=0;Q<x;Q++){const ee=u+Q+N*Y,Ee=u+Q+N*(Y+1),$=u+(Q+1)+N*(Y+1),ue=u+(Q+1)+N*Y;l.push(ee,Ee,ue),l.push(Ee,$,ue),G+=6}a.addGroup(f,G,P),f+=G,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Dc extends qt{constructor(e=1,t=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));const r=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,p=i*2+s,_=n+1,m=new O,g=new O;for(let v=0;v<=p;v++){let M=0,y=0,b=0,w=0;if(v<=i){const P=v/i,T=P*Math.PI/2;y=-h-e*Math.cos(T),b=e*Math.sin(T),w=-e*Math.cos(T),M=P*d}else if(v<=i+s){const P=(v-i)/s;y=-h+P*t,b=e,w=0,M=d+P*u}else{const P=(v-i-s)/i,T=P*Math.PI/2;y=h+e*Math.sin(T),b=e*Math.cos(T),w=e*Math.sin(T),M=d+u+P*d}const x=Math.max(0,Math.min(1,M/f));let S=0;v===0?S=.5/n:v===p&&(S=-.5/n);for(let P=0;P<=n;P++){const T=P/n,I=T*Math.PI*2,F=Math.sin(I),L=Math.cos(I);g.x=-b*L,g.y=y,g.z=b*F,a.push(g.x,g.y,g.z),m.set(-b*L,w,b*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+S,x)}if(v>0){const P=(v-1)*_;for(let T=0;T<n;T++){const I=P+T,F=P+T+1,L=v*_+T,C=v*_+T+1;r.push(I,F,L),r.push(F,C,L)}}}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Er extends qt{constructor(e=1,t=1,i=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let p=0;const _=[],m=i/2;let g=0;v(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2));function v(){const y=new O,b=new O;let w=0;const x=(t-e)/i;for(let S=0;S<=s;S++){const P=[],T=S/s,I=T*(t-e)+e;for(let F=0;F<=n;F++){const L=F/n,C=L*l+a,N=Math.sin(C),U=Math.cos(C);b.x=I*N,b.y=-T*i+m,b.z=I*U,d.push(b.x,b.y,b.z),y.set(N,x,U).normalize(),u.push(y.x,y.y,y.z),f.push(L,1-T),P.push(p++)}_.push(P)}for(let S=0;S<n;S++)for(let P=0;P<s;P++){const T=_[P][S],I=_[P+1][S],F=_[P+1][S+1],L=_[P][S+1];(e>0||P!==0)&&(h.push(T,I,L),w+=3),(t>0||P!==s-1)&&(h.push(I,F,L),w+=3)}c.addGroup(g,w,0),g+=w}function M(y){const b=p,w=new we,x=new O;let S=0;const P=y===!0?e:t,T=y===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,m*T,0),u.push(0,T,0),f.push(.5,.5),p++;const I=p;for(let F=0;F<=n;F++){const C=F/n*l+a,N=Math.cos(C),U=Math.sin(C);x.x=P*U,x.y=m*T,x.z=P*N,d.push(x.x,x.y,x.z),u.push(0,T,0),w.x=N*.5+.5,w.y=U*.5*T+.5,f.push(w.x,w.y),p++}for(let F=0;F<n;F++){const L=b+F,C=I+F;y===!0?h.push(C,C+1,L):h.push(C+1,C,L),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn extends qt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const s=e/2,r=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=e/a,u=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const v=g*u-r;for(let M=0;M<c;M++){const y=M*d-s;p.push(y,-v,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const M=v+c*g,y=v+c*(g+1),b=v+1+c*(g+1),w=v+1+c*g;f.push(M,y,w),f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ur extends qt{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){const v=[],M=g/i,y=r+M*a,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b);let x=0;g===0&&r===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const P=S/t,T=n+P*s;d.x=-w*Math.cos(T),d.y=b,d.z=w*Math.sin(T),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(P+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){const M=h[g][v+1],y=h[g][v],b=h[g+1][v],w=h[g+1][v+1];(g!==0||r>0)&&f.push(M,y,w),(g!==i-1||l<Math.PI)&&f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ws(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const n=o[t][i];if(Yh(n))n.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Yh(n[0])){const s=[];for(let r=0,a=n.length;r<a;r++)s[r]=n[r].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function hi(o){const e={};for(let t=0;t<o.length;t++){const i=Ws(o[t]);for(const n in i)e[n]=i[n]}return e}function Yh(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function mm(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function Kd(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const vi={clone:Ws,merge:hi};var gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bt extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=mm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(n.value);break;case"v2":this.uniforms[i].value=new we().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $d extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zt extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xi extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Zd extends Di{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class vm extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xm extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Bn(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function yr(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}function ym(o){function e(n,s){return o[n]-o[s]}const t=o.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Kh(o,e,t){const i=o.length,n=new o.constructor(i);for(let s=0,r=0;r!==i;++s){const a=t[s]*e;for(let l=0;l!==e;++l)n[r++]=o[a+l]}return n}function Mm(o,e,t,i){let n=1,s=o[0];for(;s!==void 0&&s[i]===void 0;)s=o[n++];if(s===void 0)return;let r=s[i];if(r!==void 0)if(Array.isArray(r))do r=s[i],r!==void 0&&(e.push(s.time),t.push(...r)),s=o[n++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[i],r!==void 0&&(e.push(s.time),r.toArray(t,t.length)),s=o[n++];while(s!==void 0);else do r=s[i],r!==void 0&&(e.push(s.time),t.push(r)),s=o[n++];while(s!==void 0)}class Ks{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,n=t[i],s=t[i-1];e:{t:{let r;i:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break t}r=t.length;break i}if(!(e>=s)){const a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break t}r=i,i=0;break i}break e}for(;i<r;){const a=i+r>>>1;e<t[a]?r=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let r=0;r!==n;++r)t[r]=i[s+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Sm extends Ks{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,i){const n=this.parameterPositions;let s=e-2,r=e+1,a=n[s],l=n[r];if(a===void 0)switch(this.getSettings_().endingStart){case Fs:s=e,a=2*t-i;break;case ea:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fs:r=e,l=2*i-t;break;case ea:r=1,l=i+n[1]-n[0];break;default:r=e-1,l=t}const c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-t)/(n-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,M=(-1-f)*m+(1.5+f)*_+.5*p,y=f*m-f*_;for(let b=0;b!==a;++b)s[b]=g*r[h+b]+v*r[c+b]+M*r[l+b]+y*r[d+b];return s}}class jd extends Ks{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==a;++u)s[u]=r[c+u]*d+r[l+u]*h;return s}}class bm extends Ks{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class wm extends Ks{interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){const p=(i-t)/(n-t),_=1-p;for(let m=0;m!==a;++m)s[m]=r[c+m]*_+r[l+m]*p;return s}const u=a*2,f=e-1;for(let p=0;p!==a;++p){const _=r[c+p],m=r[l+p],g=f*u+p*2,v=d[g],M=d[g+1],y=e*u+p*2,b=h[y],w=h[y+1],x=Tm(i,t,v,b,n);s[p]=Jd(x,_,M,w,m)}return s}}function Jd(o,e,t,i,n){const s=1-o;return s*s*s*e+3*s*s*o*t+3*s*o*o*i+o*o*o*n}function Em(o,e,t,i,n){const s=1-o;return 3*s*s*(t-e)+6*s*o*(i-t)+3*o*o*(n-i)}function Tm(o,e,t,i,n){let s=(o-e)/(n-e);for(let r=0;r<8;r++){const a=Jd(s,e,t,i,n)-o;if(Math.abs(a)<1e-10)break;const l=Em(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}class qi{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bn(t,this.TimeBufferType),this.values=Bn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bn(e.times,Array),values:Bn(e.values,Array)};const n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),yr(e.settings)&&(i.settings={inTangents:Bn(e.settings.inTangents,Array),outTangents:Bn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new wm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Ir:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Ir;case this.InterpolantFactoryMethodSmooth:return ba;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;yr(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;yr(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}trim(e,t){const i=this.times,n=i.length;let s=0,r=n-1;for(;s!==n&&i[s]<e;)++s;for(;r!==-1&&i[r]>t;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);const a=this.getValueSize();this.times=i.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,n=this.values,s=i.length;s===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==s;a++){const l=i[a];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){He("KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(n!==void 0&&Sp(n))for(let a=0,l=n.length;a!==l;++a){const c=n[a];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ba,s=e.length-1;let r=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{const d=a*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){const _=t[d+p];if(_!==t[u+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const d=a*i,u=r*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,yr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}}function $h(o,e){for(let t=0,i=o.length;t!==i;t+=2)o[t]+=e}function Zh(o,e){for(let t=0,i=o.length;t!==i;t+=2)o[t]*=e}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=Ir;class $s extends qi{constructor(e,t,i){super(e,t,i)}}$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Pr;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;class Qd extends qi{constructor(e,t,i,n){super(e,t,i,n)}}Qd.prototype.ValueTypeName="color";class Or extends qi{constructor(e,t,i,n){super(e,t,i,n)}}Or.prototype.ValueTypeName="number";class Am extends Ks{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Si.slerpFlat(s,0,r,c-a,r,c,l);return s}}class Br extends qi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Am(this.times,this.values,this.getValueSize(),e)}}Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends qi{constructor(e,t,i){super(e,t,i)}}Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Pr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class la extends qi{constructor(e,t,i,n){super(e,t,i,n)}}la.prototype.ValueTypeName="vector";class ec{constructor(e="",t=-1,i=[],n=Mc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,n=1/(e.fps||1);for(let r=0,a=i.length;r!==a;++r)t.push(Cm(i[r]).scale(n));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=i.length;s!==r;++s)t.push(qi.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){const s=t.length,r=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const h=ym(l);l=Kh(l,1,h),c=Kh(c,1,h),!n&&l[0]===0&&(l.push(s),c.push(c[0])),r.push(new Or(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const n={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(s);if(h&&h.length>1){const d=h[1];let u=n[d];u||(n[d]=u=[]),u.push(c)}}const r=[];for(const a in n)r.push(this.CreateFromMorphTargetSequence(a,n[a],t,i));return r}resetDuration(){const e=this.tracks;let t=0;for(let i=0,n=e.length;i!==n;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Rm(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return la;case"color":return Qd;case"quaternion":return Br;case"bool":case"boolean":return $s;case"string":return Zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Cm(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rm(o.type);if(o.times===void 0){const i=[],n=[];Mm(o.keys,i,n,"value"),o.times=i,o.values=n}let t;return e.parse!==void 0?t=e.parse(o):t=new e(o.name,o.times,o.values,o.interpolation),yr(o.settings)&&(t.settings={inTangents:Bn(o.settings.inTangents,Float32Array),outTangents:Bn(o.settings.outTangents,Float32Array)}),t}const yn={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(jh(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!jh(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function jh(o){try{const e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch(e){return!1}}class ef{constructor(e,t,i){const n=this;let s=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,a),r===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Pm=new ef;class as{constructor(e){this.manager=e!==void 0?e:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}as.DEFAULT_MATERIAL_NAME="__DEFAULT";const un={};class Im extends Error{constructor(e,t){super(e),this.response=t}}class Nc extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=yn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(un[e]!==void 0){un[e].push({onLoad:t,onProgress:i,onError:n});return}un[e]=[],un[e].push({onLoad:t,onProgress:i,onError:n});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;const h=un[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let _=0;const m=new ReadableStream({start(g){v();function v(){d.read().then(({done:M,value:y})=>{if(M)g.close();else{_+=y.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let w=0,x=h.length;w<x;w++){const S=h[w];S.onProgress&&S.onProgress(b)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Im(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yn.add(`file:${e}`,c);const h=un[e];delete un[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=un[e];if(h===void 0)throw this.manager.itemError(e),c;delete un[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const bs=new WeakMap;class Lm extends as{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=yn.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let d=bs.get(r);d===void 0&&(d=[],bs.set(r,d)),d.push({onLoad:t,onError:n})}return r}const a=Dr("img");function l(){h(),t&&t(this);const d=bs.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}bs.delete(this),s.manager.itemEnd(e)}function c(d){h(),n&&n(d),yn.remove(`image:${e}`);const u=bs.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}bs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yn.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Dm extends as{constructor(e){super(e)}load(e,t,i,n){const s=this,r=new Wn,a=new Nc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){n!==void 0?n(h):He(h);return}s._applyTexData(r,c),t&&t(r,c)},i,n),r}createDataTexture(e){const t=new Wn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Pi,e.wrapT=t.wrapT!==void 0?t.wrapT:Pi,e.magFilter=t.magFilter!==void 0?t.magFilter:Rt,e.minFilter=t.minFilter!==void 0?t.minFilter:Rt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ii),t.mipmapCount===1&&(e.minFilter=Rt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class tf extends as{constructor(e){super(e)}load(e,t,i,n){const s=new Ht,r=new Lm(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}}class ma extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class nf extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const $a=new Fe,Jh=new O,Qh=new O;class Fc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bo=new O,wo=new Si,Yi=new O;class sf extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,wo,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bo,wo,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,wo,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Dn=new O,eu=new we,tu=new we;class ai extends sf{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dn.x,Dn.y).multiplyScalar(-e/Dn.z)}getViewSize(e,t){return this.getViewBounds(e,eu,tu),t.subVectors(tu,eu)}setViewOffset(e,t,i,n,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(br*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*n/l,t-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Nm extends Fc{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Gs*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Fm extends ma{constructor(e,t,i=0,n=Math.PI/3,s=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=i,this.angle=n,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Nm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Um extends Fc{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class ga extends ma{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class _a extends sf{constructor(e=-1,t=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-e,r=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Om extends Fc{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Uc extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Om}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Tr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Za=new WeakMap;class Bm extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=yn.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then(c=>{Za.has(r)===!0?(n&&n(Za.get(r)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return yn.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Za.set(l,c),yn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});yn.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ws=-90,Es=1;class tc extends gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ai(ws,Es,e,t);n.layers=this.layers,this.add(n);const s=new ai(ws,Es,e,t);s.layers=this.layers,this.add(s);const r=new ai(ws,Es,e,t);r.layers=this.layers,this.add(r);const a=new ai(ws,Es,e,t);a.layers=this.layers,this.add(a);const l=new ai(ws,Es,e,t);l.layers=this.layers,this.add(l);const c=new ai(ws,Es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class zm extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class km{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Hm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Hm(){this._document.hidden===!1&&this.reset()}class Vm{constructor(e,t,i){this.binding=e,this.valueSize=i;let n,s,r;switch(t){case"quaternion":n=this._slerp,s=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,s=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,s=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=s,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const i=this.buffer,n=this.valueSize,s=e*n+n;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==n;++a)i[s+a]=i[a];r=t}else{r+=t;const a=t/r;this._mixBufferRegion(i,s,0,a,n)}this.cumulativeWeight=r}accumulateAdditive(e){const t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,i=this.buffer,n=e*t+t,s=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(i,n,l,1-s,t)}r>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){a.setValue(i,n);break}}saveOriginalState(){const e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let s=i,r=n;s!==r;++s)t[s]=t[n+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,s){if(n>=.5)for(let r=0;r!==s;++r)e[t+r]=e[i+r]}_slerp(e,t,i,n){Si.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,s){const r=this._workIndex*s;Si.multiplyQuaternionsFlat(e,r,e,t,e,i),Si.slerpFlat(e,t,e,t,e,r,n)}_lerp(e,t,i,n,s){const r=1-n;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*r+e[i+a]*n}}_lerpAdditive(e,t,i,n,s){for(let r=0;r!==s;++r){const a=t+r;e[a]=e[a]+e[i+r]*n}}}const Oc="\\[\\]\\.:\\/",Gm=new RegExp("["+Oc+"]","g"),Bc="[^"+Oc+"]",Wm="[^"+Oc.replace("\\.","")+"]",Xm=/((?:WC+[\/:])*)/.source.replace("WC",Bc),qm=/(WCOD+)?/.source.replace("WCOD",Wm),Ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),$m=new RegExp("^"+Xm+qm+Ym+Km+"$"),Zm=["material","materials","bones","map"];class jm{constructor(e,t,i){const n=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class ot{constructor(e,t,i){this.path=t,this.parsedPath=i||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,i):new ot(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gm,"")}static parseTrackName(e){const t=$m.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const s=i.nodeName.substring(n+1);Zm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let r=0;r<s.length;r++){const a=s[r];if(a.name===t||a.uuid===t)return a;const l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,n=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[n];if(r===void 0){const c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=jm;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Jm{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;const s=t.tracks,r=s.length,a=new Array(r),l={endingStart:Ns,endingEnd:Ns};for(let c=0;c!==r;++c){const h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=yc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){const n=this._clip.duration,s=e._clip.duration,r=s/n,a=n/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,r,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){const n=this._mixer,s=n.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=n._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/r,c[1]=t/r,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);const r=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case up:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulateAdditive(a);break;case Mc:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(r),c[h].accumulate(n,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const i=this._weightInterpolant;if(i!==null){const n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,i=this.loop;let n=this.time+e,s=this._loopCount;const r=i===hp;if(e===0)return s===-1?n:r&&(s&1)===1?t-n:n;if(i===bd){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else if(n<0)n=0;else{this.time=n;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),n>=t||n<0){const a=Math.floor(n/t);n-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=s,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=s,this.time=n;if(r&&(s&1)===1)return t-n}return n}_setEndings(e,t,i){const n=this._interpolantSettings;i?(n.endingStart=Fs,n.endingEnd=Fs):(e?n.endingStart=this.zeroSlopeAtStart?Fs:Ns:n.endingStart=ea,t?n.endingEnd=this.zeroSlopeAtEnd?Fs:Ns:n.endingEnd=ea)}_scheduleFading(e,t,i){const n=this._mixer,s=n.time;let r=this._weightInterpolant;r===null&&(r=n._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,l=r.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=i,this}}const Qm=new Float32Array(1);class eg extends En{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const i=e._localRoot||this._root,n=e._clip.tracks,s=n.length,r=e._propertyBindings,a=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==s;++d){const u=n[d],f=u.name;let p=h[f];if(p!==void 0)++p.referenceCount,r[d]=p;else{if(p=r[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const _=t&&t._propertyBindings[d].binding.parsedPath;p=new Vm(ot.create(i,f,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),r[d]=p}a[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,n=e._clip.uuid,s=this._actionsByClip[n];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,n,i)}const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const s=t[i];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const s=t[i];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){const n=this._actions,s=this._actionsByClip;let r=s[t];if(r===void 0)r={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=r;else{const a=r.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=n.length,n.push(e),r.actionByRoot[i]=e}_removeInactiveAction(e){const t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,r=this._actionsByClip,a=r[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete r[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){const s=t[i];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){const t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){const n=this._bindingsByRootAndName,s=this._bindings;let r=n[t];r===void 0&&(r={},n[t]=r),r[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,i=e.binding,n=i.rootNode.uuid,s=i.path,r=this._bindingsByRootAndName,a=r[n],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete r[n]}_lendBinding(e){const t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){const t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let i=e[t];return i===void 0&&(i=new jd(new Float32Array(2),new Float32Array(2),1,Qm),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){const t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,s=t[n];e.__cacheIndex=n,t[n]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){const n=t||this._root,s=n.uuid;let r=typeof e=="string"?ec.findByName(n,e):e;const a=r!==null?r.uuid:e,l=this._actionsByClip[a];let c=null;if(i===void 0&&(r!==null?i=r.blendMode:i=Mc),l!==void 0){const d=l.actionByRoot[s];if(d!==void 0&&d.blendMode===i)return d;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new Jm(this,r,t,i);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){const i=t||this._root,n=i.uuid,s=typeof e=="string"?ec.findByName(i,e):e,r=s?s.uuid:e,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[n]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const t=this._actions,i=this._nActiveActions,n=this.time+=e,s=Math.sign(e),r=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(n,e,s,r);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(r);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,i=e.uuid,n=this._actionsByClip,s=n[i];if(s!==void 0){const r=s.knownActions;for(let a=0,l=r.length;a!==l;++a){const c=r[a];this._deactivateAction(c);const h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(e){const t=e.uuid,i=this._actionsByClip;for(const r in i){const a=i[r].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const n=this._bindingsByRootAndName,s=n[t];if(s!==void 0)for(const r in s){const a=s[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}const iu=new Fe;class tg{constructor(e,t,i=0,n=1/0){this.ray=new Hr(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Tc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return iu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(e,t=!0,i=[]){return ic(e,this,i,t),i.sort(nu),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)ic(e[n],this,i,t);return i.sort(nu),i}}function nu(o,e){return o.distance-e.distance}function ic(o,e,t,i){let n=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){const s=o.children;for(let r=0,a=s.length;r<a;r++)ic(s[r],e,t,!0)}}const Nn=new O,Eo=new Fe,ja=new Fe;class ig extends Hd{constructor(e){const t=rf(e),i=new qt,n=[],s=[];for(let c=0;c<t.length;c++){const h=t[c];h.parent&&h.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}i.setAttribute("position",new yt(n,3)),i.setAttribute("color",new yt(s,3));const r=new Ic({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,r),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;const a=new Me(255),l=new Me(65280);this.setColors(a,l)}updateMatrixWorld(e){const t=this.bones,i=this.geometry,n=i.getAttribute("position");ja.copy(this.root.matrixWorld).invert();for(let s=0,r=0;s<t.length;s++){const a=t[s];a.parent&&a.parent.isBone&&(Eo.multiplyMatrices(ja,a.matrixWorld),Nn.setFromMatrixPosition(Eo),n.setXYZ(r,Nn.x,Nn.y,Nn.z),Eo.multiplyMatrices(ja,a.parent.matrixWorld),Nn.setFromMatrixPosition(Eo),n.setXYZ(r+1,Nn.x,Nn.y,Nn.z),r+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){const n=this.geometry.getAttribute("color");for(let s=0;s<n.count;s+=2)n.setXYZ(s,e.r,e.g,e.b),n.setXYZ(s+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function rf(o){const e=[];o.isBone===!0&&e.push(o);for(let t=0;t<o.children.length;t++)e.push(...rf(o.children[t]));return e}class ng extends En{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function su(o,e,t,i){const n=sg(i);switch(t){case Md:return o*e;case fa:return o*e/n.components*n.byteLength;case _c:return o*e/n.components*n.byteLength;case os:return o*e*2/n.components*n.byteLength;case vc:return o*e*2/n.components*n.byteLength;case Sd:return o*e*3/n.components*n.byteLength;case Li:return o*e*4/n.components*n.byteLength;case xc:return o*e*4/n.components*n.byteLength;case Wo:case Xo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bl:case El:return Math.max(o,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(o,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Pl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Jo:case Il:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case ql:case Yl:case Kl:return Math.ceil(o/4)*Math.ceil(e/4)*16;case $l:case Zl:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Qo:case jl:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(o){switch(o){case _i:case _d:return{byteLength:1,components:1};case Cr:case vd:case Ct:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case nn:case pc:case di:return{byteLength:4,components:1};case xd:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window!="undefined"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function of(){let o=null,e=!1,t=null,i=null;function n(s,r){i=o.requestAnimationFrame(n),t(s,r)}return{start:function(){e!==!0&&t!==null&&o!==null&&(i=o.requestAnimationFrame(n),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){o=s}}}function rg(o){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=o.createBuffer();o.bindBuffer(l,u),o.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=o.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=o.SHORT;else if(c instanceof Uint32Array)f=o.UNSIGNED_INT;else if(c instanceof Int32Array)f=o.INT;else if(c instanceof Int8Array)f=o.BYTE;else if(c instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const h=l.array,d=l.updateRanges;if(o.bindBuffer(c,a),d.length===0)o.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const _=d[f];o.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(o.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:r}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,f_=`#define DISTANCE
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
}`,p_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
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
}`,v_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,y_=`uniform vec3 diffuse;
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
}`,M_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,A_=`#define PHONG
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
}`,R_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,I_=`#define TOON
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
}`,L_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,U_=`uniform vec3 color;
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
}`,O_=`uniform float rotation;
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
}`,B_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:_g,bsdfs:vg,iridescence_fragment:xg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:wg,color_fragment:Eg,color_pars_fragment:Tg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Ug,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:jg,envmap_vertex:Hg,fog_vertex:Vg,fog_pars_vertex:Gg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:$g,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:e0,lights_phong_pars_fragment:t0,lights_physical_fragment:i0,lights_physical_pars_fragment:n0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:o0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:_0,morphinstance_vertex:v0,morphcolor_vertex:x0,morphnormal_vertex:y0,morphtarget_pars_vertex:M0,morphtarget_vertex:S0,normal_fragment_begin:b0,normal_fragment_maps:w0,normal_pars_fragment:E0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:U0,dithering_fragment:O0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:H0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:K0,specularmap_fragment:$0,specularmap_pars_fragment:Z0,tonemapping_fragment:j0,tonemapping_pars_fragment:J0,transmission_fragment:Q0,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:i_,uv_vertex:n_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distance_vert:f_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:__,linedashed_frag:v_,meshbasic_vert:x_,meshbasic_frag:y_,meshlambert_vert:M_,meshlambert_frag:S_,meshmatcap_vert:b_,meshmatcap_frag:w_,meshnormal_vert:E_,meshnormal_frag:T_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:I_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:F_,shadow_frag:U_,sprite_vert:O_,sprite_frag:B_},_e={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Qi={basic:{uniforms:hi([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:hi([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:hi([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:hi([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:hi([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:hi([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:hi([_e.points,_e.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:hi([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:hi([_e.common,_e.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:hi([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:hi([_e.sprite,_e.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:hi([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:hi([_e.lights,_e.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Qi.physical={uniforms:hi([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const To={r:0,b:0,g:0},z_=new Fe,af=new Ve;af.set(-1,0,0,0,1,0,0,0,1);function k_(o,e,t,i,n,s){const r=new Me(0);let a=n===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1;const y=f(v);y===null?m(r,a):y&&y.isColor&&(m(y,1),M=!0);const b=o.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(o.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function _(v,M){const y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new ke(new ct(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Ws(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=$e.getTransfer(y.colorSpace)!==rt,(h!==y||d!==y.version||u!==o.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=o.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ke(new bn(2,2),new bt({name:"BackgroundMaterial",uniforms:Ws(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$e.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==o.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=o.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(To,Kd(o)),t.buffers.color.setClear(To.r,To.g,To.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,M=1){r.set(v),a=M,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(r,a)},render:p,addToRenderList:_,dispose:g}}function H_(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,r=!1;function a(I,F,L,C,N){let U=!1;const B=d(I,C,L,F);s!==B&&(s=B,c(s.object)),U=f(I,C,L,N),U&&p(I,C,L,N),N!==null&&e.update(N,o.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,y(I,F,L,C),N!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return o.createVertexArray()}function c(I){return o.bindVertexArray(I)}function h(I){return o.deleteVertexArray(I)}function d(I,F,L,C){const N=C.wireframe===!0;let U=i[F.id];U===void 0&&(U={},i[F.id]=U);const B=I.isInstancedMesh===!0?I.id:0;let G=U[B];G===void 0&&(G={},U[B]=G);let k=G[L.id];k===void 0&&(k={},G[L.id]=k);let Y=k[N];return Y===void 0&&(Y=u(l()),k[N]=Y),Y}function u(I){const F=[],L=[],C=[];for(let N=0;N<t;N++)F[N]=0,L[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,F,L,C){const N=s.attributes,U=F.attributes;let B=0;const G=L.getAttributes();for(const k in G)if(G[k].location>=0){const Q=N[k];let ee=U[k];if(ee===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),Q===void 0||Q.attribute!==ee||ee&&Q.data!==ee.data)return!0;B++}return s.attributesNum!==B||s.index!==C}function p(I,F,L,C){const N={},U=F.attributes;let B=0;const G=L.getAttributes();for(const k in G)if(G[k].location>=0){let Q=U[k];Q===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));const ee={};ee.attribute=Q,Q&&Q.data&&(ee.data=Q.data),N[k]=ee,B++}s.attributes=N,s.attributesNum=B,s.index=C}function _(){const I=s.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function m(I){g(I,0)}function g(I,F){const L=s.newAttributes,C=s.enabledAttributes,N=s.attributeDivisors;L[I]=1,C[I]===0&&(o.enableVertexAttribArray(I),C[I]=1),N[I]!==F&&(o.vertexAttribDivisor(I,F),N[I]=F)}function v(){const I=s.newAttributes,F=s.enabledAttributes;for(let L=0,C=F.length;L<C;L++)F[L]!==I[L]&&(o.disableVertexAttribArray(L),F[L]=0)}function M(I,F,L,C,N,U,B){B===!0?o.vertexAttribIPointer(I,F,L,N,U):o.vertexAttribPointer(I,F,L,C,N,U)}function y(I,F,L,C){_();const N=C.attributes,U=L.getAttributes(),B=F.defaultAttributeValues;for(const G in U){const k=U[G];if(k.location>=0){let Y=N[G];if(Y===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){const Q=Y.normalized,ee=Y.itemSize,Ee=e.get(Y);if(Ee===void 0)continue;const $=Ee.buffer,ue=Ee.type,ye=Ee.bytesPerElement,Ae=ue===o.INT||ue===o.UNSIGNED_INT||Y.gpuType===pc;if(Y.isInterleavedBufferAttribute){const fe=Y.data,Oe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,at=Y.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Be=0;Be<k.locationSize;Be++)g(k.location+Be,fe.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Be=0;Be<k.locationSize;Be++)m(k.location+Be);o.bindBuffer(o.ARRAY_BUFFER,$);for(let Be=0;Be<k.locationSize;Be++)M(k.location+Be,ee/k.locationSize,ue,Q,Oe*ye,(at+ee/k.locationSize*Be)*ye,Ae)}else{if(Y.isInstancedBufferAttribute){for(let fe=0;fe<k.locationSize;fe++)g(k.location+fe,Y.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe);o.bindBuffer(o.ARRAY_BUFFER,$);for(let fe=0;fe<k.locationSize;fe++)M(k.location+fe,ee/k.locationSize,ue,Q,ee*ye,ee/k.locationSize*fe*ye,Ae)}}else if(B!==void 0){const Q=B[G];if(Q!==void 0)switch(Q.length){case 2:o.vertexAttrib2fv(k.location,Q);break;case 3:o.vertexAttrib3fv(k.location,Q);break;case 4:o.vertexAttrib4fv(k.location,Q);break;default:o.vertexAttrib1fv(k.location,Q)}}}}v()}function b(){P();for(const I in i){const F=i[I];for(const L in F){const C=F[L];for(const N in C){const U=C[N];for(const B in U)h(U[B].object),delete U[B];delete C[N]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const F=i[I.id];for(const L in F){const C=F[L];for(const N in C){const U=C[N];for(const B in U)h(U[B].object),delete U[B];delete C[N]}}delete i[I.id]}function x(I){for(const F in i){const L=i[F];for(const C in L){const N=L[C];if(N[I.id]===void 0)continue;const U=N[I.id];for(const B in U)h(U[B].object),delete U[B];delete N[I.id]}}}function S(I){for(const F in i){const L=i[F],C=I.isInstancedMesh===!0?I.id:0,N=L[C];if(N!==void 0){for(const U in N){const B=N[U];for(const G in B)h(B[G].object),delete B[G];delete N[U]}delete L[C],Object.keys(L).length===0&&delete i[F]}}}function P(){T(),r=!0,s!==n&&(s=n,c(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function V_(o,e,t){let i;function n(l){i=l}function s(l,c){o.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(o.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=a}function G_(o,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");n=o.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(x){return!(x!==Li&&i.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==di&&!S&&i.convert(x)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),p=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),v=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),M=o.getParameter(o.MAX_VARYING_VECTORS),y=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),b=o.getParameter(o.MAX_SAMPLES),w=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:w}}function W_(o){const e=this;let t=null,i=0,n=!1,s=!1;const r=new On,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=o.get(d);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{const v=s?0:i,M=v*4;let y=g.clippingState||null;l.value=y,y=h(p,u,M,f);for(let b=0;b!==M;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=f+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)r.copy(d[M]).applyMatrix4(v,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class zc extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Wd(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ct(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:It});s.uniforms.tEquirect.value=t;const r=new ke(n,s),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Rt),new tc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,n);e.setRenderTarget(s)}}const ru=256,X_=3,q_=20,lf=256,cf=16,Y_=3,K_=new O,$_=new Me;class zr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tc(1,10,null),this._boxMesh=new ke(new ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){const{size:r=256,position:a=K_}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor($_));const m=new tc(i,n,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ru,Pd(e))}_fromTexture(e,t){e.mapping===Vs||e.mapping===Rr?this._setSize(e.image.length===0?ru:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ou(e,!1,!1),i=Math.log2(e)-X_;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ou(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Vs||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=au()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=j_());const t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cf);for(let r=0;r<=i;r++){const a=zr.lodToRoughness(r,i);if(r>i-Y_)s.roughness.value=a,this._renderCube(e,r,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(lf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J_());const i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}}function ou(o,e,t){return new zc(o,{minFilter:Ii,generateMipmaps:e,type:Ct,colorSpace:Gt,depthBuffer:t})}function Vr(o,e,t){return new bt({name:o,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:xi,blending:It,depthTest:!1,depthWrite:!1})}function Z_(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function j_(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function J_(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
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
	`)}function au(){return Vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lu(){return Vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q_(o){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===Vo||f===Sa)if(e.has(u)){const p=e.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const _=new zc(p.height);return _.fromEquirectangularTexture(o,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Vo||f===Sa,_=f===Vs||f===Rr;if(p||_){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new zr(o)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const v=u.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new zr(o)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Vo?u.mapping=Vs:f===Sa&&(u.mapping=Rr),u}function l(u){let f=0;const p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function ev(o){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=o.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&Bs("WebGLRenderer: "+i+" extension not supported."),n}}}function tv(o,e,t,i){const n={},s=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],r.unregister(p);const _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],o.ARRAY_BUFFER)}function d(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const v=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Nd:Dd,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(_!==null){const x=_.array;g=_.version;for(let S=0,P=0;S<v;S+=3){const T=x[S+0],I=x[S+1],F=x[S+2];b[P++]=T,b[P++]=I,b[P++]=I,b[P++]=F,b[P++]=F,b[P++]=T}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){const P=x+0,T=x+1,I=x+2;b[S++]=P,b[S++]=T,b[S++]=T,b[S++]=I,b[S++]=I,b[S++]=P}}y.version=g;const w=s.get(p);w&&e.remove(w),s.set(p,y)}function u(p){const _=s.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(const p in n){const _=n[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function iv(o,e,t){let i;function n(d){i=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function l(d,u){o.drawElements(i,u,s,d*r),t.update(u,i,1)}function c(d,u,f){f!==0&&(o.drawElementsInstanced(i,u,s,d*r,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function nv(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(t.calls++,r){case o.TRIANGLES:t.triangles+=a*(s/3);break;case o.LINES:t.lines+=a*(s/2);break;case o.LINE_STRIP:t.lines+=a*(s-1);break;case o.LINE_LOOP:t.lines+=a*s;break;case o.POINTS:t.points+=a*s;break;default:He("WebGLInfo: Unknown draw mode:",r);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function sv(o,e,t){const i=new WeakMap,n=new ft;function s(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let T=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",T)};var f=T;u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let b=a.attributes.position.count*y,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const x=new Float32Array(b*w*4*d),S=new Id(x,b,w,d);S.type=di,S.needsUpdate=!0;const P=y*4;for(let I=0;I<d;I++){const F=g[I],L=v[I],C=M[I],N=b*w*4*I;for(let U=0;U<F.count;U++){const B=U*P;p===!0&&(n.fromBufferAttribute(F,U),x[N+B+0]=n.x,x[N+B+1]=n.y,x[N+B+2]=n.z,x[N+B+3]=0),_===!0&&(n.fromBufferAttribute(L,U),x[N+B+4]=n.x,x[N+B+5]=n.y,x[N+B+6]=n.z,x[N+B+7]=0),m===!0&&(n.fromBufferAttribute(C,U),x[N+B+8]=n.x,x[N+B+9]=n.y,x[N+B+10]=n.z,x[N+B+11]=C.itemSize===4?n.w:1)}}u={count:d,texture:S,size:new we(b,w)},i.set(a,u),a.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(o,"morphTexture",r.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(o,"morphTargetBaseInfluence",_),l.getUniforms().setValue(o,"morphTargetInfluences",c)}l.getUniforms().setValue(o,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(o,"morphTargetsTextureSize",u.size)}return{update:s}}function rv(o,e,t,i,n){let s=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,o.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}const ov={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function av(o,e,t,i,n,s){const r=new Vt(e,t,{type:o,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new qt;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));const d=new $d({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(h,d),f=new _a(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(b,w){r.setSize(b,w),a!==null&&a.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<M.length;x++){const S=M[x];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;const w=r.width,x=r.height;M.length>0&&a===null&&(a=new Vt(w,x,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(w,x,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));const S=n===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new Xn(w,x),s===!0&&(c.format=en,c.type=Vn)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){const T=M[P];T.setSize&&T.setSize(w,x),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(m||b.toneMapping===Mn&&M.length===0)return!1;if(v=w,w!==null){const x=w.width,S=w.height;(r.width!==x||r.height!==S)&&this.setSize(x,S)}return y===!1&&b.setRenderTarget(r),g=b.toneMapping,b.toneMapping=Mn,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=g,m=!0;let x=r,S=a;for(let P=0;P<M.length;P++){const T=M[P];T.enabled!==!1&&(T.render(b,S,x,w),T.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},$e.getTransfer(p)===rt&&(d.defines.SRGB_TRANSFER="");const P=ov[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const hf=new Ht,uf=new Xn(1,1),df=new qd(1),ff=new Id,pf=new qp,mf=new Wd,cu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function js(o,e,t){const i=o[0];if(i<=0||i>0)return o;const n=e*t;let s=cu[n];if(s===void 0&&(s=new Float32Array(n),cu[n]=s),e!==0){i.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,o[r].toArray(s,a)}return s}function Wt(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function Xt(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function va(o,e){let t=hu[e];t===void 0&&(t=new Int32Array(e),hu[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function lv(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function cv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;o.uniform2fv(this.addr,e),Xt(t,e)}}function hv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;o.uniform3fv(this.addr,e),Xt(t,e)}}function uv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;o.uniform4fv(this.addr,e),Xt(t,e)}}function dv(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;fu.set(i),o.uniformMatrix2fv(this.addr,!1,fu),Xt(t,i)}}function fv(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;du.set(i),o.uniformMatrix3fv(this.addr,!1,du),Xt(t,i)}}function pv(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;uu.set(i),o.uniformMatrix4fv(this.addr,!1,uu),Xt(t,i)}}function mv(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function gv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;o.uniform2iv(this.addr,e),Xt(t,e)}}function _v(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;o.uniform3iv(this.addr,e),Xt(t,e)}}function vv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;o.uniform4iv(this.addr,e),Xt(t,e)}}function xv(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function yv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;o.uniform2uiv(this.addr,e),Xt(t,e)}}function Mv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;o.uniform3uiv(this.addr,e),Xt(t,e)}}function Sv(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;o.uniform4uiv(this.addr,e),Xt(t,e)}}function xa(o){return o.version===0&&(o.compareFunction=Ad,o.needsUpdate=!0),o}function bv(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_2D_SHADOW?s=xa(uf):s=hf,t.setTexture2D(e||s,n)}function wv(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||pf,n)}function Ev(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n);let s;this.type===o.SAMPLER_CUBE_SHADOW?s=xa(df):s=mf,t.setTextureCube(e||s,n)}function Tv(o,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(o.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ff,n)}function Av(o){switch(o){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return vv;case 5125:return xv;case 36294:return yv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Rv(o,e){o.uniform1fv(this.addr,e)}function Cv(o,e){const t=js(e,this.size,2);o.uniform2fv(this.addr,t)}function Pv(o,e){const t=js(e,this.size,3);o.uniform3fv(this.addr,t)}function Iv(o,e){const t=js(e,this.size,4);o.uniform4fv(this.addr,t)}function Lv(o,e){const t=js(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function Dv(o,e){const t=js(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function Nv(o,e){const t=js(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function Fv(o,e){o.uniform1iv(this.addr,e)}function Uv(o,e){o.uniform2iv(this.addr,e)}function Ov(o,e){o.uniform3iv(this.addr,e)}function Bv(o,e){o.uniform4iv(this.addr,e)}function zv(o,e){o.uniform1uiv(this.addr,e)}function kv(o,e){o.uniform2uiv(this.addr,e)}function Hv(o,e){o.uniform3uiv(this.addr,e)}function Vv(o,e){o.uniform4uiv(this.addr,e)}function Gv(o,e,t){const i=this.cache,n=e.length,s=va(t,n);Wt(i,s)||(o.uniform1iv(this.addr,s),Xt(i,s));let r;this.type===o.SAMPLER_2D_SHADOW?r=xa(uf):r=hf;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||r,s[a])}function Wv(o,e,t){const i=this.cache,n=e.length,s=va(t,n);Wt(i,s)||(o.uniform1iv(this.addr,s),Xt(i,s));for(let r=0;r!==n;++r)t.setTexture3D(e[r]||pf,s[r])}function Xv(o,e,t){const i=this.cache,n=e.length,s=va(t,n);Wt(i,s)||(o.uniform1iv(this.addr,s),Xt(i,s));let r;this.type===o.SAMPLER_CUBE_SHADOW?r=xa(df):r=mf;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||r,s[a])}function qv(o,e,t){const i=this.cache,n=e.length,s=va(t,n);Wt(i,s)||(o.uniform1iv(this.addr,s),Xt(i,s));for(let r=0;r!==n;++r)t.setTexture2DArray(e[r]||ff,s[r])}function Yv(o){switch(o){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Uv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}class Kv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}}class $v{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Zv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const a=n[s];a.setValue(e,t[a.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function pu(o,e){o.seq.push(e),o.map[e.id]=e}function jv(o,e,t){const i=o.name,n=i.length;for(Ja.lastIndex=0;;){const s=Ja.exec(i),r=Ja.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===n){pu(t,c===void 0?new Kv(a,o,e):new $v(a,o,e));break}else{let d=t.map[a];d===void 0&&(d=new Zv(a),pu(t,d)),t=d}}}class Ko{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=e.getActiveUniform(t,r),l=e.getUniformLocation(t,a.name);jv(a,l,this)}const n=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){const s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.id in t&&i.push(r)}return i}}function mu(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const Jv=37297;let Qv=0;function ex(o,e){const t=o.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=n;r<s;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const gu=new Ve;function tx(o){$e._getMatrix(gu,$e.workingColorSpace,o);const e=`mat3( ${gu.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(o)){case ia:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function _u(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=(o.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ex(o.getShaderSource(e),a)}else return s}function ix(o,e){const t=tx(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const nx={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[da]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[uc]:"Custom"};function sx(o,e){const t=nx[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ao=new O;function rx(){$e.getLuminanceCoefficients(Ao);const o=Ao.x.toFixed(4),e=Ao.y.toFixed(4),t=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function ax(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lx(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=o.getActiveAttrib(e,n),r=s.name;let a=1;s.type===o.FLOAT_MAT2&&(a=2),s.type===o.FLOAT_MAT3&&(a=3),s.type===o.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:o.getAttribLocation(e,r),locationSize:a}}return t}function Mr(o){return o!==""}function vu(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xu(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(o){return o.replace(cx,hx)}function hx(o,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nc(t)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yu(o){return o.replace(ux,dx)}function dx(o,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Mu(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const fx={[Sr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function px(o){return fx[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mx={[Rr]:"ENVMAP_MODE_REFRACTION"};function gx(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _x={[pd]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[lp]:"ENVMAP_BLENDING_ADD"};function vx(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":_x[o.combine]||"ENVMAP_BLENDING_NONE"}function xx(o,e,t,i){const n=o.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=px(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gx(t),d=vx(t),u=ox(t),f=ax(s),p=n.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mr).join(`
`),m.length>0&&(m+=`
`)):(_=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[Mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mn?"#define TONE_MAPPING":"",t.toneMapping!==Mn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Mn?sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),rx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),r=nc(r),r=vu(r,t),r=xu(r,t),a=nc(a),a=vu(a,t),a=xu(a,t),r=yu(r),a=yu(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+_+r,M=g+m+a,y=mu(n,n.VERTEX_SHADER,v),b=mu(n,n.FRAGMENT_SHADER,M);n.attachShader(p,y),n.attachShader(p,b),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(T){if(o.debug.checkShaderErrors){const I=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(y)||"",L=n.getShaderInfoLog(b)||"",C=I.trim(),N=F.trim(),U=L.trim();let B=!0,G=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(n,p,y,b);else{const k=_u(n,y,"vertex"),Y=_u(n,b,"fragment");He("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+k+`
`+Y)}else C!==""?Le("WebGLProgram: Program Info Log:",C):(N===""||U==="")&&(G=!1);G&&(T.diagnostics={runnable:B,programLog:C,vertexShader:{log:N,prefix:_},fragmentShader:{log:U,prefix:m}})}n.deleteShader(y),n.deleteShader(b),x=new Ko(n,p),S=lx(n,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,Jv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}let yx=0;class Mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Sx(e),t.set(e,i)),i}}class Sx{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}}function bx(o){return o===os||o===Jo||o===Qo}function wx(o,e,t,i,n,s){const r=new Tc,a=new Mx,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,T,I,F){const L=T.fog,C=I.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||N,U),G=u[x.type];let k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));const Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=Y!==void 0?Y.length:0;let ee=0;C.morphAttributes.position!==void 0&&(ee=1),C.morphAttributes.normal!==void 0&&(ee=2),C.morphAttributes.color!==void 0&&(ee=3);let Ee,$,ue,ye;if(G){const ge=Qi[G];Ee=ge.vertexShader,$=ge.fragmentShader}else{Ee=x.vertexShader,$=x.fragmentShader;const ge=a.getVertexShaderStage(x),lt=a.getFragmentShaderStage(x);a.update(x,ge,lt),ue=ge.id,ye=lt.id}const Ae=o.getRenderTarget(),fe=o.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,at=I.isBatchedMesh===!0,Be=!!x.map,Qe=!!x.matcap,it=!!B,Xe=it&&B.isPMREMTexture===!0,Pt=!!x.aoMap,Mt=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,pi=!!x.displacementMap,Tt=!!x.emissiveMap,Qt=!!x.metalnessMap,ei=!!x.roughnessMap,ti=x.anisotropy>0,V=x.clearcoat>0,ii=x.diffuseRoughness>0,ht=x.dispersion>0,ut=x.retroreflectivity>0,ce=x.iridescence>0,vt=x.sheen>0,De=x.transmission>0,ze=ti&&!!x.anisotropyMap,D=V&&!!x.clearcoatMap,E=V&&!!x.clearcoatNormalMap,W=V&&!!x.clearcoatRoughnessMap,ne=ii&&!!x.diffuseRoughnessMap,ie=ce&&!!x.iridescenceMap,re=ce&&!!x.iridescenceThicknessMap,le=vt&&!!x.sheenColorMap,Z=vt&&!!x.sheenRoughnessMap,J=!!x.specularMap,oe=!!x.specularColorMap,z=!!x.specularIntensityMap,te=De&&!!x.transmissionMap,j=De&&!!x.thicknessMap,de=!!x.gradientMap,ae=!!x.alphaMap,he=x.alphaTest>0,Ne=!!x.alphaHash,qe=!!x.extensions;let se=Mn;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(se=o.toneMapping);const Ue=Xe?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,We={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:$,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:at,batchingColor:at&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:Ae===null?o.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Qe,envMap:it,envMapMode:it&&B.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ue.length-1:null,envMapSize:Xe?Ue[0].width:null,aoMap:Pt,lightMap:Mt,bumpMap:Yt,normalMap:pt,displacementMap:pi,emissiveMap:Tt,normalMapObjectSpace:pt&&x.normalMapType===pp,normalMapTangentSpace:pt&&x.normalMapType===ta,packedNormalMap:pt&&x.normalMapType===ta&&bx(x.normalMap.format),metalnessMap:Qt,roughnessMap:ei,anisotropy:ti,anisotropyMap:ze,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:ii,diffuseRoughnessMap:ne,dispersion:ht,retroreflection:ut,iridescence:ce,iridescenceMap:ie,iridescenceThicknessMap:re,sheen:vt,sheenColorMap:le,sheenRoughnessMap:Z,specularMap:J,specularColorMap:oe,specularIntensityMap:z,transmission:De,transmissionMap:te,thicknessMap:j,gradientMap:de,opaque:x.transparent===!1&&x.blending===Os&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Ne,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:Pt&&f(x.aoMap.channel),lightMapUv:Mt&&f(x.lightMap.channel),bumpMapUv:Yt&&f(x.bumpMap.channel),normalMapUv:pt&&f(x.normalMap.channel),displacementMapUv:pi&&f(x.displacementMap.channel),emissiveMapUv:Tt&&f(x.emissiveMap.channel),metalnessMapUv:Qt&&f(x.metalnessMap.channel),roughnessMapUv:ei&&f(x.roughnessMap.channel),anisotropyMapUv:ze&&f(x.anisotropyMap.channel),clearcoatMapUv:D&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(pt||ti),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Be||ae),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:se,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===rt,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ui,flipSided:x.side===xi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x),S.push(o.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function v(x){const S=u[x.type];let P;if(S){const T=Qi[S];P=vi.clone(T.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new xx(o,S,x,n),c.push(P),h.set(S,P)),P}function y(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function Ex(){let o=new WeakMap;function e(r){return o.has(r)}function t(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function i(r){o.delete(r)}function n(r,a,l){o.get(r)[a]=l}function s(){o=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Tx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Su(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function bu(){const o=[];let e=0;const t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,m,g){let v=o[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},o[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=r(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);const M=a(u,f,p,_,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):t.push(M)}function c(u,f,p,_,m,g){const v=a(u,f,p,_,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Tx),i.length>1&&i.sort(f||Su),n.length>1&&n.sort(f||Su)}function d(){for(let u=e,f=o.length;u<f;u++){const p=o[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function Ax(){let o=new WeakMap;function e(i,n){const s=o.get(i);let r;return s===void 0?(r=new bu,o.set(i,[r])):n>=s.length?(r=new bu,s.push(r)):r=s[n],r}function t(){o=new WeakMap}return{get:e,dispose:t}}function Rx(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Me};break;case"SpotLight":t={position:new O,direction:new O,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new O,halfWidth:new O,halfHeight:new O};break}return o[e.id]=t,t}}}function Cx(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let Px=0;function Ix(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Lx(o){const e=new Rx,t=Cx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);const n=new O,s=new Fe,r=new Fe;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,v=0,M=0,y=0,b=0,w=0,x=0,S=0,P=0,T=0;c.sort(Ix);for(let F=0,L=c.length;F<L;F++){const C=c[F],N=C.color,U=C.intensity,B=C.distance;let G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===os?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=N.r*U,d+=N.g*U,u+=N.b*U;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],U);T++}else if(C.isSunLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,Q=t.get(C);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=G;const ee=Y.getViewportCount();for(let Ee=0;Ee<ee;Ee++)i.sunShadowMatrix[_+Ee]=Y.getMatrix(Ee),i.sunShadowCascade[_+Ee]=Y._cascadeData[Ee];_+=ee,p++}i.sun[f]=k,f++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,Q=t.get(C);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=C.shadow.matrix,b++}i.directional[m]=k,m++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(N).multiplyScalar(U),k.distance=B,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[v]=k;const Y=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,Y.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[v]=Y.matrix,C.castShadow){const Q=t.get(C);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=G,x++}v++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(N).multiplyScalar(U),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=k,M++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const Y=C.shadow,Q=t.get(C);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=C.shadow.matrix,w++}i.point[g]=k,g++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(U),k.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[y]=k,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=T,i.version=Px++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const y=c[v];if(y.isSunLight){const b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),d++}else if(y.isDirectionalLight){const b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),u++}else if(y.isSpotLight){const b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const b=i.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),r.identity(),s.copy(y.matrixWorld),s.premultiply(g),r.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const b=i.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function wu(o){const e=new Lx(o),t=[],i=[],n=[];function s(d){h.camera=d,t.length=0,i.length=0,n.length=0}function r(d){d.isLightProbeGrid?n.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function Dx(o){let e=new WeakMap;function t(n,s=0){const r=e.get(n);let a;return r===void 0?(a=new wu(o),e.set(n,[a])):s>=r.length?(a=new wu(o),r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ux=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ox=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Eu=new Fe,hr=new O,Qa=new O;function Bx(o,e,t){let i=new Fr;const n=new we,s=new we,r=new ft,a=new vm,l=new xm,c={},h=t.maxTextureSize,d={[wn]:xi,[xi]:wn,[ui]:ui},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Nx,fragmentShader:Fx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new qt;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ke(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===ud&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);const P=o.getRenderTarget(),T=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),F=o.state;F.setBlending(It),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const L=g!==this.type;L&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(N=>N.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,N=w.length;C<N;C++){const U=w[C],B=U.shadow;if(B===void 0){Le("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const G=B.getFrameExtents();n.multiply(G),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/G.x),n.x=s.x*G.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/G.y),n.y=s.y*G.y,B.mapSize.y=s.y));const k=o.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ds){if(U.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vt(n.x,n.y,{format:os,type:Ct,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new Xn(n.x,n.y,di),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Gn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt}else U.isPointLight?(B.map=new zc(n.x),B.map.depthTexture=new qd(n.x,nn)):(B.map=new Vt(n.x,n.y),B.map.depthTexture=new Xn(n.x,n.y,nn)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Gn,this.type===Sr?(B.map.depthTexture.compareFunction=k?Td:Ed,B.map.depthTexture.minFilter=Rt,B.map.depthTexture.magFilter=Rt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=wt,B.map.depthTexture.magFilter=wt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,S);const Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ee=0;ee<Y;ee++){const Ee=B.getCamera(ee);if(U.isPointLight){const $=B.camera,ue=B.matrix,ye=U.distance||$.far;ye!==$.far&&($.far=ye,$.updateProjectionMatrix()),hr.setFromMatrixPosition(U.matrixWorld),$.position.copy(hr),Qa.copy($.position),Qa.add(Ux[ee]),$.up.copy(Ox[ee]),$.lookAt(Qa),$.updateMatrixWorld(),ue.makeTranslation(-hr.x,-hr.y,-hr.z),Eu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Eu,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)o.setRenderTarget(B.map,ee),o.clear();else{ee===0&&(o.setRenderTarget(B.map),o.clear());const $=B.getViewport(ee);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),F.viewport(r)}i=B.getFrustum(ee),y(x,S,Ee,U,Q,this.type)}B.isPointLightShadow!==!0&&this.type===Ds&&v(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,o.setRenderTarget(P,T,I)};function v(w,x){const S=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vt(n.x,n.y,{format:os,type:Ct}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,o.setRenderTarget(w.mapPass),o.clear(),o.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,o.setRenderTarget(w.map),o.clear(),o.renderBufferDirect(x,null,S,f,_,null)}function M(w,x,S,P){let T=null;const I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)T=I;else if(T=S.isPointLight===!0?l:a,o.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=T.uuid,L=x.uuid;let C=c[F];C===void 0&&(C={},c[F]=C);let N=C[L];N===void 0&&(N=T.clone(),C[L]=N,x.addEventListener("dispose",b)),T=N}if(T.visible=x.visible,T.wireframe=x.wireframe,P===Ds?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const F=o.properties.get(T);F.light=S}return T}function y(w,x,S,P,T,I){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Ds)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const C=e.update(w),N=w.material;if(Array.isArray(N)){const U=C.groups;for(let B=0,G=U.length;B<G;B++){const k=U[B],Y=N[k.materialIndex];if(Y&&Y.visible){const Q=M(w,Y,P,I);w.onBeforeShadow(o,w,x,S,C,Q,k),o.renderBufferDirect(S,null,C,Q,w,k),w.onAfterShadow(o,w,x,S,C,Q,k)}}}else if(N.visible){const U=M(w,N,P,I);w.onBeforeShadow(o,w,x,S,C,U,null),o.renderBufferDirect(S,null,C,U,w,null),w.onAfterShadow(o,w,x,S,C,U,null)}}const L=w.children;for(let C=0,N=L.length;C<N;C++)y(L[C],x,S,P,T,I)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const P=c[S],T=w.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function zx(o,e){function t(){let z=!1;const te=new ft;let j=null;const de=new ft(0,0,0,0);return{setMask:function(ae){j!==ae&&!z&&(o.colorMask(ae,ae,ae,ae),j=ae)},setLocked:function(ae){z=ae},setClear:function(ae,he,Ne,qe,se){se===!0&&(ae*=qe,he*=qe,Ne*=qe),te.set(ae,he,Ne,qe),de.equals(te)===!1&&(o.clearColor(ae,he,Ne,qe),de.copy(te))},reset:function(){z=!1,j=null,de.set(-1,0,0,0)}}}function i(){let z=!1,te=!1,j=null,de=null,ae=null;return{setReversed:function(he){if(te!==he){const Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),te=he;const qe=ae;ae=null,this.setClear(qe)}},getReversed:function(){return te},setTest:function(he){he?fe(o.DEPTH_TEST):Oe(o.DEPTH_TEST)},setMask:function(he){j!==he&&!z&&(o.depthMask(he),j=he)},setFunc:function(he){if(te&&(he=Ep[he]),de!==he){switch(he){case ml:o.depthFunc(o.NEVER);break;case gl:o.depthFunc(o.ALWAYS);break;case _l:o.depthFunc(o.LESS);break;case Ar:o.depthFunc(o.LEQUAL);break;case vl:o.depthFunc(o.EQUAL);break;case xl:o.depthFunc(o.GEQUAL);break;case yl:o.depthFunc(o.GREATER);break;case Ml:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}de=he}},setLocked:function(he){z=he},setClear:function(he){ae!==he&&(ae=he,te&&(he=1-he),o.clearDepth(he))},reset:function(){z=!1,j=null,de=null,ae=null,te=!1}}}function n(){let z=!1,te=null,j=null,de=null,ae=null,he=null,Ne=null,qe=null,se=null;return{setTest:function(Ue){z||(Ue?fe(o.STENCIL_TEST):Oe(o.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!z&&(o.stencilMask(Ue),te=Ue)},setFunc:function(Ue,We,ge){(j!==Ue||de!==We||ae!==ge)&&(o.stencilFunc(Ue,We,ge),j=Ue,de=We,ae=ge)},setOp:function(Ue,We,ge){(he!==Ue||Ne!==We||qe!==ge)&&(o.stencilOp(Ue,We,ge),he=Ue,Ne=We,qe=ge)},setLocked:function(Ue){z=Ue},setClear:function(Ue){se!==Ue&&(o.clearStencil(Ue),se=Ue)},reset:function(){z=!1,te=null,j=null,de=null,ae=null,he=null,Ne=null,qe=null,se=null}}}const s=new t,r=new i,a=new n;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,b=null,w=null,x=null,S=new Me(0,0,0),P=0,T=!1,I=null,F=null,L=null,C=null,N=null;const U=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=G>=2);let Y=null,Q={};const ee=o.getParameter(o.SCISSOR_BOX),Ee=o.getParameter(o.VIEWPORT),$=new ft().fromArray(ee),ue=new ft().fromArray(Ee);function ye(z,te,j,de){const ae=new Uint8Array(4),he=o.createTexture();o.bindTexture(z,he),o.texParameteri(z,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(z,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ne=0;Ne<j;Ne++)z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY?o.texImage3D(te,0,o.RGBA,1,1,de,0,o.RGBA,o.UNSIGNED_BYTE,ae):o.texImage2D(te+Ne,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ae);return he}const Ae={};Ae[o.TEXTURE_2D]=ye(o.TEXTURE_2D,o.TEXTURE_2D,1),Ae[o.TEXTURE_CUBE_MAP]=ye(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[o.TEXTURE_2D_ARRAY]=ye(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Ae[o.TEXTURE_3D]=ye(o.TEXTURE_3D,o.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),fe(o.DEPTH_TEST),r.setFunc(Ar),Yt(!1),pt(ah),fe(o.CULL_FACE),Pt(It);function fe(z){h[z]!==!0&&(o.enable(z),h[z]=!0)}function Oe(z){h[z]!==!1&&(o.disable(z),h[z]=!1)}function at(z,te){return u[z]!==te?(o.bindFramebuffer(z,te),u[z]=te,z===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=te),z===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=te),!0):!1}function Be(z,te){let j=p,de=!1;if(z){j=f.get(te),j===void 0&&(j=[],f.set(te,j));const ae=z.textures;if(j.length!==ae.length||j[0]!==o.COLOR_ATTACHMENT0){for(let he=0,Ne=ae.length;he<Ne;he++)j[he]=o.COLOR_ATTACHMENT0+he;j.length=ae.length,de=!0}}else j[0]!==o.BACK&&(j[0]=o.BACK,de=!0);de&&o.drawBuffers(j)}function Qe(z){return _!==z?(o.useProgram(z),_=z,!0):!1}const it={[Ri]:o.FUNC_ADD,[Yf]:o.FUNC_SUBTRACT,[Kf]:o.FUNC_REVERSE_SUBTRACT};it[$f]=o.MIN,it[Zf]=o.MAX;const Xe={[ns]:o.ZERO,[jf]:o.ONE,[Jf]:o.SRC_COLOR,[dd]:o.SRC_ALPHA,[ip]:o.SRC_ALPHA_SATURATE,[Zo]:o.DST_COLOR,[$o]:o.DST_ALPHA,[Qf]:o.ONE_MINUS_SRC_COLOR,[fd]:o.ONE_MINUS_SRC_ALPHA,[tp]:o.ONE_MINUS_DST_COLOR,[ep]:o.ONE_MINUS_DST_ALPHA,[np]:o.CONSTANT_COLOR,[sp]:o.ONE_MINUS_CONSTANT_COLOR,[rp]:o.CONSTANT_ALPHA,[op]:o.ONE_MINUS_CONSTANT_ALPHA};function Pt(z,te,j,de,ae,he,Ne,qe,se,Ue){if(z===It){m===!0&&(Oe(o.BLEND),m=!1);return}if(m===!1&&(fe(o.BLEND),m=!0),z!==ac){if(z!==g||Ue!==T){if((v!==Ri||b!==Ri)&&(o.blendEquation(o.FUNC_ADD),v=Ri,b=Ri),Ue)switch(z){case Os:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rs:o.blendFunc(o.ONE,o.ONE);break;case lh:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ch:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:He("WebGLState: Invalid blending: ",z);break}else switch(z){case Os:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case rs:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case lh:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",z);break}M=null,y=null,w=null,x=null,S.set(0,0,0),P=0,g=z,T=Ue}return}ae=ae||te,he=he||j,Ne=Ne||de,(te!==v||ae!==b)&&(o.blendEquationSeparate(it[te],it[ae]),v=te,b=ae),(j!==M||de!==y||he!==w||Ne!==x)&&(o.blendFuncSeparate(Xe[j],Xe[de],Xe[he],Xe[Ne]),M=j,y=de,w=he,x=Ne),(qe.equals(S)===!1||se!==P)&&(o.blendColor(qe.r,qe.g,qe.b,se),S.copy(qe),P=se),g=z,T=!1}function Mt(z,te){z.side===ui?Oe(o.CULL_FACE):fe(o.CULL_FACE);let j=z.side===xi;te&&(j=!j),Yt(j),z.blending===Os&&z.transparent===!1?Pt(It):Pt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const de=z.stencilWrite;a.setTest(de),de&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Tt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?fe(o.SAMPLE_ALPHA_TO_COVERAGE):Oe(o.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(z){I!==z&&(z?o.frontFace(o.CW):o.frontFace(o.CCW),I=z)}function pt(z){z!==Xf?(fe(o.CULL_FACE),z!==F&&(z===ah?o.cullFace(o.BACK):z===qf?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Oe(o.CULL_FACE),F=z}function pi(z){z!==L&&(B&&o.lineWidth(z),L=z)}function Tt(z,te,j){z?(fe(o.POLYGON_OFFSET_FILL),(C!==te||N!==j)&&(C=te,N=j,r.getReversed()&&(te=-te,j=-j),o.polygonOffset(te,j))):Oe(o.POLYGON_OFFSET_FILL)}function Qt(z){z?fe(o.SCISSOR_TEST):Oe(o.SCISSOR_TEST)}function ei(z){z===void 0&&(z=o.TEXTURE0+U-1),Y!==z&&(o.activeTexture(z),Y=z)}function ti(z,te,j){j===void 0&&(Y===null?j=o.TEXTURE0+U-1:j=Y);let de=Q[j];de===void 0&&(de={type:void 0,texture:void 0},Q[j]=de),(de.type!==z||de.texture!==te)&&(Y!==j&&(o.activeTexture(j),Y=j),o.bindTexture(z,te||Ae[z]),de.type=z,de.texture=te)}function V(){const z=Q[Y];z!==void 0&&z.type!==void 0&&(o.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ii(){try{o.compressedTexImage2D(...arguments)}catch(z){He("WebGLState:",z)}}function ht(){try{o.compressedTexImage3D(...arguments)}catch(z){He("WebGLState:",z)}}function ut(){try{o.texSubImage2D(...arguments)}catch(z){He("WebGLState:",z)}}function ce(){try{o.texSubImage3D(...arguments)}catch(z){He("WebGLState:",z)}}function vt(){try{o.compressedTexSubImage2D(...arguments)}catch(z){He("WebGLState:",z)}}function De(){try{o.compressedTexSubImage3D(...arguments)}catch(z){He("WebGLState:",z)}}function ze(){try{o.texStorage2D(...arguments)}catch(z){He("WebGLState:",z)}}function D(){try{o.texStorage3D(...arguments)}catch(z){He("WebGLState:",z)}}function E(){try{o.texImage2D(...arguments)}catch(z){He("WebGLState:",z)}}function W(){try{o.texImage3D(...arguments)}catch(z){He("WebGLState:",z)}}function ne(z){return d[z]!==void 0?d[z]:o.getParameter(z)}function ie(z,te){d[z]!==te&&(o.pixelStorei(z,te),d[z]=te)}function re(z){$.equals(z)===!1&&(o.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function le(z){ue.equals(z)===!1&&(o.viewport(z.x,z.y,z.z,z.w),ue.copy(z))}function Z(z,te){let j=c.get(te);j===void 0&&(j=new WeakMap,c.set(te,j));let de=j.get(z);de===void 0&&(de=o.getUniformBlockIndex(te,z.name),o.uniformBlockBinding(te,de,de),j.set(z,de))}function J(z,te,j){const ae=c.get(te).get(z);l[ae]!==j&&(o.bindBufferBase(o.UNIFORM_BUFFER,ae,j),l[ae]=j)}function oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,Q={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,y=null,b=null,w=null,x=null,S=new Me(0,0,0),P=0,T=!1,I=null,F=null,L=null,C=null,N=null,$.set(0,0,o.canvas.width,o.canvas.height),ue.set(0,0,o.canvas.width,o.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:fe,disable:Oe,bindFramebuffer:at,drawBuffers:Be,useProgram:Qe,setBlending:Pt,setMaterial:Mt,setFlipSided:Yt,setCullFace:pt,setLineWidth:pi,setPolygonOffset:Tt,setScissorTest:Qt,activeTexture:ei,bindTexture:ti,unbindTexture:V,compressedTexImage2D:ii,compressedTexImage3D:ht,texImage2D:E,texImage3D:W,pixelStorei:ie,getParameter:ne,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:ze,texStorage3D:D,texSubImage2D:ut,texSubImage3D:ce,compressedTexSubImage2D:vt,compressedTexSubImage3D:De,scissor:re,viewport:le,reset:oe}}function kx(o,e,t,i,n,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(D=>p.delete(D));let m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(D){}function g(D,E){return m?new OffscreenCanvas(D,E):Dr("canvas")}function v(D,E,W){let ne=1;const ie=ze(D);if((ie.width>W||ie.height>W)&&(ne=W/Math.max(ie.width,ie.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&D instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&D instanceof ImageBitmap||typeof VideoFrame!="undefined"&&D instanceof VideoFrame){const re=Math.floor(ne*ie.width),le=Math.floor(ne*ie.height);u===void 0&&(u=g(re,le));const Z=E?g(re,le):u;return Z.width=re,Z.height=le,Z.getContext("2d").drawImage(D,0,0,re,le),Le("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+re+"x"+le+")."),Z}else return"data"in D&&Le("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function M(D){return D.generateMipmaps}function y(D){o.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function w(D,E,W,ne,ie,re=!1){if(D!==null){if(o[D]!==void 0)return o[D];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let le;ne&&(le=e.get("EXT_texture_norm16"),le||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===o.RED&&(W===o.FLOAT&&(Z=o.R32F),W===o.HALF_FLOAT&&(Z=o.R16F),W===o.UNSIGNED_BYTE&&(Z=o.R8),W===o.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),W===o.SHORT&&le&&(Z=le.R16_SNORM_EXT)),E===o.RED_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.R8UI),W===o.UNSIGNED_SHORT&&(Z=o.R16UI),W===o.UNSIGNED_INT&&(Z=o.R32UI),W===o.BYTE&&(Z=o.R8I),W===o.SHORT&&(Z=o.R16I),W===o.INT&&(Z=o.R32I)),E===o.RG&&(W===o.FLOAT&&(Z=o.RG32F),W===o.HALF_FLOAT&&(Z=o.RG16F),W===o.UNSIGNED_BYTE&&(Z=o.RG8),W===o.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),W===o.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.RG8UI),W===o.UNSIGNED_SHORT&&(Z=o.RG16UI),W===o.UNSIGNED_INT&&(Z=o.RG32UI),W===o.BYTE&&(Z=o.RG8I),W===o.SHORT&&(Z=o.RG16I),W===o.INT&&(Z=o.RG32I)),E===o.RGB_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.RGB8UI),W===o.UNSIGNED_SHORT&&(Z=o.RGB16UI),W===o.UNSIGNED_INT&&(Z=o.RGB32UI),W===o.BYTE&&(Z=o.RGB8I),W===o.SHORT&&(Z=o.RGB16I),W===o.INT&&(Z=o.RGB32I)),E===o.RGBA_INTEGER&&(W===o.UNSIGNED_BYTE&&(Z=o.RGBA8UI),W===o.UNSIGNED_SHORT&&(Z=o.RGBA16UI),W===o.UNSIGNED_INT&&(Z=o.RGBA32UI),W===o.BYTE&&(Z=o.RGBA8I),W===o.SHORT&&(Z=o.RGBA16I),W===o.INT&&(Z=o.RGBA32I)),E===o.RGB&&(W===o.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),W===o.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),W===o.UNSIGNED_INT_5_9_9_9_REV&&(Z=o.RGB9_E5),W===o.UNSIGNED_INT_10F_11F_11F_REV&&(Z=o.R11F_G11F_B10F)),E===o.RGBA){const J=re?ia:$e.getTransfer(ie);W===o.FLOAT&&(Z=o.RGBA32F),W===o.HALF_FLOAT&&(Z=o.RGBA16F),W===o.UNSIGNED_BYTE&&(Z=J===rt?o.SRGB8_ALPHA8:o.RGBA8),W===o.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),W===o.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),W===o.UNSIGNED_SHORT_4_4_4_4&&(Z=o.RGBA4),W===o.UNSIGNED_SHORT_5_5_5_1&&(Z=o.RGB5_A1)}return(Z===o.R16F||Z===o.R32F||Z===o.RG16F||Z===o.RG32F||Z===o.RGBA16F||Z===o.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(D,E){let W;return D?E===null||E===nn||E===Vn?W=o.DEPTH24_STENCIL8:E===di?W=o.DEPTH32F_STENCIL8:E===Cr&&(W=o.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===nn||E===Vn?W=o.DEPTH_COMPONENT24:E===di?W=o.DEPTH_COMPONENT32F:E===Cr&&(W=o.DEPTH_COMPONENT16),W}function S(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==wt&&D.minFilter!==Rt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function P(D){const E=new WeakRef(D);i.get(D).__ref=E,p.add(E),_.register(D,E,E)}function T(D){const E=i.get(D).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function I(D){L(D.target)}function F(D){C(D.target)}function L(D){D.removeEventListener("dispose",I),T(D),U(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function C(D){D.removeEventListener("dispose",F),T(D),G(D)}function N(){for(const D of p){const E=D.deref();E!==void 0&&(E.isRenderTarget===!0?C(E):L(E))}p.clear(),d.clear()}function U(D){const E=i.get(D);if(E.__webglInit===void 0)return;const W=D.source,ne=f.get(W);if(ne){const ie=ne[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(D),Object.keys(ne).length===0&&f.delete(W)}i.remove(D)}function B(D){const E=i.get(D);o.deleteTexture(E.__webglTexture);const W=D.source,ne=f.get(W);delete ne[E.__cacheKey],r.memory.textures--}function G(D){const E=i.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();const W=D.depthTexture;if(W&&W.renderTarget===D&&L(W),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(E.__webglFramebuffer[ie]))for(let re=0;re<E.__webglFramebuffer[ie].length;re++)o.deleteFramebuffer(E.__webglFramebuffer[ie][re]);else o.deleteFramebuffer(E.__webglFramebuffer[ie]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[ie])}else{if(Array.isArray(E.__webglFramebuffer))for(let ie=0;ie<E.__webglFramebuffer.length;ie++)o.deleteFramebuffer(E.__webglFramebuffer[ie]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ie=0;ie<E.__webglColorRenderbuffer.length;ie++)E.__webglColorRenderbuffer[ie]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[ie]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ne=D.textures;for(let ie=0,re=ne.length;ie<re;ie++){const le=i.get(ne[ie]);le.__webglTexture&&(o.deleteTexture(le.__webglTexture),r.memory.textures--),i.remove(ne[ie])}i.remove(D)}let k=0;function Y(){k=0}function Q(){return k}function ee(D){k=D}function Ee(){const D=k;return D>=n.maxTextures&&Le("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,D}function $(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ue(D,E){const W=i.get(D);if(D.isVideoTexture&&vt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&W.__version!==D.version){const ne=D.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(W,D,E);return}}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(o.TEXTURE_2D,W.__webglTexture,o.TEXTURE0+E)}function ye(D,E){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Mt(W,D,E);return}else D.isExternalTexture&&(W.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(o.TEXTURE_2D_ARRAY,W.__webglTexture,o.TEXTURE0+E)}function Ae(D,E){const W=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&W.__version!==D.version){Mt(W,D,E);return}t.bindTexture(o.TEXTURE_3D,W.__webglTexture,o.TEXTURE0+E)}function fe(D,E){const W=i.get(D);if(D.version>0&&W.__version!==D.version){Yt(W,D,E);return}t.bindTexture(o.TEXTURE_CUBE_MAP,W.__webglTexture,o.TEXTURE0+E)}const Oe={[fi]:o.REPEAT,[Pi]:o.CLAMP_TO_EDGE,[jo]:o.MIRRORED_REPEAT},at={[wt]:o.NEAREST,[gd]:o.NEAREST_MIPMAP_NEAREST,[xr]:o.NEAREST_MIPMAP_LINEAR,[Rt]:o.LINEAR,[Go]:o.LINEAR_MIPMAP_NEAREST,[Ii]:o.LINEAR_MIPMAP_LINEAR},Be={[gp]:o.NEVER,[Ad]:o.ALWAYS,[_p]:o.LESS,[Ed]:o.LEQUAL,[vp]:o.EQUAL,[Td]:o.GEQUAL,[xp]:o.GREATER,[yp]:o.NOTEQUAL};function Qe(D,E){if(E.type===di&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rt||E.magFilter===Go||E.magFilter===xr||E.magFilter===Ii||E.minFilter===Rt||E.minFilter===Go||E.minFilter===xr||E.minFilter===Ii)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,Oe[E.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,Oe[E.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,Oe[E.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,at[E.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===wt||E.minFilter!==xr&&E.minFilter!==Ii||E.type===di&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function it(D,E){let W=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I),P(E));const ne=E.source;let ie=f.get(ne);ie===void 0&&(ie={},f.set(ne,ie));const re=$(E);if(re!==D.__cacheKey){ie[re]===void 0&&(ie[re]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,W=!0),ie[re].usedTimes++;const le=ie[D.__cacheKey];le!==void 0&&(ie[D.__cacheKey].usedTimes--,le.usedTimes===0&&B(E)),D.__cacheKey=re,D.__webglTexture=ie[re].texture}return W}function Xe(D,E,W){return Math.floor(Math.floor(D/W)/E)}function Pt(D,E,W,ne){const re=D.updateRanges;if(re.length===0)t.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,W,ne,E.data);else{re.sort((z,te)=>z.start-te.start);let le=0;for(let z=1;z<re.length;z++){const te=re[le],j=re[z],de=te.start+te.count,ae=Xe(j.start,E.width,4),he=Xe(te.start,E.width,4);j.start<=de+1&&ae===he&&Xe(j.start+j.count-1,E.width,4)===ae?te.count=Math.max(te.count,j.start+j.count-te.start):(++le,re[le]=j)}re.length=le+1;const Z=t.getParameter(o.UNPACK_ROW_LENGTH),J=t.getParameter(o.UNPACK_SKIP_PIXELS),oe=t.getParameter(o.UNPACK_SKIP_ROWS);t.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let z=0,te=re.length;z<te;z++){const j=re[z],de=Math.floor(j.start/4),ae=Math.ceil(j.count/4),he=de%E.width,Ne=Math.floor(de/E.width),qe=ae,se=1;t.pixelStorei(o.UNPACK_SKIP_PIXELS,he),t.pixelStorei(o.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(o.TEXTURE_2D,0,he,Ne,qe,se,W,ne,E.data)}D.clearUpdateRanges(),t.pixelStorei(o.UNPACK_ROW_LENGTH,Z),t.pixelStorei(o.UNPACK_SKIP_PIXELS,J),t.pixelStorei(o.UNPACK_SKIP_ROWS,oe)}}function Mt(D,E,W){let ne=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ne=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ne=o.TEXTURE_3D);const ie=it(D,E),re=E.source;t.bindTexture(ne,D.__webglTexture,o.TEXTURE0+W);const le=i.get(re);if(re.version!==le.__version||ie===!0){if(t.activeTexture(o.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){const se=$e.getPrimaries($e.workingColorSpace),Ue=E.colorSpace===zn?null:$e.getPrimaries(E.colorSpace),We=E.colorSpace===zn||se===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;t.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,n.maxTextureSize);J=De(E,J);const oe=s.convert(E.format,E.colorSpace),z=s.convert(E.type);let te=w(E.internalFormat,oe,z,E.normalized,E.colorSpace,E.isVideoTexture);Qe(ne,E);let j;const de=E.mipmaps,ae=E.isVideoTexture!==!0,he=le.__version===void 0||ie===!0,Ne=re.dataReady,qe=S(E,J);if(E.isDepthTexture)te=x(E.format===en,E.type),he&&(ae?t.texStorage2D(o.TEXTURE_2D,1,te,J.width,J.height):t.texImage2D(o.TEXTURE_2D,0,te,J.width,J.height,0,oe,z,null));else if(E.isDataTexture)if(de.length>0){ae&&he&&t.texStorage2D(o.TEXTURE_2D,qe,te,de[0].width,de[0].height);for(let se=0,Ue=de.length;se<Ue;se++)j=de[se],ae?Ne&&t.texSubImage2D(o.TEXTURE_2D,se,0,0,j.width,j.height,oe,z,j.data):t.texImage2D(o.TEXTURE_2D,se,te,j.width,j.height,0,oe,z,j.data);E.generateMipmaps=!1}else ae?(he&&t.texStorage2D(o.TEXTURE_2D,qe,te,J.width,J.height),Ne&&Pt(E,J,oe,z)):t.texImage2D(o.TEXTURE_2D,0,te,J.width,J.height,0,oe,z,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&he&&t.texStorage3D(o.TEXTURE_2D_ARRAY,qe,te,de[0].width,de[0].height,J.depth);for(let se=0,Ue=de.length;se<Ue;se++)if(j=de[se],E.format!==Li)if(oe!==null)if(ae){if(Ne)if(E.layerUpdates.size>0){const We=su(j.width,j.height,E.format,E.type);for(const ge of E.layerUpdates){const lt=j.data.subarray(ge*We/j.data.BYTES_PER_ELEMENT,(ge+1)*We/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,se,0,0,ge,j.width,j.height,1,oe,lt)}}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,J.depth,oe,j.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,se,te,j.width,j.height,J.depth,0,j.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ne&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,J.depth,oe,z,j.data):t.texImage3D(o.TEXTURE_2D_ARRAY,se,te,j.width,j.height,J.depth,0,oe,z,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(o.TEXTURE_2D,qe,te,de[0].width,de[0].height);for(let se=0,Ue=de.length;se<Ue;se++)j=de[se],E.format!==Li?oe!==null?ae?Ne&&t.compressedTexSubImage2D(o.TEXTURE_2D,se,0,0,j.width,j.height,oe,j.data):t.compressedTexImage2D(o.TEXTURE_2D,se,te,j.width,j.height,0,j.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ne&&t.texSubImage2D(o.TEXTURE_2D,se,0,0,j.width,j.height,oe,z,j.data):t.texImage2D(o.TEXTURE_2D,se,te,j.width,j.height,0,oe,z,j.data)}else if(E.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(o.TEXTURE_2D_ARRAY,qe,te,J.width,J.height,J.depth),Ne)if(E.layerUpdates.size>0){const se=su(J.width,J.height,E.format,E.type);for(const Ue of E.layerUpdates){const We=J.data.subarray(Ue*se/J.data.BYTES_PER_ELEMENT,(Ue+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,oe,z,We)}E.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,z,J.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,te,J.width,J.height,J.depth,0,oe,z,J.data);else if(E.isData3DTexture)ae?(he&&t.texStorage3D(o.TEXTURE_3D,qe,te,J.width,J.height,J.depth),Ne&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,z,J.data)):t.texImage3D(o.TEXTURE_3D,0,te,J.width,J.height,J.depth,0,oe,z,J.data);else if(E.isFramebufferTexture){if(he)if(ae)t.texStorage2D(o.TEXTURE_2D,qe,te,J.width,J.height);else{let se=J.width,Ue=J.height;for(let We=0;We<qe;We++)t.texImage2D(o.TEXTURE_2D,We,te,se,Ue,0,oe,z,null),se>>=1,Ue>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const se=o.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),J.parentNode!==se){se.appendChild(J),d.add(E),se.onpaint=Ue=>{const We=Ue.changedElements;for(const ge of d)We.includes(ge.image)&&(ge.needsUpdate=!0)},se.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,J);else{const We=o.RGBA,ge=o.RGBA,lt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,We,ge,lt,J)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&he){const se=ze(de[0]);t.texStorage2D(o.TEXTURE_2D,qe,te,se.width,se.height)}for(let se=0,Ue=de.length;se<Ue;se++)j=de[se],ae?Ne&&t.texSubImage2D(o.TEXTURE_2D,se,0,0,oe,z,j):t.texImage2D(o.TEXTURE_2D,se,te,oe,z,j);E.generateMipmaps=!1}else if(ae){if(he){const se=ze(J);t.texStorage2D(o.TEXTURE_2D,qe,te,se.width,se.height)}Ne&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,oe,z,J)}else t.texImage2D(o.TEXTURE_2D,0,te,oe,z,J);M(E)&&E.mipmapsAutoUpdate===!0&&y(ne),le.__version=re.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Yt(D,E,W){if(E.image.length!==6)return;const ne=it(D,E),ie=E.source;t.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+W);const re=i.get(ie);if(ie.version!==re.__version||ne===!0){t.activeTexture(o.TEXTURE0+W);const le=$e.getPrimaries($e.workingColorSpace),Z=E.colorSpace===zn?null:$e.getPrimaries(E.colorSpace),J=E.colorSpace===zn||le===Z?o.NONE:o.BROWSER_DEFAULT_WEBGL;t.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const oe=E.isCompressedTexture||E.image[0].isCompressedTexture,z=E.image[0]&&E.image[0].isDataTexture,te=[];for(let ge=0;ge<6;ge++)!oe&&!z?te[ge]=v(E.image[ge],!0,n.maxCubemapSize):te[ge]=z?E.image[ge].image:E.image[ge],te[ge]=De(E,te[ge]);const j=te[0],de=s.convert(E.format,E.colorSpace),ae=s.convert(E.type);let he=w(E.internalFormat,de,ae,E.normalized,E.colorSpace);const Ne=E.isVideoTexture!==!0,qe=re.__version===void 0||ne===!0,se=ie.dataReady;let Ue=S(E,j);Qe(o.TEXTURE_CUBE_MAP,E);let We;if(E.isDepthTexture){if(he=x(E.format===en,E.type),qe)if(Ne)t.texStorage2D(o.TEXTURE_CUBE_MAP,1,he,j.width,j.height);else for(let ge=0;ge<6;ge++)t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,j.width,j.height,0,de,ae,null)}else if(oe){Ne&&qe&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ue,he,j.width,j.height);for(let ge=0;ge<6;ge++){We=te[ge].mipmaps;for(let lt=0;lt<We.length;lt++){const Kt=We[lt];E.format!==Li?de!==null?Ne?se&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,0,0,Kt.width,Kt.height,de,Kt.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,he,Kt.width,Kt.height,0,Kt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?se&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,0,0,Kt.width,Kt.height,de,ae,Kt.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt,he,Kt.width,Kt.height,0,de,ae,Kt.data)}}}else{if(We=E.mipmaps,Ne&&qe){We.length>0&&Ue++;const ge=ze(te[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ue,he,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(z){Ne?se&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te[ge].width,te[ge].height,de,ae,te[ge].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,te[ge].width,te[ge].height,0,de,ae,te[ge].data);for(let lt=0;lt<We.length;lt++){const An=We[lt].image[ge].image;Ne?se&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,0,0,An.width,An.height,de,ae,An.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,he,An.width,An.height,0,de,ae,An.data)}}else{Ne?se&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,de,ae,te[ge]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,de,ae,te[ge]);for(let lt=0;lt<We.length;lt++){const Kt=We[lt];Ne?se&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,0,0,de,ae,Kt.image[ge]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ge,lt+1,he,de,ae,Kt.image[ge])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(o.TEXTURE_CUBE_MAP),re.__version=ie.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function pt(D,E,W,ne,ie,re){const le=s.convert(W.format,W.colorSpace),Z=s.convert(W.type),J=w(W.internalFormat,le,Z,W.normalized,W.colorSpace),oe=i.get(E),z=i.get(W);if(z.__renderTarget=E,!oe.__hasExternalTextures){const te=Math.max(1,E.width>>re),j=Math.max(1,E.height>>re);ie===o.TEXTURE_3D||ie===o.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,J,te,j,E.depth,0,le,Z,null):t.texImage2D(ie,re,J,te,j,0,le,Z,null)}t.bindFramebuffer(o.FRAMEBUFFER,D),ce(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ne,ie,z.__webglTexture,0,ut(E)):(ie===o.TEXTURE_2D||ie>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ne,ie,z.__webglTexture,re),t.bindFramebuffer(o.FRAMEBUFFER,null)}function pi(D,E,W){if(o.bindRenderbuffer(o.RENDERBUFFER,D),E.depthBuffer){const ne=E.depthTexture,ie=ne&&ne.isDepthTexture?ne.type:null,re=x(E.stencilBuffer,ie),le=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;ce(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ut(E),re,E.width,E.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,ut(E),re,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,re,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,le,o.RENDERBUFFER,D)}else{const ne=E.textures;for(let ie=0;ie<ne.length;ie++){const re=ne[ie],le=s.convert(re.format,re.colorSpace),Z=s.convert(re.type),J=w(re.internalFormat,le,Z,re.normalized,re.colorSpace);ce(E)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ut(E),J,E.width,E.height):W?o.renderbufferStorageMultisample(o.RENDERBUFFER,ut(E),J,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,J,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(D,E,W){const ne=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(o.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(E.depthTexture);ie.__renderTarget=E;const re=ne?E.depthTexture.image[0]:E.depthTexture.image;(!ie.__webglTexture||re.width!==E.width||re.height!==E.height)&&(re.width=E.width,re.height=E.height,E.depthTexture.needsUpdate=!0),ne?fe(E.depthTexture,0):ue(E.depthTexture,0);const le=ie.__webglTexture,Z=ut(E),J=ne?o.TEXTURE_CUBE_MAP_POSITIVE_X+W:o.TEXTURE_2D,oe=E.depthTexture.format===en?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Gn)ce(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,oe,J,le,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,oe,J,le,0);else if(E.depthTexture.format===en)ce(E)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,oe,J,le,0,Z):o.framebufferTexture2D(o.FRAMEBUFFER,oe,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(D){const E=i.get(D),W=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const ne=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ne){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ne.removeEventListener("dispose",ie)};ne.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=ne}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)Tt(E.__webglFramebuffer[ne],D,ne);else D.texture.mipmaps.length>0?Tt(E.__webglFramebuffer[0],D,0):Tt(E.__webglFramebuffer,D,0);else if(W){E.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[ne]),E.__webglDepthbuffer[ne]===void 0)E.__webglDepthbuffer[ne]=o.createRenderbuffer(),pi(E.__webglDepthbuffer[ne],D,!1);else{const ie=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer[ne];o.bindRenderbuffer(o.RENDERBUFFER,re),o.framebufferRenderbuffer(o.FRAMEBUFFER,ie,o.RENDERBUFFER,re)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),pi(E.__webglDepthbuffer,D,!1);else{const ie=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,re=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,re),o.framebufferRenderbuffer(o.FRAMEBUFFER,ie,o.RENDERBUFFER,re)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function ei(D,E,W){const ne=i.get(D);E!==void 0&&pt(ne.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),W!==void 0&&Qt(D)}function ti(D){const E=D.texture,W=i.get(D),ne=i.get(E);D.addEventListener("dispose",F),P(D);const ie=D.textures,re=D.isWebGLCubeRenderTarget===!0,le=ie.length>1;if(le||(ne.__webglTexture===void 0&&(ne.__webglTexture=o.createTexture()),ne.__version=E.version,r.memory.textures++),re){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let J=0;J<E.mipmaps.length;J++)W.__webglFramebuffer[Z][J]=o.createFramebuffer()}else W.__webglFramebuffer[Z]=o.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)W.__webglFramebuffer[Z]=o.createFramebuffer()}else W.__webglFramebuffer=o.createFramebuffer();if(le)for(let Z=0,J=ie.length;Z<J;Z++){const oe=i.get(ie[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=o.createTexture(),r.memory.textures++)}if(D.samples>0&&ce(D)===!1){W.__webglMultisampledFramebuffer=o.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){const J=ie[Z];W.__webglColorRenderbuffer[Z]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);const oe=s.convert(J.format,J.colorSpace),z=s.convert(J.type),te=w(J.internalFormat,oe,z,J.normalized,J.colorSpace,D.isXRRenderTarget===!0),j=ut(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,j,te,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Z,o.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(W.__webglDepthRenderbuffer=o.createRenderbuffer(),pi(W.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(re){t.bindTexture(o.TEXTURE_CUBE_MAP,ne.__webglTexture),Qe(o.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)pt(W.__webglFramebuffer[Z][J],D,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pt(W.__webglFramebuffer[Z],D,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(E)?y(o.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Z=0,J=ie.length;Z<J;Z++){const oe=ie[Z],z=i.get(oe);let te=o.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(te,z.__webglTexture),Qe(te,oe),pt(W.__webglFramebuffer,D,oe,o.COLOR_ATTACHMENT0+Z,te,0),M(oe)&&y(te)}t.unbindTexture()}else{let Z=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Z=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),Qe(Z,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)pt(W.__webglFramebuffer[J],D,E,o.COLOR_ATTACHMENT0,Z,J);else pt(W.__webglFramebuffer,D,E,o.COLOR_ATTACHMENT0,Z,0);M(E)?y(Z):E.mipmaps.length>0&&o.texParameteri(Z,o.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Qt(D)}function V(D){const E=D.textures;for(let W=0,ne=E.length;W<ne;W++){const ie=E[W];if(M(ie)&&ie.mipmapsAutoUpdate===!0){const re=b(D),le=i.get(ie).__webglTexture;t.bindTexture(re,le),y(re),t.unbindTexture()}}}const ii=[];function ht(D){if(D.samples>0){if(ce(D)===!1){const E=D.textures,W=D.width,ne=D.height;let ie=o.COLOR_BUFFER_BIT;const re=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,le=i.get(D),Z=E.length>1;if(Z)for(let oe=0;oe<E.length;oe++)t.bindFramebuffer(o.FRAMEBUFFER,le.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,le.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(o.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(o.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<E.length;oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=o.STENCIL_BUFFER_BIT)),Z){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);const z=i.get(E[oe]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,z,0)}o.blitFramebuffer(0,0,W,ne,0,0,W,ne,ie,o.NEAREST),l===!0&&(ii.length=0,ii.push(o.COLOR_ATTACHMENT0+oe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ii.push(re),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ii))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<E.length;oe++){t.bindFramebuffer(o.FRAMEBUFFER,le.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);const z=i.get(E[oe]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,le.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+oe,o.TEXTURE_2D,z,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const E=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function ut(D){return Math.min(n.maxSamples,D.samples)}function ce(D){const E=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(D){const E=r.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function De(D,E){const W=D.colorSpace,ne=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||W!==Gt&&W!==zn&&($e.getTransfer(W)===rt?(ne!==Li||ie!==_i)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",W)),E}function ze(D){return typeof HTMLImageElement!="undefined"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame!="undefined"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=ee,this.setTexture2D=ue,this.setTexture2DArray=ye,this.setTexture3D=Ae,this.setTextureCube=fe,this.rebindTextures=ei,this.setupRenderTarget=ti,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ce,this.dispose=N}function Hx(o,e){function t(i,n=zn){let s;const r=$e.getTransfer(n);if(i===_i)return o.UNSIGNED_BYTE;if(i===mc)return o.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return o.UNSIGNED_SHORT_5_5_5_1;if(i===xd)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===yd)return o.UNSIGNED_INT_10F_11F_11F_REV;if(i===_d)return o.BYTE;if(i===vd)return o.SHORT;if(i===Cr)return o.UNSIGNED_SHORT;if(i===pc)return o.INT;if(i===nn)return o.UNSIGNED_INT;if(i===di)return o.FLOAT;if(i===Ct)return o.HALF_FLOAT;if(i===Md)return o.ALPHA;if(i===Sd)return o.RGB;if(i===Li)return o.RGBA;if(i===Gn)return o.DEPTH_COMPONENT;if(i===en)return o.DEPTH_STENCIL;if(i===fa)return o.RED;if(i===_c)return o.RED_INTEGER;if(i===os)return o.RG;if(i===vc)return o.RG_INTEGER;if(i===xc)return o.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Yo)if(r===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===bl||i===wl||i===El)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Jo||i===Il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tl||i===Al)return r===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cl)return s.COMPRESSED_R11_EAC;if(i===Pl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Jo)return s.COMPRESSED_RG11_EAC;if(i===Il)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ll)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return r===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Yl||i===Kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ql)return r===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Zl||i===Qo||i===jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$l)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vn?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}const Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`;class Wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new bt({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xx extends En{constructor(e,t){super();const i=this;let n=null,s=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const _=typeof XRWebGLBinding!="undefined",m=new Wx,g={},v=t.getContextAttributes();let M=null,y=null;const b=[],w=[],x=new we;let S=null,P=null;const T=new ai;T.viewport=new ft;const I=new ai;I.viewport=new ft;const F=[T,I],L=new zm;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=b[$];return ue===void 0&&(ue=new Pa,b[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=b[$];return ue===void 0&&(ue=new Pa,b[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=b[$];return ue===void 0&&(ue=new Pa,b[$]=ue),ue.getHandSpace()};function U($){const ue=w.indexOf($.inputSource);if(ue===-1)return;const ye=b[ue];ye!==void 0&&(ye.update($.inputSource,$.frame,c||r),ye.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",G);for(let $=0;$<b.length;$++){const ue=w[$];ue!==null&&(w[$]=null,b[$].disconnect(ue))}C=null,N=null,m.reset();for(const $ in g)delete g[$];if(e.setRenderTarget(M),f=null,u=null,d=null,n=null,y=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=e.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",B),n.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ae=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=v.stencil?en:Gn,Ae=v.stencil?Vn:nn);const Oe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Oe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Vt(u.textureWidth,u.textureHeight,{format:Li,type:_i,depthTexture:new Xn(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,t,ye),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vt(f.framebufferWidth,f.framebufferHeight,{format:Li,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(a),Ee.setContext(n),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G($){for(let ue=0;ue<$.removed.length;ue++){const ye=$.removed[ue],Ae=w.indexOf(ye);Ae>=0&&(w[Ae]=null,b[Ae].disconnect(ye))}for(let ue=0;ue<$.added.length;ue++){const ye=$.added[ue];let Ae=w.indexOf(ye);if(Ae===-1){for(let Oe=0;Oe<b.length;Oe++)if(Oe>=w.length){w.push(ye),Ae=Oe;break}else if(w[Oe]===null){w[Oe]=ye,Ae=Oe;break}if(Ae===-1)break}const fe=b[Ae];fe&&fe.connect(ye)}}function k($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let ue=$.near,ye=$.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),L.near=I.near=T.near=ue,L.far=I.far=T.far=ye,(C!==L.near||N!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,N=L.far),L.layers.mask=$.layers.mask|6,T.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;const Ae=$.parent,fe=L.cameras;k(L,Ae);for(let Oe=0;Oe<fe.length;Oe++)k(fe[Oe],Ae);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),Y($,L,Ae)};function Y($,ue,ye){ye===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(ye.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return g[$]};let Q=null;function ee($,ue){if(h=ue.getViewerPose(c||r),p=ue,h!==null){const ye=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ae=!1;ye.length!==L.cameras.length&&(L.cameras.length=0,Ae=!0);for(let Be=0;Be<ye.length;Be++){const Qe=ye[Be];let it=null;if(f!==null)it=f.getViewport(Qe);else{const Pt=d.getViewSubImage(u,Qe);it=Pt.viewport,Be===0&&(e.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(y))}let Xe=F[Be];Xe===void 0&&(Xe=new ai,Xe.layers.enable(Be),Xe.viewport=new ft,F[Be]=Xe),Xe.matrix.fromArray(Qe.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(Qe.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(it.x,it.y,it.width,it.height),Be===0&&(L.matrix.copy(Xe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ae===!0&&L.cameras.push(Xe)}const fe=n.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();const Be=d.getDepthInformation(ye[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,n.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<ye.length;Be++){const Qe=ye[Be].camera;if(Qe){let it=g[Qe];it||(it=new Yd,g[Qe]=it);const Xe=d.getCameraImage(Qe);it.sourceTexture=Xe}}}}for(let ye=0;ye<b.length;ye++){const Ae=w[ye],fe=b[ye];Ae!==null&&fe!==void 0&&fe.update(Ae,ue,c||r)}Q&&Q($,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}const Ee=new of;Ee.setAnimationLoop(ee),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}}const qx=new Fe,gf=new Ve;gf.set(-1,0,0,0,1,0,0,0,1);function Yx(o,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Kd(o)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Kx(o,e,t,i){let n={},s={};function r(v,M){const y=M.program;i.uniformBlockBinding(v,y,n[v.id])}function a(v,M){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));const b=M.program;i.updateUBOMapping(v,b);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){const M=o.createBuffer(),y=v.__size,b=v.usage;return o.bindBuffer(o.UNIFORM_BUFFER,M),o.bufferData(o.UNIFORM_BUFFER,y,b),o.bindBuffer(o.UNIFORM_BUFFER,null),M}function c(v){const M=n[v.id],y=v.uniforms,b=v.__cache;o.bindBuffer(o.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){const S=y[w];if(Array.isArray(S))for(let P=0,T=S.length;P<T;P++)h(S[P],w,P,b);else h(S,w,0,b)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function h(v,M,y,b){if(u(v,M,y,b)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){const T=x[P],I=_(T,!0);d(T,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,w,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,b){const w=v.value,x=M+"_"+y;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);const S=b[x];let P=!1;for(let T=0;T<w.length;T++)f(w[T],S,T)===!0&&(P=!0);return P}return f(w,b,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{const b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let y=0;const b=16;for(let x=0,S=M.length;x<S;x++){const P=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,I=P.length;T<I;T++){const F=P[T],L=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(M[x])||Array.isArray(F.value);let N=y;for(let B=0,G=L.length;B<G;B++){const k=L[B],Y=_(k,C),Q=y%b,ee=Q%Y.boundary,Ee=Q+ee;y+=ee,Ee!==0&&b-Ee<Y.storage&&(y+=b-Ee),B===0&&(N=y),y+=Y.storage}const U=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new U((y-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}const w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function _(v,M){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){const M=v.target;M.removeEventListener("dispose",m),o.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function g(){for(const v in n)o.deleteBuffer(n[v]);n={},s={}}return{bind:r,update:a,dispose:g}}const $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function Zx(){return Ki===null&&(Ki=new Wn($x,16,16,os,Ct),Ki.name="DFG_LUT",Ki.minFilter=Rt,Ki.magFilter=Rt,Ki.wrapS=Pi,Ki.wrapT=Pi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class jx{constructor(e={}){const{canvas:t=bp(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_i}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const _=f,m=new Set([xc,vc,_c]),g=new Set([_i,nn,Cr,Vn,mc,gc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const x=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let I=!1,F=null,L=null,C=null,N=null;this._outputColorSpace=Lt;let U=0,B=0,G=null,k=-1,Y=null;const Q=new ft,ee=new ft;let Ee=null;const $=new Me(0);let ue=0,ye=t.width,Ae=t.height,fe=1,Oe=null,at=null;const Be=new ft(0,0,ye,Ae),Qe=new ft(0,0,ye,Ae);let it=!1;const Xe=new Fr,Pt=new Pc;let Mt=!1,Yt=!1;const pt=new Fe,pi=new O,Tt=new ft,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ei=!1;function ti(){return G===null?fe:1}let V=i;function ii(R,H){return t.getContext(R,H)}let ht,ut,ce,vt,De,ze,D,E,W,ne,ie,re,le,Z,J,oe,z,te,j,de,ae,he,Ne;try{const R={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oc}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",ge,!1),V===null){const H="webgl2";if(V=ii(H,R),V===null)throw ii(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(R){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),He("WebGLRenderer: "+R.message),R}function qe(){ht=new ev(V),ht.init(),ae=new Hx(V,ht),ut=new G_(V,ht,e,ae),ce=new zx(V,ht),ut.reversedDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),L=V.createFramebuffer(),C=V.createFramebuffer(),N=V.createFramebuffer(),vt=new nv(V),De=new Ex,ze=new kx(V,ht,ce,De,ut,ae,vt),D=new Q_(T),E=new rg(V),he=new H_(V,E),W=new tv(V,E,vt,he),ne=new rv(V,W,E,he,vt),te=new sv(V,ut,ze),J=new W_(De),ie=new wx(T,D,ht,ut,he,J),re=new Yx(T,De),le=new Ax,Z=new Dx(ht),z=new k_(T,D,ce,ne,p,l),oe=new Bx(T,ne,ut),Ne=new Kx(V,vt,ut,ce),j=new V_(V,ht,vt),de=new iv(V,ht,vt),vt.programs=ie.programs,T.capabilities=ut,T.extensions=ht,T.properties=De,T.renderLists=le,T.shadowMap=oe,T.state=ce,T.info=vt}_!==_i&&(P=new av(_,t.width,t.height,a,n,s));const se=new Xx(T,V);this.xr=se,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(R){R!==void 0&&(fe=R,this.setSize(ye,Ae,!1))},this.getSize=function(R){return R.set(ye,Ae)},this.setSize=function(R,H,K=!0){if(se.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=R,Ae=H,t.width=Math.floor(R*fe),t.height=Math.floor(H*fe),K===!0&&(t.style.width=R+"px",t.style.height=H+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(ye*fe,Ae*fe).floor()},this.setDrawingBufferSize=function(R,H,K){ye=R,Ae=H,fe=K,t.width=Math.floor(R*K),t.height=Math.floor(H*K),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(_===_i){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(Be)},this.setViewport=function(R,H,K,X){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,H,K,X),ce.viewport(Q.copy(Be).multiplyScalar(ti()).round())},this.getScissor=function(R){return R.copy(Qe)},this.setScissor=function(R,H,K,X){R.isVector4?Qe.set(R.x,R.y,R.z,R.w):Qe.set(R,H,K,X),ce.scissor(ee.copy(Qe).multiplyScalar(ti()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(R){ce.setScissorTest(it=R)},this.setOpaqueSort=function(R){Oe=R},this.setTransparentSort=function(R){at=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,K=!0){let X=0;if(R){let q=!1;if(G!==null){const me=G.texture.format;q=m.has(me)}if(q){const me=G.texture.type,Te=g.has(me),pe=z.getClearColor(),xe=z.getClearAlpha(),Pe=pe.r,Ge=pe.g,je=pe.b;Te?(v[0]=Pe,v[1]=Ge,v[2]=je,v[3]=xe,V.clearBufferuiv(V.COLOR,0,v)):(M[0]=Pe,M[1]=Ge,M[2]=je,M[3]=xe,V.clearBufferiv(V.COLOR,0,M))}else X|=V.COLOR_BUFFER_BIT}H&&(X|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&V.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),z.dispose(),le.dispose(),Z.dispose(),ze.dispose(),De.dispose(),D.dispose(),ne.dispose(),W.dispose(),he.dispose(),Ne.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",Zc),se.removeEventListener("sessionend",jc),qn.stop()};function Ue(R){R.preventDefault(),na("WebGLRenderer: Context Lost."),I=!0}function We(){na("WebGLRenderer: Context Restored."),I=!1;const R=vt.autoReset,H=oe.enabled,K=oe.autoUpdate,X=oe.needsUpdate,q=oe.type;qe(),vt.autoReset=R,oe.enabled=H,oe.autoUpdate=K,oe.needsUpdate=X,oe.type=q}function ge(R){He("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){const H=R.target;H.removeEventListener("dispose",lt),Kt(H)}function Kt(R){An(R),De.remove(R)}function An(R){const H=De.get(R).programs;H!==void 0&&(H.forEach(function(K){ie.releaseProgram(K)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,K,X,q,me){H===null&&(H=Qt);const Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=kf(R,H,K,X,q);ce.setMaterial(X,Te);let xe=K.index,Pe=1;if(X.wireframe===!0){if(xe=W.getWireframeAttribute(K),xe===void 0)return;Pe=2}const Ge=K.drawRange,je=K.attributes.position;let Re=Ge.start*Pe,Je=(Ge.start+Ge.count)*Pe;me!==null&&(Re=Math.max(Re,me.start*Pe),Je=Math.min(Je,(me.start+me.count)*Pe)),xe!==null?(Re=Math.max(Re,0),Je=Math.min(Je,xe.count)):je!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,je.count));const Dt=Je-Re;if(Dt<0||Dt===1/0)return;he.setup(q,X,pe,K,xe);let _t,mt=j;if(xe!==null&&(_t=E.get(xe),mt=de,mt.setIndex(_t)),q.isMesh)X.wireframe===!0?(ce.setLineWidth(X.wireframeLinewidth*ti()),mt.setMode(V.LINES)):mt.setMode(V.TRIANGLES);else if(q.isLine){let ni=X.linewidth;ni===void 0&&(ni=1),ce.setLineWidth(ni*ti()),q.isLineSegments?mt.setMode(V.LINES):q.isLineLoop?mt.setMode(V.LINE_LOOP):mt.setMode(V.LINE_STRIP)}else q.isPoints?mt.setMode(V.POINTS):q.isSprite&&mt.setMode(V.TRIANGLES);if(q.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const ni=q._multiDrawStarts,Ce=q._multiDrawCounts,li=q._multiDrawCount,nt=xe?E.get(xe).bytesPerElement:1,Yn=De.get(X).currentProgram.getUniforms();for(let si=0;si<li;si++)Yn.setValue(V,"_gl_DrawID",si),mt.render(ni[si]/nt,Ce[si])}else if(q.isInstancedMesh)mt.renderInstances(Re,Dt,q.count);else if(K.isInstancedBufferGeometry){const ni=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,ni);mt.renderInstances(Re,Dt,Ce)}else mt.render(Re,Dt)};function $c(R,H,K,X){F!==null&&R.isNodeMaterial&&F.setObject(X,R),Mt===!0&&J.setState(R,K,!1),R.transparent===!0&&R.side===ui&&R.forceSinglePass===!1?(R.side=xi,R.needsUpdate=!0,Js(R,H,X),R.side=wn,R.needsUpdate=!0,Js(R,H,X),R.side=ui):Js(R,H,X)}this.compile=function(R,H,K=null){K===null&&(K=R),F!==null&&F.renderStart(R,H,K),w=Z.get(K),w.init(H),S.push(w),K.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),R!==K&&R.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Yt=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,Yt),Mt===!0&&J.setGlobalState(this.clippingPlanes,H),F!==null&&oe.render(w.state.shadowsArray,K,H);const X=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const me=q.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const pe=me[Te];$c(pe,K,H,q),X.add(pe)}else $c(me,K,H,q),X.add(me)}),w=S.pop(),F!==null&&F.renderEnd(),X},this.compileAsync=function(R,H,K=null){const X=this.compile(R,H,K);return new Promise(q=>{function me(){if(X.forEach(function(Te){const xe=De.get(Te).currentProgram;(xe===void 0||xe.isReady())&&X.delete(Te)}),X.size===0){q(R);return}setTimeout(me,10)}ht.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ya=null;function Bf(R){ya&&ya(R)}function Zc(){qn.stop()}function jc(){qn.start()}const qn=new of;qn.setAnimationLoop(Bf),typeof self!="undefined"&&qn.setContext(self),this.setAnimationLoop=function(R){ya=R,se.setAnimationLoop(R),R===null?qn.stop():qn.start()},se.addEventListener("sessionstart",Zc),se.addEventListener("sessionend",jc),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(R,H);const K=se.enabled===!0&&se.isPresenting===!0,X=P!==null&&(G===null||K)&&P.begin(T,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(H),H=se.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,H,G),w=Z.get(R,S.length),w.init(H),w.state.textureUnits=ze.getTextureUnits(),S.push(w),pt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Pt.setFromArrayCamera(H):Xe.setFromProjectionMatrix(pt,Vi,H.reversedDepth),Yt=this.localClippingEnabled,Mt=J.init(this.clippingPlanes,Yt),b=le.get(R,x.length),b.init(),x.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Te=T.xr.getDepthSensingMesh();Te!==null&&Ma(Te,H,-1/0,T.sortObjects)}Ma(R,H,0,T.sortObjects),b.finish(),F!==null&&F.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Oe,at),ei=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ei&&z.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&J.beginShadows();const q=w.state.shadowsArray;if(oe.render(q,R,H),Mt===!0&&J.endShadows(),(X&&P.hasRenderPass())===!1){const Te=b.opaque,pe=b.transmissive;if(w.setupLights(),H.isArrayCamera){const xe=H.cameras;if(pe.length>0)for(let Pe=0,Ge=xe.length;Pe<Ge;Pe++){const je=xe[Pe];Qc(Te,pe,R,je)}ei&&z.render(R);for(let Pe=0,Ge=xe.length;Pe<Ge;Pe++){const je=xe[Pe];Jc(b,R,je,je.viewport)}}else pe.length>0&&Qc(Te,pe,R,H),ei&&z.render(R),Jc(b,R,H)}G!==null&&B===0&&(ze.updateMultisampleRenderTarget(G),ze.updateRenderTargetMipmap(G)),X&&P.end(T),R.isScene===!0&&R.onAfterRender(T,R,H),he.resetDefaultState(),k=-1,Y=null,S.pop(),S.length>0?(w=S[S.length-1],ze.setTextureUnits(w.state.textureUnits),Mt===!0&&J.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,F!==null&&F.renderEnd()};function Ma(R,H,K,X){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)K=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const Te=H.isArrayCamera?Pt:Xe;if(!R.frustumCulled||R.intersectsFrustum(Te)){X&&Tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);const pe=ne.update(R),xe=R.material;xe.visible&&b.push(R,pe,xe,K,Tt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){const Te=H.isArrayCamera?Pt:Xe;if(!R.frustumCulled||R.intersectsFrustum(Te)){const pe=ne.update(R),xe=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tt.copy(R.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Tt.copy(pe.boundingSphere.center)),Tt.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(xe)){const Pe=pe.groups;for(let Ge=0,je=Pe.length;Ge<je;Ge++){const Re=Pe[Ge],Je=xe[Re.materialIndex];Je&&Je.visible&&b.push(R,pe,Je,K,Tt.z,Re,H)}}else xe.visible&&b.push(R,pe,xe,K,Tt.z,null,H)}}}const me=R.children;for(let Te=0,pe=me.length;Te<pe;Te++)Ma(me[Te],H,K,X)}function Jc(R,H,K,X){const{opaque:q,transmissive:me,transparent:Te}=R;w.setupLightsView(K),Mt===!0&&J.setGlobalState(T.clippingPlanes,K),X&&ce.viewport(Q.copy(X)),q.length>0&&Yr(q,H,K),me.length>0&&Yr(me,H,K),Te.length>0&&Yr(Te,H,K),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Qc(R,H,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){const Re=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Vt(1,1,{generateMipmaps:!0,type:Re?Ct:_i,minFilter:Ii,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const me=w.state.transmissionRenderTarget[X.id],Te=X.viewport||Q;me.setSize(Te.z*T.transmissionResolutionScale,Te.w*T.transmissionResolutionScale);const pe=T.getRenderTarget(),xe=T.getActiveCubeFace(),Pe=T.getActiveMipmapLevel();T.setRenderTarget(me),T.getClearColor($),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),ei&&z.render(K);const Ge=T.toneMapping;T.toneMapping=Mn;const je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),Mt===!0&&J.setGlobalState(T.clippingPlanes,X),Yr(R,K,X),ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,Dt=H.length;Je<Dt;Je++){const _t=H[Je],{object:mt,geometry:ni,material:Ce,group:li}=_t;if(Ce.side===ui&&mt.layers.test(X.layers)){const nt=Ce.side;Ce.side=xi,Ce.needsUpdate=!0,eh(mt,K,X,ni,Ce,li),Ce.side=nt,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me))}T.setRenderTarget(pe,xe,Pe),T.setClearColor($,ue),je!==void 0&&(X.viewport=je),T.toneMapping=Ge}function Yr(R,H,K){const X=H.isScene===!0?H.overrideMaterial:null;for(let q=0,me=R.length;q<me;q++){const Te=R[q],{object:pe,geometry:xe,group:Pe}=Te;let Ge=Te.material;Ge.allowOverride===!0&&X!==null&&(Ge=X),pe.layers.test(K.layers)&&eh(pe,H,K,xe,Ge,Pe)}}function eh(R,H,K,X,q,me){F!==null&&q.isNodeMaterial&&F.setObject(R,q),R.onBeforeRender(T,H,K,X,q,me),R.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(T,H,K,X,R,me),q.transparent===!0&&q.side===ui&&q.forceSinglePass===!1?(q.side=xi,q.needsUpdate=!0,T.renderBufferDirect(K,H,X,q,R,me),q.side=wn,q.needsUpdate=!0,T.renderBufferDirect(K,H,X,q,R,me),q.side=ui):T.renderBufferDirect(K,H,X,q,R,me),R.onAfterRender(T,H,K,X,q,me)}function th(R){let H=0;for(const K of R)K.texture!==null&&H++;return H}function Js(R,H,K){H.isScene!==!0&&(H=Qt);const X=De.get(R),q=w.state.lights,me=w.state.shadowsArray,Te=q.state.version,pe=ie.getParameters(R,q.state,me,H,K,w.state.lightProbeGridArray),xe=ie.getProgramCacheKey(pe);let Pe=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;const Ge=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=D.get(R.envMap||X.environment,Ge),X.envMapRotation=X.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Pe===void 0&&(R.addEventListener("dispose",lt),Pe=new Map,X.programs=Pe,X.programVariants=new Map);let je=Pe.get(xe);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Te)return nh(R,pe),je}else pe.uniforms=ie.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,K,pe),R.onBeforeCompile(pe,T),je=ie.acquireProgram(pe,xe),Pe.set(xe,je),X.uniforms=pe.uniforms;const Re=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Re.clippingPlanes=J.uniform),nh(R,pe),X.needsLights=Vf(R),X.lightsStateVersion=Te,X.needsLights&&(Re.ambientLightColor.value=q.state.ambient,Re.lightProbe.value=q.state.probe,Re.sunLights.value=q.state.sun,Re.sunLightShadows.value=q.state.sunShadow,Re.directionalLights.value=q.state.directional,Re.directionalLightShadows.value=q.state.directionalShadow,Re.spotLights.value=q.state.spot,Re.spotLightShadows.value=q.state.spotShadow,Re.rectAreaLights.value=q.state.rectArea,Re.ltc_1.value=q.state.rectAreaLTC1,Re.ltc_2.value=q.state.rectAreaLTC2,Re.pointLights.value=q.state.point,Re.pointLightShadows.value=q.state.pointShadow,Re.hemisphereLights.value=q.state.hemi,Re.sunShadowMatrix.value=q.state.sunShadowMatrix,Re.sunShadowCascade.value=q.state.sunShadowCascade,Re.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Re.spotLightMatrix.value=q.state.spotLightMatrix,Re.spotLightMap.value=q.state.spotLightMap,Re.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=th(w.state.lightProbeGridArray),X.currentProgram=je,X.uniformsList=null,je}function zf(R,H,K,X,q){const me=De.get(R),Te=me.currentProgram.id+","+X+","+q;let pe=me.programVariants.get(Te);return pe===void 0?(pe=Js(R,H,K),me.programVariants.set(Te,pe)):(me.currentProgram=pe,me.uniformsList=null,me.outputColorSpace=X,me.toneMapping=q),pe}function ih(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Ko.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function nh(R,H){const K=De.get(R);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function kf(R,H,K,X,q){H.isScene!==!0&&(H=Qt),ze.resetTextureUnits();const me=H.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,pe=G===null?T.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:$e.workingColorSpace,xe=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pe=D.get(X.envMap||Te,xe),Ge=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,je=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!K.morphAttributes.position,Je=!!K.morphAttributes.normal,Dt=!!K.morphAttributes.color;let _t=Mn;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(_t=T.toneMapping);const mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ni=mt!==void 0?mt.length:0,Ce=De.get(X),li=w.state.lights;if(Mt===!0&&(Yt===!0||R!==Y)){const St=R===Y&&X.id===k;J.setState(X,R,St)}let nt=!1,Yn=!1;X.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==li.state.version||q.isBatchedMesh&&Ce.batching===!1||!q.isBatchedMesh&&Ce.batching===!0||q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ce.instancing===!1||!q.isInstancedMesh&&Ce.instancing===!0||q.isSkinnedMesh&&Ce.skinning===!1||!q.isSkinnedMesh&&Ce.skinning===!0||q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null||Ce.envMap!==Pe||X.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==Ge||Ce.vertexTangents!==je||Ce.morphTargets!==Re||Ce.morphNormals!==Je||Ce.morphColors!==Dt||Ce.morphTargetsCount!==ni||Ce.numLightProbeGrids!==th(w.state.lightProbeGridArray)?nt=!0:(Ce.outputColorSpace!==pe||Ce.toneMapping!==_t)&&(Yn=!0):(nt=!0,Ce.__version=X.version);let si=Ce.currentProgram;(nt===!0||Yn===!0)&&(si=Yn===!0?zf(X,H,q,pe,_t):Js(X,H,q),F&&X.isNodeMaterial&&F.onUpdateProgram(X,si,Ce));let Kr=!1,Rn=!1,Kn=!1;const et=si.getUniforms(),jt=Ce.uniforms;if(ce.useProgram(si.program)&&(Kr=!0,Rn=!0,Kn=!0),X.id!==k&&(k=X.id,Rn=!0),Kr||Y!==R){ce.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),et.setValue(V,"projectionMatrix",R.projectionMatrix),et.setValue(V,"viewMatrix",R.matrixWorldInverse);const $t=et.map.cameraPosition;$t!==void 0&&$t.setValue(V,pi.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&et.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&et.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,Rn=!0,Kn=!0)}if(Ce.needsLights&&(li.state.sunShadowMap.length>0&&et.setValue(V,"sunShadowMap",li.state.sunShadowMap,ze),li.state.directionalShadowMap.length>0&&et.setValue(V,"directionalShadowMap",li.state.directionalShadowMap,ze),li.state.spotShadowMap.length>0&&et.setValue(V,"spotShadowMap",li.state.spotShadowMap,ze),li.state.pointShadowMap.length>0&&et.setValue(V,"pointShadowMap",li.state.pointShadowMap,ze)),q.isSkinnedMesh){et.setOptional(V,q,"bindMatrix"),et.setOptional(V,q,"bindMatrixInverse");const St=q.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),et.setValue(V,"boneTexture",St.boneTexture,ze))}q.isBatchedMesh&&(et.setOptional(V,q,"batchingTexture"),et.setValue(V,"batchingTexture",q._matricesTexture,ze),et.setOptional(V,q,"batchingIdTexture"),et.setValue(V,"batchingIdTexture",q._indirectTexture,ze),et.setOptional(V,q,"batchingColorTexture"),q._colorsTexture!==null&&et.setValue(V,"batchingColorTexture",q._colorsTexture,ze));const Ni=K.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&te.update(q,K,si),(Rn||Ce.receiveShadow!==q.receiveShadow)&&(Ce.receiveShadow=q.receiveShadow,et.setValue(V,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(jt.envMapIntensity.value=H.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Zx()),Rn){if(et.setValue(V,"toneMappingExposure",T.toneMappingExposure),Ce.needsLights&&Hf(jt,Kn),me&&X.fog===!0&&re.refreshFogUniforms(jt,me),re.refreshMaterialUniforms(jt,X,fe,Ae,w.state.transmissionRenderTarget[R.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const St=y;let $t=0;for(const rn of w.state.lightProbeGridArray)rn.texture!==null&&(St.textures[$t]=rn.texture,St.min[$t]=rn.boundingBox.min,St.max[$t]=rn.boundingBox.max,St.resolution[$t]=rn.resolution,$t++);for(const rn in St)St[rn].length=$t;jt.probesSH.value=St.textures,jt.probesMin.value=St.min,jt.probesMax.value=St.max,jt.probesResolution.value=St.resolution}Ko.upload(V,ih(Ce),jt,ze)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ko.upload(V,ih(Ce),jt,ze),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&et.setValue(V,"center",q.center),et.setValue(V,"modelViewMatrix",q.modelViewMatrix),et.setValue(V,"normalMatrix",q.normalMatrix),et.setValue(V,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const St=X.uniformsGroups;for(let $t=0,rn=St.length;$t<rn;$t++){const rh=St[$t];Ne.update(rh,si),Ne.bind(rh,si)}}return si}function Hf(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Vf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,H,K){const X=De.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),De.get(R.texture).__webglTexture=H,De.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const K=De.get(R);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,K=0){G=R,U=H,B=K;let X=null,q=!1,me=!1;if(R){const pe=De.get(R);if(pe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),Q.copy(R.viewport),ee.copy(R.scissor),Ee=R.scissorTest,ce.viewport(Q),ce.scissor(ee),ce.setScissorTest(Ee),k=-1;return}else if(pe.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(pe.__hasExternalTextures)ze.rebindTextures(R,De.get(R.texture).__webglTexture,De.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ge=R.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&De.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}const xe=R.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(me=!0);const Pe=De.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Pe[H])?X=Pe[H][K]:X=Pe[H],q=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?X=De.get(R).__webglMultisampledFramebuffer:Array.isArray(Pe)?X=Pe[K]:X=Pe,Q.copy(R.viewport),ee.copy(R.scissor),Ee=R.scissorTest}else Q.copy(Be).multiplyScalar(fe).floor(),ee.copy(Qe).multiplyScalar(fe).floor(),Ee=it;if(K!==0&&(X=L),ce.bindFramebuffer(V.FRAMEBUFFER,X)&&ce.drawBuffers(R,X),ce.viewport(Q),ce.scissor(ee),ce.setScissorTest(Ee),q){const pe=De.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,pe.__webglTexture,K)}else if(me){const pe=H;for(let xe=0;xe<R.textures.length;xe++){const Pe=De.get(R.textures[xe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+xe,Pe.__webglTexture,K,pe)}}else if(R!==null&&K!==0){const pe=De.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,K)}k=-1};function sh(R){const H=De.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=ut.textureFormatReadable(R.format),H.__typeReadable=ut.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,K,X,q,me,Te,pe=0){if(!(R&&R.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te],Array.isArray(xe)&&(xe=xe[0])),xe){ce.bindFramebuffer(V.FRAMEBUFFER,xe);try{const Pe=R.textures[pe],Ge=Pe.format,je=Pe.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);const Re=sh(Pe);if(Re.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-X&&K>=0&&K<=R.height-q&&V.readPixels(H,K,X,q,ae.convert(Ge),ae.convert(je),me)}finally{const Pe=G!==null?De.get(G).__webglFramebuffer:null;ce.bindFramebuffer(V.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(R,H,K,X,q,me,Te,pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(xe=xe[Te],Array.isArray(xe)&&(xe=xe[0])),xe)if(H>=0&&H<=R.width-X&&K>=0&&K<=R.height-q){ce.bindFramebuffer(V.FRAMEBUFFER,xe);const Pe=R.textures[pe],Ge=Pe.format,je=Pe.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);const Re=sh(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Je),V.bufferData(V.PIXEL_PACK_BUFFER,me.byteLength,V.STREAM_READ),V.readPixels(H,K,X,q,ae.convert(Ge),ae.convert(je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Dt=G!==null?De.get(G).__webglFramebuffer:null;ce.bindFramebuffer(V.FRAMEBUFFER,Dt);const _t=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wp(V,_t,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Je),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Je),V.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,K=0){const X=Math.pow(2,-K),q=Math.floor(R.image.width*X),me=Math.floor(R.image.height*X),Te=H!==null?H.x:0,pe=H!==null?H.y:0;ze.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,K,0,0,Te,pe,q,me),ce.unbindTexture()},this.copyTextureToTexture=function(R,H,K=null,X=null,q=0,me=0){let Te,pe,xe,Pe,Ge,je,Re,Je,Dt;const _t=R.isCompressedTexture?R.mipmaps[me]:R.image;if(K!==null)Te=K.max.x-K.min.x,pe=K.max.y-K.min.y,xe=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,Ge=K.min.y,je=K.isBox3?K.min.z:0;else{const et=Math.pow(2,-q);Te=Math.floor(_t.width*et),pe=Math.floor(_t.height*et),R.isDataArrayTexture?xe=_t.depth:R.isData3DTexture?xe=Math.floor(_t.depth*et):xe=1,Pe=0,Ge=0,je=0}X!==null?(Re=X.x,Je=X.y,Dt=X.z):(Re=0,Je=0,Dt=0);const mt=ae.convert(H.format),ni=ae.convert(H.type);let Ce;H.isData3DTexture?(ze.setTexture3D(H,0),Ce=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ze.setTexture2DArray(H,0),Ce=V.TEXTURE_2D_ARRAY):(ze.setTexture2D(H,0),Ce=V.TEXTURE_2D),ce.activeTexture(V.TEXTURE0),ce.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),ce.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ce.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);const li=ce.getParameter(V.UNPACK_ROW_LENGTH),nt=ce.getParameter(V.UNPACK_IMAGE_HEIGHT),Yn=ce.getParameter(V.UNPACK_SKIP_PIXELS),si=ce.getParameter(V.UNPACK_SKIP_ROWS),Kr=ce.getParameter(V.UNPACK_SKIP_IMAGES);ce.pixelStorei(V.UNPACK_ROW_LENGTH,_t.width),ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_t.height),ce.pixelStorei(V.UNPACK_SKIP_PIXELS,Pe),ce.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),ce.pixelStorei(V.UNPACK_SKIP_IMAGES,je);const Rn=R.isDataArrayTexture||R.isData3DTexture,Kn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const et=De.get(R),jt=De.get(H),Ni=De.get(et.__renderTarget),St=De.get(jt.__renderTarget);ce.bindFramebuffer(V.READ_FRAMEBUFFER,Ni.__webglFramebuffer),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let $t=0;$t<xe;$t++)Rn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,De.get(R).__webglTexture,q,je+$t),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,De.get(H).__webglTexture,me,Dt+$t)),V.blitFramebuffer(Pe,Ge,Pe+Te,Ge+pe,Re,Je,Re+Te,Je+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||De.has(R)){const et=De.get(R),jt=De.get(H);ce.bindFramebuffer(V.READ_FRAMEBUFFER,C),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let Ni=0;Ni<xe;Ni++)Rn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,et.__webglTexture,q,je+Ni):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,et.__webglTexture,q),Kn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,jt.__webglTexture,me,Dt+Ni):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,jt.__webglTexture,me),q!==0?V.blitFramebuffer(Pe,Ge,Pe+Te,Ge+pe,Re,Je,Re+Te,Je+pe,V.COLOR_BUFFER_BIT,V.NEAREST):Kn?V.copyTexSubImage3D(Ce,me,Re,Je,Dt+Ni,Pe,Ge,Te,pe):V.copyTexSubImage2D(Ce,me,Re,Je,Pe,Ge,Te,pe);ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Kn?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ce,me,Re,Je,Dt,Te,pe,xe,mt,ni,_t.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Ce,me,Re,Je,Dt,Te,pe,xe,mt,_t.data):V.texSubImage3D(Ce,me,Re,Je,Dt,Te,pe,xe,mt,ni,_t):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,me,Re,Je,Te,pe,mt,ni,_t.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,me,Re,Je,_t.width,_t.height,mt,_t.data):V.texSubImage2D(V.TEXTURE_2D,me,Re,Je,Te,pe,mt,ni,_t);ce.pixelStorei(V.UNPACK_ROW_LENGTH,li),ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,nt),ce.pixelStorei(V.UNPACK_SKIP_PIXELS,Yn),ce.pixelStorei(V.UNPACK_SKIP_ROWS,si),ce.pixelStorei(V.UNPACK_SKIP_IMAGES,Kr),me===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Ce),ce.unbindTexture()},this.initRenderTarget=function(R){De.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),ce.unbindTexture()},this.resetState=function(){U=0,B=0,G=null,ce.reset(),he.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}const ve={recoilScale:1,renderer:{exposure:1,shadowMapSize:2048,shadowType:"PCF"},postfx:{enabled:!0,bloom:{strength:.32,radius:.55,threshold:1.05},ao:{enabled:!0,type:"GTAO",radius:.55,scale:1.5,thickness:1,blendIntensity:1},grade:{vignette:.58,grain:.008,chromatic:7e-4,saturation:1.1,contrast:1.06}},scene:{fogColor:3951192,fogNear:26,fogFar:118},lighting:{sun:{intensity:3,color:16764830,elevationDeg:9,azimuthDeg:-24,shadowBias:-28e-5,normalBias:.02},hemi:{sky:7312312,ground:2366743,intensity:.3},environmentIntensity:.55,practicals:[{pos:[11.6,1,-9.4],color:6609151,intensity:17,distance:16},{pos:[-11.9,.9,8.2],color:16742972,intensity:19,distance:16},{pos:[0,1.1,-14.6],color:11127039,intensity:10,distance:13},{pos:[0,9.2,-19.5],color:16767392,intensity:52,distance:34},{pos:[30,15,22],color:16773328,intensity:150,distance:58},{pos:[-30,15,22],color:16773328,intensity:150,distance:58}]},camera:{fov:74,near:.08,far:260,eyeHeight:1.72,sensitivity:.62,bob:{amplitude:.035,frequency:9.4}},viewmodel:{fov:62,near:.01,hip:{pos:[.4,-.22,-.46],rot:[.02,0,.02]},ads:{pos:[.045,-.075,-.46],rot:[-.01,-.02,0]},sway:.055,bob:{x:.014,y:.011,roll:.012},kick:{z:.028,rot:.05,recover:14},lights:[{type:"hemi",sky:10405887,ground:2759698,intensity:1.15},{type:"dir",color:16766632,intensity:2.4,pos:[-1.2,1.6,.9]},{type:"dir",color:8368895,intensity:.85,pos:[1.4,-.5,-.8]}]},weapons:{rifle:{name:"AR-07",magSize:30,reserve:120,maxReserve:360,fireInterval:.098,reloadTime:1.65,damage:26,spread:{hip:.016,ads:.004,moving:.02},range:120,auto:!0,recoil:{pitch:.0042,yaw:.0012,kick:.34},tracer:{width:.016,life:.055},muzzle:{scale:.13,lightIntensity:7}}},fx:{decals:{max:20,size:.105},sparks:{count:12,speed:3.4,size:.075,life:.4},enemySparks:{count:8,speed:2.4,size:.055,life:.3,color:16747098}},performance:{enemyLod:{tier1Distance:8,tier2Distance:22,tier1Stride:2,tier2Stride:3,animStride1:2,animStride2:3}},ai:{sightRange:34,fovDeg:118,hearRange:42,eyeHeight:1.45,senseInterval:.18,senseStride:3,chaseSpeed:3.9,searchSpeed:2.2,turnSpeed:4.2,avoidProbe:2.4,separationRadius:2.1,attackRange:22,attackInterval:1.9,burstCount:3,burstInterval:.12,spread:.052,hitRadius:.6,hitCenterY:1,damage:5,muzzleHeight:1.15,alertDuration:1.1,chaseMemory:2.2,searchDuration:6},survival:{maxHealth:100,regenDelay:6,regenRate:9,respawnDelay:2.6,hitFlashDuration:.55},enemies:{model:"assets/models/enemies/Enemy_2Legs_Gun.glb",targetHeight:1.78,spots:[{pos:[3.4,0,-9.2],rotY:-2.55,anim:"Idle"},{pos:[-4.6,0,-13.6],rotY:.55,anim:"Idle"},{pos:[9.2,0,3.2],rotY:2.2,anim:"Idle"},{pos:[-11.5,0,-4],rotY:1.2,anim:"Idle"},{pos:[13,0,-15.5],rotY:-1.1,anim:"Idle"},{pos:[-14,0,8.5],rotY:.35,anim:"Idle"},{pos:[6,0,12.5],rotY:-.6,anim:"Idle"},{pos:[-2,0,-20],rotY:.1,anim:"Idle"}],castShadow:!0,health:100,headshotMultiplier:2.2,deathDuration:2.6},player:{radius:.36,walkSpeed:4.6,sprintSpeed:7.4,accel:46,jumpVelocity:5.2,stepHeight:.42,stepForward:.5}},ur={accent:16747051,cyan:6153215},Tu={low:{label:"LOW",pixelRatioCap:1,shadowMapSize:1024,ao:{enabled:!1},bloom:{strength:.4,radius:.5,threshold:1},anisotropy:2,fogFar:96,effectScale:.6,composerSamples:0,viewmodelFovScale:1},medium:{label:"MEDIUM",pixelRatioCap:1.35,shadowMapSize:2048,ao:{enabled:!0,type:"SSAO"},bloom:{strength:.5,radius:.55,threshold:.95},anisotropy:4,fogFar:118,effectScale:.5,composerSamples:2,viewmodelFovScale:1},high:{label:"HIGH",pixelRatioCap:1.75,shadowMapSize:2048,ao:{enabled:!0,type:"GTAO"},bloom:ve.postfx.bloom,anisotropy:8,fogFar:ve.scene.fogFar,effectScale:1,composerSamples:4,viewmodelFovScale:1},ultra:{label:"ULTRA 超清",pixelRatioCap:2,shadowMapSize:2048,ao:{enabled:!0,type:"GTAO"},bloom:ve.postfx.bloom,anisotropy:16,fogFar:ve.scene.fogFar,effectScale:1,composerSamples:4,viewmodelFovScale:1}};function _f(o="high"){var e;return(e=Tu[o])!=null?e:Tu.high}const Jx={PCFSoft:ud,PCF:Sr,VSM:Ds};class Qx{constructor(e,t="high"){this.quality=_f(t),this.renderer=new jx({canvas:e,antialias:!0,powerPreference:"high-performance",stencil:!1});const i=this.renderer;i.setPixelRatio(Math.min(window.devicePixelRatio,this.quality.pixelRatioCap)),i.setSize(window.innerWidth,window.innerHeight,!1),i.outputColorSpace=Lt,i.toneMapping=da,i.toneMappingExposure=ve.renderer.exposure,i.shadowMap.enabled=!0,i.shadowMap.type=Jx[ve.renderer.shadowType],i.shadowMap.autoUpdate=!0,i.info.autoReset=!1,this.scene=new Eh,this.camera=new ai(ve.camera.fov,window.innerWidth/window.innerHeight,ve.camera.near,ve.camera.far),this.camera.position.set(0,ve.camera.eyeHeight,16),this.weaponCamera=new ai(ve.viewmodel.fov,window.innerWidth/window.innerHeight,ve.viewmodel.near,5),this.weaponScene=new Eh,this.scale=1}applyRenderScale(e){this.scale=e,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,this.quality.pixelRatioCap)*e)}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.weaponCamera.aspect=e/t,this.weaponCamera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1);const i=this.renderer.domElement;i&&i.style&&(i.style.width=`${e}px`,i.style.height=`${t}px`)}setExposure(e){this.renderer.toneMappingExposure=e}get info(){var i,n;const e=this.renderer.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");return{renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):"unknown",drawCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,programs:(n=(i=this.renderer.info.programs)==null?void 0:i.length)!=null?n:0,textures:this.renderer.info.memory.textures}}}const tn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Tn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ey=new _a(-1,1,1,-1,0,1);class ty extends qt{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}}const iy=new ty;class Gr{constructor(e){this._mesh=new ke(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ey)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vf extends Tn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vi.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Au extends Tn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class ny extends Tn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class sy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vf(tn),this.copyPass.material.blending=It,this.timer=new km}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Au!==void 0&&(r instanceof Au?i=!0:r instanceof ny&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ry extends Tn{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Me}render(e,t,i){const n=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=n}}const oy={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xs extends Tn{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(s,r,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Vt(s,r,{type:Ct,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Vt(s,r,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}const a=oy;this.highPassUniforms=vi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new we(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vi.clone(tn.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:tn.vertexShader,fragmentShader:tn.fragmentShader,premultipliedAlpha:!0,blending:rs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new xn,this._fsQuad=new Gr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new we(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const n=[],s=[];for(let r=1;r<e;r+=2){const a=t[r],l=r+1<e?t[r+1]:0,c=a+l;n.push((r*a+(r+1)*l)/c),s.push(c)}return new bt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Xs.BlurDirectionX=new we(1,0);Xs.BlurDirectionY=new we(0,1);const Ro={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Fe},cameraProjectionMatrixInverse:{value:new Fe},cameraWorldMatrix:{value:new Fe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Co={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},el={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ay(o=5){const e=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),t=ly(e),i=t.length,n=new Uint8Array(i*4);for(let r=0;r<i;++r){const a=t[r],l=2*Math.PI*a/i,c=new O(Math.cos(l),Math.sin(l),0).normalize();n[r*4]=(c.x*.5+.5)*255,n[r*4+1]=(c.y*.5+.5)*255,n[r*4+2]=127,n[r*4+3]=255}const s=new Wn(n,e,e);return s.wrapS=fi,s.wrapT=fi,s.needsUpdate=!0,s}function ly(o){const e=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),t=e*e,i=Array(t).fill(0);let n=Math.floor(e/2),s=e-1;for(let r=1;r<=t;){if(n===-1&&s===e?(s=e-2,n=0):(s===e&&(s=0),n<0&&(n=e-1)),i[n*e+s]!==0){s-=2,n++;continue}else i[n*e+s]=r++;s++,n--}return i}const Po={defines:{SAMPLES:16,SAMPLE_VECTORS:xf(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraProjectionMatrixInverse:{value:new Fe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function xf(o,e,t){const i=cy(o,e,t);let n="vec3[SAMPLES](";for(let s=0;s<o;s++){const r=i[s];n+=`vec3(${r.x}, ${r.y}, ${r.z})${s<o-1?",":")"}`}return n}function cy(o,e,t){const i=[];for(let n=0;n<o;n++){const s=2*Math.PI*e*n/o,r=Math.pow(n/(o-1),t);i.push(new O(Math.cos(s),Math.sin(s),r))}return i}class yf{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,n,s;const r=.5*(Math.sqrt(3)-1),a=(e+t)*r,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,p=e-u,_=t-f;let m,g;p>_?(m=1,g=0):(m=0,g=1);const v=p-m+h,M=_-g+h,y=p-1+2*h,b=_-1+2*h,w=l&255,x=c&255,S=this.perm[w+this.perm[x]]%12,P=this.perm[w+m+this.perm[x+g]]%12,T=this.perm[w+1+this.perm[x+1]]%12;let I=.5-p*p-_*_;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[S],p,_));let F=.5-v*v-M*M;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[P],v,M));let L=.5-y*y-b*b;return L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[T],y,b)),70*(i+n+s)}noise3d(e,t,i){let n,s,r,a;const c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),d=Math.floor(t+c),u=Math.floor(i+c),f=1/6,p=(h+d+u)*f,_=h-p,m=d-p,g=u-p,v=e-_,M=t-m,y=i-g;let b,w,x,S,P,T;v>=M?M>=y?(b=1,w=0,x=0,S=1,P=1,T=0):v>=y?(b=1,w=0,x=0,S=1,P=0,T=1):(b=0,w=0,x=1,S=1,P=0,T=1):M<y?(b=0,w=0,x=1,S=0,P=1,T=1):v<y?(b=0,w=1,x=0,S=0,P=1,T=1):(b=0,w=1,x=0,S=1,P=1,T=0);const I=v-b+f,F=M-w+f,L=y-x+f,C=v-S+2*f,N=M-P+2*f,U=y-T+2*f,B=v-1+3*f,G=M-1+3*f,k=y-1+3*f,Y=h&255,Q=d&255,ee=u&255,Ee=this.perm[Y+this.perm[Q+this.perm[ee]]]%12,$=this.perm[Y+b+this.perm[Q+w+this.perm[ee+x]]]%12,ue=this.perm[Y+S+this.perm[Q+P+this.perm[ee+T]]]%12,ye=this.perm[Y+1+this.perm[Q+1+this.perm[ee+1]]]%12;let Ae=.6-v*v-M*M-y*y;Ae<0?n=0:(Ae*=Ae,n=Ae*Ae*this._dot3(this.grad3[Ee],v,M,y));let fe=.6-I*I-F*F-L*L;fe<0?s=0:(fe*=fe,s=fe*fe*this._dot3(this.grad3[$],I,F,L));let Oe=.6-C*C-N*N-U*U;Oe<0?r=0:(Oe*=Oe,r=Oe*Oe*this._dot3(this.grad3[ue],C,N,U));let at=.6-B*B-G*G-k*k;return at<0?a=0:(at*=at,a=at*at*this._dot3(this.grad3[ye],B,G,k)),32*(n+s+r+a)}noise4d(e,t,i,n){const s=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,d,u,f,p;const _=(e+t+i+n)*l,m=Math.floor(e+_),g=Math.floor(t+_),v=Math.floor(i+_),M=Math.floor(n+_),y=(m+g+v+M)*c,b=m-y,w=g-y,x=v-y,S=M-y,P=e-b,T=t-w,I=i-x,F=n-S,L=P>T?32:0,C=P>I?16:0,N=T>I?8:0,U=P>F?4:0,B=T>F?2:0,G=I>F?1:0,k=L+C+N+U+B+G,Y=r[k][0]>=3?1:0,Q=r[k][1]>=3?1:0,ee=r[k][2]>=3?1:0,Ee=r[k][3]>=3?1:0,$=r[k][0]>=2?1:0,ue=r[k][1]>=2?1:0,ye=r[k][2]>=2?1:0,Ae=r[k][3]>=2?1:0,fe=r[k][0]>=1?1:0,Oe=r[k][1]>=1?1:0,at=r[k][2]>=1?1:0,Be=r[k][3]>=1?1:0,Qe=P-Y+c,it=T-Q+c,Xe=I-ee+c,Pt=F-Ee+c,Mt=P-$+2*c,Yt=T-ue+2*c,pt=I-ye+2*c,pi=F-Ae+2*c,Tt=P-fe+3*c,Qt=T-Oe+3*c,ei=I-at+3*c,ti=F-Be+3*c,V=P-1+4*c,ii=T-1+4*c,ht=I-1+4*c,ut=F-1+4*c,ce=m&255,vt=g&255,De=v&255,ze=M&255,D=a[ce+a[vt+a[De+a[ze]]]]%32,E=a[ce+Y+a[vt+Q+a[De+ee+a[ze+Ee]]]]%32,W=a[ce+$+a[vt+ue+a[De+ye+a[ze+Ae]]]]%32,ne=a[ce+fe+a[vt+Oe+a[De+at+a[ze+Be]]]]%32,ie=a[ce+1+a[vt+1+a[De+1+a[ze+1]]]]%32;let re=.6-P*P-T*T-I*I-F*F;re<0?h=0:(re*=re,h=re*re*this._dot4(s[D],P,T,I,F));let le=.6-Qe*Qe-it*it-Xe*Xe-Pt*Pt;le<0?d=0:(le*=le,d=le*le*this._dot4(s[E],Qe,it,Xe,Pt));let Z=.6-Mt*Mt-Yt*Yt-pt*pt-pi*pi;Z<0?u=0:(Z*=Z,u=Z*Z*this._dot4(s[W],Mt,Yt,pt,pi));let J=.6-Tt*Tt-Qt*Qt-ei*ei-ti*ti;J<0?f=0:(J*=J,f=J*J*this._dot4(s[ne],Tt,Qt,ei,ti));let oe=.6-V*V-ii*ii-ht*ht-ut*ut;return oe<0?p=0:(oe*=oe,p=oe*oe*this._dot4(s[ie],V,ii,ht,ut)),27*(h+d+u+f+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,n){return e[0]*t+e[1]*i+e[2]*n}_dot4(e,t,i,n,s){return e[0]*t+e[1]*i+e[2]*n+e[3]*s}}class Hi extends Tn{constructor(e,t,i=512,n=512,s,r,a){super(),this.width=i,this.height=n,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ay(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Vt(this.width,this.height,{type:Ct,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new bt({defines:Object.assign({},Ro.defines),uniforms:vi.clone(Ro.uniforms),vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader,blending:It,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Zd,this.normalMaterial.blending=It,this.pdMaterial=new bt({defines:Object.assign({},Po.defines),uniforms:vi.clone(Po.uniforms),vertexShader:Po.vertexShader,fragmentShader:Po.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new bt({defines:Object.assign({},Co.defines),uniforms:vi.clone(Co.uniforms),vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader,blending:It}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new bt({uniforms:vi.clone(tn.uniforms),vertexShader:tn.vertexShader,fragmentShader:tn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Zo,blendDst:ns,blendEquation:Ri,blendSrcAlpha:$o,blendDstAlpha:ns,blendEquationAlpha:Ri}),this.blendMaterial=new bt({uniforms:vi.clone(el.uniforms),vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ac,blendSrc:Zo,blendDst:ns,blendEquation:Ri,blendSrcAlpha:$o,blendDstAlpha:ns,blendEquationAlpha:Ri}),this._fsQuad=new Gr(null),this._originalClearColor=new Me,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const n=new Xn;n.format=en,n.type=Vn,this.normalRenderTarget=new Vt(this.width,this.height,{minFilter:wt,magFilter:wt,type:Ct,depthTexture:n})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=xf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Hi.OUTPUT.Off:break;case Hi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Hi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Hi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Hi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Hi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Hi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,n,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,i,n,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n=t.clearColor||n,s=t.clearAlpha||s,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new yf,i=e*e*4,n=new Uint8Array(i);for(let r=0;r<e;r++)for(let a=0;a<e;a++){const l=r,c=a;n[(r*e+a)*4]=(t.noise(l,c)*.5+.5)*255,n[(r*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,n[(r*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,n[(r*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const s=new Wn(n,e,e,Li,_i);return s.wrapS=fi,s.wrapT=fi,s.needsUpdate=!0,s}}Hi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Io={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new we},cameraProjectionMatrix:{value:new Fe},cameraInverseProjectionMatrix:{value:new Fe},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		#ifdef USE_REVERSED_DEPTH_BUFFER

			const float depthThreshold = 0.0;

		#else

			const float depthThreshold = 1.0;

		#endif

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == depthThreshold ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background

			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},Lo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Do={uniforms:{tDiffuse:{value:null},resolution:{value:new we}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};class kn extends Tn{constructor(e,t,i=512,n=512,s=32){super(),this.width=i,this.height=n,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(s),this._generateRandomKernelRotations();const r=new Xn;r.format=en,r.type=Vn,this.normalRenderTarget=new Vt(this.width,this.height,{minFilter:wt,magFilter:wt,type:Ct,depthTexture:r}),this.ssaoRenderTarget=new Vt(this.width,this.height,{type:Ct,depthBuffer:!1}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new bt({defines:Object.assign({},Io.defines),uniforms:vi.clone(Io.uniforms),vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader,blending:It}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Zd,this.normalMaterial.blending=It,this.blurMaterial=new bt({defines:Object.assign({},Do.defines),uniforms:vi.clone(Do.uniforms),vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new bt({defines:Object.assign({},Lo.defines),uniforms:vi.clone(Lo.uniforms),vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader,blending:It}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new bt({uniforms:vi.clone(tn.uniforms),vertexShader:tn.vertexShader,fragmentShader:tn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Zo,blendDst:ns,blendEquation:Ri,blendSrcAlpha:$o,blendDstAlpha:ns,blendEquationAlpha:Ri}),this._fsQuad=new Gr(null),this._originalClearColor=new Me}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(e,t,i){switch(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case kn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case kn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case kn.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:i);break;case kn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=It,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case kn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ac,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}_renderPass(e,t,i,n,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_renderOverride(e,t,i,n,s){e.getClearColor(this._originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,n=t.clearColor||n,s=t.clearAlpha||s,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(r)}_generateSampleKernel(e){const t=this.kernel;for(let i=0;i<e;i++){const n=new O;n.x=Math.random()*2-1,n.y=Math.random()*2-1,n.z=Math.random(),n.normalize();let s=i/e;s=sa.lerp(.1,1,s*s),n.multiplyScalar(s),t.push(n)}}_generateRandomKernelRotations(){const i=new yf,n=16,s=new Float32Array(n);for(let r=0;r<n;r++){const a=Math.random()*2-1,l=Math.random()*2-1,c=0;s[r]=i.noise3d(a,l,c)}this.noiseTexture=new Wn(s,4,4,fa,di),this.noiseTexture.wrapS=fi,this.noiseTexture.wrapT=fi,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}}kn.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};const No={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class hy extends Tn{constructor(){super(),this.isOutputPass=!0,this.uniforms=vi.clone(No.uniforms),this.material=new $d({name:No.name,uniforms:this.uniforms,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this._fsQuad=new Gr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===uc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uy extends Tn{constructor(e){var t;super(),this.needsSwap=!1,this.clear=!1,this.model=null,this.fovScale=(t=e==null?void 0:e.viewmodelFovScale)!=null?t:1}setSize(e,t){var n;const i=(n=this.model)==null?void 0:n.camera;i&&(i.aspect=e/t,i.updateProjectionMatrix())}_draw(e,t){const i=this.model;if(!i||!i.visible||!i.camera)return;const n=e.getRenderTarget(),s=e.autoClear;e.autoClear=!1,e.setRenderTarget(t),e.clearDepth(),e.render(i.scene,i.camera),e.autoClear=s,e.setRenderTarget(n)}render(e,t,i){this._draw(e,this.renderToScreen?null:i)}renderStandalone(e){this._draw(e,null)}}const dy={name:"GradeShader",uniforms:{tDiffuse:{value:null},resolution:{value:new we(1,1)},time:{value:0},vignette:{value:ve.postfx.grade.vignette},grain:{value:ve.postfx.grade.grain},chromatic:{value:ve.postfx.grade.chromatic},saturation:{value:ve.postfx.grade.saturation},contrast:{value:ve.postfx.grade.contrast}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 resolution;
    uniform float time;
    uniform float vignette;
    uniform float grain;
    uniform float chromatic;
    uniform float saturation;
    uniform float contrast;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      vec2 centered = uv - 0.5;
      float dist = length(centered);

      // --- 色差（边缘轻微 RGB 分离，提升“镜头感”）---
      vec2 offset = centered * chromatic * (0.4 + dist * 2.0);
      vec3 color;
      color.r = texture2D(tDiffuse, uv + offset).r;
      color.g = texture2D(tDiffuse, uv).g;
      color.b = texture2D(tDiffuse, uv - offset).b;

      // --- 对比度 & 饱和度 ---
      color = (color - 0.5) * contrast + 0.5;
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color = mix(vec3(luma), color, saturation);

      // --- 暗角 ---
      float vig = smoothstep(0.92, 0.18, dist * vignette * 1.35);
      color *= mix(0.62, 1.0, vig);

      // --- 胶片颗粒 ---
      float n = hash(uv * resolution.xy + fract(time) * 91.7) - 0.5;
      color += n * grain;

      gl_FragColor = vec4(color, 1.0);
    }
  `};class fy{constructor(e,t,i,n){var s;this.renderer=e,this.scene=t,this.camera=i,this.quality=n,this.composer=null,this.bloomPass=null,this.aoPass=null,this.gradePass=null,this.outputPass=null,this.enabled=ve.postfx.enabled,this.viewmodelPass=null,this.effectScale=(s=n.effectScale)!=null?s:1,this._build()}_build(){var c,h,d;const{renderer:e,scene:t,camera:i}=this,n=e.getSize(new we),s=e.getPixelRatio(),r=new Vt(n.x*s,n.y*s,{type:Ct,samples:(c=this.quality.composerSamples)!=null?c:4});this.composer=new sy(e,r),this.composer.setPixelRatio(s),this.composer.setSize(n.x,n.y),this.composer.addPass(new ry(t,i));const a=(h=this.quality.ao)!=null?h:ve.postfx.ao;if(a.enabled){if(a.type==="SSAO"){const u=new kn(t,i,n.x*this.effectScale,n.y*this.effectScale,16);u.kernelRadius=9,u.minDistance=.0015,u.maxDistance=.11,this.aoPass=u}else{const u=new Hi(t,i,n.x*this.effectScale,n.y*this.effectScale);u.output=Hi.OUTPUT.Default,u.blendIntensity=ve.postfx.ao.blendIntensity;const f=u.gtaoMaterial.uniforms;f.radius.value=ve.postfx.ao.radius,f.scale.value=ve.postfx.ao.scale,f.thickness.value=ve.postfx.ao.thickness,f.distanceExponent.value=1.2,f.distanceFallOff.value=1,this.aoPass=u}this.composer.addPass(this.aoPass)}this.viewmodelPass=new uy(this.quality),this.composer.addPass(this.viewmodelPass);const l=(d=this.quality.bloom)!=null?d:ve.postfx.bloom;this.bloomPass=new Xs(new we(n.x*this.effectScale,n.y*this.effectScale),l.strength,l.radius,l.threshold),this.composer.addPass(this.bloomPass),this.gradePass=new vf(dy),this.gradePass.uniforms.resolution.value.set(n.x,n.y),this.composer.addPass(this.gradePass),this.outputPass=new hy,this.composer.addPass(this.outputPass)}setSize(e,t){var i,n,s;this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t),this.gradePass.uniforms.resolution.value.set(e,t),(i=this.aoPass)!=null&&i.setSize&&this.aoPass.setSize(e*this.effectScale,t*this.effectScale),(n=this.bloomPass)!=null&&n.setSize&&this.bloomPass.setSize(e*this.effectScale,t*this.effectScale),(s=this.viewmodelPass)==null||s.setSize(e,t)}setViewmodel(e){if(this.viewmodelPass&&(this.viewmodelPass.model=e,e!=null&&e.camera)){const t=this.renderer.getSize(new we);e.camera.aspect=t.x/t.y,e.camera.updateProjectionMatrix()}}setExposure(e){this.renderer.toneMappingExposure=e}setBloom({strength:e,radius:t,threshold:i}){this.bloomPass&&(e!==void 0&&(this.bloomPass.strength=e),t!==void 0&&(this.bloomPass.radius=t),i!==void 0&&(this.bloomPass.threshold=i))}toggleAO(e){this.aoPass&&(this.aoPass.enabled=e)}render(e){var t;if(!this.enabled){this.renderer.render(this.scene,this.camera),(t=this.viewmodelPass)==null||t.renderStandalone(this.renderer);return}this.gradePass.uniforms.time.value=e,this.composer.render()}}function Mf(o,e=!1){const t=o[0].index!==null,i=new Set(Object.keys(o[0].attributes)),n=new Set(Object.keys(o[0].morphAttributes)),s={},r={},a=o[0].morphTargetsRelative,l=new qt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<o.length;++h){const d=o[h];let u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==o[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const d=[];for(let u=0;u<o.length;++u){const f=o[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=o[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=Ru(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][u]);const p=Ru(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ru(o){let e,t,i,n=-1,s=0;for(let c=0;c<o.length;++c){const h=o[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const r=new e(s),a=new At(r,t,i);let l=0;for(let c=0;c<o.length;++c){const h=o[c];if(h.isInterleavedBufferAttribute){const d=l/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){const _=h.getComponent(u,p);a.setComponent(u+d,p,_)}}else r.set(h.array,l);l+=h.count*t}return n!==void 0&&(a.gpuType=n),a}function Cu(o,e){if(e===dp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Jl||e===wd){let t=o.getIndex();if(t===null){const s=[],r=o.getAttribute("position");if(r!==void 0){for(let a=0;a<r.count;a++)s.push(a);o.setIndex(s),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const i=t.count-2,n=[];if(e===Jl)for(let s=1;s<=i;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),o.setIndex(n),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}function Sf(o){const e=new Map,t=new Map,i=o.clone();return bf(o,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;const s=n,r=e.get(n),a=r.skeleton.bones;s.skeleton=r.skeleton.clone(),s.bindMatrix.copy(r.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function bf(o,e,t){t(o,e);for(let i=0;i<o.children.length;i++)bf(o.children[i],e.children[i],t)}class py extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xy(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new My(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new by(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new vy(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Sy(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new gy(t)}),this.register(function(t){return new Pu(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pu(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dy(t)})}load(e,t,i,n){const s=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Tr.extractUrlBase(e);r=Tr.resolveURL(c,this.path)}else r=Tr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Nc(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,r,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s;const r={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wf){try{r[Ke.KHR_BINARY_GLTF]=new Ny(e)}catch(d){n&&n(d);return}s=JSON.parse(r[Ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Yy(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,r[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){const d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Ke.KHR_MATERIALS_UNLIT:r[d]=new _y;break;case Ke.KHR_DRACO_MESH_COMPRESSION:r[d]=new Fy(s,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:r[d]=new Uy;break;case Ke.KHR_MESH_QUANTIZATION:r[d]=new Oy;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(i,n)}parseAsync(e,t){const i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}}function my(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}function Et(o,e,t){const i=o.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class gy{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let n=t.cache.get(i);if(n)return n;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Uc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ga(h),c.distance=d;break;case"spot":c=new Fm(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}}class _y{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return xn}extendParams(e,t,i){const n=[];e.color=new Me(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Gt),e.opacity=r[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Lt))}return Promise.all(n)}}class vy{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class xy{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(s,s)}return Promise.all(n)}}class yy{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}}class My{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class Sy{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}}class by{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Gt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Lt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}}class wy{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}}class Ey{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(s[0],s[1],s[2],Gt),Promise.all(n)}}class Ty{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Ay{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const s=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(s[0],s[1],s[2],Gt),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Lt)),Promise.all(n)}}class Ry{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}}class Cy{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Et(this.parser,e,this.name)!==null?Xi:null}extendMaterialParams(e,t){const i=Et(this.parser,e,this.name);if(i===null)return Promise.resolve();const n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}}class Py{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;const s=n.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,r)}}class Iy{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=n.images[r.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class Ly{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;const r=s.extensions[t],a=n.images[r.source];let l=i.textureLoader;if(a.uri){const c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,r.source,l)}}class Pu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=n.byteOffset||0,c=n.byteLength||0,h=n.count,d=n.byteStride,u=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,u,n.mode,n.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(f),h,d,u,n.mode,n.filter),f})})}else return null}}class Dy{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=t.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==Ti.TRIANGLES&&c.mode!==Ti.TRIANGLE_STRIP&&c.mode!==Ti.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=i.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(const p of d){const _=new Fe,m=new O,g=new Si,v=new O(1,1,1),M=new kd(p.geometry,p.material,u);for(let b=0;b<u;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,_.compose(m,g,v));let y=null;for(const b in l)if(b==="_COLOR_0"){const w=l[b];M.instanceColor=new ra(w.array,w.itemSize,w.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){const x=M.geometry;y=new qt,y.name=x.name;for(const S in x.attributes)y.setAttribute(S,x.attributes[S]);for(const S in x.morphAttributes)y.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(const S of x.groups)y.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),M.geometry=y}const w=l[b];y.setAttribute(b,new ra(w.array,w.itemSize,w.normalized))}gt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const wf="glTF",dr=12,Iu={JSON:1313821514,BIN:5130562};class Ny{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,dr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-dr,s=new DataView(e,dr);let r=0;for(;r<n;){const a=s.getUint32(r,!0);r+=4;const l=s.getUint32(r,!0);if(r+=4,l===Iu.JSON){const c=new Uint8Array(e,dr+r,a);this.content=i.decode(c)}else if(l===Iu.BIN){const c=dr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Fy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const d=sc[h]||h.toLowerCase();a[d]=r[h]}for(const h in e.attributes){const d=sc[h]||h.toLowerCase();if(r[h]!==void 0){const u=i.accessors[e.attributes[h]],f=ks[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){n.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}d(f)},a,c,Gt,u)})})}}class Uy{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Oy{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Ef extends Ks{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let r=0;r!==n;r++)t[r]=i[s+r];return t}interpolate_(e,t,i,n){const s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=n-t,d=(i-t)/h,u=d*d,f=u*d,p=e*c,_=p-c,m=-2*f+3*u,g=f-u,v=1-m,M=g-u+d;for(let y=0;y!==a;y++){const b=r[_+y+a],w=r[_+y+l]*h,x=r[p+y+a],S=r[p+y]*h;s[y]=v*b+M*w+m*x+g*S}return s}}const By=new Si;class zy extends Ef{interpolate_(e,t,i,n){const s=super.interpolate_(e,t,i,n);return By.fromArray(s).normalize().toArray(s),s}}const Ti={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lu={9728:wt,9729:Rt,9984:gd,9985:Go,9986:xr,9987:Ii},Du={33071:Pi,33648:jo,10497:fi},tl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Fn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ky={CUBICSPLINE:void 0,LINEAR:Ir,STEP:Pr},il={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hy(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),o.DefaultMaterial}function Qn(o,e,t){for(const i in t.extensions)o[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ji(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vy(o,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(n=!0),d.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(o);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(i){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):o.attributes.position;r.push(u)}if(n){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):o.attributes.normal;a.push(u)}if(s){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):o.attributes.color;l.push(u)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],u=c[2];return i&&(o.morphAttributes.position=h),n&&(o.morphAttributes.normal=d),s&&(o.morphAttributes.color=u),o.morphTargetsRelative=!0,o})}function Gy(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)o.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Wy(o){let e;const t=o.extensions&&o.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nl(t.attributes):e=o.indices+":"+nl(o.attributes)+":"+o.mode,o.targets!==void 0)for(let i=0,n=o.targets.length;i<n;i++)e+=":"+nl(o.targets[i]);return e}function nl(o){let e="";const t=Object.keys(o).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+o[t[i]]+";";return e}function rc(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Xy(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const qy=new Fe;class Yy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new my,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,r=-1;if(typeof navigator!="undefined"&&typeof navigator.userAgent!="undefined"){const a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&n<17||s&&r<98?(this.textureLoader=new tf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nc(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const a={scene:r[0][n.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:n.asset,parser:i,userData:{}};return Qn(s,a,n),Ji(a,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let n=0,s=e.length;n<s;n++){const r=e[n];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const n=i.clone(),s=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())s(h,a.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const n=e(t[i]);if(n)return n}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let n=0;n<t.length;n++){const s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(s,r){i.load(Tr.resolveURL(t.uri,n.path),s,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){const t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){const r=tl[n.type],a=ks[n.componentType],l=n.normalized===!0,c=new a(n.count*r);return Promise.resolve(new At(c,r,l))}const s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(r){const a=r[0],l=tl[n.type],c=ks[n.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,p=n.normalized===!0;let _,m;if(f&&f!==d){const g=Math.floor(u/f),v="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count;let M=t.cache.get(v);M||(_=new c(a,g*f,n.count*f/h),M=new Fd(_,f/h),t.cache.add(v,M)),m=new Nr(M,l,u%f/h,p)}else a===null?_=new c(n.count*l):_=new c(a,u,n.count*l),m=new At(_,l,p);if(n.sparse!==void 0){const g=tl.SCALAR,v=ks[n.sparse.indices.componentType],M=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,b=new v(r[1],M,n.sparse.count*g),w=new c(r[2],y,n.sparse.count*l);a!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,S=b.length;x<S;x++){const P=b[x];if(m.setX(P,w[x*l]),l>=2&&m.setY(P,w[x*l+1]),l>=3&&m.setZ(P,w[x*l+2]),l>=4&&m.setW(P,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,r=t.images[s];let a=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){const n=this,s=this.json,r=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(s.samplers||{})[r.sampler]||{};return h.magFilter=Lu[u.magFilter]||Rt,h.minFilter=Lu[u.minFilter]||Ii,h.wrapS=Du[u.wrapS]||fi,h.wrapT=Du[u.wrapT]||fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==wt&&h.minFilter!==Rt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const r=n.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)h=i.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){const g=new Ht(m);g.needsUpdate=!0,f(g)}),t.load(Tr.resolveURL(u,s.path),_,void 0,p)})})}const d=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Ji(u,r),u.userData.mimeType=r.mimeType||Xy(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,i,n){const s=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),s.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const a=i.extensions!==void 0?i.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(r);r=s.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,l)}}return n!==void 0&&(r.colorSpace=n),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Vd,Di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){const a="LineBasicMaterial:"+i.uuid;let l=this.cache.get(a);l||(l=new Ic,Di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(n||s||r){let a="ClonedMaterial:"+i.uuid+":";n&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),r&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return zt}loadMaterial(e){const t=this,i=this.json,n=this.extensions,s=i.materials[e];let r;const a={},l=s.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const d=n[Ke.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{const d=s.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Gt),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Lt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=ui);const h=s.alphaMode||il.OPAQUE;if(h===il.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===il.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&r!==xn&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new we(1,1),s.normalTexture.scale!==void 0)){const d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&r!==xn&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&r!==xn){const d=s.emissiveFactor;a.emissive=new Me().setRGB(d[0],d[1],d[2],Gt)}return s.emissiveTexture!==void 0&&r!==xn&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Lt)),Promise.all(c).then(function(){const d=new r(a);return s.name&&(d.name=s.name),Ji(d,s),t.associations.set(d,{materials:e}),s.extensions&&Qn(n,d,s),d})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,n=this.primitiveCache;function s(a){return i[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Nu(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=Wy(c),d=n[h];if(d)r.push(d.promise);else{let u;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Nu(new qt,c,t),c.mode===Ti.TRIANGLE_STRIP?u=u.then(f=>Cu(f,wd)):c.mode===Ti.TRIANGLE_FAN&&(u=u.then(f=>Cu(f,Jl))),n[h]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,i=this.json,n=this.extensions,s=i.meshes[e],r=s.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Hy(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],m=r[f];let g;const v=c[f];if(m.mode===Ti.TRIANGLES||m.mode===Ti.TRIANGLE_STRIP||m.mode===Ti.TRIANGLE_FAN||m.mode===void 0){const M=s.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Bd(_,v):new ke(_,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ti.LINES)g=new Hd(_,v);else if(m.mode===Ti.LINE_STRIP)g=new Lc(_,v);else if(m.mode===Ti.LINE_LOOP)g=new pm(_,v);else if(m.mode===Ti.POINTS)g=new Gd(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Gy(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),Ji(g,s),m.extensions&&Qn(n,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&Qn(n,d[0],s),d[0];const u=new Jt;s.extensions&&Qn(n,u,s),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t;const i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ai(sa.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new _a(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ji(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const s=n.pop(),r=n,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d){a.push(d);const u=new Fe;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Cc(a,l)})}loadAnimation(e){const t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let d=0,u=n.channels.length;d<u;d++){const f=n.channels[d],p=n.samplers[f.sampler],_=f.target,m=_.node,g=n.parameters!==void 0?n.parameters[p.input]:p.input,v=n.parameters!==void 0?n.parameters[p.output]:p.output;_.node!==void 0&&(r.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(_))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],p=d[2],_=d[3],m=d[4],g=[];for(let M=0,y=u.length;M<y;M++){const b=u[M],w=f[M],x=p[M],S=_[M],P=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const T=i._createAnimationTracks(b,w,x,S,P);if(T)for(let I=0;I<T.length;I++)g.push(T[I])}const v=new ec(s,void 0,g);return Ji(v,n),v})}createNodeMesh(e){const t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){const r=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=n.weights.length;l<c;l++)a.morphTargetInfluences[l]=n.weights[l]}),r})}loadNode(e){const t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),r=[],a=n.children||[];for(let c=0,h=a.length;c<h;c++)r.push(i.getDependency("node",a[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(r),l]).then(function(c){const h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,qy)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){const f=h.userData.pivot,p=d[0];h.pivot=new O().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],r=s.name?n.createUniqueName(s.name):"",a=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new zd:c.length>1?h=new Jt:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=r),Ji(h,s),s.extensions&&Qn(i,h,s),s.matrix!==void 0){const d=new Fe;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){const d=n.associations.get(h);n.associations.set(h,{...d})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],n=this,s=new Jt;i.name&&(s.name=n.createUniqueName(i.name)),Ji(s,i),i.extensions&&Qn(t,s,i);const r=i.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(n.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++){const u=l[h];u.parent!==null?s.add(Sf(u)):s.add(u)}const c=h=>{const d=new Map;for(const[u,f]of n.associations)(u instanceof Di||u instanceof Ht)&&d.set(u,f);return h.traverse(u=>{const f=n.associations.get(u);f!=null&&d.set(u,f)}),d};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){const r=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Fn[s.path]===Fn.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Fn[s.path]){case Fn.weights:h=Or;break;case Fn.rotation:h=Br;break;case Fn.translation:case Fn.scale:h=la;break;default:i.itemSize===1?h=Or:h=la;break}const d=n.interpolation!==void 0?ky[n.interpolation]:Ir,u=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){const _=new h(l[f]+"."+Fn[s.path],t.array,u,d);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),r.push(_)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=rc(t.constructor),n=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const n=this instanceof Br?zy:Ef;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Ky(o,e,t){const i=e.attributes,n=new kt;if(i.POSITION!==void 0){const a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(n.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),a.normalized){const h=rc(ks[a.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new O,l=new O;for(let c=0,h=s.length;c<h;c++){const d=s[c];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){const _=rc(ks[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(a)}o.boundingBox=n;const r=new Wi;n.getCenter(r.center),r.radius=n.min.distanceTo(n.max)/2,o.boundingSphere=r}function Nu(o,e,t){const i=e.attributes,n=[];function s(r,a){return t.getDependency("accessor",r).then(function(l){o.setAttribute(a,l)})}for(const r in i){const a=sc[r]||r.toLowerCase();a in o.attributes||n.push(s(i[r],a))}if(e.indices!==void 0&&!o.index){const r=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});n.push(r)}return $e.workingColorSpace!==Gt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ji(o,e),Ky(o,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Vy(o,e.targets,t):o})}class $y{constructor(e){this.renderer=e,this._silentUrls=new Set,this.manager=new ef,this.manager.onError=t=>{if(this._silentUrls.has(t)||[...this._silentUrls].some(i=>t.endsWith(i))){console.info("[Assets] 可选资源缺失，已跳过",t);return}console.error("[Assets] failed to load",t)},this.gltfLoader=new py(this.manager),this.textureLoader=new tf(this.manager),this._models=new Map,this._textures=new Map,this.maxAnisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),this.loadedBytes=0,this.loadedFiles=0,this.manager.onProgress=()=>{this.loadedFiles+=1}}_url(e,{silent:t=!1}={}){return t&&this._silentUrls.add(e),e}async model(e){const t=this._url(e);return this._models.has(t)||this._models.set(t,this.gltfLoader.loadAsync(t).then(i=>(i.scene.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!0)}),i))),this._models.get(t)}async texture(e,{srgb:t=!1,repeat:i=null,anisotropy:n=null,optional:s=!1}={}){const r=this._url(e,{silent:s}),a=`${r}|${t}|${i?i.join("x"):""}`;return this._textures.has(a)||this._textures.set(r+"|"+a,this.textureLoader.loadAsync(r).then(l=>(l.wrapS=l.wrapT=fi,l.colorSpace=t?Lt:Gt,l.anisotropy=n!=null?n:this.maxAnisotropy,i&&l.repeat.set(i[0],i[1]),l.generateMipmaps=!0,l.minFilter=Ii,l))),this._textures.get(r+"|"+a)}async textureSet(e,t=[1,1]){const[i,n,s,r]=await Promise.all([this.texture(e+"/color.jpg",{srgb:!0,repeat:t}),this.texture(e+"/normal.jpg",{repeat:t}),this.texture(e+"/roughness.jpg",{repeat:t}),this.texture(e+"/metalness.jpg",{repeat:t,optional:!0}).catch(()=>null)]);return{color:i,normal:n,roughness:s,metalness:r}}dispose(){this._textures.clear(),this._models.clear()}}class Zy extends Dm{constructor(e){super(e),this.type=Ct}parse(e){const r=function(S,P){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(P||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(P||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(P||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(P||""))}},d=function(S,P,T){P=P||1024;let F=S.pos,L=-1,C=0,N="",U=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));for(;0>(L=U.indexOf(`
`))&&C<P&&F<S.byteLength;)N+=U,C+=U.length,F+=128,U=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));return-1<L?(S.pos+=C+L+1,N+U.slice(0,L)):!1},u=function(S){const P=/^#\?(\S+)/,T=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,L=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,C={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let N,U;for((S.pos>=S.byteLength||!(N=d(S)))&&r(1,"no header found"),(U=N.match(P))||r(3,"bad initial token"),C.valid|=1,C.programtype=U[1],C.string+=N+`
`;N=d(S),N!==!1;){if(C.string+=N+`
`,N.charAt(0)==="#"){C.comments+=N+`
`;continue}if((U=N.match(T))&&(C.gamma=parseFloat(U[1])),(U=N.match(I))&&(C.exposure=parseFloat(U[1])),(U=N.match(F))&&(C.valid|=2,C.format=U[1]),(U=N.match(L))&&(C.valid|=4,C.height=parseInt(U[1],10),C.width=parseInt(U[2],10)),C.valid&2&&C.valid&4)break}return C.valid&2||r(3,"missing format specifier"),C.valid&4||r(3,"missing image size specifier"),C},f=function(S,P,T){const I=P;if(I<8||I>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);I!==(S[2]<<8|S[3])&&r(3,"wrong scanline width");const F=new Uint8Array(4*P*T);F.length||r(4,"unable to allocate buffer space");let L=0,C=0;const N=4*I,U=new Uint8Array(4),B=new Uint8Array(N);let G=T;for(;G>0&&C<S.byteLength;){C+4>S.byteLength&&r(1),U[0]=S[C++],U[1]=S[C++],U[2]=S[C++],U[3]=S[C++],(U[0]!=2||U[1]!=2||(U[2]<<8|U[3])!=I)&&r(3,"bad rgbe scanline format");let k=0,Y;for(;k<N&&C<S.byteLength;){Y=S[C++];const ee=Y>128;if(ee&&(Y-=128),(Y===0||k+Y>N)&&r(3,"bad scanline data"),ee){const Ee=S[C++];for(let $=0;$<Y;$++)B[k++]=Ee}else B.set(S.subarray(C,C+Y),k),k+=Y,C+=Y}const Q=I;for(let ee=0;ee<Q;ee++){let Ee=0;F[L]=B[ee+Ee],Ee+=I,F[L+1]=B[ee+Ee],Ee+=I,F[L+2]=B[ee+Ee],Ee+=I,F[L+3]=B[ee+Ee],L+=4}G--}return F},p=function(S,P,T,I){const F=S[P+3],L=Math.pow(2,F-128)/255;T[I+0]=S[P+0]*L,T[I+1]=S[P+1]*L,T[I+2]=S[P+2]*L,T[I+3]=1},_=function(S,P,T,I){const F=S[P+3],L=Math.pow(2,F-128)/255;T[I+0]=to.toHalfFloat(Math.min(S[P+0]*L,65504)),T[I+1]=to.toHalfFloat(Math.min(S[P+1]*L,65504)),T[I+2]=to.toHalfFloat(Math.min(S[P+2]*L,65504)),T[I+3]=to.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const g=u(m),v=g.width,M=g.height,y=f(m.subarray(m.pos),v,M);let b,w,x;switch(this.type){case di:x=y.length/4;const S=new Float32Array(x*4);for(let T=0;T<x;T++)p(y,T*4,S,T*4);b=S,w=di;break;case Ct:x=y.length/4;const P=new Uint16Array(x*4);for(let T=0;T<x;T++)_(y,T*4,P,T*4);b=P,w=Ct;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:M,data:b,header:g.string,gamma:g.gamma,exposure:g.exposure,type:w,colorSpace:Gt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class jy extends Zy{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}}class Jy{constructor(e,t){this.renderer=e,this.scene=t,this.pmrem=new zr(e),this.pmrem.compileEquirectangularShader(),this.hdriTexture=null,this.practicalLights=[],this.flags={hdri:!1,shadows:!1,dynamicLights:!1}}async loadHDRI(e){var s,r,a,l;const i=await new jy().loadAsync(e);i.mapping=Vo,i.colorSpace=Gt,this.hdriTexture=i;const n=this.pmrem.fromEquirectangular(i);return this.envMap=n.texture,this.scene.environment=n.texture,this.scene.environmentIntensity=ve.lighting.environmentIntensity,this.scene.background=i,this.scene.backgroundIntensity=.5,this.scene.backgroundBlurriness=.02,this.pmrem.dispose(),this.flags.hdri=!0,{width:(r=(s=i.image)==null?void 0:s.width)!=null?r:0,height:(l=(a=i.image)==null?void 0:a.height)!=null?l:0,url:e}}setupLights(e=null){var d;const t=ve.lighting,i=new Uc(t.sun.color,t.sun.intensity);i.castShadow=!0;const n=(d=e==null?void 0:e.shadowMapSize)!=null?d:ve.renderer.shadowMapSize;i.shadow.mapSize.set(n,n),i.shadow.camera.near=.5,i.shadow.camera.far=120;const s=26;i.shadow.camera.left=-s,i.shadow.camera.right=s,i.shadow.camera.top=s,i.shadow.camera.bottom=-s,i.shadow.bias=t.sun.shadowBias,i.shadow.normalBias=t.sun.normalBias,i.shadow.radius=2.2,this.scene.add(i),this.scene.add(i.target),this.sun=i,this.flags.shadows=!0;const r=sa.degToRad(t.sun.elevationDeg),a=sa.degToRad(t.sun.azimuthDeg),l=60;this.sunDir=new O(Math.cos(r)*Math.sin(a),Math.sin(r),-Math.cos(r)*Math.cos(a)),i.position.copy(this.sunDir).multiplyScalar(l);const c=new nf(t.hemi.sky,t.hemi.ground,t.hemi.intensity);c.position.set(0,30,0),this.scene.add(c),this.hemi=c;const h=e&&e.anisotropy<=4?4:t.practicals.length;for(const u of t.practicals.slice(0,h)){const f=new ga(u.color,u.intensity,u.distance,2);f.position.fromArray(u.pos),f.castShadow=!1,this.scene.add(f),this.practicalLights.push(f)}this.flags.dynamicLights=this.practicalLights.length>0,this.scene.fog=new Ac(ve.scene.fogColor,ve.scene.fogNear,ve.scene.fogFar),this.scene.fog.color.setHex(ve.scene.fogColor)}updateShadowFocus(e){if(!this.sun)return;const t=this.sunDir.clone().multiplyScalar(42);this.sun.position.copy(e).add(t),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld()}update(e){this.practicalLights.forEach((t,i)=>{const n=ve.lighting.practicals[i].intensity;t.intensity=n*(.86+.14*Math.sin(e*1.7+i*2.1))})}}const Qy=`
  vec3 tNormalW;
  vec3 tNormal;
  vec2 tUvX;
  vec2 tUvY;
  vec2 tUvZ;
  vec3 tWeights;
  float tDetail;
`;function Fu(o,e,{scale:t=.5,normalScale:i=1,roughnessBase:n=1,detailStrength:s=.55,detailTint:r=new Me(1,1,1),metalness:a=null,doubleSide:l=!1}={}){var h,d;const c={tNormalMap:{value:e.normal},tRoughMap:{value:e.roughness},tDetailMap:{value:(d=(h=e.color)!=null?h:e.detail)!=null?d:null},uTriScale:{value:t},uNormalScale:{value:i},uDetailStrength:{value:s},uDetailTint:{value:r},uHasDetail:{value:e.color?1:0}};return o.userData.triplanar=c,a!==null&&(o.metalness=a),l&&(o.side=ui),o.roughness=n,o.normalScale=new we(i,i),o.onBeforeCompile=u=>{Object.assign(u.uniforms,c),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vTriPos;
         varying vec3 vTriNormalW;`).replace("#include <project_vertex>",`#include <project_vertex>
         vTriPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vTriNormalW = normalize(mat3(modelMatrix) * objectNormal);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
         uniform sampler2D tNormalMap;
         uniform sampler2D tRoughMap;
         uniform sampler2D tDetailMap;
         uniform float uTriScale;
         uniform float uNormalScale;
         uniform float uDetailStrength;
         uniform vec3 uDetailTint;
         uniform float uHasDetail;
         varying vec3 vTriPos;
         varying vec3 vTriNormalW;
         ${Qy}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
         {
           tNormalW = normalize(vTriNormalW);
           // 【双面修复】背面渲染时 three 会翻转 \`normal\`（视图空间），但我们这里
           // 用的是自己传进来的世界法线，不翻转的话背面会被当成"迎光面"照亮，
           // 表现就是"墙背面一片发白、像半透明玻璃"。必须手动翻转。
           if (!gl_FrontFacing) tNormalW = -tNormalW;
           tWeights = pow(abs(tNormalW), vec3(4.0));
           tWeights /= (tWeights.x + tWeights.y + tWeights.z);
           tUvX = vTriPos.zy * uTriScale;
           tUvY = vTriPos.xz * uTriScale;
           tUvZ = vTriPos.xy * uTriScale;
           tDetail = 0.0;
         }`).replace("#include <normal_fragment_maps>",`{
           vec3 nX = texture2D(tNormalMap, tUvX).xyz * 2.0 - 1.0;
           vec3 nY = texture2D(tNormalMap, tUvY).xyz * 2.0 - 1.0;
           vec3 nZ = texture2D(tNormalMap, tUvZ).xyz * 2.0 - 1.0;
           // 每个轴向的切线空间基
           vec3 bX = vec3(0.0, 0.0, 1.0);
           vec3 tX = vec3(0.0, 1.0, 0.0);
           vec3 bY = vec3(0.0, 0.0, 1.0);
           vec3 tY = vec3(1.0, 0.0, 0.0);
           vec3 bZ = vec3(0.0, 1.0, 0.0);
           vec3 tZ = vec3(1.0, 0.0, 0.0);
           vec3 wX = tWeights.x * (tX * nX.x + bX * nX.y + tNormalW * nX.z);
           vec3 wY = tWeights.y * (tY * nY.x + bY * nY.y + tNormalW * nY.z);
           vec3 wZ = tWeights.z * (tZ * nZ.x + bZ * nZ.y + tNormalW * nZ.z);
           vec3 tripN = normalize(wX + wY + wZ);
           vec3 viewTripN = normalize((viewMatrix * vec4(tripN, 0.0)).xyz);
           normal = normalize(mix(normal, viewTripN, clamp(uNormalScale, 0.0, 1.0)));
         }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
         {
           float rX = texture2D(tRoughMap, tUvX).g;
           float rY = texture2D(tRoughMap, tUvY).g;
           float rZ = texture2D(tRoughMap, tUvZ).g;
           float rTrip = rX * tWeights.x + rY * tWeights.y + rZ * tWeights.z;
           roughnessFactor = clamp(roughnessFactor * mix(1.0, rTrip * 1.6, 0.75), 0.04, 1.0);
         }`).replace("#include <map_fragment>",`#include <map_fragment>
         {
           vec3 cX = texture2D(tDetailMap, tUvX * 0.45).rgb;
           vec3 cY = texture2D(tDetailMap, tUvY * 0.45).rgb;
           vec3 cZ = texture2D(tDetailMap, tUvZ * 0.45).rgb;
           vec3 cTrip = cX * tWeights.x + cY * tWeights.y + cZ * tWeights.z;
           vec3 detail = mix(vec3(1.0), cTrip * uDetailTint * 1.55, uDetailStrength * uHasDetail);
           diffuseColor.rgb *= detail;
         }`)},o.customProgramCacheKey=()=>"triplanar-v1",o}function eM(o){var h,d,u,f,p,_,m;if(!o.metalness)return null;const e=o.roughness,t=o.metalness,i=(u=(h=t.image)==null?void 0:h.width)!=null?u:(d=t.image)==null?void 0:d.naturalWidth,n=(_=(f=t.image)==null?void 0:f.height)!=null?_:(p=t.image)==null?void 0:p.naturalHeight;if(!i||!n)return null;const s=document.createElement("canvas");s.width=i,s.height=n;const r=s.getContext("2d");r.drawImage(t.image,0,0,i,n);const a=r.getImageData(0,0,i,n),l=a.data;for(let g=0;g<l.length;g+=4){const v=l[g];l[g]=255,l[g+2]=v}r.putImageData(a,0,0);const c=new Xd(s);return c.wrapS=c.wrapT=fi,c.repeat.copy(e.repeat),c.colorSpace=Gt,c.anisotropy=(m=e.anisotropy)!=null?m:4,c.needsUpdate=!0,c}function Fo(o,{repeat:e=[8,8],color:t=16777215,roughness:i=.9,metalness:n=0,normalScale:s=1,doubleSide:r=!1}={}){const a=o.color.clone(),l=o.normal.clone(),c=o.roughness.clone();for(const d of[a,l,c])d.wrapS=d.wrapT=fi,d.repeat.set(e[0],e[1]),d.needsUpdate=!0;a.colorSpace=Lt,l.colorSpace=Gt,c.colorSpace=Gt;const h=eM(o);return new zt({map:a,normalMap:l,roughnessMap:h!=null?h:c,metalnessMap:h!=null?h:void 0,normalScale:new we(s,s),color:t,roughness:i,metalness:n,envMapIntensity:1,side:r?ui:wn})}function dn(o,e=4,t=657930){return new zt({color:t,emissive:o,emissiveIntensity:e,roughness:.35,metalness:0})}function Uu(o,{filter:e=null,name:t="MergedStatic",cellSize:i=8}={}){var u,f,p,_;const n=new Map;let s=0;o.traverse(m=>{m.isMesh&&(s+=1)});const r=[];o.traverse(m=>{var g;m.isMesh&&(m.isSkinnedMesh||m.isInstancedMesh||Array.isArray(m.material)||(g=m.material)!=null&&g.transparent&&m.material.depthWrite===!1||e&&!e(m)||r.push(m))});const a=new Set;for(const m of r){m.updateWorldMatrix(!0,!1);const g=Math.floor(m.matrixWorld.elements[12]/i),v=Math.floor(m.matrixWorld.elements[14]/i),M=`${g},${v}|${m.material.uuid}|${m.castShadow?1:0}|${m.receiveShadow?1:0}`;n.has(M)||n.set(M,{material:m.material,castShadow:m.castShadow,receiveShadow:m.receiveShadow,meshes:[]}),n.get(M).meshes.push(m)}let l=0,c=0;const h=(u=o.parent)!=null?u:o;for(const m of n.values()){if(m.meshes.length<2)continue;const g=[];for(const y of m.meshes){y.updateWorldMatrix(!0,!1);const b=new Fe().copy(y.matrixWorld),w=new Fe;h.updateWorldMatrix(!0,!1),w.copy(h.matrixWorld).invert(),b.premultiply(w);const x=y.geometry.clone();x.applyMatrix4(b);for(const S of Object.keys(x.attributes))["position","normal","uv"].includes(S)||x.deleteAttribute(S);if(!x.index){const S=x.attributes.position.count,P=new(S>65535?Uint32Array:Uint16Array)(S);for(let T=0;T<S;T++)P[T]=T;x.setIndex(new At(P,1))}if(x.attributes.normal||x.computeVertexNormals(),!x.attributes.uv){const S=x.attributes.position.count;x.setAttribute("uv",new At(new Float32Array(S*2),2))}x.morphAttributes={},g.push(x)}let v=null;try{v=Mf(g,!1)}catch(y){v=null}for(const y of g)y.dispose();if(!v)continue;v.computeBoundingSphere(),v.computeBoundingBox();const M=new ke(v,m.material);M.name=`${t}_${l}`,M.castShadow=m.castShadow,M.receiveShadow=m.receiveShadow,M.matrixAutoUpdate=!1,M.updateMatrix(),h.add(M);for(const y of m.meshes)(f=y.parent)==null||f.remove(y),(_=(p=y.geometry)==null?void 0:p.dispose)==null||_.call(p);a.add(m.material),l+=1,c+=m.meshes.length}let d=0;return o.traverse(m=>{m.isMesh&&(d+=1)}),{before:s,after:d,groups:l,merged:c,skipped:s-c}}const dt={minX:-22,maxX:22,minZ:-24,maxZ:18},Bi=3.6,Ie={x:0,z:-5,half:8,y:.22};class tM{constructor(e,t,i){this.scene=e,this.assets=t,this.quality=i,this.group=new Jt,this.group.name="Level",this.scene.add(this.group),this.colliders=[],this.ammoSpots=[],this.stats={meshes:0,triangles:0},this.texSets={},this.pbrMaterials=[]}async build(e=()=>{}){return e(.06,"加载 PBR 贴图 (albedo / normal / roughness)…"),await this._loadTextures(),e(.28,"构建地面与围墙 (PBR + 法线贴图)…"),this._buildGround(),this._buildPerimeter(),this._buildSkyline(),e(.5,"加载模块化模型 (GLTF)…"),await this._buildStructures(),e(.82,"布置道具与自发光细节…"),this._buildProps(),this._buildSignage(),e(.94,"合并静态几何体（降低 draw call）…"),this.mergeStats=Uu(this.group,{name:"LevelMerged",cellSize:10,filter:t=>{let i=t.parent;for(;i;){if(i.name==="Skyline"||i.name==="AmmoPickup")return!1;i=i.parent}return!0}}),this.skylineMergeStats=Uu(this.skyline,{name:"SkylineMerged",cellSize:32}),this._finalizeStats(),e(1,"场景就绪"),this.stats}async _loadTextures(){const[e,t,i,n]=await Promise.all([this.assets.textureSet("assets/textures/ground"),this.assets.textureSet("assets/textures/concrete"),this.assets.textureSet("assets/textures/metal"),this.assets.textureSet("assets/textures/brick")]);this.texSets={ground:e,concrete:t,metal:i,brick:n}}_buildGround(){const e=dt.maxX-dt.minX,t=dt.maxZ-dt.minZ,i=(dt.minX+dt.maxX)/2,n=(dt.minZ+dt.maxZ)/2,s=Fo(this.texSets.ground,{repeat:[e/8,t/8],roughness:1,metalness:.03,normalScale:1,color:12106942}),r=new ke(new bn(e,t),s);r.rotation.x=-Math.PI/2,r.position.set(i,0,n),r.receiveShadow=!0,r.name="Ground",this.group.add(r),this.pbrMaterials.push(s);const a=Fo(this.texSets.concrete,{repeat:[Ie.half*2/4,Ie.half*2/4],roughness:.94,metalness:.02,normalScale:1.1,color:10922669}),l=Ie.half*2,c=new ke(new ct(l,Ie.y,l),a);c.position.set(Ie.x,Ie.y/2,Ie.z),c.castShadow=!0,c.receiveShadow=!0,c.name="CenterPad",this.group.add(c),this.pbrMaterials.push(a),this.colliders.push({box:new kt().setFromObject(c),name:"CenterPad"});const h=dn(ur.cyan,1.15,791060),d=new ct(l-.2,.035,.05),u=Ie.half;for(const _ of[{pos:[Ie.x,Ie.y+.02,Ie.z+u-.06],rot:0},{pos:[Ie.x,Ie.y+.02,Ie.z-u+.06],rot:0},{pos:[Ie.x+u-.06,Ie.y+.02,Ie.z],rot:Math.PI/2},{pos:[Ie.x-u+.06,Ie.y+.02,Ie.z],rot:Math.PI/2}]){const m=new ke(d,h);m.position.set(..._.pos),m.rotation.y=_.rot,this.group.add(m)}const f=Fo(this.texSets.concrete,{repeat:[3,1.5],roughness:.95,normalScale:1,color:9146258}),p=new ke(new ct(4.2,.16,3.6),f);p.position.set(Ie.x,Ie.y/2,Ie.z+u+1.75),p.rotation.x=-Math.atan2(Ie.y,3.6),p.receiveShadow=!0,p.castShadow=!0,p.name="Ramp",this.group.add(p),this.pbrMaterials.push(f)}_buildPerimeter(){const e=Fo(this.texSets.brick,{repeat:[11,1.35],roughness:.96,metalness:.02,normalScale:1.3,color:10133410,doubleSide:!0}),t=dt.maxX-dt.minX,i=dt.maxZ-dt.minZ,n=[{size:[t,Bi,.5],pos:[0,Bi/2,dt.minZ]},{size:[t,Bi,.5],pos:[0,Bi/2,dt.maxZ]},{size:[.5,Bi,i],pos:[dt.minX,Bi/2,0]},{size:[.5,Bi,i],pos:[dt.maxX,Bi/2,0]}];for(const c of n){const h=new ke(new ct(...c.size),e);h.position.set(...c.pos),h.castShadow=!0,h.receiveShadow=!0,h.name="PerimeterWall",this.group.add(h),this.colliders.push({box:new kt().setFromObject(h),name:"wall"})}this.pbrMaterials.push(e);const s=new zt({color:4870487,roughness:.45,metalness:.85}),r=new ct(.09,.75,.09),a=new ct(1,.06,.06),l=[{axis:"x",x:0,z:dt.minZ,len:t},{axis:"x",x:0,z:dt.maxZ,len:t},{axis:"z",x:dt.minX,z:0,len:i},{axis:"z",x:dt.maxX,z:0,len:i}];for(const c of l){const h=new ke(new ct(c.axis==="x"?c.len:.62,.1,c.axis==="x"?.62:c.len),s);h.position.set(c.x,Bi+.05,c.z),h.castShadow=!0,this.group.add(h);const d=Math.floor(c.len/2);for(let f=0;f<=d;f++){const p=-c.len/2+f*c.len/d,_=new ke(r,s);_.position.set(c.axis==="x"?c.x+p:c.x,Bi+.45,c.axis==="x"?c.z:c.z+p),this.group.add(_)}const u=new ke(a,s);u.scale.x=c.len,u.rotation.y=c.axis==="x"?0:Math.PI/2,u.position.set(c.x,Bi+.82,c.z),this.group.add(u)}}_buildSkyline(){const e=Ou(11),t=new Jt;t.name="Skyline",this.group.add(t),this.skyline=t;const i=new zt({color:2831162,roughness:.78,metalness:.25,envMapIntensity:.7}),n=dn(16760954,1.4,922132);for(let _=0;_<9;_++){const m=-.5+_/8*3,g=40+e()*16,v=7+e()*9,M=12+e()*14,y=new ke(new ct(M,v,M*.7),i);y.position.set(Math.sin(m)*g,v/2-.4,Math.cos(m)*g-6),y.rotation.y=m,t.add(y);for(const[w,x,S,P]of[[0,-M*.35,M*1.04,.3],[0,M*.35,M*1.04,.3],[-M*.52,0,.3,M*.74],[M*.52,0,.3,M*.74]]){const T=new ke(new ct(S,.9,P),i);T.position.set(y.position.x+Math.cos(m)*w-Math.sin(m)*x,v-.1,y.position.z-Math.sin(m)*w-Math.cos(m)*x),T.rotation.y=m,T.castShadow=!1,t.add(T)}const b=2+Math.floor(e()*4);for(let w=0;w<b;w++){const x=new ke(new bn(1.3,.8),n);x.position.copy(y.position).add(new O(Math.cos(m)*(M*.36)-Math.sin(m)*(w-b/2)*2.2,-v*.18+w*.9,-Math.sin(m)*(M*.36)-Math.cos(m)*(w-b/2)*2.2)),x.rotation.y=m,t.add(x)}}const s=new zt({color:1844266,roughness:.9,metalness:.1,envMapIntensity:.35});for(let _=0;_<34;_++){const m=_/34*Math.PI*2,g=78+e()*42,v=10+e()*40,M=6+e()*12,y=new ke(new ct(M,v,M*(.7+e()*.7)),s);y.position.set(Math.sin(m)*g,v/2-1,Math.cos(m)*g),y.rotation.y=e()*Math.PI,t.add(y)}const r=new zt({color:3817799,roughness:.55,metalness:.7}),a=new Jt;for(const[_,m]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]]){const g=new ke(new ct(.22,8.4,.22),r);g.position.set(_,4.2,m),g.castShadow=!0,a.add(g)}for(let _=1.4;_<8;_+=1.6){const m=new ke(new ct(2.5,.1,.1),r);m.position.set(0,_,-1.1),m.castShadow=!0,a.add(m);const g=m.clone();g.position.z=1.1,a.add(g);const v=m.clone();v.rotation.y=Math.PI/2,v.position.set(-1.1,_,0),a.add(v);const M=v.clone();M.position.x=1.1,a.add(M)}const l=new ke(new ct(2.6,1.5,2.6),r);l.position.y=9,l.castShadow=!0,a.add(l);const c=new ke(new ct(2.66,.55,2.66),dn(16767392,1.6,1315860));c.position.y=9.15,a.add(c);const h=new ke(new Ur(.18,14,10),dn(16726832,6,1706506));h.position.y=10.1,a.add(h);const d=new ke(new Er(.05,.05,3.2,6),r);d.position.y=11.4,a.add(d),a.position.set(0,0,-19.5),t.add(a),this.tower=a;const u=new zt({color:3159611,roughness:.5,metalness:.8}),f=dn(16773328,8,1184274),p=[[-30,-26],[30,-26],[-30,22],[30,22]];for(const[_,m]of p){const g=new ke(new Er(.16,.22,15,8),u);g.position.set(_,7.5,m),t.add(g);const v=new ke(new ct(2.6,.3,1),u);v.position.set(_,15,m),t.add(v);for(const M of[-.9,0,.9]){const y=new ke(new ct(.55,.1,.6),f);y.position.set(_+M,14.8,m),t.add(y)}}}async _buildStructures(){const e={normal:this.texSets.metal.normal,roughness:this.texSets.metal.roughness,color:this.texSets.metal.color},t=["Wall_1","Wall_3","Wall_4","FloorTile_Basic","FloorTile_Basic2","Column_1","Column_3","Props_Crate","Props_CrateLong","Props_Shelf","Props_Computer","Staircase","Door_Single","Details_Vent_1","Props_Base"],i=await Promise.all(t.map(h=>this.assets.model(`assets/models/modular/${h}.glb`))),n=Object.fromEntries(t.map((h,d)=>[h,i[d]])),s=new Map,r=(h,d,u)=>{const f=h.color.clone().multiplyScalar(.62),p=`${f.getHexString()}|${d}|${u}`;if(s.has(p))return s.get(p);const _=new zt({color:f,metalness:d,roughness:u,envMapIntensity:.85});return Fu(_,e,{scale:1.35,normalScale:.9,detailStrength:.5,detailTint:new Me(.62,.62,.62),doubleSide:!0}),s.set(p,_),this.pbrMaterials.push(_),_},a=(h,{pos:d,rotY:u=0,scale:f=1,name:p=h,collide:_=!0,metalness:m=.35,roughness:g=.55,castShadow:v=!0})=>{const M=n[h].scene.clone(!0);if(M.position.set(...d),M.rotation.y=u,M.scale.setScalar(f),M.name=p,M.traverse(y=>{y.isMesh&&(y.castShadow=v,y.receiveShadow=!0,y.material=r(y.material,m,g),this.stats.triangles+=y.geometry.index?y.geometry.index.count/3:y.geometry.attributes.position.count/3,this.stats.meshes+=1)}),this.group.add(M),h.startsWith("Wall_")){const y=new kt().setFromObject(M),b=y.getSize(new O),w=y.getCenter(new O);this._wallFrameMat||(this._wallFrameMat=new zt({color:3752522,metalness:.78,roughness:.38,envMapIntensity:.9}),Fu(this._wallFrameMat,e,{scale:1.2,normalScale:.7,detailStrength:.35,detailTint:new Me(.5,.55,.6)}),this._wallGlowMat=dn(ur.cyan,1.8,659988),this.pbrMaterials.push(this._wallFrameMat));const x=b.x>=b.z,S=Math.max(Math.min(b.x,b.z),.28),P=x?b.x:b.z,T=new Jt;T.name="WallFrame";const I=new ct(x?P:S,.16,x?S:P),F=new ct(x?.16:S,b.y,x?S:.16);for(const C of[-1,1]){const N=new ke(I,this._wallFrameMat);N.position.set(w.x,w.y+C*(b.y/2-.08),w.z),N.castShadow=!0,N.receiveShadow=!0,T.add(N)}for(const C of[-1,1]){const N=new ke(F,this._wallFrameMat);N.position.set(w.x+(x?C*(P/2-.08):0),w.y,w.z+(x?0:C*(P/2-.08))),N.castShadow=!0,N.receiveShadow=!0,T.add(N)}const L=new ke(new ct(x?P*.92:.05,.045,x?.05:P*.92),this._wallGlowMat);L.position.set(w.x,w.y+b.y/2+.02,w.z),T.add(L),this.group.add(T)}if(_){const y=new kt().setFromObject(M);this.colliders.push({box:y,name:p})}return M};for(let h=-3;h<=3;h++){const d=h*2;for(const[u,f]of[[Ie.x+d,Ie.z-6.2],[Ie.x+d,Ie.z+6.2],[Ie.x-6.2,Ie.z+d],[Ie.x+6.2,Ie.z+d]])a(h%2?"FloorTile_Basic":"FloorTile_Basic2",{pos:[u,Ie.y,f],collide:!1,metalness:.18,roughness:.72})}const l=[{key:"Wall_1",pos:[Ie.x-10.4,0,Ie.z-3],rotY:Math.PI/2},{key:"Wall_1",pos:[Ie.x-10.4,0,Ie.z+1],rotY:Math.PI/2},{key:"Wall_3",pos:[Ie.x+10.4,0,Ie.z-3],rotY:-Math.PI/2},{key:"Wall_3",pos:[Ie.x+10.4,0,Ie.z+1],rotY:-Math.PI/2},{key:"Wall_4",pos:[Ie.x-2,0,-15],rotY:0},{key:"Wall_4",pos:[Ie.x+2,0,-15],rotY:0}];for(const h of l)a(h.key,{pos:h.pos,rotY:h.rotY,name:"CoverWall",metalness:.25,roughness:.62});for(const[h,d,u]of[[Ie.x-9.4,Ie.z-7.6,!0],[Ie.x+9.4,Ie.z-7.6,!0],[Ie.x-9.4,Ie.z+5.6,!1],[Ie.x+9.4,Ie.z+5.6,!1]])a(u?"Column_3":"Column_1",{pos:[h,0,d],name:"Column",metalness:.4,roughness:.45});a("Staircase",{pos:[-16.4,0,-6],rotY:Math.PI/2,name:"Staircase"}),a("Door_Single",{pos:[0,0,-23.2],rotY:0,scale:1.3,name:"DoorFrame",metalness:.3,roughness:.5});const c=[["Props_Crate",-5.2,-11.4,.35],["Props_Crate",-4.4,-11.9,1.1],["Props_CrateLong",-6.6,-12.6,.15],["Props_Crate",5.6,-12.2,-.4],["Props_CrateLong",7.4,-11.2,1.35],["Props_Crate",14.2,2.6,.6],["Props_Crate",-14.6,6.4,-.9],["Props_CrateLong",0,11,.1],["Props_Crate",-8.8,9.6,.8]];for(const[h,d,u,f]of c)a(h,{pos:[d,0,u],rotY:f,name:"Crate",metalness:.42,roughness:.48});a("Props_Shelf",{pos:[-19.2,0,-12],rotY:Math.PI/2,name:"Shelf"}),a("Props_Shelf",{pos:[19.2,0,-9],rotY:-Math.PI/2,name:"Shelf"}),a("Props_Computer",{pos:[-8.2,Ie.y,Ie.z-6.6],rotY:.6,name:"Terminal"}),a("Props_Computer",{pos:[8.4,Ie.y,Ie.z-6.4],rotY:-.7,name:"Terminal"}),a("Props_Base",{pos:[0,Ie.y,Ie.z-7.1],rotY:0,name:"Base"});for(const[h,d,u,f]of[[-29,2,-17,Math.PI/2],[28,2.2,-9,-Math.PI/2],[-12,1.9,17.6,Math.PI],[9,2.1,17.6,Math.PI]])a("Details_Vent_1",{pos:[h,d,u],rotY:f,name:"Vent",collide:!1})}_buildProps(){const e=dn(ur.cyan,1.6,659474),t=dn(ur.accent,1.4,1051142),i=new zt({color:2764853,roughness:.5,metalness:.8}),n=new zt({color:4869951,roughness:.6,metalness:.35});for(const[f,p,_,m]of[[11.6,-9.4,e,.85],[-11.9,8.2,t,.7],[0,-14.6,e,1],[-7.2,-15.4,e,.8],[7.4,-15,e,.85],[-16,-1,t,.75]]){const g=new ke(new Er(.05,.07,m,8),i);g.position.set(f,m/2,p),g.castShadow=!1,this.group.add(g);const v=new ke(new Ur(.1,14,10),_);v.position.set(f,m+.05,p),this.group.add(v)}const s=new zt({color:4146764,roughness:.55,metalness:.6}),r=Ou(23),a=120,l=new kd(new ct(.16,.04,.24),s,a);l.castShadow=!0,l.receiveShadow=!0;const c=new Fe,h=new Si,d=new bi;for(let f=0;f<a;f++){const p=dt.minX+1.2+r()*(dt.maxX-dt.minX-2.4),_=dt.minZ+1.2+r()*(dt.maxZ-dt.minZ-2.4);d.set(r()*.3,r()*Math.PI,r()*.3),h.setFromEuler(d),c.compose(new O(p,.025,_),h,new O(1,1,1).multiplyScalar(.5+r()*.9)),l.setMatrixAt(f,c)}this.group.add(l);const u=dn(ur.accent,2.2,1313796);for(const[f,p,_]of[[-3.6,-3,Ie.y],[3.4,-7.4,Ie.y],[13.5,4.5,0],[-13,11,0]]){const m=new Jt;m.position.set(f,_,p);const g=new ke(new ct(.62,.36,.4),n);g.position.y=.18,g.castShadow=!0,g.receiveShadow=!0,m.add(g);const v=new ke(new ct(.64,.07,.42),u);v.position.y=.3,m.add(v),m.name="AmmoPickup",this.group.add(m),this.ammoSpots.push({position:new O(f,_,p),group:m,active:!0,timer:0})}}_buildSignage(){const e=document.createElement("canvas");e.width=1024,e.height=256;const t=e.getContext("2d");t.fillStyle="#0b1013",t.fillRect(0,0,1024,256),t.strokeStyle="#2b4451",t.lineWidth=5,t.strokeRect(10,10,1004,236),t.fillStyle="#ff8a2b",t.font='bold 104px system-ui, "PingFang SC", sans-serif',t.fillText("OUTPOST 07",40,126),t.fillStyle="#5de3ff",t.font='34px system-ui, "PingFang SC", sans-serif',t.fillText("TRAINING SECTOR / 训练区",42,196);const i=new Xd(e);i.colorSpace=Lt,i.anisotropy=8;const n=new zt({map:i,emissive:16777215,emissiveMap:i,emissiveIntensity:.55,roughness:.55,metalness:.1}),s=new ke(new bn(5.6,1.4),n);s.position.set(0,2.9,dt.minZ+.28),this.group.add(s)}_finalizeStats(){let e=0,t=0;this.group.traverse(i=>{if(!i.isMesh)return;t+=1;const n=i.geometry;e+=n.index?n.index.count/3:n.attributes.position.count/3}),this.stats.meshes=t,this.stats.triangles=Math.round(e)}static get bounds(){return dt}}function Ou(o){let e=o>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}class Gi{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){const e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){const e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){const t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new A);const t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new A);const i=this.elements,n=e.x,s=e.y,r=e.z;return t.x=i[0]*n+i[1]*s+i[2]*r,t.y=i[3]*n+i[4]*s+i[5]*r,t.z=i[6]*n+i[7]*s+i[8]*r,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new Gi);const i=this.elements,n=e.elements,s=t.elements,r=i[0],a=i[1],l=i[2],c=i[3],h=i[4],d=i[5],u=i[6],f=i[7],p=i[8],_=n[0],m=n[1],g=n[2],v=n[3],M=n[4],y=n[5],b=n[6],w=n[7],x=n[8];return s[0]=r*_+a*v+l*b,s[1]=r*m+a*M+l*w,s[2]=r*g+a*y+l*x,s[3]=c*_+h*v+d*b,s[4]=c*m+h*M+d*w,s[5]=c*g+h*y+d*x,s[6]=u*_+f*v+p*b,s[7]=u*m+f*M+p*w,s[8]=u*g+f*y+p*x,t}scale(e,t){t===void 0&&(t=new Gi);const i=this.elements,n=t.elements;for(let s=0;s!==3;s++)n[3*s+0]=e.x*i[3*s+0],n[3*s+1]=e.y*i[3*s+1],n[3*s+2]=e.z*i[3*s+2];return t}solve(e,t){t===void 0&&(t=new A);const i=3,n=4,s=[];let r,a;for(r=0;r<i*n;r++)s.push(0);for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+n*a]=this.elements[r+3*a];s[3]=e.x,s[7]=e.y,s[11]=e.z;let l=3;const c=l;let h;const d=4;let u;do{if(r=c-l,s[r+n*r]===0){for(a=r+1;a<c;a++)if(s[r+n*a]!==0){h=d;do u=d-h,s[u+n*r]+=s[u+n*a];while(--h);break}}if(s[r+n*r]!==0)for(a=r+1;a<c;a++){const f=s[r+n*a]/s[r+n*r];h=d;do u=d-h,s[u+n*a]=u<=r?0:s[u+n*a]-s[u+n*r]*f;while(--h)}}while(--l);if(t.z=s[2*n+3]/s[2*n+2],t.y=(s[1*n+3]-s[1*n+2]*t.z)/s[1*n+1],t.x=(s[0*n+3]-s[0*n+2]*t.z-s[0*n+1]*t.y)/s[0*n+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,i){if(i===void 0)return this.elements[t+3*e];this.elements[t+3*e]=i}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let i=0;i<9;i++)e+=this.elements[i]+",";return e}reverse(e){e===void 0&&(e=new Gi);const t=3,i=6,n=iM;let s,r;for(s=0;s<3;s++)for(r=0;r<3;r++)n[s+i*r]=this.elements[s+3*r];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3;const l=a;let c;const h=i;let d;do{if(s=l-a,n[s+i*s]===0){for(r=s+1;r<l;r++)if(n[s+i*r]!==0){c=h;do d=h-c,n[d+i*s]+=n[d+i*r];while(--c);break}}if(n[s+i*s]!==0)for(r=s+1;r<l;r++){const u=n[s+i*r]/n[s+i*s];c=h;do d=h-c,n[d+i*r]=d<=s?0:n[d+i*r]-n[d+i*s]*u;while(--c)}}while(--a);s=2;do{r=s-1;do{const u=n[s+i*r]/n[s+i*s];c=i;do d=i-c,n[d+i*r]=n[d+i*r]-n[d+i*s]*u;while(--c)}while(r--)}while(--s);s=2;do{const u=1/n[s+i*s];c=i;do d=i-c,n[d+i*s]=n[d+i*s]*u;while(--c)}while(s--);s=2;do{r=2;do{if(d=n[t+r+i*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(s,r,d)}while(r--)}while(s--);return e}setRotationFromQuaternion(e){const t=e.x,i=e.y,n=e.z,s=e.w,r=t+t,a=i+i,l=n+n,c=t*r,h=t*a,d=t*l,u=i*a,f=i*l,p=n*l,_=s*r,m=s*a,g=s*l,v=this.elements;return v[0]=1-(u+p),v[1]=h-g,v[2]=d+m,v[3]=h+g,v[4]=1-(c+p),v[5]=f-_,v[6]=d-m,v[7]=f+_,v[8]=1-(c+u),this}transpose(e){e===void 0&&(e=new Gi);const t=this.elements,i=e.elements;let n;return i[0]=t[0],i[4]=t[4],i[8]=t[8],n=t[1],i[1]=t[3],i[3]=n,n=t[2],i[2]=t[6],i[6]=n,n=t[5],i[5]=t[7],i[7]=n,e}}const iM=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];class A{constructor(e,t,i){e===void 0&&(e=0),t===void 0&&(t=0),i===void 0&&(i=0),this.x=e,this.y=t,this.z=i}cross(e,t){t===void 0&&(t=new A);const i=e.x,n=e.y,s=e.z,r=this.x,a=this.y,l=this.z;return t.x=a*s-l*n,t.y=l*i-r*s,t.z=r*n-a*i,t}set(e,t,i){return this.x=e,this.y=t,this.z=i,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new A(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new A(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Gi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){const e=this.x,t=this.y,i=this.z,n=Math.sqrt(e*e+t*t+i*i);if(n>0){const s=1/n;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return n}unit(e){e===void 0&&(e=new A);const t=this.x,i=this.y,n=this.z;let s=Math.sqrt(t*t+i*i+n*n);return s>0?(s=1/s,e.x=t*s,e.y=i*s,e.z=n*s):(e.x=1,e.y=0,e.z=0),e}length(){const e=this.x,t=this.y,i=this.z;return Math.sqrt(e*e+t*t+i*i)}lengthSquared(){return this.dot(this)}distanceTo(e){const t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,a=e.z;return Math.sqrt((s-t)*(s-t)+(r-i)*(r-i)+(a-n)*(a-n))}distanceSquared(e){const t=this.x,i=this.y,n=this.z,s=e.x,r=e.y,a=e.z;return(s-t)*(s-t)+(r-i)*(r-i)+(a-n)*(a-n)}scale(e,t){t===void 0&&(t=new A);const i=this.x,n=this.y,s=this.z;return t.x=e*i,t.y=e*n,t.z=e*s,t}vmul(e,t){return t===void 0&&(t=new A),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,i){return i===void 0&&(i=new A),i.x=this.x+e*t.x,i.y=this.y+e*t.y,i.z=this.z+e*t.z,i}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new A),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){const i=this.length();if(i>0){const n=nM,s=1/i;n.set(this.x*s,this.y*s,this.z*s);const r=sM;Math.abs(n.x)<.9?(r.set(1,0,0),n.cross(r,e)):(r.set(0,1,0),n.cross(r,e)),n.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,i){const n=this.x,s=this.y,r=this.z;i.x=n+(e.x-n)*t,i.y=s+(e.y-s)*t,i.z=r+(e.z-r)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Bu),Bu.almostEquals(e,t)}clone(){return new A(this.x,this.y,this.z)}}A.ZERO=new A(0,0,0);A.UNIT_X=new A(1,0,0);A.UNIT_Y=new A(0,1,0);A.UNIT_Z=new A(0,0,1);const nM=new A,sM=new A,Bu=new A;class wi{constructor(e){e===void 0&&(e={}),this.lowerBound=new A,this.upperBound=new A,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,i,n){const s=this.lowerBound,r=this.upperBound,a=i;s.copy(e[0]),a&&a.vmult(s,s),r.copy(s);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,zu),c=zu),c.x>r.x&&(r.x=c.x),c.x<s.x&&(s.x=c.x),c.y>r.y&&(r.y=c.y),c.y<s.y&&(s.y=c.y),c.z>r.z&&(r.z=c.z),c.z<s.z&&(s.z=c.z)}return t&&(t.vadd(s,s),t.vadd(r,r)),n&&(s.x-=n,s.y-=n,s.z-=n,r.x+=n,r.y+=n,r.z+=n),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new wi().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){const t=this.lowerBound,i=this.upperBound,n=e.lowerBound,s=e.upperBound,r=n.x<=i.x&&i.x<=s.x||t.x<=s.x&&s.x<=i.x,a=n.y<=i.y&&i.y<=s.y||t.y<=s.y&&s.y<=i.y,l=n.z<=i.z&&i.z<=s.z||t.z<=s.z&&s.z<=i.z;return r&&a&&l}volume(){const e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){const t=this.lowerBound,i=this.upperBound,n=e.lowerBound,s=e.upperBound;return t.x<=n.x&&i.x>=s.x&&t.y<=n.y&&i.y>=s.y&&t.z<=n.z&&i.z>=s.z}getCorners(e,t,i,n,s,r,a,l){const c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),i.set(h.x,h.y,c.z),n.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),r.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){const i=ku,n=i[0],s=i[1],r=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){const f=i[u];e.pointToLocal(f,f)}return t.setFromPoints(i)}toWorldFrame(e,t){const i=ku,n=i[0],s=i[1],r=i[2],a=i[3],l=i[4],c=i[5],h=i[6],d=i[7];this.getCorners(n,s,r,a,l,c,h,d);for(let u=0;u!==8;u++){const f=i[u];e.pointToWorld(f,f)}return t.setFromPoints(i)}overlapsRay(e){const{direction:t,from:i}=e,n=1/t.x,s=1/t.y,r=1/t.z,a=(this.lowerBound.x-i.x)*n,l=(this.upperBound.x-i.x)*n,c=(this.lowerBound.y-i.y)*s,h=(this.upperBound.y-i.y)*s,d=(this.lowerBound.z-i.z)*r,u=(this.upperBound.z-i.z)*r,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(p<0||f>p)}}const zu=new A,ku=[new A,new A,new A,new A,new A,new A,new A,new A];class Hu{constructor(){this.matrix=[]}get(e,t){let{index:i}=e,{index:n}=t;if(n>i){const s=n;n=i,i=s}return this.matrix[(i*(i+1)>>1)+n-1]}set(e,t,i){let{index:n}=e,{index:s}=t;if(s>n){const r=s;s=n,n=r}this.matrix[(n*(n+1)>>1)+s-1]=i?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}}class Tf{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;return i[e]===void 0&&(i[e]=[]),i[e].includes(t)||i[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return!!(i[e]!==void 0&&i[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;const i=this._listeners;if(i[e]===void 0)return this;const n=i[e].indexOf(t);return n!==-1&&i[e].splice(n,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;const i=this._listeners[e.type];if(i!==void 0){e.target=this;for(let n=0,s=i.length;n<s;n++)i[n].call(this,e)}return this}}class Ut{constructor(e,t,i,n){e===void 0&&(e=0),t===void 0&&(t=0),i===void 0&&(i=0),n===void 0&&(n=1),this.x=e,this.y=t,this.z=i,this.w=n}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){const i=Math.sin(t*.5);return this.x=e.x*i,this.y=e.y*i,this.z=e.z*i,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new A),this.normalize();const t=2*Math.acos(this.w),i=Math.sqrt(1-this.w*this.w);return i<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/i,e.y=this.y/i,e.z=this.z/i),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){const i=rM,n=oM;e.tangents(i,n),this.setFromAxisAngle(i,Math.PI)}else{const i=e.cross(t);this.x=i.x,this.y=i.y,this.z=i.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new Ut);const i=this.x,n=this.y,s=this.z,r=this.w,a=e.x,l=e.y,c=e.z,h=e.w;return t.x=i*h+r*a+n*c-s*l,t.y=n*h+r*l+s*a-i*c,t.z=s*h+r*c+i*l-n*a,t.w=r*h-i*a-n*l-s*c,t}inverse(e){e===void 0&&(e=new Ut);const t=this.x,i=this.y,n=this.z,s=this.w;this.conjugate(e);const r=1/(t*t+i*i+n*n+s*s);return e.x*=r,e.y*=r,e.z*=r,e.w*=r,e}conjugate(e){return e===void 0&&(e=new Ut),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){const e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new A);const i=e.x,n=e.y,s=e.z,r=this.x,a=this.y,l=this.z,c=this.w,h=c*i+a*s-l*n,d=c*n+l*i-r*s,u=c*s+r*n-a*i,f=-r*i-a*n-l*s;return t.x=h*c+f*-r+d*-l-u*-a,t.y=d*c+f*-a+u*-r-h*-l,t.z=u*c+f*-l+h*-a-d*-r,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let i,n,s;const r=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":const h=r*a+l*c;if(h>.499&&(i=2*Math.atan2(r,c),n=Math.PI/2,s=0),h<-.499&&(i=-2*Math.atan2(r,c),n=-Math.PI/2,s=0),i===void 0){const d=r*r,u=a*a,f=l*l;i=Math.atan2(2*a*c-2*r*l,1-2*u-2*f),n=Math.asin(2*h),s=Math.atan2(2*r*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=i,e.z=n,e.x=s}setFromEuler(e,t,i,n){n===void 0&&(n="XYZ");const s=Math.cos(e/2),r=Math.cos(t/2),a=Math.cos(i/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(i/2);return n==="XYZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):n==="YXZ"?(this.x=l*r*a+s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):n==="ZXY"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a-l*c*h):n==="ZYX"?(this.x=l*r*a-s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a+l*c*h):n==="YZX"?(this.x=l*r*a+s*c*h,this.y=s*c*a+l*r*h,this.z=s*r*h-l*c*a,this.w=s*r*a-l*c*h):n==="XZY"&&(this.x=l*r*a-s*c*h,this.y=s*c*a-l*r*h,this.z=s*r*h+l*c*a,this.w=s*r*a+l*c*h),this}clone(){return new Ut(this.x,this.y,this.z,this.w)}slerp(e,t,i){i===void 0&&(i=new Ut);const n=this.x,s=this.y,r=this.z,a=this.w;let l=e.x,c=e.y,h=e.z,d=e.w,u,f,p,_,m;return f=n*l+s*c+r*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),_=Math.sin((1-t)*u)/p,m=Math.sin(t*u)/p):(_=1-t,m=t),i.x=_*n+m*l,i.y=_*s+m*c,i.z=_*r+m*h,i.w=_*a+m*d,i}integrate(e,t,i,n){n===void 0&&(n=new Ut);const s=e.x*i.x,r=e.y*i.y,a=e.z*i.z,l=this.x,c=this.y,h=this.z,d=this.w,u=t*.5;return n.x+=u*(s*d+r*h-a*c),n.y+=u*(r*d+a*l-s*h),n.z+=u*(a*d+s*c-r*l),n.w+=u*(-s*l-r*c-a*h),n}}const rM=new A,oM=new A,aM={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};class Se{constructor(e){e===void 0&&(e={}),this.id=Se.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,i,n){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}}Se.idCounter=0;Se.types=aM;class st{constructor(e){e===void 0&&(e={}),this.position=new A,this.quaternion=new Ut,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return st.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return st.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,i,n){return n===void 0&&(n=new A),i.vsub(e,n),t.conjugate(Vu),Vu.vmult(n,n),n}static pointToWorldFrame(e,t,i,n){return n===void 0&&(n=new A),t.vmult(i,n),n.vadd(e,n),n}static vectorToWorldFrame(e,t,i){return i===void 0&&(i=new A),e.vmult(t,i),i}static vectorToLocalFrame(e,t,i,n){return n===void 0&&(n=new A),t.w*=-1,t.vmult(i,n),t.w*=-1,n}}const Vu=new Ut;class Hs extends Se{constructor(e){e===void 0&&(e={});const{vertices:t=[],faces:i=[],normals:n=[],axes:s,boundingSphereRadius:r}=e;super({type:Se.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=i,this.faceNormals=n,this.faceNormals.length===0&&this.computeNormals(),r?this.boundingSphereRadius=r:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){const e=this.faces,t=this.vertices,i=this.uniqueEdges;i.length=0;const n=new A;for(let s=0;s!==e.length;s++){const r=e[s],a=r.length;for(let l=0;l!==a;l++){const c=(l+1)%a;t[r[l]].vsub(t[r[c]],n),n.normalize();let h=!1;for(let d=0;d!==i.length;d++)if(i[d].almostEquals(n)||i[d].almostEquals(n)){h=!0;break}h||i.push(n.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let n=0;n<this.faces[e].length;n++)if(!this.vertices[this.faces[e][n]])throw new Error(`Vertex ${this.faces[e][n]} not found!`);const t=this.faceNormals[e]||new A;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;const i=this.vertices[this.faces[e][0]];if(t.dot(i)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let n=0;n<this.faces[e].length;n++)console.warn(`.vertices[${this.faces[e][n]}] = Vec3(${this.vertices[this.faces[e][n]].toString()})`)}}}getFaceNormal(e,t){const i=this.faces[e],n=this.vertices[i[0]],s=this.vertices[i[1]],r=this.vertices[i[2]];Hs.computeNormal(n,s,r,t)}static computeNormal(e,t,i,n){const s=new A,r=new A;t.vsub(e,r),i.vsub(t,s),s.cross(r,n),n.isZero()||n.normalize()}clipAgainstHull(e,t,i,n,s,r,a,l,c){const h=new A;let d=-1,u=-Number.MAX_VALUE;for(let p=0;p<i.faces.length;p++){h.copy(i.faceNormals[p]),s.vmult(h,h);const _=h.dot(r);_>u&&(u=_,d=p)}const f=[];for(let p=0;p<i.faces[d].length;p++){const _=i.vertices[i.faces[d][p]],m=new A;m.copy(_),s.vmult(m,m),n.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(r,e,t,f,a,l,c)}findSeparatingAxis(e,t,i,n,s,r,a,l){const c=new A,h=new A,d=new A,u=new A,f=new A,p=new A;let _=Number.MAX_VALUE;const m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){i.vmult(m.uniqueAxes[g],c);const v=m.testSepAxis(c,e,t,i,n,s);if(v===!1)return!1;v<_&&(_=v,r.copy(c))}else{const g=a?a.length:m.faces.length;for(let v=0;v<g;v++){const M=a?a[v]:v;c.copy(m.faceNormals[M]),i.vmult(c,c);const y=m.testSepAxis(c,e,t,i,n,s);if(y===!1)return!1;y<_&&(_=y,r.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){s.vmult(e.uniqueAxes[g],h);const v=m.testSepAxis(h,e,t,i,n,s);if(v===!1)return!1;v<_&&(_=v,r.copy(h))}else{const g=l?l.length:e.faces.length;for(let v=0;v<g;v++){const M=l?l[v]:v;h.copy(e.faceNormals[M]),s.vmult(h,h);const y=m.testSepAxis(h,e,t,i,n,s);if(y===!1)return!1;y<_&&(_=y,r.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){i.vmult(m.uniqueEdges[g],u);for(let v=0;v!==e.uniqueEdges.length;v++)if(s.vmult(e.uniqueEdges[v],f),u.cross(f,p),!p.almostZero()){p.normalize();const M=m.testSepAxis(p,e,t,i,n,s);if(M===!1)return!1;M<_&&(_=M,r.copy(p))}}return n.vsub(t,d),d.dot(r)>0&&r.negate(r),!0}testSepAxis(e,t,i,n,s,r){const a=this;Hs.project(a,e,i,n,sl),Hs.project(t,e,s,r,rl);const l=sl[0],c=sl[1],h=rl[0],d=rl[1];if(l<d||h<c)return!1;const u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(e,t){const i=new A,n=new A;this.computeLocalAABB(n,i);const s=i.x-n.x,r=i.y-n.y,a=i.z-n.z;t.x=1/12*e*(2*r*2*r+2*a*2*a),t.y=1/12*e*(2*s*2*s+2*a*2*a),t.z=1/12*e*(2*r*2*r+2*s*2*s)}getPlaneConstantOfFace(e){const t=this.faces[e],i=this.faceNormals[e],n=this.vertices[t[0]];return-i.dot(n)}clipFaceAgainstHull(e,t,i,n,s,r,a){const l=new A,c=new A,h=new A,d=new A,u=new A,f=new A,p=new A,_=new A,m=this,g=[],v=n,M=g;let y=-1,b=Number.MAX_VALUE;for(let T=0;T<m.faces.length;T++){l.copy(m.faceNormals[T]),i.vmult(l,l);const I=l.dot(e);I<b&&(b=I,y=T)}if(y<0)return;const w=m.faces[y];w.connectedFaces=[];for(let T=0;T<m.faces.length;T++)for(let I=0;I<m.faces[T].length;I++)w.indexOf(m.faces[T][I])!==-1&&T!==y&&w.connectedFaces.indexOf(T)===-1&&w.connectedFaces.push(T);const x=w.length;for(let T=0;T<x;T++){const I=m.vertices[w[T]],F=m.vertices[w[(T+1)%x]];I.vsub(F,c),h.copy(c),i.vmult(h,h),t.vadd(h,h),d.copy(this.faceNormals[y]),i.vmult(d,d),t.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(I),i.vmult(f,f),t.vadd(f,f);const L=w.connectedFaces[T];p.copy(this.faceNormals[L]);const C=this.getPlaneConstantOfFace(L);_.copy(p),i.vmult(_,_);const N=C-_.dot(t);for(this.clipFaceAgainstPlane(v,M,_,N);v.length;)v.shift();for(;M.length;)v.push(M.shift())}p.copy(this.faceNormals[y]);const S=this.getPlaneConstantOfFace(y);_.copy(p),i.vmult(_,_);const P=S-_.dot(t);for(let T=0;T<v.length;T++){let I=_.dot(v[T])+P;if(I<=s&&(console.log(`clamped: depth=${I} to minDist=${s}`),I=s),I<=r){const F=v[T];if(I<=1e-6){const L={point:F,normal:_,depth:I};a.push(L)}}}}clipFaceAgainstPlane(e,t,i,n){let s,r;const a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];s=i.dot(l)+n;for(let h=0;h<a;h++){if(c=e[h],r=i.dot(c)+n,s<0)if(r<0){const d=new A;d.copy(c),t.push(d)}else{const d=new A;l.lerp(c,s/(s-r),d),t.push(d)}else if(r<0){const d=new A;l.lerp(c,s/(s-r),d),t.push(d),t.push(c)}l=c,s=r}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new A);const i=this.vertices,n=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)t.vmult(i[s],n[s]),e.vadd(n[s],n[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){const i=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let n=0;n<this.vertices.length;n++){const s=i[n];s.x<e.x?e.x=s.x:s.x>t.x&&(t.x=s.x),s.y<e.y?e.y=s.y:s.y>t.y&&(t.y=s.y),s.z<e.z?e.z=s.z:s.z>t.z&&(t.z=s.z)}}computeWorldFaceNormals(e){const t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new A);const i=this.faceNormals,n=this.worldFaceNormals;for(let s=0;s!==t;s++)e.vmult(i[s],n[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0;const t=this.vertices;for(let i=0;i!==t.length;i++){const n=t[i].lengthSquared();n>e&&(e=n)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,i,n){const s=this.vertices;let r,a,l,c,h,d,u=new A;for(let f=0;f<s.length;f++){u.copy(s[f]),t.vmult(u,u),e.vadd(u,u);const p=u;(r===void 0||p.x<r)&&(r=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}i.set(r,a,l),n.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new A);const t=this.vertices;for(let i=0;i<t.length;i++)e.vadd(t[i],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){const i=this.vertices.length,n=this.vertices;if(t){for(let s=0;s<i;s++){const r=n[s];t.vmult(r,r)}for(let s=0;s<this.faceNormals.length;s++){const r=this.faceNormals[s];t.vmult(r,r)}}if(e)for(let s=0;s<i;s++){const r=n[s];r.vadd(e,r)}}pointIsInside(e){const t=this.vertices,i=this.faces,n=this.faceNormals,s=new A;this.getAveragePointLocal(s);for(let r=0;r<this.faces.length;r++){let a=n[r];const l=t[i[r][0]],c=new A;e.vsub(l,c);const h=a.dot(c),d=new A;s.vsub(l,d);const u=a.dot(d);if(h<0&&u>0||h>0&&u<0)return!1}return-1}static project(e,t,i,n,s){const r=e.vertices.length,a=lM;let l=0,c=0;const h=cM,d=e.vertices;h.setZero(),st.vectorToLocalFrame(i,n,t,a),st.pointToLocalFrame(i,n,h,h);const u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<r;f++){const p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=u,l-=u,c>l){const f=c;c=l,l=f}s[0]=l,s[1]=c}}const sl=[],rl=[];new A;const lM=new A,cM=new A;class kr extends Se{constructor(e){super({type:Se.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){const e=this.halfExtents.x,t=this.halfExtents.y,i=this.halfExtents.z,n=A,s=[new n(-e,-t,-i),new n(e,-t,-i),new n(e,t,-i),new n(-e,t,-i),new n(-e,-t,i),new n(e,-t,i),new n(e,t,i),new n(-e,t,i)],r=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new n(0,0,1),new n(0,1,0),new n(1,0,0)],l=new Hs({vertices:s,faces:r,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new A),kr.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,i){const n=e;i.x=1/12*t*(2*n.y*2*n.y+2*n.z*2*n.z),i.y=1/12*t*(2*n.x*2*n.x+2*n.z*2*n.z),i.z=1/12*t*(2*n.y*2*n.y+2*n.x*2*n.x)}getSideNormals(e,t){const i=e,n=this.halfExtents;if(i[0].set(n.x,0,0),i[1].set(0,n.y,0),i[2].set(0,0,n.z),i[3].set(-n.x,0,0),i[4].set(0,-n.y,0),i[5].set(0,0,-n.z),t!==void 0)for(let s=0;s!==i.length;s++)t.vmult(i[s],i[s]);return i}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,i){const n=this.halfExtents,s=[[n.x,n.y,n.z],[-n.x,n.y,n.z],[-n.x,-n.y,n.z],[-n.x,-n.y,-n.z],[n.x,-n.y,-n.z],[n.x,n.y,-n.z],[-n.x,n.y,-n.z],[n.x,-n.y,n.z]];for(let r=0;r<s.length;r++)Un.set(s[r][0],s[r][1],s[r][2]),t.vmult(Un,Un),e.vadd(Un,Un),i(Un.x,Un.y,Un.z)}calculateWorldAABB(e,t,i,n){const s=this.halfExtents;$i[0].set(s.x,s.y,s.z),$i[1].set(-s.x,s.y,s.z),$i[2].set(-s.x,-s.y,s.z),$i[3].set(-s.x,-s.y,-s.z),$i[4].set(s.x,-s.y,-s.z),$i[5].set(s.x,s.y,-s.z),$i[6].set(-s.x,s.y,-s.z),$i[7].set(s.x,-s.y,s.z);const r=$i[0];t.vmult(r,r),e.vadd(r,r),n.copy(r),i.copy(r);for(let a=1;a<8;a++){const l=$i[a];t.vmult(l,l),e.vadd(l,l);const c=l.x,h=l.y,d=l.z;c>n.x&&(n.x=c),h>n.y&&(n.y=h),d>n.z&&(n.z=d),c<i.x&&(i.x=c),h<i.y&&(i.y=h),d<i.z&&(i.z=d)}}}const Un=new A,$i=[new A,new A,new A,new A,new A,new A,new A,new A],kc={DYNAMIC:1,STATIC:2,KINEMATIC:4},Hc={AWAKE:0,SLEEPY:1,SLEEPING:2};class be extends Tf{constructor(e){e===void 0&&(e={}),super(),this.id=be.idCounter++,this.index=-1,this.world=null,this.vlambda=new A,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new A,this.previousPosition=new A,this.interpolatedPosition=new A,this.initPosition=new A,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new A,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new A,this.force=new A;const t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?be.STATIC:be.DYNAMIC,typeof e.type==typeof be.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep!="undefined"?e.allowSleep:!0,this.sleepState=be.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit!="undefined"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit!="undefined"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new A,this.quaternion=new Ut,this.initQuaternion=new Ut,this.previousQuaternion=new Ut,this.interpolatedQuaternion=new Ut,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new A,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new A,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new A,this.invInertia=new A,this.invInertiaWorld=new Gi,this.invMassSolve=0,this.invInertiaSolve=new A,this.invInertiaWorldSolve=new Gi,this.fixedRotation=typeof e.fixedRotation!="undefined"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping!="undefined"?e.angularDamping:.01,this.linearFactor=new A(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new A(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new wi,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new A,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){const e=this.sleepState;this.sleepState=be.AWAKE,this.wakeUpAfterNarrowphase=!1,e===be.SLEEPING&&this.dispatchEvent(be.wakeupEvent)}sleep(){this.sleepState=be.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){const t=this.sleepState,i=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),n=this.sleepSpeedLimit**2;t===be.AWAKE&&i<n?(this.sleepState=be.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(be.sleepyEvent)):t===be.SLEEPY&&i>n?this.wakeUp():t===be.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(be.sleepEvent))}}updateSolveMassProperties(){this.sleepState===be.SLEEPING||this.type===be.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new A),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new A),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t}addShape(e,t,i){const n=new A,s=new Ut;return t&&n.copy(t),i&&s.copy(i),this.shapes.push(e),this.shapeOffsets.push(n),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){const t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){const e=this.shapes,t=this.shapeOffsets,i=e.length;let n=0;for(let s=0;s!==i;s++){const r=e[s];r.updateBoundingSphereRadius();const a=t[s].length(),l=r.boundingSphereRadius;a+l>n&&(n=a+l)}this.boundingRadius=n}updateAABB(){const e=this.shapes,t=this.shapeOffsets,i=this.shapeOrientations,n=e.length,s=hM,r=uM,a=this.quaternion,l=this.aabb,c=dM;for(let h=0;h!==n;h++){const d=e[h];a.vmult(t[h],s),s.vadd(this.position,s),a.mult(i[h],r),d.calculateWorldAABB(s,r,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){const t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){const i=fM,n=pM;i.setRotationFromQuaternion(this.quaternion),i.transpose(n),i.scale(t,i),i.mmult(n,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new A),this.type!==be.DYNAMIC)return;this.sleepState===be.SLEEPING&&this.wakeUp();const i=mM;t.cross(e,i),this.force.vadd(e,this.force),this.torque.vadd(i,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new A),this.type!==be.DYNAMIC)return;const i=gM,n=_M;this.vectorToWorldFrame(e,i),this.vectorToWorldFrame(t,n),this.applyForce(i,n)}applyTorque(e){this.type===be.DYNAMIC&&(this.sleepState===be.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new A),this.type!==be.DYNAMIC)return;this.sleepState===be.SLEEPING&&this.wakeUp();const i=t,n=vM;n.copy(e),n.scale(this.invMass,n),this.velocity.vadd(n,this.velocity);const s=xM;i.cross(e,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new A),this.type!==be.DYNAMIC)return;const i=yM,n=MM;this.vectorToWorldFrame(e,i),this.vectorToWorldFrame(t,n),this.applyImpulse(i,n)}updateMassProperties(){const e=SM;this.invMass=this.mass>0?1/this.mass:0;const t=this.inertia,i=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),kr.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!i?1/t.x:0,t.y>0&&!i?1/t.y:0,t.z>0&&!i?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){const i=new A;return e.vsub(this.position,i),this.angularVelocity.cross(i,t),this.velocity.vadd(t,t),t}integrate(e,t,i){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===be.DYNAMIC||this.type===be.KINEMATIC)||this.sleepState===be.SLEEPING)return;const n=this.velocity,s=this.angularVelocity,r=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*e;n.x+=a.x*f*u.x,n.y+=a.y*f*u.y,n.z+=a.z*f*u.z;const p=d.elements,_=this.angularFactor,m=l.x*_.x,g=l.y*_.y,v=l.z*_.z;s.x+=e*(p[0]*m+p[1]*g+p[2]*v),s.y+=e*(p[3]*m+p[4]*g+p[5]*v),s.z+=e*(p[6]*m+p[7]*g+p[8]*v),r.x+=n.x*e,r.y+=n.y*e,r.z+=n.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(i?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}}be.idCounter=0;be.COLLIDE_EVENT_NAME="collide";be.DYNAMIC=kc.DYNAMIC;be.STATIC=kc.STATIC;be.KINEMATIC=kc.KINEMATIC;be.AWAKE=Hc.AWAKE;be.SLEEPY=Hc.SLEEPY;be.SLEEPING=Hc.SLEEPING;be.wakeupEvent={type:"wakeup"};be.sleepyEvent={type:"sleepy"};be.sleepEvent={type:"sleep"};const hM=new A,uM=new Ut,dM=new wi,fM=new Gi,pM=new Gi;new Gi;const mM=new A,gM=new A,_M=new A,vM=new A,xM=new A,yM=new A,MM=new A,SM=new A;class Af{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,i){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&be.STATIC)!==0||e.sleepState===be.SLEEPING)&&((t.type&be.STATIC)!==0||t.sleepState===be.SLEEPING))}intersectionTest(e,t,i,n){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,i,n):this.doBoundingSphereBroadphase(e,t,i,n)}doBoundingSphereBroadphase(e,t,i,n){const s=bM;t.position.vsub(e.position,s);const r=(e.boundingRadius+t.boundingRadius)**2;s.lengthSquared()<r&&(i.push(e),n.push(t))}doBoundingBoxBroadphase(e,t,i,n){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(i.push(e),n.push(t))}makePairsUnique(e,t){const i=wM,n=EM,s=TM,r=e.length;for(let a=0;a!==r;a++)n[a]=e[a],s[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==r;a++){const l=n[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;i[h]=a,i.keys.push(h)}for(let a=0;a!==i.keys.length;a++){const l=i.keys.pop(),c=i[l];e.push(n[c]),t.push(s[c]),delete i[l]}}setWorld(e){}static boundingSphereCheck(e,t){const i=new A;e.position.vsub(t.position,i);const n=e.shapes[0],s=t.shapes[0];return Math.pow(n.boundingSphereRadius+s.boundingSphereRadius,2)>i.lengthSquared()}aabbQuery(e,t,i){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}}const bM=new A;new A;new Ut;new A;const wM={keys:[]},EM=[],TM=[];new A;new A;new A;class AM extends Af{constructor(){super()}collisionPairs(e,t,i){const n=e.bodies,s=n.length;let r,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)r=n[l],a=n[c],this.needBroadphaseCollision(r,a)&&this.intersectionTest(r,a,t,i)}aabbQuery(e,t,i){i===void 0&&(i=[]);for(let n=0;n<e.bodies.length;n++){const s=e.bodies[n];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(t)&&i.push(s)}return i}}class Hn{constructor(){this.rayFromWorld=new A,this.rayToWorld=new A,this.hitNormalWorld=new A,this.hitPointWorld=new A,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,i,n,s,r,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(i),this.hitPointWorld.copy(n),this.shape=s,this.body=r,this.distance=a}}let Rf,Cf,Pf,If,Lf,Df,Nf;const Vc={CLOSEST:1,ANY:2,ALL:4};Rf=Se.types.SPHERE;Cf=Se.types.PLANE;Pf=Se.types.BOX;If=Se.types.CYLINDER;Lf=Se.types.CONVEXPOLYHEDRON;Df=Se.types.HEIGHTFIELD;Nf=Se.types.TRIMESH;class Ft{get[Rf](){return this._intersectSphere}get[Cf](){return this._intersectPlane}get[Pf](){return this._intersectBox}get[If](){return this._intersectConvex}get[Lf](){return this._intersectConvex}get[Df](){return this._intersectHeightfield}get[Nf](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new A),t===void 0&&(t=new A),this.from=e.clone(),this.to=t.clone(),this.direction=new A,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=Ft.ANY,this.result=new Hn,this.hasHit=!1,this.callback=i=>{}}intersectWorld(e,t){return this.mode=t.mode||Ft.ANY,this.result=t.result||new Hn,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask!="undefined"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup!="undefined"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse!="undefined"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Gu),ol.length=0,e.broadphase.aabbQuery(e,Gu,ol),this.intersectBodies(ol),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());const i=this.checkCollisionResponse;if(i&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;const n=RM,s=CM;for(let r=0,a=e.shapes.length;r<a;r++){const l=e.shapes[r];if(!(i&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[r],s),e.quaternion.vmult(e.shapeOffsets[r],n),n.vadd(e.position,n),this.intersectShape(l,s,n,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let i=0,n=e.length;!this.result.shouldStop&&i<n;i++)this.intersectBody(e[i])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,i,n){const s=this.from;if(GM(s,this.direction,i)>e.boundingSphereRadius)return;const a=this[e.type];a&&a.call(this,e,t,i,n,e)}_intersectBox(e,t,i,n,s){return this._intersectConvex(e.convexPolyhedronRepresentation,t,i,n,s)}_intersectPlane(e,t,i,n,s){const r=this.from,a=this.to,l=this.direction,c=new A(0,0,1);t.vmult(c,c);const h=new A;r.vsub(i,h);const d=h.dot(c);a.vsub(i,h);const u=h.dot(c);if(d*u>0||r.distanceTo(a)<d)return;const f=c.dot(l);if(Math.abs(f)<this.precision)return;const p=new A,_=new A,m=new A;r.vsub(i,p);const g=-c.dot(p)/f;l.scale(g,_),r.vadd(_,m),this.reportIntersection(c,m,s,n,-1)}getAABB(e){const{lowerBound:t,upperBound:i}=e,n=this.to,s=this.from;t.x=Math.min(n.x,s.x),t.y=Math.min(n.y,s.y),t.z=Math.min(n.z,s.z),i.x=Math.max(n.x,s.x),i.y=Math.max(n.y,s.y),i.z=Math.max(n.z,s.z)}_intersectHeightfield(e,t,i,n,s){e.data,e.elementSize;const r=PM;r.from.copy(this.from),r.to.copy(this.to),st.pointToLocalFrame(i,t,r.from,r.from),st.pointToLocalFrame(i,t,r.to,r.to),r.updateDirection();const a=IM;let l,c,h,d;l=c=0,h=d=e.data.length-1;const u=new wi;r.getAABB(u),e.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(f,p,u),!!u.overlapsRay(r)){if(e.getConvexTrianglePillar(f,p,!1),st.pointToWorldFrame(i,t,e.pillarOffset,Uo),this._intersectConvex(e.pillarConvex,t,Uo,n,s,Wu),this.result.shouldStop)return;e.getConvexTrianglePillar(f,p,!0),st.pointToWorldFrame(i,t,e.pillarOffset,Uo),this._intersectConvex(e.pillarConvex,t,Uo,n,s,Wu)}}}_intersectSphere(e,t,i,n,s){const r=this.from,a=this.to,l=e.radius,c=(a.x-r.x)**2+(a.y-r.y)**2+(a.z-r.z)**2,h=2*((a.x-r.x)*(r.x-i.x)+(a.y-r.y)*(r.y-i.y)+(a.z-r.z)*(r.z-i.z)),d=(r.x-i.x)**2+(r.y-i.y)**2+(r.z-i.z)**2-l**2,u=h**2-4*c*d,f=LM,p=DM;if(!(u<0))if(u===0)r.lerp(a,u,f),f.vsub(i,p),p.normalize(),this.reportIntersection(p,f,s,n,-1);else{const _=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(_>=0&&_<=1&&(r.lerp(a,_,f),f.vsub(i,p),p.normalize(),this.reportIntersection(p,f,s,n,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(r.lerp(a,m,f),f.vsub(i,p),p.normalize(),this.reportIntersection(p,f,s,n,-1))}}_intersectConvex(e,t,i,n,s,r){const a=NM,l=Xu,c=r&&r.faceList||null,h=e.faces,d=e.vertices,u=e.faceNormals,f=this.direction,p=this.from,_=this.to,m=p.distanceTo(_),g=c?c.length:h.length,v=this.result;for(let M=0;!v.shouldStop&&M<g;M++){const y=c?c[M]:M,b=h[y],w=u[y],x=t,S=i;l.copy(d[b[0]]),x.vmult(l,l),l.vadd(S,l),l.vsub(p,l),x.vmult(w,a);const P=f.dot(a);if(Math.abs(P)<this.precision)continue;const T=a.dot(l)/P;if(!(T<0)){f.scale(T,mi),mi.vadd(p,mi),zi.copy(d[b[0]]),x.vmult(zi,zi),S.vadd(zi,zi);for(let I=1;!v.shouldStop&&I<b.length-1;I++){Zi.copy(d[b[I]]),ji.copy(d[b[I+1]]),x.vmult(Zi,Zi),x.vmult(ji,ji),S.vadd(Zi,Zi),S.vadd(ji,ji);const F=mi.distanceTo(p);!(Ft.pointInTriangle(mi,zi,Zi,ji)||Ft.pointInTriangle(mi,Zi,zi,ji))||F>m||this.reportIntersection(a,mi,s,n,y)}}}}_intersectTrimesh(e,t,i,n,s,r){const a=FM,l=HM,c=VM,h=Xu,d=UM,u=OM,f=BM,p=kM,_=zM,m=e.indices;e.vertices;const g=this.from,v=this.to,M=this.direction;c.position.copy(i),c.quaternion.copy(t),st.vectorToLocalFrame(i,t,M,d),st.pointToLocalFrame(i,t,g,u),st.pointToLocalFrame(i,t,v,f),f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,u.x*=e.scale.x,u.y*=e.scale.y,u.z*=e.scale.z,f.vsub(u,d),d.normalize();const y=u.distanceSquared(f);e.tree.rayQuery(this,c,l);for(let b=0,w=l.length;!this.result.shouldStop&&b!==w;b++){const x=l[b];e.getNormal(x,a),e.getVertex(m[x*3],zi),zi.vsub(u,h);const S=d.dot(a),P=a.dot(h)/S;if(P<0)continue;d.scale(P,mi),mi.vadd(u,mi),e.getVertex(m[x*3+1],Zi),e.getVertex(m[x*3+2],ji);const T=mi.distanceSquared(u);!(Ft.pointInTriangle(mi,Zi,zi,ji)||Ft.pointInTriangle(mi,zi,Zi,ji))||T>y||(st.vectorToWorldFrame(t,a,_),st.pointToWorldFrame(i,t,mi,p),this.reportIntersection(_,p,s,n,x))}l.length=0}reportIntersection(e,t,i,n,s){const r=this.from,a=this.to,l=r.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s!="undefined"?s:-1,this.mode){case Ft.ALL:this.hasHit=!0,c.set(r,a,e,t,i,n,l),c.hasHit=!0,this.callback(c);break;case Ft.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(r,a,e,t,i,n,l));break;case Ft.ANY:this.hasHit=!0,c.hasHit=!0,c.set(r,a,e,t,i,n,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,i,n){n.vsub(t,is),i.vsub(t,fr),e.vsub(t,al);const s=is.dot(is),r=is.dot(fr),a=is.dot(al),l=fr.dot(fr),c=fr.dot(al);let h,d;return(h=l*a-r*c)>=0&&(d=s*c-r*a)>=0&&h+d<s*l-r*r}}Ft.CLOSEST=Vc.CLOSEST;Ft.ANY=Vc.ANY;Ft.ALL=Vc.ALL;const Gu=new wi,ol=[],fr=new A,al=new A,RM=new A,CM=new Ut,mi=new A,zi=new A,Zi=new A,ji=new A;new A;new Hn;const Wu={faceList:[0]},Uo=new A,PM=new Ft,IM=[],LM=new A,DM=new A,NM=new A;new A;new A;const Xu=new A,FM=new A,UM=new A,OM=new A,BM=new A,zM=new A,kM=new A;new wi;const HM=[],VM=new st,is=new A,Oo=new A;function GM(o,e,t){t.vsub(o,is);const i=is.dot(e);return e.scale(i,Oo),Oo.vadd(o,Oo),t.distanceTo(Oo)}class Us extends Af{static checkBounds(e,t,i){let n,s;i===0?(n=e.position.x,s=t.position.x):i===1?(n=e.position.y,s=t.position.y):i===2&&(n=e.position.z,s=t.position.z);const r=e.boundingRadius,a=t.boundingRadius,l=n+r;return s-a<l}static insertionSortX(e){for(let t=1,i=e.length;t<i;t++){const n=e[t];let s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.x<=n.aabb.lowerBound.x);s--)e[s+1]=e[s];e[s+1]=n}return e}static insertionSortY(e){for(let t=1,i=e.length;t<i;t++){const n=e[t];let s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.y<=n.aabb.lowerBound.y);s--)e[s+1]=e[s];e[s+1]=n}return e}static insertionSortZ(e){for(let t=1,i=e.length;t<i;t++){const n=e[t];let s;for(s=t-1;s>=0&&!(e[s].aabb.lowerBound.z<=n.aabb.lowerBound.z);s--)e[s+1]=e[s];e[s+1]=n}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;const t=this.axisList;this._addBodyHandler=i=>{t.push(i.body)},this._removeBodyHandler=i=>{const n=t.indexOf(i.body);n!==-1&&t.splice(n,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,i){const n=this.axisList,s=n.length,r=this.axisIndex;let a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){const c=n[a];for(l=a+1;l<s;l++){const h=n[l];if(this.needBroadphaseCollision(c,h)){if(!Us.checkBounds(c,h,r))break;this.intersectionTest(c,h,t,i)}}}}sortList(){const e=this.axisList,t=this.axisIndex,i=e.length;for(let n=0;n!==i;n++){const s=e[n];s.aabbNeedsUpdate&&s.updateAABB()}t===0?Us.insertionSortX(e):t===1?Us.insertionSortY(e):t===2&&Us.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,i=0,n=0,s=0,r=0;const a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){const p=a[f],_=p.position.x;e+=_,t+=_*_;const m=p.position.y;i+=m,n+=m*m;const g=p.position.z;s+=g,r+=g*g}const h=t-e*e*c,d=n-i*i*c,u=r-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,i){i===void 0&&(i=[]),this.dirty&&(this.sortList(),this.dirty=!1);const n=this.axisIndex;let s="x";n===1&&(s="y"),n===2&&(s="z");const r=this.axisList;t.lowerBound[s],t.upperBound[s];for(let a=0;a<r.length;a++){const l=r[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&i.push(l)}return i}}class WM{static defaults(e,t){e===void 0&&(e={});for(let i in t)i in e||(e[i]=t[i]);return e}}class qu{constructor(){this.spatial=new A,this.rotational=new A}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}}class Wr{constructor(e,t,i,n){i===void 0&&(i=-1e6),n===void 0&&(n=1e6),this.id=Wr.idCounter++,this.minForce=i,this.maxForce=n,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new qu,this.jacobianElementB=new qu,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,i){const n=t,s=e,r=i;this.a=4/(r*(1+4*n)),this.b=4*n/(1+4*n),this.eps=4/(r*r*s*(1+4*n))}computeB(e,t,i){const n=this.computeGW(),s=this.computeGq(),r=this.computeGiMf();return-s*e-n*t-r*i}computeGq(){const e=this.jacobianElementA,t=this.jacobianElementB,i=this.bi,n=this.bj,s=i.position,r=n.position;return e.spatial.dot(s)+t.spatial.dot(r)}computeGW(){const e=this.jacobianElementA,t=this.jacobianElementB,i=this.bi,n=this.bj,s=i.velocity,r=n.velocity,a=i.angularVelocity,l=n.angularVelocity;return e.multiplyVectors(s,a)+t.multiplyVectors(r,l)}computeGWlambda(){const e=this.jacobianElementA,t=this.jacobianElementB,i=this.bi,n=this.bj,s=i.vlambda,r=n.vlambda,a=i.wlambda,l=n.wlambda;return e.multiplyVectors(s,a)+t.multiplyVectors(r,l)}computeGiMf(){const e=this.jacobianElementA,t=this.jacobianElementB,i=this.bi,n=this.bj,s=i.force,r=i.torque,a=n.force,l=n.torque,c=i.invMassSolve,h=n.invMassSolve;return s.scale(c,Yu),a.scale(h,Ku),i.invInertiaWorldSolve.vmult(r,$u),n.invInertiaWorldSolve.vmult(l,Zu),e.multiplyVectors(Yu,$u)+t.multiplyVectors(Ku,Zu)}computeGiMGt(){const e=this.jacobianElementA,t=this.jacobianElementB,i=this.bi,n=this.bj,s=i.invMassSolve,r=n.invMassSolve,a=i.invInertiaWorldSolve,l=n.invInertiaWorldSolve;let c=s+r;return a.vmult(e.rotational,Bo),c+=Bo.dot(e.rotational),l.vmult(t.rotational,Bo),c+=Bo.dot(t.rotational),c}addToWlambda(e){const t=this.jacobianElementA,i=this.jacobianElementB,n=this.bi,s=this.bj,r=XM;n.vlambda.addScaledVector(n.invMassSolve*e,t.spatial,n.vlambda),s.vlambda.addScaledVector(s.invMassSolve*e,i.spatial,s.vlambda),n.invInertiaWorldSolve.vmult(t.rotational,r),n.wlambda.addScaledVector(e,r,n.wlambda),s.invInertiaWorldSolve.vmult(i.rotational,r),s.wlambda.addScaledVector(e,r,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}}Wr.idCounter=0;const Yu=new A,Ku=new A,$u=new A,Zu=new A,Bo=new A,XM=new A;class qM extends Wr{constructor(e,t,i){i===void 0&&(i=1e6),super(e,t,0,i),this.restitution=0,this.ri=new A,this.rj=new A,this.ni=new A}computeB(e){const t=this.a,i=this.b,n=this.bi,s=this.bj,r=this.ri,a=this.rj,l=YM,c=KM,h=n.velocity,d=n.angularVelocity;n.force,n.torque;const u=s.velocity,f=s.angularVelocity;s.force,s.torque;const p=$M,_=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;r.cross(g,l),a.cross(g,c),g.negate(_.spatial),l.negate(_.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(s.position),p.vadd(a,p),p.vsub(n.position,p),p.vsub(r,p);const v=g.dot(p),M=this.restitution+1,y=M*u.dot(g)-M*h.dot(g)+f.dot(c)-d.dot(l),b=this.computeGiMf();return-v*t-y*i-e*b}getImpactVelocityAlongNormal(){const e=ZM,t=jM,i=JM,n=QM,s=eS;return this.bi.position.vadd(this.ri,i),this.bj.position.vadd(this.rj,n),this.bi.getVelocityAtWorldPoint(i,e),this.bj.getVelocityAtWorldPoint(n,t),e.vsub(t,s),this.ni.dot(s)}}const YM=new A,KM=new A,$M=new A,ZM=new A,jM=new A,JM=new A,QM=new A,eS=new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;class ju extends Wr{constructor(e,t,i){super(e,t,-i,i),this.ri=new A,this.rj=new A,this.t=new A}computeB(e){this.a;const t=this.b;this.bi,this.bj;const i=this.ri,n=this.rj,s=tS,r=iS,a=this.t;i.cross(a,s),n.cross(a,r);const l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(r);const h=this.computeGW(),d=this.computeGiMf();return-h*t-e*d}}const tS=new A,iS=new A;class Xr{constructor(e,t,i){i=WM.defaults(i,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=Xr.idCounter++,this.materials=[e,t],this.friction=i.friction,this.restitution=i.restitution,this.contactEquationStiffness=i.contactEquationStiffness,this.contactEquationRelaxation=i.contactEquationRelaxation,this.frictionEquationStiffness=i.frictionEquationStiffness,this.frictionEquationRelaxation=i.frictionEquationRelaxation}}Xr.idCounter=0;class qs{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=qs.idCounter++,this.friction=typeof e.friction!="undefined"?e.friction:-1,this.restitution=typeof e.restitution!="undefined"?e.restitution:-1}}qs.idCounter=0;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new Ft;new A;new A;new A;new A(1,0,0),new A(0,1,0),new A(0,0,1);new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;class nS extends Se{constructor(e){if(super({type:Se.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new A);const i=2*e*this.radius*this.radius/5;return t.x=i,t.y=i,t.z=i,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,i,n){const s=this.radius,r=["x","y","z"];for(let a=0;a<r.length;a++){const l=r[a];i[l]=e[l]-s,n[l]=e[l]+s}}}new A;new A;new A;new A;new A;new A;new A;new A;new A;class sS extends Hs{constructor(e,t,i,n){if(e===void 0&&(e=1),t===void 0&&(t=1),i===void 0&&(i=1),n===void 0&&(n=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");const s=n,r=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;r.push(new A(-t*u(0),-i*.5,t*d(0))),c.push(0),r.push(new A(-e*u(0),i*.5,e*d(0))),h.push(1);for(let p=0;p<s;p++){const _=2*Math.PI/s*(p+1),m=2*Math.PI/s*(p+.5);p<s-1?(r.push(new A(-t*u(_),-i*.5,t*d(_))),c.push(2*p+2),r.push(new A(-e*u(_),i*.5,e*d(_))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(s%2===1||p<s/2)&&a.push(new A(-u(m),0,d(m)))}l.push(c),a.push(new A(0,1,0));const f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:r,faces:l,axes:a}),this.type=Se.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=i,this.numSegments=n}}class rS extends Se{constructor(){super({type:Se.types.PLANE}),this.worldNormal=new A,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(e){const t=this.worldNormal;t.set(0,0,1),e.vmult(t,t),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(e,t){return t===void 0&&(t=new A),t}volume(){return Number.MAX_VALUE}calculateWorldAABB(e,t,i,n){fn.set(0,0,1),t.vmult(fn,fn);const s=Number.MAX_VALUE;i.set(-s,-s,-s),n.set(s,s,s),fn.x===1?n.x=e.x:fn.x===-1&&(i.x=e.x),fn.y===1?n.y=e.y:fn.y===-1&&(i.y=e.y),fn.z===1?n.z=e.z:fn.z===-1&&(i.z=e.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}}const fn=new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new A;new wi;new A;new wi;new A;new A;new A;new A;new A;new A;new A;new wi;new A;new st;new wi;class oS{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){const t=this.equations,i=t.indexOf(e);i!==-1&&t.splice(i,1)}removeAllEquations(){this.equations.length=0}}class aS extends oS{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let i=0;const n=this.iterations,s=this.tolerance*this.tolerance,r=this.equations,a=r.length,l=t.bodies,c=l.length,h=e;let d,u,f,p,_,m;if(a!==0)for(let y=0;y!==c;y++)l[y].updateSolveMassProperties();const g=cS,v=hS,M=lS;g.length=a,v.length=a,M.length=a;for(let y=0;y!==a;y++){const b=r[y];M[y]=0,v[y]=b.computeB(h),g[y]=1/b.computeC()}if(a!==0){for(let w=0;w!==c;w++){const x=l[w],S=x.vlambda,P=x.wlambda;S.set(0,0,0),P.set(0,0,0)}for(i=0;i!==n;i++){p=0;for(let w=0;w!==a;w++){const x=r[w];d=v[w],u=g[w],m=M[w],_=x.computeGWlambda(),f=u*(d-_-x.eps*m),m+f<x.minForce?f=x.minForce-m:m+f>x.maxForce&&(f=x.maxForce-m),M[w]+=f,p+=f>0?f:-f,x.addToWlambda(f)}if(p*p<s)break}for(let w=0;w!==c;w++){const x=l[w],S=x.velocity,P=x.angularVelocity;x.vlambda.vmul(x.linearFactor,x.vlambda),S.vadd(x.vlambda,S),x.wlambda.vmul(x.angularFactor,x.wlambda),P.vadd(x.wlambda,P)}let y=r.length;const b=1/h;for(;y--;)r[y].multiplier=M[y]*b}return i}}const lS=[],cS=[],hS=[];class uS{constructor(){this.objects=[],this.type=Object}release(){const e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){const t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}}class dS extends uS{constructor(){super(...arguments),this.type=A}constructObject(){return new A}}const xt={sphereSphere:Se.types.SPHERE,spherePlane:Se.types.SPHERE|Se.types.PLANE,boxBox:Se.types.BOX|Se.types.BOX,sphereBox:Se.types.SPHERE|Se.types.BOX,planeBox:Se.types.PLANE|Se.types.BOX,convexConvex:Se.types.CONVEXPOLYHEDRON,sphereConvex:Se.types.SPHERE|Se.types.CONVEXPOLYHEDRON,planeConvex:Se.types.PLANE|Se.types.CONVEXPOLYHEDRON,boxConvex:Se.types.BOX|Se.types.CONVEXPOLYHEDRON,sphereHeightfield:Se.types.SPHERE|Se.types.HEIGHTFIELD,boxHeightfield:Se.types.BOX|Se.types.HEIGHTFIELD,convexHeightfield:Se.types.CONVEXPOLYHEDRON|Se.types.HEIGHTFIELD,sphereParticle:Se.types.PARTICLE|Se.types.SPHERE,planeParticle:Se.types.PLANE|Se.types.PARTICLE,boxParticle:Se.types.BOX|Se.types.PARTICLE,convexParticle:Se.types.PARTICLE|Se.types.CONVEXPOLYHEDRON,cylinderCylinder:Se.types.CYLINDER,sphereCylinder:Se.types.SPHERE|Se.types.CYLINDER,planeCylinder:Se.types.PLANE|Se.types.CYLINDER,boxCylinder:Se.types.BOX|Se.types.CYLINDER,convexCylinder:Se.types.CONVEXPOLYHEDRON|Se.types.CYLINDER,heightfieldCylinder:Se.types.HEIGHTFIELD|Se.types.CYLINDER,particleCylinder:Se.types.PARTICLE|Se.types.CYLINDER,sphereTrimesh:Se.types.SPHERE|Se.types.TRIMESH,planeTrimesh:Se.types.PLANE|Se.types.TRIMESH};class fS{get[xt.sphereSphere](){return this.sphereSphere}get[xt.spherePlane](){return this.spherePlane}get[xt.boxBox](){return this.boxBox}get[xt.sphereBox](){return this.sphereBox}get[xt.planeBox](){return this.planeBox}get[xt.convexConvex](){return this.convexConvex}get[xt.sphereConvex](){return this.sphereConvex}get[xt.planeConvex](){return this.planeConvex}get[xt.boxConvex](){return this.boxConvex}get[xt.sphereHeightfield](){return this.sphereHeightfield}get[xt.boxHeightfield](){return this.boxHeightfield}get[xt.convexHeightfield](){return this.convexHeightfield}get[xt.sphereParticle](){return this.sphereParticle}get[xt.planeParticle](){return this.planeParticle}get[xt.boxParticle](){return this.boxParticle}get[xt.convexParticle](){return this.convexParticle}get[xt.cylinderCylinder](){return this.convexConvex}get[xt.sphereCylinder](){return this.sphereConvex}get[xt.planeCylinder](){return this.planeConvex}get[xt.boxCylinder](){return this.boxConvex}get[xt.convexCylinder](){return this.convexConvex}get[xt.heightfieldCylinder](){return this.heightfieldCylinder}get[xt.particleCylinder](){return this.particleCylinder}get[xt.sphereTrimesh](){return this.sphereTrimesh}get[xt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new dS,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,i,n,s,r){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new qM(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&i.collisionResponse&&n.collisionResponse;const l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);const c=i.material||e.material,h=n.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||i,a.sj=r||n,a}createFrictionEquationsFromContact(e,t){const i=e.bi,n=e.bj,s=e.si,r=e.sj,a=this.world,l=this.currentContactMaterial;let c=l.friction;const h=s.material||i.material,d=r.material||n.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){const u=c*(a.frictionGravity||a.gravity).length();let f=i.invMass+n.invMass;f>0&&(f=1/f);const p=this.frictionEquationPool,_=p.length?p.pop():new ju(i,n,u*f),m=p.length?p.pop():new ju(i,n,u*f);return _.bi=m.bi=i,_.bj=m.bj=n,_.minForce=m.minForce=-u*f,_.maxForce=m.maxForce=u*f,_.ri.copy(e.ri),_.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(_.t,m.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=m.enabled=e.enabled,t.push(_,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;const i=this.frictionResult[this.frictionResult.length-2],n=this.frictionResult[this.frictionResult.length-1];es.setZero(),Ts.setZero(),As.setZero();const s=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==s?(es.vadd(t.ni,es),Ts.vadd(t.ri,Ts),As.vadd(t.rj,As)):(es.vsub(t.ni,es),Ts.vadd(t.rj,Ts),As.vadd(t.ri,As));const r=1/e;Ts.scale(r,i.ri),As.scale(r,i.rj),n.ri.copy(i.ri),n.rj.copy(i.rj),es.normalize(),es.tangents(i.t,n.t)}getContacts(e,t,i,n,s,r,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=n,this.frictionResult=r;const l=gS,c=_S,h=pS,d=mS;for(let u=0,f=e.length;u!==f;u++){const p=e[u],_=t[u];let m=null;p.material&&_.material&&(m=i.getContactMaterial(p.material,_.material)||null);const g=p.type&be.KINEMATIC&&_.type&be.STATIC||p.type&be.STATIC&&_.type&be.KINEMATIC||p.type&be.KINEMATIC&&_.type&be.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);const M=p.shapes[v];for(let y=0;y<_.shapes.length;y++){_.quaternion.mult(_.shapeOrientations[y],c),_.quaternion.vmult(_.shapeOffsets[y],d),d.vadd(_.position,d);const b=_.shapes[y];if(!(M.collisionFilterMask&b.collisionFilterGroup&&b.collisionFilterMask&M.collisionFilterGroup)||h.distanceTo(d)>M.boundingSphereRadius+b.boundingSphereRadius)continue;let w=null;M.material&&b.material&&(w=i.getContactMaterial(M.material,b.material)||null),this.currentContactMaterial=w||m||i.defaultContactMaterial;const x=M.type|b.type,S=this[x];if(S){let P=!1;M.type<b.type?P=S.call(this,M,b,h,d,l,c,p,_,M,b,g):P=S.call(this,b,M,d,h,c,l,_,p,M,b,g),P&&g&&(i.shapeOverlapKeeper.set(M.id,b.id),i.bodyOverlapKeeper.set(p.id,_.id))}}}}}sphereSphere(e,t,i,n,s,r,a,l,c,h,d){if(d)return i.distanceSquared(n)<(e.radius+t.radius)**2;const u=this.createContactEquation(a,l,e,t,c,h);n.vsub(i,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(e.radius,u.ri),u.rj.scale(-t.radius,u.rj),u.ri.vadd(i,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(n,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(e,t,i,n,s,r,a,l,c,h,d){const u=this.createContactEquation(a,l,e,t,c,h);if(u.ni.set(0,0,1),r.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(e.radius,u.ri),i.vsub(n,zo),u.ni.scale(u.ni.dot(zo),Ju),zo.vsub(Ju,u.rj),-zo.dot(u.ni)<=e.radius){if(d)return!0;const f=u.ri,p=u.rj;f.vadd(i,f),f.vsub(a.position,f),p.vadd(n,p),p.vsub(l.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(e,t,i,n,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,i,n,s,r,a,l,e,t,d)}sphereBox(e,t,i,n,s,r,a,l,c,h,d){const u=this.v3pool,f=GS;i.vsub(n,ko),t.getSideNormals(f,r);const p=e.radius;let _=!1;const m=XS,g=qS,v=YS;let M=null,y=0,b=0,w=0,x=null;for(let U=0,B=f.length;U!==B&&_===!1;U++){const G=kS;G.copy(f[U]);const k=G.length();G.normalize();const Y=ko.dot(G);if(Y<k+p&&Y>0){const Q=HS,ee=VS;Q.copy(f[(U+1)%3]),ee.copy(f[(U+2)%3]);const Ee=Q.length(),$=ee.length();Q.normalize(),ee.normalize();const ue=ko.dot(Q),ye=ko.dot(ee);if(ue<Ee&&ue>-Ee&&ye<$&&ye>-$){const Ae=Math.abs(Y-k-p);if((x===null||Ae<x)&&(x=Ae,b=ue,w=ye,M=k,m.copy(G),g.copy(Q),v.copy(ee),y++,d))return!0}}}if(y){_=!0;const U=this.createContactEquation(a,l,e,t,c,h);m.scale(-p,U.ri),U.ni.copy(m),U.ni.negate(U.ni),m.scale(M,m),g.scale(b,g),m.vadd(g,m),v.scale(w,v),m.vadd(v,U.rj),U.ri.vadd(i,U.ri),U.ri.vsub(a.position,U.ri),U.rj.vadd(n,U.rj),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}let S=u.get();const P=WS;for(let U=0;U!==2&&!_;U++)for(let B=0;B!==2&&!_;B++)for(let G=0;G!==2&&!_;G++)if(S.set(0,0,0),U?S.vadd(f[0],S):S.vsub(f[0],S),B?S.vadd(f[1],S):S.vsub(f[1],S),G?S.vadd(f[2],S):S.vsub(f[2],S),n.vadd(S,P),P.vsub(i,P),P.lengthSquared()<p*p){if(d)return!0;_=!0;const k=this.createContactEquation(a,l,e,t,c,h);k.ri.copy(P),k.ri.normalize(),k.ni.copy(k.ri),k.ri.scale(p,k.ri),k.rj.copy(S),k.ri.vadd(i,k.ri),k.ri.vsub(a.position,k.ri),k.rj.vadd(n,k.rj),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}u.release(S),S=null;const T=u.get(),I=u.get(),F=u.get(),L=u.get(),C=u.get(),N=f.length;for(let U=0;U!==N&&!_;U++)for(let B=0;B!==N&&!_;B++)if(U%3!==B%3){f[B].cross(f[U],T),T.normalize(),f[U].vadd(f[B],I),F.copy(i),F.vsub(I,F),F.vsub(n,F);const G=F.dot(T);T.scale(G,L);let k=0;for(;k===U%3||k===B%3;)k++;C.copy(i),C.vsub(L,C),C.vsub(I,C),C.vsub(n,C);const Y=Math.abs(G),Q=C.length();if(Y<f[k].length()&&Q<p){if(d)return!0;_=!0;const ee=this.createContactEquation(a,l,e,t,c,h);I.vadd(L,ee.rj),ee.rj.copy(ee.rj),C.negate(ee.ni),ee.ni.normalize(),ee.ri.copy(ee.rj),ee.ri.vadd(n,ee.ri),ee.ri.vsub(i,ee.ri),ee.ri.normalize(),ee.ri.scale(p,ee.ri),ee.ri.vadd(i,ee.ri),ee.ri.vsub(a.position,ee.ri),ee.rj.vadd(n,ee.rj),ee.rj.vsub(l.position,ee.rj),this.result.push(ee),this.createFrictionEquationsFromContact(ee,this.frictionResult)}}u.release(T,I,F,L,C)}planeBox(e,t,i,n,s,r,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,i,n,s,r,a,l,e,t,d)}convexConvex(e,t,i,n,s,r,a,l,c,h,d,u,f){const p=lb;if(!(i.distanceTo(n)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,i,s,n,r,p,u,f)){const _=[],m=cb;e.clipAgainstHull(i,s,t,n,r,p,-100,100,_);let g=0;for(let v=0;v!==_.length;v++){if(d)return!0;const M=this.createContactEquation(a,l,e,t,c,h),y=M.ri,b=M.rj;p.negate(M.ni),_[v].normal.negate(m),m.scale(_[v].depth,m),_[v].point.vadd(m,y),b.copy(_[v].point),y.vsub(i,y),b.vsub(n,b),y.vadd(i,y),y.vsub(a.position,y),b.vadd(n,b),b.vsub(l.position,b),this.result.push(M),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(M,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,i,n,s,r,a,l,c,h,d){const u=this.v3pool;i.vsub(n,KS);const f=t.faceNormals,p=t.faces,_=t.vertices,m=e.radius;let g=!1;for(let v=0;v!==_.length;v++){const M=_[v],y=JS;r.vmult(M,y),n.vadd(y,y);const b=jS;if(y.vsub(i,b),b.lengthSquared()<m*m){if(d)return!0;g=!0;const w=this.createContactEquation(a,l,e,t,c,h);w.ri.copy(b),w.ri.normalize(),w.ni.copy(w.ri),w.ri.scale(m,w.ri),y.vsub(n,w.rj),w.ri.vadd(i,w.ri),w.ri.vsub(a.position,w.ri),w.rj.vadd(n,w.rj),w.rj.vsub(l.position,w.rj),this.result.push(w),this.createFrictionEquationsFromContact(w,this.frictionResult);return}}for(let v=0,M=p.length;v!==M&&g===!1;v++){const y=f[v],b=p[v],w=QS;r.vmult(y,w);const x=eb;r.vmult(_[b[0]],x),x.vadd(n,x);const S=tb;w.scale(-m,S),i.vadd(S,S);const P=ib;S.vsub(x,P);const T=P.dot(w),I=nb;if(i.vsub(x,I),T<0&&I.dot(w)>0){const F=[];for(let L=0,C=b.length;L!==C;L++){const N=u.get();r.vmult(_[b[L]],N),n.vadd(N,N),F.push(N)}if(zS(F,w,i)){if(d)return!0;g=!0;const L=this.createContactEquation(a,l,e,t,c,h);w.scale(-m,L.ri),w.negate(L.ni);const C=u.get();w.scale(-T,C);const N=u.get();w.scale(-m,N),i.vsub(n,L.rj),L.rj.vadd(N,L.rj),L.rj.vadd(C,L.rj),L.rj.vadd(n,L.rj),L.rj.vsub(l.position,L.rj),L.ri.vadd(i,L.ri),L.ri.vsub(a.position,L.ri),u.release(C),u.release(N),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult);for(let U=0,B=F.length;U!==B;U++)u.release(F[U]);return}else for(let L=0;L!==b.length;L++){const C=u.get(),N=u.get();r.vmult(_[b[(L+1)%b.length]],C),r.vmult(_[b[(L+2)%b.length]],N),n.vadd(C,C),n.vadd(N,N);const U=$S;N.vsub(C,U);const B=ZS;U.unit(B);const G=u.get(),k=u.get();i.vsub(C,k);const Y=k.dot(B);B.scale(Y,G),G.vadd(C,G);const Q=u.get();if(G.vsub(i,Q),Y>0&&Y*Y<U.lengthSquared()&&Q.lengthSquared()<m*m){if(d)return!0;const ee=this.createContactEquation(a,l,e,t,c,h);G.vsub(n,ee.rj),G.vsub(i,ee.ni),ee.ni.normalize(),ee.ni.scale(m,ee.ri),ee.rj.vadd(n,ee.rj),ee.rj.vsub(l.position,ee.rj),ee.ri.vadd(i,ee.ri),ee.ri.vsub(a.position,ee.ri),this.result.push(ee),this.createFrictionEquationsFromContact(ee,this.frictionResult);for(let Ee=0,$=F.length;Ee!==$;Ee++)u.release(F[Ee]);u.release(C),u.release(N),u.release(G),u.release(Q),u.release(k);return}u.release(C),u.release(N),u.release(G),u.release(Q),u.release(k)}for(let L=0,C=F.length;L!==C;L++)u.release(F[L])}}}planeConvex(e,t,i,n,s,r,a,l,c,h,d){const u=sb,f=rb;f.set(0,0,1),s.vmult(f,f);let p=0;const _=ob;for(let m=0;m!==t.vertices.length;m++)if(u.copy(t.vertices[m]),r.vmult(u,u),n.vadd(u,u),u.vsub(i,_),f.dot(_)<=0){if(d)return!0;const v=this.createContactEquation(a,l,e,t,c,h),M=ab;f.scale(f.dot(_),M),u.vsub(M,M),M.vsub(i,v.ri),v.ni.copy(f),u.vsub(n,v.rj),v.ri.vadd(i,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(n,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,i,n,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,i,n,s,r,a,l,e,t,d)}sphereHeightfield(e,t,i,n,s,r,a,l,c,h,d){const u=t.data,f=e.radius,p=t.elementSize,_=Mb,m=yb;st.pointToLocalFrame(n,r,i,m);let g=Math.floor((m.x-f)/p)-1,v=Math.ceil((m.x+f)/p)+1,M=Math.floor((m.y-f)/p)-1,y=Math.ceil((m.y+f)/p)+1;if(v<0||y<0||g>u.length||M>u[0].length)return;g<0&&(g=0),v<0&&(v=0),M<0&&(M=0),y<0&&(y=0),g>=u.length&&(g=u.length-1),v>=u.length&&(v=u.length-1),y>=u[0].length&&(y=u[0].length-1),M>=u[0].length&&(M=u[0].length-1);const b=[];t.getRectMinMax(g,M,v,y,b);const w=b[0],x=b[1];if(m.z-f>x||m.z+f<w)return;const S=this.result;for(let P=g;P<v;P++)for(let T=M;T<y;T++){const I=S.length;let F=!1;if(t.getConvexTrianglePillar(P,T,!1),st.pointToWorldFrame(n,r,t.pillarOffset,_),i.distanceTo(_)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(F=this.sphereConvex(e,t.pillarConvex,i,_,s,r,a,l,e,t,d)),d&&F||(t.getConvexTrianglePillar(P,T,!0),st.pointToWorldFrame(n,r,t.pillarOffset,_),i.distanceTo(_)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(F=this.sphereConvex(e,t.pillarConvex,i,_,s,r,a,l,e,t,d)),d&&F))return!0;if(S.length-I>2)return}}boxHeightfield(e,t,i,n,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,i,n,s,r,a,l,e,t,d)}convexHeightfield(e,t,i,n,s,r,a,l,c,h,d){const u=t.data,f=t.elementSize,p=e.boundingSphereRadius,_=vb,m=xb,g=_b;st.pointToLocalFrame(n,r,i,g);let v=Math.floor((g.x-p)/f)-1,M=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,b=Math.ceil((g.y+p)/f)+1;if(M<0||b<0||v>u.length||y>u[0].length)return;v<0&&(v=0),M<0&&(M=0),y<0&&(y=0),b<0&&(b=0),v>=u.length&&(v=u.length-1),M>=u.length&&(M=u.length-1),b>=u[0].length&&(b=u[0].length-1),y>=u[0].length&&(y=u[0].length-1);const w=[];t.getRectMinMax(v,y,M,b,w);const x=w[0],S=w[1];if(!(g.z-p>S||g.z+p<x))for(let P=v;P<M;P++)for(let T=y;T<b;T++){let I=!1;if(t.getConvexTrianglePillar(P,T,!1),st.pointToWorldFrame(n,r,t.pillarOffset,_),i.distanceTo(_)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(I=this.convexConvex(e,t.pillarConvex,i,_,s,r,a,l,null,null,d,m,null)),d&&I||(t.getConvexTrianglePillar(P,T,!0),st.pointToWorldFrame(n,r,t.pillarOffset,_),i.distanceTo(_)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(I=this.convexConvex(e,t.pillarConvex,i,_,s,r,a,l,null,null,d,m,null)),d&&I))return!0}}sphereParticle(e,t,i,n,s,r,a,l,c,h,d){const u=fb;if(u.set(0,0,1),n.vsub(i,u),u.lengthSquared()<=e.radius*e.radius){if(d)return!0;const p=this.createContactEquation(l,a,t,e,c,h);u.normalize(),p.rj.copy(u),p.rj.scale(e.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(e,t,i,n,s,r,a,l,c,h,d){const u=hb;u.set(0,0,1),a.quaternion.vmult(u,u);const f=ub;if(n.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;const _=this.createContactEquation(l,a,t,e,c,h);_.ni.copy(u),_.ni.negate(_.ni),_.ri.set(0,0,0);const m=db;u.scale(u.dot(n),m),n.vsub(m,m),_.rj.copy(m),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(e,t,i,n,s,r,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,i,n,s,r,a,l,e,t,d)}convexParticle(e,t,i,n,s,r,a,l,c,h,d){let u=-1;const f=mb,p=gb;let _=null;const m=pb;if(m.copy(n),m.vsub(i,m),s.conjugate(Qu),Qu.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(i,s),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(s);for(let g=0,v=e.faces.length;g!==v;g++){const M=[e.worldVertices[e.faces[g][0]]],y=e.worldFaceNormals[g];n.vsub(M[0],ed);const b=-y.dot(ed);if(_===null||Math.abs(b)<Math.abs(_)){if(d)return!0;_=b,u=g,f.copy(y)}}if(u!==-1){const g=this.createContactEquation(l,a,t,e,c,h);f.scale(_,p),p.vadd(n,p),p.vsub(i,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);const v=g.ri,M=g.rj;v.vadd(n,v),v.vsub(l.position,v),M.vadd(i,M),M.vsub(a.position,M),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,i,n,s,r,a,l,c,h,d){return this.convexHeightfield(t,e,n,i,r,s,l,a,c,h,d)}particleCylinder(e,t,i,n,s,r,a,l,c,h,d){return this.convexParticle(t,e,n,i,r,s,l,a,c,h,d)}sphereTrimesh(e,t,i,n,s,r,a,l,c,h,d){const u=ES,f=TS,p=AS,_=RS,m=CS,g=PS,v=NS,M=wS,y=SS,b=FS;st.pointToLocalFrame(n,r,i,m);const w=e.radius;v.lowerBound.set(m.x-w,m.y-w,m.z-w),v.upperBound.set(m.x+w,m.y+w,m.z+w),t.getTrianglesInAABB(v,b);const x=bS,S=e.radius*e.radius;for(let L=0;L<b.length;L++)for(let C=0;C<3;C++)if(t.getVertex(t.indices[b[L]*3+C],x),x.vsub(m,y),y.lengthSquared()<=S){if(M.copy(x),st.pointToWorldFrame(n,r,M,x),x.vsub(i,y),d)return!0;let N=this.createContactEquation(a,l,e,t,c,h);N.ni.copy(y),N.ni.normalize(),N.ri.copy(N.ni),N.ri.scale(e.radius,N.ri),N.ri.vadd(i,N.ri),N.ri.vsub(a.position,N.ri),N.rj.copy(x),N.rj.vsub(l.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}for(let L=0;L<b.length;L++)for(let C=0;C<3;C++){t.getVertex(t.indices[b[L]*3+C],u),t.getVertex(t.indices[b[L]*3+(C+1)%3],f),f.vsub(u,p),m.vsub(f,g);const N=g.dot(p);m.vsub(u,g);let U=g.dot(p);if(U>0&&N<0&&(m.vsub(u,g),_.copy(p),_.normalize(),U=g.dot(_),_.scale(U,g),g.vadd(u,g),g.distanceTo(m)<e.radius)){if(d)return!0;const G=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,G.ni),G.ni.normalize(),G.ni.scale(e.radius,G.ri),G.ri.vadd(i,G.ri),G.ri.vsub(a.position,G.ri),st.pointToWorldFrame(n,r,g,g),g.vsub(l.position,G.rj),st.vectorToWorldFrame(r,G.ni,G.ni),st.vectorToWorldFrame(r,G.ri,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}const P=IS,T=LS,I=DS,F=MS;for(let L=0,C=b.length;L!==C;L++){t.getTriangleVertices(b[L],P,T,I),t.getNormal(b[L],F),m.vsub(P,g);let N=g.dot(F);if(F.scale(N,g),m.vsub(g,g),N=g.distanceTo(m),Ft.pointInTriangle(g,P,T,I)&&N<e.radius){if(d)return!0;let U=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,U.ni),U.ni.normalize(),U.ni.scale(e.radius,U.ri),U.ri.vadd(i,U.ri),U.ri.vsub(a.position,U.ri),st.pointToWorldFrame(n,r,g,g),g.vsub(l.position,U.rj),st.vectorToWorldFrame(r,U.ni,U.ni),st.vectorToWorldFrame(r,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}b.length=0}planeTrimesh(e,t,i,n,s,r,a,l,c,h,d){const u=new A,f=vS;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<t.vertices.length/3;p++){t.getVertex(p,u);const _=new A;_.copy(u),st.pointToWorldFrame(n,r,_,u);const m=xS;if(u.vsub(i,m),f.dot(m)<=0){if(d)return!0;const v=this.createContactEquation(a,l,e,t,c,h);v.ni.copy(f);const M=yS;f.scale(m.dot(f),M),u.vsub(M,M),v.ri.copy(M),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}}const es=new A,Ts=new A,As=new A,pS=new A,mS=new A,gS=new Ut,_S=new Ut,vS=new A,xS=new A,yS=new A,MS=new A,SS=new A;new A;const bS=new A,wS=new A,ES=new A,TS=new A,AS=new A,RS=new A,CS=new A,PS=new A,IS=new A,LS=new A,DS=new A,NS=new wi,FS=[],zo=new A,Ju=new A,US=new A,OS=new A,BS=new A;function zS(o,e,t){let i=null;const n=o.length;for(let s=0;s!==n;s++){const r=o[s],a=US;o[(s+1)%n].vsub(r,a);const l=OS;a.cross(e,l);const c=BS;t.vsub(r,c);const h=l.dot(c);if(i===null||h>0&&i===!0||h<=0&&i===!1){i===null&&(i=h>0);continue}else return!1}return!0}const ko=new A,kS=new A,HS=new A,VS=new A,GS=[new A,new A,new A,new A,new A,new A],WS=new A,XS=new A,qS=new A,YS=new A,KS=new A,$S=new A,ZS=new A,jS=new A,JS=new A,QS=new A,eb=new A,tb=new A,ib=new A,nb=new A;new A;new A;const sb=new A,rb=new A,ob=new A,ab=new A,lb=new A,cb=new A,hb=new A,ub=new A,db=new A,fb=new A,Qu=new Ut,pb=new A;new A;const mb=new A,ed=new A,gb=new A,_b=new A,vb=new A,xb=[0],yb=new A,Mb=new A;class td{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){const i=t;t=e,e=i}return e<<16|t}set(e,t){const i=this.getKey(e,t),n=this.current;let s=0;for(;i>n[s];)s++;if(i!==n[s]){for(let r=n.length-1;r>=s;r--)n[r+1]=n[r];n[s]=i}}tick(){const e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){const i=this.current,n=this.previous,s=i.length,r=n.length;let a=0;for(let l=0;l<s;l++){let c=!1;const h=i[l];for(;h>n[a];)a++;c=h===n[a],c||id(e,h)}a=0;for(let l=0;l<r;l++){let c=!1;const h=n[l];for(;h>i[a];)a++;c=i[a]===h,c||id(t,h)}}}function id(o,e){o.push((e&4294901760)>>16,e&65535)}const ll=(o,e)=>o<e?`${o}-${e}`:`${e}-${o}`;class Sb{constructor(){this.data={keys:[]}}get(e,t){const i=ll(e,t);return this.data[i]}set(e,t,i){const n=ll(e,t);this.get(e,t)||this.data.keys.push(n),this.data[n]=i}delete(e,t){const i=ll(e,t),n=this.data.keys.indexOf(i);n!==-1&&this.data.keys.splice(n,1),delete this.data[i]}reset(){const e=this.data,t=e.keys;for(;t.length>0;){const i=t.pop();delete e[i]}}}class bb extends Tf{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new A,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new A,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new AM,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new aS,this.constraints=[],this.narrowphase=new fS(this),this.collisionMatrix=new Hu,this.collisionMatrixPrevious=new Hu,this.bodyOverlapKeeper=new td,this.shapeOverlapKeeper=new td,this.contactmaterials=[],this.contactMaterialTable=new Sb,this.defaultMaterial=new qs("default"),this.defaultContactMaterial=new Xr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){const e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){const t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,i){i instanceof Hn?this.raycastClosest(e,t,{skipBackfaces:!0},i):this.raycastAll(e,t,{skipBackfaces:!0},i)}raycastAll(e,t,i,n){return i===void 0&&(i={}),i.mode=Ft.ALL,i.from=e,i.to=t,i.callback=n,cl.intersectWorld(this,i)}raycastAny(e,t,i,n){return i===void 0&&(i={}),i.mode=Ft.ANY,i.from=e,i.to=t,i.result=n,cl.intersectWorld(this,i)}raycastClosest(e,t,i,n){return i===void 0&&(i={}),i.mode=Ft.CLOSEST,i.from=e,i.to=t,i.result=n,cl.intersectWorld(this,i)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof be&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;const t=this.bodies.length-1,i=this.bodies,n=i.indexOf(e);if(n!==-1){i.splice(n,1);for(let s=0;s!==i.length;s++)i[s].index=s;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){const t=this.bodies;for(let i=0;i<t.length;i++){const n=t[i].shapes;for(let s=0;s<n.length;s++){const r=n[s];if(r.id===e)return r}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){const t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);const i=Bt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{const n=i-this.lastCallTime;this.step(e,n,t)}this.lastCallTime=i}step(e,t,i){if(i===void 0&&(i=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;const n=Bt.now();let s=0;for(;this.accumulator>=e&&s<i&&(this.internalStep(e),this.accumulator-=e,s++,!(Bt.now()-n>e*1e3)););this.accumulator=this.accumulator%e;const r=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){const l=this.bodies[a];l.previousPosition.lerp(l.position,r,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,r,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;const t=this.contacts,i=Rb,n=Cb,s=this.bodies.length,r=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=be.DYNAMIC;let u=-1/0;const f=this.constraints,p=Ab;l.length();const _=l.x,m=l.y,g=l.z;let v=0;for(c&&(u=Bt.now()),v=0;v!==s;v++){const L=r[v];if(L.type===d){const C=L.force,N=L.mass;C.x+=N*_,C.y+=N*m,C.z+=N*g}}for(let L=0,C=this.subsystems.length;L!==C;L++)this.subsystems[L].update();c&&(u=Bt.now()),i.length=0,n.length=0,this.broadphase.collisionPairs(this,i,n),c&&(h.broadphase=Bt.now()-u);let M=f.length;for(v=0;v!==M;v++){const L=f[v];if(!L.collideConnected)for(let C=i.length-1;C>=0;C-=1)(L.bodyA===i[C]&&L.bodyB===n[C]||L.bodyB===i[C]&&L.bodyA===n[C])&&(i.splice(C,1),n.splice(C,1))}this.collisionMatrixTick(),c&&(u=Bt.now());const y=Tb,b=t.length;for(v=0;v!==b;v++)y.push(t[v]);t.length=0;const w=this.frictionEquations.length;for(v=0;v!==w;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(i,n,this,t,y,this.frictionEquations,p),c&&(h.narrowphase=Bt.now()-u),c&&(u=Bt.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);const x=t.length;for(let L=0;L!==x;L++){const C=t[L],N=C.bi,U=C.bj,B=C.si,G=C.sj;let k;if(N.material&&U.material?k=this.getContactMaterial(N.material,U.material)||this.defaultContactMaterial:k=this.defaultContactMaterial,k.friction,N.material&&U.material&&(N.material.friction>=0&&U.material.friction>=0&&N.material.friction*U.material.friction,N.material.restitution>=0&&U.material.restitution>=0&&(C.restitution=N.material.restitution*U.material.restitution)),a.addEquation(C),N.allowSleep&&N.type===be.DYNAMIC&&N.sleepState===be.SLEEPING&&U.sleepState===be.AWAKE&&U.type!==be.STATIC){const Y=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),Q=U.sleepSpeedLimit**2;Y>=Q*2&&(N.wakeUpAfterNarrowphase=!0)}if(U.allowSleep&&U.type===be.DYNAMIC&&U.sleepState===be.SLEEPING&&N.sleepState===be.AWAKE&&N.type!==be.STATIC){const Y=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),Q=N.sleepSpeedLimit**2;Y>=Q*2&&(U.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(N,U,!0),this.collisionMatrixPrevious.get(N,U)||(pr.body=U,pr.contact=C,N.dispatchEvent(pr),pr.body=N,U.dispatchEvent(pr)),this.bodyOverlapKeeper.set(N.id,U.id),this.shapeOverlapKeeper.set(B.id,G.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Bt.now()-u,u=Bt.now()),v=0;v!==s;v++){const L=r[v];L.wakeUpAfterNarrowphase&&(L.wakeUp(),L.wakeUpAfterNarrowphase=!1)}for(M=f.length,v=0;v!==M;v++){const L=f[v];L.update();for(let C=0,N=L.equations.length;C!==N;C++){const U=L.equations[C];a.addEquation(U)}}a.solve(e,this),c&&(h.solve=Bt.now()-u),a.removeAllEquations();const S=Math.pow;for(v=0;v!==s;v++){const L=r[v];if(L.type&d){const C=S(1-L.linearDamping,e),N=L.velocity;N.scale(C,N);const U=L.angularVelocity;if(U){const B=S(1-L.angularDamping,e);U.scale(B,U)}}}this.dispatchEvent(Eb),c&&(u=Bt.now());const T=this.stepnumber%(this.quatNormalizeSkip+1)===0,I=this.quatNormalizeFast;for(v=0;v!==s;v++)r[v].integrate(e,T,I);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Bt.now()-u),this.stepnumber+=1,this.dispatchEvent(wb);let F=!0;if(this.allowSleep)for(F=!1,v=0;v!==s;v++){const L=r[v];L.sleepTick(this.time),L.sleepState!==be.SLEEPING&&(F=!0)}this.hasActiveBodies=F}emitContactEvents(){const e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(pn,mn),e){for(let s=0,r=pn.length;s<r;s+=2)mr.bodyA=this.getBodyById(pn[s]),mr.bodyB=this.getBodyById(pn[s+1]),this.dispatchEvent(mr);mr.bodyA=mr.bodyB=null}if(t){for(let s=0,r=mn.length;s<r;s+=2)gr.bodyA=this.getBodyById(mn[s]),gr.bodyB=this.getBodyById(mn[s+1]),this.dispatchEvent(gr);gr.bodyA=gr.bodyB=null}pn.length=mn.length=0;const i=this.hasAnyEventListener("beginShapeContact"),n=this.hasAnyEventListener("endShapeContact");if((i||n)&&this.shapeOverlapKeeper.getDiff(pn,mn),i){for(let s=0,r=pn.length;s<r;s+=2){const a=this.getShapeById(pn[s]),l=this.getShapeById(pn[s+1]);gn.shapeA=a,gn.shapeB=l,a&&(gn.bodyA=a.body),l&&(gn.bodyB=l.body),this.dispatchEvent(gn)}gn.bodyA=gn.bodyB=gn.shapeA=gn.shapeB=null}if(n){for(let s=0,r=mn.length;s<r;s+=2){const a=this.getShapeById(mn[s]),l=this.getShapeById(mn[s+1]);_n.shapeA=a,_n.shapeB=l,a&&(_n.bodyA=a.body),l&&(_n.bodyB=l.body),this.dispatchEvent(_n)}_n.bodyA=_n.bodyB=_n.shapeA=_n.shapeB=null}}clearForces(){const e=this.bodies,t=e.length;for(let i=0;i!==t;i++){const n=e[i];n.force,n.torque,n.force.set(0,0,0),n.torque.set(0,0,0)}}}new wi;const cl=new Ft,Bt=globalThis.performance||{};if(!Bt.now){let o=Date.now();Bt.timing&&Bt.timing.navigationStart&&(o=Bt.timing.navigationStart),Bt.now=()=>Date.now()-o}new A;const wb={type:"postStep"},Eb={type:"preStep"},pr={type:be.COLLIDE_EVENT_NAME,body:null,contact:null},Tb=[],Ab=[],Rb=[],Cb=[],pn=[],mn=[],mr={type:"beginContact",bodyA:null,bodyB:null},gr={type:"endContact",bodyA:null,bodyB:null},gn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},_n={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};class Pb{constructor(){const e=new bb({gravity:new A(0,-19.6,0),allowSleep:!0});e.broadphase=new Us(e),e.solver.iterations=12,e.solver.tolerance=.001,e.defaultContactMaterial.friction=.06,e.defaultContactMaterial.restitution=0,this.world=e,this.playerMaterial=new qs("player"),this.levelMaterial=new qs("level"),e.addContactMaterial(new Xr(this.playerMaterial,this.levelMaterial,{friction:0,restitution:0,contactEquationStiffness:1e8})),this.accumulator=0,this.fixedStep=1/60,this.maxSubSteps=4,this.staticBodies=[],this._ray=new Hn}addStaticBox(e,t="static",{inflate:i=0}={}){const n=e.getSize(new O),s=e.getCenter(new O);if(n.x<.02||n.y<.02||n.z<.02)return null;const r=new kr(new A(n.x/2+i,n.y/2+i,n.z/2+i)),a=new be({mass:0,shape:r,material:this.levelMaterial,collisionFilterGroup:1,collisionFilterMask:3});return a.position.set(s.x,s.y,s.z),a.updateAABB(),a.aabbNeedsUpdate=!0,a.userData={name:t},this.world.addBody(a),this.staticBodies.push(a),a}addGroundPlane(e=200){const t=new be({mass:0,shape:new rS,material:this.levelMaterial});return t.quaternion.setFromEuler(-Math.PI/2,0,0),t.userData={name:"ground"},this.world.addBody(t),this.staticBodies.push(t),this.groundBody=t,t}raycastDownHit(e,t=1.2){const i=new Hn,n=new A(e.x,e.y,e.z),s=new A(e.x,e.y-t,e.z);return this.world.raycastClosest(n,s,{skipBackfaces:!1,collisionFilterGroup:1,collisionFilterMask:1},i),i.hasHit?i.hitPointWorld.y:null}raycastDown(e,t=1.2){const i=new Hn,n=new A(e.x,e.y,e.z),s=new A(e.x,e.y-t,e.z);return this.world.raycastClosest(n,s,{skipBackfaces:!1,collisionFilterGroup:1,collisionFilterMask:1},i),i.hasHit}raycast(e,t,i=200,{mask:n=1}={}){var l,c,h;const s=new Hn,r=new A(e.x,e.y,e.z),a=new A(e.x+t.x*i,e.y+t.y*i,e.z+t.z*i);return this.world.raycastClosest(r,a,{skipBackfaces:!0,collisionFilterGroup:1,collisionFilterMask:n},s),s.hasHit?{hit:!0,point:new O(s.hitPointWorld.x,s.hitPointWorld.y,s.hitPointWorld.z),normal:new O(s.hitNormalWorld.x,s.hitNormalWorld.y,s.hitNormalWorld.z),distance:s.distance,body:s.body,name:(h=(c=(l=s.body)==null?void 0:l.userData)==null?void 0:c.name)!=null?h:"unknown"}:{hit:!1}}addCharacterBody({radius:e=.42,height:t=1.2,mass:i=72,position:n=[0,1,0]}={}){const s=new sS(e,e,t,10),r=new be({mass:i,shape:s,material:this.playerMaterial,fixedRotation:!0,linearDamping:.28,allowSleep:!1,collisionFilterGroup:2,collisionFilterMask:1});return r.position.set(...n),r.updateAABB(),r.aabbNeedsUpdate=!0,r.userData={name:"enemy"},this.world.addBody(r),r}addDynamicBox({halfExtents:e=[.09,.09,.09],mass:t=.6,position:i=[0,1,0],velocity:n=[0,0,0],name:s="debris"}={}){const r=new be({mass:t,shape:new kr(new A(...e)),material:this.levelMaterial,position:new A(...i),velocity:new A(...n),angularVelocity:new A(Math.random()*6-3,Math.random()*6-3,Math.random()*6-3)});return r.userData={name:s},this.world.addBody(r),r}removeBody(e){if(!e)return;this.world.removeBody(e);const t=this.staticBodies.indexOf(e);t>=0&&this.staticBodies.splice(t,1)}raycastAny(e,t,i=200,n){return this.raycast(e,t,i,n)}step(e){this.world.step(this.fixedStep,e,this.maxSubSteps)}}const Rs=new bi(0,0,0,"YXZ"),Cs=new O,Ib={type:"change"},Lb={type:"lock"},Db={type:"unlock"},nd=.002,sd=Math.PI/2;class Nb extends ng{constructor(e,t=null){super(e,t),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=Fb.bind(this),this._onPointerlockChange=Ub.bind(this),this._onPointerlockError=Ob.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(e){super.connect(e),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(e){if(this.enabled===!1)return;const t=this.object;Cs.setFromMatrixColumn(t.matrix,0),Cs.crossVectors(t.up,Cs),t.position.addScaledVector(Cs,e)}moveRight(e){if(this.enabled===!1)return;const t=this.object;Cs.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector(Cs,e)}lock(e=!1){this.domElement.requestPointerLock({unadjustedMovement:e})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function Fb(o){if(this.enabled===!1||this.isLocked===!1)return;const e=this.object;Rs.setFromQuaternion(e.quaternion),Rs.y-=o.movementX*nd*this.pointerSpeed,Rs.x-=o.movementY*nd*this.pointerSpeed,Rs.x=Math.max(sd-this.maxPolarAngle,Math.min(sd-this.minPolarAngle,Rs.x)),e.quaternion.setFromEuler(Rs),this.dispatchEvent(Ib)}function Ub(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(Lb),this.isLocked=!0):(this.dispatchEvent(Db),this.isLocked=!1)}function Ob(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const ss=(o,e,t)=>Math.min(t,Math.max(e,o)),Bb=(o,e,t)=>o+(e-o)*t,Ai=(o,e,t,i)=>Bb(o,e,1-Math.exp(-t*i)),ki=new bi(0,0,0,"YXZ");class zb{constructor(e,t,i,n,s={}){var r;this.camera=e,this.canvas=t,this.physics=i,this.input=n,this.enabled=!0,this.touchMode=(r=s.touchMode)!=null?r:!1,this.controls=new Nb(e,t),this.controls.pointerSpeed=ve.camera.sensitivity,this.controls.minPolarAngle=Math.PI*.1,this.controls.maxPolarAngle=Math.PI*.9,this.touchMode&&this.controls.disconnect(),this.eyeHeight=ve.camera.eyeHeight,this.pitch=0,e.rotation.set(0,0,0,"YXZ"),this.bobTime=0,this.bobOffset=0,this.landDip=0,this.recoil={pitch:0,yaw:0,kick:0},this.grounded=!1,this._wasGrounded=!0,this._lastGroundedAt=-1e9,this._tmpVec=new O,this._forward=new O,this._createBody(),this._bindLockEvents()}_createBody(){const e=ve.player,t=new be({mass:78,shape:new nS(e.radius),material:this.physics.playerMaterial,linearDamping:0,fixedRotation:!0,allowSleep:!1});t.position.set(0,e.radius+.02,16),t.updateMassProperties(),this.physics.world.addBody(t),this.body=t}_bindLockEvents(){this._onLock=()=>{},this._onUnlock=()=>{},this.controls.addEventListener("lock",this._onLock),this.controls.addEventListener("unlock",this._onUnlock)}requestLock(){this.isGameplayStarted=!0,!this.touchMode&&this.controls.lock()}get isLocked(){return this.touchMode?this.isGameplayStarted===!0:this.controls.isLocked}get active(){return this.touchMode?!!this.isGameplayStarted:this.controls.isLocked}get position(){return this.body.position}addRecoil(e,t=0){this.recoil.pitch+=e,this.recoil.yaw+=t,this.recoil.kick=1}applyLookDelta(e,t){ki.setFromQuaternion(this.camera.quaternion),ki.y-=e*.55,ki.x-=t*.55;const i=Math.PI*.5-.08;ki.x=ss(ki.x,-i,i),this.camera.quaternion.setFromEuler(ki)}update(e){var g;if(!this.enabled)return;const t=ve.player,i=this.body,n=this.input,s=this.active;if(this.touchMode){const v=n.consumeLookDelta();(v.x||v.y)&&this.applyLookDelta(v.x,v.y)}const r=s?n.moveAxis:{x:0,z:0},a=n.sprinting?t.sprintSpeed:t.walkSpeed;this._forward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this._forward.y=0,this._forward.normalize();const l=-this._forward.z,c=this._forward.x;let h=this._forward.x*r.z+l*r.x,d=this._forward.z*r.z+c*r.x;const u=Math.hypot(h,d);u>1&&(h/=u,d/=u),h*=a,d*=a;const f=this.grounded?t.accel:t.accel*.25,p=1-Math.exp(-f*e*.11);if(i.velocity.x+=(h-i.velocity.x)*p,i.velocity.z+=(d-i.velocity.z)*p,r.x===0&&r.z===0&&this.grounded){const v=Math.exp(-12*e);i.velocity.x*=v,i.velocity.z*=v}const _=s&&n.consumePressed("Space");this._framesSinceGrounded=this.grounded?0:((g=this._framesSinceGrounded)!=null?g:99)+1;const m=this.grounded||this._framesSinceGrounded<=8&&Math.abs(i.velocity.y)<2.5;if(_&&m&&(i.velocity.y=t.jumpVelocity,this.grounded=!1,this._lastGroundedAt=-1e9),s&&this.grounded&&(r.x!==0||r.z!==0)){const v=i.velocity.x,M=i.velocity.z,y=Math.hypot(v,M);if(y>.4){const b=v/y,w=M/y,x=i.position.y-t.radius,S=i.position.x+b*t.stepForward,P=i.position.z+w*t.stepForward,T=this.physics.raycastDownHit(new O(S,x+t.stepHeight+.25,P),t.stepHeight+.5);if(T!==null){const I=T-x;I>.04&&I<=t.stepHeight&&(i.position.y=T+t.radius+.02,i.velocity.y<0&&(i.velocity.y=0))}}}this.grounded=this.physics.raycastDown(new O(i.position.x,i.position.y,i.position.z),t.radius+.18),this.grounded&&!this._wasGrounded&&(this.landDip=ss(Math.abs(i.velocity.y)*.01,0,.14)),this.grounded&&(this._lastGroundedAt=performance.now()),this._wasGrounded=this.grounded,i.position.y<-8&&this.respawn()}updateCamera(e){const t=this.body,i=this.camera,n=Math.hypot(t.velocity.x,t.velocity.z),s=n>.6&&this.grounded;s&&(this.bobTime+=e*ve.camera.bob.frequency*(n/4.6));const r=ve.camera.bob.amplitude*ss(n/6,0,1.2);this.bobOffset=Ai(this.bobOffset,s?Math.sin(this.bobTime)*r:0,12,e),this.landDip=Ai(this.landDip,0,7,e),this.recoil.pitch=Ai(this.recoil.pitch,0,14,e),this.recoil.yaw=Ai(this.recoil.yaw,0,14,e),this.recoil.kick=Ai(this.recoil.kick,0,12,e),i.position.set(t.position.x,t.position.y+this.eyeHeight-ve.player.radius+this.bobOffset-this.landDip,t.position.z),i.rotation.z=Ai(i.rotation.z,s?Math.cos(this.bobTime*.5)*.006:0,9,e),(Math.abs(this.recoil.pitch)>1e-4||Math.abs(this.recoil.yaw)>1e-4)&&(ki.setFromQuaternion(i.quaternion),ki.x=ss(ki.x+this.recoil.pitch*.78,-1.4,1.4),ki.y+=this.recoil.yaw*.78,i.quaternion.setFromEuler(ki))}respawn(){this.body.position.set(0,1.2,16),this.body.velocity.setZero()}}class kb{constructor(e=window){this.keys=new Set,this.justPressed=new Set,this.mouse={dx:0,dy:0,left:!1,right:!1},this.virtual={moveX:0,moveZ:0,lookX:0,lookY:0,sprint:!1,fire:!1,jump:!1},this._jumpQueuedAt=0,this._jumpBufferFrames=0,this.JUMP_BUFFER_FRAMES=12,this._dom=e,this._onKeyDown=t=>{const i=t.code;this.keys.has(i)||this.justPressed.add(i),this.keys.add(i),["Space","ArrowUp","ArrowDown"].includes(i)&&t.preventDefault()},this._onKeyUp=t=>this.keys.delete(t.code),this._onMouseMove=t=>{this.mouse.dx+=t.movementX||0,this.mouse.dy+=t.movementY||0},this._onMouseDown=t=>{t.button===0&&(this.mouse.left=!0,this.justPressed.add("Mouse0")),t.button===2&&(this.mouse.right=!0)},this._onMouseUp=t=>{t.button===0&&(this.mouse.left=!1),t.button===2&&(this.mouse.right=!1)},this._onBlur=()=>{this.keys.clear(),this.mouse.left=!1,this.mouse.right=!1,this.resetVirtual()},this._dom.addEventListener("keydown",this._onKeyDown),this._dom.addEventListener("keyup",this._onKeyUp),document.addEventListener("mousemove",this._onMouseMove),document.addEventListener("mousedown",this._onMouseDown),document.addEventListener("mouseup",this._onMouseUp),document.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("blur",this._onBlur)}setVirtualMove(e,t){this.virtual.moveX=e,this.virtual.moveZ=t}addLook(e,t){this.virtual.lookX+=e,this.virtual.lookY+=t}setVirtualButton(e,t){if(e==="jump"){t&&!this.virtual.jump&&(this._jumpQueuedAt=performance.now(),this._jumpBufferFrames=this.JUMP_BUFFER_FRAMES),this.virtual.jump=t;return}if(e==="fire"){t&&!this.virtual.fire&&this.justPressed.add("Mouse0"),this.virtual.fire=t;return}if(e==="sprint"){this.virtual.sprint=t;return}}resetVirtual(){this.virtual.moveX=0,this.virtual.moveZ=0,this.virtual.lookX=0,this.virtual.lookY=0,this.virtual.sprint=!1,this.virtual.fire=!1,this.virtual.jump=!1}isDown(e){return this.keys.has(e)}consumePressed(e){return e==="Space"&&this._jumpBufferFrames>0?(this._jumpBufferFrames=0,this._jumpQueuedAt=0,!0):this.justPressed.has(e)?(this.justPressed.delete(e),!0):!1}consumeLookDelta(){const e={x:this.virtual.lookX,y:this.virtual.lookY};return this.virtual.lookX=0,this.virtual.lookY=0,e}get moveAxis(){const e=(this.isDown("KeyD")?1:0)-(this.isDown("KeyA")?1:0),t=(this.isDown("KeyW")?1:0)-(this.isDown("KeyS")?1:0);return e!==0||t!==0?{x:e,z:t}:{x:this.virtual.moveX,z:this.virtual.moveZ}}get sprinting(){return this.isDown("ShiftLeft")||this.isDown("ShiftRight")||this.virtual.sprint}get firing(){return this.mouse.left||this.virtual.fire}endFrame(){this._jumpBufferFrames>0&&(this._jumpBufferFrames-=1),this.justPressed.clear(),this.mouse.dx=0,this.mouse.dy=0}dispose(){this._dom.removeEventListener("keydown",this._onKeyDown),this._dom.removeEventListener("keyup",this._onKeyUp),document.removeEventListener("mousemove",this._onMouseMove),document.removeEventListener("mousedown",this._onMouseDown),document.removeEventListener("mouseup",this._onMouseUp)}}class Hb{constructor(e,t={}){var i,n;this.input=e,this.root=document.getElementById("touch-ui"),this.enabled=(i=t.enabled)!=null?i:Gc(),this.lookSensitivity=(n=t.lookSensitivity)!=null?n:2.4,this.moveTouchId=null,this.lookTouchId=null,this.joyOrigin={x:0,y:0},this.joyVector={x:0,y:0},this.lookSmooth={x:0,y:0},this.root&&(this.knob=this.root.querySelector("#joy-knob"),this.stick=this.root.querySelector("#joy-base"),this.btnSprint=this.root.querySelector('[data-btn="sprint"]'),this.onFire=null,this.root.classList.toggle("hidden",!this.enabled),this.enabled&&this._bind())}_bind(){const e=document.getElementById("touch-zones"),t=e!=null?e:window,i=a=>{var l;return!!(a&&((l=a.closest)!=null&&l.call(a,"#touch-buttons, #btn-pause")))},n=a=>{for(const l of a.changedTouches){if(i(l.target)||i(a.target))continue;const c=l.clientX,h=l.clientY;c<window.innerWidth*.42&&this.moveTouchId===null?(this.moveTouchId=l.identifier,this.joyOrigin={x:c,y:h},this._placeStick(c,h),this.root.classList.add("joy-active")):this.lookTouchId===null&&(this.lookTouchId=l.identifier,this.lookStart={x:c,y:h,time:performance.now()})}a.preventDefault()},s=a=>{for(const l of a.changedTouches)if(!(i(l.target)||i(a.target))){if(l.identifier===this.moveTouchId)this._updateStick(l.clientX,l.clientY);else if(l.identifier===this.lookTouchId){const c=(l.clientX-this.lookStart.x)*this.lookSensitivity*.0032,h=(l.clientY-this.lookStart.y)*this.lookSensitivity*.0032;this.lookStart.x=l.clientX,this.lookStart.y=l.clientY,this.lookSmooth.x+=c,this.lookSmooth.y+=h}}a.preventDefault()},r=a=>{for(const l of a.changedTouches)l.identifier===this.moveTouchId&&(this.moveTouchId=null,this.input.setVirtualMove(0,0),this.root.classList.remove("joy-active"),this._placeStick(window.innerWidth*.18,window.innerHeight-110)),l.identifier===this.lookTouchId&&(this.lookTouchId=null)};t.addEventListener("touchstart",n,{passive:!1}),t.addEventListener("touchmove",s,{passive:!1}),t.addEventListener("touchend",r,{passive:!1}),t.addEventListener("touchcancel",r,{passive:!1}),this.root.querySelectorAll("[data-btn]").forEach(a=>{const l=a.dataset.btn,c=g=>{var v,M;g.preventDefault(),g.stopPropagation(),a.classList.add("pressed"),l==="sprint"?(this.sprintToggled=!this.sprintToggled,this.input.setVirtualButton("sprint",this.sprintToggled),(v=this.btnSprint)==null||v.classList.toggle("active",this.sprintToggled)):(this.input.setVirtualButton(l,!0),l==="fire"&&((M=this.onFire)==null||M.call(this)))},h=g=>{g.preventDefault(),a.classList.remove("pressed"),l!=="sprint"&&this.input.setVirtualButton(l,!1)};let d=null,u=0,f=0;const p=g=>{var M;const v=(M=g.changedTouches)==null?void 0:M[0];v&&(d=v.identifier,u=v.clientX,f=v.clientY),c(g)},_=g=>{d=null,h(g)},m=g=>{var b;if(g.preventDefault(),g.stopPropagation(),l!=="fire")return;const v=(b=[...g.changedTouches].find(w=>w.identifier===d))!=null?b:g.changedTouches[0];if(!v)return;const M=(v.clientX-u)*this.lookSensitivity*.0032,y=(v.clientY-f)*this.lookSensitivity*.0032;u=v.clientX,f=v.clientY,this.lookSmooth.x+=M,this.lookSmooth.y+=y};a.addEventListener("touchstart",p,{passive:!1}),a.addEventListener("touchmove",m,{passive:!1}),a.addEventListener("touchend",_,{passive:!1}),a.addEventListener("touchcancel",_,{passive:!1})})}_placeStick(e,t){this.stick&&(this.stick.style.left=`${e}px`,this.stick.style.top=`${t}px`,this.knob&&(this.knob.style.transform="translate(-50%, -50%)"))}_updateStick(e,t){let n=e-this.joyOrigin.x,s=t-this.joyOrigin.y;const r=Math.hypot(n,s);r>62&&(n=n/r*62,s=s/r*62),this.knob&&(this.knob.style.transform=`translate(calc(-50% + ${n}px), calc(-50% + ${s}px))`);const a=n/62,l=s/62,c=.14,h=Math.hypot(a,l);if(h<c){this.input.setVirtualMove(0,0);return}const d=Math.min(1,(h-c)/(1-c))/h;this.input.setVirtualMove(a*d,-l*d)}update(e){this.enabled&&(this.lookSmooth.x!==0||this.lookSmooth.y!==0)&&(this.input.addLook(this.lookSmooth.x,this.lookSmooth.y),this.lookSmooth.x=0,this.lookSmooth.y=0)}setVisible(e){var t;(t=this.root)==null||t.classList.toggle("hidden",!(e&&this.enabled))}resetSprint(){var e;this.sprintToggled=!1,this.input.setVirtualButton("sprint",!1),(e=this.btnSprint)==null||e.classList.remove("active")}}function Gc(){return"ontouchstart"in window||navigator.maxTouchPoints>0}const gi=ve.viewmodel;class Vb{constructor({assets:e,scene:t,camera:i,quality:n}){this.assets=e,this.scene=t,this.camera=i,this.quality=n,this.visible=!0,this.ready=!1,this.rig=new Jt,this.rig.name="WeaponRig",this.mount=new Jt,this.mount.name="WeaponMount",this.rig.add(this.mount),this.camera.add(this.rig),this.scene.add(this.camera),this.muzzle=new gt,this.muzzle.name="Muzzle",this.mount.add(this.muzzle),this.bobTime=0,this.bobAmount=0,this.sway=new we,this.kickZ=0,this.kickRot=0,this.adsAmount=0,this.reloadT=-1,this.reloadDur=1.65,this._targetAds=0,this._setupLights()}_setupLights(){this.lights=[];for(const e of gi.lights){let t;e.type==="hemi"?t=new nf(e.sky,e.ground,e.intensity):(t=new Uc(e.color,e.intensity),t.position.set(...e.pos)),this.lights.push(t),this.scene.add(t)}}attachEnvironment(e){e&&(this.scene.environment=e,this.scene.environmentIntensity=ve.lighting.environmentIntensity*.85,this.scene.traverse(t=>{var i;t.isMesh&&((i=t.material)!=null&&i.isMeshStandardMaterial)&&(t.material.envMapIntensity=.85,t.material.needsUpdate=!0)}))}async load(e,t={}){var v;const i=(v=t.targetLength)!=null?v:.66,n=await this.assets.model(e),s=n.scene;s.updateMatrixWorld(!0);const a=new kt().setFromObject(s).getSize(new O),l=Math.max(a.x,a.z),c=a.x>a.z?Math.PI/2:0,h=new Jt;s.rotation.y=c,h.add(s);const d=i/l;h.scale.setScalar(d),h.updateMatrixWorld(!0),h.updateMatrixWorld(!0);const u=new kt().setFromObject(h);h.position.set(-(u.min.x+u.max.x)*.5,-(u.min.y+u.max.y)*.5,-u.max.z),h.updateMatrixWorld(!0);const f=new kt().setFromObject(h),p=f.getSize(new O);this.bboxLocal=f.clone();let _=!1,m=0;h.traverse(M=>{if(!M.isMesh)return;m+=1,M.castShadow=!1,M.receiveShadow=!1,M.frustumCulled=!1;const y=Array.isArray(M.material)?M.material:[M.material];for(const b of y)b&&(b.isMeshStandardMaterial||(b.needsUpdate=!0),(b.map||b.normalMap)&&(_=!0),b.envMapIntensity=.85,t.metalnessBoost!==void 0&&(b.metalness=t.metalnessBoost))}),this.model=h,this.mount.add(h),this.modelPath=e,this.muzzle.position.set(0,p.y*.18,-p.z),this.aimLocal=new O(0,0,-1),this.muzzleLength=p.z,this.meta={path:e,raw:{x:a.x,y:a.y,z:a.z},scale:d,final:{x:p.x,y:p.y,z:p.z},meshCount:m,textured:_,animations:n.animations.length,muzzleLocal:this.muzzle.position.clone()};const g=M=>M.toFixed(3);return console.log(`%c[Weapon] ${e.split("/").pop()} 原始 ${g(a.x)}×${g(a.y)}×${g(a.z)} m → 缩放 ×${d.toFixed(2)} → 最终 ${g(p.z)} m(长) ×${g(p.x)} m(宽) ×${g(p.y)} m(高) | 网格 ${m} | 贴图 ${_?"有":"无(纯色 PBR)"} | 动画 ${n.animations.length}`,"color:#ff8a2b"),_||console.warn('[Weapon] 模型没有 baseColor/normal 贴图，仅靠 glTF 内嵌的 baseColorFactor 纯色 PBR。这是 Quaternius 低多边形资产的正常形态，不是"默认灰色材质兜底"。'),this.ready=!0,this.meta}reload(e=1.65){this.reloadDur=e,this.reloadT=0}setAiming(e){this._targetAds=e?1:0}kick(){this.kickZ=gi.kick.z,this.kickRot=gi.kick.rot}update(e,t={}){var y,b,w,x;if(!this.ready)return;const i=(y=t.speed)!=null?y:0,n=ss(i/ve.player.walkSpeed,0,1.4);this.bobAmount=Ai(this.bobAmount,n,8,e),n>.04&&t.grounded!==!1&&(this.bobTime+=e*(7.2+n*3.4));const s=Math.sin(this.bobTime)*gi.bob.x*this.bobAmount,r=(Math.sin(this.bobTime*2)*.5+.5-.5)*gi.bob.y*this.bobAmount*2,a=Math.sin(this.bobTime)*gi.bob.roll*this.bobAmount,l=(b=t.lookDelta)!=null?b:{x:0,y:0};this.sway.x=Ai(this.sway.x,ss(-l.x*gi.sway,-.06,.06),9,e),this.sway.y=Ai(this.sway.y,ss(-l.y*gi.sway,-.05,.05),9,e),this.kickZ=Ai(this.kickZ,0,gi.kick.recover,e),this.kickRot=Ai(this.kickRot,0,gi.kick.recover,e),this.adsAmount=Ai(this.adsAmount,this._targetAds,10,e);let c=0,h=0,d=0;if(this.reloadT>=0)if(this.reloadT+=e/this.reloadDur,this.reloadT>=1)this.reloadT=-1;else{const S=this.reloadT,P=Math.sin(Math.min(S/.85,1)*Math.PI),T=Math.exp(-Math.pow((S-.58)/.07,2));c=P*.15+T*.03,h=P*.5,d=P*.38-T*.12}const u=(w=this.hipOverride)!=null&&w.pos?this.hipOverride:gi.hip,f=gi.ads,p=u.pos[0]+(f.pos[0]-u.pos[0])*this.adsAmount,_=u.pos[1]+(f.pos[1]-u.pos[1])*this.adsAmount,m=u.pos[2]+(f.pos[2]-u.pos[2])*this.adsAmount,g=u.rot[0]+(f.rot[0]-u.rot[0])*this.adsAmount,v=u.rot[1]+(f.rot[1]-u.rot[1])*this.adsAmount,M=u.rot[2]+(f.rot[2]-u.rot[2])*this.adsAmount;if(this.rig.position.set(p+s+this.sway.x,_+r+this.sway.y-c,m+this.kickZ),this.rig.rotation.set(g-this.kickRot+r*1.6+d,v+this.sway.x*1.5,M+a+this.sway.y*1.2+h),this.rig.scale.setScalar(1+this.adsAmount*.06),this.orbit){const{az:S=0,el:P=.2,dist:T=1.2}=this.orbit,I=this.bboxLocal.getCenter(new O);this.camera.position.set(Math.sin(S)*Math.cos(P)*T,Math.sin(P)*T,Math.cos(S)*Math.cos(P)*T),this.camera.lookAt(I);return}this.camera.quaternion.copy((x=t.cameraQuaternion)!=null?x:this.camera.quaternion),this.camera.position.set(0,0,0)}probePose(e=gi.hip.pos,t=gi.hip.rot){const i=this.bboxLocal.clone(),n=new ai(this.camera.fov,this.camera.aspect,.01,5);n.position.set(0,0,0),n.rotation.set(t[0],t[1],t[2]),n.updateMatrixWorld(!0),n.updateProjectionMatrix();const s=[];for(const h of[i.min.x,i.max.x])for(const d of[i.min.y,i.max.y])for(const u of[i.min.z,i.max.z]){const f=new O(h,d,u).add(new O(...e));f.project(n),s.push(f)}const r=s.map(h=>h.x),a=s.map(h=>h.y),l=s.map(h=>h.z),c=h=>+h.toFixed(3);return{ndcX:[c(Math.min(...r)),c(Math.max(...r))],ndcY:[c(Math.min(...a)),c(Math.max(...a))],ndcZ:[c(Math.min(...l)),c(Math.max(...l))],widthPct:c((Math.max(...r)-Math.min(...r))/2),heightPct:c((Math.max(...a)-Math.min(...a))/2)}}getMuzzleWorld(e=new O){return this.muzzle.getWorldPosition(e)}setVisible(e){this.visible=e,this.rig.visible=e}dispose(){this.scene.remove(this.rig);for(const e of this.lights)this.scene.remove(e)}}const tt={Idle:"Idle",Alert:"Alert",Chase:"Chase",Attack:"Attack",Search:"Search",Dead:"Dead"};class Gb{constructor(e,t){var i,n,s,r;this.unit=e,this.player=t.player,this.physics=t.physics,this.fx=(i=t.fx)!=null?i:{},this.audio=(n=t.audio)!=null?n:null,this.index=(s=t.index)!=null?s:0,this.senseStride=(r=t.senseStride)!=null?r:3,this.cfg=ve.ai,this.state=tt.Idle,this.stateTime=0,this.lodTier=0,this.distToPlayer=0,this.target=new O,this.lastKnown=new O,this.hasTarget=!1,this.canSeePlayer=!1,this.alertLevel=0,this.attackCooldown=0,this.burstLeft=0,this.stats={shots:0,hits:0,blocked:0,missed:0},this.burstTimer=0,this.facing=e.root.rotation.y,this._forward=new O,this._toTarget=new O,this._move=new O,this._probe=new O,this._phase=this.index%this.senseStride,this._senseTimer=Math.random()*.2}setState(e){var n;if(this.state===e)return;const t=this.state;this.state=e,this.stateTime=0;const i={[tt.Idle]:"Idle",[tt.Alert]:"Idle",[tt.Chase]:"Run",[tt.Attack]:"Shoot",[tt.Search]:"Walk",[tt.Dead]:"Death"}[e];i&&this.crossFadeTo(i,e===tt.Dead?.1:.22),e===tt.Attack&&(this.attackCooldown=.35+Math.random()*.25),e===tt.Alert&&(this.alertLevel=.6),(n=this.onStateChange)==null||n.call(this,t,e,this.unit)}crossFadeTo(e,t=.22){var r,a;const i=this.unit.clips;if(!i)return;const n=(r=i.find(l=>l.name.endsWith(`|${e}`)))!=null?r:i.find(l=>l.name.endsWith(e));if(!n||this.unit.currentClip===n&&((a=this.unit.action)!=null&&a.isRunning()))return;const s=this.unit.mixer.clipAction(n);s.enabled=!0,s.setEffectiveTimeScale(1),s.setEffectiveWeight(1),s.setLoop(yc,1/0),this.unit.action&&this.unit.action!==s?(s.reset().play(),this.unit.action.crossFadeTo(s,t,!1)):s.reset().play(),this.unit.action=s,this.unit.currentClip=n}sense(){const e=this.unit,t=this.cfg,i=this.player.position,n=e.root.position,s=i.x-n.x,r=i.z-n.z,a=Math.hypot(s,r);if(a>t.sightRange){this.canSeePlayer=!1;return}const l=Math.sin(this.facing),c=Math.cos(this.facing),h=a>1e-4?1/a:0,u=s*h*l+r*h*c>=Math.cos(t.fovDeg*.5*(Math.PI/180)),f=a<t.hearRange*.55;if(!u&&!f){this.canSeePlayer=!1;return}const p=this._probe.set(n.x,n.y+t.eyeHeight,n.z),m=this._toTarget.set(i.x,i.y+1.5,i.z).clone().sub(p),g=m.length();m.divideScalar(g||1);const v=this.physics.raycast(p,m,g-.35);this.canSeePlayer=!v.hit,this.canSeePlayer&&(this.lastKnown.copy(i),this.hasTarget=!0)}hear(e,t=1){if(this.state===tt.Dead)return;const i=this.unit.root.position.distanceTo(e),n=this.cfg.hearRange*t;i>n||(this.lastKnown.copy(e),this.hasTarget=!0,this.state===tt.Idle&&this.setState(tt.Alert))}steerTowards(e,t,i){var v,M;const n=this.unit,s=n.body;if(!s)return;const r=n.root.position,a=e.x-r.x,l=e.z-r.z,c=Math.hypot(a,l);if(c<.05)return;this._move.set(a/c,0,l/c);const h=this.cfg,d=this._probe.set(r.x,r.y+.55,r.z),u=this._forward.copy(this._move),f=this.physics.raycast(d,u,h.avoidProbe);if(f.hit){const y=f.normal,b=-y.z,w=y.x,x=b*a+w*l>=0?1:-1;this._move.set(b*x+this._move.x*.35,0,w*x+this._move.z*.35),this._move.normalize()}const p=(M=(v=n.system)==null?void 0:v.separationFor)==null?void 0:M.call(v,n);if(p){this._move.x+=p.x*1.6,this._move.z+=p.z*1.6;const y=Math.hypot(this._move.x,this._move.z);y>1e-4&&(this._move.x/=y,this._move.z/=y)}const _=this._move.x*i,m=this._move.z*i,g=1-Math.exp(-9*t);s.velocity.x+=(_-s.velocity.x)*g,s.velocity.z+=(m-s.velocity.z)*g,this.faceTowards(r.x+this._move.x*2,r.z+this._move.z*2,t,h.turnSpeed)}faceTowards(e,t,i,n=6){const s=this.unit,r=e-s.root.position.x,a=t-s.root.position.z;if(Math.hypot(r,a)<.001)return;let c=Math.atan2(r,a)-this.facing;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.facing+=Math.max(-1,Math.min(1,c/Math.max(n*i,1e-4)))*n*i,s.root.rotation.y=this.facing}stop(){const e=this.unit.body;e&&(e.velocity.x*=.82,e.velocity.z*=.82)}tryAttack(e){const t=this.cfg;if(this.attackCooldown-=e,this.burstLeft>0){this.burstTimer-=e,this.burstTimer<=0&&(this.fire(),this.burstLeft-=1,this.burstTimer=t.burstInterval);return}this.attackCooldown<=0&&(this.burstLeft=t.burstCount,this.burstTimer=0,this.attackCooldown=t.attackInterval*(.85+Math.random()*.4))}fire(){var M,y,b,w,x,S,P,T,I,F;const e=this.cfg,t=this.unit,i=this.player.position,n=new O(t.root.position.x+Math.sin(this.facing)*.45,t.root.position.y+e.muzzleHeight,t.root.position.z+Math.cos(this.facing)*.45),s=new O(i.x,i.y+1.15,i.z).sub(n),r=s.length();s.divideScalar(r||1);const a=this.physics.raycast(n,s,r-.35);if(a.hit)return(y=(M=this.fx).impact)==null||y.call(M,a.point,a.normal,new Me(1,.45,.25)),this.stats.blocked+=1,this.stats.shots+=1,{hit:!1,reason:"blocked"};const l=e.spread,c=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*l,d=Math.abs(s.y)>.9?new O(1,0,0):new O(0,1,0),u=new O().crossVectors(s,d).normalize(),f=new O().crossVectors(s,u).normalize();s.addScaledVector(u,Math.cos(c)*h).addScaledVector(f,Math.sin(c)*h).normalize(),this.stats.shots+=1,(w=(b=this.fx).enemyMuzzle)==null||w.call(b,n,s),(S=(x=this.fx).tracer)==null||S.call(x,n,n.clone().addScaledVector(s,30),!0),(P=this.audio)==null||P.play("enemy_attack",{volume:.42,rate:.92+Math.random()*.16,pos:n,refDistance:5,maxDistance:55});const p=new O(i.x,i.y+e.hitCenterY,i.z),_=p.clone().sub(n),m=Math.max(0,Math.min(r,_.dot(s))),v=n.clone().addScaledVector(s,m).distanceTo(p);if(v>e.hitRadius){const L=this.physics.raycast(n,s,60);return L.hit&&((I=(T=this.fx).impact)==null||I.call(T,L.point,L.normal,new Me(1,.5,.28))),this.stats.missed+=1,{hit:!1,reason:"missed",missDist:+v.toFixed(2)}}return this.stats.hits+=1,(F=this.onHitPlayer)==null||F.call(this,e.damage,n),{hit:!0,missDist:+v.toFixed(2)}}update(e,t){if(this.state===tt.Dead)return;const i=this.unit,n=this.cfg;this.stateTime+=e,t&&(this._senseTimer-=e,this._senseTimer<=0&&(this._senseTimer=n.senseInterval,this.sense()));const s=this.player.position,r=Math.hypot(s.x-i.root.position.x,s.z-i.root.position.z);switch(this.state){case tt.Idle:{this.stop(),this.canSeePlayer?this.setState(tt.Chase):this.hasTarget&&r<n.hearRange&&this.setState(tt.Alert);break}case tt.Alert:{this.stop(),this.faceTowards(this.lastKnown.x,this.lastKnown.z,e,n.turnSpeed),this.canSeePlayer?this.setState(tt.Chase):this.stateTime>n.alertDuration&&this.setState(this.hasTarget?tt.Search:tt.Idle);break}case tt.Chase:{if(this.canSeePlayer&&r<=n.attackRange){this.setState(tt.Attack);break}if(!this.canSeePlayer&&this.stateTime>n.chaseMemory){this.setState(tt.Search);break}const a=this.canSeePlayer?s:this.lastKnown;this.steerTowards(a,e,n.chaseSpeed);break}case tt.Attack:{if(this.stop(),this.faceTowards(s.x,s.z,e,n.turnSpeed*1.4),!this.canSeePlayer){this.setState(tt.Chase);break}if(r>n.attackRange*1.15){this.setState(tt.Chase);break}this.tryAttack(e);break}case tt.Search:{this.steerTowards(this.lastKnown,e,n.searchSpeed);const a=Math.hypot(this.lastKnown.x-i.root.position.x,this.lastKnown.z-i.root.position.z)<1.5;this.canSeePlayer?this.setState(tt.Chase):(a||this.stateTime>n.searchDuration)&&(this.hasTarget=!1,this.setState(tt.Idle));break}}}snapshot(){return{state:this.state,stateTime:+this.stateTime.toFixed(2),canSeePlayer:this.canSeePlayer,dist:+this.unit.root.position.distanceTo(this.player.position).toFixed(1),health:this.unit.health}}}const Ho=new tg,Wb=new Me(1,.28,.12);class Xb{constructor(e,t,i=null){this.scene=e,this.assets=t,this.physics=i,this.group=new Jt,this.group.name="Enemies",this.scene.add(this.group),this.units=[],this.helpers=[],this.meta=null,this._tmp=new O,this.player=null,this.aiFx=null,this.audio=null,this.onPlayerHit=null,this.stateLog=[],this.elapsed=0,this.graveyard=[],this._sep=new O}attach({player:e,aiFx:t,audio:i,onPlayerHit:n}){var s;this.player=e,this.aiFx=t!=null?t:null,this.audio=i!=null?i:null,this.onPlayerHit=n!=null?n:null;for(const r of this.units)r.ai&&(r.ai.player=e,r.ai.fx=(s=this.aiFx)!=null?s:{},r.ai.audio=this.audio,r.ai.onHitPlayer=n?(a,l)=>n(a,l):null)}separationFor(e){const t=ve.ai.separationRadius,i=e.root.position;let n=0,s=0;for(const a of this.units){if(a===e||!a.alive)continue;const l=i.x-a.root.position.x,c=i.z-a.root.position.z,h=l*l+c*c;if(h>t*t||h<1e-6)continue;const d=Math.sqrt(h),u=1-d/t;n+=l/d*u,s+=c/d*u}const r=Math.hypot(n,s);return r<1e-4?null:this._sep.set(n/r,0,s/r)}async load(e=()=>{}){var h,d,u,f,p,_,m,g,v;const t=ve.enemies;e(.1,"加载敌人角色模型 (GLTF + 骨骼)…");const i=await this.assets.model(t.model),n=i.animations.map(M=>M.name);n.length||console.warn("[Enemy] 模型不含动画，静止站立（无 idle）—— 请检查资源");const s=t.targetHeight;i.scene.updateMatrixWorld(!0);const r=this._measureSkinned(i.scene).getSize(new O),a=s/Math.max(r.y,.001);this._clips=i.animations,this.meta={path:t.model,raw:{x:r.x,y:r.y,z:r.z},targetHeight:s,scale:a,clips:n,units:t.spots.length};const l=M=>M.toFixed(3);console.log(`%c[Enemy] ${t.model.split("/").pop()} 蒙皮实测身高 ${l(r.y)} m → 缩放 ×${a.toFixed(2)} → ${l(r.y*a)} m | 动画 ${n.length} 个：${n.join(", ")}`,"color:#ff8a2b");const c=qb(i.scene);console.log(`%c[Perf] 敌人模型材质级合并：${c.before} → ${c.after} 个 mesh（${c.groups} 组）`,"color:#5de3ff"),e(.6,"实例化敌人并播放 idle…");for(let M=0;M<t.spots.length;M++){const y=t.spots[M],b=Sf(i.scene);b.name=`Enemy_${M}`,b.position.set(...y.pos),b.rotation.y=y.rotY,b.scale.setScalar(a);const w=this._measureSkinned(b),x=this._groundHeight(y.pos);b.position.y+=x-w.min.y,b.traverse(B=>{if(!B.isMesh)return;B.castShadow=t.castShadow,B.receiveShadow=!1;const G=Array.isArray(B.material)?B.material:[B.material];for(const k of G)k&&(k.envMapIntensity=.8)}),b.traverse(B=>{if(!B.isMesh)return;const G=Array.isArray(B.material)?B.material:[B.material];for(const k of G)k&&k.name==="Eye"&&(k.emissive=new Me(16722448),k.emissiveIntensity=2.2,k.toneMapped=!0)});const S=new eg(b),P=(h=y.anim)!=null?h:"Idle",T=(d=i.animations.find(B=>B.name.endsWith(P)))!=null?d:i.animations[0];let I=null;T&&(I=S.clipAction(T),I.setLoop(yc,1/0),I.time=M*1.37%Math.max(T.duration,.001),I.play()),this.group.add(b);const F=this._measureSkinned(b),L=this._buildProxy(b,F,a);b.updateMatrixWorld(!0),L.group.position.copy(b.position),L.group.updateMatrixWorld(!0);const C=(f=(u=this.physics)==null?void 0:u.addCharacterBody)==null?void 0:f.call(u,{radius:L.radius*1.05,height:L.height*.82,mass:72,position:[b.position.x,b.position.y+L.height*.45,b.position.z]}),N=ve.enemies,U={root:b,mixer:S,action:I,currentClip:T,clips:i.animations,clipName:(p=T==null?void 0:T.name)!=null?p:null,home:b.position.clone(),rotY:y.rotY,body:C,system:this,cullRadius:((m=(_=this.meta)==null?void 0:_.targetHeight)!=null?m:1.8)*.9,ai:null,health:N.health,maxHealth:N.health,alive:!0,hitFlash:0,deathTimer:0,proxy:L,flashMats:[]};b.traverse(B=>{B.isMesh&&(B.material=Array.isArray(B.material)?B.material.map(G=>G.clone()):B.material.clone())}),U.flashMats=this._collectFlashMats(b),U.ai=new Gb(U,{player:this.player,physics:this.physics,index:M,senseStride:ve.ai.senseStride}),U.ai.onStateChange=(B,G,k)=>{var Y;G===tt.Alert&&((Y=this.audio)==null||Y.play("enemy_hurt",{volume:.18,rate:.72,pos:k.root.position})),this.stateLog.push({name:k.root.name,from:B,to:G,t:this.elapsed}),this.stateLog.length>40&&this.stateLog.shift()},U.ai.onHitPlayer=(B,G)=>{var k;return(k=this.onPlayerHit)==null?void 0:k.call(this,B,G)},U.ai.fx=(g=this.aiFx)!=null?g:{},U.ai.audio=(v=this.audio)!=null?v:null,this.units.push(U)}return e(1,"敌人就位"),this.meta}_buildProxy(e,t,i){const n=t.max.y-t.min.y,s=Math.max(t.max.x-t.min.x,t.max.z-t.min.z),r=Math.max(.22,Math.min(s*.34,n*.19)),a=r*.62,l=Math.max(n-a*2.2,.4),c=new xn({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1,side:ui}),h=new ke(new Dc(r,l,4,8),c),d=new ke(new Ur(a,10,8),c),u=new Jt;return u.name=`Proxy_${e.name}`,u.position.copy(e.position),u.add(h,d),h.position.y=l*.5,d.position.y=n-a,h.userData={enemyPart:"body"},d.userData={enemyPart:"head"},h.visible=!0,d.visible=!0,this.group.add(u),u.updateMatrixWorld(!0),{group:u,body:h,head:d,radius:r,height:n,bodyH:l,headR:a}}_collectFlashMats(e){const t=[];return e.traverse(i=>{var s;if(!i.isMesh)return;const n=Array.isArray(i.material)?i.material:[i.material];for(const r of n)!r||r.name==="Eye"||(r.userData._baseEmissive===void 0&&(r.userData._baseEmissive=r.emissive?r.emissive.clone():new Me(0,0,0),r.userData._baseEmissiveIntensity=(s=r.emissiveIntensity)!=null?s:1),t.push(r))}),t}raycast(e,t,i=200){let n=null;for(const s of this.units)if(s.alive)for(const r of[s.proxy.body,s.proxy.head]){const a=this._rayMesh(e,t,i,r);a&&(!n||a.distance<n.distance)&&(n={...a,unit:s,part:r.userData.enemyPart})}return n}_rayMesh(e,t,i,n){Ho.set(e,t),Ho.near=0,Ho.far=i;const s=Ho.intersectObject(n,!1)[0];return s?{point:s.point.clone(),normal:s.face?s.face.normal.clone().transformDirection(n.matrixWorld):new O(0,1,0),distance:s.distance}:null}damage(e,t,i="body",n=null){if(!e.alive)return null;const s=ve.enemies,r=i==="head"?s.headshotMultiplier:1,a=Math.round(t*r);if(e.health-=a,e.hitFlash=1,e.hitKick=1,e.mixer.timeScale=.25,e.staggerTimer=.12,e.body&&n){const c=i==="head"?3.2:2.3;e.body.velocity.x+=n.x*c,e.body.velocity.z+=n.z*c}this._playOnce(e,"Hit")||this._playOnce(e,"Idle");const l=e.health<=0;return l&&this.kill(e),{dead:e.health<=0,killed:l,damage:a,part:i}}kill(e){var i,n;if(!e.alive)return;e.alive=!1,e.ai&&(e.ai.state="Dead",e.ai.burstLeft=0,e.ai.burstTimer=0),e.health=0,e.deathTimer=ve.enemies.deathDuration,e.proxy.group.visible=!1,e.proxy.body.userData.enemyPart=null,this.group.remove(e.proxy.group),e.body&&((n=(i=this.physics)==null?void 0:i.removeBody)==null||n.call(i,e.body),e.body=null),this._playOnce(e,"Death")||(e.proceduralFall=!0)}_playOnce(e,t){var s;const i=(s=this._clips)==null?void 0:s.find(r=>r.name.endsWith(t));if(!i)return!1;const n=e.mixer.clipAction(i);return n.setLoop(bd,1),n.clampWhenFinished=!0,n.reset(),n.fadeIn(.08).play(),e.action&&e.action.fadeOut(.12),e.currentAction=n,!0}_groundHeight(e){var n;if(!((n=this.physics)!=null&&n.world))return 0;const t=new O(e[0],e[1]+6,e[2]),i=this.physics.raycast(t,new O(0,-1,0),20);return i.hit?i.point.y:0}_measureSkinned(e){e.updateMatrixWorld(!0);const t=new kt,i=new kt;return e.traverse(n=>{n.isMesh&&(n.isSkinnedMesh?(n.computeBoundingBox(),i.copy(n.boundingBox)):(n.geometry.computeBoundingBox(),i.copy(n.geometry.boundingBox)),i.applyMatrix4(n.matrixWorld),t.union(i))}),t}update(e){var s,r,a,l;this.elapsed+=e,this._frame=((s=this._frame)!=null?s:0)+1;const t=ve.ai.senseStride,i=ve.performance.enemyLod,n=(r=this.player)==null?void 0:r.position;for(let c=this.units.length-1;c>=0;c--){const h=this.units[c];if(h.disposed)continue;let d=0;if(h.ai&&n){const u=Math.hypot(n.x-h.root.position.x,n.z-h.root.position.z);h.ai.distToPlayer=u,u>i.tier2Distance?d=2:u>i.tier1Distance&&(d=1),h.ai.lodTier=d,h.alive||(d=0)}if(h.ai)if(d===0){const u=(this._frame+c)%t===0;h.ai.update(e,u)}else{const u=d===1?i.tier1Stride:i.tier2Stride;if(h._aiAcc=((a=h._aiAcc)!=null?a:0)+e,(this._frame+c)%u===0){const f=h._aiAcc;h._aiAcc=0,h.ai.update(f,!0)}}if(h.body&&h.alive&&(h.root.position.set(h.body.position.x,h.root.position.y,h.body.position.z),h.proxy.group.position.copy(h.root.position),h.proxy.group.rotation.y=0,h.proxy.group.updateMatrixWorld(!0)),h.cullRadius&&(h.root.traverse(u=>{if(!u.isMesh)return;const f=u.geometry.boundingSphere;f&&(f.center.copy(h.root.position),f.center.y+=h.cullRadius*.55,f.radius=h.cullRadius),u.frustumCulled=!0}),h.root.updateMatrixWorld(!0)),d===0)h.mixer.update(e);else{h._mixerAcc=((l=h._mixerAcc)!=null?l:0)+e;const u=d===1?i.animStride1:i.animStride2;(this._frame+c)%u===0&&(h.mixer.update(h._mixerAcc),h._mixerAcc=0)}if(h.hitFlash>0){h.hitFlash=Math.max(0,h.hitFlash-e*4.2);const u=h.hitFlash;for(const f of h.flashMats)f.emissive&&(f.emissive.copy(f.userData._baseEmissive).lerp(Wb,u),f.emissiveIntensity=f.userData._baseEmissiveIntensity+u*1.6)}h.hitKick>0&&(h.hitKick=Math.max(0,h.hitKick-e*5.5),h.staggerTimer>0&&(h.staggerTimer-=e,h.staggerTimer<=0?h.mixer.timeScale=1:h.mixer.timeScale=.25+.75*(1-h.staggerTimer/.12))),h.alive||(h.deathTimer-=e,h.proceduralFall&&(h.root.rotation.x=Math.min(h.root.rotation.x+e*2.4,Math.PI*.42),h.root.position.y=Math.max(h.root.position.y-e*.42,-.15)),h.deathTimer<=0&&this._disposeUnit(h))}}_disposeUnit(e){var i,n,s,r,a,l,c;if(e.disposed)return;e.disposed=!0,e.body&&((n=(i=this.physics)==null?void 0:i.removeBody)==null||n.call(i,e.body),e.body=null),e.mixer&&(e.mixer.stopAllAction(),e.mixer.uncacheRoot(e.root)),e.action=null,e.currentClip=null,e.ai&&(e.ai.state=tt.Dead,e.ai.unit=null,e.ai=null),(s=e.proxy)!=null&&s.group&&(this.group.remove(e.proxy.group),(a=(r=e.proxy.body.geometry)==null?void 0:r.dispose)==null||a.call(r),(c=(l=e.proxy.head.geometry)==null?void 0:l.dispose)==null||c.call(l),e.proxy.group=null),this.group.remove(e.root);const t=this.units.indexOf(e);t>=0&&this.units.splice(t,1),this.graveyard.push(e.root.name),e.root=null}get alive(){return this.units.filter(e=>e.alive).length}showSkeletonHelpers(){var e;for(const t of this.units){const i=new ig(t.root);i.material.depthTest=!1,i.material.transparent=!0,i.material.opacity=.85,(e=i.setColors)==null||e.call(i,new Me(6153215),new Me(16747051)),this.scene.add(i),this.helpers.push(i)}return this.helpers.length}hideSkeletonHelpers(){var e,t,i,n;for(const s of this.helpers)this.scene.remove(s),(t=(e=s.geometry)==null?void 0:e.dispose)==null||t.call(e),(n=(i=s.material)==null?void 0:i.dispose)==null||n.call(i);this.helpers.length=0}get count(){return this.units.length}}function qb(o){var r,a,l;const e=[];o.traverse(c=>{!c.isMesh||c.isInstancedMesh||e.push(c)});const t=e.length;if(!e.length)return{before:t,after:t,groups:0};const i=new Map;for(const c of e){const h=c.isSkinnedMesh?(a=(r=c.skeleton)==null?void 0:r.uuid)!=null?a:"noskel":"plain";i.has(h)||i.set(h,[]),i.get(h).push(c)}let n=0;for(const[c,h]of i){if(h.length<2)continue;const d=[];let u=!0;for(const m of h){const g=m.geometry.clone();g.attributes.normal||g.computeVertexNormals(),g.attributes.uv||g.setAttribute("uv",new At(new Float32Array(g.attributes.position.count*2),2));const v=["position","normal","uv","skinIndex","skinWeight"];for(const y of Object.keys(g.attributes))v.includes(y)||g.deleteAttribute(y);if(!g.index){const y=g.attributes.position.count,b=new(y>65535?Uint32Array:Uint16Array)(y);for(let w=0;w<y;w++)b[w]=w;g.setIndex(new At(b,1))}g.morphAttributes={},d.push(g);const M=Object.keys(g.attributes).sort().join(",");if(d.length>1&&M!==Object.keys(d[0].attributes).sort().join(",")){u=!1;break}}if(!u){for(const m of d)m.dispose();continue}let f=null;try{f=Mf(d,!1)}catch(m){f=null}for(const m of d)m.dispose();if(!f)continue;const p=h[0];let _;p.isSkinnedMesh?(_=new Bd(f,p.material.clone()),_.bind(p.skeleton,p.bindMatrix),_.bindMode=p.bindMode):_=new ke(f,p.material.clone()),_.name=`${p.name}_merged`,_.castShadow=!0,_.receiveShadow=p.receiveShadow,_.frustumCulled=!0,o.add(_);for(const m of h)(l=m.parent)==null||l.remove(m),m.geometry.dispose();n+=1}let s=0;return o.traverse(c=>{c.isMesh&&(s+=1)}),{before:t,after:s,groups:n}}class Yb{constructor(e=ve.weapons.rifle){var t;this.cfg=e,this.magSize=e.magSize,this.ammo=e.magSize,this.reserve=e.reserve,this.reloading=!1,this.reloadTimer=0,this.cooldown=0,this.auto=(t=e.auto)!=null?t:!0,this.shotsFired=0,this.reloads=0,this.onEmpty=null,this.onReloadStart=null,this.onReloadEnd=null}get canFire(){return!this.reloading&&this.cooldown<=0&&this.ammo>0}get isDry(){return this.ammo<=0}tryFire(){var e;return this.canFire?(this.ammo-=1,this.cooldown=this.cfg.fireInterval,this.shotsFired+=1,this.ammo===0&&((e=this.onEmpty)==null||e.call(this)),!0):(!this.reloading&&this.ammo<=0&&this.reserve>0&&this.startReload(),!1)}startReload(){var e;return this.reloading||this.ammo>=this.magSize||this.reserve<=0?!1:(this.reloading=!0,this.reloadTimer=this.cfg.reloadTime,(e=this.onReloadStart)==null||e.call(this),!0)}update(e){var n;if(this.cooldown>0&&(this.cooldown-=e),!this.reloading||(this.reloadTimer-=e,this.reloadTimer>0))return;const t=this.magSize-this.ammo,i=Math.min(t,this.reserve);this.ammo+=i,this.reserve-=i,this.reloading=!1,this.reloadTimer=0,this.reloads+=1,(n=this.onReloadEnd)==null||n.call(this)}get reloadProgress(){return this.reloading?1-this.reloadTimer/this.cfg.reloadTime:1}addReserve(e){var n;const t=(n=this.cfg.maxReserve)!=null?n:this.cfg.reserve*3,i=this.reserve;return this.reserve=Math.min(t,this.reserve+e),this.reserve-i}refill(){this.ammo=this.magSize,this.reserve=this.cfg.reserve,this.reloading=!1,this.reloadTimer=0}}const Ps=new O,ts=new O,rd=new O,_r=new O,od=new O;class Kb{constructor({scene:e,camera:t,physics:i,enemies:n,weapon:s,viewmodel:r,fx:a,hud:l,quality:c}){this.scene=e,this.camera=t,this.physics=i,this.enemies=n,this.weapon=s,this.viewmodel=r,this.decals=a.decals,this.sparks=a.sparks,this.tracers=a.tracers,this.muzzleFlash=a.muzzleFlash,this.audio=a.audio,this.hud=l,this.quality=c,this.stats={shots:0,hits:0,headshots:0,kills:0,decals:0,blocked:0},this.lastShot=null,this._hitSceneLight=null,this._hitLightTimer=0,this._tmpColor=new Me}fire(){var p,_,m,g,v,M,y,b,w,x,S,P,T,I,F,L,C,N,U;const e=this.weapon;if(!e.tryFire())return this.stats.blocked+=1,!1;this.stats.shots+=1;const t=e.cfg;this.camera.getWorldDirection(ts);const i=this._currentSpread();i>0&&this._applySpread(ts,i),this.camera.getWorldPosition(Ps),this.viewmodel.getMuzzleWorld(rd).add(Ps);const n=t.range,s=this.physics.raycast(Ps,ts,n),r=this.enemies?this.enemies.raycast(Ps,ts,n):null;let a=null;r&&(!s.hit||r.distance<s.distance)?a={type:"enemy",...r}:s.hit&&(a={type:"world",...s}),this.lastShot=a,(p=this.muzzleFlash)==null||p.fire(t.muzzle.lightIntensity),this.viewmodel.kick(),(_=this.audio)==null||_.play("fire",{rate:.94+Math.random()*.12,volume:.8}),this.viewmodel.kickPitch=t.recoil.kick,(m=this.onNoise)==null||m.call(this,Ps,1);const l=t.recoil,c=ve.recoilScale;(g=this.onRecoil)==null||g.call(this,-l.pitch*(.75+Math.random()*.5)*c,(Math.random()-.5)*l.yaw*c);const h=a?a.point:Ps.clone().addScaledVector(ts,n);if((v=this.tracers)==null||v.spawn(rd,h,{width:t.tracer.width,life:t.tracer.life}),!a)return!0;if(a.type==="enemy"){this.stats.hits+=1,a.part==="head"&&(this.stats.headshots+=1);const B=this.enemies.damage(a.unit,t.damage,a.part,ts);B!=null&&B.killed?(this.stats.kills+=1,(M=this.hud)==null||M.kill(),(y=this.audio)==null||y.play("enemy_destroy",{volume:.85,pos:a.point})):(b=this.audio)==null||b.play("enemy_hurt",{rate:.9+Math.random()*.25,volume:.7,pos:a.point});const G=ve.fx.enemySparks;return(w=this.sparks)==null||w.burst(a.point,a.normal,{count:G.count,speed:G.speed,size:G.size,life:G.life,color:this._tmpColor.setHex(G.color).clone()}),(S=this.hud)==null||S.hitMarker(a.part==="head",(x=B==null?void 0:B.damage)!=null?x:0),(P=this.onHitConfirm)==null||P.call(this,a.part==="head",!!(B!=null&&B.killed),a.point),!0}const d=ve.fx;(T=this.decals)==null||T.spawn(a.point,a.normal,d.decals.size*(.82+Math.random()*.36)),this.stats.decals+=1,(I=this.sparks)==null||I.burst(a.point,a.normal,{count:d.sparks.count,speed:d.sparks.speed,size:d.sparks.size,life:d.sparks.life}),this._flashImpact(a.point);const u=String((F=a.name)!=null?F:"").toLowerCase(),f=/crate|wood|shelf/.test(u)?"wood":/wall|column|metal|door|terminal|vent|base|stair/.test(u)?"metal":"concrete";return(C=(L=this.audio)==null?void 0:L.playImpact)==null||C.call(L,f,{volume:.55,pos:a.point,refDistance:3,maxDistance:40}),(N=this.audio)==null||N.play("impact",{volume:.22,rate:f==="metal"?1.25:f==="wood"?.7:.95,pos:a.point,refDistance:3,maxDistance:40}),(U=this.onWorldHit)==null||U.call(this,a,t.damage,ts),!0}_flashImpact(e){this._hitSceneLight||(this._hitSceneLight=new ga(16756838,0,3.2,2),this._hitSceneLight.visible=!1,this.scene.add(this._hitSceneLight)),this._hitSceneLight.position.copy(e).addScaledVector(this.lastShot.normal,.08),this._hitSceneLight.visible=!0,this._hitSceneLight.intensity=3.2,this._hitLightTimer=.05}_currentSpread(){var n,s,r;const e=this.weapon.cfg,t=(s=(n=this.isMoving)==null?void 0:n.call(this))!=null?s:!1;return(((r=this.viewmodel)==null?void 0:r.adsAmount)>.5?e.spread.ads:e.spread.hip)+(t?e.spread.moving:0)}_applySpread(e,t){_r.crossVectors(e,gt.DEFAULT_UP).normalize(),_r.lengthSq()<1e-4&&_r.set(1,0,0),od.crossVectors(_r,e).normalize();const i=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*t;e.addScaledVector(_r,Math.cos(i)*n).addScaledVector(od,Math.sin(i)*n),e.normalize()}update(e){var t,i,n,s,r;this._hitLightTimer>0&&(this._hitLightTimer-=e,this._hitLightTimer<=0&&this._hitSceneLight?(this._hitSceneLight.visible=!1,this._hitSceneLight.intensity=0):this._hitSceneLight&&(this._hitSceneLight.intensity=3.2*(this._hitLightTimer/.05))),(i=(t=this.decals)==null?void 0:t.update)==null||i.call(t,e),(n=this.sparks)==null||n.update(e),(s=this.tracers)==null||s.update(e,this.camera),(r=this.muzzleFlash)==null||r.update(e)}get diagnosis(){var e,t,i,n,s,r,a,l,c;return{...this.stats,accuracy:this.stats.shots?+(this.stats.hits/this.stats.shots).toFixed(3):0,ammo:this.weapon.ammo,reserve:this.weapon.reserve,reloading:this.weapon.reloading,decalsInPool:(i=(t=(e=this.decals)==null?void 0:e.meshes)==null?void 0:t.length)!=null?i:0,decalsActive:(s=(n=this.decals)==null?void 0:n.count)!=null?s:0,sparksAlive:(a=(r=this.sparks)==null?void 0:r.alive)!=null?a:0,hudHitMarkers:(c=(l=this.hud)==null?void 0:l.hitMarkers)!=null?c:0}}}const $b=[[3.2,-6.5,.4],[-3.6,-5.2,1.2],[6.8,3.4,.9],[-7.5,4.6,.2],[1.8,8.8,1.5]];class Zb{constructor(e,t,i){this.scene=e,this.physics=t,this.audio=i,this.byBody=new Map,this.debris=[];const n=new ct(.62,.62,.62),s=new zt({color:9072461,roughness:.8,metalness:.08});this._fragGeo=new ct(.16,.16,.16),this._fragMat=new zt({color:7821103,roughness:.85});for(const[r,a,l]of $b){const c=new ke(n,s);c.position.set(r,.31,a),c.rotation.y=l,c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c);const h=this.physics.addStaticBox(new kt().setFromObject(c),"Destructible");h&&this.byBody.set(h,{mesh:c,hp:30,alive:!0})}}damage(e,t,i){var r,a,l,c,h,d;const n=e.body?this.byBody.get(e.body):null;if(!n||!n.alive)return!1;if(n.hp-=t,(a=(r=this.audio)==null?void 0:r.playImpact)==null||a.call(r,"wood",{volume:.5,pos:e.point}),n.hp>0)return n.mesh.position.y+=.01,!0;n.alive=!1;const s=n.mesh.position.clone();this.scene.remove(n.mesh),this.physics.removeBody(e.body),this.byBody.delete(e.body);for(let u=0;u<8;u++){const f=new ke(this._fragGeo,this._fragMat);f.castShadow=!0,this.scene.add(f);const p=[((l=i==null?void 0:i.x)!=null?l:0)*(2+Math.random()*3)+(Math.random()-.5)*2.4,2.2+Math.random()*2.4,((c=i==null?void 0:i.z)!=null?c:0)*(2+Math.random()*3)+(Math.random()-.5)*2.4],_=this.physics.addDynamicBox({position:[s.x+(Math.random()-.5)*.4,s.y+Math.random()*.4,s.z+(Math.random()-.5)*.4],velocity:p});this.debris.push({mesh:f,body:_,life:4})}return(d=(h=this.audio)==null?void 0:h.playImpact)==null||d.call(h,"wood",{volume:.85,pos:s}),!0}update(e){for(let t=this.debris.length-1;t>=0;t--){const i=this.debris[t];i.life-=e,i.mesh.position.copy(i.body.position),i.mesh.quaternion.copy(i.body.quaternion),i.life<=0&&(this.scene.remove(i.mesh),this.physics.removeBody(i.body),this.debris.splice(t,1))}}}const hl=new Fe,jb=new O(1,0,0),Jb=new O(0,1,0);class Qb{constructor(e,{size:t=32,map:i=null,radius:n=.14}={}){this.scene=e,this.size=t,this.radius=n,this.cursor=0,this.count=0;const s=new zt({map:i,transparent:!0,opacity:.78,depthWrite:!1,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:ui});s.alphaTest=.02,this.material=s;const r=new bn(1,1);this.meshes=[],this.free=[];for(let a=0;a<t;a++){const l=new ke(r,s);l.visible=!1,l.matrixAutoUpdate=!1,l.frustumCulled=!0,l.renderOrder=2,this.scene.add(l),this.meshes.push(l),this.free.push(l)}this.stats={spawned:0,recycled:0}}spawn(e,t,i=this.radius){var _;const n=(_=this.free.pop())!=null?_:this.meshes[this.cursor];!this.free.length&&this.count>=this.size&&(this.stats.recycled+=1),this.cursor=(this.cursor+1)%this.size,this.stats.spawned+=1;const s=t.clone().normalize(),r=Math.abs(s.y)>.9?jb:Jb,a=new O().crossVectors(r,s).normalize(),l=new O().crossVectors(s,a).normalize(),c=Math.random()*Math.PI*2,h=Math.cos(c),d=Math.sin(c),u=a.clone().multiplyScalar(h).addScaledVector(l,d),f=l.clone().multiplyScalar(h).addScaledVector(a,-d),p=e.clone().addScaledVector(s,.003);return hl.makeBasis(u.multiplyScalar(i),f.multiplyScalar(i),s),hl.setPosition(p),n.matrix.copy(hl),n.matrixWorldNeedsUpdate=!0,n.visible=!0,this.count=Math.min(this.count+1,this.size),n}clear(){for(const e of this.meshes)e.visible=!1;this.free=this.meshes.slice(),this.count=0,this.cursor=0}}const ew=`
  attribute float aSize;
  attribute float aLife;   // 0..1 剩余生命（用于淡出）
  attribute vec3 aColor;
  attribute vec3 aVel;
  uniform float uPixelRatio;
  varying float vLife;
  varying vec3 vColor;
  void main() {
    vLife = aLife;
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (300.0 / max(-mv.z, 0.001));
    gl_Position = projectionMatrix * mv;
  }
`,tw=`
  uniform sampler2D uMap;
  uniform float uAdditive;
  varying float vLife;
  varying vec3 vColor;
  void main() {
    if (vLife <= 0.0) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    float a = tex.a * vLife;
    if (a < 0.01) discard;
    vec3 rgb = uAdditive > 0.5 ? vColor * (0.6 + vLife * 0.9) : vColor;
    gl_FragColor = vec4(rgb, a);
  }
`;class iw{constructor(e,{capacity:t=256,map:i,additive:n=!0,gravity:s=-9.8}={}){this.scene=e,this.capacity=t,this.gravity=s,this.cursor=0,this.alive=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.size0=new Float32Array(t);const r=new qt;r.setAttribute("position",new At(this.pos,3)),r.setAttribute("aVel",new At(this.vel,3)),r.setAttribute("aColor",new At(this.col,3)),r.setAttribute("aSize",new At(this.size,1)),r.setAttribute("aLife",new At(this.life,1)),r.boundingSphere=new Wi(new O,1e4);const a=new bt({uniforms:{uMap:{value:i},uAdditive:{value:n?1:0},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)}},vertexShader:ew,fragmentShader:tw,transparent:!0,depthWrite:!1,blending:n?rs:Os});this.points=new Gd(r,a),this.points.frustumCulled=!1,this.points.renderOrder=3,this.geo=r,this.mat=a,e.add(this.points)}setPixelRatio(e){this.mat.uniforms.uPixelRatio.value=Math.min(e,2)}burst(e,t,i={}){var h,d,u,f,p,_;const n=(h=i.count)!=null?h:10,s=(d=i.speed)!=null?d:3.2,r=(u=i.spread)!=null?u:.85,a=(f=i.size)!=null?f:.06,l=(p=i.life)!=null?p:.42,c=(_=i.color)!=null?_:new Me(1,.72,.32);for(let m=0;m<n;m++){const g=this.cursor;this.cursor=(this.cursor+1)%this.capacity;const v=g*3;this.pos[v]=e.x,this.pos[v+1]=e.y,this.pos[v+2]=e.z;const M=(Math.random()-.5)*2*r,y=(Math.random()-.5)*2*r,b=(Math.random()-.5)*2*r,w=t.x+M,x=t.y+y,S=t.z+b,P=Math.hypot(w,x,S)||1,T=s*(.45+Math.random()*.9);this.vel[v]=w/P*T,this.vel[v+1]=x/P*T,this.vel[v+2]=S/P*T;const I=c,F=.75+Math.random()*.5;this.col[v]=I.r*F,this.col[v+1]=I.g*F,this.col[v+2]=I.b*F,this.size0[g]=a*(.5+Math.random()),this.size[g]=this.size0[g];const L=l*(.6+Math.random()*.8);this.life[g]=L,this.maxLife[g]=L}this._dirty=!0}update(e){let t=0;const i=this.gravity;for(let n=0;n<this.capacity;n++){const s=this.life[n];if(s<=0)continue;t+=1;const r=n*3,a=s-e;if(this.life[n]=a>0?a:0,a<=0){this.size[n]=0;continue}this.vel[r+1]+=i*e;const l=Math.exp(-2.4*e);this.vel[r]*=l,this.vel[r+1]*=l,this.vel[r+2]*=l,this.pos[r]+=this.vel[r]*e,this.pos[r+1]+=this.vel[r+1]*e,this.pos[r+2]+=this.vel[r+2]*e;const c=this.life[n]/this.maxLife[n];this.size[n]=this.size0[n]*(.25+c*.75)}this.alive=t,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aVel.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aLife.needsUpdate=!0}}const Is=new O,ul=new O,vr=new O,Ls=new O,ad=new O,dl=new Fe;class nw{constructor(e,{size:t=16,color:i=16767392}={}){this.scene=e,this.size=t,this.items=[],this.cursor=0;const n=new bn(1,1);for(let s=0;s<t;s++){const r=new xn({color:i,transparent:!0,opacity:0,blending:rs,depthWrite:!1,depthTest:!0,side:ui,toneMapped:!1}),a=new ke(n,r);a.visible=!1,a.frustumCulled=!1,a.renderOrder=4,a.matrixAutoUpdate=!1,this.scene.add(a),this.items.push({mesh:a,mat:r,from:new O,to:new O,life:0,maxLife:.06,width:.02})}}spawn(e,t,i={}){var s,r,a;if(e.distanceToSquared(t)<.09)return null;const n=this.items[this.cursor];return this.cursor=(this.cursor+1)%this.size,n.from.copy(e),n.to.copy(t),n.width=(s=i.width)!=null?s:.02,n.life=(r=i.life)!=null?r:.06,n.maxLife=n.life,n.mesh.visible=!0,n.mat.opacity=(a=i.opacity)!=null?a:.8,i.color&&n.mat.color.copy(i.color),n}update(e,t){for(const i of this.items){if(!i.mesh.visible)continue;if(i.life-=e,i.life<=0){i.mesh.visible=!1,i.mat.opacity=0;continue}const n=i.life/i.maxLife;i.mat.opacity=.8*n;const s=i.width*(.35+n*.65);Is.subVectors(i.to,i.from);const r=Is.length();if(r<1e-4){i.mesh.visible=!1;continue}Is.divideScalar(r),ul.addVectors(i.from,i.to).multiplyScalar(.5),t?t.getWorldPosition(vr):vr.set(0,0,0),vr.subVectors(vr,ul).normalize(),Ls.crossVectors(Is,vr),Ls.lengthSq()<1e-6&&Ls.set(1,0,0),Ls.normalize(),ad.crossVectors(Ls,Is).normalize(),dl.makeBasis(Ls.clone().multiplyScalar(s),Is.clone().multiplyScalar(r),ad),dl.setPosition(ul),i.mesh.matrix.copy(dl),i.mesh.matrixWorldNeedsUpdate=!0}}get active(){return this.items.filter(e=>e.mesh.visible).length}}class sw{constructor(e,t,{map:i,scale:n=.34}={}){this.scene=e,this.muzzle=t,this.scale=n,this.time=0,this.duration=.055,i&&(i.repeat.set(.5,1),i.offset.set(0,0));const s=new Rc({map:i,color:16767392,blending:rs,transparent:!0,depthWrite:!1,depthTest:!1,opacity:0});this.sprite=new Od(s),this.sprite.scale.setScalar(n),this.sprite.position.set(0,0,-n*.55),this.sprite.renderOrder=10,this.sprite.visible=!1,t.add(this.sprite),this.light=new ga(16761994,0,1.6,2),this.light.position.set(0,0,-.1),this.light.visible=!1,t.add(this.light),this._map=i,this.flashes=0}fire(e=26){this.time=this.duration,this.flashes+=1,this.flashIntensity=e,this.sprite.visible=!0,this.sprite.material.opacity=1,this._map&&(this._map.offset.x=this.flashes%2===0?0:.5),this.sprite.scale.setScalar(this.scale*(.85+Math.random()*.4)),this.sprite.material.rotation=Math.random()*Math.PI*2,this.light.visible=!0,this.light.intensity=e}update(e){var i;if(this.time<=0){this.sprite.visible&&(this.sprite.visible=!1,this.light.visible=!1,this.light.intensity=0);return}this.time-=e;const t=Math.max(this.time,0)/this.duration;this.sprite.material.opacity=t,this.light.intensity=((i=this.flashIntensity)!=null?i:26)*t*t,this.time<=0&&(this.sprite.visible=!1,this.sprite.material.opacity=0,this.light.visible=!1,this.light.intensity=0)}}class rw{constructor(){this.ctx=null,this.master=null,this.buffers=new Map,this.enabled=!0,this.volume=.55,this._pending=new Map,this.unlocked=!1,this.spatialModel="equalpower",this._lastListenerPos=null,this._lastListenerQuat=null}unlock(){if(this.unlocked)return Promise.resolve();const e=window.AudioContext||window.webkitAudioContext;return e?(this.ctx||(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination)),(this.ctx.state==="suspended"?this.ctx.resume():Promise.resolve()).then(()=>{this.unlocked=!0;for(const[i,n]of this._pending)this.load(i,n);this._pending.clear()})):(console.warn("[Audio] 当前环境不支持 WebAudio，音效挂点静音"),this.enabled=!1,Promise.resolve())}async load(e,t){if(!this.enabled)return null;if(this.buffers.has(e))return this.buffers.get(e);if(!this.ctx)return this._pending.set(e,t),null;try{const n=await(await fetch(t)).arrayBuffer(),s=await this.ctx.decodeAudioData(n);return this.buffers.set(e,s),s}catch(i){return console.warn(`[Audio] 音效加载失败 ${t}（该挂点静音）`,i.message),this.buffers.set(e,null),null}}get VOICE_CAP(){return 24}play(e,t={}){var d,u,f,p,_;const{volume:i=1,rate:n=1,detune:s=0,pos:r=null}=t;if(!this.enabled||!this.ctx||!this.unlocked)return null;const a=this.buffers.get(e);if(!a)return null;for(this._voices=(d=this._voices)!=null?d:[];this._voices.length>=this.VOICE_CAP;){const m=this._voices.shift();try{(u=m==null?void 0:m.stop)==null||u.call(m)}catch(g){}}const l=this.ctx.createBufferSource();l.buffer=a,l.playbackRate.value=n,s&&(l.detune.value=s);const c=this.ctx.createGain();c.gain.value=i;let h=c;if(r&&this.ctx.createPanner){const m=this.ctx.createPanner();m.panningModel=this.spatialModel,m.distanceModel="inverse",m.refDistance=(f=t.refDistance)!=null?f:4,m.maxDistance=(p=t.maxDistance)!=null?p:60,m.rolloffFactor=(_=t.rolloff)!=null?_:1.4,m.positionX?(m.positionX.value=r.x,m.positionY.value=r.y,m.positionZ.value=r.z):m.setPosition(r.x,r.y,r.z),c.connect(m).connect(this.master),h=m}else c.connect(this.master);return l.connect(c),l.start(),l.onended=()=>{const m=this._voices.indexOf(l);m>=0&&this._voices.splice(m,1)},this._voices.push(l),h!==c&&(l.panner=h),l}setListener(e,t){if(!this.ctx)return;const i=this.ctx.listener;if(!i||this._lastListenerPos&&Math.abs(e.x-this._lastListenerPos.x)<.02&&Math.abs(e.z-this._lastListenerPos.z)<.02&&Math.abs(e.y-this._lastListenerPos.y)<.02&&this._lastListenerQuat&&Math.abs(t.x-this._lastListenerQuat.x)<.001&&Math.abs(t.y-this._lastListenerQuat.y)<.001&&Math.abs(t.z-this._lastListenerQuat.z)<.001&&Math.abs(t.w-this._lastListenerQuat.w)<.001)return;this._lastListenerPos={x:e.x,y:e.y,z:e.z},this._lastListenerQuat={x:t.x,y:t.y,z:t.z,w:t.w},i.positionX?(i.positionX.value=e.x,i.positionY.value=e.y,i.positionZ.value=e.z):i.setPosition(e.x,e.y,e.z);const{x:n,y:s,z:r,w:a}=t,l=-2*(n*r+a*s),c=-2*(s*r-a*n),h=-(1-2*(n*n+s*s)),d=2*(n*s-a*r),u=1-2*(n*n+r*r),f=2*(s*r+a*n);i.forwardX?(i.forwardX.value=l,i.forwardY.value=c,i.forwardZ.value=h,i.upX.value=d,i.upY.value=u,i.upZ.value=f):i.setOrientation(l,c,h,d,u,f)}playImpact(e="concrete",t={}){var p,_,m;if(!this.enabled||!this.ctx||!this.unlocked)return null;const i=this.ctx,n=i.currentTime;if(!this._noiseBuf){const g=i.sampleRate*.5;this._noiseBuf=i.createBuffer(1,g,i.sampleRate);const v=this._noiseBuf.getChannelData(0);for(let M=0;M<g;M++)v[M]=Math.random()*2-1}const s=(p=t.volume)!=null?p:.5,r=i.createGain();r.gain.value=s;let a=r;if(t.pos&&i.createPanner){const g=i.createPanner();g.panningModel=this.spatialModel,g.distanceModel="inverse",g.refDistance=(_=t.refDistance)!=null?_:3,g.maxDistance=(m=t.maxDistance)!=null?m:40,g.rolloffFactor=1.4,g.positionX?(g.positionX.value=t.pos.x,g.positionY.value=t.pos.y,g.positionZ.value=t.pos.z):g.setPosition(t.pos.x,t.pos.y,t.pos.z),r.connect(g),g.connect(this.master)}else r.connect(this.master);const l=i.createBufferSource();l.buffer=this._noiseBuf,l.playbackRate.value=.9+Math.random()*.25;const c=i.createBiquadFilter(),h=i.createGain();let d=.12;e==="metal"?(c.type="bandpass",c.frequency.value=2600+Math.random()*600,c.Q.value=7,d=.16):e==="wood"?(c.type="lowpass",c.frequency.value=480,d=.11):(c.type="bandpass",c.frequency.value=850,c.Q.value=1.1,d=.13),h.gain.setValueAtTime(.9,n),h.gain.exponentialRampToValueAtTime(.001,n+d),l.connect(c),c.connect(h),h.connect(a),l.start(n),l.stop(n+d+.02);const u=i.createOscillator(),f=i.createGain();return e==="metal"?(u.type="sine",u.frequency.value=4200+Math.random()*900,f.gain.setValueAtTime(.22,n),f.gain.exponentialRampToValueAtTime(.001,n+.22)):e==="wood"?(u.type="sine",u.frequency.value=135+Math.random()*25,f.gain.setValueAtTime(.5,n),f.gain.exponentialRampToValueAtTime(.001,n+.13)):(u.type="triangle",u.frequency.value=300+Math.random()*60,f.gain.setValueAtTime(.18,n),f.gain.exponentialRampToValueAtTime(.001,n+.09)),u.connect(f),f.connect(a),u.start(n),u.stop(n+.26),l}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}get loaded(){return[...this.buffers.entries()].filter(([,e])=>e).map(([e])=>e)}}class ow{constructor(){this.root=document.getElementById("hud"),this.ammoEl=document.getElementById("ammo-current"),this.reserveEl=document.getElementById("ammo-reserve"),this.reloadBar=document.getElementById("reload-bar"),this.reloadWrap=document.getElementById("reload-wrap"),this.crosshair=document.getElementById("crosshair"),this.hitMarkerEl=document.getElementById("hitmarker"),this.killEl=document.getElementById("kill-banner"),this.damageLayer=document.getElementById("damage-layer"),this.hitMarkers=0,this.kills=0,this._lastAmmo=-1,this._lastReserve=-1,this._hitTimer=0,this._killTimer=0,this._crossTimer=0,this._lastHealthPct=-1,this.healthBar=document.querySelector("#hud .meter.health .bar > i"),this.healthLabel=document.querySelector("#hud .meter.health .label")}syncHealth(e,t){var i;this.healthBar&&e!==this._lastHealthPct&&(this._lastHealthPct=e,this.healthBar.style.width=`${Math.max(0,e)*100}%`,this.healthBar.style.background=e>.55?"linear-gradient(90deg, #7be0a5, #c8f06a)":e>.28?"linear-gradient(90deg, #ffc46b, #ff9a3c)":"linear-gradient(90deg, #ff6b52, #ff3b25)",this.healthBar.style.boxShadow=e>.28?"0 0 10px rgba(140, 230, 160, 0.6)":"0 0 12px rgba(255, 70, 40, 0.8)",this.healthLabel&&(this.healthLabel.textContent=`HP ${Math.round(t)}`),(i=document.getElementById("hud"))==null||i.classList.toggle("critical",e>0&&e<.28))}syncObjective(e,t){const i=document.getElementById("hud-objective");if(!i)return;const n=`HOSTILES ${String(e).padStart(2,"0")} · KILLS ${String(t).padStart(2,"0")}`;n!==this._lastObj&&(this._lastObj=n,i.textContent=n)}syncWeapon(e){var t;this.ammoEl&&(e.ammo!==this._lastAmmo&&(this._lastAmmo=e.ammo,this.ammoEl.textContent=String(e.ammo).padStart(2,"0"),this.ammoEl.classList.toggle("empty",e.ammo===0),this.ammoEl.classList.toggle("low",e.ammo>0&&e.ammo<=6)),e.reserve!==this._lastReserve&&(this._lastReserve=e.reserve,this.reserveEl&&(this.reserveEl.textContent=`/ ${e.reserve}`)),this.reloadWrap&&(this.reloadWrap.classList.toggle("active",e.reloading),this.reloadBar&&(this.reloadBar.style.transform=`scaleX(${e.reloading?e.reloadProgress:0})`)),(t=this.crosshair)==null||t.classList.toggle("dry",e.ammo===0&&e.reserve===0))}hitMarker(e=!1,t=0){var i;this.hitMarkers+=1,this._hitTimer=.18,this._crossTimer=.12,this.hitMarkerEl&&(this.hitMarkerEl.classList.toggle("head",e),this.hitMarkerEl.classList.add("show")),(i=this.crosshair)==null||i.classList.add(e?"hit-head":"hit"),t>0&&this.damageLayer&&this._popDamage(t,e)}kill(){this.kills+=1,this._killTimer=1.1,this.killEl&&(this.killEl.textContent="ELIMINATED",this.killEl.classList.add("show"))}notify(e){this.killEl&&(this._killTimer=1.4,this.killEl.textContent=e,this.killEl.classList.add("show"))}_popDamage(e,t){const i=document.createElement("span");i.className=`dmg-num${t?" head":""}`,i.textContent=t?`${e} 爆头`:String(e),i.style.left=`${42+Math.random()*16}%`,i.style.top=`${40+Math.random()*12}%`,this.damageLayer.appendChild(i),setTimeout(()=>i.remove(),700)}update(e){var t,i,n;this._hitTimer>0&&(this._hitTimer-=e,this._hitTimer<=0&&((t=this.hitMarkerEl)==null||t.classList.remove("show","head"),(i=this.crosshair)==null||i.classList.remove("hit","hit-head"))),this._crossTimer>0&&(this._crossTimer-=e),this._killTimer>0&&(this._killTimer-=e,this._killTimer<=0&&((n=this.killEl)==null||n.classList.remove("show")))}setReloading(e){var t;(t=this.crosshair)==null||t.classList.toggle("reloading",e)}}class aw{constructor({hud:e}){const t=ve.survival;this.max=t.maxHealth,this.hp=t.maxHealth,this.dead=!1,this.deadTimer=0,this.sinceDamage=999,this.hud=e,this.hitsTaken=0,this.damageTaken=0,this.deaths=0,this._flash=0,this._indicator=0,this._indicatorAngle=0,this.root=document.getElementById("damage-vignette"),this.angleEl=document.getElementById("damage-direction")}get healthPct(){return Math.max(0,this.hp/this.max)}damage(e,t=null,i=null){if(!this.dead){if(this.hp=Math.max(0,this.hp-e),this.hitsTaken+=1,this.damageTaken+=e,this.sinceDamage=0,this._flash=ve.survival.hitFlashDuration,t&&i){const n=t.x-i.position.x,s=t.z-i.position.z,r=Math.atan2(-n,-s),a=i.rotation;this._indicatorAngle=r-a.y,this._indicator=.75}this.hp<=0&&this._die()}}_die(){var e;this.dead=!0,this.deaths+=1,this.deadTimer=ve.survival.respawnDelay,(e=document.getElementById("death-screen"))==null||e.classList.add("show"),document.body.classList.add("player-dead")}respawn(){var e;this.dead=!1,this.hp=this.max,this.sinceDamage=999,this.deadTimer=0,this._flash=0,this._indicator=0,this.root&&(this.root.style.opacity="0"),this.angleEl&&(this.angleEl.style.opacity="0"),(e=document.getElementById("death-screen"))==null||e.classList.remove("show"),document.body.classList.remove("player-dead")}update(e,t){var i;if(this.dead){this.deadTimer-=e,this.deadTimer<=0&&this.respawn();return}if(this.sinceDamage+=e,this.sinceDamage>ve.survival.regenDelay&&this.hp<this.max&&(this.hp=Math.min(this.max,this.hp+ve.survival.regenRate*e)),this._flash>0){this._flash=Math.max(0,this._flash-e);const n=this._flash/ve.survival.hitFlashDuration;if(this.root){this.root.style.opacity=String(n*.85);const s=1-this.healthPct;this.root.style.opacity=String(Math.max(n*.85,s>.5?Math.min(.5,(s-.5)*1.15):0))}}else if(this.root){const n=1-this.healthPct;this.root.style.opacity=String(n>.5?Math.min(.5,(n-.5)*1.15):0)}this._indicator>0&&this.angleEl&&(this._indicator=Math.max(0,this._indicator-e*1.4),this.angleEl.style.opacity=String(this._indicator),this.angleEl.style.transform=`rotate(${this._indicatorAngle*180/Math.PI}deg)`),(i=this.hud)==null||i.syncHealth(this.healthPct,this.hp)}get diagnosis(){return{hp:Math.round(this.hp),dead:this.dead,hitsTaken:this.hitsTaken,damageTaken:Math.round(this.damageTaken),deaths:this.deaths}}}class lw{constructor(){this.root=document.getElementById("loading-screen"),this.bar=document.getElementById("load-bar"),this.status=document.getElementById("load-status"),this.log=document.getElementById("load-log"),this.steps=0}setProgress(e,t){this.bar.style.width=`${Math.min(100,Math.max(0,e))}%`,t&&(this.status.textContent=t.toUpperCase())}line(e){this.steps+=1;const t=document.createElement("div");for(t.innerHTML=`<b>[${String(this.steps).padStart(2,"0")}]</b> ${e}`,this.log.appendChild(t);this.log.childElementCount>6;)this.log.firstElementChild.remove()}async done(){this.setProgress(100,"READY"),await new Promise(e=>setTimeout(e,260)),this.root.classList.add("fade"),setTimeout(()=>this.root.classList.add("hidden"),800)}}class cw{constructor(){this.root=document.getElementById("debug"),this.list=document.getElementById("debug-list"),this.visible=!1,this.rows=new Map,this._lastUpdate=0}toggle(){this.visible=!this.visible,this.root.classList.toggle("hidden",!this.visible)}setRows(e){this.list.innerHTML="",this.rows.clear();for(const[t,i,n]of e){const s=document.createElement("dt");s.textContent=t;const r=document.createElement("dd");r.textContent=i,n&&r.classList.add(n),this.list.append(s,r),this.rows.set(t,r)}}update(e){if(this.rows.size!==e.length||!e.every(([t])=>this.rows.has(t))){this.setRows(e);return}for(const[t,i,n]of e){const s=this.rows.get(t);s&&(s.textContent=i,s.className=n!=null?n:"")}}}const fl=new bi(0,0,0,"YXZ"),pl=new bi(0,0,0,"YXZ");class hw{constructor(e,t="high",i={}){oh(this,"_loop",()=>{var s,r,a,l,c,h,d,u,f;requestAnimationFrame(this._loop);const e=performance.now();let t=Math.min((e-this._lastTime)/1e3,.05);if(this._lastTime=e,this._hitStop>0&&(this._hitStop-=t,t*=.08),this.paused){this.input.endFrame();return}this.elapsed+=t,this._updateFPS(t),this.renderer.info.reset(),this.touch.update(t),this.player.update(t),this.physics.step(t),this.player.updateCamera(t),this.weaponState.update(t),(this.input.firing||this.touchFirePressed)&&(this.weaponState.auto||this.input.consumePressed("Mouse0"))&&this.shots.fire(),this.input.consumePressed("KeyR")&&this.weaponState.startReload(),this.touchFirePressed=!1,this.shots.update(t),(s=this.destructibles)==null||s.update(t),this.hud.syncWeapon(this.weaponState),(c=(l=this.hud).syncObjective)==null||c.call(l,(a=(r=this.enemies)==null?void 0:r.alive)!=null?a:0,this.shots.stats.kills),this.hud.update(t);const n=this.player.body;if(this.weapon.update(t,{speed:Math.hypot(n.velocity.x,n.velocity.z),lookDelta:this._consumeLookDelta(),grounded:this.player.grounded,cameraQuaternion:this.camera.quaternion}),this.enemies&&this.enemies.update(t),this._updateAmmoPickups(t),this.health.update(t,this.camera),this._enemyFlashTimer>0){this._enemyFlashTimer-=t;const p=Math.max(0,this._enemyFlashTimer/.06);this._enemyFlash.material.opacity=p,this._enemyFlashTimer<=0&&(this._enemyFlash.visible=!1)}if(this.environment.update(this.elapsed),this.environment.updateShadowFocus(new O(this.camera.position.x,0,this.camera.position.z)),this._camShake>0){this._camShake=Math.max(0,this._camShake-t*.055);const p=this._camShake,_=(Math.random()-.5)*p*this.renderer.domElement.width,m=(Math.random()-.5)*p*this.renderer.domElement.height;this.camera.setViewOffset(this.renderer.domElement.width,this.renderer.domElement.height,_,m,this.renderer.domElement.width,this.renderer.domElement.height)}else(h=this.camera.view)!=null&&h.enabled&&this.camera.clearViewOffset();(u=(d=this.audio)==null?void 0:d.setListener)==null||u.call(d,this.camera.position,this.camera.quaternion);try{this.postfx.render(this.elapsed)}catch(p){console.error("[Game] render failed, recovering",p);const _=Number(sessionStorage.getItem("outpost-recover-at")||0);Date.now()-_>1e4?(sessionStorage.setItem("outpost-recover-at",String(Date.now())),location.reload()):(f=document.getElementById("recover-overlay"))==null||f.classList.remove("hidden");return}this._frameStats={calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles},this.debugPanel.visible&&this.elapsed-this._lastDebug>.15&&(this._lastDebug=this.elapsed,this._updateDebug()),this.input.endFrame()});var s;this.canvas=e,this.qualityName=t,this.quality=_f(t);const n=new URLSearchParams(location.search);this.flags={viewmodelOnly:n.get("vm")==="1",skeletons:n.get("skeletons")==="1",noEnemies:n.get("enemies")==="0"},this.elapsed=0,this._lastTime=0,this.frameTimes=[],this.fps=60,this.loading=new lw,this.debugPanel=new cw,this.touchMode=(s=i.touchMode)!=null?s:Gc(),this.paused=!0,this._adaptive={enabled:!1},window.__game=this}async init(){var c,h,d,u;const e=performance.now(),t=f=>this.loading.line(f);this.loading.setProgress(3,"创建 WebGL 渲染器…"),this.rendererOwner=new Qx(this.canvas,this.qualityName),this.canvas.addEventListener("webglcontextlost",f=>{var p;f.preventDefault(),console.error("[Game] WebGL context lost — 等待恢复后重载"),this._contextLost=!0,(p=document.getElementById("recover-overlay"))==null||p.classList.remove("hidden"),setTimeout(()=>{var _,m;try{(m=(_=this.renderer)==null?void 0:_.forceContextRestore)==null||m.call(_)}catch(g){}},500)}),this.canvas.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{!document.hidden&&this._contextLost&&location.reload()}),this.renderer=this.rendererOwner.renderer,this.scene=this.rendererOwner.scene,this.camera=this.rendererOwner.camera,this.assets=new $y(this.renderer),t(`WebGL2 — ${this.rendererOwner.info.renderer.substring(0,40)}`),this.touchMode&&t("移动端模式：触屏摇杆 + 拖拽视角"),this.loading.setProgress(12,"加载 HDRI 环境贴图…"),this.environment=new Jy(this.renderer,this.scene);const i=await this.environment.loadHDRI("assets/hdri/puresky_evening_srgb.hdr");this.environment.setupLights(this.quality),t("HDRI 环境光 + PMREM 预滤波完成 (Poly Haven, CC0)"),t(`太阳方向光 elevation ${ve.lighting.sun.elevationDeg}° · 阴影 ${ve.renderer.shadowMapSize}²`),this.loading.setProgress(28,"构建关卡几何体与 PBR 材质…"),this.level=new tM(this.scene,this.assets,this.quality);const n=await this.level.build((f,p)=>{this.loading.setProgress(28+f*46,p)});t(`场景 ${n.meshes} 个网格 / ${n.triangles.toLocaleString()} 三角形`),t("PBR：albedo + normalMap + roughnessMap（三平面投影）"),this.loading.setProgress(78,"初始化物理世界 (cannon-es)…"),this.physics=new Pb,this.physics.addGroundPlane();let s=0;for(const f of this.level.colliders)this.physics.addStaticBox(f.box,f.name)&&(s+=1);t(`静态碰撞体 ${s} 个`),this.input=new kb(window),this.player=new zb(this.camera,this.canvas,this.physics,this.input,{touchMode:this.touchMode}),this.touch=new Hb(this.input,{enabled:this.touchMode,lookSensitivity:2.4}),this.touch.onFire=()=>{this.touchFirePressed=!0},this.loading.setProgress(80,"加载第一人称武器 (GLTF 视图模型)…"),this.weapon=new Vb({assets:this.assets,scene:this.rendererOwner.weaponScene,camera:this.rendererOwner.weaponCamera,quality:this.quality});const r=await this.weapon.load("assets/models/weapons/AR_4.glb",{targetLength:.66});if(this.weapon.attachEnvironment((c=this.environment.envMap)!=null?c:null),this.weaponMetaLength=r.final.z,this.weapon.update(0,{speed:0,lookDelta:{x:0,y:0},grounded:!0}),t(`武器 ${r.path.split("/").pop()} — 长 ${r.final.z.toFixed(2)} m，枪口挂点就绪`),!this.flags.noEnemies){if(this.loading.setProgress(84,"加载敌人角色 (GLTF + 骨骼动画)…"),this.enemies=new Xb(this.scene,this.assets,this.physics),await this.enemies.load((f,p)=>{this.loading.setProgress(84+f*3,p)}),this.flags.skeletons){const f=this.enemies.showSkeletonHelpers();console.info(`[Enemy] SkeletonHelper ×${f} 已显示（?skeletons=1）`)}t(`敌人 ${this.enemies.count} 个 — idle 动画循环中（AI 留阶段 4）`)}this.loading.setProgress(87,"构建射击与命中反馈系统…"),await this._initCombat(),this.loading.setProgress(90,"构建后期处理管线 (AO + Bloom + 调色)…"),this.postfx=new fy(this.renderer,this.scene,this.camera,this.quality),this.postfx.setViewmodel(this.weapon),t(`后期：Render → ${ve.postfx.ao.type} → Bloom → Vignette → ACES`),t(`Pass 数量 ${this.postfx.composer.passes.length}`),this._bindUI(),this._lastResizeW=window.innerWidth,this._lastResizeH=window.innerHeight;const a=()=>{const f=window.innerWidth,p=window.innerHeight;f===this._lastResizeW&&p===this._lastResizeH||(this._lastResizeW=f,this._lastResizeH=p,setTimeout(()=>this._onResize(),120))};window.addEventListener("resize",a),window.addEventListener("orientationchange",()=>setTimeout(a,260)),document.addEventListener("visibilitychange",()=>{document.hidden&&this._setPaused(!0)}),this.loading.setProgress(97,"编译着色器…"),this.player.updateCamera(.016),this.postfx.render(0),await this.loading.done(),(h=document.getElementById("menu"))==null||h.classList.remove("hidden"),(d=document.getElementById("crosshair"))==null||d.classList.add("hidden"),(u=document.getElementById("hud"))==null||u.classList.add("hidden"),this.touch.setVisible(!1);const l=(performance.now()-e)/1e3;return console.info(`[Game] 初始化完成，用时 ${l.toFixed(2)}s`),this.ready=!0,this._lastTime=performance.now(),this._loop(),{initSeconds:l,stats:n,hdriInfo:i}}async _initCombat(){var a,l,c;const e=h=>this.loading.line(h);this.hud=new ow,this.audio=new rw;const t={fire:"assets/audio/blaster_repeater.ogg",impact:"assets/audio/weapon_change.ogg",reload:"assets/audio/weapon_change.ogg",enemy_hurt:"assets/audio/enemy_hurt.ogg",enemy_destroy:"assets/audio/enemy_destroy.ogg",enemy_attack:"assets/audio/enemy_attack.ogg"};this.audioAssetMap=t;for(const[h,d]of Object.entries(t))this.audio.load(h,d);const i=await Promise.all([this.assets.texture("assets/textures/fx/bullet_hole.png",{srgb:!0}),this.assets.texture("assets/textures/fx/spark.png",{srgb:!1}),this.assets.texture("assets/textures/fx/muzzle_flash.png",{srgb:!0})]),[n,s,r]=i;n.anisotropy=this.assets.maxAnisotropy,this.fx={decals:new Qb(this.scene,{size:ve.fx.decals.max,map:n}),sparks:new iw(this.scene,{capacity:320,map:s,additive:!0}),tracers:new nw(this.scene,{size:16}),muzzleFlash:new sw(this.rendererOwner.weaponScene,this.weapon.muzzle,{map:r,scale:ve.weapons.rifle.muzzle.scale}),audio:this.audio},this.weaponState=new Yb(ve.weapons.rifle),this.weaponState.onReloadStart=()=>{var h,d;(d=(h=this.weapon).reload)==null||d.call(h,this.weaponState.cfg.reloadTime),this.audio.play("reload",{volume:.55}),this.hud.setReloading(!0)},this.weaponState.onReloadEnd=()=>this.hud.setReloading(!1),this.shots=new Kb({scene:this.scene,camera:this.camera,physics:this.physics,enemies:this.enemies,weapon:this.weaponState,viewmodel:this.weapon,fx:this.fx,hud:this.hud,quality:this.quality}),this.shots.onHitConfirm=(h,d)=>{var u,f;this._hitStop=d?.11:h?.06:.045,this._camShake=Math.max((u=this._camShake)!=null?u:0,d?.004:.0025);try{(f=navigator.vibrate)==null||f.call(navigator,d?[18,30,24]:h?16:9)}catch(p){}},this.shots.onRecoil=(h,d)=>{this.player.addRecoil(h,d),this._camShake=.0018},this.destructibles=new Zb(this.scene,this.physics,this.audio),this.shots.onWorldHit=(h,d,u)=>this.destructibles.damage(h,d,u),this.shots.onNoise=(h,d)=>{var u,f,p;for(const _ of(f=(u=this.enemies)==null?void 0:u.units)!=null?f:[])(p=_.ai)==null||p.hear(h,d)},this.shots.isMoving=()=>Math.hypot(this.player.body.velocity.x,this.player.body.velocity.z)>1.4,this.health=new aw({hud:this.hud}),(a=this.enemies)==null||a.attach({player:this.player,audio:this.audio,aiFx:{enemyMuzzle:(h,d)=>this._enemyMuzzleFlash(h,d),tracer:(h,d,u)=>this.fx.tracers.spawn(h,d,{width:u?.02:ve.weapons.rifle.tracer.width,life:.07,color:u?new Me(1,.42,.25):void 0}),impact:(h,d,u)=>this.fx.sparks.burst(h,d,{count:7,speed:2.4,size:.05,life:.3,color:u})},onPlayerHit:(h,d)=>this.health.damage(h,d,this.camera)}),e("命中判定：碰撞代理胶囊 + cannon-es 静态体（不 raycast 蒙皮网格）"),e(`敌人 AI：${(c=(l=this.enemies)==null?void 0:l.units.length)!=null?c:0} 个体 · 状态机 Idle/Alert/Chase/Attack/Search/Dead · 感知分帧 1/${ve.ai.senseStride}`),e(`对象池：弹孔 ${ve.fx.decals.max} / 火花 320 / 曳光 16（运行时零分配）`),e("音效挂点：fire / impact / reload / enemy_hurt / enemy_destroy")}_bindUI(){var e,t;(e=document.getElementById("btn-play"))==null||e.addEventListener("click",()=>{var i;this.player.requestLock(),(i=this.audio)==null||i.unlock(),this._setPaused(!1)}),(t=document.getElementById("btn-pause"))==null||t.addEventListener("click",i=>{i.stopPropagation(),this._setPaused(!0)}),this.canvas.addEventListener("click",()=>{!this.touchMode&&!this.player.controls.isLocked&&this.player.isGameplayStarted&&this.player.requestLock()}),this.player.controls.addEventListener("unlock",()=>{this.touchMode||this._setPaused(!0)}),this.player.controls.addEventListener("lock",()=>this._setPaused(!1)),window.addEventListener("keydown",i=>{i.code==="F1"&&(i.preventDefault(),this.debugPanel.toggle()),i.code==="KeyP"&&console.info("[Game] FPS",this.fps.toFixed(1))})}_setPaused(e){var n,s,r,a;if(this.paused===e&&e)return;this.paused=e;const t=document.getElementById("menu");t==null||t.classList.toggle("hidden",!e),(n=document.getElementById("crosshair"))==null||n.classList.toggle("hidden",e),(s=document.getElementById("hud"))==null||s.classList.toggle("hidden",e),document.body.classList.toggle("playing",!e),this.touch.setVisible(!e),e&&(this.touch.input.resetVirtual(),(a=(r=this.touch).resetSprint)==null||a.call(r),this.touchMode||this.player.controls.unlock());const i=document.getElementById("btn-play");i&&e&&(i.textContent=this.player.isGameplayStarted?"继续 CONTINUE":"点击进入 TAP TO START")}_onResize(){const e=window.innerWidth,t=window.innerHeight;this.rendererOwner.resize(e,t),this.postfx.setSize(e,t),this._forceReflow()}_forceReflow(){const e=document.getElementById("app");e&&(e.style.display="none",e.offsetHeight,e.style.display="")}_enemyMuzzleFlash(e,t){if(!this._enemyFlash){const i=this.fx.muzzleFlash._map,n=new Rc({map:i?i.clone():null,color:16757370,blending:rs,transparent:!0,depthWrite:!1,opacity:0});n.map&&(n.map.repeat.set(.5,1),n.map.needsUpdate=!0),this._enemyFlash=new Od(n),this._enemyFlash.scale.setScalar(.34),this._enemyFlash.visible=!1,this.scene.add(this._enemyFlash),this._enemyFlashTimer=0}this._enemyFlash.position.copy(e).addScaledVector(t,.12),this._enemyFlash.material.map&&(this._enemyFlash.material.map.offset.x=Math.random()<.5?0:.5),this._enemyFlash.material.opacity=1,this._enemyFlash.visible=!0,this._enemyFlashTimer=.06}_updateAmmoPickups(e){var n,s,r;const t=(n=this.level)==null?void 0:n.ammoSpots;if(!(t!=null&&t.length)||!this.weaponState)return;const i=this.player.body.position;for(const a of t){if(!a.active){a.timer-=e,a.timer<=0&&(a.active=!0,a.group.visible=!0);continue}if(a.group.rotation.y+=e*.7,Math.hypot(i.x-a.position.x,i.z-a.position.z)<1.7&&Math.abs(i.y-a.position.y)<2.2){const c=this.weaponState.addReserve(60);c>0&&(a.active=!1,a.timer=25,a.group.visible=!1,(r=(s=this.hud)==null?void 0:s.notify)==null||r.call(s,`+${c} 弹药补给 AMMO`),console.info(`[Ammo] 拾取补给 +${c}，备弹 ${this.weaponState.reserve}`),this.weaponState.ammo===0&&this.weaponState.startReload())}}}_consumeLookDelta(){const e=this.camera.quaternion;if(!this._prevQuat)return this._prevQuat=e.clone(),{x:0,y:0};fl.setFromQuaternion(this._prevQuat),pl.setFromQuaternion(e);let t=pl.y-fl.y;t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2);const i={x:t,y:pl.x-fl.x};return this._prevQuat.copy(e),i}_updateFPS(e){this.frameTimes.push(e),this.frameTimes.length>45&&this.frameTimes.shift();const t=this.frameTimes.reduce((i,n)=>i+n,0)/this.frameTimes.length;this.fps=1/t}_updateDebug(){var n,s,r,a,l,c,h,d,u,f;const e=(n=this.shots)==null?void 0:n.diagnosis,t=this.environment.flags,i=this.camera.position;this.debugPanel.update([["FPS",`${this.fps.toFixed(0)} (${(1e3/this.fps).toFixed(1)} ms)`,this.fps>45?"ok":"warn"],["Draw calls",String(this._frameStats.calls)],["Triangles",this._frameStats.triangles.toLocaleString()],["Meshes",String(this.level.stats.meshes)],["HDRI 环境光",t.hdri?"YES (PMREM)":"NO",t.hdri?"ok":"warn"],["阴影",this.renderer.shadowMap.enabled?`YES ${ve.renderer.shadowMapSize}²`:"NO",this.renderer.shadowMap.enabled?"ok":"warn"],["PBR 法线","YES (triplanar)","ok"],["Bloom",this.postfx.bloomPass?`YES ${this.postfx.bloomPass.strength.toFixed(2)}`:"NO",this.postfx.bloomPass?"ok":"warn"],["AO",(s=this.postfx.aoPass)!=null&&s.enabled?ve.postfx.ao.type:"OFF",(r=this.postfx.aoPass)!=null&&r.enabled?"ok":"warn"],["色调映射","ACESFilmic","ok"],["动态光源",String(this.environment.practicalLights.length+1),"ok"],["合并",(a=this.level)!=null&&a.mergeStats?`${this.level.mergeStats.merged} 件 → ${this.level.mergeStats.groups} 组`:"—"],["敌人分档",this.enemies?this.enemies.units.map(p=>{var _,m;return(m=(_=p.ai)==null?void 0:_.lodTier)!=null?m:0}).join(""):"—"],["武器",(l=this.weapon)!=null&&l.ready?`GLTF ${((c=this.weaponMetaLength)!=null?c:0).toFixed(2)}m`:"NO",(h=this.weapon)!=null&&h.ready?"ok":"warn"],["武器相机",`FOV ${Math.round(this.rendererOwner.weaponCamera.fov)} · clearDepth`,"ok"],["敌人",this.enemies?`${this.enemies.count} (idle)`:"OFF",this.enemies?"ok":"warn"],["弹药",this.weaponState?`${this.weaponState.ammo}/${this.weaponState.reserve}${this.weaponState.reloading?" 换弹中":""}`:"—",((d=this.weaponState)==null?void 0:d.ammo)>0?"ok":"warn"],["命中",e?`${e.hits}/${e.shots} 发 (爆头 ${e.headshots})`:"—",(e==null?void 0:e.hits)>0?"ok":""],["击杀",e?`${e.kills} · 存活敌人 ${(f=(u=this.enemies)==null?void 0:u.alive)!=null?f:0}`:"—"],["对象池",e?`弹孔 ${e.decalsActive}/${e.decalsInPool} · 火花 ${e.sparksAlive}`:"—"],["输入",this.touchMode?"TOUCH":"MOUSE+KB"],["位置",`${i.x.toFixed(1)}, ${i.y.toFixed(1)}, ${i.z.toFixed(1)}`]])}setUIHidden(e){for(const t of["menu","loading-screen","crosshair","touch-ui","hud"]){const i=document.getElementById(t);i&&(e?i.classList.add("force-hidden"):i.classList.remove("force-hidden"))}}debugSetCamera(e,t){this.camera.position.set(...e),this.camera.lookAt(new O(...t)),this.player.body.position.set(e[0],e[1]-ve.camera.eyeHeight+ve.player.radius,e[2]),this.player.body.velocity.setZero()}}window.__stage2=()=>{var s,r,a,l,c,h,d,u,f,p,_,m,g,v,M,y,b,w,x,S,P,T,I,F,L,C,N,U;const o=window.__game;if(!(o!=null&&o.ready))return{ready:!1};const e=o.weapon,t=o.enemies,i=o.postfx.viewmodelPass,n=t?t.units.every(B=>{let G=!0;return B.root.traverse(k=>{k.isMesh&&!k.castShadow&&(G=!1)}),G}):!1;return{ready:!0,weaponIsGLTF:(a=(r=(s=e.meta)==null?void 0:s.path)==null?void 0:r.endsWith(".glb"))!=null?a:!1,weaponPath:(c=(l=e.meta)==null?void 0:l.path)!=null?c:null,weaponLength:+((u=(d=(h=e.meta)==null?void 0:h.final)==null?void 0:d.z)!=null?u:0).toFixed(3),weaponTextured:(p=(f=e.meta)==null?void 0:f.textured)!=null?p:!1,weaponAnimations:(m=(_=e.meta)==null?void 0:_.animations)!=null?m:0,separateWeaponCamera:!!e.camera&&(i==null?void 0:i.needsSwap)===!1,weaponCameraFov:(v=(g=e.camera)==null?void 0:g.fov)!=null?v:null,mainCameraFov:(y=(M=o.camera)==null?void 0:M.fov)!=null?y:null,clearDepthOnRender:((b=i==null?void 0:i.constructor)==null?void 0:b.name)==="ViewmodelPass",muzzleAttached:!!((w=e.muzzle)!=null&&w.parent),enemyIsGLTF:(P=(S=(x=t==null?void 0:t.meta)==null?void 0:x.path)==null?void 0:S.endsWith(".glb"))!=null?P:!1,enemyHeight:+(((F=(I=(T=t==null?void 0:t.meta)==null?void 0:T.raw)==null?void 0:I.y)!=null?F:0)*((C=(L=t==null?void 0:t.meta)==null?void 0:L.scale)!=null?C:1)).toFixed(2),enemyClips:(U=(N=t==null?void 0:t.meta)==null?void 0:N.clips)!=null?U:[],enemiesIdlePlaying:t?t.units.every(B=>{var G,k,Y;return(Y=(k=(G=B.action)==null?void 0:G.isRunning)==null?void 0:k.call(G))!=null?Y:!1}):!1,enemyCastShadow:n,passes:o.postfx.composer.passes.map(B=>B.constructor.name)}};window.__diag=()=>{var e,t,i,n,s,r;const o=window.__game;return o!=null&&o.ready?{ready:!0,fps:Math.round(o.fps),drawCalls:(t=(e=o._frameStats)==null?void 0:e.calls)!=null?t:0,triangles:(n=(i=o._frameStats)==null?void 0:i.triangles)!=null?n:0,passes:o.postfx.composer.passes.length,hdri:o.environment.flags.hdri,shadows:o.renderer.shadowMap.enabled,bloom:!!o.postfx.bloomPass,ao:(r=(s=o.postfx.aoPass)==null?void 0:s.enabled)!=null?r:!1,quality:o.qualityName,touch:o.touchMode}:{ready:!1}};var ld;const Ot=(ld=window.AndroidHost)!=null?ld:null;window.__onGodotProbe=o=>{console.log("[GodotProbe] "+String(o))};const uw=()=>document.getElementById("load-status");function Wc(o,e){var i;const t=String(e);try{(i=Ot==null?void 0:Ot.log)==null||i.call(Ot,o,t)}catch(n){}(o==="error"||o==="fatal")&&console.error(`[boot] ${t}`)}function ca(o){var e;window.__stage=o,window.__hb=!0,window.__lastStageAt=Date.now();try{(e=Ot==null?void 0:Ot.heartbeat)==null||e.call(Ot,o)}catch(t){}}function qr(o,e){var n;window.__fatal={title:o,detail:e},Wc("fatal",`${o}: ${e}`);try{(n=Ot==null?void 0:Ot.fatal)==null||n.call(Ot,o,String(e))}catch(s){}const t=uw();t&&(t.textContent=`ERROR: ${o}`,t.style.color="#ff6b5a");const i=document.getElementById("load-log");if(i){const s=document.createElement("div");s.style.color="#ff6b5a",s.textContent=`[ERR] ${o} — ${e}`,i.appendChild(s)}}window.addEventListener("error",o=>{var t;const e=((t=o==null?void 0:o.error)==null?void 0:t.stack)||(o==null?void 0:o.message)||"unknown error";qr("运行时错误",e)});window.addEventListener("unhandledrejection",o=>{const e=o==null?void 0:o.reason;qr("未处理的 Promise 拒绝",(e==null?void 0:e.stack)||(e==null?void 0:e.message)||String(e))});ca("script-start");setInterval(()=>{var t;const o=document.getElementById("load-bar"),e=o&&o.style.width||"0%";try{(t=Ot==null?void 0:Ot.heartbeat)==null||t.call(Ot,`${window.__stage||"unknown"} ${e}`)}catch(i){}},2e3);function dw(){const o=document.createElement("canvas"),e=o.getContext("webgl2");if(!e){const t=o.getContext("webgl");return qr("设备不支持 WebGL2",t?"WebView 只能创建 WebGL1 上下文。请在应用商店更新「Android System WebView」后重试。":"WebGL 完全不可用：WebView 版本过旧，或系统禁用了硬件加速。"),!1}return Wc("info",`WebGL2 OK — ${e.getParameter(e.VERSION)}`),!0}if(!dw())throw new Error("WebGL2 unavailable");const ha=new URLSearchParams(location.search),Ff=ha.get("touch")==="1"||ha.get("touch")!=="0"&&Gc();let Uf=null;try{Uf=localStorage.getItem("outpost-quality")}catch(o){}var cd,hd;const Of=(hd=(cd=ha.get("quality"))!=null?cd:Uf)!=null?hd:"high";document.querySelectorAll("[data-quality]").forEach(o=>{o.classList.toggle("active",o.dataset.quality===Of),o.addEventListener("click",()=>{try{localStorage.setItem("outpost-quality",o.dataset.quality)}catch(t){}const e=new URL(location.href);e.searchParams.set("quality",o.dataset.quality),location.href=e.toString()})});Ff&&document.body.classList.add("touch-ui");ca("creating-game");const fw=document.getElementById("viewport");let Ys;try{Ys=new hw(fw,Of,{touchMode:Ff})}catch(o){throw qr("创建 Game 失败",(o==null?void 0:o.stack)||(o==null?void 0:o.message)||String(o)),o}const pw=Ys.init.bind(Ys);Ys.init=async function(){ca("init");const e=await pw();return ca("ready"),e};Ys.init().then(()=>{ha.get("debug")==="1"&&Ys.debugPanel.toggle(),Wc("info","OUTPOST 07 — ready"),console.info("%c OUTPOST 07 — ready","color:#5de3ff;font-weight:bold")}).catch(o=>{qr("启动失败",(o==null?void 0:o.stack)||(o==null?void 0:o.message)||String(o))});window.__lastError=()=>{var o;return(o=window.__fatal)!=null?o:null};
